import React, { useCallback } from 'react';
import { ACTIVITY_CATALOG } from '../../data/animalEncyclopedia';
import LevelPreviewModal from './LevelPreviewModal';

const KID_DESTINATIONS = {
  discover: { shortLabel: 'Meet Animals', step: 1, slot: 'pos-1' },
  habitats: { shortLabel: 'Explore Habitats', step: 2, slot: 'pos-2' },
  homes: { shortLabel: 'Find Homes', step: 3, slot: 'pos-3' },
  food: { shortLabel: 'Feed Animals', step: 4, slot: 'pos-4' },
  classification: { shortLabel: 'Wild or Domestic', step: 5, slot: 'pos-5' },
  quiz: { shortLabel: 'Animal Quiz', step: 6, slot: 'pos-6' },
};

function HouseIcon() {
  return (
    <svg viewBox="0 0 28 28" width="24" height="24" aria-hidden="true">
      <path d="M4 13 L14 4 L24 13" fill="none" stroke="#7F1D1D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="4,13 14,5 24,13" fill="#EF4444" />
      <rect x="7" y="13" width="14" height="11" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
      <path d="M12 24 v-6 a2 2 0 0 1 4 0 v6 z" fill="#92400E" />
    </svg>
  );
}

function MapCompassIcon() {
  return (
    <svg viewBox="0 0 36 32" width="32" height="28" aria-hidden="true">
      <path d="M3 7 L11 4 L19 7 L27 4 L27 24 L19 27 L11 24 L3 27 Z" fill="#86EFAC" stroke="#166534" strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 4 V24 M19 7 V27" stroke="#15803D" strokeWidth="1.5" />
      <path d="M6 17 Q14 11 24 16" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" fill="none" />
      <circle cx="25" cy="21" r="7.5" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
      <polygon points="25,15.5 27.2,21 25,26.5 22.8,21" fill="#DC2626" />
      <circle cx="25" cy="21" r="1.6" fill="#FDE047" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.4l1.2-6.5L2.5 9.3l6.6-.9z"
        fill="#FBBF24"
        stroke="#B45309"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M12 5.4l1.3 3-2.6 1.5z" fill="#FEF9C3" opacity="0.8" />
    </svg>
  );
}

function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 2h3l1 6H9zM16 2h-3l-1 6h3z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.2" />
      <circle cx="12" cy="14" r="6.8" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
      <circle cx="12" cy="14" r="4.1" fill="#F59E0B" />
      <path d="M12 11l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" fill="#FEF9C3" />
    </svg>
  );
}

function SpeakerIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
      <path d="M5 9.5H8.5L13 5.5v13l-4.5-4H5z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      {muted ? (
        <path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d="M16.2 8.8a4.5 4.5 0 0 1 0 6.4M18.8 6.4a8 8 0 0 1 0 11.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  );
}

function MiniPawIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <ellipse cx="12" cy="15.5" rx="4.9" ry="3.9" />
      <circle cx="6.6" cy="10.4" r="2.1" />
      <circle cx="10.1" cy="7.4" r="2.2" />
      <circle cx="14.1" cy="7.4" r="2.2" />
      <circle cx="17.6" cy="10.4" r="2.1" />
    </svg>
  );
}

/**
 * Interactive HUD & 3D-tracked destination overlays for the real 3D Adventure Map.
 * Every destination badge, title, and CTA pill stays pixel-locked to its live 3D island diorama
 * via zero-rerender DOM projection updated from AdventureMap3D.
 */
