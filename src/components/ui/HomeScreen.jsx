import React from 'react';
import {
  ACHIEVEMENTS,
  ACTIVITY_CATALOG,
  computeUnifiedProgressStats,
} from '../../data/animalEncyclopedia';

const CARD_ACCENTS = {
  habitats: 'card-theme-emerald',
  homes: 'card-theme-amber',
  food: 'card-theme-rose',
  classification: 'card-theme-sky',
  discover: 'card-theme-violet',
  quiz: 'card-theme-gold',
};

function BrandLogoMark() {
  return (
    <span className="brand-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" width="28" height="28" fill="none">
        <circle cx="18" cy="18" r="17" fill="#10B981" stroke="#FEF08A" strokeWidth="2" />
        <ellipse cx="18" cy="22" rx="6.6" ry="5.4" fill="#FFFDF7" />
        <circle cx="10.8" cy="14.2" r="2.6" fill="#FFFDF7" />
        <circle cx="15.3" cy="11.2" r="2.7" fill="#FFFDF7" />
        <circle cx="20.7" cy="11.2" r="2.7" fill="#FFFDF7" />
        <circle cx="25.2" cy="14.2" r="2.6" fill="#FFFDF7" />
        <path d="M15.8 22.3c1.1-1.3 3.3-1.3 4.4 0" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function HomeScreen({
  stats: statsProp = null,
  onPlayRecommended,
  onOpenActivities,
  onPlayHabitats,
  onPlayHomes,
  onPlayFood,
  onPlayClassification,
  onPlayQuiz,
  onOpenDiscovery,
  onOpenProgress,
  onOpenChampion,
  onOpenBadges,
  onOpenHelp,
  muted,
  onToggleMute,
  progress = {},
  unlockedAchievements = [],
}) {
  const stats = statsProp || computeUnifiedProgressStats(progress);
  const badgeCount = statsProp ? stats.achievementsUnlockedCount : unlockedAchievements.length;

  const recommended = ACTIVITY_CATALOG.find((a) => a.id === stats.recommendedActivityId) || ACTIVITY_CATALOG[0];
  const recommendedEntry = stats.perActivity[recommended.id];
  const heroLabel = recommendedEntry?.inProgress
    ? `▶ Continue ${recommended.shortTitle}`
    : stats.activitiesCompletedCount === 0
    ? '▶ Play Game'
    : stats.allSixCompleted
    ? '🎯 Choose Activity'
    : `▶ Next: ${recommended.shortTitle}`;

  const handlers = {
    habitats: () => onPlayHabitats?.(stats.perActivity.habitats.inProgress),
    homes: () => onPlayHomes?.(stats.perActivity.homes.inProgress),
    food: () => onPlayFood?.(stats.perActivity.food.inProgress),
    classification: () => onPlayClassification?.(stats.perActivity.classification.inProgress),
    discover: () => onOpenDiscovery?.(),
    quiz: () => onPlayQuiz?.(),
  };

  return (
    <div className="ui-screen home-screen">
      {/* Polished Branded Header + Hero Title */}
      <header className="home-header">
        <div className="home-nav-shell">
          <div className="home-brand-pill">
            <BrandLogoMark />
            <span className="home-brand-text">WildWorld 3D</span>
          </div>

          <div className="home-nav-controls">
            <span className="class-pill">✨ 10 Animals • 6 Activities</span>
            <button
              type="button"
              className="btn-badge-pill"
              onClick={onOpenProgress}
              title="View Learning Progress Dashboard"
            >
              📊 Progress ({stats.overallPercent}%)
            </button>
            <button
              type="button"
              className="btn-badge-pill"
              onClick={onOpenBadges}
              title="View Explorer Badges"
            >
              🏅 Badges ({badgeCount}/{ACHIEVEMENTS.length})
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

        <div className="home-hero-copy">
          <h1 className="game-title">Animals &amp; Habitats</h1>
          <p className="game-subtitle">
            Explore living 3D wildlife worlds, animal homes &amp; diets—collect stars and unlock all {ACHIEVEMENTS.length} Explorer Badges!
          </p>
        </div>
      </header>

      {/* Panoramic center remains wide open for the 3D Wildlife Meadow Sanctuary */}
      <div className="stage-spacer" />

      {/* Bottom Frosted Main Menu Dock */}
      <footer className="home-footer home-main-dock">
        {/* Progress Overview: 3 attractive mini cards + overall completion bar */}
        <button
          type="button"
          className="home-progress-strip home-progress-dashboard-link"
          onClick={onOpenProgress}
          aria-label={`Overall progress ${stats.overallPercent} percent, click to open dashboard`}
        >
          <div className="home-stat-cards-row">
            <div className="home-stat-card stat-emerald">
              <span className="home-stat-icon" aria-hidden="true">🐾</span>
              <span className="home-stat-body">
                <strong>{stats.animalsDiscoveredCount}/10</strong>
                <small>Animals</small>
              </span>
            </div>
            <div className="home-stat-card stat-amber">
              <span className="home-stat-icon" aria-hidden="true">⭐</span>
              <span className="home-stat-body">
                <strong>{stats.totalStarsEarned}/{stats.totalMaxStars}</strong>
                <small>Stars</small>
              </span>
            </div>
            <div className="home-stat-card stat-sky">
              <span className="home-stat-icon" aria-hidden="true">🎯</span>
              <span className="home-stat-body">
                <strong>{stats.activitiesCompletedCount}/6</strong>
                <small>Activities</small>
              </span>
            </div>
            <span className="strip-cta-hint">{stats.overallPercent}% • Dashboard →</span>
          </div>
          <div className="mini-bar-track">
            <div className="mini-bar-fill" style={{ width: `${stats.overallPercent}%` }} />
          </div>
        </button>

        {/* Primary CTA Row */}
        <div className="home-actions">
          <button
            type="button"
            className="btn btn-primary btn-hero btn-hero-glow"
            onClick={() => {
              if (stats.allSixCompleted && onOpenActivities) {
                onOpenActivities();
              } else if (onPlayRecommended) {
                onPlayRecommended();
              } else {
                handlers[recommended.id]?.();
              }
            }}
          >
            {heroLabel}
          </button>

          <button type="button" className="btn btn-next" onClick={onOpenActivities}>
            <span aria-hidden="true">🎯</span> All 6 Activities
          </button>

          <button type="button" className="btn btn-secondary" onClick={onOpenDiscovery}>
            <span aria-hidden="true">📚</span> Discovery Cards
          </button>

          {stats.isChampion && (
            <button type="button" className="btn btn-champion" onClick={onOpenChampion}>
              <span aria-hidden="true">🏆</span> Champion
            </button>
          )}
        </div>

        {/* 6 Attractive Activity Shortcut Cards */}
        <nav className="quick-activities-bar home-shortcut-cards" aria-label="Quick activity shortcuts">
          {ACTIVITY_CATALOG.map((item) => {
            const entry = stats.perActivity[item.id];
            const emoji = item.preview.split(' ')[0];
            const statusText = entry.locked
              ? 'Complete Habitats'
              : entry.completed
              ? 'Done'
              : entry.inProgress
              ? `${entry.doneCount}/${entry.totalCount}`
              : 'Explore';
            return (
              <button
                key={item.id}
                type="button"
                disabled={entry.locked}
                className={`quick-act-chip home-shortcut-card ${CARD_ACCENTS[item.id] || ''} ${
                  entry.completed ? 'done' : ''
                } ${entry.locked ? 'locked' : ''}`}
                onClick={() => handlers[item.id]?.()}
                title={entry.locked ? 'Complete Habitats to unlock' : item.title}
              >
                <span className="shortcut-emoji-tile" aria-hidden="true">
                  {entry.locked ? '🔒' : emoji}
                </span>
                <span className="shortcut-copy">
                  <span className="shortcut-title">{item.shortTitle}</span>
                  <span className="shortcut-status">
                    {entry.completed ? (
                      <>
                        <span className="quick-check">✓</span> Done
                      </>
                    ) : (
                      statusText
                    )}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
