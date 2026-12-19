import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ClipboardList, RotateCcw } from 'lucide-react';
import type { Topic, TopicAccent } from '../types/quiz';
import type { AnswerRecord } from '../hooks/useProgress';

interface TopicGridProps {
  topics: Topic[];
  answers: Record<string, AnswerRecord>;
  onSelectTopic: (topicId: string) => void;
  onOpenTestBank: () => void;
  onResetAll: () => void;
}

const ACCENT_STYLES: Record<
  TopicAccent,
  { pill: string; bar: string; borderHover: string }
> = {
  indigo: {
    pill: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
    bar: 'bg-indigo-500',
    borderHover: 'hover:border-indigo-300/80',
  },
  teal: {
    pill: 'bg-teal-50 text-teal-700 border-teal-200/70',
    bar: 'bg-teal-500',
    borderHover: 'hover:border-teal-300/80',
  },
  amber: {
    pill: 'bg-amber-50 text-amber-800 border-amber-200/70',
    bar: 'bg-amber-500',
    borderHover: 'hover:border-amber-300/80',
  },
  rose: {
    pill: 'bg-rose-50 text-rose-700 border-rose-200/70',
    bar: 'bg-rose-500',
    borderHover: 'hover:border-rose-300/80',
  },
  emerald: {
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    bar: 'bg-emerald-500',
    borderHover: 'hover:border-emerald-300/80',
  },
  sky: {
    pill: 'bg-sky-50 text-sky-700 border-sky-200/70',
    bar: 'bg-sky-500',
    borderHover: 'hover:border-sky-300/80',
  },
  violet: {
    pill: 'bg-violet-50 text-violet-700 border-violet-200/70',
    bar: 'bg-violet-500',
    borderHover: 'hover:border-violet-300/80',
  },
};

export function TopicGrid({
  topics,
  answers,
  onSelectTopic,
  onOpenTestBank,
  onResetAll,
}: TopicGridProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const coreTopics = useMemo(
    () => topics.filter((t) => t.category !== 'extended'),
    [topics],
  );
  const extendedTopics = useMemo(
    () => topics.filter((t) => t.category === 'extended'),
    [topics],
  );

  const handleConfirmReset = () => {
    onResetAll();
    setConfirmingReset(false);
  };

  const renderTopicCard = (topic: Topic) => {
    const accent = ACCENT_STYLES[topic.accent];
    const total = topic.questions.length;
    let answered = 0;
    let correct = 0;

    for (const q of topic.questions) {
      const rec = answers[q.id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) correct += 1;
      }
    }

    const progressPct = total > 0 ? Math.round((answered / total) * 100) : 0;
    const accuracyPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const orderLabel = String(topic.order).padStart(2, '0');

    return (
      <button
        key={topic.id}
        type="button"
        onClick={() => onSelectTopic(topic.id)}
        className={`group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer ${accent.borderHover}`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${accent.pill}`}
            >
              {orderLabel}
            </span>
            <ArrowRight
              className="h-4 w-4 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
              strokeWidth={1.8}
            />
          </div>

          <h2 className="mt-3.5 text-[17px] font-semibold leading-snug text-[#1C1917]">
            {topic.title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
            {topic.subtitle}
          </p>
        </div>

        <div className="mt-5 border-t border-stone-100 pt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
            <div
              className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#57534E] tabular-nums">
              {answered}/{total} câu
            </span>

            {answered > 0 && (
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 font-medium tabular-nums ${
                  accuracyPct >= 80
                    ? 'bg-emerald-50 text-emerald-700'
                    : accuracyPct >= 50
                      ? 'bg-amber-50 text-amber-800'
                      : 'bg-rose-50 text-rose-700'
                }`}
              >
                Đúng {accuracyPct}%
              </span>
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 inline-flex items-center rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E]">
            Chào Thanh · Lộ trình ôn thi THPT QG
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-[32px] sm:leading-tight">
            12 chuyên đề ngữ pháp THPT QG
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
            Lý thuyết ngắn → khởi động 1 câu → ngữ cảnh 3-4 câu kèm từ vựng.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenTestBank}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1917] shadow-[0_1px_2px_rgba(28,25,23,0.04)] transition-colors hover:border-stone-300 hover:bg-stone-50 cursor-pointer sm:self-auto"
        >
          <ClipboardList className="h-4 w-4 text-[#57534E]" strokeWidth={1.85} />
          <span>Mở Test Bank</span>
          <ArrowRight className="h-4 w-4 text-stone-400" strokeWidth={1.85} />
        </button>
      </section>

      {topics.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-14 text-center">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
            <BookOpen className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <p className="text-[15px] font-medium text-[#1C1917]">
            Chưa có chủ đề nào được tải
          </p>
          <p className="mt-1 text-sm text-[#57534E]">
            Nội dung các chuyên đề ngữ pháp sẽ sớm xuất hiện tại đây.
          </p>
        </div>
      ) : (
        <div className="space-y-9 sm:space-y-11">
          {coreTopics.length > 0 && (
            <section aria-labelledby="core-topics-heading">
              <div className="mb-4 flex items-center gap-3">
                <h2
                  id="core-topics-heading"
                  className="text-xs font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  7 chuyên đề trọng tâm
                </h2>
                <span className="h-px flex-1 bg-[#E7E5E4]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                {coreTopics.map(renderTopicCard)}
              </div>
            </section>
          )}

          {extendedTopics.length > 0 && (
            <section aria-labelledby="extended-topics-heading">
              <div className="mb-4 flex items-center gap-3">
                <h2
                  id="extended-topics-heading"
                  className="text-xs font-semibold uppercase tracking-wider text-[#57534E]"
                >
                  5 chuyên đề mở rộng THPT QG
                </h2>
                <span className="h-px flex-1 bg-[#E7E5E4]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                {extendedTopics.map(renderTopicCard)}
              </div>
            </section>
          )}
        </div>
      )}

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E5E4] pt-6 text-xs text-[#57534E]">
        <p>Tiến độ làm bài được lưu tự động trên trình duyệt này.</p>

        <div className="flex items-center gap-2">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-[#57534E] transition-colors hover:bg-stone-100 hover:text-rose-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Đặt lại tiến độ</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 animate-fade-slide">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 font-medium text-rose-700 transition-colors hover:bg-rose-100 cursor-pointer"
              >
                Xác nhận xóa?
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1.5 font-medium text-[#57534E] transition-colors hover:bg-stone-50 cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
