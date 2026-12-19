import { AlertTriangle, BookMarked, ChevronDown } from 'lucide-react';
import type { TopicAccent, TopicTheory } from '../types/quiz';

interface TheoryCardProps {
  theory: TopicTheory;
  accent: TopicAccent;
  isOpen: boolean;
  onToggle: () => void;
}

const FORMULA_ACCENT: Record<TopicAccent, string> = {
  indigo: 'bg-indigo-50 text-indigo-800 border-indigo-200/70',
  teal: 'bg-teal-50 text-teal-800 border-teal-200/70',
  amber: 'bg-amber-50 text-amber-900 border-amber-200/70',
  rose: 'bg-rose-50 text-rose-800 border-rose-200/70',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/70',
  sky: 'bg-sky-50 text-sky-800 border-sky-200/70',
  violet: 'bg-violet-50 text-violet-800 border-violet-200/70',
};

export function TheoryCard({
  theory,
  accent,
  isOpen,
  onToggle,
}: TheoryCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-stone-50/70 cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <BookMarked className="h-4 w-4 text-[#57534E]" strokeWidth={1.8} />
          <span className="text-sm font-semibold text-[#1C1917]">
            Lý thuyết ngắn
          </span>
          <span className="text-xs text-[#57534E]">
            · {theory.rules.length} công thức
          </span>
        </div>

        <ChevronDown
          className={`h-4 w-4 text-[#57534E] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={1.85}
        />
      </button>

      {isOpen && (
        <div className="border-t border-[#E7E5E4] px-5 py-4 sm:px-6 sm:py-5 animate-fade-slide">
          <p className="text-sm leading-relaxed text-[#57534E]">
            {theory.summary}
          </p>

          {theory.rules.length > 0 && (
            <div className="mt-4 space-y-2.5">
              {theory.rules.map((rule, idx) => (
                <div
                  key={`${rule.formula}-${idx}`}
                  className="rounded-xl border border-[#E7E5E4]/80 bg-[#FAF9F6] px-4 py-3"
                >
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-semibold sm:text-[13px] ${FORMULA_ACCENT[accent]}`}
                  >
                    {rule.formula}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1917]">
                    {rule.explanation}
                  </p>
                  <p className="mt-1.5 font-serif text-[15px] italic leading-relaxed text-[#57534E]">
                    {rule.example}
                  </p>
                </div>
              ))}
            </div>
          )}

          {theory.traps.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 px-4 py-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-700" strokeWidth={2} />
                <span>Bẫy hay gặp</span>
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-amber-950">
                {theory.traps.map((item, idx) => (
                  <li key={`${item.trap}-${idx}`} className="flex flex-wrap gap-x-1.5">
                    <span className="font-medium text-amber-950">{item.trap}</span>
                    <span className="text-amber-700" aria-hidden="true">
                      →
                    </span>
                    <span className="text-[#1C1917]">{item.fix}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
