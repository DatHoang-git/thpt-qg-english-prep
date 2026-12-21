import { useEffect, useMemo, useState } from 'react';
import {
  ALL_ARRANGEMENT_QUESTIONS,
  ALL_CLAUSE_CLOZE_TESTS,
  ALL_CLOZE_TESTS,
  ALL_FULL_MOCK_EXAMS,
  ALL_HARD_EXAM_QUESTIONS,
  ALL_QUESTIONS,
  ALL_READING_TESTS,
  ALL_TOPICS,
  getClauseClozeTestById,
  getClozeTestById,
  getReadingTestById,
  getTopicById,
} from './data';
import type { ArrangementSubType, FullMockExam, Question } from './types/quiz';
import { useProgress } from './hooks/useProgress';
import { Header } from './components/Header';
import { TopicGrid } from './components/TopicGrid';
import { PracticeView } from './components/PracticeView';
import { ReviewMistakesView } from './components/ReviewMistakesView';
import { TestBankView, type TestBankTab } from './components/TestBankView';
import { MixExamView } from './components/MixExamView';
import { ClozeTestView } from './components/ClozeTestView';
import { ArrangementView } from './components/ArrangementView';
import { ClauseClozeView } from './components/ClauseClozeView';
import { ReadingTestView } from './components/ReadingTestView';
import { FullExamView } from './components/FullExamView';

