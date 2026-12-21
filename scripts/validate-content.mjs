import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();

function loadTsModule(relPath) {
  const fullPath = path.join(root, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const mod = { exports: {} };
  const fn = new Function('exports', 'require', 'module', transpiled);
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

function countSentences(passage) {
  const clean = passage.replace(/\[\[([^\]]+)\]\]/g, '$1').trim();
  const matches = clean.match(/(?:[!?]|\.(?!\d))/g) || [];
  return matches.length;
}

function checkVocabSymmetry(id, text, vocab, errors) {
  const tokens = [...text.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]);
  const vocabMatches = (vocab || []).map((v) => v.match);
  for (const tok of tokens) {
    if (!vocabMatches.includes(tok)) {
      errors.push(`[${id}] [[${tok}]] missing from vocab[].match`);
    }
  }
  for (const vm of vocabMatches) {
    if (!tokens.includes(vm)) {
      errors.push(`[${id}] vocab.match "${vm}" not wrapped as [[${vm}]] in text`);
    }
  }
}

const part1 = loadTsModule('src/data/topicsPart1.ts').topicsPart1 || [];
const part2 = loadTsModule('src/data/topicsPart2.ts').topicsPart2 || [];
const expansions =
  loadTsModule('src/data/topics1to7Expansion.ts').topics1to7Expansion || [];
const part3 = loadTsModule('src/data/topicsPart3.ts').topicsPart3 || [];
const part4 = loadTsModule('src/data/topicsPart4.ts').topicsPart4 || [];
const baseClozeTests = loadTsModule('src/data/clozeTests.ts').CLOZE_TESTS || [];
const hardBank = loadTsModule('src/data/hardExamBank.ts');
const hardQuestions = hardBank.HARD_EXAM_QUESTIONS || [];
const hardClozeTests = hardBank.HARD_CLOZE_TESTS || [];
const p23 = loadTsModule('src/data/thptFormatPart2And3.ts');
const arrangementQuestions = p23.ARRANGEMENT_QUESTIONS || [];
const clauseClozeTests = p23.CLAUSE_CLOZE_TESTS || [];
const readingTests = loadTsModule('src/data/readingTests.ts').READING_TESTS || [];
const fullMockExams = [
  loadTsModule('src/data/fullMockExam01.ts').FULL_MOCK_EXAM_01,
  loadTsModule('src/data/fullMockExam02.ts').FULL_MOCK_EXAM_02,
].filter(Boolean);

const expansionMap = new Map(expansions.map((e) => [e.topicId, e]));
const coreTopics = [...part1, ...part2].map((topic) => {
  const exp = expansionMap.get(topic.id);
  if (!exp) return { ...topic, category: 'core' };
  const merged = [...topic.questions, ...exp.extraQuestions].sort((a, b) => {
    if (a.level !== b.level) return a.level === 'warmup' ? -1 : 1;
    return 0;
  });
  return {
    ...topic,
    category: 'core',
    title: exp.title,
    shortTitle: exp.shortTitle,
    subtitle: exp.subtitle,
    theory: exp.theory,
    questions: merged,
  };
});

const topics = [...coreTopics, ...part3, ...part4].sort(
  (a, b) => a.order - b.order,
);
const validTopicIds = new Set(topics.map((t) => t.id));
const clozeTests = [...baseClozeTests, ...hardClozeTests].sort(
  (a, b) => a.order - b.order,
);

const errors = [];
const warnings = [];
const seenIds = new Set();

function checkNoEmDash(id, obj) {
  const str = JSON.stringify(obj);
  if (str.includes('—')) {
    errors.push(`[${id}] Contains forbidden em-dash (—)`);
  }
}

// 1. Validate 12 Topics (240 Qs)
if (topics.length !== 12) {
  errors.push(`Expected 12 topics, found ${topics.length}`);
}

