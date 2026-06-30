import { useState } from "react";
import "./App.css";
import { TitleScreen } from "./components/TitleScreen";
import { LevelSelect } from "./components/LevelSelect";
import { QuestMap } from "./components/QuestMap";
import { WordBookModal } from "./components/WordBookModal";
import { ModeSelect } from "./components/ModeSelect";
import { PlayScreen } from "./components/PlayScreen";
import type { PlayResult } from "./components/PlayScreen";
import { ResultScreen } from "./components/ResultScreen";
import { BOSS_CATEGORY, cellId } from "./game/types";
import type { Mode, SaveData } from "./game/types";
import { computeStars } from "./game/scoring";
import { loadSave, recordCellResult, recordMedal, recordWordStatus } from "./game/storage";
import { playClearSound, playMedalSound } from "./game/sound";

type Screen =
  | { name: "title" }
  | { name: "levelSelect" }
  | { name: "map"; level: number }
  | { name: "modeSelect"; level: number; category: string }
  | { name: "play"; level: number; category: string; mode: Mode }
  | {
      name: "result";
      level: number;
      category: string;
      stars: number;
      correctCount: number;
      passCount: number;
      score: number;
      medalAwarded: boolean;
    };

function App() {
  const [screen, setScreen] = useState<Screen>({ name: "title" });
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [wordbookCategory, setWordbookCategory] = useState<string | null>(null);

  function handlePlayFinish(level: number, category: string, result: PlayResult) {
    const stars = computeStars(result.passCount);
    let next = save;
    for (const r of result.wordResults) {
      next = recordWordStatus(next, r.id, r.passed);
    }
    next = recordCellResult(next, cellId(level, category), stars, result.score);

    let medalAwarded = false;
    if (category === BOSS_CATEGORY && !save.levels[level]?.medal) {
      next = recordMedal(next, level);
      medalAwarded = true;
    }
    setSave(next);
    medalAwarded ? playMedalSound() : playClearSound();

    setScreen({
      name: "result",
      level,
      category,
      stars,
      correctCount: result.correctCount,
      passCount: result.passCount,
      score: result.score,
      medalAwarded,
    });
  }

  switch (screen.name) {
    case "title":
      return <TitleScreen onStart={() => setScreen({ name: "levelSelect" })} />;

    case "levelSelect":
      return (
        <LevelSelect
          save={save}
          onSelect={(level) => setScreen({ name: "map", level })}
          onBack={() => setScreen({ name: "title" })}
        />
      );

    case "map":
      return (
        <>
          <QuestMap
            level={screen.level}
            save={save}
            onSelectCell={(category) =>
              setScreen({ name: "modeSelect", level: screen.level, category })
            }
            onShowWordbook={(category) => setWordbookCategory(category)}
            onBack={() => setScreen({ name: "levelSelect" })}
          />
          {wordbookCategory && (
            <WordBookModal
              level={screen.level}
              category={wordbookCategory}
              save={save}
              onClose={() => setWordbookCategory(null)}
            />
          )}
        </>
      );

    case "modeSelect":
      return (
        <ModeSelect
          level={screen.level}
          category={screen.category}
          onSelect={(mode) =>
            setScreen({ name: "play", level: screen.level, category: screen.category, mode })
          }
          onBack={() => setScreen({ name: "map", level: screen.level })}
        />
      );

    case "play":
      return (
        <PlayScreen
          level={screen.level}
          category={screen.category}
          mode={screen.mode}
          onFinish={(result) => handlePlayFinish(screen.level, screen.category, result)}
        />
      );

    case "result":
      return (
        <ResultScreen
          correctCount={screen.correctCount}
          passCount={screen.passCount}
          score={screen.score}
          stars={screen.stars}
          isBoss={screen.category === BOSS_CATEGORY}
          medalAwarded={screen.medalAwarded}
          onRetry={() =>
            setScreen({ name: "modeSelect", level: screen.level, category: screen.category })
          }
          onMap={() => setScreen({ name: "map", level: screen.level })}
        />
      );

    default:
      return null;
  }
}

export default App;
