// Word of the day (#word): a TOEIC 700+ word with its pronunciation, meaning, an example sentence and a photo (if it has one).
// Words are in data/vocab.js. Everyone sees the same word on the same day; the list starts again when it runs out.
// The word and the example are recorded like a lesson's sentences (tools/make_audio.py), under the id 'vocab-<id>'.
'use strict';

App.vocab = (() => {
  const { $, escapeHtml, ICON } = App.dom;
  const { player, recordings } = App;

  const WORDS = window.VOCAB || [];
  const DAY_MS = 24 * 60 * 60 * 1000;
  const FIRST_DAY = Date.UTC(2026, 0, 1);
  const DAYS_BACK = 13; // how far back the learner can go with "Previous day"

  let daysAgo = 0; // which day is on screen: 0 = today

  // Days since FIRST_DAY, counted on the learner's own calendar.
  function dayNumber(date) {
    return Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - FIRST_DAY) / DAY_MS);
  }
  const dateOf = ago => new Date(Date.now() - ago * DAY_MS);
  const wordOf = ago => WORDS[((dayNumber(dateOf(ago)) % WORDS.length) + WORDS.length) % WORDS.length];

  // The word and the example, as a lesson with two sentences, so they can be played like one (see recordings.js).
  const asLesson = entry => ({ id: `vocab-${entry.id}`, seg: [['N', entry.word], ['N', entry.example]], tips: [] });
  const play = (entry, i) => player.playItems([recordings.sentence(asLesson(entry), i)]);

  // The example with the word in bold, also in other forms: "negotiate" -> "negotiated", "applicant" -> "applicants".
  function exampleHtml({ word, example }) {
    const stem = word.length > 4 ? word.replace(/e$/, '') : word;
    const pattern = new RegExp(`\\b(${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*)`, 'i');
    return escapeHtml(example).replace(pattern, '<b>$1</b>');
  }

  /* ---------- drawing ---------- */
  function renderCard() {
    const entry = wordOf(0);
    $('wordcard').innerHTML = `<small>Word of the day</small><b>${escapeHtml(entry.word)}</b><span>${escapeHtml(entry.meaning)}</span>`;
  }

  function dayLabel(ago) {
    if (ago === 0) return 'Today';
    if (ago === 1) return 'Yesterday';
    return dateOf(ago).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function photoHtml({ photo, word }) {
    if (!photo) return '';
    const credit = [photo.title && `“${escapeHtml(photo.title)}”`, photo.by && `by ${escapeHtml(photo.by)}`, escapeHtml(photo.license || '')].filter(Boolean).join(' ');
    return `<figure class="wphoto"><img src="${escapeHtml(photo.src)}" alt="A photo showing: ${escapeHtml(word)}">
      <figcaption>Photo: <a href="${escapeHtml(photo.link)}" target="_blank" rel="noopener">${credit}</a></figcaption></figure>`;
  }
  function render() {
    const entry = wordOf(daysAgo);
    $('wordbody').innerHTML = `<p class="wday">Word of the day · ${escapeHtml(dayLabel(daysAgo))}</p>
      <div class="wgrid${entry.photo ? '' : ' nophoto'}">
        ${photoHtml(entry)}
        <div class="wtext">
          <div class="wword"><h2>${escapeHtml(entry.word)}</h2>
            <button class="sp" data-vocab="playWord" aria-label="Listen to the word">${ICON.speaker}</button></div>
          <p class="wpron"><i>${escapeHtml(entry.pos)}</i> <span>/${escapeHtml(entry.ipa)}/</span></p>
          <p class="wmean">${escapeHtml(entry.meaning)}</p>
          <div class="wex"><button class="sp" data-vocab="playExample" aria-label="Listen to the example">${ICON.speaker}</button>
            <p>${exampleHtml(entry)}</p></div>
          <p class="hint">Listen, then say the word and the sentence out loud.</p>
        </div>
      </div>
      <div class="acts">
        <button class="btn ghost" data-vocab="previous"${daysAgo >= DAYS_BACK ? ' disabled' : ''}>← Previous day</button>
        ${daysAgo ? '<button class="btn ghost" data-vocab="next">Next day →</button><button class="btn sec" data-vocab="today">Today</button>' : ''}
      </div>`;
  }

  /* ---------- opening and closing ---------- */
  const isOpen = () => !$('wordpage').hidden;
  function open() {
    daysAgo = 0;
    document.body.classList.add('in-page');
    $('lesson').hidden = true;
    $('wordpage').hidden = false;
    render();
    scrollTo(0, 0);
  }
  // Back to the lessons. Safe to call when the page is not open.
  function exit() {
    if (!isOpen()) return;
    player.stop();
    document.body.classList.remove('in-page');
    $('wordpage').hidden = true;
    $('lesson').hidden = false;
  }

  function showDay(ago) {
    player.stop();
    daysAgo = Math.max(0, Math.min(DAYS_BACK, ago));
    render();
  }
  const ACTIONS = {
    playWord: () => play(wordOf(daysAgo), 0),
    playExample: () => play(wordOf(daysAgo), 1),
    previous: () => showDay(daysAgo + 1),
    next: () => showDay(daysAgo - 1),
    today: () => showDay(0),
  };
  const act = action => ACTIONS[action]();

  function init() {
    if (!WORDS.length) return;
    $('wordcard').hidden = false;
    renderCard();
    // The word changes at midnight: an app left open overnight shows the new one when the learner comes back.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) renderCard(); });
  }

  return { init, open, exit, act, isOpen, asLesson };
})();
