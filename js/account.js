// Signing in with Google or Facebook (Firebase), so that progress follows the learner to other devices.
// Optional: everything works without an account. Setup: firebase/SETUP.md.
'use strict';

App.account = (() => {
  const { $, escapeHtml } = App.dom;
  const { state, save, savedOwner, clearResults } = App.store;
  const { sync } = App;

  // About 115 KB, so it is only downloaded when the learner opens the account window or is signed in.
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';

  const PROVIDERS = {
    google: { name: 'Google', id: 'google.com', className: 'GoogleAuthProvider',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.6z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0 0 12 23.5z"/><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4z"/><path fill="#EA4335" d="M12 5.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.8l3.8 3C6.5 7.1 9 5.1 12 5.1z"/></svg>' },
    facebook: { name: 'Facebook', id: 'facebook.com', className: 'FacebookAuthProvider',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>' },
  };

  // Error codes from Firebase that the learner can do something about.
  const MESSAGES = {
    'auth/account-exists-with-different-credential': 'You already have an account with this email. Please use the other sign-in button.',
    'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
    'auth/network-request-failed': 'No connection. Check your internet and try again.',
    'auth/user-mismatch': 'That is a different account. Choose the one you are signed in with.',
    'auth/operation-not-supported-in-this-environment': 'Sign-in does not work in this browser. Open the page in Safari or Chrome.',
    'auth/web-storage-unsupported': 'Sign-in does not work in this browser. Open the page in Safari or Chrome.',
  };
  const CLOSED_BY_LEARNER = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled'];

  let firebase = null;     // the loaded SDK: { auth, db, authSdk, storeSdk }
  let loading = null;      // promise while it loads
  let user = null;         // the signed-in learner
  let isBusy = false;      // an action is running: buttons are disabled
  let isDeleting = false;  // asking whether to delete the account
  let message = '';
  let onUserChange = () => {};

  /* ---------- Firebase ---------- */
  function load() {
    if (!loading) loading = start().catch(error => { loading = null; throw error; });
    return loading;
  }
  async function start() {
    const [appSdk, authSdk, storeSdk] = await Promise.all(
      ['app', 'auth', 'firestore-lite'].map(name => import(`${SDK}firebase-${name}.js`)));
    const app = appSdk.initializeApp(App.firebaseConfig);
    firebase = { auth: authSdk.getAuth(app), db: storeSdk.getFirestore(app), authSdk, storeSdk };
    // Called now, after signing in or out, and when that happens in another tab.
    authSdk.onAuthStateChanged(firebase.auth, newUser => { newUser ? signedIn(newUser) : signedOut(); });
    await firebase.auth.authStateReady();
  }

  // Each learner has one document, users/<their id>: { done, quiz, mock, at }, with the same results as in store.js.
  const resultsDoc = uid => firebase.storeSdk.doc(firebase.db, 'users', uid);
  function resultsOf(uid) {
    const { runTransaction } = firebase.storeSdk;
    return {
      // A transaction, so that two devices saving at the same moment don't overwrite each other.
      exchange: update => runTransaction(firebase.db, async transaction => {
        const snapshot = await transaction.get(resultsDoc(uid));
        const changes = update(snapshot.exists() ? snapshot.data() : {});
        // merge: results this version of the app doesn't know (e.g. of newer lessons) are kept.
        if (changes) transaction.set(resultsDoc(uid), { ...changes, at: Date.now() }, { merge: true });
      }),
    };
  }

  /* ---------- signing in and out ---------- */
  // state.owner says whose results are on this device. Results made before signing in have no owner and are added to
  // the account; results of another account are not.
  function signedIn(newUser) {
    user = newUser;
    const isOtherLearner = state.owner && state.owner !== user.uid;
    if (isOtherLearner) clearResults();
    state.owner = user.uid;
    save();
    sync.connect(resultsOf(user.uid));
    if (isOtherLearner) onUserChange(); // not otherwise: it redraws the lesson, which may be half answered
    render();
    return syncNow();
  }
  function signedOut() {
    user = null;
    sync.disconnect();
    // Signed out in another tab, which cleared the results there: clear this tab's copy too.
    if (state.owner && !savedOwner()) {
      clearResults();
      state.owner = null;
      onUserChange();
    }
    render();
  }
  async function syncNow() {
    try { await sync.now(); } catch (e) { /* shown by render() */ }
    render();
  }

  // Run an action of the account window: no other button works meanwhile, and errors are shown.
  async function run(action) {
    if (isBusy) return;
    isBusy = true;
    message = '';
    render();
    try { await action(); } catch (error) {
      if (!CLOSED_BY_LEARNER.includes(error.code)) message = MESSAGES[error.code] || 'Something went wrong. Please try again.';
    }
    isBusy = false;
    render();
  }

  const providerFor = key => new firebase.authSdk[PROVIDERS[key].className]();

  // A pop-up and not a redirect: redirects to Firebase's domain no longer work in Safari and Firefox.
  const signIn = key => run(() => firebase.authSdk.signInWithPopup(firebase.auth, providerFor(key)));

  // Results are removed from the device, for the next person who uses it, but only once they are safe in the account.
  const signOut = () => run(async () => {
    await syncNow();
    if (!sync.isSaved()) {
      message = "Your latest results couldn't be saved to your account yet. Connect to the internet, then sign out.";
      return;
    }
    sync.disconnect();
    clearResults();
    state.owner = null;
    save();
    await firebase.authSdk.signOut(firebase.auth);
    onUserChange();
    $('accountbox').close();
  });

  // Firebase only deletes an account shortly after signing in, so the learner confirms by signing in again.
  const deleteAccount = () => run(async () => {
    const { uid, providerData } = user;
    const key = Object.keys(PROVIDERS).find(name => PROVIDERS[name].id === providerData[0].providerId);
    await firebase.authSdk.reauthenticateWithPopup(user, providerFor(key));
    sync.disconnect();
    try {
      await firebase.storeSdk.deleteDoc(resultsDoc(uid));
      state.owner = null; // the results stay on this device
      save();
      await firebase.authSdk.deleteUser(user);
    } catch (error) {
      await signedIn(user); // still has an account: save the results there again
      throw error;
    }
    isDeleting = false;
    message = 'Your account was deleted. Your results are still on this device.';
  });

  /* ---------- the account window ---------- */
  function signInHtml() {
    const buttons = App.signInWith.map(key =>
      `<button class="provider" data-signin="${key}"${firebase && !isBusy ? '' : ' disabled'}>${PROVIDERS[key].icon}Continue with ${PROVIDERS[key].name}</button>`);
    return `<h2>Save your progress</h2>
      <p>Sign in to keep your scores and continue on another phone or computer. Results already on this device are added to your account.</p>
      <div class="providers">${buttons.join('')}</div>`;
  }
  function userHtml() {
    const disabled = isBusy ? ' disabled' : '';
    if (isDeleting) {
      return `<h2>Delete your account?</h2>
        <p>Your account and the results saved in it will be deleted for good. The results on this device stay. You will be asked to sign in once more to confirm.</p>
        <div class="acts"><button class="btn danger" data-account="delete"${disabled}>Delete my account</button>
          <button class="btn ghost" data-account="keep"${disabled}>Cancel</button></div>`;
    }
    return `<h2>${escapeHtml(user.displayName || 'Your account')}</h2>
      ${user.email ? `<p>${escapeHtml(user.email)}</p>` : ''}
      <p class="syncstate">${sync.isSaved() ? '✓ Your progress is saved to your account.' : 'Your latest results are saved on this device. They will be added to your account when you are online.'}</p>
      <div class="acts"><button class="btn" data-account="signOut"${disabled}>Sign out</button>
        <button class="btn ghost" data-account="askDelete"${disabled}>Delete account</button></div>`;
  }
  // Known from last time, but Firebase could not be loaded: offline.
  const offlineHtml = () => `<h2>You're offline</h2>
    <p>You can keep practising. Your results are saved on this device and will be added to your account when you are online.</p>`;

  function render() {
    const name = user && (user.displayName || user.email || 'Account');
    $('account').textContent = name ? name.split(/[\s@]/)[0] : state.owner && !firebase ? 'Account' : 'Sign in';
    $('account').setAttribute('aria-label', name ? `Account: ${name}` : 'Sign in');
    $('accountbody').innerHTML = `${user ? userHtml() : state.owner && !firebase && !navigator.onLine ? offlineHtml() : signInHtml()}
      <p class="msg" role="status">${escapeHtml(message)}</p>
      <p class="hint"><a href="privacy.html" target="_blank" rel="noopener">What is saved, and your privacy</a></p>`;
  }

  function open() {
    isDeleting = false;
    message = '';
    render();
    $('accountbox').showModal();
    // Loaded before a sign-in button is clicked: browsers only allow the pop-up right after a click.
    load().then(render, () => {
      message = 'Sign-in could not be loaded. Check your internet and open this window again.';
      render();
    });
    if (user && !sync.isSaved()) syncNow();
  }
  function setDeleting(value) {
    isDeleting = value;
    render();
  }
  const ACTIONS = {
    open, signOut,
    close: () => $('accountbox').close(),
    askDelete: () => setDeleting(true),
    keep: () => setDeleting(false),
    delete: deleteAccount,
  };
  const act = action => ACTIONS[action]();

  // whenUserChanges() is called when the results on the device were replaced: another learner signed in, or out.
  function init(whenUserChanges) {
    const isWebsite = /^https?:$/.test(location.protocol);
    if (!App.firebaseConfig || !isWebsite || window.claude) return;
    onUserChange = whenUserChanges;
    $('account').hidden = false;
    render();
    // Click outside the window closes it.
    $('accountbox').addEventListener('click', e => { if (e.target === $('accountbox')) $('accountbox').close(); });
    if (!state.owner) return;
    const reconnect = () => load().catch(() => {});
    reconnect();
    addEventListener('online', reconnect);
  }

  return { init, act, signIn };
})();
