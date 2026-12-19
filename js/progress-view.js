// Everything that shows progress: course tabs, levels, the lesson list, overall progress and the lesson's status chip.
'use strict';

App.progressView = (() => {
  const { $, escapeHtml } = App.dom;
  const { courses, find, allLessons, lessonsOf, splitKind, groupByPart } = App.catalog;
  const { state, currentCourse, currentLevel, currentLevelIndex } = App.store;
  const { isLearned, countLearned, percentLearned } = App.progress;

  const svg = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const COURSE_ICON = {
    toeic: svg('<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>'),
    ielts: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),
    it: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>'),
  };
  function renderCourseTabs() {
    $('topics').innerHTML = courses.map(course =>
      `<button data-topic="${course.id}" aria-pressed="${state.topic === course.id}">${COURSE_ICON[course.id] || ''}${escapeHtml(course.name)}<span>${percentLearned(lessonsOf(course))}%</span></button>`).join('');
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
    const isCurrent = lesson.id === state.lesson;
    const mark = learned ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 12.5 4 4 8-9"/></svg>' : '';
    return `<li class="${learned ? 'done' : ''}"><button data-lesson="${lesson.id}" aria-current="${isCurrent}">
        <span class="n" aria-label="${learned ? 'Done' : `Lesson ${i + 1}`}">${mark}</span><span>${escapeHtml(lesson.title)}<small>${isCurrent ? 'Current' : escapeHtml(subtitle)}</small></span>
        ${scores ? `<em>${scores}</em>` : isCurrent ? '<em class="zero">0%</em>' : ''}</button></li>`;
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
      <summary><span><b>${escapeHtml(label)}${name ? ':' : ''}</b> ${escapeHtml(name)}</span><em class="${learned === lessons.length ? 'done' : ''}" aria-label="${learned} of ${lessons.length} lessons done">${learned}/${lessons.length}</em></summary>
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
    return `<button class="mockcard" data-mock="intro"><span class="mic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="7"/><path d="M12 10.5V14l2 1.5M10 3h4"/></svg></span>
      <span><b>Take a Mock Test</b><span>${App.mock.questionCount(course)} questions · ${course.mock.minutes} mins${best ? ` · best ${best.best}%` : ''}</span></span></button>`;
  }

  function renderLessonList() {
    const course = currentCourse(), level = currentLevel(), percent = percentLearned(level.lessons);
    const parts = groupByPart(course, level);
    unfoldCurrentPart();
    $('course').innerHTML = `<h2>${escapeHtml(course.name)} ${escapeHtml(level.name)}</h2><p>${escapeHtml(level.desc)}</p>
    <div class="pct"><span class="ring" style="--p:${percent}" aria-hidden="true"></span>
      <div><div class="pnum"><b>${percent}%</b><span>${countLearned(level.lessons)} of ${level.lessons.length} lessons</span></div>
      <div class="bar"><i style="width:${percent}%"></i></div></div></div>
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

  // Days in a row with a result, ending today or yesterday. Only the latest time of each result is kept,
  // so this can undercount, never overcount.
  function streakDays() {
    const dayOf = time => Math.floor((time - new Date(time).getTimezoneOffset() * 60000) / 86400000);
    const days = new Set(['done', 'quiz', 'mock'].flatMap(exercise =>
      Object.values(state[exercise] || {}).map(result => result.at).filter(Boolean).map(dayOf)));
    let day = dayOf(Date.now());
    if (!days.has(day)) day--;
    let count = 0;
    while (days.has(day - count)) count++;
    return count;
  }
  function renderStreak() {
    const days = streakDays();
    $('streak').hidden = !days;
    $('streak').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></svg>Streak <b>🔥 ${days}d</b>`;
    $('streak').setAttribute('aria-label', `Streak: ${days} ${days === 1 ? 'day' : 'days'} in a row`);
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
    renderStreak();
  }

  // 'toggle' events do not bubble, so listen in the capture phase.
  $('course').addEventListener('toggle', rememberToggledPart, true);

  return { render };
})();
