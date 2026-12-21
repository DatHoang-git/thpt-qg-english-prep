import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenText,
  Check,
  ClipboardCheck,
  Clock,
  FilePenLine,
  FileText,
  History,
  ListOrdered,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import type {
  ArrangementQuestion,
  ArrangementSubType,
  ClauseClozeTest,
  ClozeGenre,
  ClozeTest,
  Difficulty,
  FullMockExam,
  Question,
  ReadingTest,
  Topic,
} from '../types/quiz';
import type {
  AnswerRecord,
  ClozeScoreRecord,
  MixHistoryEntry,
} from '../hooks/useProgress';

export type TestBankTab =
  | 'full-exam'
  | 'mix'
  | 'cloze'
  | 'arrangement'
  | 'clause-cloze'
  | 'reading';

interface TestBankViewProps {
  activeTab: TestBankTab;
  onChangeTab: (tab: TestBankTab) => void;
  topics: Topic[];
  allQuestions: Question[];
  fullMockExams: FullMockExam[];
  clozeTests: ClozeTest[];
  arrangementQuestions: ArrangementQuestion[];
  clauseClozeTests: ClauseClozeTest[];
  readingTests: ReadingTest[];
  answers: Record<string, AnswerRecord>;
  mistakeIds: string[];
  clozeScores: Record<string, ClozeScoreRecord>;
  mixHistory: MixHistoryEntry[];
  onStartFullExam: (exam: FullMockExam) => void;
  onStartMixExam: (config: {
    questions: Question[];
    timeLimitMinutes: number | null;
    label: string;
  }) => void;
  onOpenClozeTest: (testId: string) => void;
  onOpenArrangement: (config?: {
    subType?: ArrangementSubType | 'all';
    onlyWeak?: boolean;
  }) => void;
  onOpenClauseClozeTest: (testId: string) => void;
  onOpenReadingTest: (testId: string) => void;
}

type DifficultyFilter = 'Tất cả' | Exclude<Difficulty, 'Nhận biết'>;
type QuestionSourceFilter = 'all' | 'topic' | 'hard-exam';
type ClozeTierFilter = 'all' | 'standard' | 'advanced';
type ArrangementSubTypeFilter = 'all' | ArrangementSubType;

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

const ARRANGEMENT_FILTER_OPTIONS: Array<{
  value: ArrangementSubTypeFilter;
  label: string;
}> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'dialogue-short', label: 'Hội thoại ngắn' },
  { value: 'dialogue-long', label: 'Hội thoại dài' },
  { value: 'letter', label: 'Thư / Email' },
  { value: 'paragraph', label: 'Đoạn văn' },
];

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

function getScoreBadgeTone(bestScore: number, total: number): string {
  const ratio = total > 0 ? bestScore / total : 0;
  if (ratio >= 0.8) return 'bg-emerald-50 text-emerald-700';
  if (ratio >= 0.5) return 'bg-amber-50 text-amber-800';
  return 'bg-rose-50 text-rose-700';
}

