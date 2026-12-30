import React from 'react';
import {
  ACTIVITY_CATALOG,
  computeUnifiedProgressStats,
} from '../../data/animalEncyclopedia';

function BrandLogoMark() {
  return (
    <span className="brand-logo-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" width="26" height="26" fill="none">
        <circle cx="18" cy="18" r="17" fill="#10B981" stroke="#FEF9C3" strokeWidth="2" />
        <ellipse cx="18" cy="22" rx="6.4" ry="5.2" fill="#FFFDF7" />
        <circle cx="11" cy="14.2" r="2.5" fill="#FFFDF7" />
        <circle cx="15.4" cy="11.3" r="2.6" fill="#FFFDF7" />
        <circle cx="20.6" cy="11.3" r="2.6" fill="#FFFDF7" />
        <circle cx="25" cy="14.2" r="2.5" fill="#FFFDF7" />
        <path d="M15.8 22.2c1.1-1.2 3.3-1.2 4.4 0" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/**
 * Minimal, modern 3D welcome screen.
 * Keeps focus on the sunlit Wildlife Sanctuary environment and routes Play Now to the Activities hub.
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

  const recommended = ACTIVITY_CATALOG.find((a) => a.id === stats.recommendedActivityId) || ACTIVITY_CATALOG[0];
  const recommendedEntry = stats.perActivity[recommended.id];
  const hasInProgress = Boolean(recommendedEntry?.inProgress);

  return (
    <div className="ui-screen home-screen home-minimal-screen">
      {/* Minimal Top Navigation */}
      <header className="home-minimal-header">
        <nav className="home-minimal-nav" aria-label="Primary navigation">
          <div className="home-brand-pill">
            <BrandLogoMark />
            <span className="home-brand-text">Animal World</span>
          </div>

          <div className="home-minimal-actions">
            <button
              type="button"
              className="btn-minimal-nav"
              onClick={onOpenActivities}
            >
              Activities
            </button>
            <button
              type="button"
              className="btn-icon-round btn-minimal-sound"
              onClick={onToggleMute}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              title={muted ? 'Turn sound on' : 'Turn sound off'}
            >
              {muted ? '🔇' : '🔊'}
            </button>
          </div>
        </nav>

        {/* Clean Hero Typography Directly Over Open Sky */}
        <div className="home-minimal-hero">
          <h1 className="home-minimal-title">Animal World</h1>
          <p className="home-minimal-tagline">Discover. Explore. Learn.</p>
        </div>
      </header>

      {/* Open Center Viewport for the 3D Wildlife Sanctuary */}
      <div className="stage-spacer" />

      {/* Minimal Bottom Call-to-Action */}
      <footer className="home-minimal-footer">
        <button
          type="button"
          className="btn btn-primary btn-hero btn-play-now"
          onClick={onOpenActivities}
        >
          Play Now
        </button>

        {hasInProgress && onPlayRecommended && (
          <button
            type="button"
            className="btn-continue-link"
            onClick={onPlayRecommended}
          >
            Continue {recommended.shortTitle} ({recommendedEntry.doneCount}/{recommendedEntry.targetCount}) →
          </button>
        )}
      </footer>
    </div>
  );
}