let totalTopicQuestions = 0;
for (const topic of topics) {
  checkNoEmDash(topic.id, {
    title: topic.title,
    subtitle: topic.subtitle,
    theory: topic.theory,
  });
  if (
    !topic.theory?.summary ||
    !topic.theory?.rules?.length ||
    !topic.theory?.traps?.length
  ) {
    errors.push(`[${topic.id}] Missing theory fields`);
  }
  if (topic.questions.length !== 20) {
    errors.push(`[${topic.id}] Expected 20 questions, found ${topic.questions.length}`);
  }

  const keyCounts = [0, 0, 0, 0];
  let warmupCount = 0;
  let contextCount = 0;

  for (const q of topic.questions) {
    totalTopicQuestions++;
    if (seenIds.has(q.id)) errors.push(`[${q.id}] Duplicate question ID`);
    seenIds.add(q.id);
    checkNoEmDash(q.id, q);

    if (q.topicId !== topic.id) {
      errors.push(`[${q.id}] topicId mismatch (${q.topicId} !== ${topic.id})`);
    }
    if (q.level === 'warmup') warmupCount++;
    else if (q.level === 'context') contextCount++;
    else errors.push(`[${q.id}] Invalid level: ${q.level}`);

    const blanks = q.passage.match(/______/g) || [];
    if (blanks.length !== 1) {
      errors.push(`[${q.id}] Expected 1 blank (______), found ${blanks.length}`);
    }
    const sentences = countSentences(q.passage);
    if (q.level === 'warmup' && sentences !== 1) {
      errors.push(`[${q.id}] Warmup should be 1 sentence, found ${sentences}`);
    }
    if (q.level === 'context' && (sentences < 3 || sentences > 4)) {
      errors.push(`[${q.id}] Context should be 3-4 sentences, found ${sentences}`);
    }
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
      errors.push(`[${q.id}] Duplicate or missing options`);
    }
    if (![0, 1, 2, 3].includes(q.correctIndex)) {
      errors.push(`[${q.id}] Invalid correctIndex`);
    } else {
      keyCounts[q.correctIndex]++;
    }
    checkVocabSymmetry(q.id, q.passage, q.vocab, errors);
  }

  if (warmupCount !== 4 || contextCount !== 16) {
    errors.push(
      `[${topic.id}] Expected 4 warmup + 16 context, got ${warmupCount} + ${contextCount}`,
    );
  }
  console.log(
    `Topic ${String(topic.order).padStart(2, '0')} (${topic.id}): ${topic.questions.length} Qs | keys A/B/C/D = ${keyCounts.join('/')}`,
  );
}

// 2. Validate Hard Exam VDC Questions (36 Qs)
if (hardQuestions.length !== 36) {
  errors.push(`Expected 36 hard exam questions, found ${hardQuestions.length}`);
}
const hardKeyCounts = [0, 0, 0, 0];
for (const q of hardQuestions) {
  if (seenIds.has(q.id)) errors.push(`[${q.id}] Duplicate question ID`);
  seenIds.add(q.id);
  checkNoEmDash(q.id, q);
  if (!validTopicIds.has(q.topicId)) {
    errors.push(`[${q.id}] Unknown topicId: ${q.topicId}`);
  }
  const blanks = q.passage.match(/______/g) || [];
  if (blanks.length !== 1) {
    errors.push(`[${q.id}] Expected 1 blank, found ${blanks.length}`);
  }
  const sentences = countSentences(q.passage);
  if (sentences < 3 || sentences > 4) {
    errors.push(`[${q.id}] Hard exam Q should be 3-4 sentences, found ${sentences}`);
  }
  if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
    errors.push(`[${q.id}] Duplicate or missing options`);
  }
  if (![0, 1, 2, 3].includes(q.correctIndex)) {
    errors.push(`[${q.id}] Invalid correctIndex`);
  } else {
    hardKeyCounts[q.correctIndex]++;
  }
  checkVocabSymmetry(q.id, q.passage, q.vocab, errors);
}
console.log(
  `\nHard Exam VDC Bank: ${hardQuestions.length} Qs | keys A/B/C/D = ${hardKeyCounts.join('/')}`,
);

