// Comparing what the learner typed with the right answer. No page or state access in here.
//
// Each written word is normalised to one or more spoken tokens, so different spellings of the same
// speech match: "can't" = "can not", "15th" = "fifteenth", "$20" = "twenty dollars", "colour" = "color".
'use strict';

App.text = (() => {
  /* ---------- word lists ---------- */
  const SPOKEN_FORMS = {
    "can't": ['can', 'not'], "won't": ['will', 'not'], "shan't": ['shall', 'not'], cannot: ['can', 'not'],
    gonna: ['going', 'to'], wanna: ['want', 'to'], gotta: ['got', 'to'],
    "o'clock": ['oclock'], mr: ['mister'], mrs: ['missus'], dr: ['doctor'], ok: ['okay'],
    // Contractions typed without the apostrophe.
    cant: ['can', 'not'], im: ['i', 'am'], ive: ['i', 'have'], youre: ['you', 'are'],
    theyre: ['they', 'are'], thats: ['that', 'is'], whats: ['what', 'is'], theres: ['there', 'is'], lets: ['let', 'is'],
    weve: ['we', 'have'], youve: ['you', 'have'], theyve: ['they', 'have'], youll: ['you', 'will'], theyll: ['they', 'will'],
    shes: ['she', 'is'], hes: ['he', 'is'], whos: ['who', 'is'], itll: ['it', 'will'], youd: ['you', 'would'], theyd: ['they', 'would'],
  };
  for (const verb of 'do does did is are was were have has had could should would must need'.split(' ')) {
    SPOKEN_FORMS[verb + 'nt'] = [verb, 'not'];
  }
  const CONTRACTION_ENDINGS = { s: 'is', m: 'am', re: 'are', ve: 'have', ll: 'will', d: 'would' };
  const UK_TO_US = {
    colour: 'color', favour: 'favor', behaviour: 'behavior', centre: 'center', theatre: 'theater', metre: 'meter',
    organise: 'organize', organised: 'organized', realise: 'realize', prioritise: 'prioritize', summarise: 'summarize',
    analyse: 'analyze', programme: 'program', catalogue: 'catalog', licence: 'license', travelling: 'traveling',
    cancelled: 'canceled', towards: 'toward', 'e-mail': 'email',
  };

  /* ---------- numbers as words ---------- */
  const BELOW_TWENTY = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
    'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const SCALES = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']];
  const IRREGULAR_ORDINALS = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };

  function numberWords(number) {
    if (number === 0) return ['zero'];
    if (number >= 1e12) return [String(number)];
    const words = [];
    const spell = n => {
      for (const [size, name] of SCALES) {
        if (n >= size) { spell(Math.floor(n / size)); words.push(name); n %= size; }
      }
      if (n >= 100) { words.push(BELOW_TWENTY[Math.floor(n / 100)], 'hundred'); n %= 100; }
      if (n >= 20) { words.push(TENS[Math.floor(n / 10)]); n %= 10; }
      if (n > 0) words.push(BELOW_TWENTY[n]);
    };
    spell(number);
    return words;
  }
  function ordinalWords(number) {
    const words = numberWords(number), last = words.pop();
    const ordinal = IRREGULAR_ORDINALS[last] || (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th');
    return [...words, ordinal];
  }

  /* ---------- normalising ---------- */
  const trimPunctuation = s => s.replace(/^[^a-z0-9$']+|[^a-z0-9%']+$/g, '').replace(/^'+|'+$/g, '');

  function expandWord(word) {
    word = word.replace(/\./g, '');
    word = UK_TO_US[word] || word;
    if (SPOKEN_FORMS[word]) return SPOKEN_FORMS[word];
    const negative = word.match(/^(.+)n't$/);
    if (negative) return [negative[1], 'not'];
    const contraction = word.match(/^(.+)'(s|m|re|ve|ll|d)$/);
    if (contraction) return [contraction[1], CONTRACTION_ENDINGS[contraction[2]]];
    word = word.replace(/'/g, '');
    return word ? [UK_TO_US[word] || word] : [];
  }

  // One word as written -> its spoken tokens.
  function normaliseWord(written) {
    let word = written.normalize('NFD').replace(/[̀-ͯ]/g, '') // drop accents
      .toLowerCase().replace(/[’‘`´]/g, "'");
    word = UK_TO_US[trimPunctuation(word)] || word;
    const tokens = [];
    for (let part of word.split(/[-\/:–—]+/)) {
      part = trimPunctuation(part);
      if (!part) continue;
      const isDollars = part.startsWith('$');
      if (isDollars) part = part.slice(1);
      const isPercent = part.endsWith('%');
      if (isPercent) part = part.slice(0, -1);
      if (/^\d{1,3}(,\d{3})+$/.test(part)) part = part.replace(/,/g, '');

      if (/^\d+(st|nd|rd|th)$/.test(part)) tokens.push(...ordinalWords(parseInt(part, 10)));
      else if (/^\d+$/.test(part)) tokens.push(...numberWords(parseInt(part, 10)));
      else tokens.push(...expandWord(part.replace(/[^a-z0-9'.]/g, '')));

      if (isPercent) tokens.push('percent');
      if (isDollars) tokens.push('dollars');
    }
    return tokens;
  }

  // Text -> [{ written, tokens }], one entry per written word.
  const splitWords = text => text.split(/\s+/).filter(Boolean).map(written => ({ written, tokens: normaliseWord(written) }));
  // Text -> flat list of spoken tokens.
  const toTokens = text => splitWords(text).flatMap(word => word.tokens);

  /* ---------- comparing ---------- */
  // Levenshtein distance: how many letters to add, drop or change to turn a into b.
  function editDistance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const change = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + change);
      }
    }
    return d[a.length][b.length];
  }

  // Points for typing one token as another: 1 = same, 0.5 = a small typo, 0 = different words.
  function matchPoints(a, b) {
    if (a === b) return 1;
    const shorter = Math.min(a.length, b.length);
    if (shorter < 4) return 0;
    const allowedTypos = shorter >= 9 ? 2 : 1;
    return editDistance(a, b) <= allowedTypos ? 0.5 : 0;
  }

  // Line up the two token lists for the most points, keeping the order of both.
  // Returns the points and a status per token: 'ok', 'typo', 'miss' (not typed) or 'extra' (should not be there).
  function alignTokens(expected, typed) {
    const n = expected.length, m = typed.length;
    // best[i][j] = most points from the first i expected and first j typed tokens.
    const best = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const points = matchPoints(expected[i - 1], typed[j - 1]);
        best[i][j] = Math.max(best[i - 1][j], best[i][j - 1], points ? best[i - 1][j - 1] + points : -1);
      }
    }
    // Walk back through the table to see which tokens were paired.
    const expectedStatus = Array(n).fill('miss'), typedStatus = Array(m).fill('extra');
    let i = n, j = m;
    while (i > 0 && j > 0) {
      const points = matchPoints(expected[i - 1], typed[j - 1]);
      if (points && best[i][j] === best[i - 1][j - 1] + points) {
        expectedStatus[i - 1] = typedStatus[j - 1] = points === 1 ? 'ok' : 'typo';
        i--; j--;
      } else if (best[i][j] === best[i - 1][j]) i--;
      else j--;
    }
    return { points: best[n][m], expectedStatus, typedStatus };
  }

  // A written word can hold several tokens: it shows the worst of their statuses ('' if it has none, e.g. a dash).
  function wordStatuses(words, tokenStatus) {
    let position = 0;
    return words.map(({ written, tokens }) => {
      const statuses = tokenStatus.slice(position, position += tokens.length);
      const status = ['miss', 'extra', 'typo', 'ok'].find(s => statuses.includes(s)) || '';
      return { written, status };
    });
  }

  // Compare a typed sentence with the right one, word by word.
  // Returns { points, total, expected: [{ written, status }], typed: [{ written, status }] }.
  function compareSentences(expectedText, typedText) {
    const expected = splitWords(expectedText), typed = splitWords(typedText);
    const expectedTokens = expected.flatMap(w => w.tokens), typedTokens = typed.flatMap(w => w.tokens);
    const { points, expectedStatus, typedStatus } = alignTokens(expectedTokens, typedTokens);
    return {
      points,
      total: expectedTokens.length,
      expected: wordStatuses(expected, expectedStatus),
      typed: wordStatuses(typed, typedStatus),
    };
  }

  /* ---------- gap-fill answers ---------- */
  const IGNORABLE_UNITS = ['dollars', 'pounds', 'pence', 'euros', 'am', 'pm'];

  // Score a gap answer: 1 = right, 0.5 = right but misspelt, 0 = wrong.
  // acceptedAnswers: 'answer|other accepted answer'.
  function scoreGap(question, acceptedAnswers, typedText) {
    // Learners often copy words from the question ("15th March") or add a unit: ignore those.
    const ignorable = new Set([...toTokens(question.replace(/_+/g, ' ')), ...IGNORABLE_UNITS]);
    // "5.30" and "5:30" are the same time; a.m./p.m. after a time is fine.
    const typed = toTokens(typedText.replace(/(\d)\.(\d\d)\b/g, '$1:$2').replace(/\b([ap])\.?m\.?(?=\s|$)/gi, '$1m'));

    let best = 0;
    for (const answerText of acceptedAnswers.split('|')) {
      const answer = toTokens(answerText);
      if (!answer.length) continue;
      const withoutIgnorable = typed.filter(token => !ignorable.has(token) || answer.includes(token));
      for (const candidate of [typed, withoutIgnorable]) {
        if (candidate.length !== answer.length) continue;
        // The answer is only as good as its worst word.
        best = Math.max(best, Math.min(...answer.map((token, i) => matchPoints(token, candidate[i]))));
      }
    }
    return best;
  }

  return { compareSentences, scoreGap };
})();
