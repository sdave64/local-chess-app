# Chess App Spec

## Project Summary

Build a browser-based chess application using React and Vite where two human players can play against each other on the same device. The app should display a full chess board UI, allow users to select and move pieces, enforce legal chess rules, and clearly communicate game state.

## Primary Goal

Ship a polished, GitHub-ready MVP that supports a complete local chess game between two human players.

## Target Users

- A player who wants to play chess locally against another person on the same computer
- A beginner developer who wants a complete, understandable React project for GitHub

## Tech Stack

- React
- Vite
- JavaScript
- CSS

## What Vite Is

Vite is a frontend build tool and development server. It gives us:

- A fast local dev server
- Simple React project scaffolding
- Hot reload while coding
- A straightforward production build process

For this project, Vite is the easiest way to start a modern React app without extra setup.

## In Scope For MVP

- Render an 8x8 chessboard in the browser
- Display all pieces in their correct starting positions
- Let two human players take turns on the same device
- Allow piece selection and movement by clicking
- Enforce legal moves
- Prevent illegal moves that leave the current player in check
- Support captures
- Support castling
- Support en passant
- Support pawn promotion
- Detect check
- Detect checkmate
- Detect stalemate
- Show whose turn it is
- Show a game-over message
- Allow resetting the game
- Show a basic move history
- Work cleanly on desktop and mobile

## Out of Scope For MVP

- Playing against the computer
- Online multiplayer
- User accounts
- Time controls or chess clocks
- Match persistence across page reloads
- Analysis engine
- Drag-and-drop interactions
- Sound effects
- Animations beyond basic UI polish

## Product Requirements

### Core Gameplay

- The board must always show 64 squares in an 8x8 grid.
- White pieces start on ranks 1 and 2; black pieces start on ranks 7 and 8.
- The game starts with white to move.
- Players can click a piece they control to select it.
- After selecting a piece, the app should show valid destination squares.
- Clicking a valid destination moves the piece.
- Clicking an invalid destination does nothing or clears selection, depending on the final UX decision.
- Players cannot move the opposing side's pieces on their turn.
- The app must reject illegal moves.

### Rules

- Implement legal movement for pawns, rooks, knights, bishops, queens, and kings.
- Pawns can move one square forward or two squares from the starting rank if unobstructed.
- Pawns capture diagonally.
- En passant must be supported.
- Pawns must promote upon reaching the final rank.
- Promotion UI can initially default to queen, but a full chooser is preferred for MVP.
- Castling must obey standard chess conditions.
- Kings may not move into check.
- A move that leaves the moving side's king in check is illegal.
- Check, checkmate, and stalemate must be detected correctly.

### Interface

- The board should use alternating square colors.
- Pieces should be easy to distinguish by side and type.
- The UI should clearly indicate:
  - selected piece
  - legal moves
  - current turn
  - check state
  - game-over state
- The layout should include:
  - board
  - status panel
  - reset button
  - move history list
- The layout should remain usable on smaller screens.

### Reliability

- Resetting the game returns all state to the initial position.
- The app should not crash when users click rapidly or switch selections.
- The app should handle completed games cleanly and prevent further moves after game over.

## Technical Design

### Frontend Structure

- `App` manages the main page layout and high-level game state
- `Board` renders the 8x8 board
- `Square` renders a single square
- `Piece` renders a single chess piece
- `GameInfo` shows turn, check/checkmate/stalemate status, controls, and move list
- `PromotionModal` handles pawn promotion choice if we implement full promotion UI

### State Model

We will store:

- board state
- active player
- selected square
- legal moves for the selected piece
- captured pieces or move history
- castling rights
- en passant target square if applicable
- check/checkmate/stalemate flags
- promotion state
- game-over state

### Suggested Data Shape

- Board as an 8x8 array of piece objects or `null`
- Piece object:
  - `type`: `pawn | rook | knight | bishop | queen | king`
  - `color`: `white | black`
  - `hasMoved`: boolean
