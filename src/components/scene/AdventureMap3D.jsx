import React, { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createBeveledShapeGeometry,
  createSculptedLathe,
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import {
  getBarkTexture,
  getFishScaleTexture,
  getShingleTexture,
  getStoneTexture,
  getWaterTexture,
  getWoodTexture,
  getWovenTexture,
} from '../../utils/proceduralTextures';
import { AcaciaTree } from './HabitatEnvironments';
import LionModel from '../animals/LionModel';
import FoxModel from '../animals/FoxModel';
import CowModel from '../animals/CowModel';
import DogModel from '../animals/DogModel';
import RabbitModel from '../animals/RabbitModel';
import BirdModel from '../animals/BirdModel';

function makeRng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generates a flat, twist-free ribbon BufferGeometry resting cleanly along a CatmullRomCurve3.
 */
function createFlatRibbonGeometry(curve, halfWidth, segments = 64, yValue = 0.03) {
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const normals = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices = [];
  const up = new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3();

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const pt = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    tangent.y = 0;
    if (tangent.lengthSq() < 1e-6) tangent.set(1, 0, 0);
    tangent.normalize();
    right.crossVectors(tangent, up).normalize();

    const base = i * 6;
    positions[base] = pt.x - right.x * halfWidth;
    positions[base + 1] = pt.y + yValue;
    positions[base + 2] = pt.z - right.z * halfWidth;
    positions[base + 3] = pt.x + right.x * halfWidth;
    positions[base + 4] = pt.y + yValue;
    positions[base + 5] = pt.z + right.z * halfWidth;

    normals[base] = 0;
    normals[base + 1] = 1;
    normals[base + 2] = 0;
    normals[base + 3] = 0;
    normals[base + 4] = 1;
    normals[base + 5] = 0;

    const uvBase = i * 4;
    uvs[uvBase] = 0;
    uvs[uvBase + 1] = t * 5;
    uvs[uvBase + 2] = 1;
    uvs[uvBase + 3] = t * 5;

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      // Upward (+Y) CCW winding: (b-a) x (c-a) = right x tangent = +up
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Shared cached geometries reused across all 6 miniature dioramas and valley props.
 */
let cachedMapGeos = null;
function getMapGeos() {
  if (cachedMapGeos) return cachedMapGeos;

  const trophyCup = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.2, 0.0],
      [0.21, 0.06],
      [0.14, 0.09],
      [0.065, 0.14],
      [0.055, 0.24],
      [0.11, 0.3],
      [0.21, 0.44],
      [0.255, 0.62],
      [0.275, 0.72],
      [0.24, 0.72],
      [0.21, 0.56],
      [0.12, 0.4],
      [0.0, 0.38],
    ],
    { radialSegments: 24, curveSamples: 22 }
  );

  const trophyHandle = createTaperedTube(
    [
      [0.19, 0.65, 0],
      [0.34, 0.63, 0],
      [0.36, 0.48, 0],
      [0.25, 0.37, 0],
      [0.16, 0.35, 0],
    ],
    { startRadius: 0.025, endRadius: 0.024, tubularSegments: 16, radialSegments: 8 }
  );

  const basketBody = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.22, 0.0],
      [0.32, 0.1],
      [0.37, 0.28],
      [0.39, 0.31],
      [0.34, 0.31],
      [0.3, 0.14],
      [0.19, 0.05],
      [0.0, 0.05],
    ],
    { radialSegments: 22, curveSamples: 16 }
  );

  const basketHandle = createTaperedTube(
    [
      [-0.35, 0.29, 0],
      [-0.28, 0.56, 0],
      [0.0, 0.64, 0],
      [0.28, 0.56, 0],
      [0.35, 0.29, 0],
    ],
    { startRadius: 0.028, endRadius: 0.028, tubularSegments: 18, radialSegments: 8 }
  );

  const apple = createSculptedLathe(
    [
      [0.0, 0.01],
      [0.068, 0.0],
      [0.102, 0.06],
      [0.104, 0.13],
      [0.064, 0.175],
      [0.0, 0.155],
    ],
    { radialSegments: 16, curveSamples: 12 }
  );

  const banana = createTaperedTube(
    [
      [-0.14, 0.04, 0],
      [-0.04, -0.05, 0.02],
      [0.09, -0.02, 0.02],
      [0.17, 0.1, 0],
    ],
    { startRadius: 0.028, endRadius: 0.032, tubularSegments: 14, radialSegments: 8 }
  );

  const fishBody = createSculptedLathe(
    [
      [0.0, -0.22],
      [0.048, -0.15],
      [0.095, -0.02],
      [0.104, 0.07],
      [0.072, 0.15],
      [0.0, 0.19],
    ],
    { radialSegments: 16, curveSamples: 14, scaleX: 0.55, scaleZ: 1 }
  );
  fishBody.rotateX(Math.PI / 2);

  const fishTail = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.11, 0.09],
      [0.05, 0],
      [0.11, -0.09],
    ],
    { depth: 0.014, bevelThickness: 0.005, bevelSize: 0.004 }
  );
  fishTail.rotateY(-Math.PI / 2);

  const starShape = createBeveledShapeGeometry(
    (() => {
      const pts = [];
      for (let i = 0; i < 10; i += 1) {
        const ang = (i / 10) * Math.PI * 2 + Math.PI / 2;
        const r = i % 2 === 0 ? 0.12 : 0.052;
        pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
      }
      return pts;
    })(),
    { depth: 0.024, bevelThickness: 0.008, bevelSize: 0.006 }
  );
  starShape.center();

  const oakTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.03, 0.36, 0.02],
      [-0.02, 0.72, -0.01],
      [0.0, 1.06, 0.0],
    ],
    { startRadius: 0.09, endRadius: 0.045, tubularSegments: 10, radialSegments: 8 }
  );

  const flowerHead = (() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 5; i += 1) {
      const a0 = (i / 5) * Math.PI * 2;
      const aMid = ((i + 0.5) / 5) * Math.PI * 2;
      const a1 = ((i + 1) / 5) * Math.PI * 2;
      if (i === 0) s.moveTo(Math.cos(a0) * 0.018, Math.sin(a0) * 0.018);
      s.quadraticCurveTo(Math.cos(aMid - 0.34) * 0.058, Math.sin(aMid - 0.34) * 0.058, Math.cos(aMid) * 0.056, Math.sin(aMid) * 0.056);
      s.quadraticCurveTo(Math.cos(aMid + 0.34) * 0.058, Math.sin(aMid + 0.34) * 0.058, Math.cos(a1) * 0.018, Math.sin(a1) * 0.018);
    }
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.003, bevelSegments: 1 });
    g.center();
    g.rotateX(-Math.PI / 2);
    return g;
  })();

  const signArrow = (() => {
    const s = new THREE.Shape();
    s.moveTo(-0.22, -0.085);
    s.lineTo(0.13, -0.085);
    s.lineTo(0.24, 0);
    s.lineTo(0.13, 0.085);
    s.lineTo(-0.22, 0.085);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
    g.center();
    return g;
  })();

  cachedMapGeos = {
    groundDisc: new THREE.CircleGeometry(30, 56),
    hill: new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mountain: new THREE.ConeGeometry(1, 1, 7),
    snowCap: new THREE.ConeGeometry(0.45, 0.36, 7),
    puff: new THREE.SphereGeometry(1, 14, 10),
    pineTier: new THREE.ConeGeometry(1, 1, 8),
    rock: new THREE.DodecahedronGeometry(0.24, 1),
    platformBase: new THREE.CylinderGeometry(1.04, 1.12, 0.24, 36),
    platformTrim: new THREE.CylinderGeometry(1.08, 1.07, 0.065, 36),
    platformTop: new THREE.CylinderGeometry(0.98, 1.0, 0.05, 36),
    glowRing: new THREE.TorusGeometry(1.13, 0.042, 10, 48),
    coin: new THREE.CylinderGeometry(0.17, 0.185, 0.045, 18),
    paver: new THREE.BoxGeometry(0.24, 0.036, 0.16),
    lanternPole: new THREE.CylinderGeometry(0.024, 0.03, 0.48, 8),
    lanternGlow: new THREE.SphereGeometry(0.066, 10, 10),
    lanternCap: new THREE.ConeGeometry(0.095, 0.075, 6),
    wing: new THREE.CircleGeometry(0.068, 10),
    grassBlade: createTeardropTuft(0.018, 0.15, 0.25),
    flowerStem: new THREE.CylinderGeometry(0.008, 0.01, 0.13, 5),
    flowerCore: new THREE.SphereGeometry(0.02, 7, 5),
    flowerHead,
    oakTrunk,
    signPost: new THREE.CylinderGeometry(0.04, 0.048, 0.68, 10),
    signArrow,
    trophyCup,
    trophyHandle,
    basketBody,
    basketHandle,
    apple,
    banana,
    fishBody,
    fishTail,
    starShape,
    lockBody: new THREE.BoxGeometry(0.22, 0.18, 0.09),
    lockShackle: new THREE.TorusGeometry(0.072, 0.024, 8, 18, Math.PI),
    bridgePlank: new THREE.BoxGeometry(0.11, 0.032, 0.56),
    bridgePost: new THREE.CylinderGeometry(0.025, 0.028, 0.24, 7),
  };
  return cachedMapGeos;
}

