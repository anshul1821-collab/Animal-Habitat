import React, { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  getBarkTexture,
  getGroundTexture,
  getStoneTexture,
  getWaterTexture,
  getWoodTexture,
} from '../../utils/proceduralTextures';
import {
  AcaciaTree,
  BushCluster,
  FlowerBlossom,
  GrassCluster,
  TropicalTree,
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
  cachedSanctuaryGeos = {
    groundDisc: new THREE.CircleGeometry(18, 48),
    hill: new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mountain: new THREE.ConeGeometry(1, 1, 6),
    snowCap: new THREE.ConeGeometry(0.42, 0.36, 6),
    rock: new THREE.DodecahedronGeometry(0.28, 1),
    ledge: new THREE.CylinderGeometry(0.68, 0.78, 0.08, 22),
    pond: new THREE.CircleGeometry(1, 36),
    ripple: new THREE.RingGeometry(0.72, 0.8, 32),
    lilyPad: new THREE.CircleGeometry(0.11, 16, 0.35, Math.PI * 1.8),
    fencePost: new THREE.CylinderGeometry(0.038, 0.044, 0.44, 10),
    fenceRail: new THREE.BoxGeometry(0.78, 0.048, 0.036),
    signPost: new THREE.CylinderGeometry(0.035, 0.042, 0.68, 10),
    signBoard: new THREE.BoxGeometry(0.46, 0.14, 0.036),
    pollen: new THREE.SphereGeometry(0.024, 8, 8),
    reed: new THREE.CylinderGeometry(0.008, 0.014, 0.32, 6),
    stepStone: new THREE.CylinderGeometry(0.22, 0.24, 0.03, 14),
  };
  return cachedSanctuaryGeos;
}

const POLLEN_POINTS = [
  [-2.2, 0.7, 0.4, 0.4],
  [-0.9, 1.15, -0.3, 1.5],
  [0.45, 0.95, 0.2, 2.3],
  [1.75, 0.85, 0.3, 3.4],
  [2.5, 1.25, -0.5, 4.1],
  [-1.6, 1.45, -1.0, 5.2],
  [0.85, 1.55, -1.4, 0.9],
];

