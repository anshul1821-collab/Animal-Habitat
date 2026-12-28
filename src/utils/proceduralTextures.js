import * as THREE from 'three';

const TEXTURE_CACHE = new Map();

function seededNoise(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createCanvasTexture(
  key,
  size,
  drawFn,
  { repeatX = 1, repeatY = 1, isColor = true } = {}
) {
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
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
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

/* ================= ANIMAL SURFACE TEXTURES ================= */

/**
 * Fine directional fur bump & micro-grain albedo map for mammals (Lion, Polar Bear, Fox, etc.).
 */
export function getFurBumpTexture() {
  return createCanvasTexture(
    'fur-bump',
    128,
    (ctx, s) => {
      const rand = seededNoise(101);
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 950; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const len = 5 + rand() * 8;
        const shade = Math.floor(95 + rand() * 110);
        ctx.strokeStyle = `rgba(${shade}, ${shade}, ${shade}, 0.55)`;
        ctx.lineWidth = 0.8 + rand() * 1.1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rand() - 0.5) * 3.2, y + len);
        ctx.stroke();
      }
    },
    { repeatX: 2, repeatY: 2, isColor: false }
  );
}

/**
 * Soft warm mottled fur tint map that multiplies gently with base animal fur colors.
 */
export function getFurTintTexture() {
  return createCanvasTexture(
    'fur-tint',
    128,
    (ctx, s) => {
      const rand = seededNoise(202);
      ctx.fillStyle = '#f8f8f8';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 650; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const len = 4 + rand() * 7;
        ctx.strokeStyle = rand() > 0.45 ? 'rgba(255, 255, 255, 0.22)' : 'rgba(90, 65, 45, 0.1)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rand() - 0.5) * 2.5, y + len);
        ctx.stroke();
      }
    },
    { repeatX: 2, repeatY: 2, isColor: true }
  );
}

/**
 * Wrinkled thick leathery hide bump texture for Elephant skin.
 */
export function getElephantHideTexture() {
  return createCanvasTexture(
    'elephant-hide-bump',
    128,
    (ctx, s) => {
      const rand = seededNoise(303);
      ctx.fillStyle = '#848484';
      ctx.fillRect(0, 0, s, s);
      // Horizontal skin folds
      for (let y = 0; y < s; y += 8) {
        ctx.strokeStyle = 'rgba(42, 42, 42, 0.45)';
        ctx.lineWidth = 1.2 + rand() * 1.4;
        ctx.beginPath();
        ctx.moveTo(0, y + rand() * 3);
        ctx.bezierCurveTo(s * 0.35, y + (rand() - 0.5) * 5, s * 0.65, y + (rand() - 0.5) * 5, s, y + rand() * 3);
        ctx.stroke();
      }
      // Subtle pebbled cross creases
      for (let i = 0; i < 240; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(175, 175, 175, 0.25)' : 'rgba(60, 60, 60, 0.25)';
        ctx.beginPath();
        ctx.arc(x, y, 1 + rand() * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeatX: 2, repeatY: 2, isColor: false }
  );
}

/**
 * Smooth glossy wet dappled ocean skin texture for Dolphin.
 */
export function getDolphinSkinTexture() {
  return createCanvasTexture(
    'dolphin-skin',
    128,
    (ctx, s) => {
      const rand = seededNoise(404);
      const grad = ctx.createLinearGradient(0, 0, 0, s);
      grad.addColorStop(0, '#eef6ff');
      grad.addColorStop(0.55, '#dceeff');
      grad.addColorStop(1, '#ffffff');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 95; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.16)' : 'rgba(14, 116, 144, 0.08)';
        ctx.beginPath();
        ctx.ellipse(x, y, 4 + rand() * 8, 1.5 + rand() * 3, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeatX: 1, repeatY: 1, isColor: true }
  );
}

/**
 * Glossy overlapping fish-scale bump/albedo map for Feeding Activity fish.
 */
export function getFishScaleTexture() {
  return createCanvasTexture(
    'fish-scale',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 0, s, s);
      const step = 12;
      for (let row = 0; row <= s / step + 1; row += 1) {
        const y = row * (step * 0.72);
        const offsetX = row % 2 === 0 ? 0 : step * 0.5;
        for (let col = -1; col <= s / step + 1; col += 1) {
          const x = col * step + offsetX;
          ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, step * 0.52, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
          ctx.beginPath();
          ctx.arc(x, y + 1, step * 0.34, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    { repeatX: 2, repeatY: 1, isColor: true }
  );
}

/* ================= ENVIRONMENT & STRUCTURE TEXTURES ================= */

/**
 * Rich warm wood-grain plank texture for kennels, stables, troughs, fences, baskets & boards.
 */
export function getWoodTexture() {
  return createCanvasTexture(
    'wood',
    128,
    (ctx, s) => {
      const rand = seededNoise(505);
      ctx.fillStyle = '#f8efe4';
      ctx.fillRect(0, 0, s, s);
      // Plank seams
      for (let p = 0; p < 4; p += 1) {
        const y0 = p * (s / 4);
        ctx.fillStyle = p % 2 === 0 ? 'rgba(120, 60, 20, 0.05)' : 'rgba(255, 248, 232, 0.08)';
        ctx.fillRect(0, y0, s, s / 4);
        ctx.fillStyle = 'rgba(69, 26, 3, 0.24)';
        ctx.fillRect(0, y0, s, 1.5);
      }
      // Flowing grain lines
      for (let i = 0; i < 40; i += 1) {
        const y = (i / 40) * s;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(120, 60, 20, 0.16)' : 'rgba(255, 240, 210, 0.14)';
        ctx.lineWidth = 1.2 + rand() * 1.8;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(s * 0.33, y + (rand() - 0.5) * 6, s * 0.66, y + (rand() - 0.5) * 6, s, y);
        ctx.stroke();
      }
    },
    { repeatX: 1, repeatY: 1, isColor: true }
  );
}

/**
 * Deep vertical tree bark texture for oak, acacia, palm & woodland trunks.
 */
export function getBarkTexture() {
  return createCanvasTexture(
    'bark',
    128,
    (ctx, s) => {
      const rand = seededNoise(606);
      ctx.fillStyle = '#efe5db';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 56; i += 1) {
        const x = rand() * s;
        ctx.strokeStyle = rand() > 0.35 ? 'rgba(69, 26, 3, 0.26)' : 'rgba(255, 245, 230, 0.16)';
        ctx.lineWidth = 1.4 + rand() * 2.8;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + (rand() - 0.5) * 8, s * 0.35, x + (rand() - 0.5) * 8, s * 0.7, x + (rand() - 0.5) * 4, s);
        ctx.stroke();
      }
    },
    { repeatX: 1, repeatY: 2, isColor: true }
  );
}

/**
 * Layered terracotta/barn roof shingle pattern for kennel, stable & cowshed roofs.
 */
export function getShingleTexture() {
  return createCanvasTexture(
    'shingle',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, s, s);
      const rows = 6;
      const cols = 6;
      const rh = s / rows;
      const cw = s / cols;
      for (let r = 0; r < rows; r += 1) {
        const ox = r % 2 === 0 ? 0 : cw * 0.5;
        for (let c = -1; c <= cols; c += 1) {
          const x = c * cw + ox;
          const y = r * rh;
          ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';
          ctx.fillRect(x, y, cw - 1, rh - 1);
          ctx.strokeStyle = 'rgba(0,0,0,0.2)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, y + rh);
          ctx.lineTo(x + cw, y + rh);
          ctx.stroke();
        }
      }
    },
    { repeatX: 2, repeatY: 2, isColor: true }
  );
}

