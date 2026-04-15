import { useState } from "react";
import ChessBoard from "./components/ChessBoard.jsx";
import GameInfo from "./components/GameInfo.jsx";
import PromotionModal from "./components/PromotionModal.jsx";
import {
  applyMove,
  createInitialGameState,
  getLegalMovesForSquare,
  getStatusMessage,
} from "./game/chess.js";

export default function App() {
  const [gameState, setGameState] = useState(createInitialGameState);
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [promotionMove, setPromotionMove] = useState(null);

  const legalMoves =
    selectedSquare && !promotionMove
      ? getLegalMovesForSquare(gameState, selectedSquare)
      : [];

  function handleSquareClick(square) {
    if (gameState.gameOver || promotionMove) {
      return;
    }

    const piece = gameState.board[square.row][square.col];

    if (selectedSquare) {
      const chosenMove = legalMoves.find(
        (move) => move.to.row === square.row && move.to.col === square.col,
      );

      if (chosenMove) {
        if (chosenMove.promotionRequired) {
          setPromotionMove(chosenMove);
        } else {
          setGameState((currentState) => applyMove(currentState, chosenMove));
        }

        setSelectedSquare(null);
        return;
      }
    }

    if (piece && piece.color === gameState.currentPlayer) {
      setSelectedSquare(square);
      return;
    }

    setSelectedSquare(null);
  }

  function handlePromotionChoice(pieceType) {
    if (!promotionMove) {
      return;
    }

    setGameState((currentState) => applyMove(currentState, promotionMove, pieceType));
    setPromotionMove(null);
  }

  function handleReset() {
    setGameState(createInitialGameState());
    setSelectedSquare(null);
    setPromotionMove(null);
  }

  return (
    <>
      <main className="app-shell">
        <section className="board-panel">
          <ChessBoard
            board={gameState.board}
            currentPlayer={gameState.currentPlayer}
            selectedSquare={selectedSquare}
            legalMoves={legalMoves}
            lastMove={gameState.lastMove}
            checkedColor={gameState.checkedColor}
            onSquareClick={handleSquareClick}
          />
        </section>
        <GameInfo
          currentPlayer={gameState.currentPlayer}
          statusMessage={getStatusMessage(gameState)}
          gameStatus={gameState.gameStatus}
          moveHistory={gameState.moveHistory}
          onReset={handleReset}
        />
      </main>
      {promotionMove ? (
        <PromotionModal
          color={promotionMove.piece.color}
          onChoose={handlePromotionChoice}
        />
      ) : null}
    </>
  );
}