/* ==================== LAYOUT CONFIGS (LANDSCAPE vs PORTRAIT) ==================== */

export const MAP_LAYOUT_LANDSCAPE = {
  positions: {
    discover: [-3.35, 0.24, -2.42],
    habitats: [0.0, 0.3, -2.62],
    homes: [3.35, 0.24, -2.42],
    food: [3.35, 0.08, 2.3],
    classification: [0.0, 0.06, 2.48],
    quiz: [-3.35, 0.08, 2.3],
  },
  pathPoints: [
    [-3.35, 0.12, -2.42],
    [-1.68, 0.08, -2.92],
    [0.0, 0.14, -2.62],
    [1.68, 0.07, -2.02],
    [3.35, 0.12, -2.42],
    [4.62, 0.05, -1.48],
    [4.76, 0.05, -0.06],
    [4.38, 0.05, 1.44],
    [3.35, 0.04, 2.3],
    [1.68, 0.03, 2.86],
    [0.0, 0.03, 2.48],
    [-1.68, 0.03, 1.9],
    [-3.35, 0.04, 2.3],
  ],
  riverPoints: [
    [-0.12, 0.0, -5.8],
    [1.12, 0.0, -3.5],
    [2.05, 0.0, -0.92],
    [1.08, 0.0, 0.06],
    [2.15, 0.0, 0.56],
    [3.88, 0.0, 0.2],
    [6.2, 0.0, -0.18],
    [14.8, 0.0, -0.85],
  ],
  bridgeAt: { pos: [4.72, 0.09, -0.02], rotY: 1.54 },
  coinTs: [0.105, 0.285, 0.505, 0.735, 0.905],
  lanterns: [
    [-1.68, 0.06, -3.32],
    [5.12, 0.04, 1.05],
    [1.68, 0.04, 3.2],
  ],
  signpost: { pos: [-2.12, 0.02, 0.22], rotY: 0.26 },
  platformScale: 1.0,
};

export const MAP_LAYOUT_PORTRAIT = {
  positions: {
    discover: [-1.36, 0.22, -3.38],
    habitats: [1.36, 0.22, -3.38],
    homes: [1.36, 0.14, 0.02],
    food: [-1.36, 0.14, 0.02],
    classification: [-1.36, 0.08, 3.42],
    quiz: [1.36, 0.08, 3.42],
  },
  pathPoints: [
    [-1.36, 0.12, -3.38],
    [0.0, 0.1, -3.82],
    [1.36, 0.12, -3.38],
    [1.98, 0.07, -1.68],
    [1.36, 0.08, 0.02],
    [0.0, 0.06, 0.44],
    [-1.36, 0.08, 0.02],
    [-1.98, 0.04, 1.72],
    [-1.36, 0.04, 3.42],
    [0.0, 0.04, 3.86],
    [1.36, 0.04, 3.42],
  ],
  riverPoints: [
    [-11.5, 0.0, -2.15],
    [-4.8, 0.0, -1.96],
    [-1.6, 0.0, -1.52],
    [0.38, 0.0, -1.68],
    [1.98, 0.0, -1.64],
    [4.8, 0.0, -1.18],
    [11.5, 0.0, -0.9],
  ],
  bridgeAt: { pos: [1.96, 0.09, -1.64], rotY: 0.04 },
  coinTs: [0.1, 0.29, 0.49, 0.69, 0.89],
  lanterns: [
    [0.0, 0.05, -4.18],
    [0.0, 0.04, 0.88],
    [-2.32, 0.04, 1.72],
  ],
  signpost: { pos: [-0.04, 0.02, 2.02], rotY: 0.1 },
  platformScale: 0.74,
};

/* ==================== SIX MINIATURE 3D DIORAMAS ==================== */

function DioramaMeetAnimals() {
  const geos = getMapGeos();
  const sparkRef = useRef();
  const woodMap = getWoodTexture();

  useFrame(({ clock }) => {
    if (!sparkRef.current) return;
    const t = clock.getElapsedTime();
    sparkRef.current.rotation.y = t * 0.55;
    sparkRef.current.position.y = 0.48 + Math.sin(t * 2.1) * 0.04;
  });

  return (
    <group position={[0, 0.02, 0.04]}>
      {/* Open Storybook Cover tilted toward viewer */}
      <group position={[0, 0.22, -0.02]} rotation={[0.42, 0, 0]}>
        <mesh position={[0, -0.025, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.18, 0.05, 0.78]} />
          <meshStandardMaterial color="#5B3589" roughness={0.62} />
        </mesh>
        {/* Spine ridge */}
        <mesh position={[0, 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.78, 10]} />
          <meshStandardMaterial color="#43246A" roughness={0.65} />
        </mesh>
        {/* Left Open Cream Page */}
        <mesh position={[-0.27, 0.04, 0]} rotation={[0, 0, 0.09]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.036, 0.68]} />
          <meshStandardMaterial color="#FFFBEB" roughness={0.85} />
        </mesh>
        {/* Embossed Paw Print on Left Page */}
        <group position={[-0.26, 0.068, 0.02]} rotation={[0, 0, 0.09]} scale={0.78}>
          <mesh scale={[1.15, 0.35, 0.95]}>
            <sphereGeometry args={[0.1, 10, 8]} />
            <meshStandardMaterial color="#784212" roughness={0.7} />
          </mesh>
          {[
            [-0.12, -0.09],
            [-0.04, -0.14],
            [0.05, -0.14],
            [0.13, -0.09],
          ].map(([px, pz], i) => (
            <mesh key={i} position={[px, 0, pz]} scale={[0.9, 0.35, 0.9]}>
              <sphereGeometry args={[0.045, 8, 6]} />
              <meshStandardMaterial color="#784212" roughness={0.7} />
            </mesh>
          ))}
        </group>

        {/* Right Open Cream Page */}
        <mesh position={[0.27, 0.04, 0]} rotation={[0, 0, -0.09]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.036, 0.68]} />
          <meshStandardMaterial color="#FEF9E7" roughness={0.85} />
        </mesh>
        {/* Soft golden text strips */}
        {[-0.16, -0.06, 0.04, 0.14].map((lz, i) => (
          <mesh key={i} position={[0.26, 0.063, lz]} rotation={[0, 0, -0.09]}>
            <boxGeometry args={[0.34, 0.008, 0.026]} />
            <meshStandardMaterial color="#C8B088" roughness={0.8} />
          </mesh>
        ))}

        {/* Golden Bookmark Ribbon */}
        <mesh position={[0.0, 0.015, 0.42]} rotation={[0.45, 0, 0]}>
          <boxGeometry args={[0.075, 0.012, 0.18]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.5} />
        </mesh>
      </group>

      {/* Angled 3D Magnifying Glass hovering above right page */}
      <group position={[0.32, 0.44, 0.12]} rotation={[0.52, -0.24, -0.58]}>
        <mesh castShadow>
          <torusGeometry args={[0.21, 0.036, 12, 26]} />
          <meshStandardMaterial color="#64748B" metalness={0.58} roughness={0.28} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <circleGeometry args={[0.19, 22]} />
          <meshPhysicalMaterial
            color="#BAE6FD"
            transparent
            opacity={0.44}
            roughness={0.05}
            clearcoat={1}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Brass collar & wooden handle */}
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.032, 0.034, 0.07, 10]} />
          <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.44, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.044, 0.32, 10]} />
          <meshStandardMaterial color="#7C441E" map={woodMap} roughness={0.78} />
        </mesh>
      </group>

      {/* Floating Discovery Star */}
      <group ref={sparkRef} position={[-0.42, 0.48, -0.18]}>
        <mesh geometry={geos.starShape} scale={0.7}>
          <meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={0.65} roughness={0.3} />
        </mesh>
      </group>

      {/* Tiny friendly companion bird perched at corner */}
      <group position={[-0.56, 0.04, 0.24]} rotation={[0, 0.6, 0]} scale={0.32}>
        <BirdModel mood="idle" />
      </group>
    </group>
  );
}