// 3. Validate 16 Cloze Tests (96 Qs)
if (clozeTests.length !== 16) {
  errors.push(`Expected 16 cloze tests, found ${clozeTests.length}`);
}
let totalClozeQuestions = 0;
const clozeKeyCounts = [0, 0, 0, 0];
for (const test of clozeTests) {
  if (seenIds.has(test.id)) errors.push(`[${test.id}] Duplicate cloze test ID`);
  seenIds.add(test.id);
  checkNoEmDash(test.id, test);
  for (let n = 1; n <= 6; n++) {
    const marker = `___(${n})___`;
    const count = test.passage.split(marker).length - 1;
    if (count !== 1) {
      errors.push(`[${test.id}] Expected 1 "${marker}", found ${count}`);
    }
  }
  if (!Array.isArray(test.questions) || test.questions.length !== 6) {
    errors.push(`[${test.id}] Expected 6 blank questions`);
  } else {
    test.questions.forEach((q, idx) => {
      totalClozeQuestions++;
      if (q.number !== idx + 1) {
        errors.push(`[${test.id}] Question #${idx + 1} has number=${q.number}`);
      }
      if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
        errors.push(`[${test.id} #${q.number}] Duplicate options`);
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        errors.push(`[${test.id} #${q.number}] Invalid correctIndex`);
      } else {
        clozeKeyCounts[q.correctIndex]++;
      }
    });
  }
  checkVocabSymmetry(test.id, test.passage, test.vocab, errors);
}
console.log(
  `Part 1 Cloze Tests: ${clozeTests.length} tests (${totalClozeQuestions} Qs) | keys A/B/C/D = ${clozeKeyCounts.join('/')}`,
);

// 4. Validate 20 Arrangement Questions
if (arrangementQuestions.length !== 20) {
  errors.push(`Expected 20 arrangement questions, found ${arrangementQuestions.length}`);
}
const arrKeyCounts = [0, 0, 0, 0];
for (const q of arrangementQuestions) {
  if (seenIds.has(q.id)) errors.push(`[${q.id}] Duplicate arrangement ID`);
  seenIds.add(q.id);
  checkNoEmDash(q.id, q);
  const expectedLabels = q.items.map((it) => it.label).sort().join('-');
  for (const opt of q.options) {
    const sorted = opt.split('-').map((s) => s.trim()).sort().join('-');
    if (sorted !== expectedLabels) {
      errors.push(`[${q.id}] Option "${opt}" is not a valid permutation of ${expectedLabels}`);
    }
  }
  if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
    errors.push(`[${q.id}] Duplicate arrangement options`);
  }
  if (![0, 1, 2, 3].includes(q.correctIndex)) {
    errors.push(`[${q.id}] Invalid correctIndex`);
  } else {
    arrKeyCounts[q.correctIndex]++;
  }
  const combinedItems = q.items.map((it) => it.text).join(' ');
  checkVocabSymmetry(q.id, combinedItems, q.vocab, errors);
}
console.log(
  `Part 2 Arrangement: ${arrangementQuestions.length} Qs | keys A/B/C/D = ${arrKeyCounts.join('/')}`,
);

// 5. Validate 6 Clause Cloze Tests (30 Qs)
if (clauseClozeTests.length !== 6) {
  errors.push(`Expected 6 clause-cloze tests, found ${clauseClozeTests.length}`);
}
let totalClauseQuestions = 0;
const clauseKeyCounts = [0, 0, 0, 0];
for (const test of clauseClozeTests) {
  if (seenIds.has(test.id)) errors.push(`[${test.id}] Duplicate clause-cloze ID`);
  seenIds.add(test.id);
  checkNoEmDash(test.id, test);
  for (let n = 1; n <= 5; n++) {
    const marker = `___(${n})___`;
    const count = test.passage.split(marker).length - 1;
    if (count !== 1) {
      errors.push(`[${test.id}] Expected 1 "${marker}", found ${count}`);
    }
  }
  if (!Array.isArray(test.questions) || test.questions.length !== 5) {
    errors.push(`[${test.id}] Expected 5 blank questions`);
  } else {
    test.questions.forEach((q, idx) => {
      totalClauseQuestions++;
      if (q.number !== idx + 1) {
        errors.push(`[${test.id}] Question #${idx + 1} has number=${q.number}`);
      }
      if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
        errors.push(`[${test.id} #${q.number}] Duplicate options`);
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        errors.push(`[${test.id} #${q.number}] Invalid correctIndex`);
      } else {
        clauseKeyCounts[q.correctIndex]++;
      }
    });
  }
  checkVocabSymmetry(test.id, test.passage, test.vocab, errors);
}
console.log(
  `Part 3 Clause Cloze: ${clauseClozeTests.length} tests (${totalClauseQuestions} Qs) | keys A/B/C/D = ${clauseKeyCounts.join('/')}`,
);

