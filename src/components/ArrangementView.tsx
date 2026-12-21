import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  ListOrdered,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ArrangementQuestion,
  ArrangementSubType,
  Difficulty,
  VocabItem,
} from '../types/quiz';
import type { AnswerRecord } from '../hooks/useProgress';
import { CardSwipeStage, useCardInteractive } from './CardSwipeStage';

export type ArrangementSubTypeFilter = 'all' | ArrangementSubType;

interface ArrangementViewProps {
  questions: ArrangementQuestion[];
  answers: Record<string, AnswerRecord>;
  initialSubType?: ArrangementSubTypeFilter;
  initialOnlyWeak?: boolean;
  onRecordAnswer: (
    questionId: string,
    selectedIndex: number,
    isCorrect: boolean,
  ) => void;
  onBackToTestBank: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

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

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

const FILTER_OPTIONS: Array<{
  value: ArrangementSubTypeFilter;
  label: string;
}> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'dialogue-short', label: 'Hội thoại ngắn' },
  { value: 'dialogue-long', label: 'Hội thoại dài' },
  { value: 'letter', label: 'Thư / Email' },
  { value: 'paragraph', label: 'Đoạn văn' },
];

const VOCAB_TOKEN_PATTERN = /(\[\[[^\]]+\]\])/g;

function parseOrderLabels(optionText: string): string[] {
  const matches = optionText.toLowerCase().match(/\b[a-e]\b/g);
  return matches ?? [];
}

function stripVocabMarkup(text: string): string {
  return text.replace(/\[\[([^\]]+)\]\]/g, '$1');
}