export function TestBankView({
  activeTab,
  onChangeTab,
  topics,
  allQuestions,
  fullMockExams,
  clozeTests,
  arrangementQuestions,
  clauseClozeTests,
  readingTests,
  answers,
  mistakeIds,
  clozeScores,
  mixHistory,
  onStartFullExam,
  onStartMixExam,
  onOpenClozeTest,
  onOpenArrangement,
  onOpenClauseClozeTest,
  onOpenReadingTest,
}: TestBankViewProps) {
  // Tab 1: Mix Builder state
  const [sourceFilter, setSourceFilter] =
    useState<QuestionSourceFilter>('all');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Tất cả');
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number | null>(25);
  const [prioritizeWeak, setPrioritizeWeak] = useState<boolean>(true);
  const [selectedTopicIds, setSelectedTopicIds] = useState<Set<string>>(
    () => new Set(topics.map((t) => t.id)),
  );

  // Tab 2: Cloze tier filter
  const [clozeTierFilter, setClozeTierFilter] =
    useState<ClozeTierFilter>('all');

  // Tab 3: Arrangement subType filter
  const [arrSubTypeFilter, setArrSubTypeFilter] =
    useState<ArrangementSubTypeFilter>('all');

  const allSelected =
    topics.length > 0 && selectedTopicIds.size === topics.length;

  const sourceCounts = useMemo(() => {
    let topicCount = 0;
    let hardCount = 0;
    for (const q of allQuestions) {
      if (q.bank === 'hard-exam') {
        hardCount += 1;
      } else {
        topicCount += 1;
      }
    }
    return {
      all: allQuestions.length,
      topic: topicCount,
      hard: hardCount,
    };
  }, [allQuestions]);

  const matchingPool = useMemo(() => {
    return allQuestions.filter((q) => {
      if (sourceFilter === 'topic' && q.bank === 'hard-exam') return false;
      if (sourceFilter === 'hard-exam' && q.bank !== 'hard-exam') return false;
      if (!allSelected && !selectedTopicIds.has(q.topicId)) return false;
      if (difficulty !== 'Tất cả' && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [allQuestions, sourceFilter, allSelected, selectedTopicIds, difficulty]);

  const effectiveCount = Math.min(questionCount, matchingPool.length);

  // Tab 2: Cloze counts & filtered list
  const clozeCounts = useMemo(() => {
    let standard = 0;
    let advanced = 0;
    for (const test of clozeTests) {
      if (test.tier === 'advanced') {
        advanced += 1;
      } else {
        standard += 1;
      }
    }
    return { all: clozeTests.length, standard, advanced };
  }, [clozeTests]);

  const filteredClozeTests = useMemo(() => {
    if (clozeTierFilter === 'all') return clozeTests;
    if (clozeTierFilter === 'advanced') {
      return clozeTests.filter((t) => t.tier === 'advanced');
    }
    return clozeTests.filter((t) => t.tier !== 'advanced');
  }, [clozeTests, clozeTierFilter]);

  // Tab 3: Arrangement stats & counts
  const arrangementStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const bySubType: Record<ArrangementSubTypeFilter, number> = {
      all: arrangementQuestions.length,
      'dialogue-short': 0,
      'dialogue-long': 0,
      letter: 0,
      paragraph: 0,
    };

    for (const q of arrangementQuestions) {
      bySubType[q.subType] += 1;
      const rec = answers[q.id];
      if (rec) {
        answered += 1;
        if (rec.isCorrect) correct += 1;
      }
    }

    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, accuracy, bySubType };
  }, [arrangementQuestions, answers]);

  const filteredArrangementQuestions = useMemo(() => {
    if (arrSubTypeFilter === 'all') return arrangementQuestions;
    return arrangementQuestions.filter((q) => q.subType === arrSubTypeFilter);
  }, [arrangementQuestions, arrSubTypeFilter]);

  const filteredArrangementWeakCount = useMemo(() => {
    let count = 0;
    for (const q of filteredArrangementQuestions) {
      const rec = answers[q.id];
      if (!rec || !rec.isCorrect) count += 1;
    }
    return count;
  }, [filteredArrangementQuestions, answers]);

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

    const prefix =
      sourceFilter === 'hard-exam'
        ? 'Đề trộn VDC'
        : sourceFilter === 'topic'
          ? 'Đề trộn chuyên đề'
          : 'Đề trộn';

    const label =
      difficulty === 'Tất cả'
        ? `${prefix} · ${topicPart}`
        : `${prefix} · ${topicPart} · ${difficulty}`;

    onStartMixExam({
      questions: selectedQuestions,
      timeLimitMinutes,
      label,
    });
  };

  const reading8Pool = useMemo(
    () => readingTests.filter((t) => t.format === '8-q'),
    [readingTests],
  );

  const reading10Pool = useMemo(
    () => readingTests.filter((t) => t.format === '10-q'),
    [readingTests],
  );

  const canAssembleRandomFullExam =
    clozeTests.length >= 2 &&
    arrangementQuestions.length >= 5 &&
    clauseClozeTests.length >= 1 &&
    reading8Pool.length >= 1 &&
    reading10Pool.length >= 1;

  const handleAssembleRandomFullExam = () => {
    if (!canAssembleRandomFullExam) return;

    // 1. Pick Part 1A (Advertisement / Public Notice) + Part 1B (Leaflet / Short Report)
    const adCandidates = clozeTests.filter(
      (t) => t.genre === 'Advertisement' || t.genre === 'Public Notice',
    );
    const part1Ad =
      fisherYatesShuffle(
        adCandidates.length > 0 ? adCandidates : clozeTests,
      )[0];

    const remainingCloze = clozeTests.filter((t) => t.id !== part1Ad.id);
    const leafletCandidates = remainingCloze.filter(
      (t) => t.genre === 'Leaflet' || t.genre === 'Short Report',
    );
    const part1Leaflet =
      fisherYatesShuffle(
        leafletCandidates.length > 0 ? leafletCandidates : remainingCloze,
      )[0];

    // 2. Pick Part 2 Arrangement (1 dialogue-short, 1 dialogue-long, 1 letter, 2 paragraph)
    const usedArrIds = new Set<string>();
    const pickArrangementBySubType = (
      subType: ArrangementSubType,
      count: number,
    ): ArrangementQuestion[] => {
      const pool = fisherYatesShuffle(
        arrangementQuestions.filter(
          (q) => q.subType === subType && !usedArrIds.has(q.id),
        ),
      ).slice(0, count);
      for (const q of pool) usedArrIds.add(q.id);
      return pool;
    };

    const pickedArrangement: ArrangementQuestion[] = [
      ...pickArrangementBySubType('dialogue-short', 1),
      ...pickArrangementBySubType('dialogue-long', 1),
      ...pickArrangementBySubType('letter', 1),
      ...pickArrangementBySubType('paragraph', 2),
    ];

    if (pickedArrangement.length < 5) {
      const fallback = fisherYatesShuffle(
        arrangementQuestions.filter((q) => !usedArrIds.has(q.id)),
      ).slice(0, 5 - pickedArrangement.length);
      pickedArrangement.push(...fallback);
    }

    if (pickedArrangement.length < 5) return;

    const part2Arrangement: FullMockExam['part2Arrangement'] = [
      pickedArrangement[0],
      pickedArrangement[1],
      pickedArrangement[2],
      pickedArrangement[3],
      pickedArrangement[4],
    ];

    // 3. Pick Part 3 Clause Cloze (5 blanks)
    const part3ClauseCloze = fisherYatesShuffle(clauseClozeTests)[0];

    // 4. Pick Part 4 Reading 8-q & 10-q
    const part4Reading8 = fisherYatesShuffle(reading8Pool)[0];
    const part4Reading10 = fisherYatesShuffle(reading10Pool)[0];

    const assembledExam: FullMockExam = {
      id: `random-full-${Date.now()}`,
      order: 0,
      title: 'Đề thi thử 40 câu ngẫu nhiên',
      subtitle:
        'Ghép tự động chuẩn cấu trúc 40 câu / 50 phút THPT QG 2025-2026 từ Test Bank',
      modeledYears: 'Ma trận chuẩn Bộ GD&ĐT 2025-2026 (Ngẫu nhiên)',
      examHighlights: [
        part1Ad.theme,
        part1Leaflet.theme,
        part3ClauseCloze.theme,
        part4Reading8.theme,
        part4Reading10.theme,
      ],
      durationMinutes: 50,
      part1Ad,
      part1Leaflet,
      part2Arrangement,
      part3ClauseCloze,
      part4Reading8,
      part4Reading10,
    };

    onStartFullExam(assembledExam);
  };

  const recentMixHistory = mixHistory.slice(0, 5);

  const tabs: Array<{
    id: TestBankTab;
    label: string;
    shortLabel: string;
    count: number;
  }> = [
    {
      id: 'full-exam',
      label: 'Đề 40 câu (50p)',
      shortLabel: 'Đề 40 câu (50p)',
      count: fullMockExams.length,
    },
    {
      id: 'mix',
      label: 'Trộn đề',
      shortLabel: 'Trộn đề',
      count: allQuestions.length,
    },
    {
      id: 'cloze',
      label: 'Phần 1 · Tờ rơi (6 câu)',
      shortLabel: 'Phần 1 · Tờ rơi',
      count: clozeTests.length,
    },
    {
      id: 'arrangement',
      label: 'Phần 2 · Sắp xếp',
      shortLabel: 'Phần 2 · Sắp xếp',
      count: arrangementQuestions.length,
    },
    {
      id: 'clause-cloze',
      label: 'Phần 3 · Điền mệnh đề (5 câu)',
      shortLabel: 'Phần 3 · Mệnh đề',
      count: clauseClozeTests.length,
    },
    {
      id: 'reading',
      label: 'Phần 4 · Đọc hiểu (8-10 câu)',
      shortLabel: 'Phần 4 · Đọc hiểu',
      count: readingTests.length,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Page Header */}
      <section className="mb-6 max-w-2xl">
        <p className="mb-2 inline-flex items-center rounded-full border border-[#E7E5E4] bg-white px-3 py-1 text-xs font-medium text-[#57534E]">
          Phòng luyện đề của Thanh · Form 2025-2026
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-[32px] sm:leading-tight">
          Test Bank THPT QG
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
          Luyện trọn vẹn 4 phần cấu trúc đề chính thức THPT QG 2025-2026 hoặc
          trộn đề ngẫu nhiên theo chuyên đề và mức độ.
        </p>
      </section>

      {/* Segmented 5-Tab Bar */}
      <div
        role="tablist"
        aria-label="Các phần trong Test Bank THPT QG"
        className="mb-7 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        <div className="inline-flex min-w-full items-center gap-1.5 rounded-2xl border border-[#E7E5E4] bg-white p-1.5 sm:flex sm:flex-wrap">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer sm:px-3.5 ${
                  isActive
                    ? 'bg-[#1C1917] text-white shadow-xs'
                    : 'text-[#57534E] hover:bg-[#FAF9F6] hover:text-[#1C1917]'
                }`}
              >
                <span className="hidden md:inline">{tab.label}</span>
                <span className="md:hidden">{tab.shortLabel}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white/15 text-stone-100'
                      : 'bg-stone-100 text-[#57534E]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 0: Full 40-Question / 50-Minute Official-Style Mock Exams */}
      {activeTab === 'full-exam' && (
        <div className="space-y-8 animate-fade-slide">
          {/* Random 40-Question Exam Assembler Banner */}
          <section aria-labelledby="random-full-exam-heading">
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1C1917] text-white">
                      <Shuffle className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h2
                        id="random-full-exam-heading"
                        className="text-base font-bold text-[#1C1917] sm:text-[17px]"
                      >
                        Ghép đề thi thử 40 câu ngẫu nhiên (50 phút)
                      </h2>
                      <p className="text-xs text-[#57534E]">
                        Tự động chọn tổ hợp mới chuẩn ma trận Bộ GD&ĐT 2025-2026
                        từ toàn bộ ngân hàng hiện có cho Thanh luyện bấm giờ.
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 rounded-xl border border-[#E7E5E4]/90 bg-[#FAF9F6] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#1C1917]">
                    Câu 1-6 Quảng cáo · 7-12 Tờ rơi · 13-17 Sắp xếp · 18-22 Điền
                    mệnh đề · 23-30 Đọc hiểu 8c · 31-40 Đọc hiểu 10c
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                  <button
                    type="button"
                    disabled={!canAssembleRandomFullExam}
                    onClick={handleAssembleRandomFullExam}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    <Shuffle className="h-4 w-4" strokeWidth={1.85} />
                    <span>Tạo đề 40 câu ngẫu nhiên</span>
                  </button>
                  {!canAssembleRandomFullExam && (
                    <span className="text-[11px] text-rose-700">
                      Cần đủ nguồn 4 phần trong Test Bank để ghép đề 40 câu.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Curated Official-Style Papers Grid */}
          <section aria-labelledby="curated-full-exams-heading">
            <div className="mb-5">
              <h2
                id="curated-full-exams-heading"
                className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
              >
                Đề thi thử chuẩn cấu trúc Bộ GD&ĐT (40 câu · 50 phút)
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Biên soạn riêng cho Thanh theo cấu trúc chính thức 2025-2026,
                tổng hợp các bẫy ngữ pháp, từ vựng và suy luận hay gặp trong đề
                chính thức các năm.
              </p>
            </div>

            {fullMockExams.length === 0 ? (
              <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
                  <ClipboardCheck className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <p className="text-[15px] font-medium text-[#1C1917]">
                  Chưa có bộ đề chuẩn 40 câu nào được tải
                </p>
                <p className="mt-1 text-sm text-[#57534E]">
                  Các đề chuẩn 40 câu / 50 phút sẽ hiển thị ngay tại đây khi dữ
                  liệu sẵn sàng. Trong lúc chờ, Thanh có thể bấm &ldquo;Tạo đề
                  40 câu ngẫu nhiên&rdquo; ở trên.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
                {fullMockExams.map((exam) => {
                  const orderLabel = `Đề chuẩn ${String(exam.order).padStart(2, '0')}`;
                  const record = clozeScores[exam.id];
                  const bestScale10 = record
                    ? (
                        (record.bestScore / Math.max(1, record.total)) *
                        10
                      ).toFixed(2)
                    : null;

                  return (
                    <button
                      key={exam.id}
                      type="button"
                      onClick={() => onStartFullExam(exam)}
                      className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:border-stone-300 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center rounded-md bg-[#1C1917] px-2 py-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                              {orderLabel}
                            </span>
                            <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#1C1917] tabular-nums">
                              {exam.durationMinutes} phút · 40 câu
                            </span>
                          </div>

                          <ArrowRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                            strokeWidth={1.8}
                          />
                        </div>

                        {exam.modeledYears && (
                          <p className="mt-2.5 inline-flex items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                            {exam.modeledYears}
                          </p>
                        )}

                        <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#1C1917]">
                          {exam.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                          {exam.subtitle}
                        </p>

                        {exam.examHighlights.length > 0 && (
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {exam.examHighlights.map((chip, idx) => (
                              <span
                                key={`${exam.id}-hl-${idx}`}
                                className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 text-[11px] font-medium text-[#57534E]"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#57534E] tabular-nums">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>{exam.durationMinutes} phút · Thang 10</span>
                        </span>

                        {record && bestScale10 !== null && (
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold tabular-nums ${getScoreBadgeTone(record.bestScore, record.total)}`}
                          >
                            Cao nhất: {record.bestScore}/{record.total} (
                            {bestScale10} điểm)
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 1: Random Mix Exam Builder + Mix History */}
      {activeTab === 'mix' && (
        <div className="space-y-8 animate-fade-slide">
          <section aria-labelledby="mix-builder-heading">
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

              {/* Nguồn câu hỏi */}
              <div className="mt-5 border-b border-stone-100 pb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                  Nguồn câu hỏi
                </p>
                <div className="inline-flex flex-wrap gap-1.5">
                  {(
                    [
                      {
                        value: 'all',
                        label: 'Tất cả',
                        count: sourceCounts.all,
                      },
                      {
                        value: 'topic',
                        label: '240 câu chuyên đề',
                        count: sourceCounts.topic,
                      },
                      {
                        value: 'hard-exam',
                        label: 'Tuyển chọn VDC',
                        count: sourceCounts.hard,
                      },
                    ] as const
                  ).map((opt) => {
                    const active = sourceFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSourceFilter(opt.value)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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
                          ({opt.count})
                        </span>
                      </button>
                    );
                  })}
                </div>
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
                    {allSelected && (
                      <Check className="h-3 w-3" strokeWidth={2.3} />
                    )}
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
                    ? sourceFilter === 'hard-exam' && sourceCounts.hard === 0
                      ? 'Ngân hàng Tuyển chọn VDC chưa có dữ liệu. Hãy chọn "Tất cả" hoặc "240 câu chuyên đề".'
                      : 'Hãy chọn ít nhất 1 chuyên đề hoặc nới rộng bộ lọc độ khó.'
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

          {/* Recent Mix History */}
          {recentMixHistory.length > 0 && (
            <section aria-labelledby="mix-history-heading">
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6">
                <div className="mb-3.5 flex items-center gap-2">
                  <History
                    className="h-4 w-4 text-[#57534E]"
                    strokeWidth={1.85}
                  />
                  <h2
                    id="mix-history-heading"
                    className="text-sm font-semibold text-[#1C1917]"
                  >
                    Lịch sử làm đề trộn gần đây
                  </h2>
                </div>

                <ul className="divide-y divide-stone-100">
                  {recentMixHistory.map((entry) => {
                    const ratio =
                      entry.total > 0 ? entry.score / entry.total : 0;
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
                            className={`rounded-full px-2 py-0.5 text-xs font-medium ${getScoreBadgeTone(entry.score, entry.total)}`}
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
      )}

      {/* TAB 2: Phần 1 · Tờ rơi (6 câu) */}
      {activeTab === 'cloze' && (
        <section
          aria-labelledby="cloze-tests-heading"
          className="animate-fade-slide"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="cloze-tests-heading"
                className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
              >
                Phần 1 · Đọc điền tờ rơi & thông báo (Câu 1-12)
              </h2>
              <p className="mt-1 text-sm text-[#57534E]">
                Mỗi đề gồm 1 văn bản thực tế với 6 chỗ trống trộn nhiều chuyên
                đề ngữ pháp và từ vựng.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1.5">
              {(
                [
                  {
                    value: 'all',
                    label: 'Tất cả',
                    count: clozeCounts.all,
                  },
                  {
                    value: 'standard',
                    label: 'Cơ bản',
                    count: clozeCounts.standard,
                  },
                  {
                    value: 'advanced',
                    label: 'Tuyển chọn VDC',
                    count: clozeCounts.advanced,
                  },
                ] as const
              ).map((opt) => {
                const active = clozeTierFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setClozeTierFilter(opt.value)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-stone-300 hover:text-[#1C1917]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-stone-300' : 'text-stone-400'
                      }`}
                    >
                      ({opt.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredClozeTests.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
                <FileText className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-[15px] font-medium text-[#1C1917]">
                {clozeTests.length === 0
                  ? 'Chưa có đề Đọc điền khuyết nào được tải'
                  : 'Chưa có đề nào trong nhóm lọc này'}
              </p>
              <p className="mt-1 text-sm text-[#57534E]">
                {clozeTests.length === 0
                  ? 'Bộ đề chuẩn form THPT QG 2025-2026 sẽ hiển thị tại đây ngay khi dữ liệu sẵn sàng.'
                  : 'Thanh có thể chuyển sang "Tất cả" để xem các đề đang có.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {filteredClozeTests.map((test) => {
                const orderLabel = `Đề ${String(test.order).padStart(2, '0')}`;
                const record = clozeScores[test.id];
                const genreStyle = GENRE_STYLES[test.genre];
                const isAdvanced = test.tier === 'advanced';

                return (
                  <button
                    key={test.id}
                    type="button"
                    onClick={() => onOpenClozeTest(test.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:border-stone-300 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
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
                          {isAdvanced && (
                            <span className="inline-flex items-center rounded-md border border-rose-200/80 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                              Nâng cao
                            </span>
                          )}
                        </div>

                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                          strokeWidth={1.8}
                        />
                      </div>

                      {test.sourceTag && (
                        <p className="mt-2 inline-flex items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                          {test.sourceTag}
                        </p>
                      )}

                      <h3 className="mt-3 text-[16px] font-semibold leading-snug text-[#1C1917]">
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
                          {test.questions.length} câu ·{' '}
                          {test.recommendedMinutes} phút
                        </span>
                      </span>

                      {record && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium tabular-nums ${getScoreBadgeTone(record.bestScore, record.total)}`}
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
      )}

      {/* TAB 3: Phần 2 · Sắp xếp (Q13-Q17) */}
      {activeTab === 'arrangement' && (
        <section
          aria-labelledby="arrangement-heading"
          className="animate-fade-slide"
        >
          <div className="mb-5">
            <h2
              id="arrangement-heading"
              className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
            >
              Phần 2 · Sắp xếp hội thoại, thư & đoạn văn (Câu 13-17)
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Luyện phản xạ mạch liên kết (cohesion) theo dạng thẻ bài, xem ngay
              bản hoàn chỉnh sau khi chọn.
            </p>
          </div>

          {arrangementQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
                <ListOrdered className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-[15px] font-medium text-[#1C1917]">
                Chưa có câu hỏi Sắp xếp nào được tải
              </p>
              <p className="mt-1 text-sm text-[#57534E]">
                Bộ 20 câu sắp xếp hội thoại, thư và đoạn văn chuẩn THPT QG
                2025-2026 sẽ hiển thị tại đây ngay khi dữ liệu sẵn sàng.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-[0_1px_3px_rgba(28,25,23,0.03)] sm:p-6">
              {/* Progress Summary Strip */}
              <div className="grid grid-cols-1 gap-3 border-b border-stone-100 pb-5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E]">
                    Tiến độ của Thanh
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#1C1917] tabular-nums">
                    {arrangementStats.answered}
                    <span className="text-sm font-medium text-[#57534E]">
                      /{arrangementQuestions.length} câu
                    </span>
                  </p>
                </div>

                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E]">
                    Độ chính xác
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#1C1917] tabular-nums">
                    {arrangementStats.answered > 0
                      ? `${arrangementStats.accuracy}%`
                      : '--'}
                    {arrangementStats.answered > 0 && (
                      <span className="ml-1.5 text-xs font-medium text-[#57534E]">
                        ({arrangementStats.correct}/{arrangementStats.answered}{' '}
                        đúng)
                      </span>
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E]">
                    Cần luyện thêm
                  </p>
                  <p className="mt-1 text-xl font-bold text-[#1C1917] tabular-nums">
                    {filteredArrangementWeakCount}
                    <span className="ml-1 text-sm font-medium text-[#57534E]">
                      câu chưa làm / sai
                    </span>
                  </p>
                </div>
              </div>

              {/* Filter Pills by subType */}
              <div className="mt-5">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                  Chọn dạng bài muốn luyện
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ARRANGEMENT_FILTER_OPTIONS.map((opt) => {
                    const active = arrSubTypeFilter === opt.value;
                    const count = arrangementStats.bySubType[opt.value];
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setArrSubTypeFilter(opt.value)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
                <p className="text-xs text-[#57534E]">
                  Hỗ trợ phím 1-4 / A-D, mũi tên ← / → và vuốt thẻ trên điện
                  thoại.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={filteredArrangementWeakCount === 0}
                    onClick={() =>
                      onOpenArrangement({
                        subType: arrSubTypeFilter,
                        onlyWeak: true,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:border-stone-300 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer sm:text-sm"
                  >
                    <span>
                      Chỉ câu chưa làm / sai ({filteredArrangementWeakCount})
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={filteredArrangementQuestions.length === 0}
                    onClick={() =>
                      onOpenArrangement({
                        subType: arrSubTypeFilter,
                        onlyWeak: false,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer sm:text-sm"
                  >
                    <span>
                      Bắt đầu luyện sắp xếp (
                      {filteredArrangementQuestions.length} câu)
                    </span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: Phần 3 · Điền mệnh đề (5 câu) */}
      {activeTab === 'clause-cloze' && (
        <section
          aria-labelledby="clause-cloze-heading"
          className="animate-fade-slide"
        >
          <div className="mb-5">
            <h2
              id="clause-cloze-heading"
              className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
            >
              Phần 3 · Đọc điền mệnh đề & cụm cấu trúc (Câu 18-22)
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Mỗi bài gồm 5 chỗ trống yêu cầu chọn mệnh đề hoàn chỉnh chuẩn ngữ
              pháp, phân từ, mệnh đề quan hệ và mạch ý.
            </p>
          </div>

          {clauseClozeTests.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
                <FilePenLine className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-[15px] font-medium text-[#1C1917]">
                Chưa có bài Điền mệnh đề nào được tải
              </p>
              <p className="mt-1 text-sm text-[#57534E]">
                Bộ 6 bài đọc điền mệnh đề 5 câu chuẩn form THPT QG 2025-2026 sẽ
                hiển thị tại đây ngay khi dữ liệu sẵn sàng.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {clauseClozeTests.map((test) => {
                const orderLabel = `Đề ${String(test.order).padStart(2, '0')}`;
                const record = clozeScores[test.id];

                return (
                  <button
                    key={test.id}
                    type="button"
                    onClick={() => onOpenClauseClozeTest(test.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:border-stone-300 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                            {orderLabel}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-[11px] text-[#57534E]">
                            {test.theme}
                          </span>
                          {test.sourceTag && (
                            <span className="inline-flex items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                              {test.sourceTag}
                            </span>
                          )}
                        </div>

                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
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
                          {test.questions.length} câu ·{' '}
                          {test.recommendedMinutes} phút
                        </span>
                      </span>

                      {record && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium tabular-nums ${getScoreBadgeTone(record.bestScore, record.total)}`}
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
      )}

      {/* TAB 5: Phần 4 · Đọc hiểu (8-10 câu) */}
      {activeTab === 'reading' && (
        <section
          aria-labelledby="reading-tests-heading"
          className="animate-fade-slide"
        >
          <div className="mb-5">
            <h2
              id="reading-tests-heading"
              className="text-lg font-bold tracking-tight text-[#1C1917] sm:text-xl"
            >
              Phần 4 · Đọc hiểu học thuật (Câu 23-40)
            </h2>
            <p className="mt-1 text-sm text-[#57534E]">
              Gồm bài 8 câu chuẩn và bài 10 câu VDC có câu chèn [I]-[IV],
              paraphrase và đối chiếu dẫn chứng theo đoạn.
            </p>
          </div>

          {readingTests.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E5E4] bg-white px-6 py-12 text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-[#57534E]">
                <BookOpenText className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <p className="text-[15px] font-medium text-[#1C1917]">
                Chưa có bài Đọc hiểu nào được tải
              </p>
              <p className="mt-1 text-sm text-[#57534E]">
                Bộ 4 bài đọc hiểu 8 câu và 10 câu chuẩn form THPT QG 2025-2026
                sẽ hiển thị tại đây ngay khi dữ liệu sẵn sàng.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
              {readingTests.map((test) => {
                const orderLabel = `Bài ${String(test.order).padStart(2, '0')}`;
                const record = clozeScores[test.id];
                const isAdvanced10Q = test.format === '10-q';

                return (
                  <button
                    key={test.id}
                    type="button"
                    onClick={() => onOpenReadingTest(test.id)}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-5 text-left transition-all duration-150 hover:border-stone-300 hover:shadow-[0_6px_24px_-10px_rgba(28,25,23,0.12)] sm:p-6 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2 py-0.5 font-mono text-xs font-semibold text-[#1C1917] tabular-nums">
                            {orderLabel}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                              isAdvanced10Q
                                ? 'border-rose-200/80 bg-rose-50 text-rose-700'
                                : 'border-sky-200/80 bg-sky-50 text-sky-800'
                            }`}
                          >
                            {isAdvanced10Q ? '10 câu · VDC' : '8 câu'}
                          </span>
                          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5 text-[11px] text-[#57534E]">
                            {test.theme}
                          </span>
                        </div>

                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#1C1917]"
                          strokeWidth={1.8}
                        />
                      </div>

                      {test.sourceTag && (
                        <p className="mt-2 inline-flex items-center rounded-md border border-indigo-200/70 bg-indigo-50/70 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                          {test.sourceTag}
                        </p>
                      )}

                      <h3 className="mt-3 text-[16px] font-semibold leading-snug text-[#1C1917]">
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
                          {test.questions.length} câu ·{' '}
                          {test.recommendedMinutes} phút
                        </span>
                      </span>

                      {record && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium tabular-nums ${getScoreBadgeTone(record.bestScore, record.total)}`}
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
      )}
    </div>
  );
}
