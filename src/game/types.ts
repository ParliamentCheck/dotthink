export type Direction = "spelling" | "meaning";

export interface WordEntry {
  id: string;
  word: string;
  meaning: string;
  level: number;
  category: string;
  emoji?: string;
}

export interface CategoryInfo {
  id: string;
  label: string;
  emoji: string;
}

export interface LevelInfo {
  level: number;
  label: string;
  categories: CategoryInfo[];
}

export type CellId = string;

export function cellId(level: number, category: string): CellId {
  return `${level}:${category}`;
}

export const BOSS_CATEGORY = "__boss__";

export interface WordStatus {
  everCorrect: boolean;
  everPassed: boolean;
  bestScore: number;
}

export interface CellProgress {
  cleared: boolean;
  stars: number;
  bestScore: number;
}

export interface LevelProgress {
  medal: boolean;
}

export interface SaveData {
  cells: Record<CellId, CellProgress>;
  levels: Record<number, LevelProgress>;
  words: Record<string, WordStatus>;
}
