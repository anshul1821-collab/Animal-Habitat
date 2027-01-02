import React, { useEffect } from 'react';
import { AdventureIslandArt } from './AdventureIslandArt';

function PreviewStar({ filled, delay }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`preview-star ${filled ? 'is-filled' : 'is-empty'}`}
      style={{ '--star-delay': delay }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`starGrad-${filled ? 'on' : 'off'}`} x1="0" y1="0" x2="0" y2="1">
          {filled ? (
            <>
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="52%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#E7E0D2" />
              <stop offset="100%" stopColor="#C4B8A4" />
            </>
          )}
        </linearGradient>
      </defs>
      <path
        d="M32 6 L39.8 22.4 L58 24.8 L44.6 37.5 L48 55.6 L32 46.8 L16 55.6 L19.4 37.5 L6 24.8 L24.2 22.4 Z"
        fill={`url(#starGrad-${filled ? 'on' : 'off'})`}
        stroke={filled ? '#92400E' : '#9C8F7C'}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M24 26 L31 12 L33 17 L27 28 Z"
          fill="#FFFBEB"
          opacity="0.72"
        />
      )}
    </svg>
  );
}

/**
 * Storybook parchment Level Preview Modal opened when clicking a level pedestal on the Adventure Map.
 */
export default function LevelPreviewModal({
  open,
  item,
  entry,
  step,
  shortLabel,
  onStart,
  onPickAnimal,
  onClose,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open || !item || !entry) return null;

  const isDiscover = item.id === 'discover';
  const isQuiz = item.id === 'quiz';
  const canPick = !entry.locked && !isDiscover && !isQuiz && typeof onPickAnimal === 'function';
  const stars = isDiscover
    ? entry.completed
      ? 3
      : entry.doneCount >= 7
      ? 2
      : entry.doneCount >= 3
      ? 1
      : 0
    : entry.stars || 0;

  let ctaLabel = 'START';
  if (entry.locked) ctaLabel = 'LOCKED';
  else if (isDiscover) ctaLabel = entry.completed ? 'REVIEW CARDS' : entry.inProgress ? 'CONTINUE' : 'OPEN';
  else if (entry.completed) ctaLabel = 'REPLAY';
  else if (entry.inProgress) ctaLabel = 'CONTINUE';

  return (
    <div
      className="modal-backdrop level-preview-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="level-preview-card">
        {/* Decorative top parchment ribbon */}
        <div className="level-preview-ribbon">
          <span id="level-preview-title">
            Level {step}: {shortLabel}
          </span>
        </div>

        <button
          type="button"
          className="level-preview-close"
          onClick={onClose}
          aria-label="Close level preview"
        >
          ✕
        </button>

        {/* Star rating row */}
        <div className="level-preview-stars" aria-label={`${stars} out of 3 stars`}>
          <PreviewStar filled={stars >= 1} delay="0.06s" />
          <PreviewStar filled={stars >= 2} delay="0.16s" />
          <PreviewStar filled={stars >= 3} delay="0.26s" />
        </div>

        {/* Framed storybook preview artwork */}
        <div className={`level-preview-art-frame frame-${item.id}`}>
          <div className="level-preview-art-inner">
            <AdventureIslandArt id={item.id} variant="rect" />
          </div>
          <span className="level-frame-sparkle spark-a" aria-hidden="true">✦</span>
          <span className="level-frame-sparkle spark-b" aria-hidden="true">✦</span>
        </div>

        <p className="level-preview-desc">{item.description}</p>

        {/* Score / Progress pill */}
        <div className="level-preview-score-pill">
          {isDiscover ? (
            <>
              <span>Animals Discovered:</span>
              <strong>{entry.doneCount} / {entry.targetCount}</strong>
            </>
          ) : entry.bestScore > 0 ? (
            <>
              <span>Best Score:</span>
              <strong>{entry.bestScore} / {item.maxScore}</strong>
            </>
          ) : (
            <>
              <span>Progress:</span>
              <strong>{entry.doneCount} / {entry.targetCount}</strong>
            </>
          )}
        </div>

        {/* Action buttons */}
        <div className="level-preview-actions">
          <button
            type="button"
            disabled={entry.locked}
            className="btn-storybook-green level-start-btn"
            onClick={onStart}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <ellipse cx="12" cy="15.5" rx="5" ry="4" />
              <circle cx="6.5" cy="10.2" r="2.1" />
              <circle cx="10.2" cy="7.2" r="2.2" />
              <circle cx="14.2" cy="7.2" r="2.2" />
              <circle cx="17.8" cy="10.2" r="2.1" />
            </svg>
            <span>{ctaLabel}</span>
            <span className="btn-sparkle-dot" aria-hidden="true">✦</span>
          </button>

          {canPick && (
            <button
              type="button"
              className="btn-storybook-cream level-pick-btn"
              onClick={onPickAnimal}
            >
              🐾 Pick Animal
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
