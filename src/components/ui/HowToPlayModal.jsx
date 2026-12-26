import React, { useEffect } from 'react';

export default function HowToPlayModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <span className="modal-badge">🌟 Easy Guide</span>
          <h2 id="how-to-title" className="modal-title">
            How to Play
          </h2>
        </div>

        <ol className="guide-list">
          <li className="guide-item">
            <span className="guide-icon" aria-hidden="true">👀</span>
            <div>
              <strong>Meet the 3D Animal</strong>
              <p>Look closely at the animal in the middle. You can even drag to spin it!</p>
            </div>
          </li>
          <li className="guide-item">
            <span className="guide-icon" aria-hidden="true">🏡</span>
            <div>
              <strong>Choose Its Answer</strong>
              <p>Tap an answer card at the bottom to explore habitats, homes, diets, and badges!</p>
            </div>
          </li>
          <li className="guide-item">
            <span className="guide-icon" aria-hidden="true">⭐</span>
            <div>
              <strong>Earn Points &amp; Badges</strong>
              <p>Get 20 points on your first try (10 on retry) and complete all 10 animals!</p>
            </div>
          </li>
        </ol>

        <button type="button" className="btn btn-primary btn-wide" onClick={onClose}>
          Got It! Let&apos;s Explore
        </button>
      </div>
    </div>
  );
}
