import React, { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import {
  getBarkTexture,
  getGroundTexture,
  getStoneTexture,
  getWaterTexture,
  getWoodTexture,
} from '../../utils/proceduralTextures';
import {
  BushCluster,
  FlowerBlossom,
  WoodlandTree,
} from './HabitatEnvironments';
import LionModel from '../animals/LionModel';
import ElephantModel from '../animals/ElephantModel';
import FoxModel from '../animals/FoxModel';
import HorseModel from '../animals/HorseModel';
import DolphinModel from '../animals/DolphinModel';
import MonkeyModel from '../animals/MonkeyModel';
import RabbitModel from '../animals/RabbitModel';
import BirdModel from '../animals/BirdModel';
import BeeModel from '../animals/BeeModel';
import DogModel from '../animals/DogModel';

let cachedSanctuaryGeos = null;
function getSanctuaryGeos() {
  if (cachedSanctuaryGeos) return cachedSanctuaryGeos;

  const palmTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.08, 0.44, 0.03],
      [0.18, 0.92, -0.02],
      [0.14, 1.46, -0.04],
    ],
    { startRadius: 0.092, endRadius: 0.048, tubularSegments: 16, radialSegments: 10 }
  );

  const palmFrond = createTaperedTube(
    [
      [0, 0, 0],
      [0.24, 0.24, 0],
      [0.54, 0.16, 0],
      [0.86, -0.18, 0],
    ],
    { startRadius: 0.082, endRadius: 0.014, tubularSegments: 14, radialSegments: 7 }
  );
  palmFrond.scale(1, 0.52, 2.5);

  const oakTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.03, 0.4, 0.02],
      [-0.02, 0.85, -0.01],
      [0.0, 1.28, 0.0],
    ],
    { startRadius: 0.11, endRadius: 0.056, tubularSegments: 12, radialSegments: 9 }
  );

  const branchArm = createTaperedTube(
    [
      [0, 0, 0],
      [0.16, 0.16, 0.04],
      [0.36, 0.28, 0.06],
    ],
    { startRadius: 0.044, endRadius: 0.02, tubularSegments: 8, radialSegments: 7 }
  );

  const grassBlade = createTeardropTuft(0.016, 0.16, 0.24);

  // Sculpted 5-petal storybook daisy blossom (single geometry for 1 InstancedMesh draw call!)
  const flowerHead = (() => {
    const s = new THREE.Shape();
    const petals = 5;
    for (let i = 0; i < petals; i += 1) {
      const a0 = (i / petals) * Math.PI * 2;
      const aMid = ((i + 0.5) / petals) * Math.PI * 2;
      const a1 = ((i + 1) / petals) * Math.PI * 2;
      const innerR = 0.02;
      const tipR = 0.062;
      const x0 = Math.cos(a0) * innerR;
      const y0 = Math.sin(a0) * innerR;
      if (i === 0) s.moveTo(x0, y0);
      s.quadraticCurveTo(
        Math.cos(aMid - 0.34) * tipR * 1.05,
        Math.sin(aMid - 0.34) * tipR * 1.05,
        Math.cos(aMid) * tipR,
        Math.sin(aMid) * tipR
      );
      s.quadraticCurveTo(
        Math.cos(aMid + 0.34) * tipR * 1.05,
        Math.sin(aMid + 0.34) * tipR * 1.05,
        Math.cos(a1) * innerR,
        Math.sin(a1) * innerR
      );
    }
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
    g.center();
    g.rotateX(-Math.PI / 2);
    return g;
  })();

  cachedSanctuaryGeos = {
    groundDisc: new THREE.CircleGeometry(28, 56),
    hill: new THREE.SphereGeometry(1, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mountain: new THREE.ConeGeometry(1, 1, 7),
    snowCap: new THREE.ConeGeometry(0.45, 0.38, 7),
    rock: new THREE.DodecahedronGeometry(0.28, 1),
    ledge: new THREE.CylinderGeometry(0.95, 1.15, 0.05, 28),
    pond: new THREE.CircleGeometry(1, 40),
    ripple: new THREE.RingGeometry(0.81, 0.848, 36),
    lilyPad: new THREE.CircleGeometry(0.132, 18, 0.35, Math.PI * 1.8),
    lotusPetal: new THREE.SphereGeometry(0.03, 8, 6),
    fencePost: new THREE.CylinderGeometry(0.038, 0.044, 0.44, 10),
    fenceRail: new THREE.BoxGeometry(0.78, 0.048, 0.036),
    signPost: new THREE.CylinderGeometry(0.042, 0.05, 0.72, 10),
    signArrowShape: (() => {
      const s = new THREE.Shape();
      s.moveTo(-0.24, -0.09);
      s.lineTo(0.14, -0.09);
      s.lineTo(0.26, 0);
      s.lineTo(0.14, 0.09);
      s.lineTo(-0.24, 0.09);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {
        depth: 0.045,
        bevelEnabled: true,
        bevelThickness: 0.012,
        bevelSize: 0.01,
        bevelSegments: 2,
      });
      g.center();
      return g;
    })(),
    pollen: new THREE.SphereGeometry(0.022, 8, 8),
    reed: new THREE.CylinderGeometry(0.008, 0.013, 0.34, 6),
    cattail: new THREE.CapsuleGeometry(0.022, 0.08, 4, 8),
    stepStone: new THREE.CylinderGeometry(0.2, 0.23, 0.028, 12),
    wing: new THREE.CircleGeometry(0.058, 10),
    droplet: new THREE.SphereGeometry(0.025, 8, 8),
    shroomStem: new THREE.CylinderGeometry(0.022, 0.032, 0.1, 10),
    shroomCap: new THREE.SphereGeometry(0.072, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    shroomSpot: new THREE.SphereGeometry(0.012, 8, 6),
    lanternPole: new THREE.CylinderGeometry(0.022, 0.028, 0.42, 8),
    lanternGlow: new THREE.SphereGeometry(0.056, 10, 10),
    lanternCap: new THREE.ConeGeometry(0.08, 0.06, 6),
    puff: new THREE.SphereGeometry(1, 16, 12),
    pineTier: new THREE.ConeGeometry(1, 1, 9),
    coconut: new THREE.SphereGeometry(0.056, 10, 8),
    flowerHead,
    flowerCore: new THREE.SphereGeometry(0.022, 8, 6),
    flowerStem: new THREE.CylinderGeometry(0.007, 0.009, 0.16, 5),
    oakTrunk,
    branchArm,
    palmTrunk,
    palmFrond,
    grassBlade,
  };
  return cachedSanctuaryGeos;
}

const POLLEN_POINTS = [
  [-2.5, 0.72, 0.6, 0.4],
  [-1.1, 1.18, -0.3, 1.5],
  [0.45, 0.98, 0.2, 2.3],
  [1.85, 0.92, 0.3, 3.4],
  [2.7, 1.32, -0.5, 4.1],
  [-1.9, 1.48, -0.9, 5.2],
  [0.9, 1.62, -1.2, 0.9],
  [0.0, 0.62, 1.35, 2.8],
];

