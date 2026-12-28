import React from 'react';
import { ACTIVITY_CATALOG } from '../../data/animalEncyclopedia';

export default function ActivitiesScreen({
  stats,
  onStartActivity,
  onOpenDiscovery,
  onOpenPicker,
  onOpenProgress,
  onOpenBadges,
  onOpenHelp,
  onGoHome,
  muted,
  onToggleMute,
}) {
  return (
    <div className="ui-screen overlay-screen">
      <header className="hud-top">
        <div className="hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-home" onClick={onGoHome} aria-label="Home">
              <span aria-hidden="true">🏠</span>
              <span className="nav-label-compact">Home</span>
            </button>
          </div>

          <div className="progress-box">
            <span className="progress-label">
              🎯 Learning Activities • {stats.activitiesCompletedCount}/{stats.totalActivitiesCount} Complete
            </span>
          </div>

          <div className="hud-right">
            <button
              type="button"
              className="btn-badge-pill"
              onClick={onOpenProgress}
              title="Open Progress Dashboard"
            >
              📊 {stats.overallPercent}%
            </button>
            <button
              type="button"
              className="btn-badge-pill"
              onClick={onOpenBadges}
              title="Open Explorer Badges"
            >
              🏅 {stats.achievementsUnlockedCount}/{stats.totalAchievementsCount}
            </button>
            <button
              type="button"
              className="btn-icon-round"
              onClick={onOpenHelp}
              aria-label="How to Play"
              title="How to Play"
            >
              ❓
            </button>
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
        </div>
      </header>

      <div className="overlay-scroll-area">
        <div className="activities-panel" role="region" aria-label="Choose a learning activity">
          <div className="panel-intro-row">
            <div>
              <h1 className="panel-title">Choose Your Adventure!</h1>
              <p className="panel-subtitle">
                Pick any activity below to explore 3D animals, earn stars, and unlock all {stats.totalAchievementsCount} Explorer Badges.
              </p>
            </div>
            <div className="panel-mini-stats">
              <span className="mini-stat-chip">⭐ {stats.totalStarsEarned}/{stats.totalMaxStars} Stars</span>
              <span className="mini-stat-chip">🐾 {stats.animalsDiscoveredCount}/10 Animals</span>
            </div>
          </div>

          <div className="activities-grid-6">
            {ACTIVITY_CATALOG.map((item) => {
              const entry = stats.perActivity[item.id];
              const isDiscover = item.id === 'discover';
              const isScored = !isDiscover;
              const isQuiz = item.id === 'quiz';
              const canPickAnimal = !entry.locked && isScored && !isQuiz && entry.doneCount > 0;

              return (
                <article
                  key={item.id}
                  className={`activity-select-card ${item.themeClass} ${entry.locked ? 'is-locked' : ''} ${entry.completed ? 'is-complete' : ''}`}
                >
                  <div className="activity-card-head">
                    <div className="activity-preview-emblem" aria-hidden="true">
                      {item.preview}
                    </div>
                    <div className="activity-head-badges">
                      <span
                        className={`activity-badge ${
                          entry.locked
                            ? 'activity-badge-lock'
                            : entry.completed
                            ? 'activity-badge-done'
                            : entry.inProgress
                            ? 'activity-badge-new'
                            : 'activity-badge-play'
                        }`}
                      >
                        {entry.locked
                          ? '🔒 Complete Habitats'
                          : entry.completed
                          ? '✓ Completed'
                          : entry.inProgress
                          ? `${entry.doneCount}/${entry.targetCount} Done`
                          : 'Ready!'}
                      </span>
                      {canPickAnimal && (
                        <button
                          type="button"
                          className="hub-mini-link"
                          onClick={() => onOpenPicker(item.id)}
                          aria-label={`Choose animal in ${item.shortTitle}`}
                          title="Choose or replay completed animal"
                        >
                          🐾
                        </button>
                      )}
                    </div>
                  </div>

                  <h2 className="activity-select-title">{item.title}</h2>
                  <p className="activity-select-desc">{item.description}</p>

                  <div className="activity-meta-line">
                    {entry.completed && isScored && (
                      <>
                        <span className="stars-mini" aria-label={`${entry.stars} out of 3 stars`}>
                          {'★'.repeat(entry.stars)}
                          {'☆'.repeat(3 - entry.stars)}
                        </span>
                        <span className="best-score-chip">
                          Best: {entry.bestScore}/{item.maxScore}
                        </span>
                      </>
                    )}
                    {!entry.completed && !entry.locked && (
                      <span className="best-score-chip">
                        {isDiscover
                          ? `${entry.doneCount}/10 cards explored`
                          : isQuiz
                          ? '10 mixed questions'
                          : `${entry.doneCount}/10 animals solved`}
                      </span>
                    )}
                    {entry.locked && (
                      <span className="best-score-chip">Finish Habitats first!</span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={entry.locked}
                    className={`btn ${
                      entry.locked
                        ? 'btn-secondary'
                        : isQuiz
                        ? 'btn-next'
                        : isDiscover
                        ? 'btn-secondary'
                        : 'btn-primary'
                    } hub-btn`}
                    onClick={() => {
                      if (isDiscover) {
                        onOpenDiscovery();
                      } else {
                        onStartActivity(item.id, entry.inProgress);
                      }
                    }}
                  >
                    {entry.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
