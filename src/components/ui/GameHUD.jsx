import React from 'react';
import { HABITATS, HOMES } from '../../data/animalsData';

export default function GameHUD({
  activity = 'habitats',
  questions = [],
  question,
  currentIndex,
  maxReachedIndex = 0,
  totalCount,
  score,
  completedIds = [],
  selectedWrongIds,
  isSolved,
  earnedPoints,
  muted,
  onToggleMute,
  onGoHome,
  onOpenActivities,
  onSelectOption,
  onJumpToAnimal,
  onOpenPicker,
  onNext,
}) {
  const isLast = currentIndex === totalCount - 1;
  const hasWrongAttempt = selectedWrongIds.length > 0 && !isSolved;
  const isHomes = activity === 'homes';
  const isThreeGrid = isHomes || activity === 'food' || activity === 'quiz';
  const hideAnimalIdentity = activity === 'quiz' && question.category === 'Animal ID' && !isSolved;

  const correctId = isHomes
    ? question.correctHome
    : activity === 'habitats'
    ? question.correctHabitat
    : question.correctOptionId;

  let answerLabel = '';
  if (isHomes) answerLabel = `Home: ${HOMES[question.correctHome]?.name}`;
  else if (activity === 'habitats') answerLabel = `Habitat: ${HABITATS[question.correctHabitat]?.name}`;
  else if (activity === 'food') answerLabel = `Diet: ${question.foodCorrect}`;
  else if (activity === 'classification') answerLabel = `Group: ${question.classificationLabel}`;
  else if (activity === 'quiz') answerLabel = `Topic: ${question.category}`;

  const questionHeadline =
    question.questionText ||
    (isHomes
      ? `Where does the ${question.name.toLowerCase()} live?`
      : 'Where does this animal live?');

  return (
    <div className="ui-screen game-screen">
      {/* TOP: Home, Progress Indicator, Score */}
      <header className="hud-top">
        <div className="hud-bar">
          <div className="hud-left">
            <button type="button" className="btn-home" onClick={onGoHome} aria-label="Home">
              <span aria-hidden="true">🏠</span>
              <span className="nav-label-compact">Home</span>
            </button>
            {onOpenActivities && (
              <button
                type="button"
                className="btn-home"
                onClick={onOpenActivities}
                aria-label="Choose another activity"
                title="All Activities"
              >
                <span aria-hidden="true">🎯</span>
                <span className="nav-label-optional">Activities</span>
              </button>
            )}
            {activity !== 'quiz' && (
              <button
                type="button"
                className="btn-icon-round"
                onClick={onOpenPicker}
                aria-label="Choose or replay completed animal"
                title="Choose or replay completed animal"
              >
                🐾
              </button>
            )}
          </div>

          <div className="progress-box" aria-label={`Question ${currentIndex + 1} of ${totalCount}`}>
            <span className="progress-label">
              {activity === 'quiz' ? `Quiz ${currentIndex + 1} of ${totalCount}` : `Animal ${currentIndex + 1} of ${totalCount}`}
            </span>
            <div className="progress-dots">
              {Array.from({ length: totalCount }, (_, i) => {
                const q = questions[i];
                const qKey = q ? q.quizId || q.id : i;
                const isDone =
                  (activity !== 'quiz' && q && completedIds.includes(q.id)) ||
                  i < Math.max(currentIndex, maxReachedIndex) ||
                  (i === currentIndex && isSolved);
                const isReachable = isDone || (activity !== 'quiz' && i <= maxReachedIndex);
                const isCurrent = i === currentIndex;
                let dotClass = 'progress-dot';
                if (isCurrent) {
                  dotClass += isSolved ? ' done active' : ' active';
                } else if (isDone) {
                  dotClass += ' done';
                }

                return (
                  <button
                    key={qKey}
                    type="button"
                    disabled={activity === 'quiz' || (!isReachable && !isCurrent)}
                    className={dotClass}
                    title={
                      activity === 'quiz'
                        ? `Question ${i + 1}`
                        : q
                        ? `${q.name}${isReachable ? ' (Click to jump)' : ''}`
                        : `Animal ${i + 1}`
                    }
                    aria-label={
                      activity === 'quiz'
                        ? `Question ${i + 1}${isDone ? ', completed' : ''}`
                        : q
                        ? `${q.name}${isDone ? ', completed' : ''}`
                        : `Question ${i + 1}`
                    }
                    onClick={() => {
                      if (activity !== 'quiz' && isReachable && i !== currentIndex && onJumpToAnimal) {
                        onJumpToAnimal(i);
                      }
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div className="hud-right">
            <div className="score-pill" aria-live="polite">
              <span aria-hidden="true">⭐</span>
              <span className="score-label-text">Score: </span>
              <span>{score}</span>
            </div>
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

        {/* Question Banner tucked cleanly below top bar so center stays 100% clear */}
        <div key={`${activity}-${question.quizId || question.id}`} className="question-banner">
          <span
            className="animal-name-tag"
            style={{ backgroundColor: hideAnimalIdentity ? '#6366F1' : question.badgeColor }}
          >
            <span aria-hidden="true">{hideAnimalIdentity ? '🔍' : question.emoji}</span>
            <span>{hideAnimalIdentity ? 'Mystery Animal' : question.name}</span>
          </span>
          <h2 className="question-text">{questionHeadline}</h2>
        </div>
      </header>

      {/* CENTRE: Dedicated unobstructed 3D viewport window */}
      <div className="stage-spacer" />

      {/* BOTTOM: Feedback message (when needed) + Answer Cards */}
      <footer className={`hud-bottom ${isThreeGrid ? 'hud-bottom-wide' : ''}`}>
        {(isSolved || hasWrongAttempt) && (
          <div
            className={`feedback-banner ${isSolved ? 'feedback-correct' : 'feedback-hint'}`}
            role="status"
            aria-live="polite"
          >
            {isSolved ? (
              <>
                <span className="feedback-icon" aria-hidden="true">🎉</span>
                <div className="feedback-copy">
                  <strong>{question.successMessage}</strong>
                  {question.fact && (
                    <span className="fact-line">
                      <strong>Fun Fact:</strong> {question.fact}
                    </span>
                  )}
                  <div className="feedback-meta-row">
                    <span className="answer-chip">{answerLabel}</span>
                    <span className="points-earned">+{earnedPoints} points!</span>
                  </div>
                </div>
                <button type="button" className="btn btn-next" onClick={onNext}>
                  {isLast ? 'See Results' : activity === 'quiz' ? 'Next Question' : 'Next Animal'}{' '}
                  <span aria-hidden="true">→</span>
                </button>
              </>
            ) : (
              <>
                <span className="feedback-icon" aria-hidden="true">💡</span>
                <div className="feedback-copy">
                  <strong>Not quite! Try again.</strong>
                  <span>{question.hint}</span>
                </div>
              </>
            )}
          </div>
        )}

        <div className={`answer-grid ${isThreeGrid ? 'answer-grid-3' : ''}`}>
          {question.options.map((option) => {
            const isWrongSelected = selectedWrongIds.includes(option.id);
            const isCorrectSelected = isSolved && option.id === correctId;
            const isDisabled = isSolved || isWrongSelected;

            let cardState = '';
            if (isCorrectSelected) cardState = 'card-correct';
            else if (isWrongSelected) cardState = 'card-wrong';

            return (
              <button
                key={option.id}
                type="button"
                disabled={isDisabled}
                className={`habitat-card ${isThreeGrid ? 'home-option-card' : ''} ${cardState}`}
                style={{
                  '--card-bg': option.cardBg,
                  '--card-border': option.cardBorder,
                  '--card-accent': option.accent,
                }}
                onClick={() => onSelectOption(option.id)}
              >
                <span className="habitat-emoji" aria-hidden="true">
                  {option.emoji}
                </span>
                <span className="habitat-info">
                  <span className="habitat-name">{option.name}</span>
                  {isCorrectSelected && <span className="card-status-tag">✓ Correct!</span>}
                  {isWrongSelected && <span className="card-status-tag wrong">Try again</span>}
                </span>
              </button>
            );
          })}
        </div>
      </footer>
    </div>
  );
}
