import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Send,
  Shuffle,
  XCircle,
} from 'lucide-react';
import type { Difficulty, Question, Topic } from '../types/quiz';
import { PassageText } from './PassageText';
import { CardSwipeStage } from './CardSwipeStage';

interface MixExamViewProps {
  questions: Question[];
  topics: Topic[];
  timeLimitMinutes: number | null;
  label: string;
  onRecordAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean,
  ) => void;
  onRecordMixResult: (score: number, total: number, label: string) => void;
  onCreateAnother: () => void;
  onBackToTestBank: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MixExamView({
  questions,
  topics,
  timeLimitMinutes,
  label,
  onRecordAnswer,
  onRecordMixResult,
  onCreateAnother,
  onBackToTestBank,
}: MixExamViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(() =>
    timeLimitMinutes !== null ? timeLimitMinutes * 60 : null,
  );
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>(
    'all',
  );

  const submittedRef = useRef(false);
  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  const topicMap = useMemo(() => {
    const map = new Map<string, Topic>();
    for (const t of topics) {
      map.set(t.id, t);
    }
    return map;
  }, [topics]);

  const totalCount = questions.length;
  const answeredCount = useMemo(
    () =>
      questions.reduce(
        (acc, q) => acc + (selectedAnswers[q.id] !== undefined ? 1 : 0),
        0,
      ),
    [questions, selectedAnswers],
  );
  const unansweredCount = totalCount - answeredCount;

  const finalizeSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitted(true);
    setConfirmingSubmit(false);

    const latestAnswers = selectedAnswersRef.current;
    let correct = 0;

    for (const q of questions) {
      const picked = latestAnswers[q.id];
      if (picked !== undefined) {
        const isCorrect = picked === q.correctIndex;
        if (isCorrect) correct += 1;
        onRecordAnswer(q.id, picked, isCorrect);
      }
    }

    onRecordMixResult(correct, questions.length, label);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [questions, label, onRecordAnswer, onRecordMixResult]);

  // Countdown + elapsed timer
  useEffect(() => {
    if (isSubmitted || totalCount === 0) return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (timeLimitMinutes !== null) {
        setSecondsLeft((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isSubmitted, timeLimitMinutes, totalCount]);

  // Auto-submit when countdown hits 00:00
  useEffect(() => {
    if (timeLimitMinutes !== null && secondsLeft === 0 && !isSubmitted) {
      finalizeSubmit();
    }
  }, [timeLimitMinutes, secondsLeft, isSubmitted, finalizeSubmit]);

  const safeIndex = Math.min(currentIndex, Math.max(0, totalCount - 1));
  const activeQuestion = questions[safeIndex];

  // Keyboard shortcuts during exam
  useEffect(() => {
    if (isSubmitted || !activeQuestion) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setCurrentIndex((prev) => Math.min(totalCount - 1, prev + 1));
        return;
      }

      const key = event.key.toLowerCase();
      const keyMap: Record<string, number> = {
        '1': 0,
        a: 0,
        '2': 1,
        b: 1,
        '3': 2,
        c: 2,
        '4': 3,
        d: 3,
      };
      const optIdx = keyMap[key];
      if (optIdx !== undefined) {
        event.preventDefault();
        setSelectedAnswers((prev) => ({
          ...prev,
          [activeQuestion.id]: optIdx,
        }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitted, activeQuestion, totalCount]);

  const resultStats = useMemo(() => {
    let correct = 0;
    const byTopic = new Map<
      string,
      { topic: Topic | undefined; correct: number; total: number }
    >();

    for (const q of questions) {
      const picked = selectedAnswers[q.id];
      const isCorrect = picked !== undefined && picked === q.correctIndex;
      if (isCorrect) correct += 1;

      const entry = byTopic.get(q.topicId) ?? {
        topic: topicMap.get(q.topicId),
        correct: 0,
        total: 0,
      };
      entry.total += 1;
      if (isCorrect) entry.correct += 1;
      byTopic.set(q.topicId, entry);
    }

    const topicBreakdown = Array.from(byTopic.entries())
      .map(([topicId, data]) => ({
        topicId,
        order: data.topic?.order ?? 99,
        shortTitle: data.topic?.shortTitle ?? topicId,
        correct: data.correct,
        total: data.total,
      }))
      .sort((a, b) => a.order - b.order);

    return {
      correct,
      wrong: totalCount - correct,
      scale10: totalCount > 0 ? ((correct / totalCount) * 10).toFixed(2) : '0.00',
      topicBreakdown,
    };
  }, [questions, selectedAnswers, topicMap, totalCount]);

  const filteredReviewItems = useMemo(() => {
    return questions
      .map((question, index) => {
        const picked = selectedAnswers[question.id];
        const isCorrect = picked !== undefined && picked === question.correctIndex;
        return { question, index, picked, isCorrect };
      })
      .filter((item) => {
        if (reviewFilter === 'correct') return item.isCorrect;
        if (reviewFilter === 'wrong') return !item.isCorrect;
        return true;
      });
  }, [questions, selectedAnswers, reviewFilter]);

  if (totalCount === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#1C1917]">
            Đề trộn không có câu hỏi nào
          </p>
          <button
            type="button"
            onClick={onBackToTestBank}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 cursor-pointer"
          >
            Về Test Bank
          </button>
        </div>
      </div>
    );
  }

  const handleRequestSubmit = () => {
    if (unansweredCount > 0 && !confirmingSubmit) {
      setConfirmingSubmit(true);
      return;
    }
    finalizeSubmit();
  };

  const isTimeWarning =
    secondsLeft !== null && secondsLeft <= 120 && !isSubmitted;

  // Post-submit Result & Review View
  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        <section className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-8 animate-fade-slide">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Kết quả đề trộn
              </p>
              <h1 className="mt-1 text-lg font-bold text-[#1C1917] sm:text-xl">
                {label}
              </h1>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#57534E] tabular-nums">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>Thời gian làm bài: {formatTime(elapsedSeconds)}</span>
              </p>
            </div>

            <div className="flex items-baseline gap-3 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] px-5 py-3 tabular-nums">
              <div>
                <span className="text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {resultStats.correct}
                </span>
                <span className="text-base font-medium text-[#57534E]">
                  {' '}
                  / {totalCount}
                </span>
              </div>
              <span className="h-6 w-px bg-[#E7E5E4]" aria-hidden="true" />
              <span className="text-sm font-semibold text-indigo-700">
                {resultStats.scale10} điểm
              </span>
            </div>
          </div>

          {resultStats.topicBreakdown.length > 0 && (
            <div className="mt-5 border-t border-stone-100 pt-4">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Độ chính xác theo chuyên đề
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resultStats.topicBreakdown.map((item) => {
                  const ratio = item.total > 0 ? item.correct / item.total : 0;
                  const chipTone =
                    ratio === 1
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : ratio >= 0.5
                        ? 'border-amber-200 bg-amber-50 text-amber-800'
                        : 'border-rose-200 bg-rose-50 text-rose-700';
                  return (
                    <span
                      key={item.topicId}
                      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium tabular-nums ${chipTone}`}
                    >
                      {item.shortTitle}: {item.correct}/{item.total}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-5">
            <button
              type="button"
              onClick={onCreateAnother}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.85} />
              <span>Tạo đề trộn khác</span>
            </button>
            <button
              type="button"
              onClick={onBackToTestBank}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer"
            >
              <span>Về Test Bank</span>
            </button>
          </div>
        </section>

        {/* Review Filter Bar */}
        <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[#1C1917]">
            Chi tiết đáp án và giải thích
          </h2>

          <div className="inline-flex items-center rounded-full border border-[#E7E5E4] bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                reviewFilter === 'all'
                  ? 'bg-[#1C1917] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tất cả ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                reviewFilter === 'wrong'
                  ? 'bg-rose-600 text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Câu sai ({resultStats.wrong})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('correct')}
              className={`rounded-full px-3 py-1 font-medium transition-colors cursor-pointer ${
                reviewFilter === 'correct'
                  ? 'bg-emerald-600 text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Câu đúng ({resultStats.correct})
            </button>
          </div>
        </div>

        {filteredReviewItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-10 text-center text-sm text-[#57534E]">
            Không có câu hỏi nào trong mục lọc này.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviewItems.map(({ question, index, picked, isCorrect }) => {
              const topic = topicMap.get(question.topicId);
              const isUnanswered = picked === undefined;

              return (
                <article
                  key={question.id}
                  className="rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6"
                >
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                        Câu {index + 1}
                      </span>
                      {topic && (
                        <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-xs font-medium text-[#1C1917]">
                          {topic.shortTitle}
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
                      >
                        {question.difficulty}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-700'
                          : isUnanswered
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Đúng</span>
                        </>
                      ) : isUnanswered ? (
                        <>
                          <XCircle className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Chưa chọn</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Sai</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="mb-4">
                    <PassageText
                      passage={question.passage}
                      vocab={question.vocab}
                      options={question.options}
                      selectedIndex={
                        picked !== undefined ? picked : question.correctIndex
                      }
                      correctIndex={question.correctIndex}
                      isSubmitted={true}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {question.options.map((opt, optIdx) => {
                      const isOptCorrect = optIdx === question.correctIndex;
                      const isOptChosen = picked === optIdx;

                      let cls =
                        'border-[#E7E5E4]/80 bg-white text-[#57534E] opacity-75';
                      if (isOptCorrect) {
                        cls =
                          'border-emerald-300 bg-emerald-50/75 text-emerald-950 font-medium opacity-100';
                      } else if (isOptChosen) {
                        cls =
                          'border-rose-300 bg-rose-50/75 text-rose-950 font-medium opacity-100';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-sm ${cls}`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                              isOptCorrect
                                ? 'bg-emerald-600 text-white'
                                : isOptChosen
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-stone-100 text-[#57534E]'
                            }`}
                          >
                            {OPTION_LETTERS[optIdx]}
                          </span>
                          <span className="min-w-0 leading-snug">{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-4">
                    <p className="text-sm leading-relaxed text-[#1C1917]">
                      {question.explanation}
                    </p>
                    {question.distractorNotes && (
                      <div className="mt-2.5 rounded-lg border border-amber-200/70 bg-amber-50/60 px-3 py-2 text-xs leading-relaxed text-[#1C1917] sm:text-sm">
                        <span className="font-semibold text-amber-900">
                          Lưu ý bẫy:{' '}
                        </span>
                        <span>{question.distractorNotes}</span>
                      </div>
                    )}
                    {question.vocab.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E7E5E4]/80 pt-3">
                        {question.vocab.map((item, vIdx) => (
                          <span
                            key={`${item.match}-${vIdx}`}
                            className="inline-flex flex-wrap items-baseline gap-1 rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs"
                          >
                            <span className="font-semibold text-[#1C1917]">
                              {item.lemma}
                            </span>
                            <span className="text-teal-700">({item.pos})</span>
                            <span className="text-[#57534E]">
                              : {item.meaning}
                            </span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Active Exam Runner View
  const currentSelected = selectedAnswers[activeQuestion.id];
  const levelLabel =
    activeQuestion.level === 'warmup'
      ? 'Khởi động · 1 câu'
      : 'Ngữ cảnh · 3-4 câu';

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Compact Sticky Exam Bar */}
      <div className="sticky top-14 z-20 -mx-4 mb-5 border-b border-[#E7E5E4] bg-[#FAF9F6]/95 px-4 py-3 backdrop-blur-md sm:top-16 sm:mx-0 sm:rounded-2xl sm:border sm:bg-white/95 sm:px-5 sm:shadow-[0_2px_10px_-4px_rgba(28,25,23,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold text-[#1C1917] sm:text-[15px]">
              {label}
            </h1>
            <p className="text-xs text-[#57534E] tabular-nums">
              Đã chọn {answeredCount}/{totalCount} câu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {secondsLeft !== null && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${
                  isTimeWarning
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>{formatTime(secondsLeft)}</span>
              </span>
            )}

            {!confirmingSubmit ? (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:px-4 sm:py-2"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>Nộp bài</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 animate-fade-slide">
                <span className="text-xs font-medium text-amber-800">
                  Còn {unansweredCount} câu chưa chọn · Vẫn nộp?
                </span>
                <button
                  type="button"
                  onClick={finalizeSubmit}
                  className="rounded-lg bg-[#1C1917] px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
                >
                  Nộp ngay
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingSubmit(false)}
                  className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:bg-stone-50 cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stepper 1..N */}
      <nav
        aria-label="Danh sách câu hỏi đề trộn"
        className="mb-5 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {questions.map((q, idx) => {
            const isActive = idx === safeIndex;
            const isAnswered = selectedAnswers[q.id] !== undefined;

            let cls =
              'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-400 hover:text-[#1C1917]';
            if (isAnswered) {
              cls =
                'border-indigo-200 bg-indigo-50 text-indigo-800 hover:border-indigo-300';
            }
            if (isActive) {
              cls = 'border-[#1C1917] bg-[#1C1917] text-white shadow-xs';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Câu ${idx + 1}`}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Question Card */}
      <CardSwipeStage
        cardKey={activeQuestion.id}
        index={safeIndex}
        hasStack={totalCount > 1}
        onSwipePrev={
          safeIndex > 0
            ? () => setCurrentIndex((prev) => Math.max(0, prev - 1))
            : undefined
        }
        onSwipeNext={
          safeIndex < totalCount - 1
            ? () =>
                setCurrentIndex((prev) => Math.min(totalCount - 1, prev + 1))
            : undefined
        }
      >
        <article className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-[#1C1917]">
                {levelLabel}
              </span>
              <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2.5 py-0.5 text-xs text-[#57534E]">
                {activeQuestion.theme}
              </span>
              <span
                className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[activeQuestion.difficulty]}`}
              >
                {activeQuestion.difficulty}
              </span>
              {activeQuestion.sourceTag && (
                <span className="inline-flex items-center rounded-md border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-xs font-medium text-indigo-800">
                  {activeQuestion.sourceTag}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {totalCount > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.max(0, prev - 1))
                  }
                  disabled={safeIndex === 0}
                  aria-label="Câu trước"
                  title="Câu trước (←)"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
              <span className="min-w-[4.5rem] text-center text-xs font-medium text-[#57534E] tabular-nums">
                Câu {safeIndex + 1}/{totalCount}
              </span>
              {totalCount > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(totalCount - 1, prev + 1),
                    )
                  }
                  disabled={safeIndex === totalCount - 1}
                  aria-label="Câu tiếp theo"
                  title="Câu tiếp theo (→)"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
            <span>
              {activeQuestion.vocab.length > 0
                ? 'Bấm từ gạch chân để xem nghĩa'
                : ''}
            </span>
            <span className="hidden text-[11px] text-stone-400 sm:inline">
              Phím 1-4 / A-D chọn đáp án · ← / → chuyển câu
            </span>
          </div>

          <div className="mb-6">
            <PassageText
              passage={activeQuestion.passage}
              vocab={activeQuestion.vocab}
              options={activeQuestion.options}
              selectedIndex={null}
              correctIndex={activeQuestion.correctIndex}
              isSubmitted={false}
            />
          </div>

          <div className="space-y-2.5" role="radiogroup" aria-label="Chọn đáp án">
            {activeQuestion.options.map((option, idx) => {
              const isSelected = currentSelected === idx;

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() =>
                    setSelectedAnswers((prev) => ({
                      ...prev,
                      [activeQuestion.id]: idx,
                    }))
                  }
                  className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-indigo-400 bg-indigo-50/75 text-[#1C1917]'
                      : 'border-[#E7E5E4] bg-white text-[#1C1917] hover:border-stone-400 hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] group-hover:border-stone-300 group-hover:text-[#1C1917]'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="text-[15px] font-medium leading-snug">
                      {option}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </article>
      </CardSwipeStage>

      {/* Bottom Navigation */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={safeIndex === 0}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
          <span>Câu trước</span>
        </button>

        {safeIndex < totalCount - 1 ? (
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => Math.min(totalCount - 1, prev + 1))
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
          >
            <span>Câu tiếp theo</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleRequestSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
          >
            <Send className="h-4 w-4" strokeWidth={1.85} />
            <span>Nộp bài</span>
          </button>
        )}
      </div>
    </div>
  );
}
