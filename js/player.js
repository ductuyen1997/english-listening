// Playing the whole lesson, one sentence or one tip, and the blue player panel.
'use strict';

App.player = (() => {
  const { $, ICON } = App.dom;
  const { state, save, currentLesson } = App.store;
  const { recordings, deviceVoice } = App;

  const PAUSE_BETWEEN_SENTENCES_MS = 380;
  const TIP_SPEED = 0.8; // tips are recorded slowly; the device voice slows down to match

  const audio = new Audio();
  audio.preload = 'auto';

  // What is playing: { mode: 'all' | 'sentence' | 'tip' | 'exam' | 'other', index: sentence index or null }, or null.
  let playing = null;
  // Goes up whenever playback starts or stops, so late callbacks of an earlier playback are ignored.
  let session = 0;

  function render() {
    const total = currentLesson().seg.length;
    const isPlayingAll = !!playing && playing.mode === 'all';
    const index = playing ? playing.index : null;
    $('play').innerHTML = isPlayingAll ? ICON.stop : ICON.play;
    $('play').setAttribute('aria-label', isPlayingAll ? 'Stop' : 'Play the whole lesson');
    $('pnow').textContent = index != null ? `Playing sentence ${index + 1} of ${total}` : 'Play the whole lesson';
    document.querySelectorAll('#tl button').forEach((button, i) => button.classList.toggle('on', i === index));
    $('play').closest('.player').classList.toggle('playing', !!playing && playing.mode !== 'other');
  }
  function setPlaying(value) { playing = value; render(); }

  function silence() {
    session++;
    deviceVoice.stop();
    audio.pause();
  }
  function stop() {
    silence();
    setPlaying(null);
  }

  function playClip(clip, { rate, isCurrent, onEnd, onFail }) {
    let failed = false; // both error paths below can fire for the same clip
    const fail = () => { if (!failed && isCurrent()) { failed = true; onFail(); } };
    audio.onended = () => { if (isCurrent()) onEnd(); };
    audio.onerror = fail;
    audio.src = recordings.playableUrl(clip);
    audio.defaultPlaybackRate = audio.playbackRate = rate;
    audio.play().catch(e => { if (e && e.name !== 'AbortError') fail(); });
  }

  // Play items ({ speaker, text, clip, index? }) in order with a short pause between them.
  // Options: deviceSpeed slows down the device voice; isExam ignores the learner's speed setting;
  // onFinish is called at the end, but not if playback is stopped.
  function playItems(items, { deviceSpeed = 1, isExam = false, onFinish = () => {} } = {}) {
    silence();
    $('vnote').textContent = '';
    const mySession = session;
    const isCurrent = () => session === mySession;
    const currentRate = () => isExam ? 1 : state.rate;
    const finish = () => { setPlaying(null); onFinish(); };

    const playFrom = position => {
      if (!isCurrent()) return;
      if (position >= items.length) { finish(); return; }
      const item = items[position];
      if (item.index != null && playing) setPlaying({ ...playing, index: item.index });

      const isLast = position === items.length - 1;
      const onEnd = () => setTimeout(() => playFrom(position + 1), isLast ? 0 : PAUSE_BETWEEN_SENTENCES_MS);
      const useDeviceVoice = () => {
        if (deviceVoice.isSupported()) { deviceVoice.speak(item, { rate: currentRate() * deviceSpeed, isCurrent, onEnd }); return; }
        $('vnote').textContent = "This sentence has no recording and this browser can't read text aloud.";
        finish();
      };
      if (item.clip) playClip(item.clip, { rate: currentRate(), isCurrent, onEnd, onFail: useDeviceVoice });
      else useDeviceVoice();
    };
    playFrom(0);
  }

  const sentenceItem = (lesson, index) => ({ ...recordings.sentence(lesson, index), index });

  function toggleAll() {
    if (playing && playing.mode === 'all') { stop(); return; }
    const lesson = currentLesson();
    setPlaying({ mode: 'all', index: 0 });
    playItems(lesson.seg.map((_, i) => sentenceItem(lesson, i)));
  }
  // Play the sentences from first to last, both included.
  function playRange(first, last) {
    const lesson = currentLesson(), items = [];
    for (let i = first; i <= last; i++) items.push(sentenceItem(lesson, i));
    setPlaying({ mode: 'sentence', index: first });
    playItems(items);
  }
  const playSentence = index => playRange(index, index);
  function playTip(index) {
    setPlaying({ mode: 'tip', index: null });
    playItems([recordings.tip(currentLesson(), index)], { deviceSpeed: TIP_SPEED });
  }
  // Any recordings, e.g. the word of the day (vocab.js): items as made by recordings.sentence().
  function playAny(items) {
    setPlaying({ mode: 'other', index: null });
    playItems(items);
  }
  // Mock test: part of any lesson, at normal speed.
  function playExam(lesson, first, last, onFinish) {
    const items = lesson.seg.map((_, i) => recordings.sentence(lesson, i)).slice(first, last + 1);
    setPlaying({ mode: 'exam', index: null });
    playItems(items, { isExam: true, onFinish });
  }

  function setSpeed(rate) {
    state.rate = rate;
    save();
    audio.playbackRate = rate;
  }

  return { render, stop, toggleAll, playRange, playSentence, playTip, playExam, setSpeed, playItems: playAny };
})();
