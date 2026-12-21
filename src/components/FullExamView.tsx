import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  LayoutGrid,
  Lock,
  RotateCcw,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ArrangementQuestion,
  ArrangementSubType,
  ClauseClozeBlankQuestion,
  ClauseClozeTest,
  ClozeBlankQuestion,
  ClozeGenre,
  ClozeTest,
  Difficulty,
  FullMockExam,
  ReadingQuestion,
  ReadingQuestionType,
  ReadingTest,
  VocabItem,
} from '../types/quiz';

interface FullExamViewProps {
  exam: FullMockExam;
  onRecordExamResult: (
    examId: string,
    score: number,
    total: number,
    label: string,
  ) => void;
  onBackToTestBank: () => void;
}

type ExamPartId =
  | 'ad'
  | 'leaflet'
  | 'arrangement'
  | 'clause'
  | 'reading8'
  | 'reading10';

type ReviewFilter = 'all' | 'wrong' | 'correct';

interface ExamPartMeta {
  id: ExamPartId;
  rangeLabel: string;
  title: string;
  fullLabel: string;
  start: number;
  end: number;
  total: number;
}

const EXAM_PARTS: ExamPartMeta[] = [
  {
    id: 'ad',
    rangeLabel: 'Câu 1-6',
    title: 'Quảng cáo',
    fullLabel: 'Câu 1-6 · Quảng cáo',
    start: 1,
    end: 6,
    total: 6,
  },
  {
    id: 'leaflet',
    rangeLabel: 'Câu 7-12',
    title: 'Tờ rơi',
    fullLabel: 'Câu 7-12 · Tờ rơi',
    start: 7,
    end: 12,
    total: 6,
  },
  {
    id: 'arrangement',
    rangeLabel: 'Câu 13-17',
    title: 'Sắp xếp',
    fullLabel: 'Câu 13-17 · Sắp xếp',
    start: 13,
    end: 17,
    total: 5,
  },
  {
    id: 'clause',
    rangeLabel: 'Câu 18-22',
    title: 'Điền mệnh đề',
    fullLabel: 'Câu 18-22 · Điền mệnh đề',
    start: 18,
    end: 22,
    total: 5,
  },
  {
    id: 'reading8',
    rangeLabel: 'Câu 23-30',
    title: 'Đọc hiểu (8c)',
    fullLabel: 'Câu 23-30 · Đọc hiểu (8c)',
    start: 23,
    end: 30,
    total: 8,
  },
  {
    id: 'reading10',
    rangeLabel: 'Câu 31-40',
    title: 'Đọc hiểu (10c)',
    fullLabel: 'Câu 31-40 · Đọc hiểu (10c)',
    start: 31,
    end: 40,
    total: 10,
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

const GENRE_STYLES: Record<ClozeGenre, string> = {
  Leaflet: 'border-emerald-200/80 bg-emerald-50 text-emerald-800',
  Advertisement: 'border-amber-200/80 bg-amber-50 text-amber-800',
  'Public Notice': 'border-sky-200/80 bg-sky-50 text-sky-800',
  'Short Report': 'border-violet-200/80 bg-violet-50 text-violet-800',
};

const SUBTYPE_LABELS: Record<ArrangementSubType, string> = {
  'dialogue-short': 'Hội thoại ngắn',
  'dialogue-long': 'Hội thoại dài',
  letter: 'Thư / Email',
  paragraph: 'Đoạn văn',
};

const SUBTYPE_STYLES: Record<ArrangementSubType, string> = {
  'dialogue-short': 'border-sky-200/80 bg-sky-50 text-sky-800',
  'dialogue-long': 'border-indigo-200/80 bg-indigo-50 text-indigo-800',
  letter: 'border-amber-200/80 bg-amber-50 text-amber-800',
  paragraph: 'border-emerald-200/80 bg-emerald-50 text-emerald-800',
};

const READING_TYPE_LABELS: Record<ReadingQuestionType, string> = {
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

const CLOZE_TOKEN_PATTERN = /(\[\[[^\]]+\]\]|___\(\d+\)___)/g;
const BLANK_MATCH_PATTERN = /^___\((\d+)\)___$/;
const VOCAB_TOKEN_PATTERN = /(\[\[[^\]]+\]\])/g;
const UNDERLINE_BLOCK_PATTERN = /(\{\{[\s\S]+?\}\})/g;
const READING_INLINE_PATTERN = /(\[\[[^\]]+\]\]|\[(?:IV|III|II|I)\])/g;
const INSERTION_MARKER_PATTERN = /^\[(IV|III|II|I)\]$/;
const EXPLICIT_PARAGRAPH_PATTERN = /\bparagraph\s+(\d+)\b/i;

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getPartForGlobalNumber(globalNumber: number): ExamPartId {
  if (globalNumber <= 6) return 'ad';
  if (globalNumber <= 12) return 'leaflet';
  if (globalNumber <= 17) return 'arrangement';
  if (globalNumber <= 22) return 'clause';
  if (globalNumber <= 30) return 'reading8';
  return 'reading10';
}

function getScoreTone(correct: number, total: number): string {
  const ratio = total > 0 ? correct / total : 0;
  if (ratio >= 0.8) return 'border-emerald-200/90 bg-emerald-50 text-emerald-800';
  if (ratio >= 0.5) return 'border-amber-200/90 bg-amber-50 text-amber-900';
  return 'border-rose-200/90 bg-rose-50 text-rose-800';
}

function parseOrderLabels(optionText: string): string[] {
  const matches = optionText.toLowerCase().match(/\b[a-e]\b/g);
  return matches ?? [];
}

function stripVocabMarkup(text: string): string {
  return text.replace(/\[\[([^\]]+)\]\]/g, '$1');
}

function extractMentionedParagraph(prompt: string): number | null {
  const match = prompt.match(EXPLICIT_PARAGRAPH_PATTERN);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num >= 1 ? num : null;
}

function buildVocabLookup(vocab: VocabItem[]) {
  const exact = new Map<string, VocabItem>();
  const lower = new Map<string, VocabItem>();
  for (const item of vocab) {
    exact.set(item.match, item);
    lower.set(item.match.toLowerCase(), item);
  }
  return { exact, lower };
}

