// Fallback for sentences without an up-to-date recording: the device's own text-to-speech voice.
'use strict';

App.deviceVoice = (() => {
  const { state, save } = App.store;
  const synth = window.speechSynthesis;

  // Preferred English voice languages, best first.
  const PREFERRED_LANGS = ['en-us', 'en-gb', 'en-au', 'en-ca', 'en-ie', 'en-nz', 'en-in', 'en-za'];
  // Old novelty / formant voices sound robotic: never use them.
  const ROBOTIC_VOICES = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|bruce|agnes|vicki|victoria|princess|deranged|hysterical|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i;
  // Name hints of good voices, best first.
  const QUALITY_HINTS = [/natural|neural|online/i, /premium|siri/i, /enhanced/i, /google/i];

  // Voices can still be loading on the first click: wait for them up to 15 × 100 ms.
  const VOICE_RETRY_MS = 100, MAX_VOICE_RETRIES = 15;

  /* ---------- choosing voices ---------- */
  let voices = [];
  function loadVoices() { voices = synth ? synth.getVoices() : []; }

  const langOf = voice => (voice.lang || '').replace('_', '-').toLowerCase();
  const orLast = (index, list) => index < 0 ? list.length : index;
  const qualityRank = voice => orLast(QUALITY_HINTS.findIndex(hint => hint.test(voice.name)), QUALITY_HINTS);
  const langRank = voice => orLast(PREFERRED_LANGS.indexOf(langOf(voice)), PREFERRED_LANGS);
  const englishVoices = () => voices
    .filter(v => langOf(v).startsWith('en') && !ROBOTIC_VOICES.test(v.name))
    .sort((a, b) => qualityRank(a) - qualityRank(b) || langRank(a) - langRank(b));

  // Voices are chosen once per speaker and remembered in state.voice, so replays sound the same:
  //   en   = voiceURI of the main voice (narrator and speaker A)
  //   B, C = voiceURI of their own voice, or 'same' = the main voice at another pitch
  const SHIFTED_PITCH = { B: 0.8, C: 1.2 };

  function voiceFor(speaker) {
    const available = englishVoices();
    if (!available.length) return { voice: null, pitch: 1 };
    const saved = key => state.voice[key] && available.find(v => v.voiceURI === state.voice[key]);

    let main = saved('en');
    if (!main) {
      main = available[0];
      state.voice = { en: main.voiceURI };
      save();
    }
    if (!(speaker in SHIFTED_PITCH)) return { voice: main, pitch: 1 };

    let own = saved(speaker);
    if (!own && state.voice[speaker] !== 'same') {
      const taken = [main.voiceURI, state.voice.B, state.voice.C];
      const firstName = voice => voice.name.split(' ')[0];
      own = available.find(v => !taken.includes(v.voiceURI) && firstName(v) !== firstName(main));
      state.voice[speaker] = own ? own.voiceURI : 'same';
      save();
    }
    return own ? { voice: own, pitch: 1 } : { voice: main, pitch: SHIFTED_PITCH[speaker] };
  }

  /* ---------- speaking ---------- */
  const isSupported = () => !!synth;
  function stop() { if (synth) synth.cancel(); }

  // isCurrent() tells whether this playback is still wanted (the learner may have stopped or started another).
  function speak({ speaker, text }, { speedFactor = 1, isCurrent, onEnd }, retries = 0) {
    if (!voices.length) loadVoices();
    if (!voices.length && retries < MAX_VOICE_RETRIES) {
      setTimeout(() => { if (isCurrent()) speak({ speaker, text }, { speedFactor, isCurrent, onEnd }, retries + 1); }, VOICE_RETRY_MS);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    const { voice, pitch } = voiceFor(speaker);
    if (voice) utterance.voice = voice;
    utterance.lang = voice ? voice.lang : 'en-US';
    utterance.pitch = pitch;
    utterance.rate = state.rate * speedFactor;
    utterance.onend = () => { if (isCurrent()) onEnd(); };
    utterance.onerror = e => {
      const wasStopped = e.error === 'interrupted' || e.error === 'canceled';
      if (!wasStopped && isCurrent()) onEnd();
    };
    synth.speak(utterance);
  }

  // Browsers load their voice list late, and not all of them announce it.
  function init() {
    if (synth) {
      if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
      else synth.onvoiceschanged = loadVoices;
    }
    loadVoices();
    setTimeout(loadVoices, 800);
  }

  return { init, isSupported, speak, stop };
})();
