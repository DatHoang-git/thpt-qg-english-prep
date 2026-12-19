import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import type { Topic, TopicAccent } from '../types/quiz';
import type { AnswerRecord } from '../hooks/useProgress';
import { TheoryCard } from './TheoryCard';
import { QuestionCard } from './QuestionCard';
import { CardSwipeStage } from './CardSwipeStage';

interface PracticeViewProps {
  topic: Topic;
  answers: Record<string, AnswerRecord>;
  mistakeIds: string[];
  onRecordAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean,
  ) => void;
  onClearMistake: (questionId: string) => void;
  onResetTopic: (questionIds: string[]) => void;
  onBackHome: () => void;
}

const ORDER_PILL_ACCENT: Record<TopicAccent, string> = {
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  teal: 'bg-teal-50 text-teal-700 border-teal-200/70',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/70',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/70',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  sky: 'bg-sky-50 text-sky-700 border-sky-200/70',
  violet: 'bg-violet-50 text-violet-700 border-violet-200/70',
};

export function PracticeView({
  topic,
  answers,
  mistakeIds,
  onRecordAnswer,
  onClearMistake,
  onResetTopic,
  onBackHome,
}: PracticeViewProps) {
  const questions = topic.questions;
  const totalCount = questions.length;

  const initialAnsweredCount = questions.reduce(
    (acc, q) => acc + (answers[q.id] ? 1 : 0),
    0,
  );

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
    return firstUnanswered === -1 ? 0 : firstUnanswered;
  });
  const [isTheoryOpen, setIsTheoryOpen] = useState<boolean>(
    () => initialAnsweredCount === 0,
  );
  const [retryingIds, setRetryingIds] = useState<Record<string, boolean>>({});
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const wrongIndices: number[] = [];

    questions.forEach((q, idx) => {
      const rec = answers[q.id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) {
          correct += 1;
        } else {
          wrongIndices.push(idx);
        }
      }
    });

    return { answered, correct, wrongIndices };
  }, [questions, answers]);

  const warmupEntries = useMemo(
    () =>
      questions
        .map((q, index) => ({ question: q, index }))
        .filter((entry) => entry.question.level === 'warmup'),
    [questions],
  );

  const contextEntries = useMemo(
    () =>
      questions
        .map((q, index) => ({ question: q, index }))
        .filter((entry) => entry.question.level === 'context'),
    [questions],
  );

  if (totalCount === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#1C1917]">{topic.title}</p>
          <p className="mt-2 text-sm text-[#57534E]">
            Chủ đề này hiện chưa có câu hỏi nào.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 cursor-pointer"
          >
            Về danh sách chuyên đề
          </button>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, totalCount - 1);
  const activeQuestion = questions[safeIndex];
  const savedRecord = answers[activeQuestion.id];
  const isRetrying = Boolean(retryingIds[activeQuestion.id]);
  const displayedSelectedIndex =
    !isRetrying && savedRecord ? savedRecord.selectedIndex : null;
  const isLastQuestion = safeIndex === totalCount - 1;
  const isInMistakes = mistakeIds.includes(activeQuestion.id);

  const handleSelectOption = (optionIndex: number) => {
    const isCorrect = optionIndex === activeQuestion.correctIndex;
    onRecordAnswer(activeQuestion.id, optionIndex, isCorrect);
    setRetryingIds((prev) => {
      if (!prev[activeQuestion.id]) return prev;
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
  };

  const handleRetryCurrent = () => {
    setRetryingIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
  };

  const handleGoPrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  const handleGoNext = () => {
    if (isLastQuestion) {
      setShowSummary(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handleReviewTopicMistakes = () => {
    if (stats.wrongIndices.length === 0) return;
    const nextRetrying: Record<string, boolean> = {};
    for (const idx of stats.wrongIndices) {
      nextRetrying[questions[idx].id] = true;
    }
    setRetryingIds(nextRetrying);
    setCurrentIndex(stats.wrongIndices[0]);
    setShowSummary(false);
  };

  const handleResetThisTopic = () => {
    onResetTopic(questions.map((q) => q.id));
    setRetryingIds({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const renderStepButton = (qId: string, index: number) => {
    const rec = answers[qId];
    const isActive = !showSummary && index === safeIndex;
    const isStepRetrying = Boolean(retryingIds[qId]);

    let stateClasses =
      'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-400 hover:text-[#1C1917]';

    if (rec && !isStepRetrying) {
      stateClasses = rec.isCorrect
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-300'
        : 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300';
    }

    if (isActive) {
      stateClasses =
        rec && !isStepRetrying
          ? rec.isCorrect
            ? 'border-emerald-500 bg-emerald-600 text-white shadow-xs'
            : 'border-rose-500 bg-rose-600 text-white shadow-xs'
          : 'border-[#1C1917] bg-[#1C1917] text-white shadow-xs';
    }

    return (
      <button
        key={qId}
        type="button"
        onClick={() => {
          setShowSummary(false);
          setCurrentIndex(index);
        }}
        aria-current={isActive ? 'step' : undefined}
        aria-label={`Câu ${index + 1}`}
        className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${stateClasses}`}
      >
        {index + 1}
      </button>
    );
  };

  const orderLabel = String(topic.order).padStart(2, '0');

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${ORDER_PILL_ACCENT[topic.accent]}`}
          >
            {orderLabel}
          </span>
          <h1 className="truncate text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl">
            {topic.title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E] tabular-nums">
            {stats.answered}/{totalCount}
          </span>
          <button
            type="button"
            onClick={() => setIsTheoryOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
              isTheoryOpen
                ? 'border-[#1C1917] bg-[#1C1917] text-white'
                : 'border-[#E7E5E4] bg-white text-[#1C1917] hover:border-stone-300 hover:bg-stone-50'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Lý thuyết</span>
          </button>
        </div>
      </div>

      <div className="mb-5">
        <TheoryCard
          theory={topic.theory}
          accent={topic.accent}
          isOpen={isTheoryOpen}
          onToggle={() => setIsTheoryOpen((prev) => !prev)}
        />
      </div>

      <nav
        aria-label="Danh sách câu hỏi trong chủ đề"
        className="mb-5 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3.5"
      >
        <div className="space-y-2.5">
          {warmupEntries.length > 0 && (
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-[#57534E] sm:w-[74px] sm:pt-2">
                Khởi động
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {warmupEntries.map(({ question, index }) =>
                  renderStepButton(question.id, index),
                )}
              </div>
            </div>
          )}

          {warmupEntries.length > 0 && contextEntries.length > 0 && (
            <div className="h-px w-full bg-stone-100" aria-hidden="true" />
          )}

          {contextEntries.length > 0 && (
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
              <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-[#57534E] sm:w-[74px] sm:pt-2">
                Ngữ cảnh
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {contextEntries.map(({ question, index }) =>
                  renderStepButton(question.id, index),
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {showSummary ? (
        <section className="rounded-2xl border border-[#E7E5E4] bg-white p-6 text-center sm:p-10 animate-fade-slide">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.85} />
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#57534E]">
            Kết quả chủ đề
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#1C1917] sm:text-2xl">
            {topic.title}
          </h2>

          <div className="mt-5 inline-flex items-baseline gap-1 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] px-6 py-3">
            <span className="text-3xl font-bold text-[#1C1917] tabular-nums">
              {stats.correct}
            </span>
            <span className="text-lg font-medium text-[#57534E] tabular-nums">
              / {totalCount}
            </span>
            <span className="ml-2 text-sm text-[#57534E]">câu đúng</span>
          </div>

          <p className="mt-3 text-sm text-[#57534E]">
            {stats.wrongIndices.length === 0 && stats.answered === totalCount
              ? 'Thanh đã hoàn thành chính xác toàn bộ câu hỏi trong chuyên đề này.'
              : stats.wrongIndices.length > 0
                ? `Còn ${stats.wrongIndices.length} câu chưa đúng trong chuyên đề này, Thanh ôn lại cho chắc nhé.`
                : `Thanh đã trả lời ${stats.answered}/${totalCount} câu.`}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {stats.wrongIndices.length > 0 && (
              <button
                type="button"
                onClick={handleReviewTopicMistakes}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-100 cursor-pointer"
              >
                <span>Ôn câu sai chủ đề này ({stats.wrongIndices.length})</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetThisTopic}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:bg-stone-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.85} />
              <span>Làm lại chủ đề</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
            >
              <span>Về danh sách chuyên đề</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <CardSwipeStage
            cardKey={activeQuestion.id}
            index={safeIndex}
            hasStack={totalCount > 1}
            onSwipePrev={safeIndex > 0 ? handleGoPrev : undefined}
            onSwipeNext={!isLastQuestion ? handleGoNext : undefined}
          >
            <QuestionCard
              question={activeQuestion}
              questionNumber={safeIndex + 1}
              totalQuestions={totalCount}
              selectedIndex={displayedSelectedIndex}
              onSelectOption={handleSelectOption}
              onRetry={handleRetryCurrent}
              onPrev={safeIndex > 0 ? handleGoPrev : undefined}
              onNext={!isLastQuestion ? handleGoNext : undefined}
              onFinish={isLastQuestion ? handleGoNext : undefined}
              extraFooterAction={
                displayedSelectedIndex === activeQuestion.correctIndex &&
                isInMistakes ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200/80 bg-white px-3.5 py-2 text-xs">
                    <span className="text-[#57534E]">
                      Câu này đang có trong danh sách câu sai.
                    </span>
                    <button
                      type="button"
                      onClick={() => onClearMistake(activeQuestion.id)}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      <span>Gỡ khỏi danh sách câu sai</span>
                    </button>
                  </div>
                ) : undefined
              }
            />
          </CardSwipeStage>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleGoPrev}
              disabled={safeIndex === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
              <span>Câu trước</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRetryCurrent}
                disabled={displayedSelectedIndex === null}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm font-medium text-[#57534E] transition-colors hover:border-stone-300 hover:text-[#1C1917] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.85} />
                <span>Làm lại câu</span>
              </button>

              <button
                type="button"
                onClick={handleGoNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
              >
                <span>
                  {isLastQuestion ? 'Xem kết quả chủ đề' : 'Câu tiếp theo'}
                </span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
