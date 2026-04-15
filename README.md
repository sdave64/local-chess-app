# Local Chess App

A browser-based chess app built with React and Vite for two human players sharing one device.

## Features

- Interactive 8x8 chessboard UI
- Click-to-select and click-to-move gameplay
- Full local two-player turn handling
- Legal move validation for every piece
- Check, checkmate, and stalemate detection
- Castling, en passant, and pawn promotion
- Move history panel
- Reset button for a new game
- Responsive layout for desktop and mobile

## Tech Stack

- React
- Vite
- JavaScript
- CSS

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Then open the local URL shown by Vite in your browser.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## How To Play

- White moves first.
- Click one of the current player's pieces to select it.
- Legal destinations are highlighted on the board.
- Click a highlighted square to make the move.
- When a pawn reaches the final rank, choose the promotion piece.
- Use the `New Game` button to reset the board.

## Project Structure

```text
src/
  components/
    ChessBoard.jsx
    GameInfo.jsx
    PromotionModal.jsx
  game/
    chess.js
  App.jsx
  main.jsx
  styles.css
```

## Why This Project Works Well On GitHub

- The UI is visible and easy to demo
- The game logic is implemented in the repo rather than hidden in a service
- The project has a clear scope and a complete playable outcome
- It demonstrates React state management, rendering, and non-trivial rules logic

## Next Improvements

- Add drag-and-drop piece movement
- Add captured-piece trays
- Add board orientation toggle
- Add save/resume support with local storage
- Add timers or chess clocks
- Add move notation in standard algebraic form
- Add an AI opponent later
