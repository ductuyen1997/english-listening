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

  // What is playing: { mode: 'all' | 'sentence' | 'tip', index: sentence index or null }, or null.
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

  function playClip(clip, { isCurrent, onEnd, onFail }) {
    let failed = false; // both error paths below can fire for the same clip
    const fail = () => { if (!failed && isCurrent()) { failed = true; onFail(); } };
    audio.onended = () => { if (isCurrent()) onEnd(); };
    audio.onerror = fail;
    audio.src = recordings.playableUrl(clip);
    audio.defaultPlaybackRate = audio.playbackRate = state.rate;
    audio.play().catch(e => { if (e && e.name !== 'AbortError') fail(); });
  }

  // Play items ({ speaker, text, clip, index? }) in order with a short pause between them.
  function playItems(items, speedFactor) {
    silence();
    $('vnote').textContent = '';
    const mySession = session;
    const isCurrent = () => session === mySession;

    const playFrom = position => {
      if (!isCurrent()) return;
      if (position >= items.length) { setPlaying(null); return; }
      const item = items[position];
      if (item.index != null && playing) setPlaying({ ...playing, index: item.index });

      const isLast = position === items.length - 1;
      const onEnd = () => setTimeout(() => playFrom(position + 1), isLast ? 0 : PAUSE_BETWEEN_SENTENCES_MS);
      const useDeviceVoice = () => {
        if (deviceVoice.isSupported()) { deviceVoice.speak(item, { speedFactor, isCurrent, onEnd }); return; }
        $('vnote').textContent = "This sentence has no recording and this browser can't read text aloud.";
        setPlaying(null);
      };
      if (item.clip) playClip(item.clip, { isCurrent, onEnd, onFail: useDeviceVoice });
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
    playItems([recordings.tip(currentLesson(), index)], TIP_SPEED);
  }

  function setSpeed(rate) {
    state.rate = rate;
    save();
    audio.playbackRate = rate;
  }

  return { render, stop, toggleAll, playRange, playSentence, playTip, setSpeed };
})();
