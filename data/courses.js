// Course and level list. Lessons live in one file per level (data/<course>-<level>.js),
// each calling addLessons(courseId, levelId, [...]).
// Lesson shape: { id, title, kind, seg: [[speaker, sentence], ...], tips: [[hard phrase, explanation], ...] }
// Optional: scene (what a Part 1 picture shows), photo: { src, ... }, and graphic: { title, rows: [[cell, ...], ...],
// header: true if the first row is a heading, map: true for a plan with one box per cell } for "Look at the graphic" questions.
// Courses that follow an exam have parts: { label: name }. Their lessons are grouped by part in the lesson list,
// so each lesson's kind starts with the part's label, e.g. 'Part 1 · Photograph'.
// Courses with a mock test have mock: { minutes, parts: [{ part, lessons, questions, ... }] }: how many lessons to pick
// from each part and how many questions from each lesson. Optional: type (only lessons of this type, the second half of
// kind) and minQuestions (only lessons with at least this many questions, i.e. the full-length ones).
// Speakers: 'N' = single speaker / narrator, 'A' / 'B' / 'C' = people in a conversation (each gets its own voice).
// Keep lesson ids unchanged once published: saved progress is keyed by them.
window.COURSES = [
  { id: 'toeic', name: 'TOEIC', desc: 'Follows the TOEIC Listening test: Part 1 photographs, Part 2 question–response, Part 3 conversations, Part 4 talks.',
    parts: { 'Part 1': 'Photographs', 'Part 2': 'Question–response', 'Part 3': 'Conversations', 'Part 4': 'Talks' },
    mock: { minutes: 15, parts: [
      { part: 'Part 1', lessons: 3, questions: 1 },
      { part: 'Part 2', lessons: 3, questions: 3, type: 'Exam practice' },
      { part: 'Part 3', lessons: 3, questions: 3 },
      { part: 'Part 4', lessons: 3, questions: 3 }] },
    levels: [
    { id: '500', name: '500+', desc: 'All four parts with short, clear sentences and everyday office vocabulary.', lessons: [] },
    { id: '700', name: '700+', desc: 'All four parts with meetings, figures, phrasal verbs and indirect answers.', lessons: [] },
    { id: '850', name: '850+', desc: 'All four parts with business news, three speakers and harder distractors.', lessons: [] }] },
  { id: 'ielts', name: 'IELTS', desc: 'Follows the IELTS Listening test: Section 1 forms, Section 2 talks and maps, Section 3 discussions, Section 4 lectures.',
    parts: { 'Section 1': 'Forms', 'Section 2': 'Talks and maps', 'Section 3': 'Discussions', 'Section 4': 'Lectures' },
    mock: { minutes: 15, parts: [
      { part: 'Section 1', lessons: 1, questions: 3, minQuestions: 6 },
      { part: 'Section 2', lessons: 1, questions: 3, minQuestions: 6 },
      { part: 'Section 3', lessons: 1, questions: 3, minQuestions: 6 },
      { part: 'Section 4', lessons: 1, questions: 3, minQuestions: 6 }] },
    levels: [
    { id: '6', name: '6.0+', desc: 'All four sections, with balanced practice across everyday and academic topics.', lessons: [] },
    { id: '7', name: '7.0+', desc: 'All four sections, with extra Section 4 lectures and harder Section 2 maps.', lessons: [] },
    { id: '8', name: '8.0+', desc: 'All four sections at full exam difficulty: self-corrections, paraphrase, implied opinions and dense lectures.', lessons: [] }] },
  { id: 'it', name: 'IT communication', desc: 'Business English units for tech teams: socializing, meetings, calls, status updates, problem solving, technical explanations, negotiating, presentations.', levels: [
    { id: 'b1', name: 'Basic', desc: 'Stand-ups, asking for help, screen-share demos.', lessons: [] },
    { id: 'b2', name: 'Intermediate', desc: 'Code reviews, production bugs, sprint estimates.', lessons: [] },
    { id: 'c1', name: 'Advanced', desc: 'Postmortems, architecture debates, negotiating scope.', lessons: [] }] },
  { id: 'sales', name: 'Sales', desc: 'Business English units following the sales process: prospecting, discovery, demos, objection handling, negotiating, closing, account management.', levels: [
    { id: 'b1', name: 'Basic', desc: 'Greetings, quotes, presenting a product.', lessons: [] },
    { id: 'b2', name: 'Intermediate', desc: 'Discovery calls, price objections, booking demos.', lessons: [] },
    { id: 'c1', name: 'Advanced', desc: 'Discount negotiation, closing deals, presenting to executives.', lessons: [] }] }
];
window.addLessons = (courseId, levelId, lessons) => {
  const c = window.COURSES.find(x => x.id === courseId);
  const lv = c && c.levels.find(x => x.id === levelId);
  if (lv) lv.lessons.push(...lessons);
};
// Questions for "Answer questions" mode live in data/q-<course>.js, keyed by lesson id.
window.QUESTIONS = {};
window.addQuestions = map => Object.assign(window.QUESTIONS, map);
