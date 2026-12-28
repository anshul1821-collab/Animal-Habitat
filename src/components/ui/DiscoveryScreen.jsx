import React, { useEffect, useRef } from 'react';
import { ANIMAL_PROFILES } from '../../data/animalEncyclopedia';

export default function DiscoveryScreen({
  selectedIndex = 0,
  viewedIds = [],
  onSelectIndex,
  onOpenActivities,
  onOpenProgress,
  onBack,
  muted,
  onToggleMute,
}) {
  const animal = ANIMAL_PROFILES[selectedIndex] || ANIMAL_PROFILES[0];
  const total = ANIMAL_PROFILES.length;
  const tabRefs = useRef([]);

  useEffect(() => {
    const activeTab = tabRefs.current[selectedIndex];
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [selectedIndex]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') {
        onSelectIndex((selectedIndex + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((selectedIndex - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, total, onSelectIndex]);

  return (
    <div className="ui-screen discovery-screen">
      {/* Top Bar + Animal Selector Pills */}
      <header className="hud-top">
        <div className="hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-home" onClick={onBack} aria-label="Home">
              <span aria-hidden="true">🏠</span>
              <span className="nav-label-compact">Home</span>
            </button>
            {onOpenActivities && (
              <button type="button" className="btn-home" onClick={onOpenActivities}>
                <span aria-hidden="true">🎯</span>
                <span className="nav-label-optional">Activities</span>
              </button>
            )}
          </div>

          <div className="progress-box">
            <span className="progress-label">
              📚 Discovery Card {selectedIndex + 1} of {total} ({viewedIds.length}/{total} Explored)
            </span>
          </div>

          <div className="hud-right">
            {onOpenProgress && (
              <button
                type="button"
                className="btn-badge-pill"
                onClick={onOpenProgress}
                title="View Progress Dashboard"
              >
                📊
              </button>
            )}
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

        <nav className="discovery-tabs" aria-label="Select an animal to inspect">
          {ANIMAL_PROFILES.map((item, idx) => (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              className={`discovery-tab ${idx === selectedIndex ? 'active' : ''}`}
              onClick={() => onSelectIndex(idx)}
            >
              <span aria-hidden="true">{item.emoji}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Center stays open for live 3D animal preview (drag to rotate!) */}
      <div className="stage-spacer" />

      {/* Bottom Information Card */}
      <footer className="discovery-footer">
        <article className="discovery-card" aria-label={`${animal.name} discovery card`}>
          <div className="discovery-card-head">
            <div className="discovery-title-wrap">
              <span
                className="animal-name-tag"
                style={{ backgroundColor: animal.badgeColor }}
              >
                <span aria-hidden="true">{animal.emoji}</span>
                <span>{animal.name}</span>
              </span>
              <span
                className={`class-badge ${
                  animal.classification === 'domestic' ? 'badge-domestic' : 'badge-wild'
                }`}
              >
                {animal.classification === 'domestic' ? '🏡 Domestic' : '🌿 Wild'}
              </span>
            </div>

            <div className="discovery-nav-btns">
              <button
                type="button"
                className="btn btn-secondary btn-nav-sm"
                onClick={() => onSelectIndex((selectedIndex - 1 + total) % total)}
              >
                ← Prev
              </button>
              <button
                type="button"
                className="btn btn-primary btn-nav-sm"
                onClick={() => onSelectIndex((selectedIndex + 1) % total)}
              >
                Next →
              </button>
            </div>
          </div>

          <div className="discovery-info-grid">
            <div className="discovery-fact-box">
              <span className="fact-label">🌍 Natural Habitat</span>
              <strong>{animal.habitat}</strong>
            </div>
            <div className="discovery-fact-box">
              <span className="fact-label">🏡 Home / Shelter</span>
              <strong>{animal.home}</strong>
            </div>
            <div className="discovery-fact-box">
              <span className="fact-label">🍎 Food</span>
              <strong>{animal.food}</strong>
            </div>
            <div className="discovery-fact-box fact-wide">
              <span className="fact-label">✨ Fun Fact</span>
              <strong>{animal.funFact}</strong>
            </div>
          </div>
        </article>
      </footer>
    </div>
  );
}
