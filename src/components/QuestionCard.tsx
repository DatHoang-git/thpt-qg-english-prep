import { useEffect, type ReactNode } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Difficulty, Question } from '../types/quiz';
import { PassageText } from './PassageText';
import { useCardInteractive } from './CardSwipeStage';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedIndex: number | null;
  onSelectOption: (optionIndex: number) => void;
  onRetry: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onFinish?: () => void;
  topicLabel?: string;
  extraFooterAction?: ReactNode;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  'Nhận biết': 'bg-stone-100 text-stone-700',
  'Thông hiểu': 'bg-sky-50 text-sky-800',
  'Vận dụng': 'bg-amber-50 text-amber-800',
  'Vận dụng cao': 'bg-rose-50 text-rose-800',
};

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedIndex,
  onSelectOption,
  onRetry,
  onPrev,
  onNext,
  onFinish,
  topicLabel,
  extraFooterAction,
}: QuestionCardProps) {
  const isInteractive = useCardInteractive();
  const isSubmitted = selectedIndex !== null;
  const isCorrect = isSubmitted && selectedIndex === question.correctIndex;

  useEffect(() => {
    if (!isInteractive) return;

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

      const advance = onNext ?? onFinish;
      if (!advance) return;

      if (event.key === 'Enter') {
        const activeEl = document.activeElement;
        const isInteractiveButton =
          activeEl instanceof HTMLButtonElement && !activeEl.disabled;
        const isLink = activeEl instanceof HTMLAnchorElement;
        if (!isInteractiveButton && !isLink) {
          event.preventDefault();
          advance();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInteractive, isSubmitted, onSelectOption, onPrev, onNext, onFinish]);

  const levelLabel =
    question.level === 'warmup' ? 'Khởi động · 1 câu' : 'Ngữ cảnh · 3-4 câu';

  return (
    <article className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {topicLabel && (
            <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-0.5 text-xs font-semibold text-[#1C1917]">
              {topicLabel}
            </span>
          )}
          <span className="inline-flex items-center rounded-md bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-[#1C1917]">
            {levelLabel}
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
            <span className="inline-flex items-center rounded-md border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-xs font-medium text-indigo-800">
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

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
        <span>
          {question.vocab.length > 0 ? 'Bấm từ gạch chân để xem nghĩa' : ''}
        </span>
        {totalQuestions > 1 && (
          <span className="hidden text-[11px] text-stone-400 sm:inline">
            Phím 1-4 / A-D chọn đáp án · ← / → chuyển câu
          </span>
        )}
      </div>

      <div className="mb-6">
        <PassageText
          passage={question.passage}
          vocab={question.vocab}
          options={question.options}
          selectedIndex={selectedIndex}
          correctIndex={question.correctIndex}
          isSubmitted={isSubmitted}
        />
      </div>

      <div className="space-y-2.5" role="group" aria-label="Các phương án trả lời">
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
                <span className="text-[15px] font-medium leading-snug">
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
                  : `Chưa đúng · Đáp án đúng là ${OPTION_LETTERS[question.correctIndex]}`}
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

          {extraFooterAction && <div className="mt-3">{extraFooterAction}</div>}

          <p className="mt-3 text-sm leading-relaxed text-[#1C1917] sm:text-[15px]">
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