function DioramaExploreHabitats() {
  const geos = getMapGeos();
  const stoneMap = getStoneTexture();
  return (
    <group>
      {/* Iconic flat-top Acacia Tree */}
      <group position={[-0.36, 0.0, -0.26]} scale={0.44}>
        <AcaciaTree position={[0, 0, 0]} />
      </group>
      {/* Small golden savanna grass tufts */}
      {[[-0.48, 0.06, 0.26], [0.46, 0.06, -0.18], [-0.14, 0.06, -0.44]].map(([gx, gy, gz], i) => (
        <mesh key={i} geometry={geos.grassBlade} position={[gx, gy, gz]} scale={[1.4, 0.85, 1.4]} rotation={[0, i * 1.1, 0]}>
          <meshStandardMaterial color="#B8A338" roughness={0.88} />
        </mesh>
      ))}
      {/* Real upgraded Lion hero */}
      <group position={[0.14, 0.01, 0.14]} rotation={[0, -0.18, 0]} scale={0.48}>
        <LionModel mood="idle" />
      </group>
      {/* Savanna boulders */}
      <mesh geometry={geos.rock} position={[0.56, 0.04, 0.2]} scale={[0.52, 0.34, 0.46]} castShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={geos.rock} position={[-0.54, 0.04, 0.32]} scale={[0.42, 0.28, 0.38]} castShadow>
        <meshStandardMaterial color="#9CA3AF" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
    </group>
  );
}

function DioramaFindHomes() {
  const geos = getMapGeos();
  const woodMap = getWoodTexture();
  const shingleMap = getShingleTexture();
  const barkMap = getBarkTexture();
  return (
    <group>
      {/* Compact oak tree framing left back */}
      <group position={[-0.46, 0.0, -0.28]} scale={0.58}>
        <mesh geometry={geos.oakTrunk} castShadow>
          <meshStandardMaterial color="#6D4123" map={barkMap} roughness={0.92} />
        </mesh>
        <mesh geometry={geos.puff} position={[0, 1.24, 0]} scale={[0.55, 0.44, 0.5]} castShadow>
          <meshStandardMaterial color="#43A047" roughness={0.86} />
        </mesh>
        <mesh geometry={geos.puff} position={[-0.32, 1.12, 0.08]} scale={[0.36, 0.32, 0.36]} castShadow>
          <meshStandardMaterial color="#2E7D32" roughness={0.86} />
        </mesh>
        <mesh geometry={geos.puff} position={[0.32, 1.16, -0.05]} scale={[0.36, 0.32, 0.35]} castShadow>
          <meshStandardMaterial color="#66BB6A" roughness={0.86} />
        </mesh>
      </group>

      {/* Cute Pitched-Roof Wooden Doghouse / Kennel */}
      <group position={[0.16, 0.0, -0.06]} rotation={[0, -0.32, 0]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 0.48, 0.52]} />
          <meshStandardMaterial color="#FFF3D6" map={woodMap} roughness={0.82} />
        </mesh>
        {/* Pitched Red Shingle Roof */}
        <mesh position={[-0.18, 0.56, 0]} rotation={[0, 0, 0.62]} castShadow>
          <boxGeometry args={[0.48, 0.065, 0.64]} />
          <meshStandardMaterial color="#DC3B2E" map={shingleMap} roughness={0.74} />
        </mesh>
        <mesh position={[0.18, 0.56, 0]} rotation={[0, 0, -0.62]} castShadow>
          <boxGeometry args={[0.48, 0.065, 0.64]} />
          <meshStandardMaterial color="#C83024" map={shingleMap} roughness={0.74} />
        </mesh>
        {/* Arched dark doorway */}
        <mesh position={[0, 0.16, 0.265]}>
          <boxGeometry args={[0.24, 0.24, 0.02]} />
          <meshStandardMaterial color="#3E2723" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.28, 0.265]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
          <meshStandardMaterial color="#3E2723" roughness={0.95} />
        </mesh>
      </group>

      {/* Mini curved picket fence rail */}
      {[-0.64, -0.46, 0.54, 0.68].map((fx, i) => (
        <mesh key={i} position={[fx, 0.14, i < 2 ? 0.36 - i * 0.12 : 0.28]} castShadow>
          <boxGeometry args={[0.065, 0.28, 0.04]} />
          <meshStandardMaterial color="#B87A3E" map={woodMap} roughness={0.86} />
        </mesh>
      ))}
      <mesh position={[-0.55, 0.18, 0.3]} rotation={[0, 0.58, 0]}>
        <boxGeometry args={[0.3, 0.04, 0.03]} />
        <meshStandardMaterial color="#A06530" roughness={0.85} />
      </mesh>

      {/* Friendly tiny Dog peeking out front */}
      <group position={[-0.18, 0.0, 0.36]} rotation={[0, 0.32, 0]} scale={0.34}>
        <DogModel mood="idle" />
      </group>
    </group>
  );
}