// 6. Validate 4 Reading Comprehension Tests (36 Qs)
if (readingTests.length !== 4) {
  errors.push(`Expected 4 reading tests, found ${readingTests.length}`);
}
let totalReadingQuestions = 0;
const readingKeyCounts = [0, 0, 0, 0];
for (const test of readingTests) {
  if (seenIds.has(test.id)) errors.push(`[${test.id}] Duplicate reading test ID`);
  seenIds.add(test.id);
  checkNoEmDash(test.id, test);
  const paras = test.passage.split('\n\n').map((p) => p.trim()).filter(Boolean);
  const expectedQCount = test.format === '8-q' ? 8 : 10;
  if (test.questions.length !== expectedQCount) {
    errors.push(`[${test.id}] Expected ${expectedQCount} Qs, found ${test.questions.length}`);
  }
  if (!/\{\{[^}]+\}\}/.test(test.passage)) {
    errors.push(`[${test.id}] Missing {{underlined sentence}} for paraphrase`);
  }
  const underlinedBlocks = test.passage.match(/\{\{[^}]+\}\}/g) || [];
  for (const ub of underlinedBlocks) {
    if (ub.includes('[[')) {
      errors.push(`[${test.id}] Nested [[vocab]] inside {{underlined}}`);
    }
  }
  if (test.format === '10-q') {
    for (const marker of ['[I]', '[II]', '[III]', '[IV]']) {
      if (!test.passage.includes(marker)) {
        errors.push(`[${test.id}] Missing insertion marker ${marker}`);
      }
    }
  }
  const vocabLower = new Set((test.vocab || []).map((v) => v.match.toLowerCase()));
  test.questions.forEach((q, idx) => {
    totalReadingQuestions++;
    if (q.number !== idx + 1) {
      errors.push(`[${test.id}] Question #${idx + 1} has number=${q.number}`);
    }
    if (q.evidenceParagraph < 1 || q.evidenceParagraph > paras.length) {
      errors.push(`[${test.id} #${q.number}] Invalid evidenceParagraph ${q.evidenceParagraph}`);
    }
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
      errors.push(`[${test.id} #${q.number}] Duplicate options`);
    }
    if (![0, 1, 2, 3].includes(q.correctIndex)) {
      errors.push(`[${test.id} #${q.number}] Invalid correctIndex`);
    } else {
      readingKeyCounts[q.correctIndex]++;
    }
    if (q.questionType === 'vocab-closest' || q.questionType === 'vocab-opposite') {
      const m = q.prompt.match(/'([^']+)'/);
      if (m && vocabLower.has(m[1].toLowerCase())) {
        errors.push(`[${test.id} #${q.number}] Tested vocab "${m[1]}" leaked in vocab[]!`);
      }
    }
  });
  checkVocabSymmetry(test.id, test.passage, test.vocab, errors);
}
console.log(
  `Part 4 Reading Tests: ${readingTests.length} tests (${totalReadingQuestions} Qs) | keys A/B/C/D = ${readingKeyCounts.join('/')}`,
);

