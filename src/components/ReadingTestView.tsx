import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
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
  Difficulty,
  ReadingQuestionType,
  ReadingTest,
  VocabItem,
} from '../types/quiz';

interface ReadingTestViewProps {
  test: ReadingTest;
  hasNextTest: boolean;
  onRecordClozeResult: (testId: string, score: number, total: number) => void;
  onNextTest: () => void;
  onBackToTestBank: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

const QUESTION_TYPE_LABELS: Record<ReadingQuestionType, string> = {
  'not-mentioned': 'Không đề cập',
  'vocab-opposite': 'Từ trái nghĩa',
  'vocab-closest': 'Từ đồng nghĩa',
  reference: 'Quy chiếu',
  paraphrase: 'Paraphrase',
  'true-not-true': 'Đúng / Sai',
  'sentence-insertion': 'Chèn câu [I]-[IV]',
  'paragraph-summary': 'Tóm tắt đoạn',
  inference: 'Suy luận',
  'passage-summary': 'Tóm tắt bài',
  detail: 'Thông tin chi tiết',
};

const UNDERLINE_BLOCK_PATTERN = /(\{\{[\s\S]+?\}\})/g;
const INLINE_TOKEN_PATTERN = /(\[\[[^\]]+\]\]|\[(?:IV|III|II|I)\])/g;
const INSERTION_MARKER_PATTERN = /^\[(IV|III|II|I)\]$/;
const EXPLICIT_PARAGRAPH_PATTERN = /\bparagraph\s+(\d+)\b/i;

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function extractMentionedParagraph(prompt: string): number | null {
  const match = prompt.match(EXPLICIT_PARAGRAPH_PATTERN);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num >= 1 ? num : null;
}

