// Finding and preloading the pre-recorded MP3s.
// Every sentence and tip is recorded by tools/make_audio.py, so it sounds the same in every browser.
// audio/manifest.js lists the text each file says: { lessonId: { s: [sentence, ...], t: [tip or null, ...], v: voice tag } }.
'use strict';

App.recordings = (() => {
  const manifest = window.AUDIO || {};

  // The ?v= tag changes whenever a sentence's text or the lesson's voices change, so a re-recorded file is never
  // served from an old saved copy.
  function versionTag(text) {
    let hash = 5381;
    for (const ch of text) hash = (hash * 33 + ch.codePointAt(0)) >>> 0;
    return hash.toString(36);
  }
  // kind: 's' (sentence) or 't' (tip).
  function clipUrl(lessonId, kind, i, text) {
    const voiceTag = manifest[lessonId].v || '';
    return `audio/${lessonId}/${kind}${i}.mp3?v=${versionTag(text)}${voiceTag}`;
  }

  // URL of the recording, or null if there is none that says exactly this text.
  function clipFor(lessonId, kind, i, text) {
    const texts = (manifest[lessonId] || {})[kind];
    return texts && texts[i] === text ? clipUrl(lessonId, kind, i, text) : null;
  }

  // Tip rules: keep in step with tip_text() in tools/make_audio.py.
  // Some tips are not English phrases to listen to (e.g. "Part 2"), so they have no play button.
  const isSpokenTip = phrase => /[a-z]/i.test(phrase) && !/^Part /.test(phrase);
  const spokenTipText = phrase => phrase.replace(/\s*\.\.\.\s*|\s*\/\s*/g, ', ');

  // What to play for a sentence or tip: { speaker, text, clip }.
  function sentence(lesson, i) {
    const [speaker, text] = lesson.seg[i];
    return { speaker, text, clip: clipFor(lesson.id, 's', i, text) };
  }
  function tip(lesson, i) {
    const text = spokenTipText(lesson.tips[i][0]);
    return { speaker: 'N', text, clip: clipFor(lesson.id, 't', i, text) };
  }

  /* ---------- preloading ---------- */
  // The open lesson's recordings are downloaded as soon as it opens, so playback starts at once and the
  // pauses between sentences stay even. Only the lessons asked for last are kept in memory.
  const preloaded = new Map(); // clip URL -> blob URL, or null while downloading

  async function download(url) {
    let blob = null;
    try {
      const response = await fetch(url);
      if (response.ok) blob = await response.blob();
    } catch (e) { /* e.g. opened from a file: play straight from the file instead */ }
    if (preloaded.get(url) !== null) return; // no longer needed
    if (blob) preloaded.set(url, URL.createObjectURL(blob));
    else preloaded.delete(url);
  }
  function preloadLessons(lessons) {
    const items = lessons.flatMap(lesson =>
      [...lesson.seg.map((_, i) => sentence(lesson, i)), ...lesson.tips.map((_, i) => tip(lesson, i))]);
    const wanted = new Set(items.map(item => item.clip).filter(Boolean));
    for (const [url, blobUrl] of preloaded) {
      if (wanted.has(url)) continue;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      preloaded.delete(url);
    }
    for (const url of wanted) {
      if (preloaded.has(url)) continue;
      preloaded.set(url, null);
      download(url);
    }
  }
  const playableUrl = clip => preloaded.get(clip) || clip;

  // Every recording of every lesson, for saving offline.
  const allClipUrls = () => Object.entries(manifest).flatMap(([lessonId, kinds]) =>
    ['s', 't'].flatMap(kind => (kinds[kind] || [])
      .map((text, i) => text == null ? null : clipUrl(lessonId, kind, i, text))
      .filter(Boolean)));

  return { sentence, tip, isSpokenTip, preloadLessons, playableUrl, allClipUrls };
})();
