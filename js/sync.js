// Progress sync across devices, when the app is hosted on claude.ai. Elsewhere this does nothing.
// Sync is best effort: results are always saved on the device first, so failures are ignored.
'use strict';

App.sync = (() => {
  const { state, save } = App.store;
  const { merge } = App.progress;

  const PUSH_DELAY_MS = 800;
  let remoteDoc = null; // the learner's progress document, once connected
  let pushTimer = null;

  async function openRemoteDoc() {
    if (!window.claude || !window.claude.use) return null;
    const db = await window.claude.use('db');
    if (!db) return null;
    const user = await window.claude.use('user');
    if (!user) return null;
    const userId = await user.id();
    return userId ? db.doc(`data/users/${userId}/progress`) : null;
  }

  async function pull() {
    const snapshot = await remoteDoc.get();
    if (snapshot.exists) merge(snapshot.data());
  }

  // Send the results soon, merged with whatever other devices saved meanwhile.
  function push() {
    if (!remoteDoc) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(async () => {
      try {
        await pull();
        await remoteDoc.set({ done: state.done, quiz: state.quiz, at: Date.now() });
        save();
      } catch (e) { /* try again on the next result */ }
    }, PUSH_DELAY_MS);
  }

  // onUpdate() is called after results from other devices have been merged in.
  async function init(onUpdate) {
    try {
      remoteDoc = await openRemoteDoc();
      if (!remoteDoc) return;
      await pull();
      save();
      onUpdate();
      if (Object.keys(state.done).length || Object.keys(state.quiz).length) push();
    } catch (e) { /* offline or not signed in */ }
  }

  return { init, push };
})();