export function ReadingTestView({
  test,
  hasNextTest,
  onRecordClozeResult,
  onNextTest,
  onBackToTestBank,
}: ReadingTestViewProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [highlightedParagraph, setHighlightedParagraph] = useState<
    number | null
  >(null);
  const [lockedParagraph, setLockedParagraph] = useState<number | null>(null);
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

  useEffect(() => {
    if (showTimer && secondsLeft === 0 && !isSubmitted) {
      finalizeSubmit();
    }
  }, [showTimer, secondsLeft, isSubmitted, finalizeSubmit]);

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

  const scrollToParagraph = useCallback((paragraphNumber: number) => {
    setLockedParagraph(paragraphNumber);
    setHighlightedParagraph(paragraphNumber);
    const el = document.getElementById(`reading-para-${paragraphNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleQuestionHoverOrFocus = (
    evidenceParagraph: number,
    prompt: string,
  ) => {
    if (isSubmitted) {
      setHighlightedParagraph(evidenceParagraph);
      return;
    }
    const mentioned = extractMentionedParagraph(prompt);
    if (mentioned !== null && mentioned <= paragraphs.length) {
      setHighlightedParagraph(mentioned);
    }
  };

  const handleQuestionLeave = () => {
    setHighlightedParagraph(lockedParagraph);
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
    setHighlightedParagraph(null);
    setLockedParagraph(null);
    setActiveVocab(null);
    setIsSubmitted(false);
    setConfirmingSubmit(false);
    setSecondsLeft(test.recommendedMinutes * 60);
    setElapsedSeconds(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderInlineTokens = (segment: string, keyPrefix: string) => {
    const parts = segment.split(INLINE_TOKEN_PATTERN);
    return parts.map((part, idx) => {
      if (!part) return null;

      const markerMatch = part.match(INSERTION_MARKER_PATTERN);
      if (markerMatch) {
        return (
          <span
            key={`${keyPrefix}-m-${idx}`}
            className="mx-1 inline-flex items-center rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 align-baseline font-sans text-xs font-bold text-indigo-700"
          >
            [{markerMatch[1]}]
          </span>
        );
      }

      if (part.startsWith('[[') && part.endsWith(']]')) {
        const surface = part.slice(2, -2);
        const vocabItem =
          vocabMaps.exact.get(surface) ??
          vocabMaps.lower.get(surface.toLowerCase()) ??
          null;

        if (!vocabItem) {
          return <span key={`${keyPrefix}-t-${idx}`}>{surface}</span>;
        }

        const isSelected = activeVocab?.match === vocabItem.match;
        return (
          <button
            key={`${keyPrefix}-v-${idx}`}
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

      return <span key={`${keyPrefix}-p-${idx}`}>{part}</span>;
    });
  };

  const renderParagraphContent = (paragraph: string, pIdx: number) => {
    const blocks = paragraph.split(UNDERLINE_BLOCK_PATTERN);
    return blocks.map((block, bIdx) => {
      if (!block) return null;
      if (block.startsWith('{{') && block.endsWith('}}')) {
        const inner = block.slice(2, -2);
        return (
          <span
            key={`p-${pIdx}-u-${bIdx}`}
            className="rounded bg-amber-50/50 px-0.5 underline decoration-amber-600/80 decoration-2 underline-offset-4"
          >
            {renderInlineTokens(inner, `p-${pIdx}-u-${bIdx}`)}
          </span>
        );
      }
      return (
        <span key={`p-${pIdx}-b-${bIdx}`}>
          {renderInlineTokens(block, `p-${pIdx}-b-${bIdx}`)}
        </span>
      );
    });
  };

  const orderLabel = `Bài ${String(test.order).padStart(2, '0')}`;
  const isAdvanced10Q = test.format === '10-q';
  const isTimeWarning = showTimer && secondsLeft <= 120 && !isSubmitted;
  const scale10 =
    totalCount > 0 ? ((correctCount / totalCount) * 10).toFixed(2) : '0.00';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Sticky Exam Bar */}
      <div className="sticky top-14 z-20 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white/95 px-4 py-3 shadow-[0_2px_10px_-6px_rgba(28,25,23,0.08)] backdrop-blur-sm sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex shrink-0 items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
            {orderLabel}
          </span>
          <span
            className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
              isAdvanced10Q
                ? 'border-rose-200/80 bg-rose-50 text-rose-700'
                : 'border-sky-200/80 bg-sky-50 text-sky-800'
            }`}
          >
            {isAdvanced10Q ? '10 câu · VDC' : '8 câu'}
          </span>
          <span className="inline-flex shrink-0 items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-xs text-[#57534E]">
            {test.theme}
          </span>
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
            Đã chọn {answeredCount}/{totalCount}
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
              <span>Làm lại bài này</span>
            </button>

            {hasNextTest && (
              <button
                type="button"
                onClick={onNextTest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:text-sm"
              >
                <span>Bài tiếp theo</span>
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

      {/* 2-Column Reading Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Passage */}
        <div className="lg:col-span-6 lg:sticky lg:top-32 lg:self-start">
          <article className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7 lg:max-h-[calc(100vh-9.5rem)] lg:overflow-y-auto">
            <div className="border-b border-stone-100 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
                  Phần 4 · Đọc hiểu · {test.theme}
                </p>
                {lockedParagraph !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setLockedParagraph(null);
                      setHighlightedParagraph(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 hover:bg-amber-100 cursor-pointer"
                  >
                    <span>Bỏ đánh dấu Đoạn {lockedParagraph}</span>
                    <X className="h-3 w-3" strokeWidth={2} />
                  </button>
                )}
              </div>
              <h2 className="mt-1.5 font-serif text-xl font-bold tracking-tight text-[#1C1917] sm:text-[22px]">
                {test.headline}
              </h2>
              <p className="mt-2 text-xs text-[#57534E]">
                Bấm từ gạch chân nét đứt để tra nghĩa · Đoạn được đánh số [1]-[
                {paragraphs.length}]
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {paragraphs.map((paragraph, pIdx) => {
                const paraNum = pIdx + 1;
                const isHighlighted = highlightedParagraph === paraNum;

                return (
                  <div
                    key={paraNum}
                    id={`reading-para-${paraNum}`}
                    className={`scroll-mt-8 rounded-xl transition-all duration-200 ${
                      isHighlighted
                        ? 'border border-amber-300/80 bg-amber-50/55 px-3.5 py-2.5 -mx-3.5'
                        : 'px-0.5 py-0.5'
                    }`}
                  >
                    <p className="font-serif text-[16.5px] leading-[1.85] text-[#1C1917] sm:text-[17.5px]">
                      <span
                        className={`mr-2 inline-flex items-center rounded px-1.5 py-0.5 align-baseline font-mono text-[11px] font-semibold tabular-nums ${
                          isHighlighted
                            ? 'bg-amber-200/80 text-amber-950'
                            : 'bg-stone-100 text-[#57534E]'
                        }`}
                      >
                        [{paraNum}]
                      </span>
                      {renderParagraphContent(paragraph, pIdx)}
                    </p>
                  </div>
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

        {/* Right Column: Question Cards */}
        <div className="space-y-4 lg:col-span-6">
          {sortedQuestions.map((q) => {
            const picked = selectedAnswers[q.number];
            const isCorrect = isSubmitted && picked === q.correctIndex;
            const allVeryShort = q.options.every((opt) => opt.length <= 16);

            return (
              <section
                key={q.number}
                id={`reading-q-${q.number}`}
                onMouseEnter={() =>
                  handleQuestionHoverOrFocus(q.evidenceParagraph, q.prompt)
                }
                onMouseLeave={handleQuestionLeave}
                onFocus={() =>
                  handleQuestionHoverOrFocus(q.evidenceParagraph, q.prompt)
                }
                onBlur={handleQuestionLeave}
                className="scroll-mt-32 rounded-2xl border border-[#E7E5E4] bg-white p-4 transition-colors hover:border-stone-300 sm:p-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                      Câu {q.number}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#1C1917]">
                      {QUESTION_TYPE_LABELS[q.questionType]}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${DIFFICULTY_STYLES[q.difficulty]}`}
                    >
                      {q.difficulty}
                    </span>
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

                {/* Prompt */}
                <p className="mb-3 text-[15px] font-medium leading-relaxed text-[#1C1917]">
                  {q.prompt}
                </p>

                {/* Sentence Insertion Box */}
                {q.insertSentence && (
                  <div className="mb-3.5 rounded-xl border border-indigo-200/80 bg-indigo-50/55 px-3.5 py-2.5">
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
                      Câu cần chèn
                    </p>
                    <p className="font-serif text-[15px] italic leading-relaxed text-[#1C1917]">
                      "{q.insertSentence}"
                    </p>
                  </div>
                )}

                {/* 4 Options */}
                <div
                  className={
                    allVeryShort
                      ? 'grid grid-cols-2 gap-2'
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
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${cardClass}`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${badgeClass}`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="min-w-0 flex-1 text-sm font-medium leading-relaxed">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Post-Submit Explanation & Evidence Link */}
                {isSubmitted && (
                  <div
                    className={`mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-[13px] animate-fade-slide ${
                      isCorrect
                        ? 'border-emerald-200/80 bg-emerald-50/35'
                        : 'border-rose-200/80 bg-rose-50/30'
                    }`}
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => scrollToParagraph(q.evidenceParagraph)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200/90 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 cursor-pointer"
                      >
                        <BookOpenCheck className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Xem dẫn chứng: Đoạn {q.evidenceParagraph}</span>
                      </button>
                    </div>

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
