#!/usr/bin/env python3
"""Pre-record every lesson sentence, listening-tip phrase and word of the day as MP3 files.

Usage (from the project folder):
    python3 -m venv .venv && .venv/bin/pip install edge-tts
    .venv/bin/python tools/make_audio.py

Writes audio/<lessonId>/s<N>.mp3 (sentences) and t<N>.mp3 (tips, read slowly),
plus audio/manifest.js, which tells the app which text each file says.
Only new or changed sentences are recorded again, so re-run it after editing lessons.
If a sentence has no up-to-date file, the app falls back to the device's own voice.
"""
import asyncio
import hashlib
import json
import os
import re
import subprocess
from typing import NamedTuple

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'audio')
MANIFEST = os.path.join(OUT, 'manifest.js')
# What each existing file was recorded from (see Clip.recipe), to tell which ones are out of date.
CACHE = os.path.join(ROOT, 'tools', 'audio-cache.json')

PARALLEL_RECORDINGS = 6
MAX_ATTEMPTS = 4

# Voices. Available ones: .venv/bin/edge-tts --list-voices
F, F2, M, M2 = 'en-US-AvaNeural', 'en-US-EmmaNeural', 'en-US-AndrewNeural', 'en-US-BrianNeural'
GB_F, GB_M = 'en-GB-HollieNeural', 'en-GB-OliverNeural'
CA_F, CA_M = 'en-CA-ClaraNeural', 'en-CA-LiamNeural'
AU_F, AU_M = 'en-AU-NatashaNeural', 'en-AU-WilliamMultilingualNeural'

# Accent -> (woman, man). American has a second pair, used for narrators and for a second man.
MAIN = {'US': (F, M), 'GB': (GB_F, GB_M), 'CA': (CA_F, CA_M), 'AU': (AU_F, AU_M)}
SECOND = {**MAIN, 'US': (F2, M2)}


def make_cast(a, b=None, c=None):
    """Speaker -> voice, given the accents of speakers A (a woman), B and C (men). See data/courses.js for speakers.

    'male N' is the narrator of the lessons in MALE_N, 'tip' reads the listening tips.
    """
    b = b or a
    c = c or b
    return {'A': MAIN[a][0], 'B': MAIN[b][1], 'C': SECOND[c][1],
            'N': SECOND[a][0], 'male N': SECOND[a][1], 'tip': SECOND[a][0]}


AMERICAN = make_cast('US')

# IELTS is mostly British, as in the real test. These lessons are Australian: one per section in each band.
BRITISH = make_cast('GB', 'GB', 'AU')
AUSTRALIAN = make_cast('AU', 'AU', 'GB')
AUSTRALIAN_LESSONS = {'ielts-6-11', 'ielts-6-14', 'ielts-6-16', 'ielts-6-18',
                      'ielts-7-12', 'ielts-7-9', 'ielts-7-16', 'ielts-7-18',
                      'ielts-8-2', 'ielts-8-6', 'ielts-8-8', 'ielts-8-12'}

