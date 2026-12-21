import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  RotateCcw,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ClozeBlankQuestion,
  ClozeGenre,
  ClozeTest,
  Difficulty,
  VocabItem,
} from '../types/quiz';

interface ClozeTestViewProps {
  test: ClozeTest;
  hasNextTest: boolean;
  onRecordClozeResult: (testId: string, score: number, total: number) => void;
  onNextTest: () => void;
  onBackToTestBank: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const GENRE_STYLES: Record<ClozeGenre, string> = {
  Leaflet: 'border-emerald-200/80 bg-emerald-50 text-emerald-800',
  Advertisement: 'border-amber-200/80 bg-amber-50 text-amber-800',
  'Public Notice': 'border-sky-200/80 bg-sky-50 text-sky-800',
  'Short Report': 'border-violet-200/80 bg-violet-50 text-violet-800',
};

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

const PASSAGE_TOKEN_PATTERN = /(\[\[[^\]]+\]\]|___\(\d+\)___)/g;
const BLANK_MATCH_PATTERN = /^___\((\d+)\)___$/;

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ClozeTestView({
  test,
  hasNextTest,
  onRecordClozeResult,
  onNextTest,
  onBackToTestBank,
}: ClozeTestViewProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [activeBlank, setActiveBlank] = useState<number | null>(null);
  const [activeVocab, setActiveVocab] = useState<VocabItem | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [showTimer, setShowTimer] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(test.recommendedMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const submittedRef = useRef(false);
  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  const sortedQuestions = useMemo(
    () => [...test.questions].sort((a, b) => a.number - b.number),
    [test.questions],
  );

  const questionByNumber = useMemo(() => {
    const map = new Map<number, ClozeBlankQuestion>();
    for (const q of sortedQuestions) {
      map.set(q.number, q);
    }
    return map;
  }, [sortedQuestions]);

  const vocabMaps = useMemo(() => {
    const exact = new Map<string, VocabItem>();
    const lower = new Map<string, VocabItem>();
    for (const item of test.vocab) {
      exact.set(item.match, item);
      lower.set(item.match.toLowerCase(), item);
    }
    return { exact, lower };
  }, [test.vocab]);

  const paragraphs = useMemo(
    () =>
      test.passage
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean),
    [test.passage],
  );

  const totalCount = sortedQuestions.length;
  const answeredCount = useMemo(
    () =>
      sortedQuestions.reduce(
        (acc, q) => acc + (selectedAnswers[q.number] !== undefined ? 1 : 0),
        0,
      ),
    [sortedQuestions, selectedAnswers],
  );
  const unansweredCount = totalCount - answeredCount;

  const correctCount = useMemo(
    () =>
      sortedQuestions.reduce((acc, q) => {
        const picked = selectedAnswers[q.number];
        return acc + (picked !== undefined && picked === q.correctIndex ? 1 : 0);
      }, 0),
    [sortedQuestions, selectedAnswers],
  );

  const finalizeSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitted(true);
    setConfirmingSubmit(false);

    const latest = selectedAnswersRef.current;
    let score = 0;
    for (const q of sortedQuestions) {
      if (latest[q.number] === q.correctIndex) {
        score += 1;
      }
    }
    onRecordClozeResult(test.id, score, sortedQuestions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sortedQuestions, test.id, onRecordClozeResult]);

  // Timer tick (countdown pauses when student hides timer for relaxed practice)
  useEffect(() => {
    if (isSubmitted) return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (showTimer) {
        setSecondsLeft((prev) => Math.max(0, prev - 1));
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isSubmitted, showTimer]);

  // Auto-submit on 00:00 when timer is active
  useEffect(() => {
    if (showTimer && secondsLeft === 0 && !isSubmitted) {
      finalizeSubmit();
    }
  }, [showTimer, secondsLeft, isSubmitted, finalizeSubmit]);

  // Close vocab popover with Escape
  useEffect(() => {
    if (!activeVocab) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVocab(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVocab]);

  const handleJumpToBlank = (blankNumber: number) => {
    setActiveBlank(blankNumber);
    const el = document.getElementById(`cloze-q-${blankNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleVocab = (item: VocabItem) => {
    setActiveVocab((current) =>
      current && current.match === item.match ? null : item,
    );
  };

  const handleRequestSubmit = () => {
    if (unansweredCount > 0 && !confirmingSubmit) {
      setConfirmingSubmit(true);
      return;
    }
    finalizeSubmit();
  };

  const handleResetTest = () => {
    submittedRef.current = false;
    setSelectedAnswers({});
    setActiveBlank(null);
    setActiveVocab(null);
    setIsSubmitted(false);
    setConfirmingSubmit(false);
    setSecondsLeft(test.recommendedMinutes * 60);
    setElapsedSeconds(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderInlineBlank = (blankNumber: number, key: string) => {
    const q = questionByNumber.get(blankNumber);
    if (!q) return <span key={key}>({blankNumber}) ______</span>;

    const picked = selectedAnswers[blankNumber];
    const isHighlighted = activeBlank === blankNumber;

    if (!isSubmitted) {
      const hasChoice = picked !== undefined;
      return (
        <button
          key={key}
          type="button"
          onClick={() => handleJumpToBlank(blankNumber)}
          aria-label={`Đi tới câu ${blankNumber}`}
          className={`mx-1 inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline font-sans text-[14px] transition-colors cursor-pointer ${
            hasChoice
              ? 'border-indigo-300 bg-indigo-50 font-semibold text-indigo-900 hover:bg-indigo-100/80'
              : 'border-dashed border-stone-400 bg-stone-100/80 font-medium text-stone-600 hover:border-stone-500 hover:text-[#1C1917]'
          } ${isHighlighted ? 'ring-2 ring-indigo-300' : ''}`}
        >
          <span className="font-mono text-xs font-semibold tabular-nums">
            ({blankNumber})
          </span>
          <span>{hasChoice ? q.options[picked] : '______'}</span>
        </button>
      );
    }

    const correctText = q.options[q.correctIndex];
    const isCorrect = picked === q.correctIndex;

    if (isCorrect) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => handleJumpToBlank(blankNumber)}
          className="mx-1 inline-flex items-baseline gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 align-baseline font-sans text-[14px] font-semibold text-emerald-800 cursor-pointer"
        >
          <span className="font-mono text-xs tabular-nums">({blankNumber})</span>
          <span>{correctText}</span>
        </button>
      );
    }

    return (
      <button
        key={key}
        type="button"
        onClick={() => handleJumpToBlank(blankNumber)}
        className="mx-1 inline-flex flex-wrap items-baseline gap-1 align-baseline font-sans text-[14px] cursor-pointer"
      >
        <span className="inline-flex items-baseline gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-medium text-rose-700 line-through decoration-rose-400">
          <span className="font-mono text-xs no-underline tabular-nums">
            ({blankNumber})
          </span>
          <span>{picked !== undefined ? q.options[picked] : 'chưa chọn'}</span>
        </span>
        <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
          {correctText}
        </span>
      </button>
    );
  };

  const orderLabel = `Đề ${String(test.order).padStart(2, '0')}`;
  const isTimeWarning = showTimer && secondsLeft <= 120 && !isSubmitted;
  const scale10 =
    totalCount > 0 ? ((correctCount / totalCount) * 10).toFixed(2) : '0.00';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex shrink-0 items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
            {orderLabel}
          </span>
          <span
            className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-medium ${GENRE_STYLES[test.genre]}`}
          >
            {test.genre}
          </span>
          <span className="inline-flex shrink-0 items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-xs text-[#57534E]">
            {test.theme}
          </span>
          {test.tier === 'advanced' && (
            <span className="inline-flex shrink-0 items-center rounded-md border border-rose-200/80 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
              Nâng cao
            </span>
          )}
          {test.sourceTag && (
            <span className="hidden shrink-0 items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700 sm:inline-flex">
              {test.sourceTag}
            </span>
          )}
          <h1 className="truncate text-sm font-semibold text-[#1C1917] sm:text-base">
            {test.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isSubmitted && (
            <div className="inline-flex items-center gap-1">
              {showTimer && (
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
              <button
                type="button"
                onClick={() => setShowTimer((prev) => !prev)}
                title={showTimer ? 'Ẩn đồng hồ đếm ngược' : 'Hiện đồng hồ'}
                aria-label={showTimer ? 'Ẩn đồng hồ' : 'Hiện đồng hồ'}
                className="inline-flex items-center gap-1 rounded-full border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-medium text-[#57534E] transition-colors hover:border-stone-300 hover:text-[#1C1917] cursor-pointer"
              >
                {showTimer ? (
                  <EyeOff className="h-3.5 w-3.5" strokeWidth={1.85} />
                ) : (
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.85} />
                )}
                <span className="hidden sm:inline">
                  {showTimer ? 'Ẩn giờ' : 'Hiện giờ'}
                </span>
              </button>
            </div>
          )}

          <span className="rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#57534E] tabular-nums">
            {answeredCount}/{totalCount} câu
          </span>

          {!isSubmitted &&
            (!confirmingSubmit ? (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:py-2"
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
            ))}
        </div>
      </div>

      {/* Post-Submit Score Banner */}
      {isSubmitted && (
        <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] animate-fade-slide">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-baseline gap-2.5 rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 py-2.5 tabular-nums">
              <span className="text-2xl font-bold text-[#1C1917]">
                {correctCount} / {totalCount}
              </span>
              <span className="text-xs font-medium text-[#57534E]">câu đúng</span>
              <span className="h-4 w-px bg-[#E7E5E4]" aria-hidden="true" />
              <span className="text-sm font-semibold text-indigo-700">
                {scale10} điểm
              </span>
            </div>
            <p className="text-xs text-[#57534E] tabular-nums">
              Thời gian làm bài: {formatTime(elapsedSeconds)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleResetTest}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer sm:text-sm"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span>Làm lại đề này</span>
            </button>

            {hasNextTest && (
              <button
                type="button"
                onClick={onNextTest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:text-sm"
              >
                <span>Đề tiếp theo</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
              </button>
            )}

            <button
              type="button"
              onClick={onBackToTestBank}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-medium text-[#57534E] transition-colors hover:border-stone-300 hover:text-[#1C1917] cursor-pointer sm:text-sm"
            >
              <span>Về Test Bank</span>
            </button>
          </div>
        </section>
      )}

      {/* 2-Column Reading + Answering Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Passage Leaflet Card */}
        <div className="lg:col-span-7 lg:sticky lg:top-20 lg:self-start">
          <article className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7">
            <div className="border-b border-stone-100 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
                {test.genre} · {test.theme}
              </p>
              <h2 className="mt-1.5 font-serif text-xl font-bold tracking-tight text-[#1C1917] sm:text-[22px]">
                {test.headline}
              </h2>
              <p className="mt-2 text-xs text-[#57534E]">
                Bấm vào số chỗ trống để nhảy tới câu hỏi · Bấm từ gạch chân để
                xem nghĩa
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {paragraphs.map((paragraph, pIdx) => {
                const parts = paragraph.split(PASSAGE_TOKEN_PATTERN);
                return (
                  <p
                    key={pIdx}
                    className="font-serif text-[17px] leading-[1.85] text-[#1C1917] sm:text-[18px]"
                  >
                    {parts.map((part, idx) => {
                      if (!part) return null;

                      const blankMatch = part.match(BLANK_MATCH_PATTERN);
                      if (blankMatch) {
                        const blankNum = Number(blankMatch[1]);
                        return renderInlineBlank(
                          blankNum,
                          `p-${pIdx}-b-${idx}`,
                        );
                      }

                      if (part.startsWith('[[') && part.endsWith(']]')) {
                        const surface = part.slice(2, -2);
                        const vocabItem =
                          vocabMaps.exact.get(surface) ??
                          vocabMaps.lower.get(surface.toLowerCase()) ??
                          null;

                        if (!vocabItem) {
                          return <span key={idx}>{surface}</span>;
                        }

                        const isSelected =
                          activeVocab?.match === vocabItem.match;

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleToggleVocab(vocabItem)}
                            aria-pressed={isSelected}
                            className={`inline cursor-pointer rounded px-0.5 -mx-0.5 font-serif text-inherit underline decoration-[1.5px] underline-offset-4 transition-colors ${
                              isSelected
                                ? 'bg-teal-100/90 text-teal-950 decoration-solid decoration-teal-600'
                                : 'decoration-dotted decoration-teal-600/75 hover:bg-teal-50 hover:text-teal-950'
                            }`}
                          >
                            {surface}
                          </button>
                        );
                      }

                      return <span key={idx}>{part}</span>;
                    })}
                  </p>
                );
              })}
            </div>

            {activeVocab && (
              <div
                role="region"
                aria-label={`Nghĩa từ ${activeVocab.lemma}`}
                className="mt-5 rounded-xl border border-teal-200/80 bg-[#FAF9F6] px-4 py-3 shadow-[0_2px_10px_-4px_rgba(15,118,110,0.12)] animate-fade-slide"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-[15px] font-semibold text-[#1C1917]">
                        {activeVocab.lemma}
                      </span>
                      <span className="rounded bg-teal-50 px-1.5 py-0.5 text-xs font-medium text-teal-800">
                        {activeVocab.pos}
                      </span>
                      <span className="font-mono text-xs text-[#57534E]">
                        {activeVocab.ipa}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[#1C1917]">
                      {activeVocab.meaning}
                    </p>
                    {activeVocab.note && (
                      <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                        {activeVocab.note}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVocab(null)}
                    aria-label="Đóng thẻ từ vựng"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-200/70 hover:text-[#1C1917] cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={1.85} />
                  </button>
                </div>
              </div>
            )}
          </article>
        </div>

        {/* Right Column: 6 Question Cards */}
        <div className="space-y-4 lg:col-span-5">
          {sortedQuestions.map((q) => {
            const picked = selectedAnswers[q.number];
            const isHighlighted = activeBlank === q.number;
            const isCorrect = isSubmitted && picked === q.correctIndex;
            const allShort = q.options.every((opt) => opt.length <= 22);

            return (
              <section
                key={q.number}
                id={`cloze-q-${q.number}`}
                onClick={() => setActiveBlank(q.number)}
                className={`scroll-mt-24 rounded-2xl border bg-white p-4 transition-all sm:p-5 ${
                  isHighlighted
                    ? 'border-indigo-300 ring-2 ring-indigo-200/80'
                    : 'border-[#E7E5E4]'
                }`}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                      Câu {q.number}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${DIFFICULTY_STYLES[q.difficulty]}`}
                    >
                      {q.difficulty}
                    </span>
                    {isSubmitted && (
                      <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#1C1917]">
                        {q.grammarFocus}
                      </span>
                    )}
                  </div>

                  {isSubmitted && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
                          <span>Đúng</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" strokeWidth={2} />
                          <span>
                            {picked === undefined
                              ? `Đáp án ${OPTION_LETTERS[q.correctIndex]}`
                              : `Sai · Đáp án ${OPTION_LETTERS[q.correctIndex]}`}
                          </span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div
                  className={
                    allShort
                      ? 'grid grid-cols-1 gap-2 sm:grid-cols-2'
                      : 'space-y-2'
                  }
                  role="radiogroup"
                  aria-label={`Các phương án cho câu ${q.number}`}
                >
                  {q.options.map((option, optIdx) => {
                    const isThisSelected = picked === optIdx;
                    const isThisCorrect = optIdx === q.correctIndex;

                    let cardClass =
                      'border-[#E7E5E4] bg-white text-[#1C1917] hover:border-stone-400 hover:bg-[#FAF9F6] cursor-pointer';
                    let badgeClass =
                      'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E]';

                    if (!isSubmitted && isThisSelected) {
                      cardClass =
                        'border-indigo-400 bg-indigo-50/75 text-[#1C1917] cursor-pointer';
                      badgeClass = 'border-indigo-600 bg-indigo-600 text-white';
                    }

                    if (isSubmitted) {
                      if (isThisCorrect) {
                        cardClass =
                          'border-emerald-300 bg-emerald-50/75 text-emerald-950 cursor-default';
                        badgeClass =
                          'border-emerald-600 bg-emerald-600 text-white';
                      } else if (isThisSelected) {
                        cardClass =
                          'border-rose-300 bg-rose-50/75 text-rose-950 cursor-default';
                        badgeClass = 'border-rose-600 bg-rose-600 text-white';
                      } else {
                        cardClass =
                          'border-[#E7E5E4]/80 bg-white text-stone-400 opacity-65 cursor-default';
                        badgeClass =
                          'border-[#E7E5E4] bg-stone-50 text-stone-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [q.number]: optIdx,
                          }))
                        }
                        className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors ${cardClass}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${badgeClass}`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="min-w-0 text-sm font-medium leading-snug">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div
                    className={`mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-[13px] animate-fade-slide ${
                      isCorrect
                        ? 'border-emerald-200/80 bg-emerald-50/35'
                        : 'border-rose-200/80 bg-rose-50/30'
                    }`}
                  >
                    <p className="text-[#1C1917]">{q.explanation}</p>
                    {q.distractorNotes && (
                      <div className="mt-2 rounded-lg border border-amber-200/70 bg-amber-50/60 px-2.5 py-2 text-[#1C1917]">
                        <span className="font-semibold text-amber-900">
                          Lưu ý bẫy:{' '}
                        </span>
                        <span>{q.distractorNotes}</span>
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Post-Submit Key Vocabulary Summary */}
      {isSubmitted && test.vocab.length > 0 && (
        <section className="mt-6 rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6 animate-fade-slide">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#57534E]">
            Từ vựng trọng tâm trong bài
          </h3>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {test.vocab.map((item, idx) => (
              <li
                key={`${item.match}-${idx}`}
                className="rounded-xl border border-[#E7E5E4]/80 bg-[#FAF9F6] px-3.5 py-2.5 text-xs leading-relaxed"
              >
                <div className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="font-semibold text-[#1C1917]">
                    {item.lemma}
                  </span>
                  <span className="text-teal-700">({item.pos})</span>
                  <span className="font-mono text-[11px] text-[#57534E]">
                    {item.ipa}
                  </span>
                </div>
                <p className="mt-1 text-[#1C1917]">{item.meaning}</p>
                {item.note && (
                  <p className="mt-0.5 text-[11px] text-[#57534E]">
                    {item.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
