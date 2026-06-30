import type { LevelInfo } from "../game/types";

export const LEVELS: LevelInfo[] = [
  {
    level: 1,
    label: "Lv.1 どうぶつ・いろ・すうじ・たべもの",
    categories: [
      { id: "animals", label: "どうぶつ", emoji: "🐱" },
      { id: "colors", label: "いろ", emoji: "🔴" },
      { id: "numbers", label: "すうじ", emoji: "🔢" },
      { id: "food", label: "たべもの", emoji: "🍎" },
    ],
  },
];

export function getLevel(level: number): LevelInfo | undefined {
  return LEVELS.find((l) => l.level === level);
}
