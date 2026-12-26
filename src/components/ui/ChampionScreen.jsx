import React from 'react';
import { ACHIEVEMENTS } from '../../data/animalEncyclopedia';

export default function ChampionScreen({
  stats,
  lastRound = null,
  muted,
  onToggleMute,
  onOpenProgress,
  onOpenActivities,
  onOpenBadges,
  onReplayQuiz,
  onGoHome,
}) {
  return (
    <div className="ui-screen completion-screen">
      <div className="completion-card champion-card" role="region" aria-label="Animal Champion reward screen">
        <div className="completion-top-row">
          <span className="completion-badge champion-pill">
            👑 GRAND ANIMAL CHAMPION!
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

        <div className="champion-trophy-hero" aria-hidden="true">
          🏆
        </div>

        <h1 className="completion-title">Hooray, Animal Champion!</h1>
        <p className="completion-subtext">
          You completed every animal learning challenge—habitats, cozy homes, diets, wild &amp; domestic sorting, and the big Knowledge Quiz!
        </p>

        {lastRound && (
          <div className="champion-round-callout" role="status">
            <span>
              🎉 Just finished <strong>{lastRound.label}</strong>: {lastRound.score} / {lastRound.maxScore} pts ({lastRound.firstTryCount}/{lastRound.totalCount} first-try!)
            </span>
          </div>
        )}

        <div className="score-summary-grid champion-stats-grid">
          <div className="summary-stat">
            <span className="stat-label">Total Stars</span>
            <span className="stat-value">
              {stats.totalStarsEarned} / {stats.totalMaxStars} ⭐
            </span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Animals</span>
            <span className="stat-value">{stats.animalsDiscoveredCount} / 10 🐾</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Correct</span>
            <span className="stat-value">
              {stats.questionsCorrectCount} / {stats.totalQuestionsCount} ✅
            </span>
          </div>
        </div>

        <div className="achievement-unlock-strip champion-badges-strip" role="status">
          <span className="unlock-callout-tag">
            🏅 All {stats.achievementsUnlockedCount} / {ACHIEVEMENTS.length} Badges Earned!
          </span>
          <div className="unlocked-badges-row">
            {ACHIEVEMENTS.map((badge) => {
              const earned = stats.unlockedAchievementIds.includes(badge.id);
              return (
                <span
                  key={badge.id}
                  className={`unlocked-badge-pill ${earned ? '' : 'dimmed'}`}
                >
                  {earned ? badge.emoji : '🔒'} {badge.title}
                </span>
              );
            })}
          </div>
        </div>

        <div className="completion-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenProgress}>
            <span aria-hidden="true">📊</span> Progress Dashboard
          </button>
          <button type="button" className="btn btn-next" onClick={onOpenActivities}>
            <span aria-hidden="true">🎯</span> All Activities
          </button>
          <button type="button" className="btn btn-secondary" onClick={onReplayQuiz}>
            <span aria-hidden="true">🔄</span> Replay Quiz
          </button>
          <button type="button" className="btn btn-secondary" onClick={onOpenBadges}>
            <span aria-hidden="true">🏅</span> Badges
          </button>
          <button type="button" className="btn btn-secondary" onClick={onGoHome}>
            <span aria-hidden="true">🏠</span> Home
          </button>
        </div>
      </div>
    </div>
  );
}