# The real TOEIC shares the recordings between American, Canadian, British and Australian speakers, often mixing two
# accents in a conversation. Accents of the narrator, or of speakers A, B and C. A lesson not listed is American.
# Some tips describe North American sounds (e.g. "ou-də" for "out of" in toeic-500-4): keep US or CA for those lines.
TOEIC_ACCENTS = {
    # Part 1: one narrator
    'toeic-500-5': 'US', 'toeic-500-8': 'GB', 'toeic-500-11': 'CA', 'toeic-500-12': 'AU',
    'toeic-700-8': 'GB', 'toeic-700-9': 'CA', 'toeic-700-11': 'AU', 'toeic-700-12': 'US',
    'toeic-850-6': 'AU', 'toeic-850-8': 'US', 'toeic-850-11': 'GB', 'toeic-850-12': 'CA',
    'toeic-500-20': 'US', 'toeic-500-21': 'CA',
    'toeic-700-20': 'GB', 'toeic-700-21': 'US',
    'toeic-850-20': 'CA', 'toeic-850-21': 'GB',
    # Part 2: A asks, B responds
    'toeic-500-9': 'US CA', 'toeic-500-10': 'GB US', 'toeic-500-13': 'CA GB', 'toeic-500-14': 'AU US', 'toeic-500-15': 'US AU',
    'toeic-700-3': 'GB CA', 'toeic-700-10': 'US GB', 'toeic-700-13': 'AU CA', 'toeic-700-14': 'CA AU', 'toeic-700-15': 'GB US',
    'toeic-850-9': 'CA US', 'toeic-850-10': 'AU GB', 'toeic-850-13': 'US AU', 'toeic-850-14': 'GB CA', 'toeic-850-15': 'CA GB',
    'toeic-500-22': 'US GB', 'toeic-500-23': 'CA AU', 'toeic-500-24': 'AU CA', 'toeic-500-25': 'GB US', 'toeic-500-26': 'US CA',
    'toeic-700-22': 'US CA', 'toeic-700-23': 'GB AU', 'toeic-700-24': 'CA GB', 'toeic-700-25': 'AU US', 'toeic-700-26': 'GB CA',
    'toeic-850-22': 'AU US', 'toeic-850-23': 'CA GB', 'toeic-850-24': 'US AU', 'toeic-850-25': 'GB CA', 'toeic-850-26': 'AU CA',
    # Part 3: conversations
    'toeic-500-3': 'CA AU', 'toeic-500-4': 'US GB', 'toeic-500-7': 'GB CA', 'toeic-500-16': 'AU US', 'toeic-500-17': 'CA GB',
    'toeic-700-1': 'US AU', 'toeic-700-4': 'GB US', 'toeic-700-7': 'AU CA', 'toeic-700-16': 'CA GB', 'toeic-700-17': 'US CA',
    'toeic-850-2': 'GB US AU', 'toeic-850-5': 'AU CA US', 'toeic-850-7': 'CA GB', 'toeic-850-16': 'US GB CA', 'toeic-850-17': 'GB AU',
    'toeic-500-27': 'GB AU', 'toeic-500-28': 'US CA', 'toeic-500-29': 'CA US GB', 'toeic-500-30': 'AU GB', 'toeic-500-31': 'US AU',
    'toeic-500-32': 'GB US', 'toeic-500-33': 'AU CA US', 'toeic-500-34': 'CA US',
    'toeic-700-27': 'CA AU', 'toeic-700-28': 'US GB', 'toeic-700-29': 'AU US CA', 'toeic-700-30': 'GB CA', 'toeic-700-31': 'CA US',
    'toeic-700-32': 'US AU', 'toeic-700-33': 'GB US AU', 'toeic-700-34': 'AU GB',
    'toeic-850-27': 'US GB', 'toeic-850-28': 'AU CA', 'toeic-850-29': 'CA GB', 'toeic-850-30': 'GB US', 'toeic-850-31': 'AU US',
    'toeic-850-32': 'CA AU', 'toeic-850-33': 'US CA', 'toeic-850-34': 'GB AU',
    # Part 4: one speaker
    'toeic-500-1': 'CA', 'toeic-500-2': 'US', 'toeic-500-6': 'GB', 'toeic-500-18': 'AU', 'toeic-500-19': 'US',
    'toeic-700-2': 'AU', 'toeic-700-5': 'US', 'toeic-700-6': 'GB', 'toeic-700-18': 'CA', 'toeic-700-19': 'GB',
    'toeic-850-1': 'GB', 'toeic-850-3': 'US', 'toeic-850-4': 'AU', 'toeic-850-18': 'CA', 'toeic-850-19': 'CA',
    'toeic-500-35': 'GB', 'toeic-500-36': 'CA', 'toeic-500-37': 'US', 'toeic-500-38': 'AU', 'toeic-500-39': 'GB',
    'toeic-700-35': 'CA', 'toeic-700-36': 'GB', 'toeic-700-37': 'US', 'toeic-700-38': 'AU', 'toeic-700-39': 'US',
    'toeic-850-35': 'US', 'toeic-850-36': 'GB', 'toeic-850-37': 'CA', 'toeic-850-38': 'AU', 'toeic-850-39': 'GB',
}

# Lessons where the names in the dialogue need other voices.
OVERRIDE = {
    'it-b1-3': {'A': M, 'B': F},      # B is Sarah
    'it-b1-5': {'A': M, 'B': F},      # B is Linh
    'it-b1-6': {'A': M, 'B': F},      # A is Mark, B is Huong
    'sales-b1-2': {'A': M, 'B': M2},  # A is Ben, B is Mr. Tanaka
    'sales-b1-6': {'A': M, 'B': F},   # A is Minh
}
# Talks read by a male narrator, for variety.
MALE_N = {'toeic-500-1', 'toeic-500-6', 'toeic-700-2', 'toeic-700-5', 'toeic-850-1', 'toeic-850-4',
          'ielts-6-1', 'ielts-6-9', 'ielts-7-1', 'ielts-7-3', 'ielts-7-9',
          'it-b2-6', 'it-c1-1', 'it-c1-10', 'sales-c1-3', 'sales-c1-8', 'toeic-500-8', 'toeic-850-8',
          'toeic-500-11', 'toeic-500-18', 'toeic-700-11', 'toeic-700-19', 'toeic-850-12', 'toeic-850-19',
          'toeic-500-36', 'toeic-500-39', 'toeic-700-20', 'toeic-700-38', 'toeic-700-39',
          'toeic-850-20', 'toeic-850-37', 'toeic-850-38',
          'ielts-6-13', 'ielts-6-17', 'ielts-7-14', 'ielts-7-17', 'ielts-8-5', 'ielts-8-11'}
SENTENCE_RATE, TIP_RATE = '+0%', '-15%'


class Clip(NamedTuple):
    file: str  # relative to audio/, e.g. 'it-b1-1/s0.mp3'
    text: str
    voice: str
    rate: str

    @property
    def path(self):
        return os.path.join(OUT, self.file)

    @property
    def recipe(self):
        return f'{self.voice}|{self.rate}|{self.text}'


