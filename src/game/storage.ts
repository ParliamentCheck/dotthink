import type { CellId, SaveData } from "./types";

const STORAGE_KEY = "eitango-quest:save";

function emptySave(): SaveData {
  return { cells: {}, levels: {}, words: {} };
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptySave();
    const parsed = JSON.parse(raw) as SaveData;
    return {
      cells: parsed.cells ?? {},
      levels: parsed.levels ?? {},
      words: parsed.words ?? {},
    };
  } catch {
    return emptySave();
  }
}

export function writeSave(data: SaveData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function recordCellResult(
  save: SaveData,
  cell: CellId,
  stars: number,
  score: number,
): SaveData {
  const prev = save.cells[cell];
  const next: SaveData = {
    ...save,
    cells: {
      ...save.cells,
      [cell]: {
        cleared: true,
        stars: Math.max(prev?.stars ?? 0, stars),
        bestScore: Math.max(prev?.bestScore ?? 0, score),
      },
    },
  };
  writeSave(next);
  return next;
}

export function recordWordStatus(
  save: SaveData,
  wordId: string,
  passed: boolean,
  score: number,
): SaveData {
  const prev = save.words[wordId];
  const next: SaveData = {
    ...save,
    words: {
      ...save.words,
      [wordId]: {
        everCorrect: (prev?.everCorrect ?? false) || !passed,
        everPassed: (prev?.everPassed ?? false) || passed,
        bestScore: Math.max(prev?.bestScore ?? 0, score),
      },
    },
  };
  writeSave(next);
  return next;
}

export function recordMedal(save: SaveData, level: number): SaveData {
  const next: SaveData = {
    ...save,
    levels: { ...save.levels, [level]: { medal: true } },
  };
  writeSave(next);
  return next;
}