/**
 * Woven basket texture for fruit baskets and woven bird/squirrel nests.
 */
export function getWovenTexture() {
  return createCanvasTexture(
    'woven',
    128,
    (ctx, s) => {
      ctx.fillStyle = '#f5ead6';
      ctx.fillRect(0, 0, s, s);
      const step = 16;
      for (let y = 0; y < s; y += step) {
        for (let x = 0; x < s; x += step) {
          const even = ((x / step) + (y / step)) % 2 === 0;
          ctx.fillStyle = even ? 'rgba(146, 64, 14, 0.24)' : 'rgba(217, 119, 6, 0.14)';
          ctx.fillRect(x + 1, y + 1, step - 2, step - 2);
          ctx.strokeStyle = 'rgba(69, 26, 3, 0.28)';
          ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
        }
      }
    },
    { repeatX: 2, repeatY: 2, isColor: true }
  );
}

/**
 * Textured organic stone speckle & crack texture for dens, rocks & boulders.
 */
export function getStoneTexture() {
  return createCanvasTexture(
    'stone',
    128,
    (ctx, s) => {
      const rand = seededNoise(707);
      ctx.fillStyle = '#f4f5f7';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 220; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const r = 1.5 + rand() * 5.5;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(30, 41, 59, 0.14)' : 'rgba(255, 255, 255, 0.18)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Faint natural mineral striations
      for (let k = 0; k < 10; k += 1) {
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        const sy = rand() * s;
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(s * 0.4, sy + (rand() - 0.5) * 16, s * 0.7, sy + (rand() - 0.5) * 16, s, sy);
        ctx.stroke();
      }
    },
    { repeatX: 1, repeatY: 1, isColor: true }
  );
}

/**
 * Lush dappled grass/turf/sand organic ground texture for pedestals & meadow islands.
 */
export function getGroundTexture() {
  return createCanvasTexture(
    'ground',
    128,
    (ctx, s) => {
      const rand = seededNoise(808);
      ctx.fillStyle = '#f8faf8';
      ctx.fillRect(0, 0, s, s);
      // Soft sunlight/shadow dappling
      for (let i = 0; i < 55; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const r = 6 + rand() * 14;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.08)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Fine grass/grain flecks
      for (let j = 0; j < 180; j += 1) {
        const x = rand() * s;
        const y = rand() * s;
        ctx.fillStyle = j % 2 === 0 ? 'rgba(255, 255, 255, 0.22)' : 'rgba(15, 23, 42, 0.09)';
        ctx.fillRect(x, y, 2, 3);
      }
    },
    { repeatX: 3, repeatY: 3, isColor: true }
  );
}

/**
 * Golden ribbed hay/straw texture for bales and stable bedding.
 */
export function getHayTexture() {
  return createCanvasTexture(
    'hay',
    128,
    (ctx, s) => {
      const rand = seededNoise(909);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 380; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const len = 8 + rand() * 14;
        ctx.strokeStyle = rand() > 0.45 ? 'rgba(180, 83, 9, 0.26)' : 'rgba(253, 224, 71, 0.4)';
        ctx.lineWidth = 1 + rand() * 1.4;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + len, y + (rand() - 0.5) * 4);
        ctx.stroke();
      }
    },
    { repeatX: 2, repeatY: 2, isColor: true }
  );
}

/**
 * Sparkling soft water ripple caustics texture for ponds, streams & ocean floor.
 */
export function getWaterTexture() {
  return createCanvasTexture(
    'water',
    128,
    (ctx, s) => {
      const rand = seededNoise(1111);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 26; i += 1) {
        const x = rand() * s;
        const y = rand() * s;
        const rx = 10 + rand() * 18;
        const ry = 5 + rand() * 9;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
        ctx.stroke();
      }
    },
    { repeatX: 2, repeatY: 2, isColor: true }
  );
}