// 7. Validate Full 40-Q Mock Exams (2 exams x 40 = 80 Qs)
if (fullMockExams.length !== 2) {
  errors.push(`Expected 2 full mock exams, found ${fullMockExams.length}`);
}
let totalFullExamQuestions = 0;
for (const exam of fullMockExams) {
  if (seenIds.has(exam.id)) errors.push(`[${exam.id}] Duplicate full exam ID`);
  seenIds.add(exam.id);
  checkNoEmDash(exam.id, exam);
  const examKeys = [0, 0, 0, 0];

  for (const part of [exam.part1Ad, exam.part1Leaflet]) {
    for (let n = 1; n <= 6; n++) {
      if (part.passage.split(`___(${n})___`).length - 1 !== 1) {
        errors.push(`[${exam.id}/${part.id}] Missing marker ___(${n})___`);
      }
    }
    checkVocabSymmetry(`${exam.id}/${part.id}`, part.passage, part.vocab, errors);
    for (const q of part.questions) {
      totalFullExamQuestions++;
      examKeys[q.correctIndex]++;
    }
  }

  if (exam.part2Arrangement.length !== 5) {
    errors.push(`[${exam.id}] Expected 5 arrangement Qs`);
  }
  for (const q of exam.part2Arrangement) {
    totalFullExamQuestions++;
    examKeys[q.correctIndex]++;
    const expectedLabels = q.items.map((it) => it.label).sort().join('-');
    for (const opt of q.options) {
      if (opt.split('-').map((s) => s.trim()).sort().join('-') !== expectedLabels) {
        errors.push(`[${exam.id}/${q.id}] Invalid arrangement option "${opt}"`);
      }
    }
    checkVocabSymmetry(
      `${exam.id}/${q.id}`,
      q.items.map((it) => it.text).join(' '),
      q.vocab,
      errors,
    );
  }

  for (let n = 1; n <= 5; n++) {
    if (exam.part3ClauseCloze.passage.split(`___(${n})___`).length - 1 !== 1) {
      errors.push(`[${exam.id}/part3] Missing marker ___(${n})___`);
    }
  }
  checkVocabSymmetry(
    `${exam.id}/part3`,
    exam.part3ClauseCloze.passage,
    exam.part3ClauseCloze.vocab,
    errors,
  );
  for (const q of exam.part3ClauseCloze.questions) {
    totalFullExamQuestions++;
    examKeys[q.correctIndex]++;
  }

  for (const [label, rTest, expectedCount] of [
    ['read8', exam.part4Reading8, 8],
    ['read10', exam.part4Reading10, 10],
  ]) {
    if (rTest.questions.length !== expectedCount) {
      errors.push(`[${exam.id}/${label}] Expected ${expectedCount} Qs`);
    }
    if (!/\{\{[^}]+\}\}/.test(rTest.passage)) {
      errors.push(`[${exam.id}/${label}] Missing {{underlined sentence}}`);
    }
    if (expectedCount === 10) {
      for (const mk of ['[I]', '[II]', '[III]', '[IV]']) {
        if (!rTest.passage.includes(mk)) {
          errors.push(`[${exam.id}/${label}] Missing ${mk}`);
        }
      }
    }
    const vocabLower = new Set((rTest.vocab || []).map((v) => v.match.toLowerCase()));
    for (const q of rTest.questions) {
      totalFullExamQuestions++;
      examKeys[q.correctIndex]++;
      if (q.questionType === 'vocab-closest' || q.questionType === 'vocab-opposite') {
        const m = q.prompt.match(/'([^']+)'/);
        if (m && vocabLower.has(m[1].toLowerCase())) {
          errors.push(`[${exam.id}/${label}#${q.number}] Tested vocab "${m[1]}" leaked!`);
        }
      }
    }
    checkVocabSymmetry(`${exam.id}/${label}`, rTest.passage, rTest.vocab, errors);
  }

  console.log(
    `Full Exam (${exam.id}): 40 Qs | keys A/B/C/D = ${examKeys.join('/')}`,
  );
}

const grandTotal =
  totalTopicQuestions +
  hardQuestions.length +
  totalClozeQuestions +
  arrangementQuestions.length +
  totalClauseQuestions +
  totalReadingQuestions +
  totalFullExamQuestions;

console.log(
  `\nGRAND TOTAL: ${grandTotal} unique questions (240 topics + 36 VDC + 96 Part-1 Cloze + 20 Part-2 Arrangement + 30 Part-3 Clause Cloze + 36 Part-4 Reading + ${totalFullExamQuestions} Full 40-Q Exams)`,
);

if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length}):`);
  for (const w of warnings) console.log('  !', w);
}
if (errors.length) {
  console.error(`\nERRORS (${errors.length}):`);
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
} else {
  console.log(`\nALL ${grandTotal}-QUESTION VALIDATION CHECKS PASSED!`);
}
