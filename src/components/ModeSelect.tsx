import { BOSS_CATEGORY } from "../game/types";
import type { Mode } from "../game/types";
import { getLevel } from "../data/levels";

interface Props {
  level: number;
  category: string;
  onSelect: (mode: Mode) => void;
  onBack: () => void;
}

export function ModeSelect({ level, category, onSelect, onBack }: Props) {
  const levelInfo = getLevel(level);
  const catLabel =
    category === BOSS_CATEGORY
      ? "ボスせん"
      : levelInfo?.categories.find((c) => c.id === category)?.label ?? category;

  return (
    <div className="screen">
      <h2 className="screen-title">{catLabel} — モードをえらぼう</h2>
      <div className="mode-list">
        <button className="mode-card" onClick={() => onSelect("meaning")}>
          <div className="cell-emoji">👀</div>
          <div className="cell-label">みるモード</div>
          <p className="mode-desc">意味とイラストを見て、スペルを入力</p>
        </button>
        <button className="mode-card" onClick={() => onSelect("listening")}>
          <div className="cell-emoji">🎧</div>
          <div className="cell-label">きくモード</div>
          <p className="mode-desc">発音を聞いて、スペルを入力</p>
        </button>
      </div>
      <button className="text-button" onClick={onBack}>
        ← マップへ
      </button>
    </div>
  );
}
