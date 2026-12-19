import { useEffect, useMemo, useState } from 'react';
import {
  ALL_CLOZE_TESTS,
  ALL_QUESTIONS,
  ALL_TOPICS,
  getClozeTestById,
  getTopicById,
} from './data';
import type { Question } from './types/quiz';
import { useProgress } from './hooks/useProgress';
import { Header } from './components/Header';
import { TopicGrid } from './components/TopicGrid';
import { PracticeView } from './components/PracticeView';
import { ReviewMistakesView } from './components/ReviewMistakesView';
import { TestBankView } from './components/TestBankView';
import { MixExamView } from './components/MixExamView';
import { ClozeTestView } from './components/ClozeTestView';

type AppView =
  | 'home'
  | { type: 'topic'; topicId: string }
  | 'testbank'
  | {
      type: 'mix';
      questions: Question[];
      timeLimitMinutes: number | null;
      label: string;
      configKey: number;
    }
  | { type: 'cloze'; testId: string }
  | 'mistakes';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const {
    answers,
    mistakeIds,
    clozeScores,
    mixHistory,
    recordAnswer,
    clearMistake,
    resetTopic,
    recordClozeResult,
    recordMixResult,
    resetAll,
  } = useProgress();

  const validQuestionIds = useMemo(
    () => new Set(ALL_QUESTIONS.map((q) => q.id)),
    [],
  );

  const answeredCount = useMemo(() => {
    let count = 0;
    for (const id of validQuestionIds) {
      if (answers[id]) count += 1;
    }
    return count;
  }, [answers, validQuestionIds]);

  const validMistakeIds = useMemo(
    () => mistakeIds.filter((id) => validQuestionIds.has(id)),
    [mistakeIds, validQuestionIds],
  );

  const viewKey =
    view === 'home'
      ? 'home'
      : view === 'testbank'
        ? 'testbank'
        : view === 'mistakes'
          ? 'mistakes'
          : view.type === 'topic'
            ? `topic:${view.topicId}`
            : view.type === 'cloze'
              ? `cloze:${view.testId}`
              : `mix:${view.configKey}`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [viewKey]);

  const activeTopic =
    typeof view === 'object' && view.type === 'topic'
      ? getTopicById(view.topicId)
      : undefined;

  const activeClozeTest =
    typeof view === 'object' && view.type === 'cloze'
      ? getClozeTestById(view.testId)
      : undefined;

  const nextClozeTest = useMemo(() => {
    if (!activeClozeTest) return undefined;
    const idx = ALL_CLOZE_TESTS.findIndex((t) => t.id === activeClozeTest.id);
    if (idx === -1 || idx + 1 >= ALL_CLOZE_TESTS.length) return undefined;
    return ALL_CLOZE_TESTS[idx + 1];
  }, [activeClozeTest]);

  const isFallbackHome =
    view === 'home' ||
    (typeof view === 'object' && view.type === 'topic' && !activeTopic);

  const isFallbackTestBank =
    view === 'testbank' ||
    (typeof view === 'object' && view.type === 'cloze' && !activeClozeTest);

  const activeTab: 'topics' | 'testbank' | 'mistakes' =
    view === 'mistakes'
      ? 'mistakes'
      : isFallbackTestBank ||
          (typeof view === 'object' &&
            (view.type === 'mix' || view.type === 'cloze'))
        ? 'testbank'
        : 'topics';

  const showBackButton = !isFallbackHome && !isFallbackTestBank;

  const handleBack = () => {
    if (
      typeof view === 'object' &&
      (view.type === 'mix' || view.type === 'cloze')
    ) {
      setView('testbank');
    } else {
      setView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917]">
      <Header
        answeredCount={answeredCount}
        totalQuestions={ALL_QUESTIONS.length}
        mistakeCount={validMistakeIds.length}
        activeTab={activeTab}
        showBackButton={showBackButton}
        onGoHome={() => setView('home')}
        onOpenTestBank={() => setView('testbank')}
        onOpenMistakes={() => setView('mistakes')}
        onBack={handleBack}
      />

      <main className="pb-14">
        {isFallbackHome && (
          <TopicGrid
            topics={ALL_TOPICS}
            answers={answers}
            onSelectTopic={(topicId) => setView({ type: 'topic', topicId })}
            onOpenTestBank={() => setView('testbank')}
            onResetAll={resetAll}
          />
        )}

        {typeof view === 'object' && view.type === 'topic' && activeTopic && (
          <PracticeView
            key={activeTopic.id}
            topic={activeTopic}
            answers={answers}
            mistakeIds={validMistakeIds}
            onRecordAnswer={recordAnswer}
            onClearMistake={clearMistake}
            onResetTopic={resetTopic}
            onBackHome={() => setView('home')}
          />
        )}

        {isFallbackTestBank && (
          <TestBankView
            topics={ALL_TOPICS}
            allQuestions={ALL_QUESTIONS}
            clozeTests={ALL_CLOZE_TESTS}
            answers={answers}
            mistakeIds={validMistakeIds}
            clozeScores={clozeScores}
            mixHistory={mixHistory}
            onStartMixExam={({ questions, timeLimitMinutes, label }) =>
              setView({
                type: 'mix',
                questions,
                timeLimitMinutes,
                label,
                configKey: Date.now(),
              })
            }
            onOpenClozeTest={(testId) => setView({ type: 'cloze', testId })}
          />
        )}

        {typeof view === 'object' && view.type === 'mix' && (
          <MixExamView
            key={view.configKey}
            questions={view.questions}
            topics={ALL_TOPICS}
            timeLimitMinutes={view.timeLimitMinutes}
            label={view.label}
            onRecordAnswer={recordAnswer}
            onRecordMixResult={recordMixResult}
            onCreateAnother={() => setView('testbank')}
            onBackToTestBank={() => setView('testbank')}
          />
        )}

        {typeof view === 'object' &&
          view.type === 'cloze' &&
          activeClozeTest && (
            <ClozeTestView
              key={activeClozeTest.id}
              test={activeClozeTest}
              hasNextTest={Boolean(nextClozeTest)}
              onRecordClozeResult={recordClozeResult}
              onNextTest={() => {
                if (nextClozeTest) {
                  setView({ type: 'cloze', testId: nextClozeTest.id });
                }
              }}
              onBackToTestBank={() => setView('testbank')}
            />
          )}

        {view === 'mistakes' && (
          <ReviewMistakesView
            mistakeIds={validMistakeIds}
            topics={ALL_TOPICS}
            onRecordAnswer={recordAnswer}
            onClearMistake={clearMistake}
            onBackHome={() => setView('home')}
          />
        )}
      </main>
    </div>
  );
}
