import { PROMOTION_OPTIONS, getPieceSymbol } from "../game/chess.js";

export default function PromotionModal({ color, onChoose }) {
  return (
    <div className="promotion-overlay" role="presentation">
      <div
        className="promotion-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="promotion-title"
      >
        <p className="eyebrow">Pawn Promotion</p>
        <h2 id="promotion-title">Choose a piece</h2>
        <div className="promotion-options">
          {PROMOTION_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className="promotion-button"
              onClick={() => onChoose(option)}
            >
              <span className="promotion-icon" aria-hidden="true">
                {getPieceSymbol({ type: option, color })}
              </span>
              <span className="promotion-label">
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