function DioramaFeedAnimals() {
  const geos = getMapGeos();
  const wovenMap = getWovenTexture();
  const fishMap = getFishScaleTexture();
  return (
    <group>
      {/* Woven Picnic / Orchard Harvest Basket */}
      <group position={[-0.08, 0.02, -0.02]} scale={1.12}>
        <mesh geometry={geos.basketBody} castShadow receiveShadow>
          <meshStandardMaterial color="#D8A35E" map={wovenMap} roughness={0.86} />
        </mesh>
        <mesh geometry={geos.basketHandle} castShadow>
          <meshStandardMaterial color="#B67C3E" map={wovenMap} roughness={0.86} />
        </mesh>
        {/* Rim torus */}
        <mesh position={[0, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.365, 0.034, 8, 24]} />
          <meshStandardMaterial color="#A96E32" map={wovenMap} roughness={0.84} />
        </mesh>

        {/* Apples */}
        <mesh geometry={geos.apple} position={[-0.14, 0.24, 0.06]} scale={1.08} castShadow>
          <meshStandardMaterial color="#EF4444" roughness={0.38} />
        </mesh>
        <mesh geometry={geos.apple} position={[0.04, 0.26, -0.08]} scale={0.98} castShadow>
          <meshStandardMaterial color="#F97316" roughness={0.44} />
        </mesh>
        <mesh geometry={geos.apple} position={[-0.04, 0.29, 0.14]} scale={0.92} castShadow>
          <meshStandardMaterial color="#DC2626" roughness={0.36} />
        </mesh>

        {/* Curved Bananas */}
        <mesh geometry={geos.banana} position={[0.16, 0.34, 0.02]} rotation={[0.15, 0.35, -0.52]} scale={1.15} castShadow>
          <meshStandardMaterial color="#FACC15" roughness={0.5} />
        </mesh>
        <mesh geometry={geos.banana} position={[0.12, 0.32, -0.08]} rotation={[0.25, -0.2, -0.38]} scale={1.05} castShadow>
          <meshStandardMaterial color="#FDE047" roughness={0.5} />
        </mesh>

        {/* Purple grape berry cluster */}
        {[
          [-0.2, 0.35, -0.06],
          [-0.14, 0.38, -0.1],
          [-0.24, 0.31, 0.02],
          [-0.18, 0.32, 0.02],
        ].map((gp, i) => (
          <mesh key={i} position={gp}>
            <sphereGeometry args={[0.045, 8, 6]} />
            <meshStandardMaterial color="#7E22CE" roughness={0.34} />
          </mesh>
        ))}
      </group>

      {/* Silvery Fish resting front-right for carnivore variety */}
      <group position={[0.42, 0.08, 0.34]} rotation={[0, -0.82, 0]} scale={0.78}>
        <mesh geometry={geos.fishBody} castShadow>
          <meshStandardMaterial color="#7DD3FC" map={fishMap} roughness={0.32} metalness={0.28} />
        </mesh>
        <mesh geometry={geos.fishTail} position={[0, 0, -0.2]}>
          <meshStandardMaterial color="#38BDF8" roughness={0.4} />
        </mesh>
      </group>

      {/* Cute mini Rabbit peeking happily beside basket */}
      <group position={[-0.56, 0.0, 0.28]} rotation={[0, 0.55, 0]} scale={0.34}>
        <RabbitModel mood="idle" />
      </group>
    </group>
  );
}

function DioramaWildOrDomestic() {
  const geos = getMapGeos();
  const woodMap = getWoodTexture();
  const shingleMap = getShingleTexture();
  const barkMap = getBarkTexture();
  return (
    <group>
      {/* Classic Red Farm Barn (right back = Domestic!) */}
      <group position={[0.28, 0.0, -0.22]} rotation={[0, -0.34, 0]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.64, 0.56, 0.52]} />
          <meshStandardMaterial color="#C83E2B" map={woodMap} roughness={0.82} />
        </mesh>
        {/* Pitched Roof */}
        <mesh position={[-0.19, 0.64, 0]} rotation={[0, 0, 0.58]} castShadow>
          <boxGeometry args={[0.52, 0.06, 0.62]} />
          <meshStandardMaterial color="#475569" map={shingleMap} roughness={0.78} />
        </mesh>
        <mesh position={[0.19, 0.64, 0]} rotation={[0, 0, -0.58]} castShadow>
          <boxGeometry args={[0.52, 0.06, 0.62]} />
          <meshStandardMaterial color="#334155" map={shingleMap} roughness={0.78} />
        </mesh>
        {/* Iconic White Crossed Barn Doors */}
        <mesh position={[0, 0.19, 0.265]}>
          <boxGeometry args={[0.32, 0.34, 0.025]} />
          <meshStandardMaterial color="#8A2417" roughness={0.86} />
        </mesh>
        {[0, Math.PI / 2, 0.72, -0.72].map((rz, i) => (
          <mesh key={i} position={[0, 0.19, 0.282]} rotation={[0, 0, rz]}>
            <boxGeometry args={[i < 2 ? 0.34 : 0.44, 0.036, 0.015]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.7} />
          </mesh>
        ))}
        {/* Upper loft white window */}
        <mesh position={[0, 0.44, 0.268]}>
          <boxGeometry args={[0.16, 0.14, 0.02]} />
          <meshStandardMaterial color="#FEF9C3" roughness={0.5} />
        </mesh>
      </group>

      {/* Pair of Evergreen Pines (left back = Wild!) */}
      {[
        { pos: [-0.46, 0, -0.32], sc: 0.46 },
        { pos: [-0.18, 0, -0.44], sc: 0.38 },
      ].map((pt, i) => (
        <group key={i} position={pt.pos} scale={pt.sc}>
          <mesh position={[0, 0.28, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.1, 0.56, 7]} />
            <meshStandardMaterial color="#5D371F" map={barkMap} roughness={0.94} />
          </mesh>
          <mesh geometry={geos.pineTier} position={[0, 0.65, 0]} scale={[0.56, 0.56, 0.56]} castShadow>
            <meshStandardMaterial color="#1E5B3A" roughness={0.88} flatShading />
          </mesh>
          <mesh geometry={geos.pineTier} position={[0, 1.02, 0]} scale={[0.42, 0.5, 0.42]} castShadow>
            <meshStandardMaterial color="#2E7D4A" roughness={0.88} flatShading />
          </mesh>
          <mesh geometry={geos.pineTier} position={[0, 1.34, 0]} scale={[0.28, 0.42, 0.28]} castShadow>
            <meshStandardMaterial color="#439E64" roughness={0.88} flatShading />
          </mesh>
        </group>
      ))}

      {/* Real upgraded Fox (Wild) & Cow (Domestic) */}
      <group position={[-0.36, 0.0, 0.28]} rotation={[0, 0.42, 0]} scale={0.44}>
        <FoxModel mood="idle" />
      </group>
      <group position={[0.46, 0.0, 0.34]} rotation={[0, -0.44, 0]} scale={0.3}>
        <CowModel mood="idle" />
      </group>
    </group>
  );
}

