import { wordsForCategory, wordsForLevel } from "../data/words";
import { BOSS_CATEGORY } from "../game/types";
import type { SaveData } from "../game/types";

interface Props {
  level: number;
  category: string;
  save: SaveData;
  onClose: () => void;
}

function statusLabel(save: SaveData, wordId: string): { text: string; cls: string } {
  const status = save.words[wordId];
  if (!status) return { text: "まだ", cls: "status-new" };
  if (status.cleared) return { text: "せいかい済み", cls: "status-cleared" };
  if (status.passed) return { text: "パスした", cls: "status-passed" };
  return { text: "まだ", cls: "status-new" };
}

export function WordBookModal({ level, category, save, onClose }: Props) {
  const words =
    category === BOSS_CATEGORY ? wordsForLevel(level) : wordsForCategory(level, category);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3 className="screen-title">単語帳</h3>
        <ul className="wordbook-list">
          {words.map((w) => {
            const status = statusLabel(save, w.id);
            return (
              <li key={w.id} className="wordbook-item">
                <span className="wordbook-emoji">{w.emoji}</span>
                <span className="wordbook-word">{w.word}</span>
                <span className="wordbook-meaning">{w.meaning}</span>
                <span className={`wordbook-status ${status.cls}`}>{status.text}</span>
              </li>
            );
          })}
        </ul>
        <button className="big-button" onClick={onClose}>
          とじる
        </button>
      </div>
    </div>
  );
}
