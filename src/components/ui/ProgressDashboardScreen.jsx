import React, { useState } from 'react';
import { ACHIEVEMENTS, ACTIVITY_CATALOG, ANIMAL_PROFILES } from '../../data/animalEncyclopedia';

export default function ProgressDashboardScreen({
  stats,
  onStartActivity,
  onOpenDiscovery,
  onOpenChampion,
  onOpenBadges,
  onOpenActivities,
  onGoHome,
  onResetProgress,
  muted,
  onToggleMute,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="ui-screen overlay-screen">
      <header className="hud-top">
        <div className="hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-home" onClick={onGoHome} aria-label="Home">
              <span aria-hidden="true">🏠</span>
              <span className="nav-label-compact">Home</span>
            </button>
            <button type="button" className="btn-home" onClick={onOpenActivities} aria-label="Activities">
              <span aria-hidden="true">🎯</span>
              <span className="nav-label-optional">Activities</span>
            </button>
          </div>

          <div className="progress-box">
            <span className="progress-label">📊 Progress Dashboard</span>
          </div>

          <div className="hud-right">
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
        <div className="dashboard-panel" role="region" aria-label="Unified Learning Progress">
          <div className="dashboard-hero-row">
            <div>
              <h1 className="panel-title">Explorer Progress</h1>
              <p className="panel-subtitle">
                Your progress saves automatically across all 6 animal learning adventures!
              </p>
            </div>
            <div className="overall-pct-pill" aria-label={`Overall completion ${stats.overallPercent} percent`}>
              <span className="pct-number">{stats.overallPercent}%</span>
              <span className="pct-label">Overall</span>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="overall-bar-track" role="progressbar" aria-valuenow={stats.overallPercent} aria-valuemin={0} aria-valuemax={100}>
            <div className="overall-bar-fill" style={{ width: `${stats.overallPercent}%` }} />
          </div>

          {/* Champion Unlock Callout when earned */}
          {stats.isChampion && (
            <div className="champion-banner-strip">
              <div>
                <strong>🏆 You are an Animal Champion!</strong>
                <span>All 5 core learning games completed — view your reward trophy anytime!</span>
              </div>
              <button type="button" className="btn btn-next" onClick={onOpenChampion}>
                🏆 View Reward
              </button>
            </div>
          )}

          {/* Core 6 Unified Metrics Grid */}
          <div className="dashboard-metrics-grid">
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">🎯</span>
              <span className="metric-value">
                {stats.activitiesCompletedCount} / {stats.totalActivitiesCount}
              </span>
              <span className="metric-label">Activities Completed</span>
            </div>
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">🐾</span>
              <span className="metric-value">{stats.animalsDiscoveredCount} / 10</span>
              <span className="metric-label">Animals Discovered</span>
            </div>
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">✅</span>
              <span className="metric-value">
                {stats.questionsCorrectCount} / {stats.totalQuestionsCount}
              </span>
              <span className="metric-label">Questions Correct</span>
            </div>
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">⭐</span>
              <span className="metric-value">
                {stats.totalStarsEarned} / {stats.totalMaxStars}
              </span>
              <span className="metric-label">Total Stars Earned</span>
            </div>
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">🏅</span>
              <span className="metric-value">
                {stats.achievementsUnlockedCount} / {stats.totalAchievementsCount}
              </span>
              <span className="metric-label">Badges Unlocked</span>
            </div>
            <div className="metric-card">
              <span className="metric-emoji" aria-hidden="true">📈</span>
              <span className="metric-value">{stats.overallPercent}%</span>
              <span className="metric-label">Overall Completion</span>
            </div>
          </div>

          {/* 10 Animals Discovered Sticker Board */}
          <section className="dashboard-section">
            <h2 className="dashboard-section-title">
              10 Animals Discovered ({stats.animalsDiscoveredCount}/10)
            </h2>
            <div className="animal-sticker-row">
              {ANIMAL_PROFILES.map((animal, idx) => {
                const seen = stats.discoveredIds.includes(animal.id);
                return (
                  <button
                    key={animal.id}
                    type="button"
                    className={`animal-sticker ${seen ? 'discovered' : 'unseen'}`}
                    onClick={() => onOpenDiscovery(idx)}
                    title={seen ? `${animal.name} discovered — click to view 3D card` : `Discover ${animal.name}`}
                  >
                    <span className="sticker-emoji" aria-hidden="true">
                      {seen ? animal.emoji : '❓'}
                    </span>
                    <span className="sticker-name">{animal.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Activity-by-Activity Summary */}
          <section className="dashboard-section">
            <h2 className="dashboard-section-title">Activity Breakdown</h2>
            <div className="dashboard-activity-list">
              {ACTIVITY_CATALOG.map((item) => {
                const entry = stats.perActivity[item.id];
                const isDiscover = item.id === 'discover';
                return (
                  <div key={item.id} className="dashboard-activity-row">
                    <div className="dash-row-main">
                      <span className="dash-row-preview" aria-hidden="true">{item.preview.split(' ')[0]}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <span className="dash-row-sub">
                          {entry.locked
                            ? 'Complete Explore Animal Habitats to unlock'
                            : isDiscover
                            ? `${entry.doneCount}/10 Discovery Cards viewed`
                            : entry.completed
                            ? `Best: ${entry.bestScore}/${item.maxScore} • ${'★'.repeat(entry.stars)}${'☆'.repeat(3 - entry.stars)}`
                            : `${entry.doneCount}/10 questions completed`}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={entry.locked}
                      className={`btn btn-nav-sm ${entry.locked ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => {
                        if (isDiscover) onOpenDiscovery();
                        else onStartActivity(item.id, entry.inProgress);
                      }}
                    >
                      {entry.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Achievements Row */}
          <section className="dashboard-section">
            <h2 className="dashboard-section-title">
              Explorer Badges ({stats.achievementsUnlockedCount}/{ACHIEVEMENTS.length})
            </h2>
            <div className="dashboard-badges-strip">
              {ACHIEVEMENTS.map((badge) => {
                const isUnlocked = stats.unlockedAchievementIds.includes(badge.id);
                return (
                  <span
                    key={badge.id}
                    className={`mini-badge-chip ${isUnlocked ? 'unlocked' : 'locked'}`}
                  >
                    <span aria-hidden="true">{isUnlocked ? badge.emoji : '🔒'}</span>
                    <span>{badge.title}</span>
                  </span>
                );
              })}
            </div>
          </section>

          {/* Safe Two-Step Reset Option */}
          <div className="dashboard-footer-actions">
            {!confirmReset ? (
              <button
                type="button"
                className="btn-text-muted"
                onClick={() => setConfirmReset(true)}
              >
                ↺ Reset Progress
              </button>
            ) : (
              <div className="reset-confirm-row">
                <span>Clear all saved scores &amp; badges?</span>
                <button
                  type="button"
                  className="btn btn-nav-sm btn-danger"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetProgress();
                  }}
                >
                  Yes, Reset Everything
                </button>
                <button
                  type="button"
                  className="btn btn-nav-sm btn-secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
