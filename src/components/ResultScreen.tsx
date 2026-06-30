interface Props {
  correctCount: number;
  passCount: number;
  score: number;
  stars: number;
  isBoss: boolean;
  medalAwarded: boolean;
  onRetry: () => void;
  onMap: () => void;
}

export function ResultScreen({
  correctCount,
  passCount,
  score,
  stars,
  isBoss,
  medalAwarded,
  onRetry,
  onMap,
}: Props) {
  return (
    <div className="screen result-screen">
      {medalAwarded && (
        <div className="medal-banner">
          🏅 ボスせんクリア！メダルをかくとく！
        </div>
      )}
      <h2 className="screen-title">{isBoss ? "ボスせん けっか" : "けっか"}</h2>
      <div className="stars big-stars">
        {[1, 2, 3].map((i) => (
          <span key={i} className={i <= stars ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>
      <div className="result-stats">
        <div>せいかい: {correctCount}</div>
        <div>パス: {passCount}</div>
        <div>スコア: {score}</div>
      </div>
      <div className="result-buttons">
        <button className="big-button" onClick={onRetry}>
          もう一度
        </button>
        <button className="big-button secondary" onClick={onMap}>
          マップへ
        </button>
      </div>
    </div>
  );
}
