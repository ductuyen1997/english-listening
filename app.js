{
const C = window.COURSES;
// Preferred English voice languages, best first.
const EN_LANGS = ['en-us', 'en-gb', 'en-au', 'en-ca', 'en-ie', 'en-nz', 'en-in', 'en-za'];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
};

/* ---------- state ---------- */
const KEY = 'nghe.v1';
const S = { topic: 'toeic', level: {}, lesson: null, rate: 1, voice: {}, done: {}, quiz: {}, drafts: {}, mode: 'quiz' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
delete S.engine; delete S.aiv;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const byId = {};
C.forEach(c => c.levels.forEach((lv, li) => lv.lessons.forEach((l, i) => { byId[l.id] = { l, c, lv, li, i }; })));
const lvIdx = t => S.level[t] || 0;
const curCourse = () => { const c = C.find(x => x.id === S.topic) || C[0]; return { c, lv: c.levels[lvIdx(c.id)] }; };
const QS = window.QUESTIONS || {};
const qsOf = id => QS[id] || [];
// A lesson counts as learned once either exercise (dictation or questions) is finished.
const learned = id => !!(S.done[id] || S.quiz[id]);
const pctOf = lessons => lessons.length ? Math.round(100 * lessons.filter(l => learned(l.id)).length / lessons.length) : 0;

const h = location.hash.slice(1);
if (byId[h]) { S.lesson = h; }
if (!byId[S.lesson]) { const { lv } = curCourse(); S.lesson = lv.lessons[0].id; }
{ const r = byId[S.lesson]; S.topic = r.c.id; S.level[r.c.id] = r.li; }

/* ---------- speech ---------- */
// Every sentence and tip is pre-recorded as an MP3 (see tools/make_audio.py), so it sounds the same
// in every browser. A sentence without an up-to-date recording falls back to the device's own voice.
const AU = window.AUDIO || {};
const audio = new Audio();
audio.preload = 'auto';
// The ?v= tag changes whenever a sentence's text changes, so a re-recorded file is never served from an old saved copy.
const vtag = t => { let h = 5381; for (const ch of t) h = (h * 33 + ch.codePointAt(0)) >>> 0; return h.toString(36); };
const clipUrl = (lid, kind, i, text) => `audio/${lid}/${kind}${i}.mp3?v=${vtag(text)}`;
const clipFor = (lid, kind, i, text) => { const m = AU[lid]; return m && m[kind] && m[kind][i] === text ? clipUrl(lid, kind, i, text) : null; };
// Recordings of the open lesson are downloaded in the background as soon as it opens, so playback
// starts at once and the pauses between sentences stay even. Only the open lesson is kept in memory.
const blobs = {};
function prefetch(urls) {
  for (const u of Object.keys(blobs)) if (!urls.includes(u)) { if (typeof blobs[u] === 'string') URL.revokeObjectURL(blobs[u]); delete blobs[u]; }
  for (const u of urls) {
    if (blobs[u]) continue;
    blobs[u] = fetch(u).then(r => r.ok ? r.blob() : null)
      .then(b => { if (blobs[u] && typeof blobs[u] !== 'string') { if (b) blobs[u] = URL.createObjectURL(b); else delete blobs[u]; } })
      .catch(() => { delete blobs[u]; }); // e.g. opened from a file: play straight from the file instead
  }
}
const syn = window.speechSynthesis;
let voices = [], token = 0, playing = null;
const lang = v => (v.lang || '').replace('_', '-').toLowerCase();
// Old novelty / formant voices sound robotic: never use them.
const JUNK = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|bruce|agnes|vicki|victoria|princess|deranged|hysterical|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i;
const rank = v => /natural|neural|online/i.test(v.name) ? 0 : /premium|siri/i.test(v.name) ? 1 : /enhanced/i.test(v.name) ? 2 : /google/i.test(v.name) ? 3 : 4;
const langRank = v => { const i = EN_LANGS.indexOf(lang(v)); return i < 0 ? EN_LANGS.length : i; };
function englishVoices() {
  return voices.filter(v => lang(v).startsWith('en') && !JUNK.test(v.name))
    .sort((a, b) => rank(a) - rank(b) || langRank(a) - langRank(b));
}
function loadVoices() { voices = syn ? syn.getVoices() : []; }
// Fallback voices are chosen once per speaker and remembered, so replays sound the same.
function voiceFor(spk) {
  const list = englishVoices();
  if (!list.length) return { voice: null, pitch: 1 };
  const pick = uri => uri && list.find(v => v.voiceURI === uri);
  let main = pick(S.voice.en);
  if (!main) { main = list[0]; S.voice = { en: main.voiceURI }; save(); }
  if (spk !== 'B' && spk !== 'C') return { voice: main, pitch: 1 };
  if (S.voice[spk] === 'same') return { voice: main, pitch: spk === 'B' ? 0.8 : 1.2 };
  let v = pick(S.voice[spk]);
  if (!v) {
    const taken = [main.voiceURI, S.voice.B, S.voice.C];
    v = list.find(x => !taken.includes(x.voiceURI) && x.name.split(' ')[0] !== main.name.split(' ')[0]);
    S.voice[spk] = v ? v.voiceURI : 'same'; save();
    if (!v) return { voice: main, pitch: spk === 'B' ? 0.8 : 1.2 };
  }
  return { voice: v, pitch: 1 };
}
function stopAll() {
  token++;
  if (syn) syn.cancel();
  audio.pause();
  playing = null; playUI();
}
function done(my) { if (my === token) { playing = null; playUI(); } }
function playClip(src, my, onEnd, onFail) {
  let failed = false;
  const fail = () => { if (!failed && my === token) { failed = true; onFail(); } };
  audio.onended = () => { if (my === token) onEnd(); };
  audio.onerror = fail;
  audio.src = typeof blobs[src] === 'string' ? blobs[src] : src;
  audio.defaultPlaybackRate = audio.playbackRate = S.rate;
  audio.play().catch(e => { if (e && e.name !== 'AbortError') fail(); });
}
function sayOne(it, mul, my, onEnd, wait = 0) {
  if (!syn) { $('vnote').textContent = "This sentence has no recording and this browser can't read text aloud."; return done(my); }
  if (!voices.length) voices = syn.getVoices();
  // Voices can still be loading on the first click: wait briefly rather than use a random default voice.
  if (!voices.length && wait < 15) return setTimeout(() => { if (my === token) sayOne(it, mul, my, onEnd, wait + 1); }, 100);
  const u = new SpeechSynthesisUtterance(it.text);
  const { voice, pitch } = voiceFor(it.spk);
  if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
  u.pitch = pitch; u.rate = S.rate * (mul || 1);
  u.onend = () => { if (my === token) onEnd(); };
  u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled' && my === token) onEnd(); };
  syn.speak(u);
}
// items: [{spk, text, idx?, clip?}], played in order with a short pause between them.
function speak(items, mul) {
  const my = ++token;
  if (syn) syn.cancel();
  audio.pause();
  $('vnote').textContent = '';
  let i = 0;
  const next = () => {
    if (my !== token) return;
    if (i >= items.length) return done(my);
    const it = items[i++];
    if (it.idx != null && playing) { playing.idx = it.idx; playUI(); }
    const after = () => setTimeout(next, i < items.length ? 380 : 0);
    const device = () => sayOne(it, mul, my, after);
    if (it.clip) playClip(it.clip, my, after, device); else device();
  };
  next();
}
const lesson = () => byId[S.lesson].l;
function playAll() {
  if (playing && playing.mode === 'all') return stopAll();
  playing = { mode: 'all', idx: 0 }; playUI();
  const l = lesson();
  speak(l.seg.map(([spk, text], idx) => ({ spk, text, idx, clip: clipFor(l.id, 's', idx, text) })));
}
function playSeg(idx) {
  const l = lesson(), [spk, text] = l.seg[idx];
  playing = { mode: 'seg', idx }; playUI();
  speak([{ spk, text, idx, clip: clipFor(l.id, 's', idx, text) }]);
}
// Tips are recorded slowly; the device-voice fallback slows down to match.
function playTip(i) {
  const l = lesson(), text = l.tips[i][0].replace(/\s*\.\.\.\s*|\s*\/\s*/g, ', ');
  playing = { mode: 'tip', idx: null }; playUI();
  speak([{ spk: 'N', text, clip: clipFor(l.id, 't', i, text) }], 0.8);
}
function playUI() {
  const n = lesson().seg.length, all = playing && playing.mode === 'all';
  $('play').innerHTML = all ? ICON.stop : ICON.play;
  $('play').setAttribute('aria-label', all ? 'Stop' : 'Play the whole lesson');
  $('pnow').textContent = playing && playing.idx != null ? `Playing sentence ${playing.idx + 1} of ${n}` : 'Play the whole lesson';
  document.querySelectorAll('#tl button').forEach((b, i) => b.classList.toggle('on', !!playing && playing.idx === i));
}

/* ---------- text normalising & diff ---------- */
const SP = { "can't": ['can', 'not'], "won't": ['will', 'not'], "shan't": ['shall', 'not'], cannot: ['can', 'not'],
  gonna: ['going', 'to'], wanna: ['want', 'to'], gotta: ['got', 'to'], "o'clock": ['oclock'], mr: ['mister'], mrs: ['missus'],
  dr: ['doctor'], ok: ['okay'], cant: ['can', 'not'], im: ['i', 'am'], ive: ['i', 'have'], youre: ['you', 'are'],
  theyre: ['they', 'are'], thats: ['that', 'is'], whats: ['what', 'is'], theres: ['there', 'is'], lets: ['let', 'is'],
  weve: ['we', 'have'], youve: ['you', 'have'], theyve: ['they', 'have'], youll: ['you', 'will'], theyll: ['they', 'will'],
  shes: ['she', 'is'], hes: ['he', 'is'], whos: ['who', 'is'], itll: ['it', 'will'], youd: ['you', 'would'], theyd: ['they', 'would'] };
'do does did is are was were have has had could should would must need'.split(' ').forEach(w => { SP[w + 'nt'] = [w, 'not']; });
const UKUS = { colour: 'color', favour: 'favor', behaviour: 'behavior', centre: 'center', theatre: 'theater', metre: 'meter',
  organise: 'organize', organised: 'organized', realise: 'realize', prioritise: 'prioritize', summarise: 'summarize',
  analyse: 'analyze', programme: 'program', catalogue: 'catalog', licence: 'license', travelling: 'traveling',
  cancelled: 'canceled', towards: 'toward', 'e-mail': 'email' };
const CT = { s: 'is', m: 'am', re: 'are', ve: 'have', ll: 'will', d: 'would' };
const O = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const T = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
function num(n) {
  if (n === 0) return ['zero'];
  if (n >= 1e12) return [String(n)];
  const r = [];
  const f = n => {
    for (const [v, w] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) if (n >= v) { f(Math.floor(n / v)); r.push(w); n %= v; }
    if (n >= 100) { r.push(O[Math.floor(n / 100)], 'hundred'); n %= 100; }
    if (n >= 20) { r.push(T[Math.floor(n / 10)]); n %= 10; if (n) r.push(O[n]); } else if (n > 0) r.push(O[n]);
  };
  f(n); return r;
}
function ordinal(n) {
  const w = num(n), last = w.pop();
  const ir = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
  w.push(ir[last] || (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th'));
  return w;
}
const edge = s => s.replace(/^[^a-z0-9$']+|[^a-z0-9%']+$/g, '').replace(/^'+|'+$/g, '');
function expand(p) {
  p = p.replace(/\./g, '');
  if (UKUS[p]) p = UKUS[p];
  if (SP[p]) return SP[p];
  let m = p.match(/^(.+)n't$/); if (m) return [m[1], 'not'];
  m = p.match(/^(.+)'(s|m|re|ve|ll|d)$/); if (m) return [m[1], CT[m[2]]];
  p = p.replace(/'/g, '');
  return p ? [UKUS[p] || p] : [];
}
function normWord(w) {
  let x = w.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’‘`´]/g, "'");
  if (UKUS[edge(x)]) x = UKUS[edge(x)];
  const out = [];
  for (let p of x.split(/[-\/:–—]+/)) {
    p = edge(p); if (!p) continue;
    let dol = false, pct = false;
    if (p[0] === '$') { dol = true; p = p.slice(1); }
    if (p.endsWith('%')) { pct = true; p = p.slice(0, -1); }
    if (/^\d{1,3}(,\d{3})+$/.test(p)) p = p.replace(/,/g, '');
    if (/^\d+(st|nd|rd|th)$/.test(p)) out.push(...ordinal(parseInt(p, 10)));
    else if (/^\d+$/.test(p)) out.push(...num(parseInt(p, 10)));
    else out.push(...expand(p.replace(/[^a-z0-9'.]/g, '')));
    if (pct) out.push('percent');
    if (dol) out.push('dollars');
  }
  return out;
}
const tokenize = text => text.split(/\s+/).filter(Boolean).map(d => ({ d, t: normWord(d) }));
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function weight(a, b) {
  if (a === b) return 1;
  const n = Math.min(a.length, b.length);
  if (n < 4) return 0;
  return lev(a, b) <= (n >= 9 ? 2 : 1) ? 0.5 : 0;
}
function diff(ref, usr) {
  const R = ref.flatMap((w, di) => w.t.map(t => ({ t, di })));
  const U = usr.flatMap((w, di) => w.t.map(t => ({ t, di })));
  const n = R.length, m = U.length;
  const dp = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const w = weight(R[i - 1].t, U[j - 1].t);
    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1], w ? dp[i - 1][j - 1] + w : -1);
  }
  const rs = Array(n).fill('miss'), us = Array(m).fill('extra');
  for (let i = n, j = m; i > 0 && j > 0;) {
    const w = weight(R[i - 1].t, U[j - 1].t);
    if (w && dp[i][j] === dp[i - 1][j - 1] + w) { rs[i - 1] = us[j - 1] = w === 1 ? 'ok' : 'typo'; i--; j--; }
    else if (dp[i][j] === dp[i - 1][j]) i--; else j--;
  }
  const mark = (words, toks, st, worst) => words.map((w, di) => {
    const s = toks.map((x, k) => x.di === di ? st[k] : null).filter(Boolean);
    const c = !s.length ? '' : s.includes(worst) ? worst : s.includes('typo') ? 'typo' : 'ok';
    return `<span class="w ${c}">${esc(w.d)}</span>`;
  }).join(' ');
  return { got: dp[n][m], total: n, refHtml: mark(ref, R, rs, 'miss'), usrHtml: mark(usr, U, us, 'extra') };
}

/* ---------- rendering ---------- */
function renderTopics() {
  $('topics').innerHTML = C.map(c => {
    const all = c.levels.flatMap(lv => lv.lessons);
    return `<button data-topic="${c.id}" aria-pressed="${S.topic === c.id}">${esc(c.name)}<span>${pctOf(all)}%</span></button>`;
  }).join('');
}
function renderAside() {
  const { c, lv } = curCourse();
  $('levels').innerHTML = c.levels.map((x, i) =>
    `<button data-level="${i}" aria-pressed="${lvIdx(c.id) === i}"><b>${esc(x.name)}</b><i>${pctOf(x.lessons)}% done</i></button>`).join('');
  const p = pctOf(lv.lessons), d = lv.lessons.filter(l => learned(l.id)).length;
  $('course').innerHTML = `<h2>${esc(c.name)} ${esc(lv.name)}</h2><p>${esc(lv.desc)}</p>
    <div class="pct"><b>${p}%</b><span>${d} of ${lv.lessons.length} lessons done</span></div>
    <div class="bar"><i style="width:${p}%"></i></div>
    <ul class="list">${lv.lessons.map((l, i) => {
      const r = S.done[l.id], q = S.quiz[l.id], ok = r || q;
      const marks = [r && `Write ${r.best}%`, q && `Q ${q.best}%`].filter(Boolean).join(' · ');
      return `<li class="${ok ? 'done' : ''}"><button data-lesson="${l.id}" aria-current="${l.id === S.lesson}">
        <span class="n">${ok ? '✓' : i + 1}</span><span>${esc(l.title)}<small>${esc(l.kind)}</small></span>
        ${marks ? `<em>${marks}</em>` : ''}</button></li>`;
    }).join('')}</ul>`;
  const all = Object.keys(byId), dn = all.filter(learned).length;
  $('all').innerHTML = `Overall progress: ${dn} of ${all.length} lessons` + C.map(x => {
    const ls = x.levels.flatMap(v => v.lessons), q = pctOf(ls);
    return `<div><span>${esc(x.name)}<span class="bar"><i style="width:${q}%"></i></span></span><span>${q}%</span></div>`;
  }).join('');
  renderTopics();
  renderStatus();
}
function renderStatus() {
  const r = S.done[S.lesson], q = S.quiz[S.lesson];
  $('status').className = 'chip' + (r || q ? ' ok' : '');
  const parts = [r && `Writing best ${r.best}%`, q && `Questions best ${q.best}%`].filter(Boolean);
  $('status').textContent = parts.length ? 'Done · ' + parts.join(' · ') : 'Not started';
}
function renderLesson() {
  const l = lesson(), drafts = S.drafts[l.id] || [];
  const speakers = new Set(l.seg.map(s => s[0]));
  $('kind').textContent = l.kind;
  $('scene').hidden = !l.scene;
  $('scene').classList.toggle('ph', !!l.photo);
  // With a real photo, the written description becomes its alt text (as in the exam, you only see the picture).
  $('scene').innerHTML = !l.scene ? '' : l.photo
    ? `<img src="${esc(l.photo.src)}" alt="${esc(l.scene)}">
       <small>Look at the photo first, then listen: only one statement describes it correctly.</small>
       <span class="credit">Photo: <a href="${esc(l.photo.link)}" target="_blank" rel="noopener">“${esc(l.photo.title)}”</a> by ${esc(l.photo.by)}, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a></span>`
    : `<b>The picture</b>${esc(l.scene)}<small>Read the picture first, then listen: only one statement describes it correctly.</small>`;
  $('ltitle').textContent = l.title;
  $('psub').textContent = `${l.seg.length} sentences · ${speakers.has('N') ? 'one speaker' : speakers.size + ' speakers'}`;
  const wc = l.seg.map(s => s[1].split(/\s+/).length), mx = Math.max(...wc);
  $('tl').innerHTML = l.seg.map((s, i) =>
    `<button class="${s[0]}" style="--w:${wc[i]};--h:${32 + Math.round(12 * wc[i] / mx)}px" data-seg="${i}" aria-label="Play sentence ${i + 1}">${i + 1}</button>`).join('');
  $('tips').innerHTML = l.tips.map(([p, n], i) =>
    `<div class="tip"><div class="ph"><q>${esc(p)}</q>${/[a-z]/i.test(p) && !/^Part /.test(p) ? `<button class="sp" data-tip="${i}" aria-label="Play this phrase slowly">${ICON.spk}</button>` : ''}</div><p>${esc(n)}</p></div>`).join('');
  $('dict').innerHTML = l.seg.map((s, i) => {
    const who = speakers.has('N') ? '' : ` · speaker ${s[0]}`, label = l.scene ? 'Statement' : 'Sentence';
    return `<div class="drow"><button class="sp" data-seg="${i}" aria-label="Play sentence ${i + 1}">${ICON.spk}</button>
      <div class="dbox"><textarea id="d-${l.id}-${i}" data-i="${i}" rows="2" spellcheck="false" autocomplete="off" placeholder="${label} ${i + 1}${who}…">${esc(drafts[i] || '')}</textarea>
      <div class="rowact"><button class="mini" data-chk="${i}">Check sentence ${i + 1}</button><span class="rmsg"></span></div></div>
      <div class="res" hidden></div></div>`;
  }).join('');
  $('score').innerHTML = ''; $('msg').textContent = ''; $('next').hidden = true;
  results = []; attempted = false;
  renderQuiz();
  renderMode();
  prefetch([...l.seg.map((s, i) => clipFor(l.id, 's', i, s[1])),
    ...l.tips.map(([p], i) => clipFor(l.id, 't', i, p.replace(/\s*\.\.\.\s*|\s*\/\s*/g, ', ')))].filter(Boolean));
  $('rate').value = String(S.rate);
  playUI();
}
/* ---------- questions mode ---------- */
const quizMode = () => S.mode === 'quiz' && qsOf(S.lesson).length > 0;
let qChecked = false, qAttempted = false;
function renderMode() {
  const has = qsOf(S.lesson).length > 0, quiz = quizMode();
  $('modes').hidden = !has;
  document.querySelectorAll('#modes button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === (quiz ? 'quiz' : 'dict'))));
  $('dictbox').hidden = quiz;
  $('quizbox').hidden = !quiz;
  // Tips can give answers away: in questions mode they appear only after checking.
  $('tipsbox').hidden = quiz && !qChecked;
}
const isGap = q => typeof q[1] === 'string';
// Options are shown in a new random order each time, so the answer's position gives nothing away.
// Lists that are themselves an order (Statement 1, 2, 3...) stay in order.
let qOrder = [];
function shuffleFor(q) {
  const idx = q[1].map((_, k) => k);
  if (q[1].every(o => /^Statement \d/.test(o))) return idx;
  for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
  return idx;
}
function renderQuiz() {
  const l = lesson(), qs = qsOf(l.id), multi = new Set(l.seg.map(s => s[0])).size > 1 && !l.seg.some(s => s[0] === 'N');
  qOrder = qs.map(q => isGap(q) ? null : shuffleFor(q));
  $('qs').innerHTML = qs.map((q, i) => `<li id="q-${i}"><div class="qq">${esc(q[0])}</div>` + (isGap(q)
    ? `<input class="gap" type="text" data-q="${i}" autocomplete="off" spellcheck="false" aria-label="Answer to question ${i + 1}">`
    : `<div class="opts" role="radiogroup">${qOrder[i].map((k, pos) =>
        `<label><input type="radio" name="q${i}" value="${k}"> <span>${String.fromCharCode(65 + pos)}. ${esc(q[1][k])}</span></label>`).join('')}</div>`)
    + `<div class="qres" hidden></div></li>`).join('');
  $('transtext').innerHTML = l.seg.map(([spk, t]) => `<p>${multi ? `<span>${spk}</span>` : ''}${esc(t)}</p>`).join('');
  $('trans').hidden = true; $('trans').open = false;
  $('qscore').innerHTML = ''; $('qmsg').textContent = ''; $('qnext').hidden = true;
  qChecked = false; qAttempted = false;
}
// Gap answers: same normalising as dictation (numbers as digits or words, typos within a letter or two).
function gapScore(q, val) {
  const ctx = new Set(tokenize(q[0].replace(/_+/g, ' ')).flatMap(w => w.t));
  ['dollars', 'pounds', 'pence', 'euros', 'am', 'pm'].forEach(w => ctx.add(w));
  // "5.30" and "5:30" are the same time; a.m./p.m. after a time is fine.
  val = val.replace(/(\d)\.(\d\d)\b/g, '$1:$2').replace(/\b([ap])\.?m\.?(?=\s|$)/gi, '$1m');
  const u = tokenize(val).flatMap(w => w.t);
  let best = 0;
  for (const ans of q[1].split('|')) {
    const a = tokenize(ans).flatMap(w => w.t);
    // Learners often copy words from the question ("15th March"): ignore those.
    for (const cand of [u, u.filter(t => !ctx.has(t) || a.includes(t))]) {
      if (cand.length !== a.length || !a.length) continue;
      const ws = a.map((t, k) => weight(t, cand[k]));
      if (ws.every(Boolean)) best = Math.max(best, ws.includes(0.5) ? 0.5 : 1);
    }
  }
  return best;
}
function checkQuiz() {
  const qs = qsOf(S.lesson);
  const answers = qs.map((q, i) => isGap(q)
    ? document.querySelector(`#q-${i} .gap`).value
    : (document.querySelector(`input[name="q${i}"]:checked`) || {}).value);
  if (!answers.some(a => a != null && String(a).trim() !== '')) { $('qmsg').textContent = 'Answer at least one question first.'; return; }
  $('qmsg').textContent = '';
  let got = 0;
  qs.forEach((q, i) => {
    const li = $('q-' + i), box = li.querySelector('.qres'), a = answers[i];
    let pts, line;
    if (isGap(q)) {
      pts = a && a.trim() ? gapScore(q, a) : 0;
      const right = q[1].split('|')[0];
      line = pts === 1 ? '<b class="good">Correct.</b>'
        : pts ? `<b class="mid">Nearly: check the spelling.</b> The answer is <b>${esc(right)}</b>. In the real test, a misspelt answer is marked wrong.`
        : `<b class="low">${a && a.trim() ? 'Not quite.' : 'No answer.'}</b> The answer is <b>${esc(right)}</b>.`;
      box.innerHTML = line + `<br>${esc(q[2])}`;
    } else {
      const pick = a == null ? -1 : +a;
      pts = pick === q[2] ? 1 : 0;
      li.querySelectorAll('.opts label').forEach((lab, pos) => {
        const k = qOrder[i][pos];
        lab.classList.toggle('right', k === q[2]);
        lab.classList.toggle('wrong', k === pick && k !== q[2]);
      });
      line = pts ? '<b class="good">Correct.</b>' : `<b class="low">${pick < 0 ? 'No answer.' : 'Not quite.'}</b> The answer is <b>${String.fromCharCode(65 + qOrder[i].indexOf(q[2]))}</b>.`;
      box.innerHTML = line + ` ${esc(q[3])}`;
    }
    got += pts;
    li.className = pts === 1 ? 'ok' : pts ? 'half' : 'bad';
    box.hidden = false;
  });
  const sc = Math.round(100 * got / qs.length);
  const prev = S.quiz[S.lesson];
  S.quiz[S.lesson] = { best: Math.max(sc, prev ? prev.best : 0), tries: (prev ? prev.tries : 0) + (qAttempted ? 0 : 1), at: Date.now() };
  qAttempted = true; qChecked = true;
  save(); push();
  const n = qs.length, right = Math.floor(got);
  const msg = sc === 100 ? 'Perfect! Now try writing it word for word.' : sc >= 60 ? 'Good. Open the transcript and listen again for the ones you missed.'
    : 'Listen again at a slower speed, then read the tips and the transcript.';
  $('qscore').innerHTML = `<div class="score"><b>${sc}%</b><div><p><strong>${right}${got % 1 ? '½' : ''} of ${n} correct.</strong></p><p>${msg}</p></div></div>`;
  $('trans').hidden = false;
  $('qnext').hidden = false;
  renderMode(); renderAside();
}

function renderAll() { renderAside(); renderLesson(); }

/* ---------- actions ---------- */
function openLesson(id) {
  if (!byId[id]) return;
  stopAll();
  const r = byId[id];
  S.lesson = id; S.topic = r.c.id; S.level[r.c.id] = r.li; save();
  if (location.hash.slice(1) !== id) { try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; } }
  renderAside(); renderLesson();
}
function nextLesson() {
  const r = byId[S.lesson], ls = r.lv.lessons;
  const after = ls.slice(r.i + 1).concat(ls.slice(0, r.i)).find(l => !learned(l.id));
  if (after) return after.id;
  const nl = r.c.levels[r.li + 1];
  return nl ? nl.lessons[0].id : ls[(r.i + 1) % ls.length].id;
}
let results = [], attempted = false;
// Check one sentence: show its word-by-word result. Returns false if the box is empty.
function checkRow(i, quiet) {
  const l = lesson(), row = document.querySelectorAll('#dict .drow')[i];
  const val = document.getElementById(`d-${l.id}-${i}`).value;
  const rm = row.querySelector('.rmsg'), box = row.querySelector('.res');
  if (!val.trim() && !quiet) { rm.textContent = 'Write this sentence first.'; return false; }
  rm.textContent = '';
  const r = diff(tokenize(l.seg[i][1]), tokenize(val));
  results[i] = r;
  const p = Math.round(100 * r.got / r.total);
  box.hidden = false;
  box.innerHTML = `<span class="l">You wrote · <b class="${p >= 90 ? 'good' : p >= 50 ? 'mid' : 'low'}">${p}%</b></span><div>${r.usrHtml || '<span class="w miss">(blank)</span>'}</div>
    <span class="l">Answer</span><div>${r.refHtml}</div>`;
  row.querySelector('[data-chk]').textContent = `Re-check sentence ${i + 1}`;
  return true;
}
// Lesson score: once every sentence has a result.
function finish() {
  const l = lesson();
  if (results.filter(Boolean).length < l.seg.length) {
    const left = l.seg.length - results.filter(Boolean).length;
    $('msg').textContent = ''; $('score').innerHTML = `<p class="hint">${left} ${left === 1 ? 'sentence' : 'sentences'} not checked yet. Check them all to get the lesson score.</p>`;
    return;
  }
  const got = results.reduce((a, r) => a + r.got, 0), total = results.reduce((a, r) => a + r.total, 0);
  const sc = Math.round(100 * got / total);
  const prev = S.done[l.id];
  S.done[l.id] = { best: Math.max(sc, prev ? prev.best : 0), tries: (prev ? prev.tries : 0) + (attempted ? 0 : 1), at: Date.now() };
  attempted = true;
  save(); push();
  const msg = sc >= 90 ? 'Excellent! You caught almost everything.' : sc >= 70 ? 'Good. Review the red words and replay those sentences.'
    : sc >= 50 ? 'Fair. Try 0.85× speed and reread the listening tips, then try again.' : 'Keep practising: start at 0.7×, replay each sentence several times, then try again.';
  $('score').innerHTML = `<div class="score"><b>${sc}%</b><div><p><strong>${msg}</strong></p>
    <div class="legend"><span><span class="w ok">green</span> correct</span><span><span class="w typo">yellow</span> nearly right (½ point)</span>
    <span><span class="w miss">red</span> missed</span><span><span class="w extra">struck</span> extra / wrong</span></div></div></div>`;
  $('next').hidden = false;
  renderAside();
}
function check() {
  const l = lesson();
  const vals = l.seg.map((_, i) => document.getElementById(`d-${l.id}-${i}`).value);
  if (!vals.some(v => v.trim())) { $('msg').textContent = 'Write at least one sentence before checking.'; return; }
  $('msg').textContent = '';
  l.seg.forEach((_, i) => checkRow(i, true));
  finish();
}

/* ---------- lessons menu (phones) ---------- */
const phone = matchMedia('(max-width: 860px)');
const navOpen = () => document.documentElement.classList.contains('nav-open');
function openNav() {
  if (!phone.matches) return;
  document.documentElement.classList.add('nav-open');
  $('scrim').hidden = false; $('burger').setAttribute('aria-expanded', 'true');
  const cur = document.querySelector('#nav [aria-current="true"]');
  if (cur) cur.scrollIntoView({ block: 'center' });
  setTimeout(() => $('navclose').focus(), 50);
}
function closeNav() {
  if (!navOpen()) return;
  document.documentElement.classList.remove('nav-open');
  $('scrim').hidden = true; $('burger').setAttribute('aria-expanded', 'false');
  if (document.activeElement && $('nav').contains(document.activeElement)) $('burger').focus({ preventScroll: true });
}
$('scrim').addEventListener('click', closeNav);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && navOpen()) closeNav(); });
phone.addEventListener && phone.addEventListener('change', () => { if (!phone.matches) closeNav(); });

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.topic) { S.topic = d.topic; const { lv } = curCourse(); openLesson((lv.lessons.find(l => !learned(l.id)) || lv.lessons[0]).id); }
  else if (d.level) { S.level[S.topic] = +d.level; const { lv } = curCourse(); openLesson((lv.lessons.find(l => !learned(l.id)) || lv.lessons[0]).id); }
  else if (d.lesson) { openLesson(d.lesson); closeNav(); document.getElementById('lesson').scrollIntoView({ block: 'start' }); }
  else if (b.id === 'burger') navOpen() ? closeNav() : openNav();
  else if (b.id === 'navclose') closeNav();
  else if (d.seg) playSeg(+d.seg);
  else if (d.chk) { if (checkRow(+d.chk)) finish(); }
  else if (d.tip) playTip(+d.tip);
  else if (b.id === 'play') playAll();
  else if (b.id === 'check') check();
  else if (d.mode) { S.mode = d.mode; save(); renderMode(); }
  else if (b.id === 'qcheck') checkQuiz();
  else if (b.id === 'qreset') { renderQuiz(); renderMode(); }
  else if (b.id === 'next' || b.id === 'qnext') { openLesson(nextLesson()); document.getElementById('lesson').scrollIntoView({ block: 'start' }); }
  else if (b.id === 'reset') { stopAll(); delete S.drafts[S.lesson]; save(); renderLesson(); }
});
$('qs').addEventListener('keydown', e => { if (e.target.dataset.q && e.key === 'Enter' && !e.isComposing) { e.preventDefault(); checkQuiz(); } });
$('dict').addEventListener('input', e => {
  const t = e.target; if (!t.dataset.i) return;
  (S.drafts[S.lesson] = S.drafts[S.lesson] || [])[+t.dataset.i] = t.value; save();
});
$('dict').addEventListener('keydown', e => {
  const i = e.target.dataset.i; if (!i || e.key !== 'Enter' || e.isComposing) return;
  if (e.ctrlKey || e.metaKey) { e.preventDefault(); playSeg(+i); }
  else if (!e.shiftKey) { e.preventDefault(); if (checkRow(+i)) finish(); }
});
$('rate').addEventListener('change', e => { S.rate = +e.target.value; save(); audio.playbackRate = S.rate; });
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (byId[id] && id !== S.lesson) openLesson(id); });

