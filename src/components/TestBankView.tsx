import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  History,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  ClozeGenre,
  ClozeTest,
  Difficulty,
  Question,
  Topic,
} from '../types/quiz';
import type {
  AnswerRecord,
  ClozeScoreRecord,
  MixHistoryEntry,
} from '../hooks/useProgress';

interface TestBankViewProps {
  topics: Topic[];
  allQuestions: Question[];
  clozeTests: ClozeTest[];
  answers: Record<string, AnswerRecord>;
  mistakeIds: string[];
  clozeScores: Record<string, ClozeScoreRecord>;
  mixHistory: MixHistoryEntry[];
  onStartMixExam: (config: {
    questions: Question[];
    timeLimitMinutes: number | null;
    label: string;
  }) => void;
  onOpenClozeTest: (testId: string) => void;
}

type DifficultyFilter = 'Tất cả' | Exclude<Difficulty, 'Nhận biết'>;

const QUESTION_COUNTS = [10, 20, 30, 40] as const;
const DIFFICULTY_OPTIONS: DifficultyFilter[] = [
  'Tất cả',
  'Thông hiểu',
  'Vận dụng',
  'Vận dụng cao',
];
const TIME_OPTIONS: Array<{ value: number | null; label: string }> = [
  { value: null, label: 'Không giới hạn' },
  { value: 15, label: '15 phút' },
  { value: 25, label: '25 phút' },
  { value: 40, label: '40 phút' },
];

const GENRE_STYLES: Record<ClozeGenre, string> = {
  Leaflet: 'border-emerald-200/80 bg-emerald-50 text-emerald-800',
  Advertisement: 'border-amber-200/80 bg-amber-50 text-amber-800',
  'Public Notice': 'border-sky-200/80 bg-sky-50 text-sky-800',
  'Short Report': 'border-violet-200/80 bg-violet-50 text-violet-800',
};

function fisherYatesShuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatHistoryDate(timestamp: number): string {
  const date = new Date(timestamp);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${dd}/${mm} · ${hh}:${min}`;
}

export function TestBankView({
  topics,
  allQuestions,
  clozeTests,
  answers,
  mistakeIds,
  clozeScores,
  mixHistory,
  onStartMixExam,
  onOpenClozeTest,
}: TestBankViewProps) {
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Tất cả');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number | null>(25);
  const [prioritizeWeak, setPrioritizeWeak] = useState<boolean>(true);
  const [selectedTopicIds, setSelectedTopicIds] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );

  const allSelected =
    topics.length > 0 && selectedTopicIds.size === topics.length;

  const matchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (!selectedTopicIds.has(q.topicId)) return false;
      if (difficulty !== 'Tất cả' && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [allQuestions, selectedTopicIds, difficulty]);

  const effectiveCount = Math.min(questionCount, matchingPool.length);

  const handleToggleAllTopics = () => {
    if (allSelected) {
      setSelectedTopicIds(new Set());
    } else {
      setSelectedTopicIds(new Set(topics.map((t) => t.id)));
    }
  };

  const handleToggleTopic = (topicId: string) => {
    setSelectedTopicIds((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  };

  const handleStartExam = () => {
    if (matchingPool.length === 0) return;

    let selectedQuestions: Question[];
    if (prioritizeWeak) {
      const mistakeSet = new Set(mistakeIds);
      const bucketMistakes: Question[] = [];
      const bucketUnanswered: Question[] = [];
      const bucketMastered: Question[] = [];

      for (const q of matchingPool) {
        if (mistakeSet.has(q.id)) {
          bucketMistakes.push(q);
        } else if (!answers[q.id]) {
          bucketUnanswered.push(q);
        } else {
          bucketMastered.push(q);
        }
      }

      const prioritized = [
        ...fisherYatesShuffle(bucketMistakes),
        ...fisherYatesShuffle(bucketUnanswered),
        ...fisherYatesShuffle(bucketMastered),
      ].slice(0, effectiveCount);

      selectedQuestions = fisherYatesShuffle(prioritized);
    } else {
      selectedQuestions = fisherYatesShuffle(matchingPool).slice(
        0,
        effectiveCount,
      );
    }

    let topicPart: string;
    if (allSelected) {
      topicPart = `Tất cả ${topics.length} chủ đề`;
    } else if (selectedTopicIds.size === 1) {
      const singleTopic = topics.find((t) => selectedTopicIds.has(t.id));
      topicPart = singleTopic ? singleTopic.shortTitle : '1 chuyên đề';
    } else {
      topicPart = `${selectedTopicIds.size} chuyên đề`;
    }

    const label =
      difficulty === 'Tất cả'
        ? `Đề trộn · ${topicPart}`
        : `Đề trộn · ${topicPart} · ${difficulty}`;

    onStartMixExam({
      questions: selectedQuestions,
      timeLimitMinutes,
      label,
    });
  };

  const recentMixHistory = mixHistory.slice(0, 5);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="mb-8 max-w-2xl">
        <p className="mb-2 inline-flex items-center rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E]">
          Phòng luyện đề của Thanh
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-[32px] sm:leading-tight">
          Test Bank THPT QG
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
          Tạo đề trộn ngẫu nhiên từ ngân hàng câu hỏi hoặc luyện 10 đề đọc điền
          khuyết chuẩn cấu trúc 2025-2026.
        </p>
      </section>

      {/* Section A: Random Mix Exam Builder */}
      <section aria-labelledby="mix-builder-heading" className="mb-10">
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100 text-[#1C1917]">
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.85} />
              </span>
              <div>
                <h2
                  id="mix-builder-heading"
                  className="text-base font-semibold text-[#1C1917] sm:text-[17px]"
                >
                  Tạo đề trộn ngẫu nhiên
                </h2>
                <p className="text-xs text-[#57534E]">
                  Luyện tập có bấm giờ và chấm điểm theo thang 10 THPT QG.
                </p>
              </div>
            </div>

            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tabular-nums ${
                matchingPool.length === 0
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#1C1917]'
              }`}
            >
              Khả dụng: {matchingPool.length} câu
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Số câu */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Số câu
              </p>
              <div className="inline-flex flex-wrap gap-1.5">
                {QUESTION_COUNTS.map((count) => {
                  const active = questionCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setQuestionCount(count)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                      }`}
                    >
                      {count} câu
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Độ khó */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Độ khó
              </p>
              <div className="inline-flex flex-wrap gap-1.5">
                {DIFFICULTY_OPTIONS.map((opt) => {
                  const active = difficulty === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDifficulty(opt)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1C1917] bg-[#1C1917] text-white'
                          : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thời gian */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Thời gian
              </p>
              <div className="inline-flex flex-wrap gap-1.5">
                {TIME_OPTIONS.map((opt) => {
                  const active = timeLimitMinutes === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setTimeLimitMinutes(opt.value)}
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
            </div>

            {/* Ưu tiên câu yếu */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Chế độ chọn câu
              </p>
              <button
                type="button"
                role="switch"
                aria-checked={prioritizeWeak}
                onClick={() => setPrioritizeWeak((prev) => !prev)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-left transition-colors cursor-pointer ${
                  prioritizeWeak
                    ? 'border-indigo-200 bg-indigo-50/60 text-[#1C1917]'
                    : 'border-[#E7E5E4] bg-[#FAF9F6] text-[#57534E]'
                }`}
              >
                <span className="text-xs font-medium leading-snug">
                  Ưu tiên câu chưa làm & hay sai
                </span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    prioritizeWeak ? 'bg-[#1C1917]' : 'bg-stone-300'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                      prioritizeWeak ? 'translate-x-4.5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Phạm vi chuyên đề */}
          <div className="mt-5 border-t border-stone-100 pt-5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                Phạm vi chuyên đề ({selectedTopicIds.size}/{topics.length})
              </p>
              <button
                type="button"
                onClick={handleToggleAllTopics}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  allSelected
                    ? 'border-[#1C1917] bg-[#1C1917] text-white'
                    : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                }`}
              >
                {allSelected && <Check className="h-3 w-3" strokeWidth={2.3} />}
                <span>Tất cả {topics.length} chủ đề</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {topics.map((topic) => {
                const selected = selectedTopicIds.has(topic.id);
                const orderLabel = String(topic.order).padStart(2, '0');
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleToggleTopic(topic.id)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'border-stone-400 bg-stone-100 text-[#1C1917]'
                        : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-[#57534E] tabular-nums">
                      {orderLabel}
                    </span>
                    <span>{topic.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
            <p className="text-xs text-[#57534E]">
              {matchingPool.length === 0
                ? 'Hãy chọn ít nhất 1 chuyên đề hoặc nới rộng bộ lọc độ khó.'
                : matchingPool.length < questionCount
                  ? `Bộ lọc hiện có ${matchingPool.length} câu, đề sẽ tự động lấy ${matchingPool.length} câu.`
                  : 'Mỗi lần bấm sẽ xáo trộn thứ tự câu hỏi ngẫu nhiên.'}
            </p>

            <button
              type="button"
              onClick={handleStartExam}
              disabled={matchingPool.length === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.85} />
              <span>Bắt đầu làm đề ({effectiveCount} câu)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section B: 10 Cloze Tests */}
      <section aria-labelledby="cloze-tests-heading" className="mb-10">
        <div className="mb-5">
          <div className="flex items-center gap-3">
            <h2
              id="cloze-tests-heading"
              className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
            >
              Đề Đọc điền khuyết (Leaflet / Thông báo)
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#57534E]">
            Mỗi đề gồm 1 đoạn hoàn chỉnh với 6 chỗ trống trộn nhiều chuyên đề,
            độc lập với 240 câu ôn tập.
          </p>
        </div>

        {clozeTests.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
              <FileText className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <p className="text-[15px] font-medium text-[#1C1917]">
              Chưa có đề Đọc điền khuyết nào được tải
            </p>
            <p className="mt-1 text-sm text-[#57534E]">
              Bộ 10 đề chuẩn form THPT QG 2025-2026 sẽ hiển thị tại đây ngay khi
              dữ liệu sẵn sàng.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {clozeTests.map((test) => {
              const orderLabel = `Đề ${String(test.order).padStart(2, '0')}`;
              const record = clozeScores[test.id];
              const genreStyle = GENRE_STYLES[test.genre];

              return (
                <button
                  key={test.id}
                  type="button"
                  onClick={() => onOpenClozeTest(test.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:border-stone-300 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                          {orderLabel}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${genreStyle}`}
                        >
                          {test.genre}
                        </span>
                        <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-[11px] text-[#57534E]">
                          {test.theme}
                        </span>
                      </div>

                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="mt-3.5 text-[16px] font-semibold leading-snug text-[#1C1917]">
                      {test.title}
                    </h3>
                    <p className="mt-1.5 font-serif text-sm leading-relaxed text-[#57534E] line-clamp-2">
                      {test.headline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-stone-100 pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#57534E] tabular-nums">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                      <span>
                        {test.questions.length} câu · {test.recommendedMinutes}{' '}
                        phút
                      </span>
                    </span>

                    {record && (
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium tabular-nums ${
                          record.bestScore >= 5
                            ? 'bg-emerald-50 text-emerald-700'
                            : record.bestScore >= 3
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        Cao nhất: {record.bestScore}/{record.total}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Section C: Recent Mix History */}
      {recentMixHistory.length > 0 && (
        <section aria-labelledby="mix-history-heading">
          <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6">
            <div className="mb-3.5 flex items-center gap-2">
              <History className="h-4 w-4 text-[#57534E]" strokeWidth={1.85} />
              <h2
                id="mix-history-heading"
                className="text-sm font-semibold text-[#1C1917]"
              >
                Lịch sử làm đề trộn gần đây
              </h2>
            </div>

            <ul className="divide-y divide-stone-100">
              {recentMixHistory.map((entry) => {
                const ratio = entry.total > 0 ? entry.score / entry.total : 0;
                const scale10 = (ratio * 10).toFixed(2);
                return (
                  <li
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0 text-xs sm:text-sm"
                  >
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <span className="font-mono text-xs text-[#57534E] tabular-nums">
                        {formatHistoryDate(entry.timestamp)}
                      </span>
                      <span className="truncate font-medium text-[#1C1917]">
                        {entry.label}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 tabular-nums">
                      <span className="font-semibold text-[#1C1917]">
                        {entry.score}/{entry.total}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          ratio >= 0.8
                            ? 'bg-emerald-50 text-emerald-700'
                            : ratio >= 0.5
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {scale10} điểm
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
