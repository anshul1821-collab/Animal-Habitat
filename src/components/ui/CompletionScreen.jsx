import React from 'react';
import { ACHIEVEMENTS } from '../../data/animalEncyclopedia';
import {
  calculateCompletionSummary,
  HOMES_MAX_SCORE,
  MAX_SCORE,
  POINTS_FIRST_TRY,
} from '../../data/animalsData';

const COMPLETION_BADGE_TEXT = {
  habitats: '🏆 Habitats Complete!',
  homes: '🏡 Animal Homes Complete!',
  food: '🍎 Feeding Activity Complete!',
  classification: '🌿 Classification Complete!',
  quiz: '🧠 Knowledge Quiz Complete!',
};

export default function CompletionScreen({
  activity = 'habitats',
  score,
  firstTryCount,
  totalCount,
  muted,
  onToggleMute,
  onPlayAgain,
  onGoHome,
  onOpenActivities,
  onOpenProgress,
  onOpenChampion,
  isChampion = false,
  onStartHomes,
  onOpenPicker,
  justUnlockedHomes = false,
  newlyUnlockedBadges = [],
}) {
  const defaultMax = activity === 'homes' ? HOMES_MAX_SCORE : MAX_SCORE;
  const maxScore = totalCount ? totalCount * POINTS_FIRST_TRY : defaultMax;
  const { stars, headline, subtext } = calculateCompletionSummary(score, activity, maxScore);
  const isHabitats = activity === 'habitats';

  const unlockedAchievementObjects = newlyUnlockedBadges
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean);

  return (
    <div className="ui-screen completion-screen">
      <div className="completion-card" role="region" aria-label="Game completed">
        <div className="completion-top-row">
          <span className="completion-badge">
            {COMPLETION_BADGE_TEXT[activity] || '🏆 Activity Complete!'}
          </span>
          <button
            type="button"
            className="btn-icon-round"
            onClick={onToggleMute}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            title={muted ? 'Turn sound on' : 'Turn sound off'}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>

        <div className="stars-row" aria-label={`You earned ${stars} out of 3 stars`}>
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`star-item ${idx <= stars ? 'earned' : 'dimmed'}`}
              aria-hidden="true"
            >
              ★
            </span>
          ))}
        </div>

        <h1 className="completion-title">{headline}</h1>
        <p className="completion-subtext">{subtext}</p>

        <div className="score-summary-grid">
          <div className="summary-stat">
            <span className="stat-label">Final Score</span>
            <span className="stat-value">
              {score} / {maxScore}
            </span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Stars Earned</span>
            <span className="stat-value">{stars} / 3 ⭐</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">First-Try</span>
            <span className="stat-value">
              {firstTryCount} / {totalCount}
            </span>
          </div>
        </div>

        {unlockedAchievementObjects.length > 0 && (
          <div className="achievement-unlock-strip" role="status">
            <span className="unlock-callout-tag">🏅 New Badge{unlockedAchievementObjects.length > 1 ? 's' : ''} Unlocked!</span>
            <div className="unlocked-badges-row">
              {unlockedAchievementObjects.map((badge) => (
                <span key={badge.id} className="unlocked-badge-pill">
                  {badge.emoji} {badge.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {isHabitats && onStartHomes && (
          <div className="unlock-callout">
            <div className="unlock-callout-copy">
              <span className="unlock-callout-tag">
                {justUnlockedHomes ? '🎉 Newly Unlocked Activity!' : '🏡 Activity 2 Ready!'}
              </span>
              <strong>Find the Animal&apos;s Home</strong>
              <span>Match 10 animals to their shelters or herds!</span>
            </div>
            <button type="button" className="btn btn-primary" onClick={onStartHomes}>
              <span aria-hidden="true">🏡</span> Play Now
            </button>
          </div>
        )}

        <div className="completion-actions">
          <button
            type="button"
            className={`btn ${isHabitats && onStartHomes ? 'btn-secondary' : 'btn-primary btn-hero'}`}
            onClick={onPlayAgain}
          >
            <span aria-hidden="true">🔄</span> Play Again
          </button>
          {onOpenPicker && activity !== 'quiz' && (
            <button type="button" className="btn btn-secondary" onClick={onOpenPicker}>
              <span aria-hidden="true">🐾</span> Replay Animals
            </button>
          )}
          {onOpenActivities && (
            <button type="button" className="btn btn-next" onClick={onOpenActivities}>
              <span aria-hidden="true">🎯</span> Activities
            </button>
          )}
          {onOpenProgress && (
            <button type="button" className="btn btn-secondary" onClick={onOpenProgress}>
              <span aria-hidden="true">📊</span> Progress
            </button>
          )}
          {isChampion && onOpenChampion && (
            <button type="button" className="btn btn-champion" onClick={onOpenChampion}>
              <span aria-hidden="true">🏆</span> Champion
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={onGoHome}>
            <span aria-hidden="true">🏠</span> Home
          </button>
        </div>
      </div>
    </div>
  );
}
