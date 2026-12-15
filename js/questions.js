// Drawing and checking single questions. Used by quiz.js (one lesson) and mock.js (mock test).
'use strict';

App.questions = (() => {
  const { $, escapeHtml } = App.dom;
  const { questionsFor, speakersOf } = App.catalog;
  const { scoreGap } = App.text;

  // Returns a new list in random order.
  function shuffle(list) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  /* ---------- reading the data files ---------- */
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
  const parseLesson = lesson => questionsFor(lesson.id).map(parseQuestion);

  // Options are shown in a new random order each time, so the answer's position gives nothing away.
  // These stay in order: lists that are themselves an order (Statement 1, 2, 3...; Response 1, 2, 3), and a list
  // shared by several questions (matching tasks, letters on a plan).
  function optionOrder(options, isShared) {
    const order = options.map((_, i) => i);
    const isFixed = isShared || options.every(option => /^(Statement|Response) \d/.test(option));
    return isFixed ? order : shuffle(order);
  }

  /* ---------- drawing ---------- */
  const optionLetter = position => String.fromCharCode(65 + position);
  // 'B. A conference venue', or just 'B' when the option is itself a letter on a plan.
  function optionLabel({ options, order }, position) {
    const letter = optionLetter(position), text = options[order[position]];
    return text === letter ? letter : `${letter}. ${escapeHtml(text)}`;
  }
  function answerHtml(question, i, prefix) {
    if (question.isGap) {
      return `<input class="gap" type="text" data-q="${i}" autocomplete="off" spellcheck="false" aria-label="Answer to question ${i + 1}">`;
    }
    const options = question.order.map((option, position) =>
      `<label><input type="radio" name="${prefix}${i}" value="${option}"> <span>${optionLabel(question, position)}</span></label>`);
    return `<div class="opts" role="radiogroup">${options.join('')}</div>`;
  }
  // prefix keeps ids and radio groups apart when two question lists are on the page. extraHtml goes next to the text.
  const itemHtml = (question, i, prefix, extraHtml = '') =>
    `<li id="${prefix}-${i}"><div class="qq">${escapeHtml(question.text)}${extraHtml}</div>${answerHtml(question, i, prefix)}<div class="qres" hidden></div></li>`;

  function transcriptHtml(lesson, first = 0, last = lesson.seg.length - 1) {
    const speakers = speakersOf(lesson);
    const showSpeakers = speakers.size > 1 && !speakers.has('N');
    return lesson.seg.slice(first, last + 1).map(([speaker, text]) =>
      `<p>${showSpeakers ? `<span>${speaker}</span>` : ''}${escapeHtml(text)}</p>`).join('');
  }

  /* ---------- checking ---------- */
  // The typed text, or the chosen option index as text; '' if not answered.
  function readAnswer(question, i, prefix) {
    const item = $(`${prefix}-${i}`);
    if (question.isGap) return item.querySelector('.gap').value.trim();
    const chosen = item.querySelector('input:checked');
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
  function checkQuestion(question, i, prefix) {
    const item = $(`${prefix}-${i}`), box = item.querySelector('.qres');
    const answer = readAnswer(question, i, prefix);
    const { points, feedback } = question.isGap ? checkGap(question, answer) : checkChoice(question, answer);
    if (!question.isGap) highlightOptions(item, question, answer);
    item.className = points === 1 ? 'ok' : points ? 'half' : 'bad';
    box.innerHTML = feedback;
    box.hidden = false;
    return points;
  }

  return { shuffle, parseLesson, itemHtml, transcriptHtml, readAnswer, checkQuestion };
})();
