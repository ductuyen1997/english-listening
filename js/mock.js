// Mock test: a short timed exam made of questions from the chosen level (see "mock" in data/courses.js).
// Each recording plays once, at normal speed and without pausing. Answers are only shown at the end.
'use strict';

App.mock = (() => {
  const { $, escapeHtml, ICON } = App.dom;
  const { questionsFor, splitKind } = App.catalog;
  const { state, currentCourse, currentLevel, currentLesson } = App.store;
  const { recordScore } = App.progress;
  const { shuffle, parseLesson, itemHtml, transcriptHtml, readAnswer, checkQuestion } = App.questions;
  const { recordings, player, lessonView } = App;

  const PREFIX = 'm';              // of the questions' ids on the page
  const LAST_MINUTE_MS = 60 * 1000;

  // The test on screen, or null:
  //   { course, level, groups, current: index of the group on screen, played: Set of group indexes,
  //     isPlaying, deadline, timer, isRunning }
  // A group is one recording with its questions: { part, lesson, first, last, questions, start }.
  //   first, last = sentences to play; start = number of questions before this group.
  let test = null;
  let onScored = () => {};

  const resultKey = (course, level) => `${course.id}/${level.id}`;
  const bestResult = (course, level) => state.mock[resultKey(course, level)];
  const questionCount = course => course.mock.parts.reduce((sum, rule) => sum + rule.lessons * rule.questions, 0);

  /* ---------- choosing the questions ---------- */
  function groupsFromLesson(lesson, rule) {
    const all = parseLesson(lesson);
    // Take some questions at random, but keep them in the order of the recording.
    const picked = shuffle(all.keys()).slice(0, rule.questions).sort((a, b) => a - b).map(i => all[i]);
    const group = { part: rule.part, lesson, first: 0, last: lesson.seg.length - 1, questions: picked };
    if (!picked[0].sentences) return [group];
    // TOEIC Part 2: every question has its own recording.
    return picked.map(question => ({ ...group, first: question.sentences[0], last: question.sentences[1], questions: [question] }));
  }
  function groupsForRule(level, rule) {
    const suitable = level.lessons.filter(lesson => {
      const { part, type } = splitKind(lesson);
      return part === rule.part && (!rule.type || type === rule.type)
        && questionsFor(lesson.id).length >= (rule.minQuestions || rule.questions);
    });
    return shuffle(shuffle(suitable).slice(0, rule.lessons).flatMap(lesson => groupsFromLesson(lesson, rule)));
  }
  function buildGroups(course, level) {
    const groups = course.mock.parts.flatMap(rule => groupsForRule(level, rule));
    let start = 0;
    for (const group of groups) { group.start = start; start += group.questions.length; }
    return groups;
  }
  // Every question of the test with its number on the page: [{ question, i, part }].
  const allQuestions = () => test.groups.flatMap(({ questions, start, part }) =>
    questions.map((question, n) => ({ question, i: start + n, part })));

  /* ---------- screens ---------- */
  function showScreen(html) {
    document.body.classList.add('in-mock');
    $('lesson').hidden = true;
    $('mock').hidden = false;
    $('mock').innerHTML = html;
    scrollTo(0, 0);
  }

  // Rules first: the clock starts when the learner is ready.
  function showIntro() {
    const course = currentCourse(), level = currentLevel(), best = bestResult(course, level);
    player.stop();
    showScreen(`<h2>${escapeHtml(course.name)} ${escapeHtml(level.name)} mock test</h2>
      <p class="mocklead">${questionCount(course)} questions · ${course.mock.minutes} minutes${best ? ` · your best: ${best.best}%` : ''}</p>
      <ul class="mockrules">
        <li>Read the questions first, then play the recording.</li>
        <li>Each recording plays only once, and you can't pause it or slow it down. Moving to another question stops it.</li>
        <li>You can go back and change your answers until the time is up.</li>
        <li>Spelling counts. Your score and the explanations appear at the end.</li>
      </ul>
      <div class="acts"><button class="btn" data-mock="start">Start the test</button>
        <button class="btn ghost" data-mock="exit">Back to lessons</button></div>`);
  }

  function groupTitle({ part, start, questions }) {
    const from = start + 1, to = start + questions.length;
    return `${part} · ${from === to ? `Question ${from}` : `Questions ${from}–${to}`}`;
  }
  function groupHtml(group, index) {
    const { lesson, questions, start } = group;
    const items = questions.map((question, n) => itemHtml(question, start + n, PREFIX)).join('');
    return `<section class="mockgroup" data-group="${index}" hidden>
      <h3>${escapeHtml(groupTitle(group))}</h3>
      ${lesson.photo ? `<div class="scene ph">${lessonView.sceneHtml(lesson)}</div>` : ''}
      ${lesson.graphic ? `<div class="graphic${lesson.graphic.map ? ' map' : ''}">${lessonView.graphicHtml(lesson.graphic)}</div>` : ''}
      <button class="btn mockplay" data-mockplay="${index}">${ICON.play}<span>Play the recording</span></button>
      <ol class="qs" style="counter-reset:q ${start}">${items}</ol>
      <div class="mockreview" hidden></div>
    </section>`;
  }
  function start() {
    stopTimer();
    const course = currentCourse(), level = currentLevel();
    test = { course, level, groups: buildGroups(course, level), current: 0, played: new Set(), isPlaying: false, isRunning: true };
    showScreen(`<div class="mockbar"><b id="mocktime" role="timer"></b><span id="mockpos"></span>
        <button class="mini" data-mock="askExit">Leave the test</button></div>
      <div class="mockask" id="mockask" role="alert" hidden></div>
      <div id="mockresult"></div>
      ${test.groups.map(groupHtml).join('')}
      <div class="acts" id="mocknav"><button class="btn ghost" data-mock="previous" id="mockprev">Back</button>
        <button class="btn" data-mock="next" id="mocknext"></button></div>`);
    test.deadline = Date.now() + course.mock.minutes * 60 * 1000;
    test.timer = setInterval(tick, 500);
    tick();
    showGroup(0);
  }

  // Moving to another group stops the recording that is playing. It still counts as played.
  function showGroup(index) {
    player.stop();
    test.isPlaying = false;
    test.current = index;
    hideAsk();
    document.querySelectorAll('.mockgroup').forEach((section, i) => { section.hidden = i !== index; });
    $('mockpos').textContent = `Step ${index + 1} of ${test.groups.length}`;
    renderControls();
    recordings.preloadLessons(test.groups.slice(index, index + 2).map(group => group.lesson));
    scrollTo(0, 0);
  }
  function renderControls() {
    const { current, groups, isPlaying, isRunning, played } = test;
    document.querySelectorAll('[data-mockplay]').forEach((button, i) => {
      const isUsed = isRunning && played.has(i);
      button.disabled = isPlaying || isUsed;
      button.querySelector('span').textContent = isPlaying && i === playingIndex ? 'Playing…'
        : isUsed ? 'Already played' : isRunning ? 'Play the recording' : 'Listen again';
    });
    $('mockprev').disabled = current === 0;
    $('mocknext').textContent = current === groups.length - 1 ? 'Finish the test' : 'Next';
  }

  let playingIndex = null;
  function play(index) {
    const { lesson, first, last } = test.groups[index];
    if (test.isPlaying || (test.isRunning && test.played.has(index))) return;
    test.played.add(index);
    test.isPlaying = true;
    playingIndex = index;
    renderControls();
    player.playExam(lesson, first, last, () => {
      test.isPlaying = false;
      renderControls();
    });
  }

  /* ---------- time ---------- */
  function tick() {
    const left = Math.max(0, test.deadline - Date.now()), seconds = Math.ceil(left / 1000);
    $('mocktime').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    $('mocktime').classList.toggle('low', left <= LAST_MINUTE_MS);
    if (!left) finish(true);
  }
  function stopTimer() { if (test) clearInterval(test.timer); }

  /* ---------- asking before leaving or finishing ---------- */
  // Asked on the page, because the browser's own confirm box is blocked where the app is embedded in another site.
  function ask(text, yesLabel, action) {
    $('mockask').innerHTML = `<p>${escapeHtml(text)}</p><div><button class="mini" data-mock="${action}">${yesLabel}</button>
      <button class="mini" data-mock="keepGoing">Keep going</button></div>`;
    $('mockask').hidden = false;
    $('mockask').scrollIntoView({ block: 'center' });
  }
  function hideAsk() { $('mockask').hidden = true; }
  const askExit = () => ask('Leave the test? Your answers will be lost.', 'Leave', 'exit');

  function next() {
    if (test.current < test.groups.length - 1) { showGroup(test.current + 1); return; }
    const blank = allQuestions().filter(({ question, i }) => !readAnswer(question, i, PREFIX)).length;
    if (blank) ask(`${blank} ${blank === 1 ? 'question has' : 'questions have'} no answer yet. Finish anyway?`, 'Finish', 'finish');
    else finish();
  }
  const previous = () => showGroup(Math.max(0, test.current - 1));

  /* ---------- result ---------- */
  function scoreMessage(score) {
    if (score >= 85) return 'Excellent! Try the next level, or take another test to confirm it.';
    if (score >= 60) return 'Good work. Practise the lessons of your weakest part, then try again.';
    return 'Keep practising: go through the lessons part by part, then take another test.';
  }
  function finish(isTimeUp = false) {
    if (!test || !test.isRunning) return;
    stopTimer();
    player.stop();
    test.isRunning = test.isPlaying = false;

    // As in the real test, a misspelt answer (half a point in lessons) is wrong here.
    const results = allQuestions().map(({ question, i, part }) => ({ part, isRight: checkQuestion(question, i, PREFIX) === 1 }));
    const countRight = list => list.filter(result => result.isRight).length;
    const right = countRight(results), score = Math.round(100 * right / results.length);
    recordScore('mock', resultKey(test.course, test.level), score, true);

    const partRows = test.course.mock.parts.map(({ part }) => {
      const ofPart = results.filter(result => result.part === part);
      const percent = Math.round(100 * countRight(ofPart) / ofPart.length);
      return `<div><span>${escapeHtml(part)} ${escapeHtml(test.course.parts[part] || '')}</span>
        <span class="bar"><i style="width:${percent}%"></i></span><b>${countRight(ofPart)}/${ofPart.length}</b></div>`;
    });
    $('mockresult').innerHTML = `<h2>${isTimeUp ? "Time's up" : 'Your result'}</h2>
      <div class="score"><b>${score}%</b><div><p><strong>${right} of ${results.length} correct.</strong></p><p>${scoreMessage(score)}</p></div></div>
      <div class="mockparts">${partRows.join('')}</div>
      <div class="acts"><button class="btn" data-mock="start">Take another test</button>
        <button class="btn ghost" data-mock="exit">Back to lessons</button></div>
      <h2 class="mockanswers">Answers</h2>`;
    showReview();
    onScored();
  }
  // All questions on one page, with transcripts. Recordings can now be played again.
  function showReview() {
    hideAsk();
    document.querySelector('.mockbar').hidden = true;
    $('mocknav').hidden = true;
    document.querySelectorAll('#mock .qs input').forEach(input => { input.disabled = true; });
    document.querySelectorAll('.mockgroup').forEach((section, index) => {
      const { lesson, first, last } = test.groups[index];
      section.hidden = false;
      const review = section.querySelector('.mockreview');
      review.hidden = false;
      review.innerHTML = `<details class="trans"><summary>Show the transcript</summary>${transcriptHtml(lesson, first, last)}</details>
        <button class="mini" data-lesson="${lesson.id}">Practise this lesson: ${escapeHtml(lesson.title)}</button>`;
    });
    renderControls();
    scrollTo(0, 0);
  }

  // Back to the lessons. Safe to call when no test is open.
  function exit() {
    if ($('mock').hidden) return;
    stopTimer();
    player.stop();
    test = null;
    document.body.classList.remove('in-mock');
    $('mock').hidden = true;
    $('mock').innerHTML = '';
    $('lesson').hidden = false;
    recordings.preloadLessons([currentLesson()]);
    scrollTo(0, 0);
  }

  const ACTIONS = { intro: showIntro, start, next, previous, askExit, keepGoing: hideAsk, finish: () => finish(), exit };
  const act = action => ACTIONS[action]();

  // whenScored() is called after a test gets a score.
  function init(whenScored) {
    onScored = whenScored;
    // Ask before closing or reloading the page in the middle of a test.
    addEventListener('beforeunload', e => { if (test && test.isRunning) e.preventDefault(); });
  }

  return { init, act, play, exit, bestResult, questionCount };
})();
