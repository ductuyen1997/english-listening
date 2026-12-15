// "Answer questions": the questions of the open lesson.
'use strict';

App.quiz = (() => {
  const { $, ICON, showNextButton } = App.dom;
  const { questionsFor } = App.catalog;
  const { state, currentLesson } = App.store;
  const { recordScore } = App.progress;
  const { parseLesson, itemHtml, transcriptHtml, readAnswer, checkQuestion } = App.questions;

  const PREFIX = 'q';     // of the questions' ids on the page
  let questions = [];     // parsed questions of the open lesson
  let checked = false;    // whether the answers have been checked since the last render

  const hasQuestions = () => questionsFor(state.lesson).length > 0;
  const isChecked = () => checked;

  // TOEIC Part 2: each question plays its own sentences, the question and the spoken responses.
  function playButton({ sentences }, i) {
    if (!sentences) return '';
    return `<button class="sp" data-range="${sentences.join('-')}" aria-label="Play question ${i + 1}">${ICON.speaker}</button>`;
  }
  function render() {
    const lesson = currentLesson();
    questions = parseLesson(lesson);
    checked = false;
    $('qs').innerHTML = questions.map((question, i) => itemHtml(question, i, PREFIX, playButton(question, i))).join('');
    $('transtext').innerHTML = transcriptHtml(lesson);
    $('trans').hidden = true;
    $('trans').open = false;
    $('qscore').innerHTML = '';
    $('qmsg').textContent = '';
    showNextButton('qnext', false);
  }

  function scoreMessage(score) {
    if (score === 100) return 'Perfect! Now try writing it word for word.';
    if (score >= 60) return 'Good. Open the transcript and listen again for the ones you missed.';
    return 'Listen again at a slower speed, then read the tips and the transcript.';
  }

  // Check all answers. Returns whether the lesson got a new score.
  function check() {
    if (!questions.some((question, i) => readAnswer(question, i, PREFIX))) {
      $('qmsg').textContent = 'Answer at least one question first.';
      return false;
    }
    $('qmsg').textContent = '';
    const points = questions.reduce((sum, question, i) => sum + checkQuestion(question, i, PREFIX), 0);
    const score = Math.round(100 * points / questions.length);
    recordScore('quiz', state.lesson, score, !checked);
    checked = true;

    const pointsText = `${Math.floor(points)}${points % 1 ? '½' : ''}`;
    $('qscore').innerHTML = `<div class="score"><b>${score}%</b><div><p><strong>${pointsText} of ${questions.length} correct.</strong></p><p>${scoreMessage(score)}</p></div></div>`;
    $('trans').hidden = false;
    showNextButton('qnext', true);
    return true;
  }

  return { render, check, hasQuestions, isChecked };
})();