if (syn) { if (syn.addEventListener) syn.addEventListener('voiceschanged', loadVoices); else syn.onvoiceschanged = loadVoices; }
renderAll();
loadVoices();
setTimeout(loadVoices, 800);

/* ---------- installable app & offline use ---------- */
// sw.js keeps the app working offline once installed (Safari: Share → Add to Home Screen).
const CACHE = 'listening-v2';
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  if (window.caches) $('offline').hidden = false;
}
const allFiles = () => {
  const out = [];
  for (const [lid, m] of Object.entries(AU)) for (const k of ['s', 't']) (m[k] || []).forEach((t, i) => { if (t != null) out.push(clipUrl(lid, k, i, t)); });
  for (const r of Object.values(byId)) if (r.l.photo) out.push(r.l.photo.src);
  return out;
};
async function offlineStatus() {
  try {
    const c = await caches.open(CACHE), have = new Set((await c.keys()).map(r => { const u = new URL(r.url); return u.pathname + u.search; }));
    const files = allFiles(), base = new URL('.', location.href).pathname;
    const missing = files.filter(f => !have.has(base + f)).length;
    if (!missing) { $('offmsg').textContent = 'All lessons and recordings are saved on this device. ✓'; $('offbtn').hidden = true; }
    return missing;
  } catch (e) { return -1; }
}
let saving = false;
async function saveOffline() {
  if (saving) return; saving = true;
  const btn = $('offbtn'); btn.disabled = true;
  try {
    const c = await caches.open(CACHE), files = allFiles();
    const base = new URL('.', location.href).pathname;
    const have = new Set((await c.keys()).map(r => { const u = new URL(r.url); return u.pathname + u.search; }));
    const todo = files.filter(f => !have.has(base + f));
    let n = files.length - todo.length, failed = 0;
    const tick = () => { $('offmsg').textContent = `Saving… ${n} of ${files.length} files`; };
    tick();
    const worker = async () => {
      while (todo.length) {
        const f = todo.shift();
        try { await c.add(new URL(f, location.href).href); } catch (e) { failed++; }
        n++; if (n % 10 === 0) tick();
      }
    };
    await Promise.all([1, 2, 3, 4, 5, 6].map(worker));
    if (failed) { $('offmsg').textContent = `${failed} files could not be saved. Check your connection and try again.`; btn.disabled = false; }
    else await offlineStatus();
  } catch (e) {
    $('offmsg').textContent = 'Saving failed. The phone may be low on storage.'; btn.disabled = false;
  }
  saving = false;
}
$('offbtn').addEventListener('click', saveOffline);
if (!$('offline').hidden) offlineStatus();

