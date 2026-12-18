// The learner's saved state (kept in localStorage) and which lesson is open.
'use strict';

App.store = (() => {
  const { courses, find } = App.catalog;
  const STORAGE_KEY = 'nghe.v1';

  // Already saved on learners' devices: do not rename these fields.
  const state = {
    topic: 'toeic', // open course id
    level: {},      // course id -> index of the chosen level
    lesson: null,   // open lesson id
    mode: 'quiz',   // 'quiz' (answer questions) or 'dict' (write what you hear)
    rate: 1,        // playback speed
    voice: {},      // device voices picked per speaker (see device-voice.js)
    done: {},       // lesson id -> dictation result { best, tries, at }
    quiz: {},       // lesson id -> questions result { best, tries, at }
    mock: {},       // 'course id/level id' -> mock test result { best, tries, at }
    drafts: {},     // lesson id -> sentences typed so far
    theme: null,    // 'light' or 'dark'; null = same as the device (see profile.js)
    owner: null,    // account id of the learner these results belong to (see account.js), null without an account
  };

  function load() {
    try { Object.assign(state, JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}); } catch (e) { /* storage blocked or damaged: start fresh */ }
    // Settings from older versions that are no longer used.
    delete state.engine;
    delete state.aiv;
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage blocked or full: carry on unsaved */ }
  }

  // Whose results are in localStorage now; another tab may have changed it.
  function savedOwner() {
    try { return (JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}).owner || null; } catch (e) { return null; }
  }
  // Start without results, keeping the settings.
  function clearResults() {
    Object.assign(state, { done: {}, quiz: {}, mock: {}, drafts: {} });
  }

  const lessonIdFromUrl = () => location.hash.slice(1);
  const currentCourse = () => courses.find(c => c.id === state.topic) || courses[0];
  const currentLevelIndex = () => state.level[currentCourse().id] || 0;
  const currentLevel = () => currentCourse().levels[currentLevelIndex()];
  const currentLesson = () => find(state.lesson).lesson;

  // Opening a lesson also selects its course and level.
  function selectLesson(id) {
    const { course, levelIndex } = find(id);
    state.lesson = id;
    state.topic = course.id;
    state.level[course.id] = levelIndex;
  }

  // First lesson to show: the one in the URL, then the last one opened, then the first of the course.
  function selectInitialLesson() {
    const id = [lessonIdFromUrl(), state.lesson].find(find) || currentLevel().lessons[0].id;
    selectLesson(id);
  }

  load();
  selectInitialLesson();

  return { state, save, savedOwner, clearResults, lessonIdFromUrl, currentCourse, currentLevelIndex, currentLevel, currentLesson, selectLesson };
})();
