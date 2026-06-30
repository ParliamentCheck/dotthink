interface Props {
  onStart: () => void;
}

export function TitleScreen({ onStart }: Props) {
  return (
    <div className="screen title-screen">
      <div className="title-emoji">🗺️✨📖</div>
      <h1 className="title-logo">英単語クエスト</h1>
      <p className="title-sub">たんごをおぼえて、ぼうけんしよう！</p>
      <button className="big-button" onClick={onStart}>
        はじめる
      </button>
    </div>
  );
}
