import { getLevel } from "../data/levels";
import { BOSS_CATEGORY, cellId } from "../game/types";
import type { SaveData } from "../game/types";

interface Props {
  level: number;
  save: SaveData;
  onSelectCell: (category: string) => void;
  onShowWordbook: (category: string) => void;
  onBack: () => void;
}

function Stars({ count }: { count: number }) {
  return (
    <div className="stars">
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= count ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function QuestMap({ level, save, onSelectCell, onShowWordbook, onBack }: Props) {
  const levelInfo = getLevel(level);
  if (!levelInfo) return null;

  const cellsCleared = levelInfo.categories.every(
    (c) => save.cells[cellId(level, c.id)]?.cleared,
  );
  const bossProgress = save.cells[cellId(level, BOSS_CATEGORY)];
  const medal = save.levels[level]?.medal ?? false;
  const bossIndex = levelInfo.categories.length;

  return (
    <div className="screen">
      <h2 className="screen-title">クエストマップ — {levelInfo.label}</h2>
      <div className="quest-path">
        {levelInfo.categories.map((cat, i) => {
          const progress = save.cells[cellId(level, cat.id)];
          return (
            <div key={cat.id} className={`quest-step ${i % 2 === 0 ? "align-left" : "align-right"}`}>
              <div className="quest-node">
                <button className="cell-button" onClick={() => onSelectCell(cat.id)}>
                  <div className="cell-emoji">{cat.emoji}</div>
                  <div className="cell-label">{cat.label}</div>
                  <Stars count={progress?.stars ?? 0} />
                </button>
                <button
                  className="wordbook-button"
                  onClick={() => onShowWordbook(cat.id)}
                  aria-label={`${cat.label}の単語帳`}
                  title="単語帳"
                >
                  📖
                </button>
              </div>
            </div>
          );
        })}

        <div className={`quest-step ${bossIndex % 2 === 0 ? "align-left" : "align-right"}`}>
          <div className="quest-node">
            <button
              className={cellsCleared ? "cell-button boss-button" : "cell-button boss-button locked"}
              onClick={() => cellsCleared && onSelectCell(BOSS_CATEGORY)}
              disabled={!cellsCleared}
            >
              <div className="cell-emoji">{medal ? "🏅" : cellsCleared ? "🚪" : "🔒"}</div>
              <div className="cell-label">ボスせん</div>
              {cellsCleared && <Stars count={bossProgress?.stars ?? 0} />}
            </button>
          </div>
        </div>
      </div>
      <button className="text-button" onClick={onBack}>
        ← レベルせんたくへ
      </button>
    </div>
  );
}
