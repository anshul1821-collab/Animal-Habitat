import React, { useEffect } from 'react';
import { ACHIEVEMENTS } from '../../data/animalEncyclopedia';

export default function AchievementsModal({
  open,
  unlockedIds = [],
  isChampion = false,
  onOpenChampion,
  onClose,
}) {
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
      aria-labelledby="achievements-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card picker-modal-card">
        <div className="modal-header">
          <span className="modal-badge">
            🏅 {unlockedIds.length} / {ACHIEVEMENTS.length} Unlocked
          </span>
          <h2 id="achievements-title" className="modal-title">
            Explorer Badges
          </h2>
          <p className="picker-subtitle">Complete activities to earn every animal science badge!</p>
        </div>

        <div className="badges-grid">
          {ACHIEVEMENTS.map((badge) => {
            const isUnlocked = unlockedIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`badge-card ${isUnlocked ? 'unlocked' : 'locked'}`}
              >
                <span className="badge-emoji" aria-hidden="true">
                  {isUnlocked ? badge.emoji : '🔒'}
                </span>
                <div className="badge-copy">
                  <strong>{badge.title}</strong>
                  <span>{isUnlocked ? `✓ ${badge.description}` : badge.description}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-actions-row">
          {isChampion && onOpenChampion && (
            <button type="button" className="btn btn-champion" onClick={onOpenChampion}>
              🏆 View Champion Reward
            </button>
          )}
          <button type="button" className="btn btn-primary btn-wide" onClick={onClose}>
            Awesome!
          </button>
        </div>
      </div>
    </div>
  );
}
