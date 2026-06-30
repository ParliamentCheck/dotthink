import { LEVELS } from "../data/levels";
import type { SaveData } from "../game/types";

interface Props {
  save: SaveData;
  onSelect: (level: number) => void;
  onBack: () => void;
}

export function LevelSelect({ save, onSelect, onBack }: Props) {
  return (
    <div className="screen">
      <h2 className="screen-title">レベルをえらぼう</h2>
      <div className="card-list">
        {LEVELS.map((lv) => {
          const medal = save.levels[lv.level]?.medal ?? false;
          return (
            <button key={lv.level} className="level-card" onClick={() => onSelect(lv.level)}>
              <div className="level-card-badge">{medal ? "🏅" : `Lv.${lv.level}`}</div>
              <div className="level-card-label">{lv.label}</div>
            </button>
          );
        })}
      </div>
      <button className="text-button" onClick={onBack}>
        ← タイトルへ
      </button>
    </div>
  );
}
