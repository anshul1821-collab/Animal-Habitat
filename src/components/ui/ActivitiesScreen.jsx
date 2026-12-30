import React from 'react';
import { ACTIVITY_CATALOG } from '../../data/animalEncyclopedia';
import { AdventureIslandArt } from './AdventureIslandArt';

const KID_DESTINATIONS = {
  discover: { shortLabel: 'Meet Animals', theme: 'island-camp', step: 1, slot: 'pos-1' },
  habitats: { shortLabel: 'Explore Habitats', theme: 'island-savanna', step: 2, slot: 'pos-2' },
  homes: { shortLabel: 'Find Homes', theme: 'island-forest', step: 3, slot: 'pos-3' },
  food: { shortLabel: 'Feed Animals', theme: 'island-orchard', step: 4, slot: 'pos-4' },
  classification: { shortLabel: 'Wild or Domestic', theme: 'island-crossroads', step: 5, slot: 'pos-5' },
  quiz: { shortLabel: 'Animal Quiz', theme: 'island-summit', step: 6, slot: 'pos-6' },
};

/**
 * Playful, colourful 3D-inspired Adventure Map replacing the card dashboard.
 * Preserves every existing activity route, unlock rule, score, picker, and badge link.
 */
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
    <div className="ui-screen adventure-map-screen">
      {/* Gentle drifting sky clouds behind the floating adventure islands */}
      <div className="map-sky-clouds" aria-hidden="true">
        <span className="map-cloud cloud-a" />
        <span className="map-cloud cloud-b" />
        <span className="map-cloud cloud-c" />
      </div>

      {/* Minimal Playful Top Bar */}
      <header className="hud-top adventure-top-bar">
        <div className="hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-home" onClick={onGoHome} aria-label="Home">
              <span aria-hidden="true">🏠</span>
              <span className="nav-label-compact">Home</span>
            </button>
          </div>

          <div className="map-title-pill">
            <span aria-hidden="true">🗺️</span>
            <span>Adventure Map</span>
          </div>

          <div className="hud-right">
            <button
              type="button"
              className="btn-badge-pill map-stat-pill"
              onClick={onOpenProgress}
              aria-label={`Open Progress Dashboard (${stats.overallPercent}% complete)`}
              title="Progress Dashboard"
            >
              ⭐ {stats.totalStarsEarned}/{stats.totalMaxStars}
            </button>
            <button
              type="button"
              className="btn-badge-pill map-stat-pill"
              onClick={onOpenBadges}
              aria-label="Open Explorer Badges"
              title="Explorer Badges"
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

      {/* Scrollable Adventure Island Map Canvas */}
      <div className="overlay-scroll-area adventure-scroll-area">
        <div className="adventure-map-stage" role="region" aria-label="Choose an animal adventure">
          {/* Winding dashed stepping-stone trail connecting all 6 islands (desktop 3×2 snake curve) */}
          <svg
            className="adventure-trail-svg"
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 175 130 Q 340 60 500 135 T 825 125 C 940 125 940 365 825 365 Q 660 440 500 355 T 175 370"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 175 130 Q 340 60 500 135 T 825 125 C 940 125 940 365 825 365 Q 660 440 500 355 T 175 370"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeDasharray="14 16"
              strokeLinecap="round"
            />
          </svg>

          <div className="adventure-islands-grid">
            {[...ACTIVITY_CATALOG]
              .sort(
                (a, b) => (KID_DESTINATIONS[a.id]?.step ?? 99) - (KID_DESTINATIONS[b.id]?.step ?? 99)
              )
              .map((item, idx) => {
              const entry = stats.perActivity[item.id];
              const meta = KID_DESTINATIONS[item.id] || {
                shortLabel: item.shortTitle,
                theme: 'island-savanna',
                step: idx + 1,
                slot: `pos-${idx + 1}`,
              };
              const isDiscover = item.id === 'discover';
              const isQuiz = item.id === 'quiz';
              const canPickAnimal = !entry.locked && !isDiscover && !isQuiz && entry.doneCount > 0;

              let actionText = 'Play';
              if (entry.locked) actionText = 'Locked';
              else if (entry.completed) actionText = isDiscover ? 'Open' : 'Replay';
              else if (entry.inProgress) actionText = `Continue ${entry.doneCount}/10`;
              else if (isDiscover) actionText = 'Explore';

              const handleLaunch = () => {
                if (entry.locked) return;
                if (isDiscover) {
                  onOpenDiscovery();
                } else {
                  onStartActivity(item.id, entry.inProgress);
                }
              };

              return (
                <div
                  key={item.id}
                  className={`island-node ${meta.slot} ${meta.theme} ${entry.locked ? 'is-locked' : ''} ${
                    entry.completed ? 'is-complete' : ''
                  }`}
                  style={{ '--float-delay': `${idx * 0.45}s` }}
                >
                  <button
                    type="button"
                    disabled={entry.locked}
                    className="island-trigger"
                    aria-label={
                      entry.locked
                        ? `${item.title} (Finish Habitats to unlock)`
                        : `${item.title} — ${actionText}`
                    }
                    onClick={handleLaunch}
                  >
                    {/* Floating Waypoint Number or Completed Star */}
                    <span className={`island-pin ${entry.completed ? 'pin-done' : entry.locked ? 'pin-lock' : ''}`}>
                      {entry.completed ? '★' : entry.locked ? '🔒' : meta.step}
                    </span>

                    {/* 3D Floating Island Pedestal + Illustrated Mini-World */}
                    <span className="island-disc">
                      <span className="island-art-wrap">
                        <AdventureIslandArt id={item.id} />
                      </span>
                      {entry.completed && (
                        <span className="island-sparkle" aria-hidden="true">✨</span>
                      )}
                      {entry.locked && (
                        <span className="island-lock-bubble">Finish Habitats</span>
                      )}
                    </span>

                    {/* Short Friendly Destination Label + Single Clean Action Pill */}
                    <span className="island-title">{meta.shortLabel}</span>
                    <span
                      className={`island-cta ${
                        entry.locked
                          ? 'cta-locked'
                          : entry.completed
                          ? 'cta-done'
                          : entry.inProgress
                          ? 'cta-continue'
                          : 'cta-play'
                      }`}
                    >
                      {actionText}
                    </span>
                  </button>

                  {canPickAnimal && (
                    <button
                      type="button"
                      className="island-paw-pick"
                      onClick={() => onOpenPicker(item.id)}
                      aria-label={`Pick an animal in ${item.title}`}
                      title="Pick an animal"
                    >
                      🐾
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
