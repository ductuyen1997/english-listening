// The profile page (#profile): the learner's account, progress and settings. Opened from the button at the top.
// Settings are saved on this device. The account part is drawn by account.js.
'use strict';

App.profile = (() => {
  const { $, escapeHtml } = App.dom;
  const { courses, lessonsOf } = App.catalog;
  const { state, save, clearResults } = App.store;
  const { countLearned, percentLearned } = App.progress;
  const { player, account, mock } = App;

  // [value, label] pairs, in the order shown.
  const THEMES = [['auto', 'Same as device'], ['light', 'Light'], ['dark', 'Dark']];
  const SPEEDS = [['0.7', '0.7×'], ['0.85', '0.85×'], ['1', '1× (normal)'], ['1.15', '1.15×']];
  const MODES = [['quiz', 'Answer questions'], ['dict', 'Write what you hear']];

  let isClearing = false; // asking whether to clear the progress on this device
  let onResultsChange = () => {};

  const isOpen = () => !$('profile').hidden;

  /* ---------- theme ---------- */
  // Also applied by the small script at the top of index.html, before the page is drawn.
  function applyTheme() {
    if (state.theme === 'light' || state.theme === 'dark') document.documentElement.dataset.theme = state.theme;
    else delete document.documentElement.dataset.theme;
  }

  /* ---------- drawing ---------- */
  function progressHtml() {
    const courseRows = courses.map(course => {
      const lessons = lessonsOf(course), percent = percentLearned(lessons);
      return `<div class="prow2"><span>${escapeHtml(course.name)}</span><span class="bar"><i style="width:${percent}%"></i></span>
        <b>${countLearned(lessons)}/${lessons.length}</b></div>`;
    });
    const mockRows = courses.filter(course => course.mock).flatMap(course => course.levels.map(level => {
      const best = mock.bestResult(course, level);
      return `<li><span>${escapeHtml(course.name)} ${escapeHtml(level.name)}</span>
        <b>${best ? `${best.best}% <small>· ${best.tries} ${best.tries === 1 ? 'test' : 'tests'}</small>` : '<small>Not taken yet</small>'}</b></li>`;
    }));
    return `<h3>Your progress</h3>${courseRows.join('')}
      <h4>Best mock test scores</h4><ul class="mocklist">${mockRows.join('')}</ul>`;
  }

  // A group of choices that look like buttons. name = the setting.
  function choiceHtml(name, label, options, value) {
    const items = options.map(([key, text]) =>
      `<label><input type="radio" name="${name}" value="${key}"${String(value) === key ? ' checked' : ''}><span>${escapeHtml(text)}</span></label>`);
    return `<fieldset class="choice"><legend>${escapeHtml(label)}</legend><div>${items.join('')}</div></fieldset>`;
  }
  function settingsHtml() {
    return `<h3>Settings</h3>
      ${choiceHtml('theme', 'Appearance', THEMES, state.theme || 'auto')}
      ${choiceHtml('rate', 'Playback speed', SPEEDS, state.rate)}
      ${choiceHtml('mode', 'Exercise to show first', MODES, state.mode)}
      <p class="hint">Settings are saved on this device. Mock tests always play at normal speed.</p>`;
  }

  // Signed-in learners keep their results in the account, so they are only removed by signing out.
  function deviceHtml() {
    if (state.owner) {
      return `<h3>This device</h3><p class="hint">When you sign out, your results are removed from this device. They stay in your account.</p>`;
    }
    if (isClearing) {
      return `<h3>Clear your progress?</h3>
        <p>All scores and mock test results on this device will be deleted. This can't be undone.</p>
        <div class="acts"><button class="btn danger" data-profile="clear">Clear progress</button>
          <button class="btn ghost" data-profile="keep">Cancel</button></div>`;
    }
    return `<h3>This device</h3><p class="hint">Your results are saved only in this browser${account.isAvailable() ? '. Sign in above to keep them safe and use them on other devices' : ''}.</p>
      <div class="acts"><button class="btn ghost" data-profile="askClear">Clear my progress</button></div>`;
  }

  function render() {
    if (!isOpen()) return;
    $('pprogress').innerHTML = progressHtml();
    $('psettings').innerHTML = settingsHtml();
    $('pdevice').innerHTML = deviceHtml();
  }

  /* ---------- opening and closing ---------- */
  function open() {
    player.stop();
    isClearing = false;
    document.body.classList.add('in-page');
    $('lesson').hidden = true;
    $('profile').hidden = false;
    $('profilebtn').setAttribute('aria-current', 'page');
    render();
    account.prepare();
    scrollTo(0, 0);
  }
  // Back to the lessons. Safe to call when the page is not open.
  function exit() {
    if (!isOpen()) return;
    document.body.classList.remove('in-page');
    $('profile').hidden = true;
    $('profilebtn').removeAttribute('aria-current');
    $('lesson').hidden = false;
    scrollTo(0, 0);
  }

  /* ---------- changing settings ---------- */
  const SETTINGS = {
    theme: value => { state.theme = value === 'auto' ? null : value; applyTheme(); },
    rate: value => player.setSpeed(Number(value)),
    mode: value => { state.mode = value; },
  };
  function changeSetting(e) {
    const set = SETTINGS[e.target.name];
    if (!set) return;
    set(e.target.value);
    save();
  }

  function setClearing(value) {
    isClearing = value;
    render();
  }
  function clearProgress() {
    clearResults();
    save();
    isClearing = false;
    onResultsChange();
    render();
  }
  const ACTIONS = { close: () => App.main.openLesson(state.lesson), askClear: () => setClearing(true), keep: () => setClearing(false), clear: clearProgress };
  const act = action => ACTIONS[action]();

  // whenResultsChange() is called after the results on this device were cleared.
  function init(whenResultsChange) {
    onResultsChange = whenResultsChange;
    applyTheme();
    $('psettings').addEventListener('change', changeSetting);
    $('profilebtn').hidden = false;
  }

  return { init, open, exit, act, render, isOpen };
})();
