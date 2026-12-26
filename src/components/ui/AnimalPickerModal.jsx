import React, { useEffect } from 'react';
import { ANIMAL_PROFILES } from '../../data/animalEncyclopedia';
import { ANIMALS, HABITATS, HOME_ANIMALS, HOMES } from '../../data/animalsData';

const ACTIVITY_LABELS = {
  habitats: '🌍 Explore Animal Habitats',
  homes: "🏡 Find the Animal's Home",
  food: '🍎 What Does This Animal Eat?',
  classification: '🌿 Wild or Domestic?',
};

export default function AnimalPickerModal({
  open,
  activity = 'habitats',
  completedIds = [],
  currentAnimalId = null,
  onSelectAnimal,
  onClose,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const list =
    activity === 'homes'
      ? HOME_ANIMALS
      : activity === 'habitats'
      ? ANIMALS
      : ANIMAL_PROFILES;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="animal-picker-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card picker-modal-card">
        <div className="modal-header">
          <span className="modal-badge">{ACTIVITY_LABELS[activity] || ACTIVITY_LABELS.habitats}</span>
          <h2 id="animal-picker-title" className="modal-title">
            All {list.length} Animals ({completedIds.length}/{list.length} Done)
          </h2>
          <p className="picker-subtitle">Tap any completed animal to jump right back and replay it!</p>
        </div>

        <div className="picker-grid">
          {list.map((animal, idx) => {
            const isDone = completedIds.includes(animal.id);
            const isCurrent = currentAnimalId === animal.id;
            const canJump = isDone || isCurrent;

            let tagLabel = '';
            if (activity === 'homes') tagLabel = HOMES[animal.correctHome]?.name;
            else if (activity === 'habitats') tagLabel = HABITATS[animal.correctHabitat]?.name;
            else if (activity === 'food') tagLabel = animal.foodCorrect;
            else if (activity === 'classification') tagLabel = animal.classificationLabel;

            return (
              <button
                key={animal.id}
                type="button"
                disabled={!canJump}
                className={`picker-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                onClick={() => onSelectAnimal(idx, animal.id)}
              >
                <span className="picker-emoji" aria-hidden="true">
                  {animal.emoji}
                </span>
                <span className="picker-info">
                  <strong>
                    {idx + 1}. {animal.name}
                  </strong>
                  <span className="picker-tag">
                    {isDone ? `✓ ${tagLabel}` : isCurrent ? '▶ Current' : '🔒 Explore to unlock'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button type="button" className="btn btn-secondary btn-wide" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
