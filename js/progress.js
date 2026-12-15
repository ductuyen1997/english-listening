// Lesson results: recording scores, completion percentages and what to study next.
'use strict';

App.progress = (() => {
  const { courses, find } = App.catalog;
  const { state } = App.store;

  // A lesson counts as learned once either exercise (dictation or questions) is finished.
  const isLearned = lesson => !!(state.done[lesson.id] || state.quiz[lesson.id]);
  const countLearned = lessons => lessons.filter(isLearned).length;
  const percentLearned = lessons => lessons.length ? Math.round(100 * countLearned(lessons) / lessons.length) : 0;

  // exercise: 'done' (dictation), 'quiz' (questions) or 'mock' (mock test), the fields used in the saved state.
  // id: the lesson id, or for a mock test 'course id/level id'.
  // Re-checking answers in the same attempt can raise the best score but is not a new try.
  function recordScore(exercise, id, score, isNewTry) {
    const previous = state[exercise][id] || { best: 0, tries: 0 };
    state[exercise][id] = {
      best: Math.max(score, previous.best),
      tries: previous.tries + (isNewTry ? 1 : 0),
      at: Date.now(),
    };
  }

  // Where to start in a level: its first unlearned lesson.
  const lessonToStart = level => level.lessons.find(l => !isLearned(l)) || level.lessons[0];

  // The next unlearned lesson of this level (wrapping around), then the next level, then simply the next lesson.
  function nextLesson(lessonId) {
    const { course, level, levelIndex, lessonIndex } = find(lessonId);
    const { lessons } = level;
    const others = [...lessons.slice(lessonIndex + 1), ...lessons.slice(0, lessonIndex)];
    const unlearned = others.find(l => !isLearned(l));
    if (unlearned) return unlearned;
    const nextLevel = course.levels[levelIndex + 1];
    return nextLevel ? nextLevel.lessons[0] : lessons[(lessonIndex + 1) % lessons.length];
  }

  /* ---------- results from other devices ---------- */
  const EXERCISES = ['done', 'quiz', 'mock'];
  const isKnownLevel = id => courses.some(course => course.levels.some(level => `${course.id}/${level.id}` === id));
  const isKnown = (exercise, id) => exercise === 'mock' ? isKnownLevel(id) : !!find(id);

  // Combine results from another device: keep the best of both. Remote data is not trusted to be well formed.
  function mergeExercise(exercise, remote) {
    if (!remote || typeof remote !== 'object') return;
    const results = state[exercise] = state[exercise] || {};
    for (const [id, theirs] of Object.entries(remote)) {
      if (!isKnown(exercise, id) || !theirs) continue;
      const best = Math.min(100, Math.max(0, Number(theirs.best) || 0));
      const tries = Number(theirs.tries) || 1;
      const at = Number(theirs.at) || 0;
      const ours = results[id];
      results[id] = ours
        ? { best: Math.max(ours.best, best), tries: Math.max(ours.tries, tries), at: Math.max(ours.at || 0, at) }
        : { best, tries, at };
    }
  }
  const merge = remote => EXERCISES.forEach(exercise => mergeExercise(exercise, (remote || {})[exercise]));

  // The results that are missing or different in the remote ones, as { exercise: { id: result } }; null if there are none.
  function changedResults(remote) {
    const isSame = (a, b) => !!b && a.best === b.best && a.tries === b.tries && a.at === b.at;
    const changes = {};
    for (const exercise of EXERCISES) {
      const theirs = (remote || {})[exercise] || {};
      const changed = Object.entries(state[exercise]).filter(([id, result]) => !isSame(result, theirs[id]));
      if (changed.length) changes[exercise] = Object.fromEntries(changed);
    }
    return Object.keys(changes).length ? changes : null;
  }

  return { isLearned, countLearned, percentLearned, recordScore, lessonToStart, nextLesson, merge, changedResults };
})();
