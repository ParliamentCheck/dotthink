import { useEffect, useMemo, useRef, useState } from "react";
import { wordsForCategory, wordsForLevel } from "../data/words";
import { BOSS_CATEGORY } from "../game/types";
import type { Direction, WordEntry } from "../game/types";
import { computeQuestionScore } from "../game/scoring";
import { playCorrectSound, playPassSound, playWrongSound } from "../game/sound";

export interface PlayResult {
  correctCount: number;
  passCount: number;
  score: number;
  wordResults: { id: string; passed: boolean; score: number }[];
}

interface Props {
  level: number;
  category: string;
  onFinish: (result: PlayResult) => void;
}

type Phase = "answering" | "correct" | "passed";

const BOSS_QUESTION_COUNT = 15;

interface QueueItem {
  word: WordEntry;
  direction: Direction;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function meaningAnswerCandidates(meaning: string): string[] {
  const cleaned = meaning.replace(/[（(].*?[）)]/g, "").trim();
  return cleaned
    .split("・")
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildQueue(level: number, category: string): QueueItem[] {
  const base =
    category === BOSS_CATEGORY ? wordsForLevel(level) : wordsForCategory(level, category);
  const shuffled = shuffle(base);
  const picked = category === BOSS_CATEGORY ? shuffled.slice(0, BOSS_QUESTION_COUNT) : shuffled;
  return picked.map((word) => ({
    word,
    direction: Math.random() < 0.5 ? "spelling" : "meaning",
  }));
}

export function PlayScreen({ level, category, onFinish }: Props) {
  const queue = useMemo<QueueItem[]>(() => buildQueue(level, category), [level, category]);

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<Phase>("answering");
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [lastGain, setLastGain] = useState(0);
  const [shake, setShake] = useState(false);
  const resultsRef = useRef<{ id: string; passed: boolean; score: number }[]>([]);
  const scoreRef = useRef(0);
  const startTimeRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const item = queue[index];

  useEffect(() => {
    startTimeRef.current = performance.now();
    setInput("");
    setPhase("answering");
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [index]);

  useEffect(() => {
    if (phase === "answering") {
      inputRef.current?.focus();
    }
  }, [phase, index]);

  if (!item) return null;
  const { word, direction } = item;

  function advance() {
    if (index + 1 >= queue.length) {
      const results = resultsRef.current;
      onFinish({
        correctCount: results.filter((r) => !r.passed).length,
        passCount: results.filter((r) => r.passed).length,
        score: scoreRef.current,
        wordResults: results,
      });
    } else {
      setIndex((i) => i + 1);
    }
  }

  function handleCorrect() {
    const elapsed = (performance.now() - startTimeRef.current) / 1000;
    const gain = computeQuestionScore(elapsed, combo);
    setLastGain(gain);
    scoreRef.current += gain;
    setScore(scoreRef.current);
    setCombo((c) => c + 1);
    resultsRef.current = [...resultsRef.current, { id: word.id, passed: false, score: gain }];
    setPhase("correct");
    playCorrectSound();
    timeoutRef.current = setTimeout(advance, 700);
  }

  function handleSpellingChange(value: string) {
    if (phase !== "answering") return;
    setInput(value);
    if (value.toLowerCase() === word.word.toLowerCase()) {
      handleCorrect();
    }
  }

  function handleMeaningSubmit() {
    if (phase !== "answering") return;
    if (meaningAnswerCandidates(word.meaning).includes(input.trim())) {
      handleCorrect();
    } else {
      playWrongSound();
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  function handlePass() {
    if (phase !== "answering") return;
    setCombo(0);
    resultsRef.current = [...resultsRef.current, { id: word.id, passed: true, score: 0 }];
    setPhase("passed");
    playPassSound();
    timeoutRef.current = setTimeout(advance, 1200);
  }

  const letters = useMemo(() => {
    if (direction !== "spelling") return [];
    const len = Math.max(word.word.length, input.length);
    const arr: { char: string; state: "empty" | "correct" | "wrong" }[] = [];
    for (let i = 0; i < len; i++) {
      const typed = input[i];
      if (typed === undefined) {
        arr.push({ char: "", state: "empty" });
      } else {
        const target = word.word[i];
        const ok = target !== undefined && typed.toLowerCase() === target.toLowerCase();
        arr.push({ char: typed.toUpperCase(), state: ok ? "correct" : "wrong" });
      }
    }
    return arr;
  }, [direction, word.word, input]);

  return (
    <div className="screen play-screen">
      <div className="play-hud">
        <span className="hud-badge">スコア {score}</span>
        <span className="hud-badge">コンボ {combo}</span>
        <span className="hud-badge">
          {index + 1} / {queue.length}
        </span>
      </div>

      <div className="prompt-card">
        {word.emoji && <div className="prompt-emoji">{word.emoji}</div>}
        <div className="prompt-meaning">{direction === "spelling" ? word.meaning : word.word}</div>
        <div className="prompt-instruction">
          {direction === "spelling" ? "スペルを入力してね" : "いみを日本語で入力してね"}
        </div>
      </div>

      {direction === "spelling" ? (
        <div className="letter-row">
          {letters.map((l, i) => (
            <span key={i} className={`letter-box ${l.state}`}>
              {l.char}
            </span>
          ))}
        </div>
      ) : null}

      {phase === "passed" && (
        <div className="reveal-answer">
          こたえ: {direction === "spelling" ? word.word : word.meaning}
        </div>
      )}
      {phase === "correct" && <div className="gain-popup">+{lastGain}</div>}

      {direction === "spelling" ? (
        <input
          ref={inputRef}
          className="type-input"
          value={input}
          disabled={phase !== "answering"}
          onChange={(e) => handleSpellingChange(e.target.value)}
          placeholder="ここにタイプしてね"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
      ) : (
        <>
          <input
            ref={inputRef}
            className={`type-input meaning-input ${shake ? "shake" : ""}`}
            value={input}
            disabled={phase !== "answering"}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleMeaningSubmit();
              }
            }}
            placeholder="いみを入力してEnter"
          />
          <button
            className="text-button"
            onClick={handleMeaningSubmit}
            disabled={phase !== "answering"}
          >
            こたえる
          </button>
        </>
      )}

      <button
        className="text-button pass-button"
        onClick={handlePass}
        disabled={phase !== "answering"}
      >
        わからない（パス）
      </button>
    </div>
  );
}
