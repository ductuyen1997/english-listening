// The open lesson: heading, photo or scene, sentence timeline, tips, and switching between the two exercises.
'use strict';

App.lessonView = (() => {
  const { $, escapeHtml, ICON } = App.dom;
  const { speakersOf } = App.catalog;
  const { state, currentLesson } = App.store;
  const { player, recordings, dictation, quiz } = App;

  function renderHeading(lesson) {
    const speakers = speakersOf(lesson);
    $('kind').textContent = lesson.kind;
    $('ltitle').textContent = lesson.title;
    $('psub').textContent = `${lesson.seg.length} sentences · ${speakers.has('N') ? 'one speaker' : speakers.size + ' speakers'}`;
  }

  // TOEIC Part 1 lessons describe a picture.
  function sceneHtml({ scene, photo }) {
    if (!scene) return '';
    // With a real photo, the written description becomes its alt text (as in the exam, you only see the picture).
    if (photo) return `<img src="${escapeHtml(photo.src)}" alt="${escapeHtml(scene)}">`;
    return `<b>The picture</b>${escapeHtml(scene)}<small>Read the picture first, then listen: only one statement describes it correctly.</small>`;
  }
  function renderScene(lesson) {
    $('scene').hidden = !lesson.scene;
    $('scene').classList.toggle('ph', !!lesson.photo);
    $('scene').innerHTML = sceneHtml(lesson);
  }

  // A small table (TOEIC Parts 3 and 4) or a plan (IELTS Section 2) to look at while listening.
  function graphicHtml({ title, rows, header }) {
    const rowHtml = (cells, tag) => `<tr>${cells.map(cell => `<${tag}>${escapeHtml(cell)}</${tag}>`).join('')}</tr>`;
    const body = rows.map((cells, i) => rowHtml(cells, header && i === 0 ? 'th' : 'td')).join('');
    return `<table><caption>${escapeHtml(title)}</caption>${body}</table>`;
  }
  function renderGraphic({ graphic }) {
    $('graphic').hidden = !graphic;
    $('graphic').classList.toggle('map', !!graphic && !!graphic.map);
    $('graphic').innerHTML = graphic ? graphicHtml(graphic) : '';
  }

  // One button per sentence: the longer the sentence, the wider and taller its button.
  function renderTimeline(lesson) {
    const wordCounts = lesson.seg.map(([, text]) => text.split(/\s+/).length);
    const longest = Math.max(...wordCounts);
    $('tl').innerHTML = lesson.seg.map(([speaker], i) => {
      const height = 32 + Math.round(12 * wordCounts[i] / longest);
      return `<button class="${speaker}" style="--w:${wordCounts[i]};--h:${height}px" data-seg="${i}" aria-label="Play sentence ${i + 1}">${i + 1}</button>`;
    }).join('');
  }

  function renderTips(lesson) {
    $('tips').innerHTML = lesson.tips.map(([phrase, explanation], i) => {
      const playButton = recordings.isSpokenTip(phrase)
        ? `<button class="sp" data-tip="${i}" aria-label="Play this phrase slowly">${ICON.speaker}</button>` : '';
      return `<div class="tip"><div class="ph"><q>${escapeHtml(phrase)}</q>${playButton}</div><p>${escapeHtml(explanation)}</p></div>`;
    }).join('');
  }

  // Show the chosen exercise. Lessons without questions only offer dictation.
  function renderMode() {
    const hasQuestions = quiz.hasQuestions();
    const mode = hasQuestions && state.mode === 'quiz' ? 'quiz' : 'dict';
    $('modes').hidden = !hasQuestions;
    document.querySelectorAll('#modes button').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    $('dictbox').hidden = mode !== 'dict';
    $('quizbox').hidden = mode !== 'quiz';
    // Tips can give answers away: in questions mode they appear only after checking.
    $('tipsbox').hidden = mode === 'quiz' && !quiz.isChecked();
  }

  function render() {
    const lesson = currentLesson();
    renderHeading(lesson);
    renderScene(lesson);
    renderGraphic(lesson);
    renderTimeline(lesson);
    renderTips(lesson);
    dictation.render();
    quiz.render();
    renderMode();
    $('rate').value = String(state.rate);
    player.render();
    recordings.preloadLessons([lesson]);
  }

  return { render, renderMode, sceneHtml, graphicHtml };
})();
