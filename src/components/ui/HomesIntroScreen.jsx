import React from 'react';
import { HOME_ANIMALS } from '../../data/animalsData';

export default function HomesIntroScreen({
  onStart,
  onBack,
  onOpenActivities,
  onOpenPicker,
  completedCount = 0,
  muted,
  onToggleMute,
}) {
  return (
    <div className="ui-screen home-screen">
      <header className="home-header">
        <div className="home-top-row">
          <span className="class-pill pill-homes">
            🏡 Activity 2 • {HOME_ANIMALS.length} Animals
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

        <h1 className="game-title">Find the Animal&apos;s Home</h1>
        <p className="game-subtitle">
          Meet {HOME_ANIMALS.length} animals and discover the homes or herds where they live!
        </p>
      </header>

      <div className="stage-spacer" />

      <footer className="homes-intro-footer">
        <div className="intro-steps-row" aria-label="How this activity works">
          <span className="intro-step-pill">👀 Meet the Animal</span>
          <span className="intro-step-pill">🏡 Pick 1 of 3 Answers</span>
          <span className="intro-step-pill">✨ Watch the 3D Scene!</span>
        </div>

        <div className="home-actions">
          <button type="button" className="btn btn-primary btn-hero" onClick={onStart}>
            <span aria-hidden="true">▶</span> Start Activity
          </button>
          {completedCount > 0 && (
            <button type="button" className="btn btn-secondary" onClick={onOpenPicker}>
              <span aria-hidden="true">🐾</span> Animals ({completedCount}/{HOME_ANIMALS.length})
            </button>
          )}
          {onOpenActivities && (
            <button type="button" className="btn btn-secondary" onClick={onOpenActivities}>
              <span aria-hidden="true">🎯</span> Activities
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            <span aria-hidden="true">🏠</span> Back
          </button>
        </div>
      </footer>
    </div>
  );
}
