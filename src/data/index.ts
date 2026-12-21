import type {
  ArrangementQuestion,
  ClauseClozeTest,
  ClozeTest,
  FullMockExam,
  Question,
  ReadingTest,
  Topic,
} from '../types/quiz';
import { topicsPart1 } from './topicsPart1';
import { topicsPart2 } from './topicsPart2';
import { topics1to7Expansion } from './topics1to7Expansion';
import { topicsPart3 } from './topicsPart3';
import { topicsPart4 } from './topicsPart4';
import { CLOZE_TESTS } from './clozeTests';
import { HARD_CLOZE_TESTS, HARD_EXAM_QUESTIONS } from './hardExamBank';
import {
  ARRANGEMENT_QUESTIONS,
  CLAUSE_CLOZE_TESTS,
} from './thptFormatPart2And3';
import { READING_TESTS } from './readingTests';
import { FULL_MOCK_EXAM_01 } from './fullMockExam01';
import { FULL_MOCK_EXAM_02 } from './fullMockExam02';

const expansionMap = new Map(
  topics1to7Expansion.map((exp) => [exp.topicId, exp]),
);

const coreTopics: Topic[] = [...topicsPart1, ...topicsPart2].map((topic) => {
  const exp = expansionMap.get(topic.id);
  if (!exp) {
    return { ...topic, category: 'core' };
  }
  const mergedQuestions = [...topic.questions, ...exp.extraQuestions].sort(
    (a, b) => {
      if (a.level !== b.level) return a.level === 'warmup' ? -1 : 1;
      return 0;
    },
  );
  return {
    ...topic,
    category: 'core',
    title: exp.title,
    shortTitle: exp.shortTitle,
    subtitle: exp.subtitle,
    theory: exp.theory,
    questions: mergedQuestions,
  };
});

const extendedTopics: Topic[] = [...topicsPart3, ...topicsPart4].map(
  (topic) => ({
    ...topic,
    category: 'extended',
  }),
);

export const ALL_TOPICS: Topic[] = [...coreTopics, ...extendedTopics].sort(
  (a, b) => a.order - b.order,
);

/** 240 core syllabus questions across the 12 topics */
export const ALL_TOPIC_QUESTIONS: Question[] = ALL_TOPICS.flatMap(
  (t) => t.questions,
);

/** Extra high-difficulty (VDC) questions for the Test Bank Mix Exam */
export const ALL_HARD_EXAM_QUESTIONS: Question[] = HARD_EXAM_QUESTIONS.map(
  (q) => ({ ...q, bank: 'hard-exam' }),
);

/** All single-blank grammar/vocab questions (syllabus + hard exam bank) */
export const ALL_QUESTIONS: Question[] = [
  ...ALL_TOPIC_QUESTIONS,
  ...ALL_HARD_EXAM_QUESTIONS,
];

export const ALL_CLOZE_TESTS: ClozeTest[] = [
  ...CLOZE_TESTS.map((t) => ({ ...t, tier: t.tier ?? ('standard' as const) })),
  ...HARD_CLOZE_TESTS.map((t) => ({
    ...t,
    tier: t.tier ?? ('advanced' as const),
  })),
].sort((a, b) => a.order - b.order);

export const ALL_ARRANGEMENT_QUESTIONS: ArrangementQuestion[] = [
  ...ARRANGEMENT_QUESTIONS,
].sort((a, b) => a.order - b.order);

export const ALL_CLAUSE_CLOZE_TESTS: ClauseClozeTest[] = [
  ...CLAUSE_CLOZE_TESTS,
].sort((a, b) => a.order - b.order);

export const ALL_READING_TESTS: ReadingTest[] = [...READING_TESTS].sort(
  (a, b) => a.order - b.order,
);

export const ALL_FULL_MOCK_EXAMS: FullMockExam[] = [
  FULL_MOCK_EXAM_01,
  FULL_MOCK_EXAM_02,
]
  .filter((exam): exam is FullMockExam => exam !== null)
  .sort((a, b) => a.order - b.order);

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getQuestionById(questionId: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === questionId);
}

export function getClozeTestById(testId: string): ClozeTest | undefined {
  return ALL_CLOZE_TESTS.find((t) => t.id === testId);
}

export function getClauseClozeTestById(
  testId: string,
): ClauseClozeTest | undefined {
  return ALL_CLAUSE_CLOZE_TESTS.find((t) => t.id === testId);
}

export function getReadingTestById(testId: string): ReadingTest | undefined {
  return ALL_READING_TESTS.find((t) => t.id === testId);
}

export function getFullMockExamById(examId: string): FullMockExam | undefined {
  return ALL_FULL_MOCK_EXAMS.find((e) => e.id === examId);
}
