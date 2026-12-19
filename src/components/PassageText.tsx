import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { VocabItem } from '../types/quiz';

interface PassageTextProps {
  passage: string;
  vocab: VocabItem[];
  options: [string, string, string, string];
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  isSubmitted: boolean;
}

type Segment =
  | { type: 'text'; content: string }
  | { type: 'blank' }
  | { type: 'vocab'; surface: string; item: VocabItem | null };

const TOKEN_PATTERN = /(\[\[[^\]]+\]\]|______)/g;

export function PassageText({
  passage,
  vocab,
  options,
  selectedIndex,
  correctIndex,
  isSubmitted,
}: PassageTextProps) {
  const [activeVocab, setActiveVocab] = useState<VocabItem | null>(null);

  useEffect(() => {
    setActiveVocab(null);
  }, [passage]);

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

  const segments = useMemo<Segment[]>(() => {
    const exactMap = new Map<string, VocabItem>();
    const lowerMap = new Map<string, VocabItem>();
    for (const item of vocab) {
      exactMap.set(item.match, item);
      lowerMap.set(item.match.toLowerCase(), item);
    }

    const parts = passage.split(TOKEN_PATTERN);
    const result: Segment[] = [];

    for (const part of parts) {
      if (!part) continue;
      if (part === '______') {
        result.push({ type: 'blank' });
      } else if (part.startsWith('[[') && part.endsWith(']]')) {
        const surface = part.slice(2, -2);
        const matched =
          exactMap.get(surface) ?? lowerMap.get(surface.toLowerCase()) ?? null;
        result.push({ type: 'vocab', surface, item: matched });
      } else {
        result.push({ type: 'text', content: part });
      }
    }

    return result;
  }, [passage, vocab]);

  const handleToggleVocab = (item: VocabItem) => {
    setActiveVocab((current) =>
      current && current.match === item.match ? null : item,
    );
  };

  const renderBlank = (key: string) => {
    if (!isSubmitted || selectedIndex === null) {
      return (
        <span
          key={key}
          className="mx-1 inline-flex min-w-[4.75rem] items-center justify-center rounded-md border border-dashed border-stone-400/90 bg-stone-100/80 px-2.5 py-0.5 align-baseline font-sans text-sm font-medium tracking-wider text-stone-400 select-none"
          aria-label="Chỗ trống cần điền"
        >
          ______
        </span>
      );
    }

    const isCorrect = selectedIndex === correctIndex;
    const chosenText = options[selectedIndex];
    const correctText = options[correctIndex];

    if (isCorrect) {
      return (
        <span
          key={key}
          className="mx-1 inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 align-baseline font-sans text-[15px] font-semibold text-emerald-800"
        >
          {correctText}
        </span>
      );
    }

    return (
      <span key={key} className="mx-1 inline-flex flex-wrap items-baseline gap-1 align-baseline">
        <span className="inline-flex items-center rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-sans text-[14px] font-medium text-rose-700 line-through decoration-rose-400">
          {chosenText}
        </span>
        <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-sans text-[15px] font-semibold text-emerald-800">
          {correctText}
        </span>
      </span>
    );
  };

  return (
    <div>
      <p className="font-serif text-[17px] leading-[1.85] text-[#1C1917] sm:text-[18.5px]">
        {segments.map((segment, index) => {
          if (segment.type === 'text') {
            return <span key={index}>{segment.content}</span>;
          }

          if (segment.type === 'blank') {
            return renderBlank(`blank-${index}`);
          }

          if (!segment.item) {
            return <span key={index}>{segment.surface}</span>;
          }

          const isSelected = activeVocab?.match === segment.item.match;
          const vocabItem = segment.item;

          return (
            <button
              key={index}
              type="button"
              onClick={() => handleToggleVocab(vocabItem)}
              aria-pressed={isSelected}
              className={`inline cursor-pointer rounded px-0.5 -mx-0.5 font-serif text-inherit underline decoration-[1.5px] underline-offset-4 transition-colors ${
                isSelected
                  ? 'bg-teal-100/90 text-teal-950 decoration-solid decoration-teal-600'
                  : 'decoration-dotted decoration-teal-600/75 hover:bg-teal-50 hover:text-teal-950'
              }`}
            >
              {segment.surface}
            </button>
          );
        })}
      </p>

      {activeVocab && (
        <div
          role="region"
          aria-label={`Nghĩa từ ${activeVocab.lemma}`}
          className="mt-4 rounded-xl border border-teal-200/80 bg-[#FAF9F6] px-4 py-3 shadow-[0_2px_10px_-4px_rgba(15,118,110,0.12)] animate-fade-slide"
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
    </div>
  );
}