- Move object:
  - `from`
  - `to`
  - `piece`
  - `capturedPiece`
  - `specialMove`
  - `promotion`
  - `notation` optional for display

### Rules Engine Approach

We will implement the rules ourselves rather than using a chess library. This makes the project more instructive and gives you a stronger GitHub project because the core logic is yours.

Implementation order:

1. Generate candidate moves for each piece type
2. Filter out moves blocked by board state
3. Simulate each candidate move
4. Reject moves that leave the moving side in check
5. Add special rules:
   - castling
   - en passant
   - promotion
6. Detect check, checkmate, and stalemate from resulting legal moves

## Milestones And Tasks

## Phase 0: Project Setup

- [x] Scaffold a React + Vite app in the current directory
- [x] Install dependencies
- [x] Clean the default starter files
- [x] Create the initial component/file structure
- [x] Add this spec to the repository

## Phase 1: Base UI

- [x] Build the app shell layout
- [x] Render an 8x8 board
- [x] Style dark and light squares
- [x] Add a responsive layout for board and side panel
- [x] Render placeholder labels for status and controls

## Phase 2: Initial Chess State

- [x] Define board coordinates and helper utilities
- [x] Create the initial board setup
- [x] Render all pieces in starting positions
- [x] Add piece visuals using Unicode or SVG assets
- [x] Track the active player

## Phase 3: Selection And Basic Moves

- [x] Allow selecting a piece by click
- [x] Restrict selection to the active player's pieces
- [x] Highlight the selected square
- [x] Generate and highlight candidate moves
- [x] Move a piece to a selected valid square
- [x] Switch turns after a valid move
- [x] Deselect or reseat selection correctly after clicks

## Phase 4: Legal Move Engine

- [x] Implement rook movement
- [x] Implement bishop movement
- [x] Implement queen movement
- [x] Implement knight movement
- [x] Implement king movement
- [x] Implement pawn movement and captures
- [x] Prevent movement through blocking pieces where applicable
- [x] Prevent capturing your own pieces

## Phase 5: Full Chess Rules

- [x] Detect whether a king is in check
- [x] Reject moves that leave your own king in check
- [x] Implement castling rights and castling validation
- [x] Implement en passant tracking and capture logic
- [x] Implement pawn promotion flow
- [x] Detect checkmate
- [x] Detect stalemate
- [x] Freeze gameplay after game over

## Phase 6: Game Info And Controls

- [x] Display current turn
- [x] Display check state
- [x] Display checkmate or stalemate messages
- [x] Add a reset/new game button
- [x] Record move history
- [x] Display captured pieces or keep move history only

## Phase 7: Polish

- [x] Improve board and panel styling
- [x] Improve mobile responsiveness
- [x] Add hover/focus states
- [x] Improve accessibility labels where practical
- [x] Refine spacing, typography, and color contrast

## Phase 8: GitHub Readiness

- [x] Write a clear README
- [x] Add setup and run instructions
- [x] Add a project description and feature list
- [ ] Add screenshots once the UI is ready
- [x] Initialize git if not already initialized
- [ ] Make clean commits by milestone

## Acceptance Criteria

The MVP is complete when all of the following are true:

- A user can run the app locally with Vite
- The app renders a full chessboard with all pieces
- Two humans can play a full local game from start to finish
- Illegal moves are blocked
- Check, checkmate, and stalemate are handled correctly
- Castling, en passant, and promotion work
- The UI clearly communicates turn and game state
- The game can be reset without reloading the page
- The repository contains a README that explains the project and how to run it

## Proposed Build Order

We will work in this order:

1. Scaffold the app
2. Build the board UI
3. Render the initial pieces
4. Add selection and movement
5. Implement legal move logic
6. Implement special chess rules
7. Add status UI, reset, and move history
8. Polish styling and README
9. Prepare for GitHub

## Notes

- We are prioritizing a finished, understandable project over advanced architecture.
- If rule implementation becomes too heavy, the fallback option is to swap to a chess logic library later. That is not the current plan.
- We should test special moves carefully because they are the most error-prone part of the app.
