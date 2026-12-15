// Keeps the learner's results the same on all their devices, once a place to keep them is connected:
// their account (account.js) or, when the app is hosted on claude.ai, the database there.
// Results are always saved on the device first, so a failed sync loses nothing: it is tried again later.
'use strict';

App.sync = (() => {
  const { state, save } = App.store;
  const { merge, changedResults } = App.progress;

  const PUSH_DELAY_MS = 800;
  const REFRESH_AFTER_MS = 5 * 60 * 1000;

  // Where results are kept, or null: { exchange(update) }.
  // exchange() reads the saved results, calls update(saved), and adds what it returns (null = nothing to add).
  let remote = null;
  let lastSync = Promise.resolve(); // syncs run one after another
  let lastSyncAt = 0;
  let isSaved = false;              // whether all results are also in the connected place
  let pushTimer = null;
  let onUpdate = () => {};

  async function exchangeResults() {
    const target = remote;
    if (!target) return;
    await target.exchange(saved => {
      if (remote !== target) throw new Error('Disconnected'); // e.g. signed out meanwhile: don't mix up two learners
      merge(saved);
      return changedResults(saved);
    });
    lastSyncAt = Date.now();
    isSaved = true;
    save();
    onUpdate();
  }
  // Sync right away. Fails if the results could not be exchanged.
  function now() {
    clearTimeout(pushTimer);
    lastSync = lastSync.catch(() => {}).then(exchangeResults);
    return lastSync;
  }
  const tryNow = () => now().catch(() => { /* offline: tried again on the next result or when back online */ });

  // Sync soon, e.g. after a new result.
  function push() {
    if (!remote) return;
    isSaved = false;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(tryNow, PUSH_DELAY_MS);
  }

  function connect(newRemote) {
    remote = newRemote;
    isSaved = false;
  }
  function disconnect() {
    remote = null;
    clearTimeout(pushTimer);
  }

  /* ---------- claude.ai ---------- */
  async function openClaudeStore() {
    if (!window.claude || !window.claude.use) return null;
    const db = await window.claude.use('db');
    if (!db) return null;
    const user = await window.claude.use('user');
    if (!user) return null;
    const userId = await user.id();
    if (!userId) return null;
    const doc = db.doc(`data/users/${userId}/progress`);
    return {
      async exchange(update) {
        const snapshot = await doc.get();
        if (update(snapshot.exists ? snapshot.data() : {})) {
          await doc.set({ done: state.done, quiz: state.quiz, mock: state.mock, at: Date.now() });
        }
      },
    };
  }

  // whenUpdated() is called after each sync, when results from other devices may have been added.
  async function init(whenUpdated) {
    onUpdate = whenUpdated;
    addEventListener('online', push);
    // An installed app can stay open for days: look for results from other devices when the learner comes back to it.
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && Date.now() - lastSyncAt > REFRESH_AFTER_MS) push();
    });
    try {
      const claudeStore = await openClaudeStore();
      if (!claudeStore) return;
      connect(claudeStore);
      await now();
    } catch (e) { /* offline or not signed in */ }
  }

  return { init, connect, disconnect, now, push, isSaved: () => isSaved };
})();
