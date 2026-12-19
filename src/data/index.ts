import type { ClozeTest, Question, Topic } from '../types/quiz';
import { topicsPart1 } from './topicsPart1';
import { topicsPart2 } from './topicsPart2';
import { topics1to7Expansion } from './topics1to7Expansion';
import { topicsPart3 } from './topicsPart3';
import { topicsPart4 } from './topicsPart4';
import { CLOZE_TESTS } from './clozeTests';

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

export const ALL_QUESTIONS: Question[] = ALL_TOPICS.flatMap((t) => t.questions);

export const ALL_CLOZE_TESTS: ClozeTest[] = [...CLOZE_TESTS].sort(
  (a, b) => a.order - b.order,
);

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getQuestionById(questionId: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === questionId);
}

export function getClozeTestById(testId: string): ClozeTest | undefined {
  return ALL_CLOZE_TESTS.find((t) => t.id === testId);
}
