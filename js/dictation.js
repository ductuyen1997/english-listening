// "Write what you hear": type each sentence and get it checked word by word.
'use strict';

App.dictation = (() => {
  const { $, escapeHtml, ICON, showNextButton } = App.dom;
  const { speakersOf } = App.catalog;
  const { state, save, currentLesson } = App.store;
  const { recordScore } = App.progress;
  const { compareSentences } = App.text;

  let results = [];       // comparison of each checked sentence (see compareSentences), by sentence index
  let hasScored = false;  // whether this attempt already counted as a try

  const textareaOf = i => $(`d-${currentLesson().id}-${i}`);

  function sentenceRow(lesson, i, draft) {
    const [speaker] = lesson.seg[i];
    const label = lesson.scene ? 'Statement' : 'Sentence';
    const who = speakersOf(lesson).has('N') ? '' : ` · speaker ${speaker}`;
    return `<div class="drow"><button class="listen" data-seg="${i}">${ICON.speaker}${ICON.wave}Listen to ${label.toLowerCase()} ${i + 1}</button>
      <div class="dbox"><textarea id="d-${lesson.id}-${i}" data-i="${i}" rows="2" spellcheck="false" autocomplete="off" placeholder="Type what you hear…${who ? ` (speaker ${speaker})` : ''}" aria-label="${label} ${i + 1}${who}">${escapeHtml(draft || '')}</textarea>
      <div class="rowact"><button class="btn small" data-chk="${i}">Check answer</button><span class="rmsg"></span>
      <span class="keys for-keyboard">Enter to check · Shift+Enter new line · Ctrl+Enter to replay</span></div></div>
      <div class="res" hidden></div></div>`;
  }
  function render() {
    const lesson = currentLesson(), drafts = state.drafts[lesson.id] || [];
    $('dict').innerHTML = lesson.seg.map((_, i) => sentenceRow(lesson, i, drafts[i])).join('');
    $('score').innerHTML = '';
    $('msg').textContent = '';
    showNextButton('next', false);
    results = [];
    hasScored = false;
  }

  function saveDraft(i, text) {
    const drafts = state.drafts[state.lesson] = state.drafts[state.lesson] || [];
    drafts[i] = text;
    save();
  }
  function clearDrafts() {
    delete state.drafts[state.lesson];
    save();
  }

  /* ---------- checking ---------- */
  const wordsHtml = words => words.map(({ written, status }) => `<span class="w ${status}">${escapeHtml(written)}</span>`).join(' ');

  // Compare one sentence and show its word-by-word result.
  function showSentenceResult(i) {
    const row = document.querySelectorAll('#dict .drow')[i];
    const result = results[i] = compareSentences(currentLesson().seg[i][1], textareaOf(i).value);
    const percent = Math.round(100 * result.points / result.total);
    const grade = percent >= 90 ? 'good' : percent >= 50 ? 'mid' : 'low';
    row.querySelector('.rmsg').textContent = '';
    row.querySelector('[data-chk]').textContent = 'Check again';
    const box = row.querySelector('.res');
    box.hidden = false;
    box.innerHTML = `<span class="l">You wrote · <b class="${grade}">${percent}%</b></span><div>${wordsHtml(result.typed) || '<span class="w miss">(blank)</span>'}</div>
    <span class="l">Answer</span><div>${wordsHtml(result.expected)}</div>`;
  }

  function scoreMessage(score) {
    if (score >= 90) return 'Excellent! You caught almost everything.';
    if (score >= 70) return 'Good. Review the red words and replay those sentences.';
    if (score >= 50) return 'Fair. Try 0.85× speed and reread the listening tips, then try again.';
    return 'Keep practising: start at 0.7×, replay each sentence several times, then try again.';
  }

  // Score the lesson once every sentence has a result. Returns whether it was scored.
  function scoreLesson() {
    const lesson = currentLesson(), checked = results.filter(Boolean);
    const left = lesson.seg.length - checked.length;
    if (left > 0) {
      $('msg').textContent = '';
      $('score').innerHTML = `<p class="hint">${left} ${left === 1 ? 'sentence' : 'sentences'} not checked yet. Check them all to get the lesson score.</p>`;
      return false;
    }
    const sum = key => checked.reduce((total, result) => total + result[key], 0);
    const score = Math.round(100 * sum('points') / sum('total'));
    recordScore('done', lesson.id, score, !hasScored);
    hasScored = true;
    $('score').innerHTML = `<div class="score"><b>${score}%</b><div><p><strong>${scoreMessage(score)}</strong></p>
    <div class="legend"><span><span class="w ok">green</span> correct</span><span><span class="w typo">yellow</span> nearly right (½ point)</span>
    <span><span class="w miss">red</span> missed</span><span><span class="w extra">struck</span> extra / wrong</span></div></div></div>`;
    showNextButton('next', true);
    return true;
  }

  // Both return whether the lesson got a new score.
  function checkSentence(i) {
    if (!textareaOf(i).value.trim()) {
      document.querySelectorAll('#dict .drow')[i].querySelector('.rmsg').textContent = 'Write this sentence first.';
      return false;
    }
    showSentenceResult(i);
    return scoreLesson();
  }
  function checkAll() {
    const { seg } = currentLesson();
    if (!seg.some((_, i) => textareaOf(i).value.trim())) {
      $('msg').textContent = 'Write at least one sentence before checking.';
      return false;
    }
    $('msg').textContent = '';
    seg.forEach((_, i) => showSentenceResult(i));
    return scoreLesson();
  }

  return { render, saveDraft, clearDrafts, checkSentence, checkAll };
})();
