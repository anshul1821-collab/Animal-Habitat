const MUTE_STORAGE_KEY = 'animals_habitats_muted_v1';

let audioCtx = null;
let isMuted = loadInitialMute();

function loadInitialMute() {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getContext() {
  if (typeof window === 'undefined' || isMuted) return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = 'sine', volume = 0.12) {
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Audio playback is optional; fail silently on restricted browsers
  }
}

export function setSoundMuted(muted) {
  isMuted = Boolean(muted);
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(MUTE_STORAGE_KEY, isMuted ? 'true' : 'false');
    }
  } catch {
    // Ignore storage unavailability
  }
  if (audioCtx) {
    if (isMuted && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    } else if (!isMuted && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }
}

export function getSoundMuted() {
  return isMuted;
}

export function playClickSound() {
  playTone(520, 0, 0.08, 'triangle', 0.08);
}

export function playCorrectSound() {
  playTone(523.25, 0, 0.16, 'triangle', 0.12);
  playTone(659.25, 0.09, 0.18, 'triangle', 0.13);
  playTone(783.99, 0.18, 0.28, 'sine', 0.14);
}

export function playWrongSound() {
  playTone(330, 0, 0.14, 'sine', 0.09);
  playTone(277.18, 0.12, 0.2, 'sine', 0.09);
}

export function playVictorySound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, i * 0.1, 0.28, 'triangle', 0.13);
  });
}
