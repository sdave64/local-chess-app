import { areSquaresEqual, getPieceSymbol, getSquareLabel } from "../game/chess.js";

const FILE_LABELS = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANK_LABELS = ["8", "7", "6", "5", "4", "3", "2", "1"];

export default function ChessBoard({
  board,
  currentPlayer,
  selectedSquare,
  legalMoves,
  lastMove,
  checkedColor,
  onSquareClick,
}) {
  return (
    <div className="board-frame">
      <div className="board-grid" role="grid" aria-label="Chess board">
        {board.map((row, rowIndex) =>
          row.map((piece, colIndex) => {
            const square = { row: rowIndex, col: colIndex };
            const isDark = (rowIndex + colIndex) % 2 === 1;
            const isSelected = areSquaresEqual(selectedSquare, square);
            const isLegalMove = legalMoves.some((move) =>
              areSquaresEqual(move.to, square),
            );
            const isLastMove =
              lastMove &&
              (areSquaresEqual(lastMove.from, square) ||
                areSquaresEqual(lastMove.to, square));
            const isCheckedKing =
              piece?.type === "king" &&
              piece.color === checkedColor;
            const className = [
              "board-square",
              isDark ? "board-square-dark" : "board-square-light",
              isSelected ? "board-square-selected" : "",
              isLegalMove ? "board-square-legal" : "",
              isLastMove ? "board-square-last-move" : "",
              isCheckedKing ? "board-square-check" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={`${rowIndex}-${colIndex}`}
                type="button"
                className={className}
                onClick={() => onSquareClick(square)}
                aria-label={`${getSquareLabel(square, piece)}. ${currentPlayer} to move.`}
                role="gridcell"
              >
                {colIndex === 0 ? (
                  <span className="rank-label">{RANK_LABELS[rowIndex]}</span>
                ) : null}
                {rowIndex === board.length - 1 ? (
                  <span className="file-label">{FILE_LABELS[colIndex]}</span>
                ) : null}
                {isLegalMove ? (
                  <span
                    className={`move-indicator ${
                      piece ? "move-indicator-capture" : ""
                    }`}
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={`piece piece-${piece?.color ?? "empty"}`}
                  aria-hidden="true"
                >
                  {getPieceSymbol(piece)}
                </span>
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}