def cast_for(lid):
    if lid.startswith('ielts-'):
        return AUSTRALIAN if lid in AUSTRALIAN_LESSONS else BRITISH
    return make_cast(*TOEIC_ACCENTS.get(lid, 'US').split())


def voice_for(lid, spk):
    cast = cast_for(lid)
    if spk == 'N' and lid in MALE_N:
        return cast['male N']
    return OVERRIDE.get(lid, {}).get(spk) or cast[spk]


def voice_tag(lid):
    """Part of each file's address in the app, so that a change of voices replaces copies saved on learners' devices.

    None for the original American voices, so that copies saved before this tag existed stay valid.
    """
    cast = cast_for(lid)
    if cast == AMERICAN:
        return None
    return hashlib.md5('|'.join(cast.values()).encode()).hexdigest()[:6]


def tip_text(p):
    # Same rules as js/recordings.js: tips that are not English phrases are not spoken.
    if not re.search(r'[a-z]', p, re.I) or p.startswith('Part '):
        return None
    return re.sub(r'\s*\.\.\.\s*|\s*/\s*', ', ', p)


def load_lessons():
    # Run the data files that index.html loads, in Node, to read the lessons they define.
    js = r"""
const fs=require('fs');global.window=global;
const html=fs.readFileSync('index.html','utf8');
for (const f of html.match(/data\/[\w-]+\.js/g)) eval(fs.readFileSync(f,'utf8'));
const out=[];for(const c of COURSES)for(const lv of c.levels)for(const l of lv.lessons)out.push({id:l.id,seg:l.seg,tips:l.tips});
// Word of the day: the word and its example, read like a lesson's two sentences (see asLesson() in js/vocab.js).
for(const v of window.VOCAB||[])out.push({id:'vocab-'+v.id,seg:[['N',v.word],['N',v.example]],tips:[]});
process.stdout.write(JSON.stringify(out));"""
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def plan_clips(lessons):
    """Return every clip the lessons need, and the manifest for the app (see js/recordings.js)."""
    clips, manifest = [], {}
    for lesson in lessons:
        lid = lesson['id']
        sentences = [text for _, text in lesson['seg']]
        tips = [tip_text(phrase) for phrase, _ in lesson['tips']]
        manifest[lid] = {'s': sentences, 't': tips}
        if voice_tag(lid):
            manifest[lid]['v'] = voice_tag(lid)
        clips += [Clip(f'{lid}/s{i}.mp3', text, voice_for(lid, spk), SENTENCE_RATE)
                  for i, (spk, text) in enumerate(lesson['seg'])]
        clips += [Clip(f'{lid}/t{i}.mp3', text, cast_for(lid)['tip'], TIP_RATE)
                  for i, text in enumerate(tips) if text is not None]
    return clips, manifest


def load_cache():
    if not os.path.exists(CACHE):
        return {}
    with open(CACHE) as fh:
        return json.load(fh)


def save_cache(cache):
    with open(CACHE, 'w') as fh:
        json.dump(cache, fh, indent=0, sort_keys=True)


async def record(clip):
    os.makedirs(os.path.dirname(clip.path), exist_ok=True)
    for attempt in range(MAX_ATTEMPTS):
        try:
            # Save under another name first, so an interrupted download never looks finished.
            await edge_tts.Communicate(clip.text, clip.voice, rate=clip.rate).save(clip.path + '.part')
            os.replace(clip.path + '.part', clip.path)
            return
        except Exception:  # network hiccups: retry
            if attempt == MAX_ATTEMPTS - 1:
                raise
            await asyncio.sleep(2 + 3 * attempt)


async def record_all(clips, cache):
    """Record the clips a few at a time, saving the cache along the way so a failed run can resume."""
    slots = asyncio.Semaphore(PARALLEL_RECORDINGS)
    done = 0

    async def run(clip):
        nonlocal done
        async with slots:
            await record(clip)
        cache[clip.file] = clip.recipe
        done += 1
        if done % 50 == 0 or done == len(clips):
            print(f'  {done}/{len(clips)}')
            save_cache(cache)

    await asyncio.gather(*(run(clip) for clip in clips))
    save_cache(cache)


def remove_unused_files(clips):
    """Remove files for sentences that no longer exist."""
    used = {clip.file for clip in clips}
    for folder, _, names in os.walk(OUT):
        for name in names:
            path = os.path.join(folder, name)
            if name.endswith('.mp3') and os.path.relpath(path, OUT) not in used:
                os.remove(path)


def write_manifest(manifest):
    with open(MANIFEST, 'w') as fh:
        fh.write('// Generated by tools/make_audio.py: the text each pre-recorded file says.\n')
        fh.write('window.AUDIO = ' + json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + ';\n')


async def main():
    clips, manifest = plan_clips(load_lessons())
    cache = load_cache()
    outdated = [clip for clip in clips if cache.get(clip.file) != clip.recipe or not os.path.exists(clip.path)]
    print(f'{len(outdated)} files to record, {len(clips) - len(outdated)} already up to date')
    await record_all(outdated, cache)
    remove_unused_files(clips)
    write_manifest(manifest)
    print('done')


if __name__ == '__main__':
    asyncio.run(main())
