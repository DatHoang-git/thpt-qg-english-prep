import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'thpt_qg_eng_progress_v1';
const MAX_MIX_HISTORY = 8;

export interface AnswerRecord {
  selectedIndex: number;
  isCorrect: boolean;
  attempts: number;
}

export interface ClozeScoreRecord {
  bestScore: number;
  total: number;
  attempts: number;
}

export interface MixHistoryEntry {
  id: string;
  timestamp: number;
  score: number;
  total: number;
  label: string;
}

export interface ProgressState {
  answers: Record<string, AnswerRecord>;
  mistakeIds: string[];
  clozeScores: Record<string, ClozeScoreRecord>;
  mixHistory: MixHistoryEntry[];
}

const EMPTY_PROGRESS: ProgressState = {
  answers: {},
  mistakeIds: [],
  clozeScores: {},
  mixHistory: [],
};

function readStoredProgress(): ProgressState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return EMPTY_PROGRESS;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return EMPTY_PROGRESS;

    const record = parsed as Record<string, unknown>;
    const rawAnswers = record.answers;
    const rawMistakes = record.mistakeIds;
    const rawClozeScores = record.clozeScores;
    const rawMixHistory = record.mixHistory;

    const answers: Record<string, AnswerRecord> = {};
    if (rawAnswers && typeof rawAnswers === 'object' && !Array.isArray(rawAnswers)) {
      for (const [key, value] of Object.entries(rawAnswers as Record<string, unknown>)) {
        if (value && typeof value === 'object') {
          const item = value as Record<string, unknown>;
          if (
            typeof item.selectedIndex === 'number' &&
            typeof item.isCorrect === 'boolean' &&
            typeof item.attempts === 'number'
          ) {
            answers[key] = {
              selectedIndex: item.selectedIndex,
              isCorrect: item.isCorrect,
              attempts: item.attempts,
            };
          }
        }
      }
    }

    const mistakeIds: string[] = Array.isArray(rawMistakes)
      ? Array.from(new Set(rawMistakes.filter((id): id is string => typeof id === 'string')))
      : [];

    const clozeScores: Record<string, ClozeScoreRecord> = {};
    if (
      rawClozeScores &&
      typeof rawClozeScores === 'object' &&
      !Array.isArray(rawClozeScores)
    ) {
      for (const [key, value] of Object.entries(
        rawClozeScores as Record<string, unknown>,
      )) {
        if (value && typeof value === 'object') {
          const item = value as Record<string, unknown>;
          if (
            typeof item.bestScore === 'number' &&
            typeof item.total === 'number' &&
            typeof item.attempts === 'number'
          ) {
            clozeScores[key] = {
              bestScore: item.bestScore,
              total: item.total,
              attempts: item.attempts,
            };
          }
        }
      }
    }

    const mixHistory: MixHistoryEntry[] = [];
    if (Array.isArray(rawMixHistory)) {
      for (const entry of rawMixHistory) {
        if (entry && typeof entry === 'object') {
          const item = entry as Record<string, unknown>;
          if (
            typeof item.id === 'string' &&
            typeof item.timestamp === 'number' &&
            typeof item.score === 'number' &&
            typeof item.total === 'number' &&
            typeof item.label === 'string'
          ) {
            mixHistory.push({
              id: item.id,
              timestamp: item.timestamp,
              score: item.score,
              total: item.total,
              label: item.label,
            });
          }
        }
        if (mixHistory.length >= MAX_MIX_HISTORY) break;
      }
    }

    return { answers, mistakeIds, clozeScores, mixHistory };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function writeStoredProgress(state: ProgressState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => readStoredProgress());

  useEffect(() => {
    writeStoredProgress(progress);
  }, [progress]);

  const recordAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setProgress((prev) => {
        const existing = prev.answers[questionId];
        const nextAnswers: Record<string, AnswerRecord> = {
          ...prev.answers,
          [questionId]: {
            selectedIndex,
            isCorrect,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        };

        const alreadyInMistakes = prev.mistakeIds.includes(questionId);
        const nextMistakeIds =
          !isCorrect && !alreadyInMistakes
            ? [...prev.mistakeIds, questionId]
            : prev.mistakeIds;

        return {
          ...prev,
          answers: nextAnswers,
          mistakeIds: nextMistakeIds,
        };
      });
    },
    [],
  );

  const clearMistake = useCallback((questionId: string) => {
    setProgress((prev) => {
      if (!prev.mistakeIds.includes(questionId)) return prev;
      return {
        ...prev,
        mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
      };
    });
  }, []);

  const resetTopic = useCallback((questionIds: string[]) => {
    const idSet = new Set(questionIds);
    setProgress((prev) => {
      const nextAnswers: Record<string, AnswerRecord> = {};
      for (const [key, value] of Object.entries(prev.answers)) {
        if (!idSet.has(key)) {
          nextAnswers[key] = value;
        }
      }
      return {
        ...prev,
        answers: nextAnswers,
        mistakeIds: prev.mistakeIds.filter((id) => !idSet.has(id)),
      };
    });
  }, []);

  const recordClozeResult = useCallback(
    (testId: string, score: number, total: number) => {
      setProgress((prev) => {
        const existing = prev.clozeScores[testId];
        return {
          ...prev,
          clozeScores: {
            ...prev.clozeScores,
            [testId]: {
              bestScore: Math.max(existing?.bestScore ?? 0, score),
              total,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    [],
  );

  const recordMixResult = useCallback(
    (score: number, total: number, label: string) => {
      const entry: MixHistoryEntry = {
        id: `mix-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        score,
        total,
        label,
      };
      setProgress((prev) => ({
        ...prev,
        mixHistory: [entry, ...prev.mixHistory].slice(0, MAX_MIX_HISTORY),
      }));
    },
    [],
  );

  const resetAll = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
  }, []);

  return {
    answers: progress.answers,
    mistakeIds: progress.mistakeIds,
    clozeScores: progress.clozeScores,
    mixHistory: progress.mixHistory,
    recordAnswer,
    clearMistake,
    resetTopic,
    recordClozeResult,
    recordMixResult,
    resetAll,
  };
}