function SunAndMountains({ variant = 'habitats' }) {
  const geos = getSanctuaryGeos();
  const isHomes = variant === 'homes';
  return (
    <group>
      {/* Warm Horizon Sun Glow behind distant peaks */}
      <group position={[isHomes ? -4.8 : 5.2, 4.1, -16.5]}>
        <mesh>
          <circleGeometry args={[1.55, 28]} />
          <meshBasicMaterial color="#FEF08A" transparent opacity={0.95} fog={false} />
        </mesh>
        <mesh position={[0, 0, -0.05]}>
          <circleGeometry args={[2.75, 28]} />
          <meshBasicMaterial color="#FEF9C3" transparent opacity={0.38} fog={false} />
        </mesh>
      </group>

      {/* Distant Snow-Capped Mountains for depth & storybook majesty */}
      {[
        { pos: [-8.2, -0.1, -14.2], sx: 3.4, sy: 4.1, col: '#94A3B8' },
        { pos: [-4.2, -0.1, -15.0], sx: 3.8, sy: 5.0, col: '#7C93B0' },
        { pos: [0.2, -0.1, -15.4], sx: 4.2, sy: 4.4, col: '#8BA4C2' },
        { pos: [4.6, -0.1, -14.8], sx: 3.6, sy: 4.9, col: '#7C93B0' },
        { pos: [8.6, -0.1, -14.0], sx: 3.3, sy: 3.8, col: '#94A3B8' },
      ].map((m, i) => (
        <group key={i} position={m.pos}>
          <mesh geometry={geos.mountain} position={[0, m.sy * 0.5, 0]} scale={[m.sx, m.sy, m.sx * 0.65]}>
            <meshStandardMaterial color={m.col} roughness={0.94} flatShading />
          </mesh>
          <mesh
            geometry={geos.snowCap}
            position={[0, m.sy * 0.82, 0]}
            scale={[m.sx * 0.94, m.sy * 0.96, m.sx * 0.6]}
          >
            <meshStandardMaterial color="#F8FAFC" roughness={0.86} flatShading />
          </mesh>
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

function TrailSignpost({ position, rotationY = -0.35 }) {
  const geos = getSanctuaryGeos();
  const woodMap = getWoodTexture();
  const barkMap = getBarkTexture();
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh geometry={geos.signPost} position={[0, 0.34, 0]} castShadow>
        <meshStandardMaterial color="#78350F" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={geos.signBoard} position={[0.04, 0.56, 0.03]} rotation={[0, 0.12, 0.05]} castShadow>
        <meshStandardMaterial color="#D97706" map={woodMap} roughness={0.78} />
      </mesh>
      <mesh geometry={geos.signBoard} position={[-0.04, 0.39, 0.03]} rotation={[0, -0.15, -0.04]} castShadow>
        <meshStandardMaterial color="#F59E0B" map={woodMap} roughness={0.78} />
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
            emissiveIntensity={0.6}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

function SparklingPond() {
  const rippleRef = useRef();
  const ripple2Ref = useRef();
  const geos = getSanctuaryGeos();
  const waterMap = getWaterTexture();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (rippleRef.current) {
      const p = 0.72 + ((t * 0.35) % 0.45);
      rippleRef.current.scale.set(p, p, 1);
      rippleRef.current.material.opacity = 0.62 * (1 - ((t * 0.35) % 0.45) / 0.45);
    }
    if (ripple2Ref.current) {
      const p = 0.6 + (((t * 0.35) + 0.22) % 0.45);
      ripple2Ref.current.scale.set(p, p, 1);
      ripple2Ref.current.material.opacity = 0.55 * (1 - (((t * 0.35) + 0.22) % 0.45) / 0.45);
    }
  });

  return (
    <group position={[1.36, 0.012, 0.66]}>
      {/* Sandy pebble shoreline rim */}
      <mesh geometry={geos.pond} position={[0, -0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.18, 0.88, 1]} receiveShadow>
        <meshStandardMaterial color="#FDE68A" roughness={0.92} />
      </mesh>
      {/* Glossy clearcoat turquoise water */}
      <mesh geometry={geos.pond} rotation={[-Math.PI / 2, 0, 0]} scale={[1.02, 0.74, 1]} receiveShadow>
        <meshPhysicalMaterial
          color="#38BDF8"
          map={waterMap}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.08}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Animated expanding concentric water ripples */}
      <mesh ref={rippleRef} geometry={geos.ripple} position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#E0F2FE" transparent opacity={0.5} roughness={0.18} />
      </mesh>
      <mesh ref={ripple2Ref} geometry={geos.ripple} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#BAE6FD" transparent opacity={0.4} roughness={0.18} />
      </mesh>
      {/* Lily pads & tiny pink lotus flower */}
      <mesh geometry={geos.lilyPad} position={[-0.62, 0.01, -0.22]} rotation={[-Math.PI / 2, 0, 0.8]}>
        <meshStandardMaterial color="#22C55E" roughness={0.7} />
      </mesh>
      <mesh position={[-0.62, 0.032, -0.22]}>
        <sphereGeometry args={[0.04, 10, 8]} />
        <meshStandardMaterial color="#F472B6" roughness={0.45} />
      </mesh>
      <mesh geometry={geos.lilyPad} position={[0.64, 0.01, -0.18]} rotation={[-Math.PI / 2, 0, -1.4]} scale={0.8}>
        <meshStandardMaterial color="#16A34A" roughness={0.7} />
      </mesh>
      {/* Smooth river stones & reeds along pond edge */}
      <mesh geometry={geos.rock} position={[0.92, 0.04, 0.16]} scale={[0.52, 0.28, 0.45]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.86} />
      </mesh>
      <mesh geometry={geos.rock} position={[-0.86, 0.035, 0.34]} scale={[0.42, 0.22, 0.36]} castShadow receiveShadow>
        <meshStandardMaterial color="#CBD5E1" map={stoneMap} roughness={0.86} />
      </mesh>
      {[-0.98, -0.92, 0.94, 0.88].map((rx, i) => (
        <mesh
          key={i}
          geometry={geos.reed}
          position={[rx, 0.15, i < 2 ? -0.34 + i * 0.08 : -0.28 + (i - 2) * 0.09]}
          rotation={[0, 0, (i % 2 === 0 ? 1 : -1) * 0.1]}
        >
          <meshStandardMaterial color="#4D7C0F" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Rich, sunlit 3D Wildlife Sanctuary homepage showcase (or cozy meadow garden for Homes Intro).
 */
function WelcomeShowcase({ activity = 'habitats' }) {
  const heroesRef = useRef();
  const swayGrassRef = useRef();
  const geos = getSanctuaryGeos();
  const groundMap = getGroundTexture();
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
      heroesRef.current.rotation.y = Math.sin(t * 0.28) * 0.06;
    }
    if (swayGrassRef.current) {
      swayGrassRef.current.rotation.z = Math.sin(t * 1.15) * 0.018;
    }
  });

  if (activity === 'homes') {
    return (
      <group>
        {/* Seamless sunlit meadow floor */}
        <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <meshStandardMaterial color="#7EC96D" map={groundMap} roughness={0.92} />
        </mesh>

        {/* Rolling garden foothills */}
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

        {/* Cream stepping stone garden path leading to the center */}
        {[[0, 0.012, 1.35], [-0.14, 0.012, 0.92], [0.06, 0.012, 0.5]].map(([sx, sy, sz], idx) => (
          <mesh key={idx} geometry={geos.stepStone} position={[sx, sy, sz]} receiveShadow>
            <meshStandardMaterial color="#E2E8F0" map={stoneMap} roughness={0.88} />
          </mesh>
        ))}

        {/* Garden trees, split-rail fence & cozy shrubs */}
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

        {/* 5 Friendly Homes Showcase Animals */}
        <group ref={heroesRef}>
          <group position={[0, 0, 0.32]} scale={0.96}>
            <DogModel mood="idle" />
          </group>
          <group position={[-1.42, 0, 0.72]} rotation={[0, 0.4, 0]} scale={0.92}>
            <RabbitModel mood="idle" />
          </group>
          <group position={[1.42, 0, 0.72]} rotation={[0, -0.42, 0]} scale={0.98}>
            <BirdModel mood="idle" />
          </group>
          <group position={[-1.25, 0, -1.0]} rotation={[0, 0.35, 0]} scale={0.78}>
            <LionModel mood="idle" />
          </group>
          <group position={[1.22, 0.16, -0.95]} rotation={[0, -0.35, 0]} scale={0.98}>
            <BeeModel mood="idle" />
          </group>
        </group>
      </group>
    );
  }

  return (
    <group>
      {/* Seamless sunlit emerald Wildlife Sanctuary meadow */}
      <mesh geometry={geos.groundDisc} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#79C667" map={groundMap} roughness={0.92} />
      </mesh>

      {/* Soft sunlit sandy-grass savanna terrace under center-left Lion hero */}
      <mesh geometry={geos.ledge} position={[-0.14, 0.032, 0.32]} scale={[1.18, 0.9, 0.98]} receiveShadow>
        <meshStandardMaterial color="#C8D19A" map={stoneMap} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.rock} position={[-0.82, 0.06, 0.04]} scale={[0.72, 0.38, 0.62]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={geos.rock} position={[0.48, 0.045, 0.0]} scale={[0.56, 0.32, 0.48]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} flatShading />
      </mesh>

      {/* Sparkling pond positioned seamlessly beneath Dolphin on front-right */}
      <SparklingPond />

      {/* Rolling sunlit green foothills spanning the entire background horizon */}
      <mesh geometry={geos.hill} position={[-5.2, -0.58, -6.4]} scale={[5.4, 2.3, 2.9]}>
        <meshStandardMaterial color="#5E9423" map={groundMap} roughness={0.94} />
      </mesh>
      <mesh geometry={geos.hill} position={[5.0, -0.58, -6.6]} scale={[5.6, 2.5, 3.1]}>
        <meshStandardMaterial color="#3A984B" map={groundMap} roughness={0.94} />
      </mesh>
      <mesh geometry={geos.hill} position={[-0.4, -0.68, -8.8]} scale={[7.2, 2.8, 3.4]}>
        <meshStandardMaterial color="#4FAD52" map={groundMap} roughness={0.94} />
      </mesh>
      <mesh geometry={geos.hill} position={[2.8, -0.65, -9.8]} scale={[5.8, 2.6, 3.0]}>
        <meshStandardMaterial color="#75A834" map={groundMap} roughness={0.94} />
      </mesh>

      <SunAndMountains variant="habitats" />

      {/* Framing Sanctuary Trees (positioned wide so hero animals & title remain crystal clear) */}
      <AcaciaTree position={[-2.58, 0, -1.78]} scale={1.18} />
      <WoodlandTree position={[-3.72, 0, -2.55]} scale={1.12} isPine />
      <WoodlandTree position={[-1.62, 0, -3.15]} scale={1.06} leafTone="#22C55E" />
      <TropicalTree position={[2.72, 0, -1.68]} scale={1.12} flip={-1} />
      <WoodlandTree position={[3.68, 0, -2.65]} scale={1.18} leafTone="#16A34A" />
      <WoodlandTree position={[1.82, 0, -3.22]} scale={1.02} isPine />

      {/* Natural Shrub Clusters, Trail Signpost & Split-Rail Fence */}
      <BushCluster position={[-2.14, 0, -1.16]} scale={1.0} tint="#4D7C0F" highlight="#84CC16" />
      <BushCluster position={[2.32, 0, -1.06]} scale={0.96} tint="#15803D" highlight="#22C55E" />
      <BushCluster position={[-0.68, 0, -2.42]} scale={0.86} />
      <BushCluster position={[0.88, 0, -2.54]} scale={0.84} tint="#15803D" highlight="#4ADE80" />
      <SplitRailFence position={[-2.18, 0, -2.02]} rotationY={0.42} />
      <SplitRailFence position={[-1.48, 0, -2.3]} rotationY={0.18} />
      <TrailSignpost position={[2.16, 0, -0.58]} rotationY={-0.38} />

      {/* Swaying meadow grass & 5-petal wildflowers */}
      <group ref={swayGrassRef}>
        <GrassCluster position={[-2.35, 0, 0.25]} scale={1.08} color="#4D7C0F" tipColor="#84CC16" />
        <GrassCluster position={[-1.92, 0, 0.72]} scale={0.92} color="#22C55E" tipColor="#86EFAC" />
        <GrassCluster position={[-0.45, 0, 1.05]} scale={0.88} color="#65A30D" tipColor="#A3E635" />
        <GrassCluster position={[0.16, 0, -1.62]} scale={1.05} color="#4D7C0F" tipColor="#84CC16" />
        <GrassCluster position={[2.22, 0, -0.35]} scale={0.98} color="#22C55E" tipColor="#86EFAC" />
      </group>
      {flowers.map(([x, y, z, col, h], i) => (
        <FlowerBlossom key={i} position={[x, y, z]} height={h} color={col} />
      ))}

      {/* Ambient sunlit golden pollen motes */}
      <GoldenPollen />

      {/* Composed Wildlife Sanctuary Heroes (cleanly framed inside x = [-1.48..1.62] for mobile!) */}
      <group ref={heroesRef}>
        {/* Center-Left Hero: Lion standing proud on sunlit savanna outcrop */}
        <group position={[-0.14, 0.068, 0.32]} rotation={[0, 0.22, 0]} scale={0.96}>
          <LionModel mood="idle" />
        </group>

        {/* Back-Left: Elephant near acacia */}
        <group position={[-1.22, 0, -0.96]} rotation={[0, 0.42, 0]} scale={0.56}>
          <ElephantModel mood="idle" />
        </group>

        {/* Front-Left: Friendly Fox among wildflowers */}
        <group position={[-1.44, 0, 0.7]} rotation={[0, 0.48, 0]} scale={0.84}>
          <FoxModel mood="idle" />
        </group>

        {/* Back-Right: Horse grazing across the meadow */}
        <group position={[0.9, 0, -1.18]} rotation={[0, -0.36, 0]} scale={0.66}>
          <HorseModel mood="idle" />
        </group>

        {/* Mid-Right: Monkey waving near the tropical palm */}
        <group position={[1.56, 0, -0.52]} rotation={[0, -0.46, 0]} scale={0.76}>
          <MonkeyModel mood="idle" />
        </group>

        {/* Front-Right: Dolphin splashing inside the sparkling pond (no duplicate base disc!) */}
        <group position={[1.36, 0.015, 0.66]} rotation={[0, -0.52, 0]} scale={0.72}>
          <DolphinModel mood="idle" showWaterBase={false} />
        </group>
      </group>
    </group>
  );
}

export default memo(WelcomeShowcase);
