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
  // Match sentence-ending punctuation (exclude decimal points like 3.5 where '.' is followed by a digit)
  const matches = clean.match(/(?:[!?]|\.(?!\d))/g) || [];
  return matches.length;
}

const part1 = loadTsModule('src/data/topicsPart1.ts').topicsPart1 || [];
const part2 = loadTsModule('src/data/topicsPart2.ts').topicsPart2 || [];
const expansions =
  loadTsModule('src/data/topics1to7Expansion.ts').topics1to7Expansion || [];
const part3 = loadTsModule('src/data/topicsPart3.ts').topicsPart3 || [];
const part4 = loadTsModule('src/data/topicsPart4.ts').topicsPart4 || [];
const clozeTests = loadTsModule('src/data/clozeTests.ts').CLOZE_TESTS || [];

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

const errors = [];
const warnings = [];

if (topics.length !== 12) {
  errors.push(`Expected 12 topics, found ${topics.length}`);
}

let totalTopicQuestions = 0;
const seenIds = new Set();

for (const topic of topics) {
  if (
    !topic.theory?.summary ||
    !topic.theory?.rules?.length ||
    !topic.theory?.traps?.length
  ) {
    errors.push(`[${topic.id}] Missing theory fields`);
  }
  if (topic.questions.length !== 20) {
    errors.push(
      `[${topic.id}] Expected 20 questions, found ${topic.questions.length}`,
    );
  }

  const keyCounts = [0, 0, 0, 0];
  let warmupCount = 0;
  let contextCount = 0;

  for (const q of topic.questions) {
    totalTopicQuestions++;
    if (seenIds.has(q.id)) errors.push(`[${q.id}] Duplicate question ID`);
    seenIds.add(q.id);

    if (q.topicId !== topic.id) {
      errors.push(`[${q.id}] topicId mismatch (${q.topicId} !== ${topic.id})`);
    }
    if (q.level === 'warmup') warmupCount++;
    else if (q.level === 'context') contextCount++;
    else errors.push(`[${q.id}] Invalid level: ${q.level}`);

    const allStrings = [
      q.passage,
      q.explanation,
      q.distractorNotes,
      q.theme,
      ...q.options,
      ...q.vocab.flatMap((v) => [v.match, v.lemma, v.meaning, v.note || '']),
    ];
    for (const s of allStrings) {
      if (s.includes('—')) {
        errors.push(
          `[${q.id}] Contains forbidden em-dash (—) in: "${s.slice(0, 60)}"`,
        );
      }
    }

    const blanks = q.passage.match(/______/g) || [];
    if (blanks.length !== 1) {
      errors.push(
        `[${q.id}] Expected exactly 1 blank (______), found ${blanks.length}`,
      );
    }

    const sentences = countSentences(q.passage);
    if (q.level === 'warmup' && sentences !== 1) {
      errors.push(`[${q.id}] Warmup should be 1 sentence, found ${sentences}`);
    }
    if (q.level === 'context' && (sentences < 3 || sentences > 4)) {
      errors.push(
        `[${q.id}] Context should be 3-4 sentences, found ${sentences}`,
      );
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`[${q.id}] Must have 4 options`);
    } else if (
      new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4
    ) {
      errors.push(`[${q.id}] Duplicate options found`);
    }
    if (![0, 1, 2, 3].includes(q.correctIndex)) {
      errors.push(`[${q.id}] Invalid correctIndex: ${q.correctIndex}`);
    } else {
      keyCounts[q.correctIndex]++;
    }

    const tokens = [...q.passage.matchAll(/\[\[([^\]]+)\]\]/g)].map(
      (m) => m[1],
    );
    const vocabMatches = q.vocab.map((v) => v.match);
    for (const tok of tokens) {
      if (!vocabMatches.includes(tok)) {
        errors.push(`[${q.id}] [[${tok}]] in passage missing from vocab[].match`);
      }
    }
    for (const vm of vocabMatches) {
      if (!tokens.includes(vm)) {
        errors.push(
          `[${q.id}] vocab.match "${vm}" not wrapped as [[${vm}]] in passage`,
        );
      }
    }
    if (q.level === 'context' && (q.vocab.length < 3 || q.vocab.length > 5)) {
      warnings.push(
        `[${q.id}] Context vocab count is ${q.vocab.length} (recommended 3-4)`,
      );
    }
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

for (const topic of topics) {
  const theoryText = JSON.stringify(topic.theory) + topic.title + topic.subtitle;
  if (theoryText.includes('—')) {
    errors.push(
      `[${topic.id}] Contains forbidden em-dash (—) in topic metadata/theory`,
    );
  }
}

// Validate Cloze Tests
if (clozeTests.length !== 10) {
  errors.push(`Expected 10 cloze tests, found ${clozeTests.length}`);
}

let totalClozeQuestions = 0;
const clozeKeyCounts = [0, 0, 0, 0];

for (const test of clozeTests) {
  if (seenIds.has(test.id)) errors.push(`[${test.id}] Duplicate cloze test ID`);
  seenIds.add(test.id);

  const testJson = JSON.stringify(test);
  if (testJson.includes('—')) {
    errors.push(`[${test.id}] Contains forbidden em-dash (—)`);
  }

  for (let n = 1; n <= 6; n++) {
    const marker = `___(${n})___`;
    const count = test.passage.split(marker).length - 1;
    if (count !== 1) {
      errors.push(
        `[${test.id}] Expected exactly 1 marker "${marker}", found ${count}`,
      );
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

  const tokens = [...test.passage.matchAll(/\[\[([^\]]+)\]\]/g)].map(
    (m) => m[1],
  );
  const vocabMatches = (test.vocab || []).map((v) => v.match);
  for (const tok of tokens) {
    if (!vocabMatches.includes(tok)) {
      errors.push(
        `[${test.id}] [[${tok}]] in cloze passage missing from vocab[].match`,
      );
    }
  }
  for (const vm of vocabMatches) {
    if (!tokens.includes(vm)) {
      errors.push(
        `[${test.id}] vocab.match "${vm}" not wrapped as [[${vm}]] in cloze passage`,
      );
    }
  }
}

console.log(
  `\nCloze Tests: ${clozeTests.length} tests (${totalClozeQuestions} Qs) | keys A/B/C/D = ${clozeKeyCounts.join('/')}`,
);
console.log(
  `TOTAL: ${topics.length} topics (${totalTopicQuestions} Qs) + ${clozeTests.length} cloze tests (${totalClozeQuestions} Qs) = ${totalTopicQuestions + totalClozeQuestions} unique questions`,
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
  console.log('\nALL 300-QUESTION VALIDATION CHECKS PASSED!');
}
