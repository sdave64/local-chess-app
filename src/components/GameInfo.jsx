function formatTurnLabel(color) {
  return color === "white" ? "White" : "Black";
}

export default function GameInfo({
  currentPlayer,
  statusMessage,
  gameStatus,
  moveHistory,
  onReset,
}) {
  return (
    <aside className="info-panel">
      <div className="panel-header">
        <p className="eyebrow">React + Vite Chess</p>
        <h1>Local Chess App</h1>
        <p className="panel-copy">
          A two-player chess board with full move validation running in the
          browser.
        </p>
      </div>

      <section className="status-card">
        <h2>Game Status</h2>
        <div className="status-row">
          <span>Turn</span>
          <strong>{formatTurnLabel(currentPlayer)}</strong>
        </div>
        <div className="status-row">
          <span>State</span>
          <strong>{gameStatus}</strong>
        </div>
        <p className="status-message">{statusMessage}</p>
        <button type="button" className="reset-button" onClick={onReset}>
          New Game
        </button>
      </section>

      <section className="status-card">
        <h2>Move History</h2>
        {moveHistory.length === 0 ? (
          <p className="empty-history">No moves yet.</p>
        ) : (
          <ol className="move-list">
            {pairMoves(moveHistory).map((pair, index) => (
              <li key={`move-pair-${index}`} className="move-list-row">
                <span className="move-number">{index + 1}.</span>
                <span>{pair.white ?? ""}</span>
                <span>{pair.black ?? ""}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="status-card">
        <h2>Controls</h2>
        <p>
          Click one of your pieces to see legal moves, then click a highlighted
          square to play the move.
        </p>
      </section>
    </aside>
  );
}

function pairMoves(moveHistory) {
  const rows = [];

  for (let index = 0; index < moveHistory.length; index += 2) {
    rows.push({
      white: moveHistory[index]?.notation,
      black: moveHistory[index + 1]?.notation,
    });
  }

  return rows;
}