/* ---------- progress sync across devices (when hosted on claude.ai) ---------- */
let ref = null, pushT = null;
function merge(remote, key = 'done') {
  if (!remote || typeof remote !== 'object') return;
  const into = S[key] = S[key] || {};
  for (const [id, r] of Object.entries(remote)) {
    if (!byId[id] || !r) continue;
    const best = Math.min(100, Math.max(0, Number(r.best) || 0)), tries = Number(r.tries) || 1, at = Number(r.at) || 0;
    const l = into[id];
    into[id] = l ? { best: Math.max(l.best, best), tries: Math.max(l.tries, tries), at: Math.max(l.at || 0, at) } : { best, tries, at };
  }
}
const mergeAll = d => { d = d || {}; merge(d.done); merge(d.quiz, 'quiz'); };
function push() {
  if (!ref) return;
  clearTimeout(pushT);
  pushT = setTimeout(async () => {
    try { const s = await ref.get(); if (s.exists) mergeAll(s.data()); await ref.set({ done: S.done, quiz: S.quiz, at: Date.now() }); save(); } catch (e) {}
  }, 800);
}
(async () => {
  try {
    if (!window.claude || !window.claude.use) return;
    const db = await window.claude.use('db'); if (!db) return;
    const user = await window.claude.use('user'); if (!user) return;
    const uid = await user.id(); if (!uid) return;
    ref = db.doc('data/users/' + uid + '/progress');
    const snap = await ref.get();
    if (snap.exists) mergeAll(snap.data());
    save(); renderAside();
    if (Object.keys(S.done).length || Object.keys(S.quiz).length) push();
  } catch (e) {}
})();
}