const BUTTERFLY_PATHS = [
  { center: [-1.7, 1.48, -0.55], rx: 0.62, ry: 0.24, rz: 0.34, speed: 0.85, phase: 0.4, color: '#F472B6' },
  { center: [0.42, 1.62, -0.78], rx: 0.52, ry: 0.22, rz: 0.28, speed: 1.0, phase: 2.1, color: '#FDE047' },
  { center: [2.25, 1.08, 0.22], rx: 0.45, ry: 0.2, rz: 0.32, speed: 0.78, phase: 4.0, color: '#C084FC' },
];

// Deterministic PRNG for zero-flicker instanced meadow layout
function makeRng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Soft volumetric-looking sunlit 3D cloud clusters (warm cream top + soft sky-tinted bottom).
 */
function VolumetricCloud({ position, scale = 1, speed = 0.14 }) {
  const ref = useRef();
  const baseX = position[0];
  const geos = getSanctuaryGeos();

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.x = baseX + Math.sin(clock.getElapsedTime() * speed + position[1]) * 0.48;
  });

  const puffs = [
    { p: [0, 0.06, 0], s: [0.96, 0.64, 0.62], c: '#FFFFFF' },
    { p: [-0.72, -0.06, 0.05], s: [0.68, 0.48, 0.5], c: '#F9FCFF' },
    { p: [0.74, -0.05, 0.04], s: [0.72, 0.5, 0.52], c: '#F9FCFF' },
    { p: [-0.34, 0.34, -0.04], s: [0.58, 0.48, 0.48], c: '#FFFFFF' },
    { p: [0.3, 0.28, -0.02], s: [0.54, 0.44, 0.46], c: '#FFFFFF' },
  ];

  return (
    <group ref={ref} position={position} scale={scale}>
      {puffs.map((pf, i) => (
        <mesh key={i} geometry={geos.puff} position={pf.p} scale={pf.s}>
          <meshStandardMaterial
            color={pf.c}
            emissive="#E8F4FF"
            emissiveIntensity={0.44}
            roughness={1}
            fog={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Rich multi-branched storybook oak tree with layered sunlit foliage puffs.
 */
function DetailedOakTree({ position, scale = 1, tint = '#2E7D32', mid = '#43A047', hi = '#7CB342' }) {
  const geos = getSanctuaryGeos();
  const barkMap = getBarkTexture();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={geos.oakTrunk} castShadow receiveShadow>
        <meshStandardMaterial color="#6D4123" map={barkMap} roughness={0.92} />
      </mesh>
      {/* Flared roots grounding trunk into soil */}
      {[0.4, 2.2, 4.1].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.08, 0.03, Math.sin(ang) * 0.08]}
          rotation={[Math.sin(ang) * 0.5, 0, -Math.cos(ang) * 0.5]}
          scale={[0.07, 0.14, 0.07]}
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial color="#5A3319" map={barkMap} roughness={0.94} />
        </mesh>
      ))}
      <mesh geometry={geos.branchArm} position={[0, 0.86, 0]} rotation={[0.08, 0.35, 0.22]} castShadow>
        <meshStandardMaterial color="#6D4123" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.branchArm} position={[0, 0.94, 0]} rotation={[-0.08, -2.55, 0.28]} scale={0.9} castShadow>
        <meshStandardMaterial color="#6D4123" map={barkMap} roughness={0.92} />
      </mesh>

      {/* Layered organic leaf clusters (sunlit top -> rich shade base) */}
      {[
        { p: [0, 1.56, 0], s: [0.68, 0.5, 0.62], c: mid },
        { p: [-0.46, 1.38, 0.1], s: [0.46, 0.36, 0.44], c: tint },
        { p: [0.48, 1.4, -0.05], s: [0.48, 0.38, 0.45], c: mid },
        { p: [-0.22, 1.78, -0.06], s: [0.44, 0.36, 0.4], c: hi },
        { p: [0.24, 1.76, 0.08], s: [0.42, 0.34, 0.4], c: hi },
        { p: [0.02, 1.88, -0.04], s: [0.36, 0.3, 0.34], c: '#9CCC65' },
        { p: [0.0, 1.24, 0.14], s: [0.56, 0.3, 0.46], c: tint },
      ].map((lf, i) => (
        <mesh key={i} geometry={geos.puff} position={lf.p} scale={lf.s} castShadow receiveShadow>
          <meshStandardMaterial color={lf.c} roughness={0.86} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Multi-tiered evergreen pine tree for alpine valley foothills.
 */
function DetailedPineTree({ position, scale = 1 }) {
  const geos = getSanctuaryGeos();
  const barkMap = getBarkTexture();
  const tiers = [
    { y: 0.62, r: 0.62, h: 0.56, c: '#1E5B3A', rot: 0.0 },
    { y: 0.96, r: 0.52, h: 0.52, c: '#277148', rot: 0.45 },
    { y: 1.28, r: 0.42, h: 0.48, c: '#338856', rot: 0.9 },
    { y: 1.56, r: 0.32, h: 0.42, c: '#439E64', rot: 1.35 },
    { y: 1.82, r: 0.2, h: 0.36, c: '#5CB874', rot: 1.8 },
  ];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.065, 0.105, 0.68, 9]} />
        <meshStandardMaterial color="#5D371F" map={barkMap} roughness={0.94} />
      </mesh>
      {tiers.map((tr, i) => (
        <mesh
          key={i}
          geometry={geos.pineTier}
          position={[0, tr.y, 0]}
          rotation={[0, tr.rot, 0]}
          scale={[tr.r, tr.h, tr.r]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={tr.c} roughness={0.88} flatShading />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Curved tropical palm tree framing Monkey and the pond on the right.
 */
function HeroPalmTree({ position, scale = 1 }) {
  const frondRef = useRef();
  const geos = getSanctuaryGeos();
  const barkMap = getBarkTexture();

  useFrame(({ clock }) => {
    if (!frondRef.current) return;
    const t = clock.getElapsedTime();
    frondRef.current.rotation.z = Math.sin(t * 1.1) * 0.032;
  });

  return (
    <group position={position} scale={scale}>
      <mesh geometry={geos.palmTrunk} castShadow receiveShadow>
        <meshStandardMaterial color="#8A5734" map={barkMap} roughness={0.9} />
      </mesh>
      <group ref={frondRef} position={[0.14, 1.44, -0.04]}>
        {/* Coconuts */}
        {[
          [0.06, -0.06, 0.05],
          [-0.06, -0.07, 0.04],
          [0.0, -0.08, -0.07],
        ].map((cp, i) => (
          <mesh key={i} geometry={geos.coconut} position={cp} castShadow>
            <meshStandardMaterial color="#5E3A1E" roughness={0.85} />
          </mesh>
        ))}
        {/* 8 Lush arched palm fronds */}
        {Array.from({ length: 8 }, (_, i) => {
          const ang = (i / 8) * Math.PI * 2 + 0.14;
          const tilt = i % 2 === 0 ? 0.16 : -0.14;
          return (
            <group key={i} rotation={[0, ang, tilt]}>
              <mesh geometry={geos.palmFrond} castShadow>
                <meshStandardMaterial color={i % 2 === 0 ? '#4CAF50' : '#63BC5F'} roughness={0.78} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/**
 * Natural scalloped flowering shrub cluster.
 */
function FloweringBush({ position, scale = 1, flowers = ['#FB7185', '#FFFFFF', '#FDE047'] }) {
  const geos = getSanctuaryGeos();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={geos.puff} position={[0, 0.16, 0]} scale={[0.38, 0.24, 0.31]} castShadow receiveShadow>
        <meshStandardMaterial color="#348436" roughness={0.88} />
      </mesh>
      <mesh geometry={geos.puff} position={[-0.23, 0.12, 0.06]} scale={[0.25, 0.18, 0.22]} castShadow>
        <meshStandardMaterial color="#3C8F3F" roughness={0.88} />
      </mesh>
      <mesh geometry={geos.puff} position={[0.24, 0.13, 0.05]} scale={[0.27, 0.19, 0.22]} castShadow>
        <meshStandardMaterial color="#469D47" roughness={0.88} />
      </mesh>
      <mesh geometry={geos.puff} position={[0.02, 0.24, -0.03]} scale={[0.27, 0.17, 0.23]} castShadow>
        <meshStandardMaterial color="#56AD4E" roughness={0.87} />
      </mesh>
      {flowers.map((col, i) => {
        const fx = -0.18 + i * 0.18;
        const fy = i === 1 ? 0.29 : 0.2;
        const fz = i === 1 ? 0.18 : 0.21;
        return (
          <group key={i} position={[fx, fy, fz]} rotation={[0.92, 0, i * 0.4]}>
            <mesh geometry={geos.flowerHead} scale={0.68}>
              <meshStandardMaterial color={col} roughness={0.62} />
            </mesh>
            <mesh geometry={geos.flowerCore} position={[0, 0.012, 0]} scale={0.62}>
              <meshStandardMaterial color="#FACC15" roughness={0.55} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Instanced meadow grass tufts & wildflowers across the whole miniature world (only 4 draw calls!).
 */
function InstancedMeadowFoliage() {
  const grassRef = useRef();
  const flowerHeadRef = useRef();
  const flowerCoreRef = useRef();
  const flowerStemRef = useRef();
  const geos = getSanctuaryGeos();

  const { grassMatrices, grassColors, flowerMatrices, flowerColors, stemMatrices, coreMatrices } = useMemo(() => {
    const rand = makeRng(2027);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    const gMats = [];
    const gCols = [];
    const grassPalette = ['#5BA941', '#69B849', '#75C151', '#4F9E3A', '#80C754'];

    // 78 delicate grass tufts (~390 slender blades) skipping pond center & direct center paws
    for (let i = 0; i < 82; i += 1) {
      const ang = rand() * Math.PI * 2;
      const dist = 1.6 + Math.pow(rand(), 0.72) * 3.15;
      const x = Math.cos(ang) * dist * 1.15;
      const z = Math.sin(ang) * dist * 0.8 + 0.48;
      // Keep out of pond ellipse
      const pdx = (x - 1.28) / 1.25;
      const pdz = (z - 0.82) / 0.94;
      if (pdx * pdx + pdz * pdz < 1.0) continue;
      // Keep out of Lion clearing center & front paws
      if (x > -0.82 && x < 0.62 && z > -0.1 && z < 1.08) continue;

      const tuftScale = 0.66 + rand() * 0.65;
      const colHex = grassPalette[Math.floor(rand() * grassPalette.length)];
      for (let b = 0; b < 5; b += 1) {
        const spread = (b - 2) * 0.026;
        dummy.position.set(x + spread, 0.0, z + (rand() - 0.5) * 0.045);
        dummy.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (b - 2) * 0.24);
        dummy.scale.set(tuftScale * (0.85 + rand() * 0.25), tuftScale * (0.68 + rand() * 0.52), tuftScale);
        dummy.updateMatrix();
        gMats.push(dummy.matrix.clone());
        gCols.push(color.set(colHex).clone());
      }
    }

    // Extra lush bottom foreground corner flower tufts replacing flat 2D CSS stickers!
    const fMats = [];
    const fCols = [];
    const sMats = [];
    const cMats = [];
    const petalPalette = ['#FB7185', '#FFFFFF', '#FDE047', '#C084FC', '#F472B6', '#FB923C'];

    const addFlower = (x, z, sc) => {
      const h = 0.14 * sc;
      const tiltX = 0.62 + rand() * 0.34;
      const leanZ = (rand() - 0.5) * 0.14;
      const yaw = rand() * Math.PI * 2;
      dummy.position.set(x, h * 0.5, z);
      dummy.rotation.set(0, 0, leanZ);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      sMats.push(dummy.matrix.clone());

      dummy.position.set(x, h + 0.012 * sc, z);
      dummy.rotation.set(tiltX, yaw, 0);
      dummy.scale.set(sc * 1.15, sc * 0.9, sc * 1.15);
      dummy.updateMatrix();
      fMats.push(dummy.matrix.clone());
      fCols.push(color.set(petalPalette[Math.floor(rand() * petalPalette.length)]).clone());

      dummy.position.set(x, h + 0.018 * sc, z + Math.sin(tiltX) * 0.015 * sc);
      dummy.rotation.set(tiltX, 0, 0);
      dummy.scale.set(sc * 0.95, sc * 0.65, sc * 0.95);
      dummy.updateMatrix();
      cMats.push(dummy.matrix.clone());
    };

    // Foreground corner wildflower clusters (left & right)
    for (let i = 0; i < 18; i += 1) {
      addFlower(-3.35 + rand() * 1.65, 1.32 + rand() * 1.08, 0.92 + rand() * 0.62);
      addFlower(1.98 + rand() * 1.65, 1.32 + rand() * 1.08, 0.92 + rand() * 0.62);
    }
    // Gentle lower-mid wildflower dots framing portrait phones cleanly
    for (let i = 0; i < 12; i += 1) {
      addFlower(-1.55 + rand() * 3.1, 1.78 + rand() * 0.85, 0.72 + rand() * 0.35);
    }
    // Scattered meadow wildflowers framing Fox, Lion, Elephant, Horse & Pond
    for (let i = 0; i < 24; i += 1) {
      const x = (rand() - 0.5) * 5.2;
      const z = -1.2 + rand() * 2.65;
      const pdx = (x - 1.22) / 1.22;
      const pdz = (z - 0.84) / 0.92;
      if (pdx * pdx + pdz * pdz < 1.0) continue;
      if (x > -0.82 && x < 0.62 && z > -0.1 && z < 1.08) continue;
      addFlower(x, z, 0.72 + rand() * 0.38);
    }

    return {
      grassMatrices: gMats,
      grassColors: gCols,
      flowerMatrices: fMats,
      flowerColors: fCols,
      stemMatrices: sMats,
      coreMatrices: cMats,
    };
  }, []);

  useEffect(() => {
    if (grassRef.current) {
      grassMatrices.forEach((m, i) => {
        grassRef.current.setMatrixAt(i, m);
        grassRef.current.setColorAt(i, grassColors[i]);
      });
      grassRef.current.instanceMatrix.needsUpdate = true;
      if (grassRef.current.instanceColor) grassRef.current.instanceColor.needsUpdate = true;
    }
    if (flowerHeadRef.current) {
      flowerMatrices.forEach((m, i) => {
        flowerHeadRef.current.setMatrixAt(i, m);
        flowerHeadRef.current.setColorAt(i, flowerColors[i]);
      });
      flowerHeadRef.current.instanceMatrix.needsUpdate = true;
      if (flowerHeadRef.current.instanceColor) flowerHeadRef.current.instanceColor.needsUpdate = true;
    }
    if (flowerStemRef.current) {
      stemMatrices.forEach((m, i) => flowerStemRef.current.setMatrixAt(i, m));
      flowerStemRef.current.instanceMatrix.needsUpdate = true;
    }
    if (flowerCoreRef.current) {
      coreMatrices.forEach((m, i) => flowerCoreRef.current.setMatrixAt(i, m));
      flowerCoreRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [grassMatrices, grassColors, flowerMatrices, flowerColors, stemMatrices, coreMatrices]);

  return (
    <group>
      <instancedMesh ref={grassRef} args={[geos.grassBlade, undefined, grassMatrices.length]} receiveShadow>
        <meshStandardMaterial roughness={0.86} />
      </instancedMesh>
      <instancedMesh ref={flowerStemRef} args={[geos.flowerStem, undefined, stemMatrices.length]}>
        <meshStandardMaterial color="#388E3C" roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={flowerHeadRef} args={[geos.flowerHead, undefined, flowerMatrices.length]}>
        <meshStandardMaterial roughness={0.62} />
      </instancedMesh>
      <instancedMesh ref={flowerCoreRef} args={[geos.flowerCore, undefined, coreMatrices.length]}>
        <meshStandardMaterial color="#FACC15" roughness={0.55} />
      </instancedMesh>
    </group>
  );
}

/**
 * Multi-peak sculpted 3D alpine mountain ranges flanking an open central valley behind the title!
 */
function SunAndMountains({ variant = 'habitats' }) {
  const geos = getSanctuaryGeos();
  const isHomes = variant === 'homes';

  const peaks = isHomes
    ? [
        { pos: [-8.2, -0.1, -14.2], sx: 3.4, sy: 4.1, col: '#94A3B8' },
        { pos: [-4.2, -0.1, -15.0], sx: 3.8, sy: 5.0, col: '#7C93B0' },
        { pos: [0.2, -0.1, -15.4], sx: 4.2, sy: 4.4, col: '#8BA4C2' },
        { pos: [4.6, -0.1, -14.8], sx: 3.6, sy: 4.9, col: '#7C93B0' },
        { pos: [8.6, -0.1, -14.0], sx: 3.3, sy: 3.8, col: '#94A3B8' },
      ]
    : [
        // Left majestic alpine cluster (clearly framing left behind trees & title)
        { pos: [-8.6, -0.1, -13.6], sx: 3.4, sy: 4.5, col: '#8BA2BC' },
        { pos: [-5.9, -0.1, -14.2], sx: 3.9, sy: 5.5, col: '#7892B0' },
        { pos: [-3.9, -0.1, -15.4], sx: 3.0, sy: 3.6, col: '#9AB2CA' },
        // Soft low distant misty saddle directly behind title (keeps sky clean & airy)
        { pos: [-1.5, -0.1, -17.0], sx: 3.5, sy: 2.85, col: '#B0C4DA' },
        { pos: [1.8, -0.1, -17.2], sx: 3.7, sy: 3.0, col: '#B0C4DA' },
        // Right majestic alpine cluster (clearly framing right behind trees & title)
        { pos: [4.3, -0.1, -15.2], sx: 3.0, sy: 3.7, col: '#9AB2CA' },
        { pos: [6.4, -0.1, -14.2], sx: 3.9, sy: 5.4, col: '#7892B0' },
        { pos: [9.2, -0.1, -13.5], sx: 3.4, sy: 4.4, col: '#8BA2BC' },
      ];

  return (
    <group>
      {/* Subtle warm sun halo high upper-right matching diagonal sunbeams */}
      <group position={[isHomes ? -4.8 : 8.6, 5.4, -18.5]}>
        <mesh>
          <circleGeometry args={[1.25, 28]} />
          <meshBasicMaterial color="#FFF7D6" transparent opacity={0.48} fog={false} />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <circleGeometry args={[3.4, 28]} />
          <meshBasicMaterial color="#FEF9C3" transparent opacity={0.22} fog={false} />
        </mesh>
      </group>

      {peaks.map((m, i) => (
        <group key={i} position={m.pos} rotation={[0, i * 0.48, 0]}>
          <mesh geometry={geos.mountain} position={[0, m.sy * 0.5, 0]} scale={[m.sx, m.sy, m.sx * 0.72]}>
            <meshStandardMaterial color={m.col} roughness={0.96} flatShading />
          </mesh>
          {m.sy >= 3.4 && (
            <mesh
              geometry={geos.snowCap}
              position={[0, m.sy * 0.81, 0]}
              scale={[m.sx * 0.96, m.sy * 0.98, m.sx * 0.68]}
            >
              <meshStandardMaterial color="#F8FBFF" roughness={0.9} flatShading />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

function SplitRailFence({ position, rotationY = 0 }) {
  const geos = getSanctuaryGeos();
  const woodMap = getWoodTexture();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={geos.fencePost} position={[-0.36, 0.22, 0]} castShadow>
        <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh geometry={geos.fencePost} position={[0.36, 0.22, 0]} castShadow>
        <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh geometry={geos.fenceRail} position={[0, 0.32, 0]} castShadow>
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
      </mesh>
      <mesh geometry={geos.fenceRail} position={[0, 0.16, 0]} castShadow>
        <meshStandardMaterial color="#A16207" map={woodMap} roughness={0.84} />
      </mesh>
    </group>
  );
}

function ArrowSignpost({ position, rotationY = -0.22 }) {
  const geos = getSanctuaryGeos();
  const woodMap = getWoodTexture();
  const barkMap = getBarkTexture();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={geos.signPost} position={[0, 0.34, 0]} castShadow>
        <meshStandardMaterial color="#6D3C1E" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={geos.signArrowShape} position={[0.06, 0.56, 0.036]} rotation={[0, 0.08, 0.03]} castShadow>
        <meshStandardMaterial color="#D98A36" map={woodMap} roughness={0.78} />
      </mesh>
    </group>
  );
}

function ButterflyFlock() {
  const groupRef = useRef();
  const geos = getSanctuaryGeos();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((bf, idx) => {
      const cfg = BUTTERFLY_PATHS[idx];
      const ang = t * cfg.speed + cfg.phase;
      bf.position.set(
        cfg.center[0] + Math.cos(ang) * cfg.rx,
        cfg.center[1] + Math.sin(ang * 2.1) * cfg.ry,
        cfg.center[2] + Math.sin(ang) * cfg.rz
      );
      bf.rotation.y = -ang + Math.PI * 0.5;
      const flap = Math.sin(t * 16 + cfg.phase) * 0.92;
      if (bf.children[0]) bf.children[0].rotation.y = flap;
      if (bf.children[1]) bf.children[1].rotation.y = -flap;
    });
  });

  return (
    <group ref={groupRef}>
      {BUTTERFLY_PATHS.map((cfg, i) => (
        <group key={i} position={cfg.center}>
          <mesh geometry={geos.wing} position={[-0.038, 0, 0]} scale={[1, 0.78, 1]}>
            <meshBasicMaterial color={cfg.color} side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={geos.wing} position={[0.038, 0, 0]} scale={[1, 0.78, 1]}>
            <meshBasicMaterial color={cfg.color} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ToadstoolCluster({ position }) {
  const geos = getSanctuaryGeos();
  return (
    <group position={position}>
      {[
        { x: 0, z: 0, s: 1.15, r: 0.08 },
        { x: 0.14, z: 0.06, s: 0.76, r: -0.22 },
      ].map((m, i) => (
        <group key={i} position={[m.x, 0, m.z]} scale={m.s} rotation={[0, m.r, m.r * 0.35]}>
          <mesh geometry={geos.shroomStem} position={[0, 0.048, 0]} castShadow>
            <meshStandardMaterial color="#FEF3C7" roughness={0.86} />
          </mesh>
          <mesh geometry={geos.shroomCap} position={[0, 0.095, 0]} castShadow>
            <meshStandardMaterial color="#D93829" roughness={0.54} />
          </mesh>
          <mesh geometry={geos.shroomSpot} position={[-0.034, 0.135, 0.038]}>
            <meshStandardMaterial color="#FFFDF7" roughness={0.8} />
          </mesh>
          <mesh geometry={geos.shroomSpot} position={[0.036, 0.128, -0.024]} scale={0.82}>
            <meshStandardMaterial color="#FFFDF7" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function GardenLantern({ position }) {
  const geos = getSanctuaryGeos();
  return (
    <group position={position}>
      <mesh geometry={geos.lanternPole} position={[0, 0.21, 0]} castShadow>
        <meshStandardMaterial color="#78350F" roughness={0.88} />
      </mesh>
      <mesh geometry={geos.lanternGlow} position={[0, 0.44, 0]}>
        <meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={1.15} roughness={0.3} />
      </mesh>
      <mesh geometry={geos.lanternCap} position={[0, 0.51, 0]} castShadow>
        <meshStandardMaterial color="#5C3A21" roughness={0.8} />
      </mesh>
    </group>
  );
}

function GoldenPollen() {
  const pollenRef = useRef();
  const geos = getSanctuaryGeos();

  useFrame(({ clock }) => {
    if (!pollenRef.current) return;
    const t = clock.getElapsedTime();
    pollenRef.current.children.forEach((child, idx) => {
      const p = POLLEN_POINTS[idx];
      child.position.y = p[1] + Math.sin(t * 0.9 + p[3]) * 0.14;
      child.position.x = p[0] + Math.cos(t * 0.65 + p[3]) * 0.11;
    });
  });

  return (
    <group ref={pollenRef}>
      {POLLEN_POINTS.map(([x, y, z], idx) => (
        <mesh key={idx} geometry={geos.pollen} position={[x, y, z]}>
          <meshStandardMaterial
            color="#FEF08A"
            emissive="#FACC15"
            emissiveIntensity={0.65}
            transparent
            opacity={0.78}
          />
        </mesh>
      ))}
    </group>
  );
}

function SculptedLotus({ position, color = '#F9A8D4' }) {
  const geos = getSanctuaryGeos();
  return (
    <group position={position}>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh
            key={i}
            geometry={geos.lotusPetal}
            position={[Math.cos(a) * 0.036, 0.014, Math.sin(a) * 0.036]}
            rotation={[0.35, -a, 0]}
            scale={[0.8, 0.55, 1.35]}
          >
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.022, 0]}>
        <sphereGeometry args={[0.02, 8, 6]} />
        <meshStandardMaterial color="#FACC15" roughness={0.5} />
      </mesh>
    </group>
  );
}

function SparklingPond({ position = [1.28, 0.015, 0.78] }) {
  const rippleRef = useRef();
  const ripple2Ref = useRef();
  const dropsRef = useRef();
  const waterMatRef = useRef();
  const geos = getSanctuaryGeos();
  const waterMap = useMemo(() => {
    const base = getWaterTexture();
    if (!base) return null;
    const cloned = base.clone();
    cloned.wrapS = THREE.RepeatWrapping;
    cloned.wrapT = THREE.RepeatWrapping;
    cloned.repeat.set(2.2, 1.8);
    cloned.needsUpdate = true;
    return cloned;
  }, []);
  useEffect(() => {
    return () => {
      if (waterMap) waterMap.dispose();
    };
  }, [waterMap]);
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (waterMatRef.current?.map) {
      waterMatRef.current.map.offset.x = (t * 0.025) % 1;
      waterMatRef.current.map.offset.y = (t * 0.015) % 1;
    }
    if (rippleRef.current) {
      const p = 0.56 + ((t * 0.36) % 0.44);
      rippleRef.current.scale.set(p, p * 0.72, 1);
      rippleRef.current.material.opacity = 0.42 * (1 - ((t * 0.36) % 0.44) / 0.44);
    }
    if (ripple2Ref.current) {
      const p = 0.48 + (((t * 0.36) + 0.22) % 0.44);
      ripple2Ref.current.scale.set(p, p * 0.72, 1);
      ripple2Ref.current.material.opacity = 0.34 * (1 - (((t * 0.36) + 0.22) % 0.44) / 0.44);
    }
    if (dropsRef.current) {
      dropsRef.current.children.forEach((drop, idx) => {
        const u = (t * 1.15 + idx * 0.16) % 1;
        const angle = idx * 0.9 + 0.2;
        const dist = 0.12 + u * 0.5;
        drop.position.set(
          Math.cos(angle) * dist,
          0.08 + Math.sin(u * Math.PI) * 0.36,
          Math.sin(angle) * dist * 0.7
        );
        const s = Math.sin(u * Math.PI) * (0.75 + (idx % 2) * 0.38);
        drop.scale.setScalar(Math.max(0.01, s));
      });
    }
  });

  return (
    <group position={position}>
      {/* Warm sandy pebble bank */}
      <mesh geometry={geos.pond} position={[0, -0.006, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.18, 0.86, 1]} receiveShadow>
        <meshStandardMaterial color="#E6D3A3" roughness={0.94} />
      </mesh>
      {/* Shallow turquoise rim */}
      <mesh geometry={geos.pond} position={[0, -0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.07, 0.78, 1]} receiveShadow>
        <meshPhysicalMaterial
          color="#5AC8F5"
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0.78}
        />
      </mesh>
      {/* Deep animated sparkling cerulean water center */}
      <mesh geometry={geos.pond} rotation={[-Math.PI / 2, 0, 0]} scale={[0.95, 0.69, 1]} receiveShadow>
        <meshPhysicalMaterial
          ref={waterMatRef}
          color="#36A8E8"
          map={waterMap}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Delicate expanding concentric water ripples beneath Dolphin */}
      <mesh ref={rippleRef} geometry={geos.ripple} position={[-0.04, 0.007, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#F0F9FF" transparent opacity={0.42} roughness={0.14} />
      </mesh>
      <mesh ref={ripple2Ref} geometry={geos.ripple} position={[-0.04, 0.008, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#E0F2FE" transparent opacity={0.34} roughness={0.14} />
      </mesh>

      {/* Arcing splash droplets */}
      <group ref={dropsRef} position={[-0.04, 0.02, 0.02]}>
        {[0, 1, 2, 3, 4, 5, 6].map((d) => (
          <mesh key={d} geometry={geos.droplet}>
            <meshPhysicalMaterial color="#F0F9FF" roughness={0.06} clearcoat={1} transparent opacity={0.88} />
          </mesh>
        ))}
      </group>

      {/* Lily pads & multi-petal lotus blossoms */}
      <mesh geometry={geos.lilyPad} position={[-0.64, 0.012, -0.22]} rotation={[-Math.PI / 2, 0, 0.9]} scale={1.15}>
        <meshStandardMaterial color="#22A84E" roughness={0.68} />
      </mesh>
      <group position={[-0.64, 0.016, -0.22]} scale={1.2}>
        <SculptedLotus position={[0, 0, 0]} color="#F9A8D4" />
      </group>
      <mesh geometry={geos.lilyPad} position={[-0.44, 0.012, 0.28]} rotation={[-Math.PI / 2, 0, 2.2]} scale={0.9}>
        <meshStandardMaterial color="#1A8E40" roughness={0.68} />
      </mesh>
      <mesh geometry={geos.lilyPad} position={[0.66, 0.012, -0.2]} rotation={[-Math.PI / 2, 0, -1.4]} scale={0.95}>
        <meshStandardMaterial color="#22A84E" roughness={0.68} />
      </mesh>
      <group position={[0.66, 0.016, -0.2]} scale={1.15}>
        <SculptedLotus position={[0, 0, 0]} color="#FFFFFF" />
      </group>

      {/* Natural river boulders & pondside cattail reeds */}
      <mesh geometry={geos.rock} position={[0.96, 0.045, 0.2]} scale={[0.56, 0.3, 0.46]} castShadow receiveShadow>
        <meshStandardMaterial color="#8E98A4" map={stoneMap} roughness={0.86} />
      </mesh>
      <mesh geometry={geos.rock} position={[-0.92, 0.04, 0.34]} scale={[0.48, 0.25, 0.38]} castShadow receiveShadow>
        <meshStandardMaterial color="#AEB6C0" map={stoneMap} roughness={0.86} />
      </mesh>
      <mesh geometry={geos.rock} position={[0.88, 0.032, -0.34]} scale={[0.38, 0.22, 0.34]} castShadow receiveShadow>
        <meshStandardMaterial color="#9BA4AF" map={stoneMap} roughness={0.86} />
      </mesh>
      {[
        [-1.02, -0.32, 0.08],
        [-0.95, -0.24, -0.06],
        [0.98, -0.28, -0.1],
        [0.92, -0.2, 0.08],
      ].map(([rx, rz, lean], i) => (
        <group key={i} position={[rx, 0, rz]} rotation={[0, 0, lean]}>
          <mesh geometry={geos.reed} position={[0, 0.17, 0]}>
            <meshStandardMaterial color="#4D7C0F" roughness={0.8} />
          </mesh>
          {i % 2 === 0 && (
            <mesh geometry={geos.cattail} position={[0, 0.3, 0]}>
              <meshStandardMaterial color="#5D371F" roughness={0.88} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/**
 * Rich, sunlit 3D miniature Wildlife Sanctuary homepage (with clean separate map & homes variants).
 */
function WelcomeShowcase({ activity = 'habitats' }) {
  const heroesRef = useRef();
  const geos = getSanctuaryGeos();
  const groundMap = getGroundTexture();
  // Seamless painterly sunlit meadow texture (single radial non-tiled map -> zero seams anywhere!)
  const meadowMap = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Warm sunlit clearing center fading smoothly to rich emerald outer hills
    const grad = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.04, size * 0.5, size * 0.5, size * 0.5);
    grad.addColorStop(0.0, '#9AD468');
    grad.addColorStop(0.24, '#88C95A');
    grad.addColorStop(0.55, '#76BE50');
    grad.addColorStop(1.0, '#68B249');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle organic meadow color mottling (low contrast, completely seamless because non-tiled)
    const rand = makeRng(4242);
    for (let i = 0; i < 90; i += 1) {
      const cx = rand() * size;
      const cy = rand() * size;
      const r = 14 + rand() * 34;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      const isWarm = i % 2 === 0;
      rg.addColorStop(0, isWarm ? 'rgba(205, 240, 120, 0.14)' : 'rgba(62, 130, 56, 0.09)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ultra-delicate fine turf brush strokes
    for (let j = 0; j < 700; j += 1) {
      const gx = rand() * size;
      const gy = rand() * size;
      ctx.fillStyle = j % 2 === 0 ? 'rgba(220, 252, 145, 0.14)' : 'rgba(54, 120, 48, 0.1)';
      ctx.fillRect(gx, gy, 1.5, 4);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);
  useEffect(() => {
    return () => {
      if (meadowMap) meadowMap.dispose();
    };
  }, [meadowMap]);
  const stoneMap = getStoneTexture();

  const flowers = useMemo(
    () => [
      [-2.05, 0, 0.42, '#FB7185', 0.15],
      [-1.82, 0, 1.05, '#FDE047', 0.13],
      [-0.82, 0, 1.08, '#F472B6', 0.14],
      [-0.64, 0, 1.18, '#A78BFA', 0.12],
      [0.44, 0, 0.98, '#FDE047', 0.14],
      [2.16, 0, 0.08, '#FB7185', 0.15],
      [2.32, 0, -0.22, '#FBBF24', 0.13],
      [-2.18, 0, -0.58, '#A78BFA', 0.14],
      [0.24, 0, -1.78, '#FB7185', 0.13],
      [-0.88, 0, -1.64, '#FDE047', 0.14],
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (heroesRef.current) {
      heroesRef.current.rotation.y = Math.sin(t * 0.25) * 0.04;
    }
  });

  if (activity === 'map') {
    return (
      <group>
        <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <meshStandardMaterial color="#87CE68" map={groundMap} roughness={0.92} />
        </mesh>
        <mesh geometry={geos.hill} position={[-5.8, -0.55, -7.2]} scale={[5.6, 2.15, 2.7]}>
          <meshStandardMaterial color="#67B858" map={groundMap} roughness={0.94} />
        </mesh>
        <mesh geometry={geos.hill} position={[5.6, -0.55, -7.0]} scale={[5.8, 2.3, 2.9]}>
          <meshStandardMaterial color="#58AE52" map={groundMap} roughness={0.94} />
        </mesh>
        <mesh geometry={geos.hill} position={[0.2, -0.68, -9.8]} scale={[7.8, 2.2, 3.0]}>
          <meshStandardMaterial color="#7BC468" map={groundMap} roughness={0.94} />
        </mesh>
        <SunAndMountains variant="homes" />
        <group position={[0.35, 0.015, -1.6]} rotation={[-Math.PI / 2, 0, 0.28]}>
          <mesh position={[0, 0, -0.004]} scale={[0.92, 4.4, 1]}>
            <circleGeometry args={[1, 28]} />
            <meshStandardMaterial color="#E5D59B" roughness={0.92} />
          </mesh>
          <mesh scale={[0.76, 4.3, 1]}>
            <circleGeometry args={[1, 28]} />
            <meshPhysicalMaterial color="#38BDF8" roughness={0.08} clearcoat={1} transparent opacity={0.92} />
          </mesh>
        </group>
        <WoodlandTree position={[-4.2, 0, -2.5]} scale={1.1} leafTone="#489E4A" accentTone="#73C56B" darkTone="#2F7636" />
        <WoodlandTree position={[-3.2, 0, -3.5]} scale={0.96} isPine />
        <WoodlandTree position={[4.1, 0, -2.6]} scale={1.12} leafTone="#3C8D47" accentTone="#63B866" darkTone="#276331" />
        <WoodlandTree position={[3.0, 0, -3.6]} scale={0.95} isPine />
        <BushCluster position={[-2.9, 0, -1.1]} scale={0.95} />
        <BushCluster position={[3.1, 0, -1.0]} scale={0.9} tint="#15803D" highlight="#4ADE80" />
        <GardenLantern position={[-1.9, 0, -0.65]} />
        <GardenLantern position={[1.95, 0, -0.4]} />
        <ArrowSignpost position={[-0.95, 0, 0.65]} rotationY={0.42} />
        {flowers.map(([x, y, z, col, h], i) => (
          <FlowerBlossom key={i} position={[x * 1.35, y, z - 0.35]} height={h} color={col} />
        ))}
        <GoldenPollen />
        <ButterflyFlock />
      </group>
    );
  }

  if (activity === 'homes') {
    return (
      <group>
        <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <meshStandardMaterial color="#7EC96D" map={groundMap} roughness={0.92} />
        </mesh>
        <mesh geometry={geos.hill} position={[-4.8, -0.6, -6.2]} scale={[5.2, 2.2, 2.8]}>
          <meshStandardMaterial color="#55A952" map={groundMap} roughness={0.94} />
        </mesh>
        <mesh geometry={geos.hill} position={[4.5, -0.6, -6.6]} scale={[5.4, 2.4, 3.0]}>
          <meshStandardMaterial color="#3B9B4D" map={groundMap} roughness={0.94} />
        </mesh>
        <mesh geometry={geos.hill} position={[0.0, -0.7, -8.5]} scale={[6.8, 2.6, 3.0]}>
          <meshStandardMaterial color="#679D2D" map={groundMap} roughness={0.94} />
        </mesh>
        <SunAndMountains variant="homes" />
        {[[0, 0.012, 1.35], [-0.14, 0.012, 0.92], [0.06, 0.012, 0.5]].map(([sx, sy, sz], idx) => (
          <mesh key={idx} geometry={geos.stepStone} position={[sx, sy, sz]} receiveShadow>
            <meshStandardMaterial color="#E2E8F0" map={stoneMap} roughness={0.88} />
          </mesh>
        ))}
        <WoodlandTree position={[-2.65, 0, -1.9]} scale={1.15} leafTone="#22C55E" />
        <WoodlandTree position={[-3.6, 0, -2.5]} scale={1.0} isPine />
        <WoodlandTree position={[2.65, 0, -1.85]} scale={1.18} leafTone="#16A34A" />
        <WoodlandTree position={[3.6, 0, -2.6]} scale={1.05} isPine />
        <SplitRailFence position={[-1.4, 0, -2.15]} rotationY={0.2} />
        <SplitRailFence position={[-0.65, 0, -2.3]} rotationY={0.08} />
        <SplitRailFence position={[0.7, 0, -2.28]} rotationY={-0.1} />
        <SplitRailFence position={[1.45, 0, -2.12]} rotationY={-0.22} />
        <BushCluster position={[-2.12, 0, -1.25]} scale={0.95} />
        <BushCluster position={[2.15, 0, -1.22]} scale={0.92} tint="#15803D" highlight="#22C55E" />
        {flowers.map(([x, y, z, col, h], i) => (
          <FlowerBlossom key={i} position={[x, y, z]} height={h} color={col} />
        ))}
        <GoldenPollen />
        <group ref={heroesRef}>
          <group position={[0, 0, 0.32]} scale={0.96}><DogModel mood="idle" /></group>
          <group position={[-1.42, 0, 0.72]} rotation={[0, 0.4, 0]} scale={0.92}><RabbitModel mood="idle" /></group>
          <group position={[1.42, 0, 0.72]} rotation={[0, -0.42, 0]} scale={0.98}><BirdModel mood="idle" /></group>
          <group position={[-1.25, 0, -1.0]} rotation={[0, 0.35, 0]} scale={0.78}><LionModel mood="idle" /></group>
          <group position={[1.22, 0.16, -0.95]} rotation={[0, -0.35, 0]} scale={0.98}><BeeModel mood="idle" /></group>
        </group>
      </group>
    );
  }

  /* ==================== REDESIGNED 3D ANIMAL WORLD HOMEPAGE ==================== */
  return (
    <group>
      {/* Continuous seamless sunlit emerald grassland terrain */}
      <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
        <meshStandardMaterial color="#FFFFFF" map={meadowMap} roughness={0.96} />
      </mesh>

      {/* Warm sandy-earth natural clearing under center Lion hero */}
      <mesh geometry={geos.ledge} position={[-0.1, -0.006, 0.32]} scale={[1.1, 0.9, 0.76]} receiveShadow>
        <meshStandardMaterial color="#D9C694" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.stepStone} position={[-0.45, 0.008, 0.85]} scale={[0.7, 1, 0.52]} receiveShadow>
        <meshStandardMaterial color="#BCC3C9" map={stoneMap} roughness={0.9} />
      </mesh>

      {/* Multi-layered rolling 3D hills spanning full wide & mobile-landscape horizons */}
      <mesh geometry={geos.hill} position={[-7.6, -0.78, -6.2]} scale={[8.4, 2.35, 3.4]}>
        <meshStandardMaterial color="#72BC50" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.hill} position={[7.6, -0.78, -6.4]} scale={[8.6, 2.45, 3.4]}>
        <meshStandardMaterial color="#67B54D" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.hill} position={[0.0, -0.92, -8.8]} scale={[9.8, 2.35, 3.6]}>
        <meshStandardMaterial color="#81C560" roughness={0.95} />
      </mesh>
      <mesh geometry={geos.hill} position={[-9.2, -0.95, -11.4]} scale={[8.8, 2.4, 3.4]}>
        <meshStandardMaterial color="#91CA7A" roughness={0.96} />
      </mesh>
      <mesh geometry={geos.hill} position={[9.0, -0.95, -11.6]} scale={[9.2, 2.5, 3.4]}>
        <meshStandardMaterial color="#8BC675" roughness={0.96} />
      </mesh>

      {/* Majestic twin snow-capped mountain clusters framing the open sky behind title */}
      <SunAndMountains variant="habitats" />

      {/* Bespoke soft puffy sunlit 3D clouds (positioned cleanly for desktop & portrait phones) */}
      <VolumetricCloud position={[-4.5, 4.1, -11.4]} scale={1.06} speed={0.14} />
      <VolumetricCloud position={[4.7, 4.35, -11.8]} scale={1.1} speed={0.12} />
      <VolumetricCloud position={[-8.8, 3.3, -12.6]} scale={1.2} speed={0.1} />
      <VolumetricCloud position={[8.9, 3.35, -12.6]} scale={1.18} speed={0.11} />
      <VolumetricCloud position={[-1.9, 5.25, -13.0]} scale={0.78} speed={0.15} />
      <VolumetricCloud position={[1.95, 5.45, -13.2]} scale={0.72} speed={0.16} />

      {/* Detailed individual trees framing left & right valley */}
      <DetailedOakTree position={[-4.65, 0, -2.55]} scale={1.22} tint="#2E7D32" mid="#48A042" hi="#7DC24A" />
      <DetailedPineTree position={[-3.65, 0, -3.55]} scale={1.18} />
      <DetailedOakTree position={[-2.48, 0, -2.75]} scale={1.08} tint="#388E3C" mid="#55B047" hi="#88C953" />
      <DetailedOakTree position={[-1.45, 0, -4.35]} scale={0.92} tint="#4F9A48" mid="#6BB85A" hi="#94CE69" />

      <HeroPalmTree position={[2.88, 0, -0.76]} scale={1.16} />
      <DetailedPineTree position={[3.35, 0, -3.45]} scale={1.1} />
      <DetailedOakTree position={[4.65, 0, -2.45]} scale={1.2} tint="#2D7831" mid="#469D42" hi="#7BBF48" />
      <DetailedOakTree position={[1.75, 0, -4.5]} scale={0.92} tint="#4F9A48" mid="#6BB85A" hi="#94CE69" />

      {/* Distant ridge pine silhouette */}
      <DetailedPineTree position={[-6.1, 0.25, -6.2]} scale={0.78} />
      <DetailedPineTree position={[-5.2, 0.3, -6.8]} scale={0.7} />
      <DetailedPineTree position={[5.6, 0.28, -6.4]} scale={0.76} />
      <DetailedPineTree position={[6.7, 0.22, -6.0]} scale={0.82} />

      {/* Lush scalloped flowering shrubs & natural boulders */}
      <FloweringBush position={[-3.15, 0, -1.6]} scale={1.08} flowers={['#FFFFFF', '#FDE047', '#FFFFFF']} />
      <FloweringBush position={[3.15, 0, -1.45]} scale={1.04} flowers={['#FB7185', '#FDE047', '#F472B6']} />
      <FloweringBush position={[-4.9, 0, -1.4]} scale={1.15} flowers={['#FFFFFF', '#C084FC', '#FDE047']} />
      <FloweringBush position={[4.75, 0, -1.3]} scale={1.12} flowers={['#FDE047', '#FFFFFF', '#FB7185']} />
      {/* Foreground framing 3D corner bushes */}
      <FloweringBush position={[-3.15, 0, 1.85]} scale={1.35} flowers={['#FB7185', '#C084FC', '#FDE047']} />
      <FloweringBush position={[3.22, 0, 1.88]} scale={1.32} flowers={['#FFFFFF', '#F472B6', '#FDE047']} />

      {/* Natural boulders matching reference foreground & mid-ground (clear of Elephant feet!) */}
      <mesh geometry={geos.rock} position={[-2.15, 0.08, 1.32]} scale={[0.78, 0.44, 0.62]} rotation={[0.1, 0.5, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8F98A3" map={stoneMap} roughness={0.86} flatShading />
      </mesh>
      <mesh geometry={geos.rock} position={[-1.18, 0.045, 0.36]} scale={[0.42, 0.22, 0.36]} rotation={[0, 0.3, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#9CA5B0" map={stoneMap} roughness={0.86} flatShading />
      </mesh>
      <mesh geometry={geos.rock} position={[-3.85, 0.08, -1.7]} scale={[0.64, 0.36, 0.52]} castShadow receiveShadow>
        <meshStandardMaterial color="#969FA9" map={stoneMap} roughness={0.88} flatShading />
      </mesh>

      {/* Wooden right-pointing arrow signpost clear of Monkey & Dolphin */}
      <ArrowSignpost position={[2.46, 0, 0.18]} rotationY={-0.18} />

      {/* Animated sparkling pond right beneath Dolphin */}
      <SparklingPond position={[1.22, 0.015, 0.84]} />

      {/* Instanced meadow grass tufts & 5-petal wildflowers (4 draw calls total!) */}
      <InstancedMeadowFoliage />

      {/* Cute red-capped toadstools clearly framed in lower-right foreground */}
      <ToadstoolCluster position={[1.95, 0, 1.58]} />

      {/* Ambient butterflies & sunlit golden pollen motes */}
      <GoldenPollen />
      <ButterflyFlock />

      {/* Cohesive Hero 3D Animal Cast — zero overlap, clear faces, natural ground contact */}
      <group ref={heroesRef}>
        {/* Center Hero: Lion standing proud on sunlit clearing */}
        <group position={[-0.1, 0.02, 0.32]} rotation={[0, 0.12, 0]} scale={0.96}>
          <LionModel mood="idle" />
        </group>

        {/* Left Foreground: Fox framed cleanly beside boulder & wildflowers */}
        <group position={[-1.84, 0, 0.58]} rotation={[0, 0.46, 0]} scale={0.88}>
          <FoxModel mood="idle" />
        </group>

        {/* Mid-Left Gap: Elephant clearly visible between Fox & Lion */}
        <group position={[-1.16, 0, -0.58]} rotation={[0, 0.36, 0]} scale={0.64}>
          <ElephantModel mood="idle" />
        </group>

        {/* Mid-Right Gap: Horse framed cleanly between Lion & Monkey */}
        <group position={[1.06, 0, -0.64]} rotation={[0, -0.28, 0]} scale={0.72}>
          <HorseModel mood="idle" />
        </group>

        {/* Right Mid: Monkey waving cheerfully beside Palm & Signpost */}
        <group position={[1.96, 0, -0.34]} rotation={[0, -0.36, 0]} scale={0.82}>
          <MonkeyModel mood="idle" wave />
        </group>

        {/* Front-Right Pond: Dolphin arcing dynamically in 3/4 leaping profile, tail clear of Monkey & signpost */}
        <group position={[1.1, 0.12, 0.88]} rotation={[0.04, -1.06, 0.02]} scale={0.65}>
          <DolphinModel mood="idle" showWaterBase={false} />
        </group>
      </group>
    </group>
  );
}

export default memo(WelcomeShowcase);