function DioramaAnimalQuiz() {
  const geos = getMapGeos();
  const confettiRef = useRef();

  useFrame(({ clock }) => {
    if (!confettiRef.current) return;
    const t = clock.getElapsedTime();
    confettiRef.current.rotation.y = t * 0.42;
    confettiRef.current.children.forEach((c, idx) => {
      c.position.y = 0.52 + (idx % 3) * 0.14 + Math.sin(t * 2.2 + idx * 1.1) * 0.06;
    });
  });

  const confettiItems = [
    [-0.48, '#F43F5E'],
    [0.48, '#38BDF8'],
    [-0.32, '#FACC15'],
    [0.36, '#A855F7'],
    [-0.54, '#4ADE80'],
    [0.54, '#FB923C'],
  ];

  return (
    <group>
      {/* Stepped Walnut Champion Base */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.14, 0.42]} />
        <meshStandardMaterial color="#78350F" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[0.42, 0.055, 0.34]} />
        <meshStandardMaterial color="#B45309" metalness={0.45} roughness={0.35} />
      </mesh>

      {/* Gleaming Golden Sculpted Trophy Cup */}
      <group position={[0, 0.18, 0]} scale={1.12}>
        <mesh geometry={geos.trophyCup} castShadow>
          <meshStandardMaterial color="#FBBF24" metalness={0.78} roughness={0.22} />
        </mesh>
        <mesh geometry={geos.trophyHandle} castShadow>
          <meshStandardMaterial color="#F59E0B" metalness={0.76} roughness={0.24} />
        </mesh>
        <mesh geometry={geos.trophyHandle} scale={[-1, 1, 1]} castShadow>
          <meshStandardMaterial color="#F59E0B" metalness={0.76} roughness={0.24} />
        </mesh>
        {/* Embossed Champion Star on Cup */}
        <mesh geometry={geos.starShape} position={[0, 0.54, 0.235]} scale={0.74}>
          <meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={0.45} metalness={0.5} roughness={0.25} />
        </mesh>
      </group>

      {/* Floating Celebration Stars & Confetti Ribbons */}
      <group ref={confettiRef}>
        {confettiItems.map(([cx, col], i) => (
          <mesh
            key={i}
            geometry={i % 2 === 0 ? geos.starShape : undefined}
            position={[Math.cos((i / 6) * Math.PI * 2) * 0.52, 0.58, Math.sin((i / 6) * Math.PI * 2) * 0.42]}
            rotation={[0.4, i * 0.9, 0.35]}
            scale={i % 2 === 0 ? 0.52 : 1}
          >
            {i % 2 !== 0 && <boxGeometry args={[0.08, 0.03, 0.015]} />}
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={0.28}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const DESTINATION_THEMES = {
  discover: { top: '#805AD5', trim: '#D6BCFA', rim: '#6B46C1', Component: DioramaMeetAnimals },
  habitats: { top: '#E8C068', trim: '#FDE68A', rim: '#B87D44', Component: DioramaExploreHabitats },
  homes: { top: '#84C466', trim: '#D9F99D', rim: '#A57242', Component: DioramaFindHomes },
  food: { top: '#F0D08A', trim: '#FEF08A', rim: '#B87D44', Component: DioramaFeedAnimals },
  classification: { top: '#78BF55', trim: '#BBF7D0', rim: '#9C6B3B', Component: DioramaWildOrDomestic },
  quiz: { top: '#FDF3D7', trim: '#FDE047', rim: '#B87D44', Component: DioramaAnimalQuiz },
};

/**
 * Raised circular wooden 3D island destination with hover glow, completion stars, and lock veil.
 */
function MapDestinationIsland({
  id,
  position,
  scale = 1,
  completed = false,
  locked = false,
  recommended = false,
  hovered = false,
  onHover,
  onSelect,
}) {
  const groupRef = useRef();
  const glowRef = useRef();
  const starsRef = useRef();
  const geos = getMapGeos();
  const woodMap = getWoodTexture();
  const cfg = DESTINATION_THEMES[id] || DESTINATION_THEMES.habitats;
  const Diorama = cfg.Component;

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      const targetY = position[1] + (hovered && !locked ? 0.14 : Math.sin(t * 1.15 + position[0]) * 0.025);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, Math.min(1, delta * 9));
      const targetSc = scale * (hovered && !locked ? 1.06 : 1.0);
      groupRef.current.scale.lerp(new THREE.Vector3(targetSc, targetSc, targetSc), Math.min(1, delta * 10));
    }
    if (glowRef.current) {
      const active = hovered || recommended || completed;
      const targetOp = hovered ? 0.92 : recommended ? 0.45 + Math.sin(t * 3.2) * 0.2 : completed ? 0.55 : 0.0;
      glowRef.current.material.opacity = THREE.MathUtils.lerp(glowRef.current.material.opacity, active ? targetOp : 0, 0.15);
    }
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.72;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!locked) {
          document.body.style.cursor = 'pointer';
          onHover(id);
        }
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (!locked) onSelect(id);
      }}
    >
      {/* Thick carved circular wooden island base */}
      <mesh geometry={geos.platformBase} position={[0, -0.02, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={cfg.rim} map={woodMap} roughness={0.82} />
      </mesh>
      <mesh geometry={geos.platformTrim} position={[0, 0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#EAB308" metalness={0.28} roughness={0.44} />
      </mesh>
      {/* Themed top diorama disc */}
      <mesh geometry={geos.platformTop} position={[0, 0.13, 0]} receiveShadow>
        <meshStandardMaterial color={cfg.top} roughness={0.88} />
      </mesh>

      {/* Subtle golden hover/recommended halo ring */}
      <mesh ref={glowRef} geometry={geos.glowRing} position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={completed ? '#FDE047' : '#FFFBEB'} transparent opacity={0} />
      </mesh>

      {/* Real Miniature 3D Diorama resting cleanly on platform surface */}
      <group position={[0, 0.155, 0]}>
        <Diorama />
      </group>

      {/* Orbiting Celebration Stars on Completed Destinations */}
      {completed && (
        <group ref={starsRef} position={[0, 0.78, 0]}>
          {[0, 1, 2].map((s) => {
            const ang = (s / 3) * Math.PI * 2;
            return (
              <mesh
                key={s}
                geometry={geos.starShape}
                position={[Math.cos(ang) * 0.92, 0.1 + (s % 2) * 0.08, Math.sin(ang) * 0.92]}
                scale={0.62}
              >
                <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.6} roughness={0.25} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Friendly translucent veil + padlock when locked */}
      {locked && (
        <group position={[0, 0.56, 0]}>
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[1.0, 1.0, 0.95, 24]} />
            <meshStandardMaterial color="#334155" transparent opacity={0.34} roughness={0.9} />
          </mesh>
          <mesh geometry={geos.lockBody} position={[0, 0.04, 0.25]}>
            <meshStandardMaterial color="#F59E0B" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh geometry={geos.lockShackle} position={[0, 0.14, 0.25]}>
            <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.25} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/* ==================== VALLEY ENVIRONMENT HELPERS ==================== */

function MapCloud({ position, scale = 1, speed = 0.1 }) {
  const ref = useRef();
  const baseX = position[0];
  const geos = getMapGeos();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = baseX + Math.sin(clock.getElapsedTime() * speed + position[1]) * 0.45;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      {[
        [[0, 0.06, 0], [0.95, 0.62, 0.6]],
        [[-0.68, -0.05, 0.05], [0.65, 0.46, 0.48]],
        [[0.7, -0.04, 0.04], [0.68, 0.48, 0.5]],
        [[0.12, 0.28, -0.04], [0.54, 0.44, 0.44]],
      ].map(([p, s], i) => (
        <mesh key={i} geometry={geos.puff} position={p} scale={s}>
          <meshStandardMaterial color="#FFFFFF" emissive="#EBF6FF" emissiveIntensity={0.44} roughness={1} fog={false} />
        </mesh>
      ))}
    </group>
  );
}

function MapOakTree({ position, scale = 1 }) {
  const swayRef = useRef();
  const geos = getMapGeos();
  const barkMap = getBarkTexture();
  useFrame(({ clock }) => {
    if (!swayRef.current) return;
    swayRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.9 + position[0]) * 0.018;
  });
  return (
    <group position={position} scale={scale} ref={swayRef}>
      <mesh geometry={geos.oakTrunk} castShadow receiveShadow>
        <meshStandardMaterial color="#6D4123" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.puff} position={[0, 1.24, 0]} scale={[0.56, 0.42, 0.5]} castShadow>
        <meshStandardMaterial color="#469F43" roughness={0.86} />
      </mesh>
      <mesh geometry={geos.puff} position={[-0.36, 1.1, 0.08]} scale={[0.38, 0.3, 0.36]} castShadow>
        <meshStandardMaterial color="#2E7D32" roughness={0.86} />
      </mesh>
      <mesh geometry={geos.puff} position={[0.38, 1.12, -0.04]} scale={[0.4, 0.32, 0.36]} castShadow>
        <meshStandardMaterial color="#58B14A" roughness={0.86} />
      </mesh>
      <mesh geometry={geos.puff} position={[0.02, 1.46, 0.02]} scale={[0.36, 0.28, 0.34]} castShadow>
        <meshStandardMaterial color="#79C24B" roughness={0.86} />
      </mesh>
    </group>
  );
}

function MapPineTree({ position, scale = 1 }) {
  const geos = getMapGeos();
  const barkMap = getBarkTexture();
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.095, 0.6, 8]} />
        <meshStandardMaterial color="#5D371F" map={barkMap} roughness={0.94} />
      </mesh>
      {[
        [0.58, 0.54, '#246842'],
        [0.92, 0.44, '#328252'],
        [1.24, 0.34, '#449E62'],
        [1.52, 0.22, '#5DB874'],
      ].map(([y, s, c], i) => (
        <mesh key={i} geometry={geos.pineTier} position={[0, y, 0]} scale={[s, s * 1.15, s]} rotation={[0, i * 0.6, 0]} castShadow>
          <meshStandardMaterial color={c} roughness={0.88} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function MapLantern({ position }) {
  const geos = getMapGeos();
  return (
    <group position={position}>
      <mesh geometry={geos.lanternPole} position={[0, 0.24, 0]} castShadow>
        <meshStandardMaterial color="#6D3C1E" roughness={0.88} />
      </mesh>
      <mesh geometry={geos.lanternGlow} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={1.25} roughness={0.3} />
      </mesh>
      <mesh geometry={geos.lanternCap} position={[0, 0.59, 0]} castShadow>
        <meshStandardMaterial color="#5B341D" roughness={0.82} />
      </mesh>
    </group>
  );
}

function WoodenBridge({ position, rotY = 0 }) {
  const geos = getMapGeos();
  const woodMap = getWoodTexture();
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {[-0.36, -0.22, -0.08, 0.08, 0.22, 0.36].map((px, i) => {
        const arch = Math.cos((px / 0.44) * Math.PI * 0.48) * 0.065;
        return (
          <mesh key={i} geometry={geos.bridgePlank} position={[px, arch, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={i % 2 === 0 ? '#B87C44' : '#A66C38'} map={woodMap} roughness={0.84} />
          </mesh>
        );
      })}
      {/* Cute side railing posts & top rails */}
      {[-0.25, 0.25].map((rz, ri) => (
        <group key={ri}>
          <mesh geometry={geos.bridgePost} position={[-0.32, 0.14, rz]} castShadow>
            <meshStandardMaterial color="#7C4520" roughness={0.88} />
          </mesh>
          <mesh geometry={geos.bridgePost} position={[0.32, 0.14, rz]} castShadow>
            <meshStandardMaterial color="#7C4520" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.24, rz]} castShadow>
            <boxGeometry args={[0.74, 0.036, 0.036]} />
            <meshStandardMaterial color="#92542A" map={woodMap} roughness={0.84} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MapInstancedFoliage({ isPortrait }) {
  const grassRef = useRef();
  const stemRef = useRef();
  const headRef = useRef();
  const coreRef = useRef();
  const geos = getMapGeos();

  const data = useMemo(() => {
    const rand = makeRng(isPortrait ? 902 : 704);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const gMats = [];
    const gCols = [];
    const sMats = [];
    const fMats = [];
    const fCols = [];
    const cMats = [];

    const greens = ['#59AD42', '#68B94A', '#75C251', '#4E9F3A'];
    const petals = ['#FFFFFF', '#FDE047', '#FB7185', '#C084FC', '#F472B6'];
    const layout = isPortrait ? MAP_LAYOUT_PORTRAIT : MAP_LAYOUT_LANDSCAPE;
    const avoidCenters = Object.values(layout.positions);

    const tooClose = (x, z, minR) =>
      avoidCenters.some(([cx, , cz]) => (x - cx) ** 2 + (z - cz) ** 2 < minR * minR);

    for (let i = 0; i < 65; i += 1) {
      const x = (rand() - 0.5) * (isPortrait ? 5.6 : 11.2);
      const z = (rand() - 0.5) * (isPortrait ? 8.2 : 6.0);
      if (tooClose(x, z, 1.28)) continue;
      const sc = 0.65 + rand() * 0.55;
      const col = greens[Math.floor(rand() * greens.length)];
      for (let b = 0; b < 3; b += 1) {
        dummy.position.set(x + (b - 1) * 0.028, 0, z + (rand() - 0.5) * 0.04);
        dummy.rotation.set(0, rand() * Math.PI * 2, (b - 1) * 0.25);
        dummy.scale.set(sc, sc * (0.75 + rand() * 0.4), sc);
        dummy.updateMatrix();
        gMats.push(dummy.matrix.clone());
        gCols.push(color.set(col).clone());
      }
    }

    for (let i = 0; i < 42; i += 1) {
      const x = (rand() - 0.5) * (isPortrait ? 5.4 : 11.6);
      const z = (rand() - 0.5) * (isPortrait ? 8.4 : 6.2);
      if (tooClose(x, z, 1.22)) continue;
      const sc = 0.8 + rand() * 0.55;
      const h = 0.12 * sc;
      dummy.position.set(x, h * 0.5, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      sMats.push(dummy.matrix.clone());

      dummy.position.set(x, h + 0.015, z);
      dummy.rotation.set(0.32, rand() * Math.PI * 2, 0);
      dummy.scale.set(sc * 1.1, sc, sc * 1.1);
      dummy.updateMatrix();
      fMats.push(dummy.matrix.clone());
      fCols.push(color.set(petals[Math.floor(rand() * petals.length)]).clone());

      dummy.position.set(x, h + 0.028, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(sc, sc * 0.7, sc);
      dummy.updateMatrix();
      cMats.push(dummy.matrix.clone());
    }

    return { gMats, gCols, sMats, fMats, fCols, cMats };
  }, [isPortrait]);

  useEffect(() => {
    if (grassRef.current) {
      data.gMats.forEach((m, i) => {
        grassRef.current.setMatrixAt(i, m);
        grassRef.current.setColorAt(i, data.gCols[i]);
      });
      grassRef.current.instanceMatrix.needsUpdate = true;
      if (grassRef.current.instanceColor) grassRef.current.instanceColor.needsUpdate = true;
    }
    if (headRef.current) {
      data.fMats.forEach((m, i) => {
        headRef.current.setMatrixAt(i, m);
        headRef.current.setColorAt(i, data.fCols[i]);
      });
      headRef.current.instanceMatrix.needsUpdate = true;
      if (headRef.current.instanceColor) headRef.current.instanceColor.needsUpdate = true;
    }
    if (stemRef.current) {
      data.sMats.forEach((m, i) => stemRef.current.setMatrixAt(i, m));
      stemRef.current.instanceMatrix.needsUpdate = true;
    }
    if (coreRef.current) {
      data.cMats.forEach((m, i) => coreRef.current.setMatrixAt(i, m));
      coreRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [data]);

  return (
    <group>
      <instancedMesh ref={grassRef} args={[geos.grassBlade, undefined, data.gMats.length]}>
        <meshStandardMaterial roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={stemRef} args={[geos.flowerStem, undefined, data.sMats.length]}>
        <meshStandardMaterial color="#388E3C" roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={headRef} args={[geos.flowerHead, undefined, data.fMats.length]}>
        <meshStandardMaterial roughness={0.62} />
      </instancedMesh>
      <instancedMesh ref={coreRef} args={[geos.flowerCore, undefined, data.cMats.length]}>
        <meshStandardMaterial color="#FACC15" roughness={0.55} />
      </instancedMesh>
    </group>
  );
}

function MapButterflies() {
  const ref = useRef();
  const geos = getMapGeos();
  const paths = [
    { c: [-4.2, 0.72, 2.25], rx: 0.45, rz: 0.35, sp: 0.9, ph: 0.4, col: '#A855F7' },
    { c: [4.25, 0.68, 2.1], rx: 0.48, rz: 0.38, sp: 0.85, ph: 2.2, col: '#FB923C' },
    { c: [-0.8, 1.05, 0.25], rx: 0.55, rz: 0.3, sp: 0.78, ph: 4.1, col: '#FDE047' },
  ];
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.children.forEach((bf, i) => {
      const p = paths[i];
      const ang = t * p.sp + p.ph;
      bf.position.set(p.c[0] + Math.cos(ang) * p.rx, p.c[1] + Math.sin(ang * 2.2) * 0.14, p.c[2] + Math.sin(ang) * p.rz);
      bf.rotation.y = -ang + Math.PI * 0.5;
      const flap = Math.sin(t * 15 + p.ph) * 0.88;
      if (bf.children[0]) bf.children[0].rotation.y = flap;
      if (bf.children[1]) bf.children[1].rotation.y = -flap;
    });
  });
  return (
    <group ref={ref}>
      {paths.map((p, i) => (
        <group key={i} position={p.c}>
          <mesh geometry={geos.wing} position={[-0.045, 0, 0]}>
            <meshBasicMaterial color={p.col} side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={geos.wing} position={[0.045, 0, 0]}>
            <meshBasicMaterial color={p.col} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ==================== MAIN 3D ADVENTURE MAP SCENE ==================== */

function AdventureMap3D({
  stats,
  hoveredId = null,
  onHoverId = () => {},
  onSelectId = () => {},
  anchorsRef = null,
}) {
  const { camera, size } = useThree();
  const isPortrait = size.width / Math.max(1, size.height) < 0.85;
  const layout = isPortrait ? MAP_LAYOUT_PORTRAIT : MAP_LAYOUT_LANDSCAPE;
  const geos = getMapGeos();
  const stoneMap = getStoneTexture();
  const barkMap = getBarkTexture();
  const woodMap = getWoodTexture();

  // Seamless painterly sunlit valley terrain map (zero tiling seams!)
  const valleyMap = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const sz = 512;
    const canvas = document.createElement('canvas');
    canvas.width = sz;
    canvas.height = sz;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(sz * 0.5, sz * 0.45, sz * 0.05, sz * 0.5, sz * 0.5, sz * 0.5);
    grad.addColorStop(0.0, '#9AD86A');
    grad.addColorStop(0.32, '#82C859');
    grad.addColorStop(0.68, '#6DB74E');
    grad.addColorStop(1.0, '#5FA845');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, sz, sz);
    const rand = makeRng(31415);
    for (let i = 0; i < 80; i += 1) {
      const cx = rand() * sz;
      const cy = rand() * sz;
      const r = 16 + rand() * 38;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, i % 2 === 0 ? 'rgba(205, 240, 125, 0.14)' : 'rgba(55, 118, 48, 0.08)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Cloned scrolling water map (disposed cleanly on unmount!)
  const riverWaterMap = useMemo(() => {
    const base = getWaterTexture();
    if (!base) return null;
    const c = base.clone();
    c.wrapS = THREE.RepeatWrapping;
    c.wrapT = THREE.RepeatWrapping;
    c.repeat.set(1.8, 3.8);
    c.needsUpdate = true;
    return c;
  }, []);

  // Build winding 3D path & river geometries cleanly for current layout
  const { pathBorderGeo, pathSurfaceGeo, pavers, coins, riverBankGeo, riverWaterGeo } = useMemo(() => {
    const pCurve = new THREE.CatmullRomCurve3(layout.pathPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    const rCurve = new THREE.CatmullRomCurve3(layout.riverPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z)));

    const borderGeo = createFlatRibbonGeometry(pCurve, 0.38, 92, 0.025);
    const surfGeo = createFlatRibbonGeometry(pCurve, 0.3, 92, 0.042);

    const paverList = [];
    for (let i = 1; i <= 28; i += 1) {
      const t = i / 29;
      const pt = pCurve.getPointAt(t);
      const tan = pCurve.getTangentAt(t);
      // Leave clean space around gold coins
      if (layout.coinTs.some((ct) => Math.abs(ct - t) < 0.036)) continue;
      paverList.push({
        pos: [pt.x, pt.y + 0.052, pt.z],
        rotY: Math.atan2(tan.x, tan.z),
      });
    }

    const coinList = layout.coinTs.map((ct) => {
      const pt = pCurve.getPointAt(ct);
      return [pt.x, pt.y + 0.068, pt.z];
    });

    const bankGeo = createFlatRibbonGeometry(rCurve, 0.54, 68, 0.012);
    const waterGeo = createFlatRibbonGeometry(rCurve, 0.4, 68, 0.024);

    return {
      pathBorderGeo: borderGeo,
      pathSurfaceGeo: surfGeo,
      pavers: paverList,
      coins: coinList,
      riverBankGeo: bankGeo,
      riverWaterGeo: waterGeo,
    };
  }, [layout]);

  useEffect(() => {
    return () => {
      pathBorderGeo.dispose();
      pathSurfaceGeo.dispose();
      riverBankGeo.dispose();
      riverWaterGeo.dispose();
    };
  }, [pathBorderGeo, pathSurfaceGeo, riverBankGeo, riverWaterGeo]);

  useEffect(() => {
    return () => {
      if (valleyMap) valleyMap.dispose();
      if (riverWaterMap) riverWaterMap.dispose();
      document.body.style.cursor = '';
    };
  }, [valleyMap, riverWaterMap]);

  // Project each 3D platform's exact center & bottom anchors onto screen DOM refs with zero React re-renders!
  const projVec = useMemo(() => new THREE.Vector3(), []);
  const lastCoords = useRef({});
  const ids = useMemo(() => ['discover', 'habitats', 'homes', 'food', 'classification', 'quiz'], []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (riverWaterMap) {
      riverWaterMap.offset.y = -(t * 0.12) % 1;
      riverWaterMap.offset.x = Math.sin(t * 0.25) * 0.04;
    }

    if (!anchorsRef?.current) return;
    const w = size.width;
    const h = size.height;

    ids.forEach((id) => {
      const slotRefs = anchorsRef.current[id];
      if (!slotRefs) return;
      const [px, py, pz] = layout.positions[id];
      const sc = layout.platformScale;

      // Project center of island disc (for accessible transparent click/preview overlay)
      projVec.set(px, py + 0.38 * sc, pz).project(camera);
      const cx = (projVec.x * 0.5 + 0.5) * w;
      const cy = (-projVec.y * 0.5 + 0.5) * h;

      // Project front-edge radius to measure exact screen diameter of the 3D platform
      projVec.set(px + 1.06 * sc, py + 0.16 * sc, pz).project(camera);
      const edgeX = (projVec.x * 0.5 + 0.5) * w;
      const diam = Math.max(76, Math.round(Math.abs(edgeX - cx) * 2.02));

      // Project top anchor cleanly above each 3D diorama so Title + Button sit ON TOP of the level!
      projVec.set(px, py + (isPortrait ? 0.88 : 0.96) * sc, pz - (isPortrait ? 0.42 : 0.56) * sc).project(camera);
      const bx = (projVec.x * 0.5 + 0.5) * w;
      const by = (-projVec.y * 0.5 + 0.5) * h;

      const prev = lastCoords.current[id];
      if (!prev || Math.abs(prev.cx - cx) > 0.35 || Math.abs(prev.cy - cy) > 0.35 || Math.abs(prev.diam - diam) > 1) {
        lastCoords.current[id] = { cx, cy, bx, by, diam };
        if (slotRefs.node) {
          slotRefs.node.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
          slotRefs.node.style.setProperty('--map-disc-size', `${diam}px`);
        }
        if (slotRefs.footer) {
          const dy = Math.round(by - cy - (isPortrait ? 4 : 6));
          slotRefs.footer.style.transform = `translate3d(calc(${Math.round(bx - cx)}px - 50%), calc(${dy}px - 100%), 0)`;
        }
      }
    });
  });

  const peaks = [
    { p: [-10.5, -0.3, -14.8], sx: 4.5, sy: 4.2, c: '#94B2B8' },
    { p: [-6.4, -0.3, -15.6], sx: 5.0, sy: 5.0, c: '#86A8B2' },
    { p: [-1.4, -0.3, -16.8], sx: 4.8, sy: 3.8, c: '#A3C0C8' },
    { p: [3.6, -0.3, -16.2], sx: 5.2, sy: 4.4, c: '#93B2BC' },
    { p: [8.8, -0.3, -15.0], sx: 4.8, sy: 5.2, c: '#82A6B2' },
  ];

  return (
    <group>
      {/* Continuous Seamless Sunlit Valley Terrain */}
      <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <meshStandardMaterial color="#FFFFFF" map={valleyMap} roughness={0.96} />
      </mesh>

      {/* Rolling 3D Distant & Flanking Green Hills */}
      <mesh geometry={geos.hill} position={[-6.8, -0.88, -6.2]} scale={[6.8, 2.25, 3.5]}>
        <meshStandardMaterial color="#7BC55E" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.hill} position={[6.9, -0.88, -6.4]} scale={[7.0, 2.4, 3.5]}>
        <meshStandardMaterial color="#6FBA55" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.hill} position={[0.0, -0.95, -9.2]} scale={[10.5, 2.2, 3.8]}>
        <meshStandardMaterial color="#87CC6A" roughness={0.95} />
      </mesh>

      {/* Soft Distant Mountain Silhouette Range */}
      {peaks.map((m, i) => (
        <mesh key={i} geometry={geos.mountain} position={[m.p[0], m.sy * 0.42, m.p[2]]} scale={[m.sx, m.sy, m.sx * 0.7]} rotation={[0, i * 0.5, 0]}>
          <meshStandardMaterial color={m.c} roughness={0.98} flatShading />
        </mesh>
      ))}

      {/* Soft Drifting Marshmallow 3D Clouds */}
      <MapCloud position={[-5.4, 4.4, -12.6]} scale={1.15} speed={0.1} />
      <MapCloud position={[5.6, 4.6, -13.0]} scale={1.1} speed={0.09} />
      <MapCloud position={[-1.4, 5.4, -13.8]} scale={0.78} speed={0.12} />
      <MapCloud position={[8.6, 3.8, -12.2]} scale={0.95} speed={0.11} />

      {/* Winding 3D Cerulean River with Sandy Banks & Animated Caustics */}
      <mesh geometry={riverBankGeo} receiveShadow>
        <meshStandardMaterial color="#EBD69E" roughness={0.94} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={riverWaterGeo} receiveShadow>
        <meshPhysicalMaterial
          color="#38BDF8"
          map={riverWaterMap}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0.94}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Winding 3D Cobblestone Adventure Path Connecting All 6 Destinations */}
      <mesh geometry={pathBorderGeo} receiveShadow>
        <meshStandardMaterial color="#B98750" roughness={0.94} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={pathSurfaceGeo} receiveShadow>
        <meshStandardMaterial color="#F7E8C6" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* Stone Stepping Pavers along the route */}
      {pavers.map((pv, i) => (
        <mesh key={i} geometry={geos.paver} position={pv.pos} rotation={[0, pv.rotY, 0]} receiveShadow>
          <meshStandardMaterial color={i % 2 === 0 ? '#D4B082' : '#CFA876'} roughness={0.86} />
        </mesh>
      ))}

      {/* Glowing Gold Stepping Medallions between consecutive levels */}
      {coins.map((cp, i) => (
        <mesh key={i} geometry={geos.coin} position={cp} castShadow receiveShadow>
          <meshStandardMaterial color="#FBBF24" emissive="#D97706" emissiveIntensity={0.22} metalness={0.45} roughness={0.32} />
        </mesh>
      ))}

      {/* Cute Curved Wooden Footbridge over the river */}
      <WoodenBridge position={layout.bridgeAt.pos} rotY={layout.bridgeAt.rotY} />

      {/* Storybook Path Lanterns */}
      {layout.lanterns.map((lp, i) => (
        <MapLantern key={i} position={lp} />
      ))}

      {/* Right-Pointing Wooden Arrow Signpost */}
      <group position={layout.signpost.pos} rotation={[0, layout.signpost.rotY, 0]}>
        <mesh geometry={geos.signPost} position={[0, 0.34, 0]} castShadow>
          <meshStandardMaterial color="#6D3C1E" map={barkMap} roughness={0.9} />
        </mesh>
        <mesh geometry={geos.signArrow} position={[0.04, 0.56, 0.036]} castShadow>
          <meshStandardMaterial color="#D98A36" map={woodMap} roughness={0.78} />
        </mesh>
      </group>

      {/* Framing Oak & Pine Trees around Valley Edges */}
      {(isPortrait
        ? [
            [-2.85, 0, -4.6, 0.85, 'oak'],
            [2.9, 0, -4.5, 0.82, 'pine'],
            [-2.95, 0, -1.5, 0.72, 'pine'],
            [2.95, 0, 1.55, 0.76, 'oak'],
          ]
        : [
            [-6.1, 0, -2.8, 1.22, 'oak'],
            [-5.2, 0, -4.2, 1.0, 'pine'],
            [-1.75, 0, -4.6, 0.88, 'oak'],
            [1.75, 0, -4.7, 0.82, 'pine'],
            [5.5, 0, -3.7, 1.04, 'pine'],
            [6.2, 0, -2.2, 1.18, 'oak'],
            [-5.9, 0, 0.85, 1.0, 'oak'],
            [6.0, 0, 1.45, 0.98, 'oak'],
          ]
      ).map(([tx, ty, tz, tsc, kind], i) =>
        kind === 'pine' ? (
          <MapPineTree key={i} position={[tx, ty, tz]} scale={tsc} />
        ) : (
          <MapOakTree key={i} position={[tx, ty, tz]} scale={tsc} />
        )
      )}

      {/* Lush Foreground 3D Bushes & Corner Wildflowers */}
      {(isPortrait
        ? [
            [-2.74, 0, 4.02, 0.96],
            [2.74, 0, 4.05, 0.94],
          ]
        : [
            [-5.25, 0, 2.55, 1.38],
            [5.25, 0, 2.58, 1.35],
            [-4.85, 0, -0.5, 0.96],
            [5.1, 0, -0.35, 0.92],
          ]
      ).map(([bx, by, bz, bs], i) => (
        <group key={i} position={[bx, by, bz]} scale={bs}>
          <mesh geometry={geos.puff} position={[0, 0.18, 0]} scale={[0.45, 0.28, 0.36]} castShadow>
            <meshStandardMaterial color="#348436" roughness={0.88} />
          </mesh>
          <mesh geometry={geos.puff} position={[-0.28, 0.14, 0.08]} scale={[0.3, 0.22, 0.26]}>
            <meshStandardMaterial color="#3E9240" roughness={0.88} />
          </mesh>
          <mesh geometry={geos.puff} position={[0.28, 0.15, 0.05]} scale={[0.32, 0.22, 0.26]}>
            <meshStandardMaterial color="#4CA34B" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Boulders */}
      <mesh geometry={geos.rock} position={[isPortrait ? -1.9 : -4.4, 0.05, isPortrait ? 0.9 : -0.6]} scale={[0.7, 0.4, 0.56]} castShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={geos.rock} position={[isPortrait ? 2.1 : 4.6, 0.05, isPortrait ? -0.3 : 1.7]} scale={[0.62, 0.34, 0.5]} castShadow>
        <meshStandardMaterial color="#9CA3AF" map={stoneMap} roughness={0.88} flatShading />
      </mesh>

      {/* Instanced Delicate Meadow Grass & 5-Petal Wildflowers (4 Draw Calls!) */}
      <MapInstancedFoliage isPortrait={isPortrait} />

      {/* Gently Flapping Butterflies */}
      <MapButterflies />

      {/* All Six Interactive Miniature 3D Activity Destinations */}
      {ids.map((id) => {
        const entry = stats?.perActivity?.[id];
        return (
          <MapDestinationIsland
            key={id}
            id={id}
            position={layout.positions[id]}
            scale={layout.platformScale}
            completed={Boolean(entry?.completed)}
            locked={Boolean(entry?.locked)}
            recommended={stats?.recommendedActivityId === id}
            hovered={hoveredId === id}
            onHover={onHoverId}
            onSelect={onSelectId}
          />
        );
      })}
    </group>
  );
}

export default memo(AdventureMap3D);
