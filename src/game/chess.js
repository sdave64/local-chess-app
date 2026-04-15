const BOARD_SIZE = 8;
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const PIECE_NAMES = {
  pawn: "Pawn",
  rook: "Rook",
  knight: "Knight",
  bishop: "Bishop",
  queen: "Queen",
  king: "King",
};

export const PROMOTION_OPTIONS = ["queen", "rook", "bishop", "knight"];

export function createInitialGameState() {
  return {
    board: createInitialBoard(),
    currentPlayer: "white",
    enPassant: null,
    lastMove: null,
    moveHistory: [],
    gameStatus: "active",
    checkedColor: null,
    winner: null,
    gameOver: false,
  };
}

export function createInitialBoard() {
  const board = createEmptyBoard();
  const backRank = [
    "rook",
    "knight",
    "bishop",
    "queen",
    "king",
    "bishop",
    "knight",
    "rook",
  ];

  for (let col = 0; col < BOARD_SIZE; col += 1) {
    board[0][col] = createPiece(backRank[col], "black");
    board[1][col] = createPiece("pawn", "black");
    board[6][col] = createPiece("pawn", "white");
    board[7][col] = createPiece(backRank[col], "white");
  }

  return board;
}

export function getSquareName(square) {
  return `${FILES[square.col]}${BOARD_SIZE - square.row}`;
}

export function getSquareLabel(square, piece) {
  const base = getSquareName(square);

  if (!piece) {
    return `${base}, empty square`;
  }

  return `${base}, ${piece.color} ${PIECE_NAMES[piece.type]}`;
}

export function getPieceSymbol(piece) {
  if (!piece) {
    return "";
  }

  const symbols = {
    white: {
      king: "♔",
      queen: "♕",
      rook: "♖",
      bishop: "♗",
      knight: "♘",
      pawn: "♙",
    },
    black: {
      king: "♚",
      queen: "♛",
      rook: "♜",
      bishop: "♝",
      knight: "♞",
      pawn: "♟",
    },
  };

  return symbols[piece.color][piece.type];
}

export function getLegalMovesForSquare(gameState, square) {
  const piece = getPiece(gameState.board, square);

  if (!piece) {
    return [];
  }

  const pseudoMoves = getPseudoMoves(gameState, square, piece);

  return pseudoMoves.filter((move) => {
    const nextBoard = simulateMove(gameState.board, move, "queen");

    return !isKingInCheck(nextBoard, piece.color);
  });
}

export function getAllLegalMoves(gameState, color) {
  const legalMoves = [];

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const piece = gameState.board[row][col];

      if (!piece || piece.color !== color) {
        continue;
      }

      legalMoves.push(...getLegalMovesForSquare(gameState, { row, col }));
    }
  }

  return legalMoves;
}

export function applyMove(gameState, move, promotionPiece = "queen") {
  const board = simulateMove(gameState.board, move, promotionPiece);
  const nextPlayer = getOpponentColor(gameState.currentPlayer);
  const enPassant = move.isDoubleStep
    ? {
        target: {
          row: (move.from.row + move.to.row) / 2,
          col: move.from.col,
        },
        pawn: {
          row: move.to.row,
          col: move.to.col,
        },
        availableTo: nextPlayer,
      }
    : null;

  const nextState = {
    board,
    currentPlayer: nextPlayer,
    enPassant,
    lastMove: {
      from: move.from,
      to: move.to,
    },
    moveHistory: [
      ...gameState.moveHistory,
      formatMoveEntry(gameState.board, move, promotionPiece),
    ],
    gameStatus: "active",
    checkedColor: null,
    winner: null,
    gameOver: false,
  };

  const nextPlayerMoves = getAllLegalMoves(nextState, nextPlayer);
  const nextPlayerInCheck = isKingInCheck(board, nextPlayer);

  if (nextPlayerMoves.length === 0 && nextPlayerInCheck) {
    return {
      ...nextState,
      gameStatus: "checkmate",
      checkedColor: nextPlayer,
      winner: gameState.currentPlayer,
      gameOver: true,
    };
  }

  if (nextPlayerMoves.length === 0) {
    return {
      ...nextState,
      gameStatus: "stalemate",
      gameOver: true,
    };
  }

  if (nextPlayerInCheck) {
    return {
      ...nextState,
      gameStatus: "check",
      checkedColor: nextPlayer,
    };
  }

  return nextState;
}

