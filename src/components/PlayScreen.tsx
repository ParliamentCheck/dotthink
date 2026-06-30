import { useEffect, useMemo, useRef, useState } from "react";
import { wordsForCategory, wordsForLevel } from "../data/words";
import { BOSS_CATEGORY } from "../game/types";
import type { Mode, WordEntry } from "../game/types";
import { computeQuestionScore } from "../game/scoring";
import { playCorrectSound, playPassSound, speak } from "../game/sound";

export interface PlayResult {
  correctCount: number;
  passCount: number;
  score: number;
  wordResults: { id: string; passed: boolean }[];
}

interface Props {
  level: number;
  category: string;
  mode: Mode;
  onFinish: (result: PlayResult) => void;
}

type Phase = "answering" | "correct" | "passed";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PlayScreen({ level, category, mode, onFinish }: Props) {
  const queue = useMemo<WordEntry[]>(() => {
    const base =
      category === BOSS_CATEGORY ? wordsForLevel(level) : wordsForCategory(level, category);
    return shuffle(base);
  }, [level, category]);

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<Phase>("answering");
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [lastGain, setLastGain] = useState(0);
  const resultsRef = useRef<{ id: string; passed: boolean }[]>([]);
  const scoreRef = useRef(0);
  const startTimeRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const word = queue[index];

  useEffect(() => {
    startTimeRef.current = performance.now();
    setInput("");
    setPhase("answering");
    if (mode === "listening" && word) {
      speak(word.word);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  if (!word) return null;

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

  function handleChange(value: string) {
    if (phase !== "answering") return;
    setInput(value);
    if (value.toLowerCase() === word.word.toLowerCase()) {
      const elapsed = (performance.now() - startTimeRef.current) / 1000;
      const gain = computeQuestionScore(elapsed, combo);
      setLastGain(gain);
      scoreRef.current += gain;
      setScore(scoreRef.current);
      setCombo((c) => c + 1);
      resultsRef.current = [...resultsRef.current, { id: word.id, passed: false }];
      setPhase("correct");
      playCorrectSound();
      timeoutRef.current = setTimeout(advance, 700);
    }
  }

  function handlePass() {
    if (phase !== "answering") return;
    setCombo(0);
    resultsRef.current = [...resultsRef.current, { id: word.id, passed: true }];
    setPhase("passed");
    playPassSound();
    timeoutRef.current = setTimeout(advance, 1200);
  }

  const letters = useMemo(() => {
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
  }, [word.word, input]);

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
        {mode === "meaning" ? (
          <>
            <div className="prompt-emoji">{word.emoji}</div>
            <div className="prompt-meaning">{word.meaning}</div>
          </>
        ) : (
          <>
            <div className="prompt-emoji">🔊</div>
            <button
              className="text-button"
              onClick={() => speak(word.word)}
              disabled={phase !== "answering"}
            >
              もう一度きく
            </button>
            {phase !== "answering" && <div className="prompt-meaning">{word.meaning}</div>}
          </>
        )}
      </div>

      <div className="letter-row">
        {letters.map((l, i) => (
          <span key={i} className={`letter-box ${l.state}`}>
            {l.char}
          </span>
        ))}
      </div>

      {phase === "passed" && (
        <div className="reveal-answer">こたえ: {word.word}</div>
      )}
      {phase === "correct" && <div className="gain-popup">+{lastGain}</div>}

      <input
        className="type-input"
        value={input}
        autoFocus
        disabled={phase !== "answering"}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="ここにタイプしてね"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
      />

      <button className="text-button pass-button" onClick={handlePass} disabled={phase !== "answering"}>
        わからない（パス）
      </button>
    </div>
  );
}