export default function ActivitiesScreen({
  stats,
  hoveredId = null,
  onHoverId = () => {},
  previewId = null,
  onSetPreviewId = () => {},
  anchorsRef = null,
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
  const sortedItems = [...ACTIVITY_CATALOG].sort(
    (a, b) => (KID_DESTINATIONS[a.id]?.step ?? 99) - (KID_DESTINATIONS[b.id]?.step ?? 99)
  );

  const previewItem = previewId ? sortedItems.find((i) => i.id === previewId) : null;
  const previewMeta = previewItem ? KID_DESTINATIONS[previewItem.id] : null;
  const previewEntry = previewItem ? stats.perActivity[previewItem.id] : null;

  const setNodeRef = useCallback(
    (id, key) => (el) => {
      if (!anchorsRef) return;
      if (!anchorsRef.current[id]) anchorsRef.current[id] = {};
      anchorsRef.current[id][key] = el;
    },
    [anchorsRef]
  );

  const launchActivityDirect = (item, entry) => {
    if (!item || entry?.locked) return;
    onSetPreviewId(null);
    if (item.id === 'discover') {
      onOpenDiscovery();
    } else {
      onStartActivity(item.id, entry.inProgress);
    }
  };

  return (
    <div className="ui-screen adventure-map-screen adventure-3d-screen">
      {/* Compact Storybook Top Navigation */}
      <header className="hud-top adventure-top-bar">
        <div className="hud-bar adventure-hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-wood-home" onClick={onGoHome} aria-label="Home">
              <HouseIcon />
              <span className="nav-label-compact">Home</span>
            </button>
          </div>

          <div className="map-ribbon-title">
            <MapCompassIcon />
            <span>Adventure Map</span>
          </div>

          <div className="hud-right adventure-hud-right">
            <button
              type="button"
              className="btn-storybook-stat"
              onClick={onOpenProgress}
              aria-label={`Open Progress Dashboard (${stats.overallPercent}% complete)`}
              title="Progress Dashboard"
            >
              <StarIcon />
              <span>{stats.totalStarsEarned}/{stats.totalMaxStars}</span>
            </button>
            <button
              type="button"
              className="btn-storybook-stat"
              onClick={onOpenBadges}
              aria-label="Open Explorer Badges"
              title="Explorer Badges"
            >
              <MedalIcon />
              <span>{stats.achievementsUnlockedCount}/{stats.totalAchievementsCount}</span>
            </button>
            <button
              type="button"
              className="btn-coral-round"
              onClick={onOpenHelp}
              aria-label="How to Play"
              title="How to Play"
            >
              ?
            </button>
            <button
              type="button"
              className="btn-coral-round"
              onClick={onToggleMute}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              title={muted ? 'Turn sound on' : 'Turn sound off'}
            >
              <SpeakerIcon muted={muted} />
            </button>
          </div>
        </div>
      </header>

      {/* Transparent 3D-Projected Destination Overlays (pixel-locked to live 3D islands!) */}
      <div className="adventure-3d-overlay-layer" role="region" aria-label="Choose an animal adventure">
        {sortedItems.map((item) => {
          const entry = stats.perActivity[item.id];
          const meta = KID_DESTINATIONS[item.id] || {
            shortLabel: item.shortTitle,
            step: 1,
            slot: 'pos-1',
          };
          const isDiscover = item.id === 'discover';
          const isQuiz = item.id === 'quiz';
          const isRecommended = item.id === stats.recommendedActivityId;
          const canPickAnimal = !entry.locked && !isDiscover && !isQuiz && entry.doneCount > 0;
          const isHovered = hoveredId === item.id;

          let actionText = 'Play';
          let showPlayArrow = true;
          if (entry.locked) {
            actionText = 'Locked';
            showPlayArrow = false;
          } else if (entry.completed) {
            actionText = isDiscover ? 'Open' : 'Replay';
            showPlayArrow = false;
          } else if (entry.inProgress) {
            actionText = `Continue ${entry.doneCount}/10`;
            showPlayArrow = false;
          } else if (isDiscover) {
            actionText = 'Open';
            showPlayArrow = false;
          }

          const ctaClass = entry.locked
            ? 'cta-locked'
            : entry.completed
            ? isDiscover
              ? 'cta-open'
              : 'cta-done'
            : entry.inProgress
            ? 'cta-continue'
            : isDiscover
            ? 'cta-open'
            : 'cta-play';

          const showStarPin = entry.completed || isRecommended;

          return (
            <div
              key={item.id}
              ref={setNodeRef(item.id, 'node')}
              className={`map3d-node ${meta.slot} ${isHovered ? 'is-hovered' : ''} ${
                entry.locked ? 'is-locked' : ''
              } ${entry.completed ? 'is-complete' : ''} ${isRecommended ? 'is-recommended' : ''}`}
            >
              {/* Transparent hit-target hugging the real 3D diorama platform */}
              <button
                type="button"
                disabled={entry.locked}
                className="island-disc-trigger map3d-hit-disc"
                aria-label={
                  entry.locked
                    ? `${item.title} (Locked)`
                    : `Preview Level ${meta.step}: ${meta.shortLabel}`
                }
                onMouseEnter={() => {
                  if (!entry.locked) onHoverId(item.id);
                }}
                onMouseLeave={() => onHoverId(null)}
                onFocus={() => {
                  if (!entry.locked) onHoverId(item.id);
                }}
                onBlur={() => onHoverId(null)}
                onClick={() => {
                  if (!entry.locked) onSetPreviewId(item.id);
                }}
              >
                {/* Number / Star / Lock Badge */}
                <span
                  className={`island-number-badge map3d-badge ${
                    entry.completed
                      ? 'badge-done'
                      : isRecommended
                      ? 'badge-star-active'
                      : entry.locked
                      ? 'badge-lock'
                      : ''
                  }`}
                >
                  {showStarPin && (
                    <svg viewBox="0 0 44 44" className="badge-star-bg" aria-hidden="true">
                      <path
                        d="M22 2l5.6 11.4 12.6 1.8-9.1 8.8 2.2 12.5L22 30.6 10.7 36.5l2.2-12.5-9.1-8.8 12.6-1.8z"
                        fill="#FBBF24"
                        stroke="#92400E"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  <span className="badge-text">
                    {entry.completed ? '★' : entry.locked ? '🔒' : meta.step}
                  </span>
                </span>

                {entry.locked && <span className="island-lock-bubble map3d-lock">Finish Habitats</span>}
              </button>

              {/* Top-right Paw Crest / Animal Picker */}
              {canPickAnimal ? (
                <button
                  type="button"
                  className="island-paw-crest map3d-paw is-interactive"
                  onClick={() => onOpenPicker(item.id)}
                  aria-label={`Pick an animal in ${item.title}`}
                  title="Pick an animal"
                >
                  <MiniPawIcon />
                </button>
              ) : (
                <span className="island-paw-crest map3d-paw" aria-hidden="true">
                  <MiniPawIcon />
                </span>
              )}

              {/* Title + Action Pill snugly anchored below the 3D wooden platform */}
              <div ref={setNodeRef(item.id, 'footer')} className="map3d-footer">
                <span className="island-title-3d map3d-title">{meta.shortLabel}</span>
                <button
                  type="button"
                  disabled={entry.locked}
                  className={`island-cta-3d map3d-cta ${ctaClass}`}
                  onMouseEnter={() => {
                    if (!entry.locked) onHoverId(item.id);
                  }}
                  onMouseLeave={() => onHoverId(null)}
                  onClick={() => launchActivityDirect(item, entry)}
                >
                  <span>{actionText}</span>
                  {showPlayArrow && <span className="cta-arrow" aria-hidden="true">▸</span>}
                  {ctaClass === 'cta-open' && <span className="cta-glint" aria-hidden="true">✦</span>}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Animated Storybook Level Preview Modal */}
      <LevelPreviewModal
        open={Boolean(previewItem && previewEntry)}
        item={previewItem}
        entry={previewEntry}
        step={previewMeta?.step || 1}
        shortLabel={previewMeta?.shortLabel || previewItem?.shortTitle || ''}
        onClose={() => onSetPreviewId(null)}
        onStart={() => launchActivityDirect(previewItem, previewEntry)}
        onPickAnimal={() => {
          const targetId = previewItem?.id;
          onSetPreviewId(null);
          if (targetId) onOpenPicker(targetId);
        }}
      />
    </div>
  );
}
