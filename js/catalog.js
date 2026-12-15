// Read-only access to the courses, lessons and questions defined in data/*.js.
'use strict';

App.catalog = (() => {
  const courses = window.COURSES;
  const questions = window.QUESTIONS || {};

  // Lesson id -> the lesson and where it sits: { lesson, course, level, levelIndex, lessonIndex }.
  const entries = {};
  courses.forEach(course => course.levels.forEach((level, levelIndex) =>
    level.lessons.forEach((lesson, lessonIndex) => {
      entries[lesson.id] = { lesson, course, level, levelIndex, lessonIndex };
    })));

  const find = lessonId => entries[lessonId];
  const allLessons = () => Object.values(entries).map(entry => entry.lesson);
  const lessonsOf = course => course.levels.flatMap(level => level.lessons);
  const questionsFor = lessonId => questions[lessonId] || [];

  // 'Part 1 · Photograph' -> { part: 'Part 1', type: 'Photograph' }.
  function splitKind(lesson) {
    const [part, ...rest] = lesson.kind.split(' · ');
    return { part, type: rest.join(' · ') };
  }
  // A level's lessons grouped by exam part, in lesson order: [{ label, name, lessons }].
  // Returns null for courses without parts (see data/courses.js).
  function groupByPart(course, level) {
    if (!course.parts) return null;
    const groups = new Map();
    for (const lesson of level.lessons) {
      const { part } = splitKind(lesson);
      if (!groups.has(part)) groups.set(part, { label: part, name: course.parts[part] || '', lessons: [] });
      groups.get(part).lessons.push(lesson);
    }
    return [...groups.values()];
  }

  // Who speaks in the lesson: 'N' is a lone narrator; 'A', 'B', 'C' are people in a conversation.
  const speakersOf = lesson => new Set(lesson.seg.map(([speaker]) => speaker));

  return { courses, find, allLessons, lessonsOf, questionsFor, splitKind, groupByPart, speakersOf };
})();
