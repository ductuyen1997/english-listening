// "Answer questions": multiple-choice and gap-fill questions about the lesson.
'use strict';

App.quiz = (() => {
  const { $, escapeHtml, ICON, showNextButton } = App.dom;
  const { questionsFor, speakersOf } = App.catalog;
  const { state, currentLesson } = App.store;
  const { recordScore } = App.progress;
  const { scoreGap } = App.text;

  // The data files keep questions as short arrays (see data/q-*.js); give the fields names here.
  //   gap fill:        [text, 'answer|other accepted answer', why]
  //   multiple choice: [text, [options], correct option index, why, [first, last] sentence to play (optional)]
  function parseQuestion(raw, _, all) {
    if (typeof raw[1] === 'string') {
      const [text, acceptedAnswers, why] = raw;
      return { isGap: true, text, acceptedAnswers, why };
    }
    const [text, options, correct, why, sentences] = raw;
    const isShared = all.some(other => other !== raw && other[1] === options);
    return { isGap: false, text, options, correct, why, sentences, order: optionOrder(options, isShared) };
  }

  // Options are shown in a new random order each time, so the answer's position gives nothing away.
  // These stay in order: lists that are themselves an order (Statement 1, 2, 3...; Response 1, 2, 3), and a list
  // shared by several questions (matching tasks, letters on a plan).
  function optionOrder(options, isShared) {
    const order = options.map((_, i) => i);
    if (isShared || options.every(option => /^(Statement|Response) \d/.test(option))) return order;
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  let questions = [];     // parsed questions of the open lesson; order = option indexes as shown on screen
  let checked = false;    // whether the answers have been checked since the last render

  const hasQuestions = () => questionsFor(state.lesson).length > 0;
  const isChecked = () => checked;
  const optionLetter = position => String.fromCharCode(65 + position);

  // 'B. A conference venue', or just 'B' when the option is itself a letter on a plan.
  function optionLabel({ options, order }, position) {
    const letter = optionLetter(position), text = options[order[position]];
    return text === letter ? letter : `${letter}. ${escapeHtml(text)}`;
  }

  /* ---------- rendering ---------- */
  function answerHtml(question, i) {
    if (question.isGap) {
      return `<input class="gap" type="text" data-q="${i}" autocomplete="off" spellcheck="false" aria-label="Answer to question ${i + 1}">`;
    }
    const options = question.order.map((option, position) =>
      `<label><input type="radio" name="q${i}" value="${option}"> <span>${optionLabel(question, position)}</span></label>`);
    return `<div class="opts" role="radiogroup">${options.join('')}</div>`;
  }
  // TOEIC Part 2: each question plays its own sentences, the question and the spoken responses.
  function playButton({ sentences }, i) {
    if (!sentences) return '';
    return `<button class="sp" data-range="${sentences.join('-')}" aria-label="Play question ${i + 1}">${ICON.speaker}</button>`;
  }
  function renderTranscript(lesson) {
    const speakers = speakersOf(lesson);
    const showSpeakers = speakers.size > 1 && !speakers.has('N');
    $('transtext').innerHTML = lesson.seg.map(([speaker, text]) =>
      `<p>${showSpeakers ? `<span>${speaker}</span>` : ''}${escapeHtml(text)}</p>`).join('');
    $('trans').hidden = true;
    $('trans').open = false;
  }
  function render() {
    const lesson = currentLesson();
    questions = questionsFor(lesson.id).map(parseQuestion);
    checked = false;
    $('qs').innerHTML = questions.map((question, i) =>
      `<li id="q-${i}"><div class="qq">${escapeHtml(question.text)}${playButton(question, i)}</div>${answerHtml(question, i)}<div class="qres" hidden></div></li>`).join('');
    renderTranscript(lesson);
    $('qscore').innerHTML = '';
    $('qmsg').textContent = '';
    showNextButton('qnext', false);
  }

  /* ---------- checking ---------- */
  // The typed text, or the chosen option index as text; '' if not answered.
  function readAnswer(question, i) {
    if (question.isGap) return document.querySelector(`#q-${i} .gap`).value.trim();
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    return chosen ? chosen.value : '';
  }

  // Both return { points, feedback }: points is 1, 0.5 (gap answer misspelt) or 0.
  function checkGap(question, answer) {
    const points = answer ? scoreGap(question.text, question.acceptedAnswers, answer) : 0;
    const right = `The answer is <b>${escapeHtml(question.acceptedAnswers.split('|')[0])}</b>.`;
    let verdict;
    if (points === 1) verdict = '<b class="good">Correct.</b>';
    else if (points) verdict = `<b class="mid">Nearly: check the spelling.</b> ${right} In the real test, a misspelt answer is marked wrong.`;
    else verdict = `<b class="low">${answer ? 'Not quite.' : 'No answer.'}</b> ${right}`;
    return { points, feedback: `${verdict}<br>${escapeHtml(question.why)}` };
  }
  function checkChoice(question, answer) {
    const points = answer !== '' && Number(answer) === question.correct ? 1 : 0;
    const verdict = points ? '<b class="good">Correct.</b>'
      : `<b class="low">${answer ? 'Not quite.' : 'No answer.'}</b> The answer is <b>${optionLetter(question.order.indexOf(question.correct))}</b>.`;
    return { points, feedback: `${verdict} ${escapeHtml(question.why)}` };
  }
  function highlightOptions(item, question, answer) {
    item.querySelectorAll('.opts label').forEach((label, position) => {
      const option = question.order[position], isCorrect = option === question.correct;
      label.classList.toggle('right', isCorrect);
      label.classList.toggle('wrong', !isCorrect && String(option) === answer);
    });
  }
  // Show the result of one question and return its points.
  function checkQuestion(question, i, answer) {
    const item = $('q-' + i), box = item.querySelector('.qres');
    const { points, feedback } = question.isGap ? checkGap(question, answer) : checkChoice(question, answer);
    if (!question.isGap) highlightOptions(item, question, answer);
    item.className = points === 1 ? 'ok' : points ? 'half' : 'bad';
    box.innerHTML = feedback;
    box.hidden = false;
    return points;
  }

  function scoreMessage(score) {
    if (score === 100) return 'Perfect! Now try writing it word for word.';
    if (score >= 60) return 'Good. Open the transcript and listen again for the ones you missed.';
    return 'Listen again at a slower speed, then read the tips and the transcript.';
  }

  // Check all answers. Returns whether the lesson got a new score.
  function check() {
    const answers = questions.map(readAnswer);
    if (!answers.some(Boolean)) {
      $('qmsg').textContent = 'Answer at least one question first.';
      return false;
    }
    $('qmsg').textContent = '';
    const points = questions.reduce((sum, question, i) => sum + checkQuestion(question, i, answers[i]), 0);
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
