import type { WordEntry } from "../game/types";

export const WORDS: WordEntry[] = [
  { id: "a01", word: "cat", meaning: "ねこ", level: 1, category: "animals", emoji: "🐱" },
  { id: "a02", word: "dog", meaning: "いぬ", level: 1, category: "animals", emoji: "🐶" },
  { id: "a03", word: "pig", meaning: "ぶた", level: 1, category: "animals", emoji: "🐷" },
  { id: "a04", word: "cow", meaning: "うし", level: 1, category: "animals", emoji: "🐮" },
  { id: "a05", word: "bird", meaning: "とり", level: 1, category: "animals", emoji: "🐦" },
  { id: "a06", word: "fish", meaning: "さかな", level: 1, category: "animals", emoji: "🐟" },
  { id: "a07", word: "lion", meaning: "ライオン", level: 1, category: "animals", emoji: "🦁" },
  { id: "a08", word: "bear", meaning: "くま", level: 1, category: "animals", emoji: "🐻" },

  { id: "c01", word: "red", meaning: "あか", level: 1, category: "colors", emoji: "🔴" },
  { id: "c02", word: "blue", meaning: "あお", level: 1, category: "colors", emoji: "🔵" },
  { id: "c03", word: "green", meaning: "みどり", level: 1, category: "colors", emoji: "🟢" },
  { id: "c04", word: "yellow", meaning: "きいろ", level: 1, category: "colors", emoji: "🟡" },
  { id: "c05", word: "white", meaning: "しろ", level: 1, category: "colors", emoji: "⚪" },
  { id: "c06", word: "black", meaning: "くろ", level: 1, category: "colors", emoji: "⚫" },
  { id: "c07", word: "pink", meaning: "ピンク", level: 1, category: "colors", emoji: "🩷" },
  { id: "c08", word: "brown", meaning: "ちゃいろ", level: 1, category: "colors", emoji: "🟤" },

  { id: "n01", word: "one", meaning: "いち（1）", level: 1, category: "numbers", emoji: "1️⃣" },
  { id: "n02", word: "two", meaning: "に（2）", level: 1, category: "numbers", emoji: "2️⃣" },
  { id: "n03", word: "three", meaning: "さん（3）", level: 1, category: "numbers", emoji: "3️⃣" },
  { id: "n04", word: "four", meaning: "よん（4）", level: 1, category: "numbers", emoji: "4️⃣" },
  { id: "n05", word: "five", meaning: "ご（5）", level: 1, category: "numbers", emoji: "5️⃣" },
  { id: "n06", word: "six", meaning: "ろく（6）", level: 1, category: "numbers", emoji: "6️⃣" },
  { id: "n07", word: "seven", meaning: "なな（7）", level: 1, category: "numbers", emoji: "7️⃣" },
  { id: "n08", word: "eight", meaning: "はち（8）", level: 1, category: "numbers", emoji: "8️⃣" },

  { id: "f01", word: "apple", meaning: "りんご", level: 1, category: "food", emoji: "🍎" },
  { id: "f02", word: "milk", meaning: "ミルク・牛乳", level: 1, category: "food", emoji: "🥛" },
  { id: "f03", word: "bread", meaning: "パン", level: 1, category: "food", emoji: "🍞" },
  { id: "f04", word: "egg", meaning: "たまご", level: 1, category: "food", emoji: "🥚" },
  { id: "f05", word: "rice", meaning: "ごはん・米", level: 1, category: "food", emoji: "🍚" },
  { id: "f06", word: "cake", meaning: "ケーキ", level: 1, category: "food", emoji: "🍰" },
  { id: "f07", word: "juice", meaning: "ジュース", level: 1, category: "food", emoji: "🧃" },
  { id: "f08", word: "banana", meaning: "バナナ", level: 1, category: "food", emoji: "🍌" },
];

export function wordsForCategory(level: number, category: string): WordEntry[] {
  return WORDS.filter((w) => w.level === level && w.category === category);
}

export function wordsForLevel(level: number): WordEntry[] {
  return WORDS.filter((w) => w.level === level);
}
