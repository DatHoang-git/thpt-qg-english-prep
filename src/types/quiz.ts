export type TopicAccent =
  | 'indigo'
  | 'teal'
  | 'amber'
  | 'rose'
  | 'emerald'
  | 'sky'
  | 'violet';

export type TopicCategory = 'core' | 'extended';

export type QuestionLevel = 'warmup' | 'context';

export type Difficulty =
  | 'Nhận biết'
  | 'Thông hiểu'
  | 'Vận dụng'
  | 'Vận dụng cao';

export interface VocabItem {
  /** Exact surface text appearing inside [[...]] in `passage` */
  match: string;
  /** Dictionary/base form */
  lemma: string;
  /** Part of speech, e.g. 'n', 'v', 'adj', 'adv', 'phr v', 'conj', 'prep' */
  pos: string;
  /** IPA pronunciation, e.g. '/ˈmɪt.ɪ.ɡeɪt/' */
  ipa: string;
  /** Concise Vietnamese meaning */
  meaning: string;
  /** Optional short collocation or exam tip */
  note?: string;
}

export interface Question {
  id: string;
  topicId: string;
  /** 'warmup': 1 single sentence; 'context': strictly 3-4 sentences */
  level: QuestionLevel;
  difficulty: Difficulty;
  /** Thematic domain in Vietnamese, e.g. 'Môi trường', 'Công nghệ', 'Giáo dục' */
  theme: string;
  /**
   * Passage text containing:
   * - Exactly ONE blank written as `______` (6 underscores)
   * - Vocabulary wrapped in double brackets: `[[word]]`
   *   Every `[[token]]` MUST have a matching entry in `vocab` (`match`).
   */
  passage: string;
  /** Exactly 4 choices (A, B, C, D) */
  options: [string, string, string, string];
  /** 0 = A, 1 = B, 2 = C, 3 = D */
  correctIndex: 0 | 1 | 2 | 3;
  /** Concise Vietnamese explanation of why the correct answer is right */
  explanation: string;
  /** Concise Vietnamese note on why the main distractors fail / common trap */
  distractorNotes: string;
  /** Highlighted vocabulary entries (1-2 for warmup, 3-4 for context) */
  vocab: VocabItem[];
}

export interface TheoryRule {
  formula: string;
  explanation: string;
  example: string;
}

export interface TheoryTrap {
  trap: string;
  fix: string;
}

export interface TopicTheory {
  summary: string;
  rules: TheoryRule[];
  traps: TheoryTrap[];
}

export interface Topic {
  id: string;
  order: number;
  /** 'core': 7 core pillars from teacher's notebook (expanded); 'extended': 5 major THPT QG pillars */
  category?: TopicCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: TopicAccent;
  theory: TopicTheory;
  questions: Question[];
}

export interface TopicExpansion {
  topicId: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  theory: TopicTheory;
  extraQuestions: Question[];
}

export type ClozeGenre = 'Leaflet' | 'Advertisement' | 'Public Notice' | 'Short Report';

export interface ClozeBlankQuestion {
  /** Blank number 1..6 matching `___(1)___` .. `___(6)___` in passage */
  number: 1 | 2 | 3 | 4 | 5 | 6;
  /** Grammar pillar tested, e.g. 'Trật tự tính từ', 'Từ nối', 'Phrasal Verbs' */
  grammarFocus: string;
  difficulty: Difficulty;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  distractorNotes: string;
}

export interface ClozeTest {
  id: string;
  order: number;
  title: string;
  genre: ClozeGenre;
  theme: string;
  /** Short English headline shown at top of leaflet/notice */
  headline: string;
  /**
   * Cohesive authentic THPT QG 2025-2026 passage with:
   * - Paragraphs separated by `\n\n`
   * - Exactly 6 numbered blanks written as `___(1)___`, `___(2)___`, ..., `___(6)___`
   * - 5-8 B2-C1 vocabulary words wrapped in `[[word]]` matching `vocab[].match`
   */
  passage: string;
  recommendedMinutes: number;
  questions: [
    ClozeBlankQuestion,
    ClozeBlankQuestion,
    ClozeBlankQuestion,
    ClozeBlankQuestion,
    ClozeBlankQuestion,
    ClozeBlankQuestion,
  ];
  vocab: VocabItem[];
}
