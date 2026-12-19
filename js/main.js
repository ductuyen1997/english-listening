// Starts the app and connects clicks, keys and typing to the other files.
//
// Where things are (each file adds one object to App; index.html loads them in this order):
//   dom            page helpers and icons
//   catalog        courses, lessons and questions from data/*.js (read only)
//   store          saved state and the open lesson
//   progress       results, percentages, next lesson
//   text           comparing typed text with the right answer
//   recordings     pre-recorded MP3s        device-voice   text-to-speech fallback
//   player         playback                 progress-view  course tabs and lesson list
//   dictation      "Write what you hear"    quiz           "Answer questions"
//   questions      drawing and checking single questions (for quiz and mock)
//   lesson-view    the open lesson          mock           timed mock test
//   menu           phone menu               profile        profile page and settings
//   vocab          word of the day
//   offline        saving for offline use   sync           progress across devices
//   account        signing in (Firebase)    firebase-config  your Firebase project
// These are plain scripts rather than ES modules so that index.html also works when opened straight from disk.
'use strict';

(() => {
  const { $ } = App.dom;
  const { find } = App.catalog;
  const { state, save, lessonIdFromUrl, currentLevel, selectLesson } = App.store;
  const { lessonToStart, nextLesson } = App.progress;
  const { player, dictation, quiz, mock, lessonView, progressView, menu, offline, sync, account, profile, vocab, deviceVoice } = App;

  /* ---------- actions ---------- */
  function openLesson(id) {
    if (!find(id)) return;
    player.stop();
    mock.exit();
    profile.exit();
    vocab.exit();
    selectLesson(id);
    save();
    if (lessonIdFromUrl() !== id) {
      try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
    }
    progressView.render();
    lessonView.render();
  }
  const scrollToLesson = () => $('lesson').scrollIntoView({ block: 'start' });

  function openCourse(courseId) {
    state.topic = courseId;
    openLesson(lessonToStart(currentLevel()).id);
  }
  function openLevel(levelIndex) {
    state.level[state.topic] = levelIndex;
    openLesson(lessonToStart(currentLevel()).id);
  }
  function openFromList(lessonId) {
    openLesson(lessonId);
    menu.close();
    scrollToLesson();
  }
  function openNextLesson() {
    openLesson(nextLesson(state.lesson).id);
    scrollToLesson();
  }

  // After a lesson gets a new score: save it, send it to other devices and update what depends on it.
  function onScored() {
    save();
    sync.push();
    lessonView.renderMode(); // tips appear once the questions are checked
    progressView.render();
  }
  // After signing in or out, or clearing progress: other results are on the device.
  function onUserChange() {
    progressView.render();
    lessonView.render();
    profile.render();
  }
  // Pages shown in place of the lesson, by their address (#profile, #word), so the phone's Back button returns to the lesson.
  const PAGES = { profile, word: vocab };
  function showPage(name) {
    mock.exit();
    Object.values(PAGES).forEach(page => page.exit());
    PAGES[name].open();
  }
  function openPage(name) {
    menu.close();
    if (lessonIdFromUrl() === name) showPage(name);
    else location.hash = name;
  }
  const isPageOpen = () => Object.values(PAGES).some(page => page.isOpen());
  function openMock(action) {
    menu.close();
    mock.act(action);
  }
  const checkSentence = i => { if (dictation.checkSentence(i)) onScored(); };
  const checkAllSentences = () => { if (dictation.checkAll()) onScored(); };
  const checkQuiz = () => { if (quiz.check()) onScored(); };

  function restartDictation() {
    player.stop();
    dictation.clearDrafts();
    lessonView.render();
  }
  function restartQuiz() {
    quiz.render();
    lessonView.renderMode();
  }
  function chooseMode(mode) {
    state.mode = mode;
    save();
    lessonView.renderMode();
  }

  /* ---------- buttons ---------- */
  // Buttons that are always on the page, by id.
  const BUTTONS_BY_ID = {
    burger: menu.toggle,
    navclose: menu.close,
    play: player.toggleAll,
    check: checkAllSentences,
    reset: restartDictation,
    next: openNextLesson,
    qcheck: checkQuiz,
    qreset: restartQuiz,
    qnext: openNextLesson,
  };
  // Buttons drawn from data, by their data-* attribute. Each action gets the attribute's value.
  const BUTTONS_BY_DATA = {
    topic: openCourse,
    level: index => openLevel(Number(index)),
    lesson: openFromList,
    mode: chooseMode,
    mock: openMock,
    account: account.act,
    profile: action => action === 'open' ? openPage('profile') : profile.act(action),
    vocab: action => action === 'open' ? openPage('word') : action === 'close' ? openLesson(state.lesson) : vocab.act(action),
    signin: account.signIn,
    mockplay: index => mock.play(Number(index)),
    seg: index => player.playSentence(Number(index)),
    range: range => player.playRange(...range.split('-').map(Number)), // 'first-last'
    tip: index => player.playTip(Number(index)),
    chk: index => checkSentence(Number(index)),
  };
  document.addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (BUTTONS_BY_ID[button.id]) { BUTTONS_BY_ID[button.id](); return; }
    const key = Object.keys(BUTTONS_BY_DATA).find(name => name in button.dataset);
    if (key) BUTTONS_BY_DATA[key](button.dataset[key]);
  });

  /* ---------- typing and other input ---------- */
  // isComposing: Enter is also used to pick a word in some keyboards (e.g. Vietnamese, Japanese).
  const isEnter = e => e.key === 'Enter' && !e.isComposing;

  $('qs').addEventListener('keydown', e => {
    if (!e.target.dataset.q || !isEnter(e)) return;
    e.preventDefault();
    checkQuiz();
  });
  $('dict').addEventListener('input', e => {
    const index = e.target.dataset.i;
    if (!index) return;
    dictation.saveDraft(Number(index), e.target.value);
    lessonView.markWritten(Number(index), e.target.value);
  });
  // Enter = check the sentence, Ctrl/⌘ + Enter = replay it, Shift + Enter = new line.
  $('dict').addEventListener('keydown', e => {
    const index = e.target.dataset.i;
    if (!index || !isEnter(e)) return;
    const isReplay = e.ctrlKey || e.metaKey;
    if (!isReplay && e.shiftKey) return;
    e.preventDefault();
    if (isReplay) player.playSentence(Number(index));
    else checkSentence(Number(index));
  });
  // Space plays or stops the whole lesson, unless you are typing or on a control that uses Space itself.
  document.addEventListener('keydown', e => {
    if (e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey || $('lesson').hidden) return;
    if (e.target.closest('input, textarea, select, button, summary, a, [contenteditable]')) return;
    e.preventDefault();
    player.toggleAll();
  });
  $('rate').addEventListener('change', e => player.setSpeed(Number(e.target.value)));
  addEventListener('hashchange', () => {
    const id = lessonIdFromUrl();
    if (PAGES[id]) showPage(id);
    else if (id !== state.lesson || isPageOpen()) openLesson(id); // ignores unknown ids
  });

  // Settings shown on the profile page change here too.
  function onSyncUpdate() {
    progressView.render();
    profile.render();
  }

  /* ---------- start ---------- */
  progressView.render();
  lessonView.render();
  menu.init();
  mock.init(onScored);
  deviceVoice.init();
  offline.init();
  sync.init(onSyncUpdate);
  profile.init(onUserChange);
  account.init(onUserChange);
  vocab.init();
  if (PAGES[lessonIdFromUrl()]) showPage(lessonIdFromUrl());

  App.main = { openLesson, openPage };
})();