interface ArrangementCardProps {
  question: ArrangementQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onSelectOption: (optionIndex: number) => void;
  onRetry: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

function ArrangementCard({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelectOption,
  onRetry,
  onPrev,
  onNext,
}: ArrangementCardProps) {
  const isInteractive = useCardInteractive();
  const [activeVocab, setActiveVocab] = useState<VocabItem | null>(null);

  const isSubmitted = selectedIndex !== null;
  const isCorrect = isSubmitted && selectedIndex === question.correctIndex;

  useEffect(() => {
    setActiveVocab(null);
  }, [question.id]);

  const vocabMaps = useMemo(() => {
    const exact = new Map<string, VocabItem>();
    const lower = new Map<string, VocabItem>();
    for (const item of question.vocab) {
      exact.set(item.match, item);
      lower.set(item.match.toLowerCase(), item);
    }
    return { exact, lower };
  }, [question.vocab]);

  const orderedItems = useMemo(() => {
    const correctOption = question.options[question.correctIndex];
    const labels = parseOrderLabels(correctOption);
    const byLabel = new Map(question.items.map((item) => [item.label, item]));
    const resolved = labels
      .map((label) => byLabel.get(label as typeof question.items[number]['label']))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
    return resolved.length > 0 ? resolved : question.items;
  }, [question]);

  useEffect(() => {
    if (!isInteractive) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === 'Escape' && activeVocab) {
        event.preventDefault();
        setActiveVocab(null);
        return;
      }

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
        if (onPrev) {
          event.preventDefault();
          onPrev();
        }
        return;
      }

      if (event.key === 'ArrowRight') {
        if (onNext) {
          event.preventDefault();
          onNext();
        }
        return;
      }

      if (!isSubmitted) {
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
        const optionIdx = keyMap[key];
        if (optionIdx !== undefined) {
          event.preventDefault();
          onSelectOption(optionIdx);
        }
        return;
      }

      if (event.key === 'Enter' && onNext) {
        const activeEl = document.activeElement;
        const isInteractiveButton =
          activeEl instanceof HTMLButtonElement && !activeEl.disabled;
        const isLink = activeEl instanceof HTMLAnchorElement;
        if (!isInteractiveButton && !isLink) {
          event.preventDefault();
          onNext();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isInteractive,
    isSubmitted,
    activeVocab,
    onSelectOption,
    onPrev,
    onNext,
  ]);

  const handleToggleVocab = (item: VocabItem) => {
    setActiveVocab((current) =>
      current && current.match === item.match ? null : item,
    );
  };

  const renderRichText = (text: string) => {
    const parts = text.split(VOCAB_TOKEN_PATTERN);
    return parts.map((part, idx) => {
      if (!part) return null;
      if (part.startsWith('[[') && part.endsWith(']]')) {
        const surface = part.slice(2, -2);
        const vocabItem =
          vocabMaps.exact.get(surface) ??
          vocabMaps.lower.get(surface.toLowerCase()) ??
          null;

        if (!vocabItem) {
          return <span key={idx}>{surface}</span>;
        }

        const isSelected = activeVocab?.match === vocabItem.match;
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
    });
  };

  return (
    <article className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7">
      {/* Meta & Header Arrows */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${SUBTYPE_STYLES[question.subType]}`}
          >
            {SUBTYPE_LABELS[question.subType]}
          </span>
          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2.5 py-0.5 text-xs text-[#57534E]">
            {question.theme}
          </span>
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[question.difficulty]}`}
          >
            {question.difficulty}
          </span>
          {question.sourceTag && (
            <span className="inline-flex items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
              {question.sourceTag}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {totalQuestions > 1 && (
            <button
              type="button"
              onClick={onPrev}
              disabled={!onPrev}
              aria-label="Câu trước"
              title="Câu trước (←)"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
          <span className="min-w-[4.5rem] text-center text-xs font-medium text-[#57534E] tabular-nums">
            Câu {questionNumber}/{totalQuestions}
          </span>
          {totalQuestions > 1 && (
            <button
              type="button"
              onClick={onNext}
              disabled={!onNext}
              aria-label="Câu tiếp theo"
              title="Câu tiếp theo (→)"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Helper Hints */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
        <span>
          {question.vocab.length > 0
            ? 'Bấm từ gạch chân để xem nghĩa · Sắp xếp thành đoạn hoàn chỉnh'
            : 'Sắp xếp các câu sau theo thứ tự hợp lý nhất'}
        </span>
        {totalQuestions > 1 && (
          <span className="hidden text-[11px] text-stone-400 sm:inline">
            Phím 1-4 / A-D chọn đáp án · ← / → chuyển câu
          </span>
        )}
      </div>

      {/* Shuffled Lines Container */}
      <div className="mb-5 rounded-xl border border-[#E7E5E4]/90 bg-[#FAF9F6] p-4 sm:p-5">
        {question.opening && (
          <p className="mb-3 font-serif text-[16px] font-medium italic text-[#1C1917] sm:text-[17px]">
            {question.opening}
          </p>
        )}

        <ol className="space-y-2.5">
          {question.items.map((item) => (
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
                <span>{renderRichText(item.text)}</span>
              </div>
            </li>
          ))}
        </ol>

        {question.closing && (
          <p className="mt-3 font-serif text-[16px] font-medium italic text-[#1C1917] sm:text-[17px]">
            {question.closing}
          </p>
        )}

        {activeVocab && (
          <div
            role="region"
            aria-label={`Nghĩa từ ${activeVocab.lemma}`}
            className="mt-4 rounded-xl border border-teal-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_-4px_rgba(15,118,110,0.12)] animate-fade-slide"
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
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-[#1C1917] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4 Sequence Options */}
      <div
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
        role="group"
        aria-label="Các phương án thứ tự"
      >
        {question.options.map((option, idx) => {
          const isThisSelected = selectedIndex === idx;
          const isThisCorrect = idx === question.correctIndex;

          let cardClass =
            'border-[#E7E5E4] bg-white text-[#1C1917] hover:border-stone-400 hover:bg-[#FAF9F6] cursor-pointer';
          let badgeClass =
            'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] group-hover:border-stone-300 group-hover:text-[#1C1917]';

          if (isSubmitted) {
            if (isThisCorrect) {
              cardClass =
                'border-emerald-300 bg-emerald-50/75 text-emerald-950 cursor-default';
              badgeClass = 'border-emerald-300 bg-emerald-600 text-white';
            } else if (isThisSelected) {
              cardClass =
                'border-rose-300 bg-rose-50/75 text-rose-950 cursor-default';
              badgeClass = 'border-rose-300 bg-rose-600 text-white';
            } else {
              cardClass =
                'border-[#E7E5E4]/80 bg-white text-stone-400 opacity-65 cursor-default';
              badgeClass = 'border-[#E7E5E4] bg-stone-50 text-stone-400';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isSubmitted}
              onClick={() => onSelectOption(idx)}
              className={`group flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${cardClass}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors ${badgeClass}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="font-mono text-[15px] font-semibold tracking-wide">
                  {option}
                </span>
              </div>

              {isSubmitted && isThisCorrect && (
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-emerald-600"
                  strokeWidth={2}
                />
              )}
              {isSubmitted && isThisSelected && !isThisCorrect && (
                <XCircle
                  className="h-5 w-5 shrink-0 text-rose-600"
                  strokeWidth={2}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Post-Answer Feedback + Assembled Order Preview */}
      {isSubmitted && (
        <section
          aria-label="Giải thích đáp án"
          className={`mt-6 rounded-xl border p-4 sm:p-5 animate-fade-slide ${
            isCorrect
              ? 'border-emerald-200/80 bg-emerald-50/35'
              : 'border-rose-200/80 bg-rose-50/30'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600"
                  strokeWidth={2}
                />
              ) : (
                <XCircle className="h-4 w-4 text-rose-600" strokeWidth={2} />
              )}
              <h3
                className={`text-sm font-semibold ${
                  isCorrect ? 'text-emerald-800' : 'text-rose-800'
                }`}
              >
                {isCorrect
                  ? 'Chính xác'
                  : `Chưa đúng · Đáp án đúng là ${OPTION_LETTERS[question.correctIndex]} (${question.options[question.correctIndex]})`}
              </h3>
            </div>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1 text-xs font-medium text-[#57534E] transition-colors hover:border-stone-300 hover:text-[#1C1917] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span>Làm lại câu này</span>
            </button>
          </div>

          {/* Assembled Correct Sequence Preview */}
          <div className="mt-4 rounded-xl border border-[#E7E5E4] bg-white p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Thứ tự hoàn chỉnh
              </p>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-800">
                {question.options[question.correctIndex]}
              </span>
            </div>

            {question.opening && (
              <p className="mb-2 font-serif text-[15px] italic text-[#1C1917]">
                {question.opening}
              </p>
            )}

            <div className="space-y-1.5">
              {orderedItems.map((item, idx) => (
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

            {question.closing && (
              <p className="mt-2 font-serif text-[15px] italic text-[#1C1917]">
                {question.closing}
              </p>
            )}
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#1C1917] sm:text-[15px]">
            {question.explanation}
          </p>

          {question.distractorNotes && (
            <div className="mt-3 rounded-lg border border-amber-200/70 bg-amber-50/60 px-3.5 py-2.5 text-sm leading-relaxed text-[#1C1917]">
              <span className="font-semibold text-amber-900">Lưu ý bẫy: </span>
              <span>{question.distractorNotes}</span>
            </div>
          )}

          {question.vocab.length > 0 && (
            <div className="mt-4 border-t border-[#E7E5E4]/80 pt-3.5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Từ vựng trong đoạn
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {question.vocab.map((item, idx) => (
                  <li
                    key={`${item.match}-${idx}`}
                    className="rounded-lg border border-[#E7E5E4]/80 bg-white px-3 py-2 text-xs leading-relaxed"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-semibold text-[#1C1917]">
                        {item.lemma}
                      </span>
                      <span className="text-teal-700">({item.pos})</span>
                      <span className="font-mono text-[11px] text-[#57534E]">
                        {item.ipa}
                      </span>
                      <span className="text-[#1C1917]">: {item.meaning}</span>
                    </div>
                    {item.note && (
                      <p className="mt-0.5 text-[11px] text-[#57534E]">
                        {item.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

export function ArrangementView({
  questions,
  answers,
  initialSubType = 'all',
  initialOnlyWeak = false,
  onRecordAnswer,
  onBackToTestBank,
}: ArrangementViewProps) {
  const [subTypeFilter, setSubTypeFilter] =
    useState<ArrangementSubTypeFilter>(initialSubType);
  const [onlyWeak, setOnlyWeak] = useState<boolean>(initialOnlyWeak);
  // Snapshot weak IDs so answering a question does not remove it mid-review
  const [weakSnapshotIds, setWeakSnapshotIds] = useState<Set<string>>(() => {
    const ids = new Set<string>();
    for (const q of questions) {
      const rec = answers[q.id];
      if (!rec || !rec.isCorrect) {
        ids.add(q.id);
      }
    }
    return ids;
  });
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [retryingIds, setRetryingIds] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (subTypeFilter !== 'all' && q.subType !== subTypeFilter) return false;
      if (onlyWeak && !weakSnapshotIds.has(q.id)) return false;
      return true;
    });
  }, [questions, subTypeFilter, onlyWeak, weakSnapshotIds]);

  const countsByFilter = useMemo(() => {
    const counts: Record<ArrangementSubTypeFilter, number> = {
      all: questions.length,
      'dialogue-short': 0,
      'dialogue-long': 0,
      letter: 0,
      paragraph: 0,
    };
    for (const q of questions) {
      counts[q.subType] += 1;
    }
    return counts;
  }, [questions]);

  const overallStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of questions) {
      const rec = answers[q.id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) correct += 1;
      }
    }
    return { answered, correct };
  }, [questions, answers]);

  const handleSelectFilter = (nextFilter: ArrangementSubTypeFilter) => {
    setSubTypeFilter(nextFilter);
    setCurrentIndex(0);
  };

  const handleToggleOnlyWeak = () => {
    if (!onlyWeak) {
      const snapshot = new Set<string>();
      for (const q of questions) {
        const rec = answers[q.id];
        if (!rec || !rec.isCorrect) {
          snapshot.add(q.id);
        }
      }
      setWeakSnapshotIds(snapshot);
      setOnlyWeak(true);
    } else {
      setOnlyWeak(false);
    }
    setCurrentIndex(0);
  };

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <section className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-14 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
            <ListOrdered className="h-5 w-5" strokeWidth={1.8} />
          </div>
          <h1 className="text-lg font-bold text-[#1C1917]">
            Chưa có câu hỏi Sắp xếp (Phần 2)
          </h1>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Bộ câu hỏi sắp xếp hội thoại, thư và đoạn văn chuẩn THPT QG
            2025-2026 sẽ hiển thị tại đây ngay khi dữ liệu sẵn sàng.
          </p>
          <button
            type="button"
            onClick={onBackToTestBank}
            className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
          >
            <span>Về Test Bank</span>
          </button>
        </section>
      </div>
    );
  }

  const totalCount = filteredQuestions.length;
  const safeIndex = totalCount > 0 ? Math.min(currentIndex, totalCount - 1) : 0;
  const activeQuestion = filteredQuestions[safeIndex];
  const savedRecord = activeQuestion ? answers[activeQuestion.id] : undefined;
  const isRetrying = activeQuestion
    ? Boolean(retryingIds[activeQuestion.id])
    : false;
  const displayedSelectedIndex =
    !isRetrying && savedRecord ? savedRecord.selectedIndex : null;

  const handleSelectOption = (optionIndex: number) => {
    if (!activeQuestion) return;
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
    if (!activeQuestion) return;
    setRetryingIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
  };

  const handlePrev = () => {
    if (safeIndex > 0) setCurrentIndex(safeIndex - 1);
  };

  const handleNext = () => {
    if (safeIndex < totalCount - 1) setCurrentIndex(safeIndex + 1);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#57534E]">
            THPT QG 2025-2026 · Câu 13-17
          </p>
          <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
            Phần 2 · Sắp xếp hội thoại, thư & đoạn văn
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E] tabular-nums">
            Đã làm {overallStats.answered}/{questions.length}
          </span>
          {overallStats.answered > 0 && (
            <span className="rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 tabular-nums">
              Đúng {overallStats.correct}/{overallStats.answered}
            </span>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = subTypeFilter === opt.value;
            const count = countsByFilter[opt.value];
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectFilter(opt.value)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1C1917] bg-[#1C1917] text-white'
                    : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-stone-300' : 'text-stone-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleToggleOnlyWeak}
          aria-pressed={onlyWeak}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
            onlyWeak
              ? 'border-amber-300 bg-amber-50 text-amber-900'
              : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
          }`}
        >
          <Filter className="h-3 w-3" strokeWidth={2} />
          <span>Chưa làm / sai</span>
        </button>
      </div>

      {totalCount === 0 ? (
        <section className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
          <p className="text-base font-semibold text-[#1C1917]">
            Không có câu nào khớp bộ lọc hiện tại
          </p>
          <p className="mt-1 text-sm text-[#57534E]">
            Thanh có thể đã hoàn thành đúng hết nhóm này hoặc chọn bộ lọc khác.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubTypeFilter('all');
              setOnlyWeak(false);
              setCurrentIndex(0);
            }}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
          >
            Xem tất cả câu hỏi
          </button>
        </section>
      ) : (
        <>
          {/* Numbered Stepper */}
          {totalCount > 1 && (
            <nav
              aria-label="Danh sách câu sắp xếp"
              className="mb-5 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3"
            >
              {filteredQuestions.map((q, idx) => {
                const rec = answers[q.id];
                const isActive = idx === safeIndex;
                const isStepRetrying = Boolean(retryingIds[q.id]);

                let btnClass =
                  'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-400 hover:text-[#1C1917]';

                if (rec && !isStepRetrying) {
                  btnClass = rec.isCorrect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-300'
                    : 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300';
                }

                if (isActive) {
                  btnClass =
                    rec && !isStepRetrying
                      ? rec.isCorrect
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                        : 'border-rose-600 bg-rose-600 text-white shadow-xs'
                      : 'border-[#1C1917] bg-[#1C1917] text-white shadow-xs';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`Câu ${idx + 1}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Card Swipe Stage */}
          <CardSwipeStage
            cardKey={activeQuestion.id}
            index={safeIndex}
            hasStack={totalCount > 1}
            onSwipePrev={safeIndex > 0 ? handlePrev : undefined}
            onSwipeNext={safeIndex < totalCount - 1 ? handleNext : undefined}
          >
            <ArrangementCard
              question={activeQuestion}
              questionNumber={safeIndex + 1}
              totalQuestions={totalCount}
              selectedIndex={displayedSelectedIndex}
              onSelectOption={handleSelectOption}
              onRetry={handleRetryCurrent}
              onPrev={safeIndex > 0 ? handlePrev : undefined}
              onNext={safeIndex < totalCount - 1 ? handleNext : undefined}
            />
          </CardSwipeStage>

          {/* Bottom Nav */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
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

              {safeIndex < totalCount - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToTestBank}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 cursor-pointer"
                >
                  <span>Về Test Bank</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