export function getStatusMessage(gameState) {
  if (gameState.gameStatus === "checkmate") {
    return `${capitalize(gameState.winner)} wins by checkmate.`;
  }

  if (gameState.gameStatus === "stalemate") {
    return "Draw by stalemate.";
  }

  if (gameState.gameStatus === "check") {
    return `${capitalize(gameState.checkedColor)} is in check.`;
  }

  return `${capitalize(gameState.currentPlayer)} to move.`;
}

export function areSquaresEqual(first, second) {
  if (!first || !second) {
    return false;
  }

  return first.row === second.row && first.col === second.col;
}

function createPiece(type, color) {
  return {
    type,
    color,
    hasMoved: false,
  };
}

function createEmptyBoard() {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null),
  );
}

function cloneBoard(board) {
  return board.map((row) =>
    row.map((piece) => (piece ? { ...piece } : null)),
  );
}

function getPiece(board, square) {
  return board[square.row]?.[square.col] ?? null;
}

function getOpponentColor(color) {
  return color === "white" ? "black" : "white";
}

function isInBounds(row, col) {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

function findKing(board, color) {
  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const piece = board[row][col];

      if (piece?.type === "king" && piece.color === color) {
        return { row, col };
      }
    }
  }

  return null;
}

function isKingInCheck(board, color) {
  const kingSquare = findKing(board, color);

  if (!kingSquare) {
    return false;
  }

  return isSquareAttacked(board, kingSquare, getOpponentColor(color));
}

function isSquareAttacked(board, square, attackerColor) {
  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const piece = board[row][col];

      if (!piece || piece.color !== attackerColor) {
        continue;
      }

      const attacks = getAttackSquares(board, { row, col }, piece);

      if (attacks.some((target) => areSquaresEqual(target, square))) {
        return true;
      }
    }
  }

  return false;
}