type AppView =
  | 'home'
  | { type: 'topic'; topicId: string }
  | 'testbank'
  | { type: 'full-exam'; exam: FullMockExam; sessionKey: number }
  | {
      type: 'mix';
      questions: Question[];
      timeLimitMinutes: number | null;
      label: string;
      configKey: number;
    }
  | { type: 'cloze'; testId: string }
  | {
      type: 'arrangement';
      initialSubType?: ArrangementSubType | 'all';
      initialOnlyWeak?: boolean;
      sessionKey: number;
    }
  | { type: 'clause-cloze'; testId: string }
  | { type: 'reading'; testId: string }
  | 'mistakes';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [testBankTab, setTestBankTab] = useState<TestBankTab>('full-exam');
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

  const totalBankQuestions = useMemo(() => {
    const clozeCount = ALL_CLOZE_TESTS.reduce(
      (sum, t) => sum + t.questions.length,
      0,
    );
    const clauseCount = ALL_CLAUSE_CLOZE_TESTS.reduce(
      (sum, t) => sum + t.questions.length,
      0,
    );
    const readingCount = ALL_READING_TESTS.reduce(
      (sum, t) => sum + t.questions.length,
      0,
    );
    const fullExamCount = ALL_FULL_MOCK_EXAMS.length * 40;
    return (
      ALL_QUESTIONS.length +
      ALL_ARRANGEMENT_QUESTIONS.length +
      clozeCount +
      clauseCount +
      readingCount +
      fullExamCount
    );
  }, []);

  const answeredCount = useMemo(() => {
    let count = 0;
    for (const id of validQuestionIds) {
      if (answers[id]) count += 1;
    }
    for (const q of ALL_ARRANGEMENT_QUESTIONS) {
      if (answers[q.id]) count += 1;
    }
    for (const t of ALL_CLOZE_TESTS) {
      if (clozeScores[t.id]) count += t.questions.length;
    }
    for (const t of ALL_CLAUSE_CLOZE_TESTS) {
      if (clozeScores[t.id]) count += t.questions.length;
    }
    for (const t of ALL_READING_TESTS) {
      if (clozeScores[t.id]) count += t.questions.length;
    }
    for (const exam of ALL_FULL_MOCK_EXAMS) {
      if (clozeScores[exam.id]) count += 40;
    }
    return count;
  }, [answers, clozeScores, validQuestionIds]);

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
            : view.type === 'full-exam'
              ? `full-exam:${view.exam.id}:${view.sessionKey}`
              : view.type === 'cloze'
                ? `cloze:${view.testId}`
                : view.type === 'arrangement'
                  ? `arrangement:${view.sessionKey}`
                  : view.type === 'clause-cloze'
                    ? `clause-cloze:${view.testId}`
                    : view.type === 'reading'
                      ? `reading:${view.testId}`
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

  const activeClauseClozeTest =
    typeof view === 'object' && view.type === 'clause-cloze'
      ? getClauseClozeTestById(view.testId)
      : undefined;

  const activeReadingTest =
    typeof view === 'object' && view.type === 'reading'
      ? getReadingTestById(view.testId)
      : undefined;

  const nextClozeTest = useMemo(() => {
    if (!activeClozeTest) return undefined;
    const idx = ALL_CLOZE_TESTS.findIndex((t) => t.id === activeClozeTest.id);
    if (idx === -1 || idx + 1 >= ALL_CLOZE_TESTS.length) return undefined;
    return ALL_CLOZE_TESTS[idx + 1];
  }, [activeClozeTest]);

  const nextClauseClozeTest = useMemo(() => {
    if (!activeClauseClozeTest) return undefined;
    const idx = ALL_CLAUSE_CLOZE_TESTS.findIndex(
      (t) => t.id === activeClauseClozeTest.id,
    );
    if (idx === -1 || idx + 1 >= ALL_CLAUSE_CLOZE_TESTS.length)
      return undefined;
    return ALL_CLAUSE_CLOZE_TESTS[idx + 1];
  }, [activeClauseClozeTest]);

  const nextReadingTest = useMemo(() => {
    if (!activeReadingTest) return undefined;
    const idx = ALL_READING_TESTS.findIndex(
      (t) => t.id === activeReadingTest.id,
    );
    if (idx === -1 || idx + 1 >= ALL_READING_TESTS.length) return undefined;
    return ALL_READING_TESTS[idx + 1];
  }, [activeReadingTest]);

  const isFallbackHome =
    view === 'home' ||
    (typeof view === 'object' && view.type === 'topic' && !activeTopic);

  const isFallbackTestBank =
    view === 'testbank' ||
    (typeof view === 'object' && view.type === 'cloze' && !activeClozeTest) ||
    (typeof view === 'object' &&
      view.type === 'clause-cloze' &&
      !activeClauseClozeTest) ||
    (typeof view === 'object' && view.type === 'reading' && !activeReadingTest);

  const isTestBankSubView =
    typeof view === 'object' &&
    (view.type === 'full-exam' ||
      view.type === 'mix' ||
      view.type === 'cloze' ||
      view.type === 'arrangement' ||
      view.type === 'clause-cloze' ||
      view.type === 'reading');

  const activeTab: 'topics' | 'testbank' | 'mistakes' =
    view === 'mistakes'
      ? 'mistakes'
      : isFallbackTestBank || isTestBankSubView
        ? 'testbank'
        : 'topics';

  const showBackButton = !isFallbackHome && !isFallbackTestBank;

  const handleBack = () => {
    if (isTestBankSubView) {
      setView('testbank');
    } else {
      setView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917]">
      <Header
        answeredCount={answeredCount}
        totalQuestions={totalBankQuestions}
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
            activeTab={testBankTab}
            onChangeTab={setTestBankTab}
            topics={ALL_TOPICS}
            allQuestions={ALL_QUESTIONS}
            fullMockExams={ALL_FULL_MOCK_EXAMS}
            clozeTests={ALL_CLOZE_TESTS}
            arrangementQuestions={ALL_ARRANGEMENT_QUESTIONS}
            clauseClozeTests={ALL_CLAUSE_CLOZE_TESTS}
            readingTests={ALL_READING_TESTS}
            answers={answers}
            mistakeIds={validMistakeIds}
            clozeScores={clozeScores}
            mixHistory={mixHistory}
            onStartFullExam={(exam) => {
              setTestBankTab('full-exam');
              setView({
                type: 'full-exam',
                exam,
                sessionKey: Date.now(),
              });
            }}
            onStartMixExam={({ questions, timeLimitMinutes, label }) => {
              setTestBankTab('mix');
              setView({
                type: 'mix',
                questions,
                timeLimitMinutes,
                label,
                configKey: Date.now(),
              });
            }}
            onOpenClozeTest={(testId) => {
              setTestBankTab('cloze');
              setView({ type: 'cloze', testId });
            }}
            onOpenArrangement={(config) => {
              setTestBankTab('arrangement');
              setView({
                type: 'arrangement',
                initialSubType: config?.subType ?? 'all',
                initialOnlyWeak: config?.onlyWeak ?? false,
                sessionKey: Date.now(),
              });
            }}
            onOpenClauseClozeTest={(testId) => {
              setTestBankTab('clause-cloze');
              setView({ type: 'clause-cloze', testId });
            }}
            onOpenReadingTest={(testId) => {
              setTestBankTab('reading');
              setView({ type: 'reading', testId });
            }}
          />
        )}

        {typeof view === 'object' && view.type === 'full-exam' && (
          <FullExamView
            key={`${view.exam.id}-${view.sessionKey}`}
            exam={view.exam}
            onRecordExamResult={(id, score, total, label) => {
              if (!id.startsWith('random-full-')) {
                recordClozeResult(id, score, total);
              }
              recordMixResult(score, total, label);
            }}
            onBackToTestBank={() => setView('testbank')}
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

        {typeof view === 'object' && view.type === 'arrangement' && (
          <ArrangementView
            key={view.sessionKey}
            questions={ALL_ARRANGEMENT_QUESTIONS}
            answers={answers}
            initialSubType={view.initialSubType}
            initialOnlyWeak={view.initialOnlyWeak}
            onRecordAnswer={recordAnswer}
            onBackToTestBank={() => setView('testbank')}
          />
        )}

        {typeof view === 'object' &&
          view.type === 'clause-cloze' &&
          activeClauseClozeTest && (
            <ClauseClozeView
              key={activeClauseClozeTest.id}
              test={activeClauseClozeTest}
              hasNextTest={Boolean(nextClauseClozeTest)}
              onRecordClozeResult={recordClozeResult}
              onNextTest={() => {
                if (nextClauseClozeTest) {
                  setView({
                    type: 'clause-cloze',
                    testId: nextClauseClozeTest.id,
                  });
                }
              }}
              onBackToTestBank={() => setView('testbank')}
            />
          )}

        {typeof view === 'object' &&
          view.type === 'reading' &&
          activeReadingTest && (
            <ReadingTestView
              key={activeReadingTest.id}
              test={activeReadingTest}
              hasNextTest={Boolean(nextReadingTest)}
              onRecordClozeResult={recordClozeResult}
              onNextTest={() => {
                if (nextReadingTest) {
                  setView({ type: 'reading', testId: nextReadingTest.id });
                }
              }}
              onBackToTestBank={() => setView('testbank')}
            />
          )}

        {view === 'mistakes' && (
          <ReviewMistakesView
            mistakeIds={validMistakeIds}
            topics={ALL_TOPICS}
            extraQuestions={ALL_HARD_EXAM_QUESTIONS}
            onRecordAnswer={recordAnswer}
            onClearMistake={clearMistake}
            onBackHome={() => setView('home')}
          />
        )}
      </main>
    </div>
  );
}
