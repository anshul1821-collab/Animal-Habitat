import * as THREE from 'three';

const TEXTURE_CACHE = new Map();

function createCanvasTexture(key, size, drawFn, repeatX = 1, repeatY = 1) {
  if (TEXTURE_CACHE.has(key)) return TEXTURE_CACHE.get(key);
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  TEXTURE_CACHE.set(key, tex);
  return tex;
}

/**
 * Disposes cached procedural CanvasTextures and clears the cache safely on scene teardown.
 */
export function disposeCachedTextures() {
  TEXTURE_CACHE.forEach((tex) => {
    if (tex && typeof tex.dispose === 'function') {
      tex.dispose();
    }
  });
  TEXTURE_CACHE.clear();
}

/**
 * Soft warm storybook wood-grain bump/albedo map for kennels, stables, trunks & fences.
 */
export function getWoodTexture() {
  return createCanvasTexture(
    'wood',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 24; i += 1) {
        const y = (i / 24) * s;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(120, 60, 20, 0.14)' : 'rgba(255, 240, 210, 0.12)';
        ctx.lineWidth = 2 + (i % 3);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(s * 0.35, y + (i % 2 ? 3 : -3), s * 0.65, y + (i % 2 ? -2 : 2), s, y);
        ctx.stroke();
      }
    },
    1,
    1
  );
}

/**
 * Subtle organic stone speckle texture for dens, rocks & boulders.
 */
export function getStoneTexture() {
  return createCanvasTexture(
    'stone',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 120; i += 1) {
        const x = ((i * 53) % 127) * (s / 128);
        const y = ((i * 97) % 127) * (s / 128);
        const r = 1.5 + (i % 4);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(30, 41, 59, 0.1)' : 'rgba(255, 255, 255, 0.14)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    1,
    1
  );
}

/**
 * Gentle organic turf/sand micro-speckle texture for diorama pedestals.
 */
export function getGroundTexture() {
  return createCanvasTexture(
    'ground',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 90; i += 1) {
        const x = ((i * 71) % 127) * (s / 128);
        const y = ((i * 43) % 127) * (s / 128);
        const r = 2 + (i % 5);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.06)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    2,
    2
  );
}
