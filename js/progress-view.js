// Everything that shows progress: course tabs, levels, the lesson list, overall progress and the lesson's status chip.
'use strict';

App.progressView = (() => {
  const { $, escapeHtml } = App.dom;
  const { courses, find, allLessons, lessonsOf, splitKind, groupByPart } = App.catalog;
  const { state, currentCourse, currentLevel, currentLevelIndex } = App.store;
  const { isLearned, countLearned, percentLearned } = App.progress;

  function renderCourseTabs() {
    $('topics').innerHTML = courses.map(course =>
      `<button data-topic="${course.id}" aria-pressed="${state.topic === course.id}">${escapeHtml(course.name)}<span>${percentLearned(lessonsOf(course))}%</span></button>`).join('');
  }

  function renderLevels() {
    $('levels').innerHTML = currentCourse().levels.map((level, i) =>
      `<button data-level="${i}" aria-pressed="${currentLevelIndex() === i}"><b>${escapeHtml(level.name)}</b><i>${percentLearned(level.lessons)}% done</i></button>`).join('');
  }

  // subtitle: the small text under the title.
  function lessonRow(lesson, i, subtitle) {
    const dictation = state.done[lesson.id], quiz = state.quiz[lesson.id];
    const learned = isLearned(lesson);
    const scores = [dictation && `Write ${dictation.best}%`, quiz && `Q ${quiz.best}%`].filter(Boolean).join(' · ');
    return `<li class="${learned ? 'done' : ''}"><button data-lesson="${lesson.id}" aria-current="${lesson.id === state.lesson}">
        <span class="n">${learned ? '✓' : i + 1}</span><span>${escapeHtml(lesson.title)}<small>${escapeHtml(subtitle)}</small></span>
        ${scores ? `<em>${scores}</em>` : ''}</button></li>`;
  }
  const flatList = lessons =>
    `<ul class="list">${lessons.map((lesson, i) => lessonRow(lesson, i, lesson.kind)).join('')}</ul>`;

  /* ---------- exam parts (TOEIC, IELTS) ---------- */
  // Which parts are unfolded. Opening a lesson unfolds its part; otherwise the learner's choice is kept.
  const openParts = new Set();
  let lastLessonId = null;
  const partKey = (course, level, part) => `${course.id}/${level.id}/${part}`;

  function unfoldCurrentPart() {
    if (state.lesson === lastLessonId) return;
    lastLessonId = state.lesson;
    const { course, level, lesson } = find(state.lesson);
    openParts.add(partKey(course, level, splitKind(lesson).part));
  }
  function partGroup(course, level, { label, name, lessons }) {
    const key = partKey(course, level, label), learned = countLearned(lessons);
    const rows = lessons.map((lesson, i) => lessonRow(lesson, i, splitKind(lesson).type)).join('');
    return `<details class="part" data-part="${escapeHtml(key)}"${openParts.has(key) ? ' open' : ''}>
      <summary><span><b>${escapeHtml(label)}</b> ${escapeHtml(name)}</span><em class="${learned === lessons.length ? 'done' : ''}" aria-label="${learned} of ${lessons.length} lessons done">${learned}/${lessons.length}</em></summary>
      <ul class="list">${rows}</ul></details>`;
  }
  function rememberToggledPart(e) {
    const { part } = e.target.dataset;
    if (!part) return;
    if (e.target.open) openParts.add(part);
    else openParts.delete(part);
  }

  // A way into the mock test (see mock.js), for courses that have one.
  function mockButton(course, level) {
    if (!course.mock) return '';
    const best = App.mock.bestResult(course, level);
    return `<button class="mockcard" data-mock="intro"><b>Take a mock test</b>
      <span>${App.mock.questionCount(course)} questions · ${course.mock.minutes} minutes${best ? ` · best ${best.best}%` : ''}</span></button>`;
  }

  function renderLessonList() {
    const course = currentCourse(), level = currentLevel(), percent = percentLearned(level.lessons);
    const parts = groupByPart(course, level);
    unfoldCurrentPart();
    $('course').innerHTML = `<h2>${escapeHtml(course.name)} ${escapeHtml(level.name)}</h2><p>${escapeHtml(level.desc)}</p>
    <div class="pct"><b>${percent}%</b><span>${countLearned(level.lessons)} of ${level.lessons.length} lessons done</span></div>
    <div class="bar"><i style="width:${percent}%"></i></div>
    ${mockButton(course, level)}
    ${parts ? `<div class="parts">${parts.map(part => partGroup(course, level, part)).join('')}</div>` : flatList(level.lessons)}`;
  }

  function renderOverall() {
    const lessons = allLessons();
    $('all').innerHTML = `Overall progress: ${countLearned(lessons)} of ${lessons.length} lessons` + courses.map(course => {
      const percent = percentLearned(lessonsOf(course));
      return `<div><span>${escapeHtml(course.name)}<span class="bar"><i style="width:${percent}%"></i></span></span><span>${percent}%</span></div>`;
    }).join('');
  }

  function renderStatusChip() {
    const dictation = state.done[state.lesson], quiz = state.quiz[state.lesson];
    const scores = [dictation && `Writing best ${dictation.best}%`, quiz && `Questions best ${quiz.best}%`].filter(Boolean);
    $('status').className = scores.length ? 'chip ok' : 'chip';
    $('status').textContent = scores.length ? 'Done · ' + scores.join(' · ') : 'Not started';
  }

  function render() {
    renderCourseTabs();
    renderLevels();
    renderLessonList();
    renderOverall();
    renderStatusChip();
  }

  // 'toggle' events do not bubble, so listen in the capture phase.
  $('course').addEventListener('toggle', rememberToggledPart, true);

  return { render };
})();
