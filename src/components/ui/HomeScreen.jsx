import React from 'react';
import {
  ACHIEVEMENTS,
  ACTIVITY_CATALOG,
  computeUnifiedProgressStats,
} from '../../data/animalEncyclopedia';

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
      {/* Top Hero Title Band */}
      <header className="home-header">
        <div className="home-top-row">
          <span className="class-pill">✨ 3D Animal Explorer • 10 Animals</span>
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

        <h1 className="game-title">Animals &amp; Habitats</h1>
        <p className="game-subtitle">
          Explore interactive 3D animals, habitats, homes &amp; diets—collect stars and earn all {ACHIEVEMENTS.length} Explorer Badges!
        </p>
      </header>

      {/* Center stays unobstructed for the 3D animated meadow showcase */}
      <div className="stage-spacer" />

      {/* Bottom Clean Main Menu Dock */}
      <footer className="home-footer home-main-dock">
        {/* Live Progress Overview Strip */}
        <button
          type="button"
          className="home-progress-strip"
          onClick={onOpenProgress}
          aria-label={`Overall progress ${stats.overallPercent} percent, click to open dashboard`}
        >
          <div className="progress-strip-metrics">
            <span>🎯 <strong>{stats.activitiesCompletedCount}/6</strong> Activities</span>
            <span>🐾 <strong>{stats.animalsDiscoveredCount}/10</strong> Animals</span>
            <span>⭐ <strong>{stats.totalStarsEarned}/{stats.totalMaxStars}</strong> Stars</span>
            <span className="strip-cta-hint">{stats.overallPercent}% • Dashboard →</span>
          </div>
          <div className="mini-bar-track">
            <div className="mini-bar-fill" style={{ width: `${stats.overallPercent}%` }} />
          </div>
        </button>

        {/* Primary Play & Menu Buttons */}
        <div className="home-actions">
          <button
            type="button"
            className="btn btn-primary btn-hero"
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

        {/* Compact Quick-Launch Chips */}
        <nav className="quick-activities-bar" aria-label="Quick activity shortcuts">
          {ACTIVITY_CATALOG.map((item) => {
            const entry = stats.perActivity[item.id];
            return (
              <button
                key={item.id}
                type="button"
                disabled={entry.locked}
                className={`quick-act-chip ${entry.completed ? 'done' : ''} ${entry.locked ? 'locked' : ''}`}
                onClick={() => handlers[item.id]?.()}
                title={entry.locked ? 'Complete Habitats to unlock' : item.title}
              >
                <span aria-hidden="true">{entry.locked ? '🔒' : item.preview.split(' ')[0]}</span>
                <span>{item.shortTitle}</span>
                {entry.completed && <span className="quick-check">✓</span>}
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
