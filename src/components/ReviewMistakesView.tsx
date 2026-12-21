import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import type { Question, Topic } from '../types/quiz';
import { QuestionCard } from './QuestionCard';
import { CardSwipeStage } from './CardSwipeStage';

interface ReviewMistakesViewProps {
  mistakeIds: string[];
  topics: Topic[];
  extraQuestions?: Question[];
  onRecordAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean,
  ) => void;
  onClearMistake: (questionId: string) => void;
  onBackHome: () => void;
}

interface MistakeEntry {
  question: Question;
  topic?: Topic;
}

export function ReviewMistakesView({
  mistakeIds,
  topics,
  extraQuestions,
  onRecordAnswer,
  onClearMistake,
  onBackHome,
}: ReviewMistakesViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>(
    {},
  );

  const items = useMemo<MistakeEntry[]>(() => {
    const topicById = new Map<string, Topic>();
    const questionLookup = new Map<string, MistakeEntry>();

    for (const topic of topics) {
      topicById.set(topic.id, topic);
      for (const question of topic.questions) {
        questionLookup.set(question.id, { question, topic });
      }
    }

    if (extraQuestions) {
      for (const question of extraQuestions) {
        if (!questionLookup.has(question.id)) {
          questionLookup.set(question.id, {
            question,
            topic: topicById.get(question.topicId),
          });
        }
      }
    }

    const result: MistakeEntry[] = [];
    for (const id of mistakeIds) {
      const entry = questionLookup.get(id);
      if (entry) result.push(entry);
    }
    return result;
  }, [mistakeIds, topics, extraQuestions]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <section className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.85} />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#1C1917]">
            Không còn câu sai nào
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            Tuyệt vời, Thanh đã xử lý xong toàn bộ câu cần ôn lại. Quay về chọn
            chuyên đề để luyện tiếp nhé.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
          >
            <span>Về danh sách chủ đề</span>
          </button>
        </section>
      </div>
    );
  }

  const safeIndex = Math.min(currentIndex, items.length - 1);
  const current = items[safeIndex];
  const selectedIndex =
    sessionAnswers[current.question.id] !== undefined
      ? sessionAnswers[current.question.id]
      : null;
  const isAnsweredCorrectly =
    selectedIndex !== null && selectedIndex === current.question.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    const isCorrect = optionIndex === current.question.correctIndex;
    setSessionAnswers((prev) => ({
      ...prev,
      [current.question.id]: optionIndex,
    }));
    onRecordAnswer(current.question.id, optionIndex, isCorrect);
  };

  const handleRetry = () => {
    setSessionAnswers((prev) => {
      const next = { ...prev };
      delete next[current.question.id];
      return next;
    });
  };

  const handleMarkMastered = () => {
    const clearedId = current.question.id;
    setSessionAnswers((prev) => {
      const next = { ...prev };
      delete next[clearedId];
      return next;
    });
    if (safeIndex >= items.length - 1 && safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
    onClearMistake(clearedId);
  };

  const handleNext = () => {
    if (safeIndex < items.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
            Ôn tập câu sai
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">
            Còn {items.length} câu cần rà soát · Làm đúng để đánh dấu đã vững.
          </p>
        </div>
      </div>

      {items.length > 1 && (
        <nav
          aria-label="Danh sách câu sai"
          className="mb-5 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3"
        >
          {items.map((entry, idx) => {
            const isActive = idx === safeIndex;
            const picked = sessionAnswers[entry.question.id];
            const solvedInSession =
              picked !== undefined && picked === entry.question.correctIndex;
            const wrongInSession =
              picked !== undefined && picked !== entry.question.correctIndex;

            let btnClass =
              'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-400';
            if (solvedInSession) {
              btnClass =
                'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-300';
            } else if (wrongInSession) {
              btnClass =
                'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300';
            }

            if (isActive) {
              btnClass = solvedInSession
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : wrongInSession
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-[#1C1917] bg-[#1C1917] text-white';
            }

            return (
              <button
                key={entry.question.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${btnClass}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </nav>
      )}

      <CardSwipeStage
        cardKey={current.question.id}
        index={safeIndex}
        hasStack={items.length > 1}
        onSwipePrev={safeIndex > 0 ? handlePrev : undefined}
        onSwipeNext={safeIndex < items.length - 1 ? handleNext : undefined}
      >
        <QuestionCard
          question={current.question}
          questionNumber={safeIndex + 1}
          totalQuestions={items.length}
          selectedIndex={selectedIndex}
          onSelectOption={handleSelectOption}
          onRetry={handleRetry}
          onPrev={safeIndex > 0 ? handlePrev : undefined}
          onNext={safeIndex < items.length - 1 ? handleNext : undefined}
          topicLabel={
            current.topic
              ? current.question.bank === 'hard-exam'
                ? `${String(current.topic.order).padStart(2, '0')} · ${current.topic.shortTitle} · VDC`
                : `${String(current.topic.order).padStart(2, '0')} · ${current.topic.shortTitle}`
              : current.question.bank === 'hard-exam'
                ? 'Tuyển chọn VDC'
                : current.question.theme
          }
          extraFooterAction={
            isAnsweredCorrectly ? (
              <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-emerald-200 bg-white px-3.5 py-2.5">
                <span className="text-xs font-medium text-emerald-900">
                  Làm lại chính xác. Gỡ câu này khỏi danh sách ôn sai?
                </span>
                <button
                  type="button"
                  onClick={handleMarkMastered}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  <span>Đánh dấu đã vững (gỡ khỏi danh sách)</span>
                </button>
              </div>
            ) : undefined
          }
        />
      </CardSwipeStage>

      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handlePrev}
            disabled={safeIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
            <span>Câu trước</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={safeIndex === items.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <span>Câu tiếp theo</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
          </button>
        </div>
      )}
    </div>
  );
}