function VocabInlineCard({
  item,
  onClose,
}: {
  item: VocabItem;
  onClose: () => void;
}) {
  return (
    <div
      role="region"
      aria-label={`Nghĩa từ ${item.lemma}`}
      className="mt-4 rounded-xl border border-teal-200/80 bg-[#FAF9F6] px-4 py-3 shadow-[0_2px_10px_-4px_rgba(15,118,110,0.12)] animate-fade-slide"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-[15px] font-semibold text-[#1C1917]">
              {item.lemma}
            </span>
            <span className="rounded bg-teal-50 px-1.5 py-0.5 text-xs font-medium text-teal-800">
              {item.pos}
            </span>
            <span className="font-mono text-xs text-[#57534E]">{item.ipa}</span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-[#1C1917]">
            {item.meaning}
          </p>
          {item.note && (
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              {item.note}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thẻ từ vựng"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-200/70 hover:text-[#1C1917] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.85} />
        </button>
      </div>
    </div>
  );
}

function SectionVocabGrid({ vocab }: { vocab: VocabItem[] }) {
  if (vocab.length === 0) return null;
  return (
    <section className="mt-6 rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6 animate-fade-slide">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#57534E]">
        Từ vựng trọng tâm phần này
      </h3>
      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {vocab.map((item, idx) => (
          <li
            key={`${item.match}-${idx}`}
            className="rounded-xl border border-[#E7E5E4]/80 bg-[#FAF9F6] px-3.5 py-2.5 text-xs leading-relaxed"
          >
            <div className="flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-semibold text-[#1C1917]">{item.lemma}</span>
              <span className="text-teal-700">({item.pos})</span>
              <span className="font-mono text-[11px] text-[#57534E]">
                {item.ipa}
              </span>
            </div>
            <p className="mt-1 text-[#1C1917]">{item.meaning}</p>
            {item.note && (
              <p className="mt-0.5 text-[11px] text-[#57534E]">{item.note}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function EmptyFilterNotice({
  reviewFilter,
  onResetFilter,
}: {
  reviewFilter: ReviewFilter;
  onResetFilter: () => void;
}) {
  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white px-5 py-8 text-center">
      <p className="text-sm font-medium text-[#1C1917]">
        {reviewFilter === 'wrong'
          ? 'Phần này Thanh làm đúng hết, không có câu sai nào.'
          : 'Không có câu nào khớp bộ lọc hiện tại trong phần này.'}
      </p>
      <button
        type="button"
        onClick={onResetFilter}
        className="mt-3 inline-flex items-center rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-100 cursor-pointer"
      >
        Xem tất cả câu trong phần này
      </button>
    </div>
  );
}

export function FullExamView({
  exam,
  onRecordExamResult,
  onBackToTestBank,
}: FullExamViewProps) {
  const initialDurationSeconds = Math.max(1, exam.durationMinutes || 50) * 60;

  const [activePart, setActivePart] = useState<ExamPartId>('ad');
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [activeQuestionNum, setActiveQuestionNum] = useState<number | null>(
    null,
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  // Exam timer & mode controls
  const [secondsLeft, setSecondsLeft] = useState(initialDurationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showTimer, setShowTimer] = useState(true);
  const [hideVocabHints, setHideVocabHints] = useState(true);
  const [showOmrDrawer, setShowOmrDrawer] = useState(false);

  // Interactive study state within active part
  const [activeVocab, setActiveVocab] = useState<VocabItem | null>(null);
  const [activeArrangementVocab, setActiveArrangementVocab] = useState<{
    questionNum: number;
    item: VocabItem;
  } | null>(null);
  const [highlightedParagraph, setHighlightedParagraph] = useState<
    number | null
  >(null);
  const [lockedParagraph, setLockedParagraph] = useState<number | null>(null);
  const [scrollTarget, setScrollTarget] = useState<{
    questionNumber: number;
    nonce: number;
  } | null>(null);

  const submittedRef = useRef(false);
  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  const vocabUnlocked = isSubmitted || !hideVocabHints;

  // Normalize all 40 questions with continuous official numbering (1..40)
  const normalized = useMemo(() => {
    const adQuestions = [...exam.part1Ad.questions]
      .sort((a, b) => a.number - b.number)
      .map((q, idx) => ({ ...q, globalNumber: idx + 1 }));

    const leafletQuestions = [...exam.part1Leaflet.questions]
      .sort((a, b) => a.number - b.number)
      .map((q, idx) => ({ ...q, globalNumber: 7 + idx }));

    const arrangementQuestions = exam.part2Arrangement.map((q, idx) => ({
      ...q,
      globalNumber: 13 + idx,
    }));

    const clauseQuestions = [...exam.part3ClauseCloze.questions]
      .sort((a, b) => a.number - b.number)
      .map((q, idx) => ({ ...q, globalNumber: 18 + idx }));

    const reading8Questions = [...exam.part4Reading8.questions]
      .sort((a, b) => a.number - b.number)
      .map((q, idx) => ({ ...q, globalNumber: 23 + idx }));

    const reading10Questions = [...exam.part4Reading10.questions]
      .sort((a, b) => a.number - b.number)
      .map((q, idx) => ({ ...q, globalNumber: 31 + idx }));

    const correctMap = new Map<number, number>();
    for (const q of adQuestions) correctMap.set(q.globalNumber, q.correctIndex);
    for (const q of leafletQuestions)
      correctMap.set(q.globalNumber, q.correctIndex);
    for (const q of arrangementQuestions)
      correctMap.set(q.globalNumber, q.correctIndex);
    for (const q of clauseQuestions)
      correctMap.set(q.globalNumber, q.correctIndex);
    for (const q of reading8Questions)
      correctMap.set(q.globalNumber, q.correctIndex);
    for (const q of reading10Questions)
      correctMap.set(q.globalNumber, q.correctIndex);

    return {
      adQuestions,
      leafletQuestions,
      arrangementQuestions,
      clauseQuestions,
      reading8Questions,
      reading10Questions,
      correctMap,
      totalCount: correctMap.size,
    };
  }, [exam]);

  const totalCount = normalized.totalCount;

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const byPart: Record<
      ExamPartId,
      { answered: number; correct: number; total: number }
    > = {
      ad: { answered: 0, correct: 0, total: 6 },
      leaflet: { answered: 0, correct: 0, total: 6 },
      arrangement: { answered: 0, correct: 0, total: 5 },
      clause: { answered: 0, correct: 0, total: 5 },
      reading8: { answered: 0, correct: 0, total: 8 },
      reading10: { answered: 0, correct: 0, total: 10 },
    };

    for (const [qNum, correctIdx] of normalized.correctMap.entries()) {
      const partId = getPartForGlobalNumber(qNum);
      const picked = selectedAnswers[qNum];
      if (picked !== undefined) {
        answered += 1;
        byPart[partId].answered += 1;
        if (picked === correctIdx) {
          correct += 1;
          byPart[partId].correct += 1;
        }
      }
    }

    return {
      answered,
      unanswered: totalCount - answered,
      correct,
      wrong: totalCount - correct,
      scale10: (correct * 0.25).toFixed(2),
      byPart,
    };
  }, [normalized.correctMap, selectedAnswers, totalCount]);

  const finalizeSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitted(true);
    setConfirmingSubmit(false);
    setShowOmrDrawer(false);

    const latest = selectedAnswersRef.current;
    let score = 0;
    for (const [qNum, correctIdx] of normalized.correctMap.entries()) {
      if (latest[qNum] === correctIdx) {
        score += 1;
      }
    }

    onRecordExamResult(exam.id, score, totalCount, exam.title);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [normalized.correctMap, onRecordExamResult, exam.id, exam.title, totalCount]);

  // 50:00 countdown timer (keeps running even if display is hidden)
  useEffect(() => {
    if (isSubmitted) return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isSubmitted]);

  // Auto-submit when countdown hits 00:00
  useEffect(() => {
    if (secondsLeft === 0 && !isSubmitted) {
      finalizeSubmit();
    }
  }, [secondsLeft, isSubmitted, finalizeSubmit]);

  // Escape closes vocab popup or OMR drawer
  useEffect(() => {
    if (!activeVocab && !activeArrangementVocab && !showOmrDrawer) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVocab(null);
        setActiveArrangementVocab(null);
        setShowOmrDrawer(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVocab, activeArrangementVocab, showOmrDrawer]);

  // Smooth scroll to a specific question after part switches or OMR click
  useEffect(() => {
    if (!scrollTarget) return;
    const frameId = window.requestAnimationFrame(() => {
      const el = document.getElementById(
        `full-exam-q-${scrollTarget.questionNumber}`,
      );
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [activePart, scrollTarget]);

  const handleSelectOption = (globalNumber: number, optIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [globalNumber]: optIdx,
    }));
    setActiveQuestionNum(globalNumber);
  };

  const handleSwitchPart = (nextPart: ExamPartId) => {
    setActivePart(nextPart);
    setActiveVocab(null);
    setActiveArrangementVocab(null);
    setHighlightedParagraph(null);
    setLockedParagraph(null);
    setActiveQuestionNum(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToQuestion = (globalNumber: number) => {
    const targetPart = getPartForGlobalNumber(globalNumber);

    if (isSubmitted && reviewFilter !== 'all') {
      const picked = selectedAnswers[globalNumber];
      const isRight =
        picked !== undefined &&
        picked === normalized.correctMap.get(globalNumber);
      if (
        (reviewFilter === 'wrong' && isRight) ||
        (reviewFilter === 'correct' && !isRight)
      ) {
        setReviewFilter('all');
      }
    }

    if (targetPart !== activePart) {
      setActivePart(targetPart);
      setActiveVocab(null);
      setActiveArrangementVocab(null);
      setHighlightedParagraph(null);
      setLockedParagraph(null);
    }

    setActiveQuestionNum(globalNumber);
    setShowOmrDrawer(false);
    setScrollTarget({ questionNumber: globalNumber, nonce: Date.now() });
  };

  const handleToggleVocabHints = () => {
    setHideVocabHints((prev) => {
      const next = !prev;
      if (next) {
        setActiveVocab(null);
        setActiveArrangementVocab(null);
      }
      return next;
    });
  };

  const handleRequestSubmit = () => {
    if (stats.unanswered > 0 && !confirmingSubmit) {
      setConfirmingSubmit(true);
      return;
    }
    finalizeSubmit();
  };

  const handleResetExam = () => {
    submittedRef.current = false;
    setSelectedAnswers({});
    setActiveQuestionNum(null);
    setIsSubmitted(false);
    setConfirmingSubmit(false);
    setReviewFilter('all');
    setSecondsLeft(initialDurationSeconds);
    setElapsedSeconds(0);
    setActiveVocab(null);
    setActiveArrangementVocab(null);
    setHighlightedParagraph(null);
    setLockedParagraph(null);
    setShowOmrDrawer(false);
    setActivePart('ad');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shouldShowQuestionInReview = (globalNumber: number) => {
    if (!isSubmitted || reviewFilter === 'all') return true;
    const picked = selectedAnswers[globalNumber];
    const isRight =
      picked !== undefined &&
      picked === normalized.correctMap.get(globalNumber);
    return reviewFilter === 'correct' ? isRight : !isRight;
  };

  const activePartIndex = EXAM_PARTS.findIndex((p) => p.id === activePart);
  const prevPart = activePartIndex > 0 ? EXAM_PARTS[activePartIndex - 1] : null;
  const nextPart =
    activePartIndex >= 0 && activePartIndex < EXAM_PARTS.length - 1
      ? EXAM_PARTS[activePartIndex + 1]
      : null;

  const isTimeWarning = !isSubmitted && secondsLeft <= 300;
  const isRandomAssembled = exam.id.startsWith('random-full-');

  // Shared renderer for Part 1 Ad (Q1-6) & Part 1 Leaflet (Q7-12)
  const renderClozePart = (
    test: ClozeTest,
    questions: Array<ClozeBlankQuestion & { globalNumber: number }>,
    blankOffset: number,
    sectionSubtitle: string,
  ) => {
    const questionByGlobal = new Map<
      number,
      ClozeBlankQuestion & { globalNumber: number }
    >();
    for (const q of questions) {
      questionByGlobal.set(q.globalNumber, q);
    }
    const vocabMaps = buildVocabLookup(test.vocab);
    const paragraphs = test.passage
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);
    const visibleQuestions = questions.filter((q) =>
      shouldShowQuestionInReview(q.globalNumber),
    );

    const resolveGlobalNumber = (rawNum: number) => {
      if (blankOffset > 0 && rawNum >= 1 && rawNum <= 6) {
        return blankOffset + rawNum;
      }
      return rawNum;
    };

    const renderInlineBlank = (rawNum: number, key: string) => {
      const globalNum = resolveGlobalNumber(rawNum);
      const q = questionByGlobal.get(globalNum);
      if (!q) return <span key={key}>({globalNum}) ______</span>;

      const picked = selectedAnswers[globalNum];
      const isHighlighted = activeQuestionNum === globalNum;

      if (!isSubmitted) {
        const hasChoice = picked !== undefined;
        return (
          <button
            key={key}
            type="button"
            onClick={() => handleJumpToQuestion(globalNum)}
            aria-label={`Đi tới câu ${globalNum}`}
            className={`mx-1 inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline font-sans text-[14px] transition-colors cursor-pointer ${
              hasChoice
                ? 'border-indigo-300 bg-indigo-50 font-semibold text-indigo-900 hover:bg-indigo-100/80'
                : 'border-dashed border-stone-400 bg-stone-100/80 font-medium text-stone-600 hover:border-stone-500 hover:text-[#1C1917]'
            } ${isHighlighted ? 'ring-2 ring-indigo-300' : ''}`}
          >
            <span className="font-mono text-xs font-semibold tabular-nums">
              ({globalNum})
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
            onClick={() => handleJumpToQuestion(globalNum)}
            className="mx-1 inline-flex items-baseline gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 align-baseline font-sans text-[14px] font-semibold text-emerald-800 cursor-pointer"
          >
            <span className="font-mono text-xs tabular-nums">
              ({globalNum})
            </span>
            <span>{correctText}</span>
          </button>
        );
      }

      return (
        <button
          key={key}
          type="button"
          onClick={() => handleJumpToQuestion(globalNum)}
          className="mx-1 inline-flex flex-wrap items-baseline gap-1 align-baseline font-sans text-[14px] cursor-pointer"
        >
          <span className="inline-flex items-baseline gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-medium text-rose-700 line-through decoration-rose-400">
            <span className="font-mono text-xs no-underline tabular-nums">
              ({globalNum})
            </span>
            <span>{picked !== undefined ? q.options[picked] : 'chưa chọn'}</span>
          </span>
          <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
            {correctText}
          </span>
        </button>
      );
    };

    return (
      <div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Sticky Passage */}
          <div className="lg:col-span-7 lg:sticky lg:top-36 lg:self-start">
            <article className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
              <div className="border-b border-stone-100 pb-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
                    {sectionSubtitle}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${GENRE_STYLES[test.genre]}`}
                  >
                    {test.genre}
                  </span>
                  <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] text-[#57534E]">
                    {test.theme}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-xl font-bold tracking-tight text-[#1C1917] sm:text-[22px]">
                  {test.headline}
                </h2>
                <p className="mt-2 text-xs text-[#57534E]">
                  {vocabUnlocked
                    ? 'Bấm vào số chỗ trống để nhảy tới câu hỏi · Bấm từ gạch chân để tra nghĩa'
                    : 'Bấm vào số chỗ trống để nhảy tới câu hỏi · Chế độ thi thật đang ẩn gợi ý từ vựng'}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {paragraphs.map((paragraph, pIdx) => {
                  const parts = paragraph.split(CLOZE_TOKEN_PATTERN);
                  return (
                    <p
                      key={pIdx}
                      className="font-serif text-[17px] leading-[1.85] text-[#1C1917] sm:text-[18px]"
                    >
                      {parts.map((part, idx) => {
                        if (!part) return null;

                        const blankMatch = part.match(BLANK_MATCH_PATTERN);
                        if (blankMatch) {
                          return renderInlineBlank(
                            Number(blankMatch[1]),
                            `p-${pIdx}-b-${idx}`,
                          );
                        }

                        if (part.startsWith('[[') && part.endsWith(']]')) {
                          const surface = part.slice(2, -2);
                          if (!vocabUnlocked) {
                            return <span key={idx}>{surface}</span>;
                          }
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
                              onClick={() =>
                                setActiveVocab((curr) =>
                                  curr?.match === vocabItem.match
                                    ? null
                                    : vocabItem,
                                )
                              }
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

              {vocabUnlocked && activeVocab && (
                <VocabInlineCard
                  item={activeVocab}
                  onClose={() => setActiveVocab(null)}
                />
              )}
            </article>
          </div>

          {/* Right Question Cards */}
          <div className="space-y-4 lg:col-span-5">
            {visibleQuestions.length === 0 ? (
              <EmptyFilterNotice
                reviewFilter={reviewFilter}
                onResetFilter={() => setReviewFilter('all')}
              />
            ) : (
              visibleQuestions.map((q) => {
                const picked = selectedAnswers[q.globalNumber];
                const isHighlighted = activeQuestionNum === q.globalNumber;
                const isCorrect = isSubmitted && picked === q.correctIndex;
                const allShort = q.options.every((opt) => opt.length <= 22);

                return (
                  <section
                    key={q.globalNumber}
                    id={`full-exam-q-${q.globalNumber}`}
                    onClick={() => setActiveQuestionNum(q.globalNumber)}
                    className={`scroll-mt-36 rounded-2xl border bg-white p-4 transition-all sm:p-5 ${
                      isHighlighted
                        ? 'border-indigo-300 ring-2 ring-indigo-200/80'
                        : 'border-[#E7E5E4]'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                          Câu {q.globalNumber}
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
                      aria-label={`Các phương án cho câu ${q.globalNumber}`}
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
                          badgeClass =
                            'border-indigo-600 bg-indigo-600 text-white';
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
                            badgeClass =
                              'border-rose-600 bg-rose-600 text-white';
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
                              handleSelectOption(q.globalNumber, optIdx)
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
              })
            )}
          </div>
        </div>

        {isSubmitted && <SectionVocabGrid vocab={test.vocab} />}
      </div>
    );
  };

  // Part 2: Arrangement (Câu 13-17)
  const renderArrangementPart = (
    questions: Array<ArrangementQuestion & { globalNumber: number }>,
  ) => {
    const visibleQuestions = questions.filter((q) =>
      shouldShowQuestionInReview(q.globalNumber),
    );

    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
            Phần 2 · Câu 13-17
          </p>
          <h2 className="mt-1 text-base font-bold text-[#1C1917] sm:text-lg">
            Sắp xếp hội thoại, thư và đoạn văn logic
          </h2>
          <p className="mt-1 text-xs text-[#57534E]">
            {vocabUnlocked
              ? 'Chọn trật tự đúng cho 5 câu (gồm hội thoại ngắn, hội thoại dài, thư và đoạn văn). Bấm từ gạch chân để tra nghĩa.'
              : 'Chọn trật tự đúng cho 5 câu (gồm hội thoại ngắn, hội thoại dài, thư và đoạn văn). Chế độ thi thật đang ẩn gợi ý từ vựng.'}
          </p>
        </div>

        {visibleQuestions.length === 0 ? (
          <EmptyFilterNotice
            reviewFilter={reviewFilter}
            onResetFilter={() => setReviewFilter('all')}
          />
        ) : (
          visibleQuestions.map((q) => {
            const picked = selectedAnswers[q.globalNumber];
            const isHighlighted = activeQuestionNum === q.globalNumber;
            const isCorrect = isSubmitted && picked === q.correctIndex;
            const vocabMaps = buildVocabLookup(q.vocab);

            const correctLabels = parseOrderLabels(q.options[q.correctIndex]);
            const byLabel = new Map(q.items.map((item) => [item.label, item]));
            const orderedItems = correctLabels
              .map((lbl) =>
                byLabel.get(lbl as (typeof q.items)[number]['label']),
              )
              .filter((item): item is NonNullable<typeof item> =>
                Boolean(item),
              );
            const displayOrderedItems =
              orderedItems.length > 0 ? orderedItems : q.items;

            const renderLineText = (text: string) => {
              const parts = text.split(VOCAB_TOKEN_PATTERN);
              return parts.map((part, idx) => {
                if (!part) return null;
                if (part.startsWith('[[') && part.endsWith(']]')) {
                  const surface = part.slice(2, -2);
                  if (!vocabUnlocked) {
                    return <span key={idx}>{surface}</span>;
                  }
                  const vocabItem =
                    vocabMaps.exact.get(surface) ??
                    vocabMaps.lower.get(surface.toLowerCase()) ??
                    null;
                  if (!vocabItem) {
                    return <span key={idx}>{surface}</span>;
                  }
                  const isSelected =
                    activeArrangementVocab?.questionNum === q.globalNumber &&
                    activeArrangementVocab.item.match === vocabItem.match;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveArrangementVocab((curr) =>
                          curr &&
                          curr.questionNum === q.globalNumber &&
                          curr.item.match === vocabItem.match
                            ? null
                            : { questionNum: q.globalNumber, item: vocabItem },
                        );
                      }}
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
              });
            };

            return (
              <section
                key={q.globalNumber}
                id={`full-exam-q-${q.globalNumber}`}
                onClick={() => setActiveQuestionNum(q.globalNumber)}
                className={`scroll-mt-36 rounded-2xl border bg-white p-5 transition-all sm:p-6 ${
                  isHighlighted
                    ? 'border-indigo-300 ring-2 ring-indigo-200/80'
                    : 'border-[#E7E5E4]'
                }`}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2.5 py-0.5 text-xs font-semibold text-white tabular-nums">
                      Câu {q.globalNumber}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${SUBTYPE_STYLES[q.subType]}`}
                    >
                      {SUBTYPE_LABELS[q.subType]}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-xs text-[#57534E]">
                      {q.theme}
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

                {/* Shuffled Lines */}
                <div className="mb-4 rounded-xl border border-[#E7E5E4]/90 bg-[#FAF9F6] p-4 sm:p-5">
                  {q.opening && (
                    <p className="mb-3 font-serif text-[16px] font-medium italic text-[#1C1917] sm:text-[17px]">
                      {q.opening}
                    </p>
                  )}

                  <ol className="space-y-2.5">
                    {q.items.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-2.5 font-serif text-[16px] leading-[1.75] text-[#1C1917] sm:text-[17px]"
                      >
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#E7E5E4] bg-white font-sans text-xs font-semibold text-[#1C1917]">
                          {item.label}.
                        </span>
                        <div className="min-w-0 flex-1">
                          {item.speaker && (
                            <span className="mr-1.5 font-sans text-sm font-bold text-[#1C1917]">
                              {item.speaker}:
                            </span>
                          )}
                          <span>{renderLineText(item.text)}</span>
                        </div>
                      </li>
                    ))}
                  </ol>

                  {q.closing && (
                    <p className="mt-3 font-serif text-[16px] font-medium italic text-[#1C1917] sm:text-[17px]">
                      {q.closing}
                    </p>
                  )}

                  {vocabUnlocked &&
                    activeArrangementVocab?.questionNum === q.globalNumber && (
                      <VocabInlineCard
                        item={activeArrangementVocab.item}
                        onClose={() => setActiveArrangementVocab(null)}
                      />
                    )}
                </div>

                {/* 4 Sequence Buttons */}
                <div
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label={`Các phương án cho câu ${q.globalNumber}`}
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
                          handleSelectOption(q.globalNumber, optIdx)
                        }
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${cardClass}`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold ${badgeClass}`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="font-mono text-[15px] font-semibold tracking-wide">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Post-Submit Assembled Order + Explanation */}
                {isSubmitted && (
                  <div
                    className={`mt-4 rounded-xl border p-4 animate-fade-slide ${
                      isCorrect
                        ? 'border-emerald-200/80 bg-emerald-50/35'
                        : 'border-rose-200/80 bg-rose-50/30'
                    }`}
                  >
                    <div className="rounded-xl border border-[#E7E5E4] bg-white p-4">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                          Thứ tự hoàn chỉnh
                        </p>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800">
                          {q.options[q.correctIndex]}
                        </span>
                      </div>

                      {q.opening && (
                        <p className="mb-2 font-serif text-[15px] italic text-[#1C1917]">
                          {q.opening}
                        </p>
                      )}

                      <div className="space-y-1.5">
                        {displayOrderedItems.map((item, idx) => (
                          <p
                            key={`${item.label}-${idx}`}
                            className="font-serif text-[15px] leading-relaxed text-[#1C1917]"
                          >
                            <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-50 font-sans text-[11px] font-bold text-emerald-800 align-middle">
                              {item.label}
                            </span>
                            {item.speaker && (
                              <span className="mr-1.5 font-sans text-xs font-bold text-[#1C1917]">
                                {item.speaker}:
                              </span>
                            )}
                            <span>{stripVocabMarkup(item.text)}</span>
                          </p>
                        ))}
                      </div>

                      {q.closing && (
                        <p className="mt-2 font-serif text-[15px] italic text-[#1C1917]">
                          {q.closing}
                        </p>
                      )}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#1C1917] sm:text-sm">
                      {q.explanation}
                    </p>

                    {q.distractorNotes && (
                      <div className="mt-2.5 rounded-lg border border-amber-200/70 bg-amber-50/60 px-3 py-2 text-xs leading-relaxed text-[#1C1917] sm:text-[13px]">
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
          })
        )}
      </div>
    );
  };

  // Part 3: Clause Cloze (Câu 18-22)
  const renderClauseClozePart = (
    test: ClauseClozeTest,
    questions: Array<ClauseClozeBlankQuestion & { globalNumber: number }>,
  ) => {
    const questionByGlobal = new Map<
      number,
      ClauseClozeBlankQuestion & { globalNumber: number }
    >();
    for (const q of questions) {
      questionByGlobal.set(q.globalNumber, q);
    }
    const vocabMaps = buildVocabLookup(test.vocab);
    const paragraphs = test.passage
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);
    const visibleQuestions = questions.filter((q) =>
      shouldShowQuestionInReview(q.globalNumber),
    );

    const resolveGlobalNumber = (rawNum: number) => {
      if (rawNum >= 1 && rawNum <= 5) return 17 + rawNum;
      return rawNum;
    };

    const renderInlineBlank = (rawNum: number, key: string) => {
      const globalNum = resolveGlobalNumber(rawNum);
      const q = questionByGlobal.get(globalNum);
      if (!q) return <span key={key}>({globalNum}) ______________</span>;

      const picked = selectedAnswers[globalNum];
      const isHighlighted = activeQuestionNum === globalNum;

      if (!isSubmitted) {
        const hasChoice = picked !== undefined;
        return (
          <button
            key={key}
            type="button"
            onClick={() => handleJumpToQuestion(globalNum)}
            aria-label={`Đi tới câu ${globalNum}`}
            className={`mx-1 inline rounded-md border px-2 py-0.5 text-left align-baseline font-sans text-[14px] leading-snug transition-colors cursor-pointer ${
              hasChoice
                ? 'border-indigo-300 bg-indigo-50/90 font-medium text-indigo-950 hover:bg-indigo-100/80'
                : 'border-dashed border-stone-400 bg-stone-100/80 font-medium text-stone-600 hover:border-stone-500 hover:text-[#1C1917]'
            } ${isHighlighted ? 'ring-2 ring-indigo-300' : ''}`}
          >
            <span className="mr-1 font-mono text-xs font-semibold tabular-nums">
              ({globalNum}){hasChoice ? ` ${OPTION_LETTERS[picked]}:` : ''}
            </span>
            <span>{hasChoice ? q.options[picked] : '______________'}</span>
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
            onClick={() => handleJumpToQuestion(globalNum)}
            className={`mx-1 inline rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-left align-baseline font-sans text-[14px] font-medium leading-snug text-emerald-900 cursor-pointer ${
              isHighlighted ? 'ring-2 ring-emerald-300' : ''
            }`}
          >
            <span className="mr-1 font-mono text-xs font-bold tabular-nums">
              ({globalNum}) {OPTION_LETTERS[q.correctIndex]}:
            </span>
            <span>{correctText}</span>
          </button>
        );
      }

      return (
        <button
          key={key}
          type="button"
          onClick={() => handleJumpToQuestion(globalNum)}
          className="mx-1 inline text-left align-baseline font-sans text-[14px] leading-snug cursor-pointer"
        >
          <span className="mr-1 inline rounded-md border border-rose-200 bg-rose-50 px-1.5 py-0.5 font-medium text-rose-700 line-through decoration-rose-400">
            <span className="mr-1 font-mono text-xs no-underline tabular-nums">
              ({globalNum})
            </span>
            <span>
              {picked !== undefined
                ? `${OPTION_LETTERS[picked]}: ${q.options[picked]}`
                : 'chưa chọn'}
            </span>
          </span>
          <span className="inline rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-900">
            <span className="mr-1 font-mono text-xs font-bold">
              {OPTION_LETTERS[q.correctIndex]}:
            </span>
            <span>{correctText}</span>
          </span>
        </button>
      );
    };

    return (
      <div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Sticky Academic Passage */}
          <div className="lg:col-span-6 lg:sticky lg:top-36 lg:self-start">
            <article className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
              <div className="border-b border-stone-100 pb-4">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
                  Phần 3 · Câu 18-22 · {test.theme}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-bold tracking-tight text-[#1C1917] sm:text-[22px]">
                  {test.headline}
                </h2>
                <p className="mt-2 text-xs text-[#57534E]">
                  {vocabUnlocked
                    ? 'Bấm vào chỗ trống (18)-(22) để nhảy tới câu hỏi · Bấm từ gạch chân để tra nghĩa'
                    : 'Bấm vào chỗ trống (18)-(22) để nhảy tới câu hỏi · Chế độ thi thật đang ẩn gợi ý từ vựng'}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {paragraphs.map((paragraph, pIdx) => {
                  const parts = paragraph.split(CLOZE_TOKEN_PATTERN);
                  return (
                    <p
                      key={pIdx}
                      className="font-serif text-[17px] leading-[1.85] text-[#1C1917] sm:text-[18px]"
                    >
                      {parts.map((part, idx) => {
                        if (!part) return null;

                        const blankMatch = part.match(BLANK_MATCH_PATTERN);
                        if (blankMatch) {
                          return renderInlineBlank(
                            Number(blankMatch[1]),
                            `p-${pIdx}-b-${idx}`,
                          );
                        }

                        if (part.startsWith('[[') && part.endsWith(']]')) {
                          const surface = part.slice(2, -2);
                          if (!vocabUnlocked) {
                            return <span key={idx}>{surface}</span>;
                          }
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
                              onClick={() =>
                                setActiveVocab((curr) =>
                                  curr?.match === vocabItem.match
                                    ? null
                                    : vocabItem,
                                )
                              }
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

              {vocabUnlocked && activeVocab && (
                <VocabInlineCard
                  item={activeVocab}
                  onClose={() => setActiveVocab(null)}
                />
              )}
            </article>
          </div>

          {/* Right Clause Options */}
          <div className="space-y-4 lg:col-span-6">
            {visibleQuestions.length === 0 ? (
              <EmptyFilterNotice
                reviewFilter={reviewFilter}
                onResetFilter={() => setReviewFilter('all')}
              />
            ) : (
              visibleQuestions.map((q) => {
                const picked = selectedAnswers[q.globalNumber];
                const isHighlighted = activeQuestionNum === q.globalNumber;
                const isCorrect = isSubmitted && picked === q.correctIndex;

                return (
                  <section
                    key={q.globalNumber}
                    id={`full-exam-q-${q.globalNumber}`}
                    onClick={() => setActiveQuestionNum(q.globalNumber)}
                    className={`scroll-mt-36 rounded-2xl border bg-white p-4 transition-all sm:p-5 ${
                      isHighlighted
                        ? 'border-indigo-300 ring-2 ring-indigo-200/80'
                        : 'border-[#E7E5E4]'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                          Câu {q.globalNumber}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${DIFFICULTY_STYLES[q.difficulty]}`}
                        >
                          {q.difficulty}
                        </span>
                        {isSubmitted && (
                          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#57534E]">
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
                      className="space-y-2.5"
                      role="radiogroup"
                      aria-label={`Các phương án cho câu ${q.globalNumber}`}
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
                          badgeClass =
                            'border-indigo-600 bg-indigo-600 text-white';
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
                            badgeClass =
                              'border-rose-600 bg-rose-600 text-white';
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
                              handleSelectOption(q.globalNumber, optIdx)
                            }
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${cardClass}`}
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
              })
            )}
          </div>
        </div>

        {isSubmitted && <SectionVocabGrid vocab={test.vocab} />}
      </div>
    );
  };

  // Part 4: Reading 8-Q (Câu 23-30) & Reading 10-Q (Câu 31-40)
  const renderReadingPart = (
    partId: 'reading8' | 'reading10',
    test: ReadingTest,
    questions: Array<ReadingQuestion & { globalNumber: number }>,
    sectionSubtitle: string,
  ) => {
    const vocabMaps = buildVocabLookup(test.vocab);
    const paragraphs = test.passage
      .split('\n\n')
      .map((p) => p.trim())
      .filter(Boolean);
    const visibleQuestions = questions.filter((q) =>
      shouldShowQuestionInReview(q.globalNumber),
    );

    const scrollToParagraph = (paraNum: number) => {
      setLockedParagraph(paraNum);
      setHighlightedParagraph(paraNum);
      const el = document.getElementById(`full-exam-${partId}-para-${paraNum}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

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

    const renderInlineTokens = (segment: string, keyPrefix: string) => {
      const parts = segment.split(READING_INLINE_PATTERN);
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
          if (!vocabUnlocked) {
            return <span key={`${keyPrefix}-t-${idx}`}>{surface}</span>;
          }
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
              onClick={() =>
                setActiveVocab((curr) =>
                  curr?.match === vocabItem.match ? null : vocabItem,
                )
              }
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

    return (
      <div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Sticky Passage */}
          <div className="lg:col-span-6 lg:sticky lg:top-36 lg:self-start">
            <article className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto">
              <div className="border-b border-stone-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#57534E]">
                    {sectionSubtitle} · {test.theme}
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
                  {vocabUnlocked
                    ? `Bấm từ gạch chân nét đứt để tra nghĩa · Đoạn đánh số [1]-[${paragraphs.length}]`
                    : `Đoạn đánh số [1]-[${paragraphs.length}] · Chế độ thi thật đang ẩn gợi ý từ vựng`}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {paragraphs.map((paragraph, pIdx) => {
                  const paraNum = pIdx + 1;
                  const isHighlighted = highlightedParagraph === paraNum;

                  return (
                    <div
                      key={paraNum}
                      id={`full-exam-${partId}-para-${paraNum}`}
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

              {vocabUnlocked && activeVocab && (
                <VocabInlineCard
                  item={activeVocab}
                  onClose={() => setActiveVocab(null)}
                />
              )}
            </article>
          </div>

          {/* Right Question Cards */}
          <div className="space-y-4 lg:col-span-6">
            {visibleQuestions.length === 0 ? (
              <EmptyFilterNotice
                reviewFilter={reviewFilter}
                onResetFilter={() => setReviewFilter('all')}
              />
            ) : (
              visibleQuestions.map((q) => {
                const picked = selectedAnswers[q.globalNumber];
                const isHighlighted = activeQuestionNum === q.globalNumber;
                const isCorrect = isSubmitted && picked === q.correctIndex;
                const allVeryShort = q.options.every((opt) => opt.length <= 16);

                return (
                  <section
                    key={q.globalNumber}
                    id={`full-exam-q-${q.globalNumber}`}
                    onClick={() => setActiveQuestionNum(q.globalNumber)}
                    onMouseEnter={() =>
                      handleQuestionHoverOrFocus(q.evidenceParagraph, q.prompt)
                    }
                    onMouseLeave={handleQuestionLeave}
                    onFocus={() =>
                      handleQuestionHoverOrFocus(q.evidenceParagraph, q.prompt)
                    }
                    onBlur={handleQuestionLeave}
                    className={`scroll-mt-36 rounded-2xl border bg-white p-4 transition-all sm:p-5 ${
                      isHighlighted
                        ? 'border-indigo-300 ring-2 ring-indigo-200/80'
                        : 'border-[#E7E5E4] hover:border-stone-300'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 text-xs font-semibold text-white tabular-nums">
                          Câu {q.globalNumber}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#1C1917]">
                          {READING_TYPE_LABELS[q.questionType]}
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

                    <p className="mb-3 text-[15px] font-medium leading-relaxed text-[#1C1917]">
                      {q.prompt}
                    </p>

                    {q.insertSentence && (
                      <div className="mb-3.5 rounded-xl border border-indigo-200/80 bg-indigo-50/55 px-3.5 py-2.5">
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700">
                          Câu cần chèn
                        </p>
                        <p className="font-serif text-[15px] italic leading-relaxed text-[#1C1917]">
                          &ldquo;{q.insertSentence}&rdquo;
                        </p>
                      </div>
                    )}

                    <div
                      className={
                        allVeryShort ? 'grid grid-cols-2 gap-2' : 'space-y-2'
                      }
                      role="radiogroup"
                      aria-label={`Các phương án cho câu ${q.globalNumber}`}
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
                          badgeClass =
                            'border-indigo-600 bg-indigo-600 text-white';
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
                            badgeClass =
                              'border-rose-600 bg-rose-600 text-white';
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
                              handleSelectOption(q.globalNumber, optIdx)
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
                            onClick={(e) => {
                              e.stopPropagation();
                              scrollToParagraph(q.evidenceParagraph);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200/90 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 cursor-pointer"
                          >
                            <BookOpenCheck
                              className="h-3.5 w-3.5"
                              strokeWidth={2}
                            />
                            <span>Xem dẫn chứng Đoạn {q.evidenceParagraph}</span>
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
              })
            )}
          </div>
        </div>

        {isSubmitted && <SectionVocabGrid vocab={test.vocab} />}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
      {/* Sticky Top Exam Control Bar */}
      <div className="sticky top-14 z-20 mb-5 rounded-2xl border border-[#E7E5E4] bg-white/95 px-4 py-3 shadow-[0_2px_12px_-6px_rgba(28,25,23,0.1)] backdrop-blur-sm sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Exam Title + Modeled Years */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex shrink-0 items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1C1917] tabular-nums">
                {isRandomAssembled
                  ? 'Đề ghép 40c'
                  : `Đề chuẩn ${String(exam.order).padStart(2, '0')}`}
              </span>
              <h1 className="truncate text-sm font-bold text-[#1C1917] sm:text-[15px]">
                {exam.title}
              </h1>
            </div>
            <p className="mt-0.5 truncate text-xs text-[#57534E]">
              {exam.modeledYears}
            </p>
          </div>

          {/* Right Exam Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Progress Pill */}
            <span className="rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#1C1917] tabular-nums">
              Đã làm {stats.answered}/{totalCount}
            </span>

            {/* 50:00 Countdown Timer */}
            {!isSubmitted && (
              <div className="inline-flex items-center gap-1">
                {showTimer && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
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
                  title={showTimer ? 'Ẩn đồng hồ' : 'Hiện đồng hồ'}
                  aria-label={showTimer ? 'Ẩn đồng hồ' : 'Hiện đồng hồ'}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    !showTimer && isTimeWarning
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                  }`}
                >
                  {showTimer ? (
                    <EyeOff className="h-3.5 w-3.5" strokeWidth={1.85} />
                  ) : (
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.85} />
                  )}
                  <span className="hidden md:inline">
                    {showTimer ? 'Ẩn giờ' : 'Hiện giờ'}
                  </span>
                </button>
              </div>
            )}

            {/* Toggle Exam Mode / Hide Vocab */}
            {!isSubmitted && (
              <button
                type="button"
                onClick={handleToggleVocabHints}
                aria-pressed={hideVocabHints}
                title={
                  hideVocabHints
                    ? 'Đang bật chế độ thi thật (ẩn từ vựng). Bấm để mở tra từ khi luyện tập.'
                    : 'Đang mở gợi ý từ vựng. Bấm để ẩn như phòng thi thật.'
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  hideVocabHints
                    ? 'border-stone-300 bg-stone-100 text-[#1C1917] hover:bg-stone-200/70'
                    : 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100/70'
                }`}
              >
                {hideVocabHints ? (
                  <Lock className="h-3.5 w-3.5" strokeWidth={1.85} />
                ) : (
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.85} />
                )}
                <span className="hidden sm:inline">
                  {hideVocabHints ? 'Thi thật / Ẩn từ vựng' : 'Đang mở từ vựng'}
                </span>
                <span className="sm:hidden">
                  {hideVocabHints ? 'Ẩn từ' : 'Mở từ'}
                </span>
              </button>
            )}

            {/* OMR Sheet (1-40) Drawer Toggle */}
            <button
              type="button"
              onClick={() => setShowOmrDrawer((prev) => !prev)}
              aria-expanded={showOmrDrawer}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                showOmrDrawer
                  ? 'border-[#1C1917] bg-[#1C1917] text-white'
                  : 'border-[#E7E5E4] bg-white text-[#1C1917] hover:border-stone-300 hover:bg-[#FAF9F6]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span>Phiếu tô (1-40)</span>
            </button>

            {/* Submit Button with Inline Confirmation */}
            {!isSubmitted &&
              (!confirmingSubmit ? (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.85} />
                  <span>Nộp bài</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-1.5 animate-fade-slide">
                  <span className="text-xs font-medium text-amber-800">
                    Còn {stats.unanswered} câu chưa chọn · Vẫn nộp?
                  </span>
                  <button
                    type="button"
                    onClick={finalizeSubmit}
                    className="rounded-lg bg-[#1C1917] px-3 py-1 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
                  >
                    Nộp ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingSubmit(false)}
                    className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-medium text-[#57534E] hover:bg-stone-50 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ))}
          </div>
        </div>

        {/* Collapsible 40-Bubble OMR Navigator Drawer */}
        {showOmrDrawer && (
          <div className="mt-3 border-t border-stone-100 pt-3 animate-fade-slide">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#1C1917]">
                Phiếu trả lời trắc nghiệm (1-40) · Bấm số câu để nhảy nhanh
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#57534E]">
                {!isSubmitted ? (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-indigo-400 bg-indigo-100" />
                      Đã tô ({stats.answered})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-[#E7E5E4] bg-[#FAF9F6]" />
                      Chưa tô ({stats.unanswered})
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-emerald-400 bg-emerald-100" />
                      Đúng ({stats.correct})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-rose-400 bg-rose-100" />
                      Sai / Bỏ trống ({stats.wrong})
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {EXAM_PARTS.map((part) => {
                const numbers: number[] = [];
                for (let n = part.start; n <= part.end; n += 1) {
                  numbers.push(n);
                }
                const isPartActive = activePart === part.id;

                return (
                  <div
                    key={part.id}
                    className={`rounded-xl border p-2.5 ${
                      isPartActive
                        ? 'border-stone-300 bg-[#FAF9F6]'
                        : 'border-[#E7E5E4]/80 bg-white'
                    }`}
                  >
                    <p className="mb-1.5 text-[11px] font-semibold text-[#57534E]">
                      {part.fullLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {numbers.map((qNum) => {
                        const picked = selectedAnswers[qNum];
                        const isCorrect =
                          isSubmitted &&
                          picked !== undefined &&
                          picked === normalized.correctMap.get(qNum);

                        let bubbleClass =
                          'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-400 hover:text-[#1C1917]';

                        if (!isSubmitted && picked !== undefined) {
                          bubbleClass =
                            'border-indigo-300 bg-indigo-50 text-indigo-900 font-semibold';
                        } else if (isSubmitted) {
                          bubbleClass = isCorrect
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold'
                            : 'border-rose-300 bg-rose-50 text-rose-800 font-semibold';
                        }

                        return (
                          <button
                            key={qNum}
                            type="button"
                            onClick={() => handleJumpToQuestion(qNum)}
                            aria-label={`Đi tới câu ${qNum}`}
                            className={`flex h-7 min-w-[2.4rem] items-center justify-center gap-0.5 rounded-lg border px-1.5 font-mono text-[11px] tabular-nums transition-colors cursor-pointer ${bubbleClass} ${
                              activeQuestionNum === qNum
                                ? 'ring-2 ring-indigo-300'
                                : ''
                            }`}
                          >
                            <span>{qNum}</span>
                            {picked !== undefined && (
                              <span className="text-[10px] opacity-80">
                                {OPTION_LETTERS[picked]}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Post-Submit Official Result Summary Banner */}
      {isSubmitted && (
        <section
          aria-label="Tổng kết kết quả bài thi"
          className="mb-5 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-6 animate-fade-slide"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Kết quả thi thử chuẩn THPT QG · Thanh
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#1C1917] sm:text-xl">
                {exam.title}
              </h2>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#57534E] tabular-nums">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>
                  Thời gian làm bài: {formatTime(elapsedSeconds)} · Đã mở khóa
                  tra từ vựng và dẫn chứng
                </span>
              </p>
            </div>

            {/* Score Card */}
            <div className="flex items-baseline gap-3 rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] px-5 py-3 tabular-nums">
              <div>
                <span className="text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {stats.correct}
                </span>
                <span className="text-base font-medium text-[#57534E]">
                  {' '}
                  / {totalCount}
                </span>
              </div>
              <span className="h-6 w-px bg-[#E7E5E4]" aria-hidden="true" />
              <span className="text-base font-bold text-indigo-700 sm:text-lg">
                {stats.scale10} điểm
              </span>
            </div>
          </div>

          {/* 6-Section Breakdown Chips */}
          <div className="mt-4 border-t border-stone-100 pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
              Điểm từng phần (bấm để xem chi tiết)
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAM_PARTS.map((part) => {
                const pStats = stats.byPart[part.id];
                const isSelected = activePart === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => handleSwitchPart(part.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer tabular-nums ${getScoreTone(pStats.correct, pStats.total)} ${
                      isSelected ? 'ring-2 ring-[#1C1917]/25' : 'hover:opacity-90'
                    }`}
                  >
                    <span>{part.rangeLabel}:</span>
                    <span className="font-bold">
                      {pStats.correct}/{pStats.total}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Review Filter Pills & Actions */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
            <div className="inline-flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `Tất cả (${totalCount})` },
                  { id: 'wrong', label: `Chỉ câu sai (${stats.wrong})` },
                  { id: 'correct', label: `Chỉ câu đúng (${stats.correct})` },
                ] as const
              ).map((opt) => {
                const active = reviewFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setReviewFilter(opt.id)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetExam}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer sm:text-sm"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} />
                <span>Làm lại đề này</span>
              </button>

              <button
                type="button"
                onClick={onBackToTestBank}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:text-sm"
              >
                <span>Về Test Bank</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 6-Section Part Switcher Bar */}
      <nav
        aria-label="Chuyển phần thi (6 phần)"
        className="mb-6 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        <div className="inline-flex min-w-full items-center gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white p-1.5 lg:grid lg:grid-cols-6">
          {EXAM_PARTS.map((part) => {
            const isActive = activePart === part.id;
            const pStats = stats.byPart[part.id];
            const partDone = !isSubmitted && pStats.answered === pStats.total;

            return (
              <button
                key={part.id}
                type="button"
                onClick={() => handleSwitchPart(part.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1917] text-white shadow-xs'
                    : 'text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#1C1917]'
                }`}
              >
                <span className="truncate">
                  <span className="font-semibold">{part.rangeLabel}</span>
                  <span className="opacity-75"> · {part.title}</span>
                </span>
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white/15 text-stone-100'
                      : isSubmitted
                        ? pStats.correct / pStats.total >= 0.8
                          ? 'bg-emerald-50 text-emerald-700'
                          : pStats.correct / pStats.total >= 0.5
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-rose-50 text-rose-700'
                        : partDone
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-stone-100 text-[#57534E]'
                  }`}
                >
                  {isSubmitted
                    ? `${pStats.correct}/${pStats.total}`
                    : `${pStats.answered}/${pStats.total}`}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Section Content */}
      <div className="animate-fade-slide">
        {activePart === 'ad' &&
          renderClozePart(
            exam.part1Ad,
            normalized.adQuestions,
            0,
            'Phần 1A · Câu 1-6',
          )}

        {activePart === 'leaflet' &&
          renderClozePart(
            exam.part1Leaflet,
            normalized.leafletQuestions,
            6,
            'Phần 1B · Câu 7-12',
          )}

        {activePart === 'arrangement' &&
          renderArrangementPart(normalized.arrangementQuestions)}

        {activePart === 'clause' &&
          renderClauseClozePart(
            exam.part3ClauseCloze,
            normalized.clauseQuestions,
          )}

        {activePart === 'reading8' &&
          renderReadingPart(
            'reading8',
            exam.part4Reading8,
            normalized.reading8Questions,
            'Phần 4A · Đọc hiểu 8 câu · Câu 23-30',
          )}

        {activePart === 'reading10' &&
          renderReadingPart(
            'reading10',
            exam.part4Reading10,
            normalized.reading10Questions,
            'Phần 4B · Đọc hiểu 10 câu · Câu 31-40',
          )}
      </div>

      {/* Bottom Part Navigation Footer */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3.5 sm:px-5">
        <button
          type="button"
          disabled={!prevPart}
          onClick={() => prevPart && handleSwitchPart(prevPart.id)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-[#FAF9F6] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.85} />
          <span>{prevPart ? `Phần trước (${prevPart.rangeLabel})` : 'Phần trước'}</span>
        </button>

        <span className="text-xs font-medium text-[#57534E]">
          {EXAM_PARTS[activePartIndex]?.fullLabel}
        </span>

        {nextPart ? (
          <button
            type="button"
            onClick={() => handleSwitchPart(nextPart.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:text-sm"
          >
            <span>Phần tiếp theo ({nextPart.rangeLabel})</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
          </button>
        ) : !isSubmitted ? (
          <button
            type="button"
            onClick={handleRequestSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer sm:text-sm"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Hoàn thành & Nộp bài</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToTestBank}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer sm:text-sm"
          >
            <span>Về Test Bank</span>
          </button>
        )}
      </div>
    </div>
  );
}