function getAttackSquares(board, from, piece) {
  switch (piece.type) {
    case "pawn":
      return getPawnAttackSquares(from, piece.color);
    case "rook":
      return getSlidingAttackSquares(board, from, [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ]);
    case "bishop":
      return getSlidingAttackSquares(board, from, [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
    case "queen":
      return getSlidingAttackSquares(board, from, [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
    case "knight":
      return getKnightTargets(from);
    case "king":
      return getKingTargets(from);
    default:
      return [];
  }
}

function getPseudoMoves(gameState, from, piece) {
  switch (piece.type) {
    case "pawn":
      return getPawnMoves(gameState, from, piece);
    case "rook":
      return getSlidingMoves(gameState.board, from, piece, [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ]);
    case "bishop":
      return getSlidingMoves(gameState.board, from, piece, [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
    case "queen":
      return getSlidingMoves(gameState.board, from, piece, [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]);
    case "knight":
      return getKnightMoves(gameState.board, from, piece);
    case "king":
      return getKingMoves(gameState, from, piece);
    default:
      return [];
  }
}

function getPawnAttackSquares(from, color) {
  const direction = color === "white" ? -1 : 1;
  const targets = [];

  for (const colOffset of [-1, 1]) {
    const row = from.row + direction;
    const col = from.col + colOffset;

    if (isInBounds(row, col)) {
      targets.push({ row, col });
    }
  }

  return targets;
}

function getSlidingAttackSquares(board, from, directions) {
  const squares = [];

  for (const [rowStep, colStep] of directions) {
    let row = from.row + rowStep;
    let col = from.col + colStep;

    while (isInBounds(row, col)) {
      squares.push({ row, col });

      if (board[row][col]) {
        break;
      }

      row += rowStep;
      col += colStep;
    }
  }

  return squares;
}

function getSlidingMoves(board, from, piece, directions) {
  const moves = [];

  for (const [rowStep, colStep] of directions) {
    let row = from.row + rowStep;
    let col = from.col + colStep;

    while (isInBounds(row, col)) {
      const targetPiece = board[row][col];

      if (!targetPiece) {
        moves.push(createMove(board, from, { row, col }));
      } else {
        if (targetPiece.color !== piece.color) {
          moves.push(createMove(board, from, { row, col }));
        }

        break;
      }

      row += rowStep;
      col += colStep;
    }
  }

  return moves;
}

function getKnightTargets(from) {
  const offsets = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ];

  return offsets
    .map(([rowOffset, colOffset]) => ({
      row: from.row + rowOffset,
      col: from.col + colOffset,
    }))
    .filter((target) => isInBounds(target.row, target.col));
}

function getKnightMoves(board, from, piece) {
  return getKnightTargets(from)
    .filter((target) => {
      const occupant = board[target.row][target.col];

      return !occupant || occupant.color !== piece.color;
    })
    .map((target) => createMove(board, from, target));
}

function getKingTargets(from) {
  const targets = [];

  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
      if (rowOffset === 0 && colOffset === 0) {
        continue;
      }

      const row = from.row + rowOffset;
      const col = from.col + colOffset;

      if (isInBounds(row, col)) {
        targets.push({ row, col });
      }
    }
  }

  return targets;
}

function getKingMoves(gameState, from, piece) {
  const board = gameState.board;
  const moves = getKingTargets(from)
    .filter((target) => {
      const occupant = board[target.row][target.col];

      return !occupant || occupant.color !== piece.color;
    })
    .map((target) => createMove(board, from, target));

  if (piece.hasMoved || isKingInCheck(board, piece.color)) {
    return moves;
  }

  const castleMoves = [];
  const row = from.row;
  const enemyColor = getOpponentColor(piece.color);

  const kingSideRook = board[row][7];
  const kingSidePath = [
    { row, col: 5 },
    { row, col: 6 },
  ];

  if (
    kingSideRook?.type === "rook" &&
    kingSideRook.color === piece.color &&
    !kingSideRook.hasMoved &&
    squaresAreEmpty(board, kingSidePath) &&
    !kingSidePath.some((square) => isSquareAttacked(board, square, enemyColor))
  ) {
    castleMoves.push({
      ...createMove(board, from, { row, col: 6 }),
      type: "castle",
      castleSide: "king",
      rookFrom: { row, col: 7 },
      rookTo: { row, col: 5 },
    });
  }

  const queenSideRook = board[row][0];
  const queenSidePath = [
    { row, col: 3 },
    { row, col: 2 },
    { row, col: 1 },
  ];

  if (
    queenSideRook?.type === "rook" &&
    queenSideRook.color === piece.color &&
    !queenSideRook.hasMoved &&
    squaresAreEmpty(board, queenSidePath) &&
    ![{ row, col: 3 }, { row, col: 2 }].some((square) =>
      isSquareAttacked(board, square, enemyColor),
    )
  ) {
    castleMoves.push({
      ...createMove(board, from, { row, col: 2 }),
      type: "castle",
      castleSide: "queen",
      rookFrom: { row, col: 0 },
      rookTo: { row, col: 3 },
    });
  }

  return [...moves, ...castleMoves];
}

function getPawnMoves(gameState, from, piece) {
  const board = gameState.board;
  const moves = [];
  const direction = piece.color === "white" ? -1 : 1;
  const startRow = piece.color === "white" ? 6 : 1;
  const promotionRow = piece.color === "white" ? 0 : 7;

  const oneStep = { row: from.row + direction, col: from.col };

  if (isInBounds(oneStep.row, oneStep.col) && !getPiece(board, oneStep)) {
    moves.push(
      createPawnMove(board, from, oneStep, {
        promotionRequired: oneStep.row === promotionRow,
      }),
    );

    const twoStep = { row: from.row + direction * 2, col: from.col };

    if (
      from.row === startRow &&
      isInBounds(twoStep.row, twoStep.col) &&
      !getPiece(board, twoStep)
    ) {
      moves.push(
        createPawnMove(board, from, twoStep, {
          isDoubleStep: true,
        }),
      );
    }
  }

  for (const colOffset of [-1, 1]) {
    const target = {
      row: from.row + direction,
      col: from.col + colOffset,
    };

    if (!isInBounds(target.row, target.col)) {
      continue;
    }

    const targetPiece = getPiece(board, target);

    if (targetPiece && targetPiece.color !== piece.color) {
      moves.push(
        createPawnMove(board, from, target, {
          promotionRequired: target.row === promotionRow,
        }),
      );
    }

    if (
      gameState.enPassant &&
      gameState.enPassant.availableTo === piece.color &&
      areSquaresEqual(gameState.enPassant.target, target)
    ) {
      moves.push({
        ...createPawnMove(board, from, target),
        type: "en-passant",
        capturedPiece: getPiece(board, gameState.enPassant.pawn),
        capturedSquare: gameState.enPassant.pawn,
      });
    }
  }

  return moves;
}

function createPawnMove(board, from, to, options = {}) {
  const move = createMove(board, from, to);

  return {
    ...move,
    ...options,
  };
}

function squaresAreEmpty(board, squares) {
  return squares.every((square) => !getPiece(board, square));
}

function createMove(board, from, to) {
  const piece = getPiece(board, from);
  const capturedPiece = getPiece(board, to);

  return {
    from,
    to,
    piece,
    capturedPiece,
    type: capturedPiece ? "capture" : "move",
    promotionRequired: false,
    isDoubleStep: false,
  };
}

function simulateMove(board, move, promotionPiece) {
  const nextBoard = cloneBoard(board);
  const movingPiece = nextBoard[move.from.row][move.from.col];

  nextBoard[move.from.row][move.from.col] = null;

  if (move.type === "castle") {
    nextBoard[move.to.row][move.to.col] = {
      ...movingPiece,
      hasMoved: true,
    };

    const rook = nextBoard[move.rookFrom.row][move.rookFrom.col];
    nextBoard[move.rookFrom.row][move.rookFrom.col] = null;
    nextBoard[move.rookTo.row][move.rookTo.col] = {
      ...rook,
      hasMoved: true,
    };

    return nextBoard;
  }

  if (move.type === "en-passant" && move.capturedSquare) {
    nextBoard[move.capturedSquare.row][move.capturedSquare.col] = null;
  }

  const promotedType = move.promotionRequired ? promotionPiece : movingPiece.type;

  nextBoard[move.to.row][move.to.col] = {
    ...movingPiece,
    type: promotedType,
    hasMoved: true,
  };

  return nextBoard;
}

function formatMoveEntry(board, move, promotionPiece) {
  const piece = getPiece(board, move.from);
  const from = getSquareName(move.from);
  const to = getSquareName(move.to);
  const captureMarker = move.capturedPiece ? "x" : "->";

  if (move.type === "castle") {
    return {
      color: piece.color,
      notation: move.castleSide === "king" ? "O-O" : "O-O-O",
    };
  }

  if (move.type === "en-passant") {
    return {
      color: piece.color,
      notation: `${PIECE_NAMES[piece.type]} ${from} x ${to} e.p.`,
    };
  }

  if (move.promotionRequired) {
    return {
      color: piece.color,
      notation: `${PIECE_NAMES[piece.type]} ${from} ${captureMarker} ${to} = ${PIECE_NAMES[promotionPiece]}`,
    };
  }

  return {
    color: piece.color,
    notation: `${PIECE_NAMES[piece.type]} ${from} ${captureMarker} ${to}`,
  };
}

function capitalize(value) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}
