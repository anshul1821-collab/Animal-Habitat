import React from 'react';
import {
  ACTIVITY_CATALOG,
  computeUnifiedProgressStats,
} from '../../data/animalEncyclopedia';

function PawIcon({ size = 20, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="12" cy="15.5" rx="5.2" ry="4.2" />
      <circle cx="6.2" cy="10.2" r="2.2" />
      <circle cx="10" cy="7.1" r="2.3" />
      <circle cx="14.2" cy="7.1" r="2.3" />
      <circle cx="18" cy="10.2" r="2.2" />
    </svg>
  );
}

function MusicNoteIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
      <path
        d="M9 17.5V6.5l10-2v11"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.8" cy="17.8" r="2.8" fill="currentColor" />
      <circle cx="16.8" cy="15.8" r="2.8" fill="currentColor" />
      {muted && (
        <path
          d="M3.5 3.5l17 17"
          stroke="#DC2626"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function AnimalWorldTitleArt() {
  return (
    <div className="storybook-title-wrap">
      {/* Twinkling floating golden sparkles */}
      <span className="title-sparkle sp-1" aria-hidden="true">✦</span>
      <span className="title-sparkle sp-2" aria-hidden="true">✦</span>
      <span className="title-sparkle sp-3" aria-hidden="true">✦</span>
      <span className="title-sparkle sp-4" aria-hidden="true">✦</span>

      <h1 className="storybook-title-3d" aria-label="Animal World">
        <span className="title-word">
          <span className="title-layer-back" aria-hidden="true">Animal</span>
          <span className="title-layer-front" aria-hidden="true">Animal</span>
        </span>
        <span className="title-word title-word-world">
          <span className="title-layer-back" aria-hidden="true">W</span>
          <span className="title-layer-front" aria-hidden="true">W</span>
        </span>
        <span className="title-paw-o" aria-hidden="true">
          <PawIcon size={24} className="title-o-paw-svg" />
        </span>
        <span className="title-word title-word-rld">
          <span className="title-layer-back" aria-hidden="true">rld</span>
          <span className="title-layer-front" aria-hidden="true">rld</span>
        </span>
      </h1>

      {/* Cream parchment ribbon banner */}
      <div className="storybook-tagline-ribbon">
        <span>DISCOVER</span>
        <span className="ribbon-dot" aria-hidden="true">•</span>
        <span>EXPLORE</span>
        <span className="ribbon-dot" aria-hidden="true">•</span>
        <span>LEARN.</span>
      </div>
    </div>
  );
}

/**
 * Playful animated 3D storybook homepage over the live Wildlife Sanctuary canvas.
 */
export default function HomeScreen({
  stats: statsProp = null,
  onPlayRecommended,
  onOpenActivities,
  muted,
  onToggleMute,
  progress = {},
}) {
  const stats = statsProp || computeUnifiedProgressStats(progress);
  const recommended =
    ACTIVITY_CATALOG.find((a) => a.id === stats.recommendedActivityId) || ACTIVITY_CATALOG[0];
  const recommendedEntry = stats.perActivity[recommended.id];
  const hasInProgress = Boolean(recommendedEntry?.inProgress);
  const progressPct = recommendedEntry
    ? Math.round((recommendedEntry.doneCount / Math.max(1, recommendedEntry.targetCount)) * 100)
    : 0;

  return (
    <div className="ui-screen home-screen home-storybook-screen">
      {/* Subtle diagonal warm sunbeams over sky */}
      <div className="home-sunbeams" aria-hidden="true" />

      {/* Top Navigation */}
      <header className="home-minimal-header home-storybook-header">
        <nav className="home-minimal-nav" aria-label="Primary navigation">
          <div className="storybook-brand-pill">
            <span className="storybook-brand-paw">
              <PawIcon size={18} />
            </span>
            <span className="storybook-brand-text">Animal World</span>
          </div>

          <div className="home-minimal-actions">
            <button
              type="button"
              className="btn-storybook-cream btn-storybook-nav"
              onClick={onOpenActivities}
            >
              Activities
            </button>
            <button
              type="button"
              className="btn-storybook-cream btn-storybook-round"
              onClick={onToggleMute}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              title={muted ? 'Turn sound on' : 'Turn sound off'}
            >
              <MusicNoteIcon muted={muted} />
            </button>
          </div>
        </nav>

        <AnimalWorldTitleArt />
      </header>

      {/* Open Center Viewport for Live 3D Wildlife Sanctuary */}
      <div className="stage-spacer" />

      {/* Bottom Glossy Call-to-Action */}
      <footer className="home-minimal-footer home-storybook-footer">
        <button
          type="button"
          className="btn-storybook-green btn-play-now-storybook"
          onClick={onOpenActivities}
        >
          <span>Play Now</span>
          <span className="btn-sparkle-dot" aria-hidden="true">✦</span>
        </button>

        {hasInProgress && onPlayRecommended && (
          <button
            type="button"
            className="btn-continue-storybook"
            onClick={onPlayRecommended}
          >
            <span className="continue-paw-icon" aria-hidden="true">
              <PawIcon size={16} />
            </span>
            <span className="continue-body">
              <span className="continue-label">
                Continue {recommended.shortTitle} ({recommendedEntry.doneCount}/{recommendedEntry.targetCount}) →
              </span>
              <span className="continue-progress-track" aria-hidden="true">
                <span
                  className="continue-progress-fill"
                  style={{ width: `${Math.max(8, progressPct)}%` }}
                />
              </span>
            </span>
          </button>
        )}
      </footer>
    </div>
  );
}
