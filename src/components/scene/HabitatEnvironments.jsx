import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';
import { getStoneTexture, getWoodTexture } from '../../utils/proceduralTextures';

let cachedEnvGeos = null;
function getEnvironmentGeometries() {
  if (cachedEnvGeos) return cachedEnvGeos;

  const grassBlade = createTeardropTuft(0.055, 0.24, 0.45);
  const fernLeaf = createTeardropTuft(0.11, 0.36, 0.32);

  const duneMound = createSculptedLathe(
    [
      [0.0, 0.22],
      [0.24, 0.19],
      [0.48, 0.1],
      [0.68, 0.0],
    ],
    { radialSegments: 22, curveSamples: 14, scaleX: 1.35, scaleZ: 0.78 }
  );

  const hillDome = createSculptedLathe(
    [
      [0.0, 1.35],
      [0.85, 1.15],
      [1.75, 0.58],
      [2.4, 0.0],
    ],
    { radialSegments: 24, curveSamples: 14, scaleX: 1.4, scaleZ: 0.72 }
  );

  const kelpRibbon = createTaperedTube(
    [
      [0, 0, 0],
      [0.05, 0.22, 0.03],
      [-0.04, 0.48, -0.02],
      [0.04, 0.74, 0.02],
      [0.0, 0.96, 0],
    ],
    { startRadius: 0.048, endRadius: 0.012, tubularSegments: 18, radialSegments: 8 }
  );

  const vineStrand = createTaperedTube(
    [
      [0, 0, 0],
      [0.04, -0.22, 0.04],
      [-0.03, -0.45, 0.02],
      [0.02, -0.68, -0.02],
    ],
    { startRadius: 0.02, endRadius: 0.012, tubularSegments: 16, radialSegments: 6 }
  );

  const treeTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.04, 0.42, 0.02],
      [-0.03, 0.88, -0.02],
      [0.0, 1.24, 0.0],
    ],
    { startRadius: 0.095, endRadius: 0.055, tubularSegments: 16, radialSegments: 10 }
  );

  const pebble = new THREE.SphereGeometry(0.14, 12, 10);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 16);
  const sphere = new THREE.SphereGeometry(1, 14, 12);
  const capsule = new THREE.CapsuleGeometry(0.068, 0.42, 6, 12);
  const icePrism = new THREE.ConeGeometry(0.32, 0.95, 5);
  const pineCone = new THREE.ConeGeometry(0.38, 0.72, 10);
  const coralBranch = new THREE.CapsuleGeometry(0.045, 0.22, 5, 10);
  const fenceBeam = new THREE.BoxGeometry(0.68, 0.05, 0.04);
  const fencePost = new THREE.CylinderGeometry(0.04, 0.045, 0.38, 10);
  const flowerStem = new THREE.CylinderGeometry(0.011, 0.014, 0.12, 8);

  cachedEnvGeos = {
    grassBlade,
    fernLeaf,
    duneMound,
    hillDome,
    kelpRibbon,
    vineStrand,
    treeTrunk,
    pebble,
    cylinder,
    sphere,
    capsule,
    icePrism,
    pineCone,
    coralBranch,
    fenceBeam,
    fencePost,
    flowerStem,
  };
  return cachedEnvGeos;
}

function FlowerBlossom({ position = [0, 0, 0], height = 0.12, color = '#FB7185', scale = 0.05 }) {
  const { flowerStem, grassBlade, sphere } = getEnvironmentGeometries();
  return (
    <group position={[position[0], 0, position[2]]}>
      <mesh geometry={flowerStem} position={[0, height * 0.48, 0]} castShadow>
        <meshStandardMaterial color="#16A34A" roughness={0.78} />
      </mesh>
      <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.45, position[0], 0.32]} scale={0.52}>
        <meshStandardMaterial color="#22C55E" roughness={0.8} />
      </mesh>
      <mesh geometry={sphere} position={[0, height, 0]} scale={scale} castShadow>
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
    </group>
  );
}

function GrassCluster({ position, scale = 1, color = '#65A30D', tipColor = '#84CC16' }) {
  const { grassBlade } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.08, 0, 0.14]} castShadow>
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
      <mesh geometry={grassBlade} position={[-0.05, 0, 0.02]} rotation={[-0.12, 0.4, 0.32]} scale={0.85} castShadow>
        <meshStandardMaterial color={tipColor} roughness={0.82} />
      </mesh>
      <mesh geometry={grassBlade} position={[0.05, 0, -0.02]} rotation={[0.14, -0.3, -0.3]} scale={0.9} castShadow>
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
    </group>
  );
}

function AcaciaTree({ position, scale = 1, flip = 1 }) {
  const { treeTrunk, sphere } = getEnvironmentGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={position} scale={[scale * flip, scale, scale]}>
      <mesh geometry={treeTrunk} castShadow>
        <meshStandardMaterial color="#854D0E" map={woodMap} roughness={0.88} />
      </mesh>
      {/* Flat-topped layered savanna canopy */}
      <mesh geometry={sphere} position={[0, 1.26, 0]} scale={[0.64, 0.22, 0.56]} castShadow>
        <meshStandardMaterial color="#4D7C0F" roughness={0.85} />
      </mesh>
      <mesh geometry={sphere} position={[0.24, 1.34, 0.06]} scale={[0.42, 0.18, 0.38]} castShadow>
        <meshStandardMaterial color="#65A30D" roughness={0.85} />
      </mesh>
      <mesh geometry={sphere} position={[-0.22, 1.22, -0.08]} scale={[0.38, 0.16, 0.36]} castShadow>
        <meshStandardMaterial color="#65A30D" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function GrasslandHabitat() {
  const breezeRef = useRef();
  const { hillDome, pebble } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    if (!breezeRef.current) return;
    breezeRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.4) * 0.025;
  });

  return (
    <group>
      {/* Distant Rolling Savanna Hills */}
      <mesh geometry={hillDome} position={[-2.9, -0.45, -5.6]} scale={[1.2, 1.0, 1.0]}>
        <meshStandardMaterial color="#84CC16" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[2.6, -0.48, -6.1]} scale={[1.35, 1.15, 1.0]}>
        <meshStandardMaterial color="#65A30D" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[-0.1, -0.55, -6.9]} scale={[1.5, 1.25, 1.0]}>
        <meshStandardMaterial color="#A3E635" roughness={0.92} />
      </mesh>

      {/* Savanna Acacia Trees planted at y=0 & Gently Swaying Grass */}
      <AcaciaTree position={[-1.24, 0, -0.92]} scale={0.95} />
      <AcaciaTree position={[1.22, 0, -0.98]} scale={0.84} flip={-1} />
      <group ref={breezeRef}>
        <GrassCluster position={[-1.42, 0, -0.35]} scale={1.05} color="#65A30D" tipColor="#CA8A04" />
        <GrassCluster position={[-0.74, 0, -1.28]} scale={1.15} color="#84CC16" tipColor="#EAB308" />
        <GrassCluster position={[-0.22, 0, -1.42]} scale={0.95} color="#65A30D" tipColor="#84CC16" />
        <GrassCluster position={[0.38, 0, -1.36]} scale={1.1} color="#84CC16" tipColor="#CA8A04" />
        <GrassCluster position={[0.82, 0, -1.2]} scale={0.92} color="#65A30D" tipColor="#84CC16" />
        <GrassCluster position={[1.4, 0, -0.22]} scale={1.0} color="#84CC16" tipColor="#EAB308" />
      </group>

      {/* Warm Savanna Rocks */}
      <mesh geometry={pebble} position={[-0.94, 0.05, -1.08]} scale={[1.35, 0.72, 1.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh geometry={pebble} position={[0.98, 0.04, -1.1]} scale={[1.15, 0.65, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh geometry={pebble} position={[1.38, 0.03, -0.42]} scale={[0.85, 0.52, 0.75]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} />
      </mesh>
    </group>
  );
}

function SaguaroCactus({ position, scale = 1, rotationY = 0 }) {
  const { capsule, sphere } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      {/* Main trunk */}
      <mesh geometry={capsule} position={[0, 0.28, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#22C55E" roughness={0.78} />
      </mesh>
      {/* Left arm */}
      <mesh geometry={capsule} position={[-0.12, 0.34, 0]} scale={[0.72, 0.55, 0.72]} rotation={[0, 0, 0.55]} castShadow>
        <meshStandardMaterial color="#16A34A" roughness={0.78} />
      </mesh>
      <mesh geometry={capsule} position={[-0.19, 0.46, 0]} scale={[0.7, 0.45, 0.7]} castShadow>
        <meshStandardMaterial color="#22C55E" roughness={0.78} />
      </mesh>
      {/* Right arm */}
      <mesh geometry={capsule} position={[0.12, 0.26, 0]} scale={[0.72, 0.5, 0.72]} rotation={[0, 0, -0.55]} castShadow>
        <meshStandardMaterial color="#16A34A" roughness={0.78} />
      </mesh>
      <mesh geometry={capsule} position={[0.18, 0.37, 0]} scale={[0.68, 0.42, 0.68]} castShadow>
        <meshStandardMaterial color="#22C55E" roughness={0.78} />
      </mesh>
      {/* Cute desert cactus flower on top */}
      <mesh geometry={sphere} position={[0, 0.58, 0]} scale={0.048}>
        <meshStandardMaterial color="#FB7185" roughness={0.6} />
      </mesh>
    </group>
  );
}

function DesertAgave({ position, scale = 1 }) {
  const { fernLeaf } = getEnvironmentGeometries();
  const angles = [0, 1.05, 2.1, 3.14, 4.2, 5.25];
  return (
    <group position={position} scale={scale}>
      {angles.map((a, idx) => (
        <mesh
          key={idx}
          geometry={fernLeaf}
          rotation={[0.75, a, 0]}
          scale={[0.62, 0.62, 0.62]}
          castShadow
        >
          <meshStandardMaterial color={idx % 2 === 0 ? '#4D7C0F' : '#65A30D'} roughness={0.76} />
        </mesh>
      ))}
    </group>
  );
}

const DESERT_MOTES = [
  [-0.95, 0.55, -0.5, 0.4],
  [0.85, 0.72, -0.4, 1.5],
  [-0.35, 0.9, -0.8, 2.6],
  [0.45, 0.85, -0.7, 3.8],
];

export function DesertHabitat() {
  const motesRef = useRef();
  const { duneMound, hillDome, pebble, sphere } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    if (!motesRef.current) return;
    const t = clock.getElapsedTime();
    motesRef.current.children.forEach((child, idx) => {
      const m = DESERT_MOTES[idx];
      child.position.y = m[1] + Math.sin(t * 1.4 + m[3]) * 0.1;
      child.position.x = m[0] + Math.cos(t * 0.9 + m[3]) * 0.08;
    });
  });

  return (
    <group>
      {/* Distant Warm Desert Sand Dunes */}
      <mesh geometry={hillDome} position={[-2.8, -0.46, -5.8]} scale={[1.35, 0.92, 1.0]}>
        <meshStandardMaterial color="#FBBF24" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[2.4, -0.44, -6.2]} scale={[1.4, 1.05, 1.0]}>
        <meshStandardMaterial color="#F59E0B" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[0.0, -0.52, -7.0]} scale={[1.6, 1.1, 1.0]}>
        <meshStandardMaterial color="#FCD34D" roughness={0.92} />
      </mesh>

      {/* Sculpted Sand Dunes along Pedestal Back */}
      <mesh geometry={duneMound} position={[-0.78, -0.02, -0.95]} rotation={[0, 0.35, 0]} receiveShadow>
        <meshStandardMaterial color="#FDE68A" roughness={0.9} />
      </mesh>
      <mesh geometry={duneMound} position={[0.72, -0.02, -1.02]} rotation={[0, -0.42, 0]} scale={[0.92, 0.85, 0.92]} receiveShadow>
        <meshStandardMaterial color="#FCD34D" roughness={0.9} />
      </mesh>

      {/* Desert Sandstone Rocks */}
      <mesh geometry={pebble} position={[-1.08, 0.05, -0.98]} scale={[1.45, 0.85, 1.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#D97736" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh geometry={pebble} position={[0.95, 0.05, -1.16]} scale={[1.25, 0.72, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#C26D2D" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh geometry={pebble} position={[1.38, 0.03, -0.42]} scale={[0.8, 0.55, 0.75]} castShadow receiveShadow>
        <meshStandardMaterial color="#EA8C42" map={stoneMap} roughness={0.88} />
      </mesh>

      {/* Saguaro Cacti & Desert Agave Plants */}
      <SaguaroCactus position={[-1.24, 0, -0.78]} scale={1.18} rotationY={0.25} />
      <SaguaroCactus position={[1.22, 0, -0.84]} scale={0.96} rotationY={-0.3} />
      <DesertAgave position={[-0.36, 0, -1.36]} scale={0.85} />
      <DesertAgave position={[0.45, 0, -1.3]} scale={0.78} />

      {/* Warm Sunlit Sand Sparkles */}
      <group ref={motesRef}>
        {DESERT_MOTES.map(([x, y, z], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={0.025}>
            <meshStandardMaterial color="#FEF3C7" emissive="#FDE047" emissiveIntensity={0.4} transparent opacity={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const OCEAN_BUBBLES = [
  [-0.95, 0.45, -0.45, 0.055, 1.3, 0.2],
  [0.92, 0.65, -0.35, 0.048, 1.5, 1.1],
  [-0.55, 0.95, -0.78, 0.062, 1.1, 2.0],
  [0.62, 1.05, -0.72, 0.042, 1.4, 2.8],
  [-1.12, 0.85, 0.08, 0.038, 1.6, 3.6],
  [1.08, 0.55, 0.14, 0.05, 1.25, 4.2],
  [0.12, 1.32, -0.92, 0.055, 1.35, 5.0],
  [-0.25, 1.18, -0.85, 0.04, 1.55, 0.7],
];

export function OceanHabitat() {
  const kelpGroupRef = useRef();
  const bubblesGroupRef = useRef();
  const { kelpRibbon, coralBranch, pebble, duneMound, hillDome, sphere } = getEnvironmentGeometries();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (kelpGroupRef.current) {
      kelpGroupRef.current.children.forEach((child, idx) => {
        child.rotation.z = Math.sin(t * 1.8 + idx * 0.9) * 0.12;
        child.rotation.x = Math.cos(t * 1.4 + idx * 0.7) * 0.06;
      });
    }
    if (bubblesGroupRef.current) {
      bubblesGroupRef.current.children.forEach((child, idx) => {
        const b = OCEAN_BUBBLES[idx];
        const rise = ((t * 0.28 * b[4] + b[5]) % 1.15);
        child.position.y = 0.25 + rise * 1.25;
        child.position.x = b[0] + Math.sin(t * 2.2 + b[5]) * 0.06;
      });
    }
  });

  return (
    <group>
      {/* Distant Underwater Reef Ridges */}
      <mesh geometry={hillDome} position={[-2.6, -0.5, -5.8]} scale={[1.3, 0.9, 1.0]}>
        <meshStandardMaterial color="#0284C7" roughness={0.85} />
      </mesh>
      <mesh geometry={hillDome} position={[2.4, -0.48, -6.2]} scale={[1.4, 1.0, 1.0]}>
        <meshStandardMaterial color="#0369A1" roughness={0.85} />
      </mesh>

      {/* Sandy Underwater Seabed Rim Mounds */}
      <mesh geometry={duneMound} position={[-0.85, -0.02, -0.96]} rotation={[0, 0.3, 0]} receiveShadow>
        <meshStandardMaterial color="#93C5FD" roughness={0.88} />
      </mesh>
      <mesh geometry={duneMound} position={[0.82, -0.02, -0.98]} rotation={[0, -0.35, 0]} scale={[0.92, 0.8, 0.9]} receiveShadow>
        <meshStandardMaterial color="#7DD3FC" roughness={0.88} />
      </mesh>

      {/* Seabed Rocks */}
      <mesh geometry={pebble} position={[-1.08, 0.05, -0.9]} scale={[1.25, 0.68, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#64748B" roughness={0.85} />
      </mesh>
      <mesh geometry={pebble} position={[1.05, 0.05, -0.96]} scale={[1.15, 0.62, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>

      {/* Colorful Coral Formations */}
      <group position={[-0.95, 0.08, -0.78]}>
        <mesh geometry={coralBranch} position={[0, 0.12, 0]} rotation={[0, 0, 0.15]} castShadow>
          <meshStandardMaterial color="#FB7185" roughness={0.65} />
        </mesh>
        <mesh geometry={coralBranch} position={[-0.08, 0.09, 0.04]} rotation={[0.2, 0, 0.55]} scale={0.78} castShadow>
          <meshStandardMaterial color="#FDA4AF" roughness={0.65} />
        </mesh>
        <mesh geometry={coralBranch} position={[0.08, 0.1, -0.02]} rotation={[-0.1, 0, -0.48]} scale={0.82} castShadow>
          <meshStandardMaterial color="#F43F5E" roughness={0.65} />
        </mesh>
      </group>

      <group position={[0.96, 0.08, -0.82]}>
        <mesh geometry={coralBranch} position={[0, 0.11, 0]} rotation={[0, 0, -0.15]} castShadow>
          <meshStandardMaterial color="#FDBA74" roughness={0.65} />
        </mesh>
        <mesh geometry={coralBranch} position={[0.08, 0.08, 0.04]} rotation={[0.15, 0, -0.52]} scale={0.75} castShadow>
          <meshStandardMaterial color="#FB923C" roughness={0.65} />
        </mesh>
      </group>

      {/* Gently Swaying Aquatic Kelp / Seaweed */}
      <group ref={kelpGroupRef}>
        <mesh geometry={kelpRibbon} position={[-1.28, 0, -0.72]} scale={[1.05, 1.05, 1.05]} castShadow>
          <meshStandardMaterial color="#10B981" roughness={0.68} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[-1.16, 0, -0.88]} scale={[0.9, 0.85, 0.9]} rotation={[0, 0.8, 0]} castShadow>
          <meshStandardMaterial color="#34D399" roughness={0.68} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[1.25, 0, -0.76]} scale={[1.0, 1.02, 1.0]} rotation={[0, -0.5, 0]} castShadow>
          <meshStandardMaterial color="#059669" roughness={0.68} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[1.14, 0, -0.94]} scale={[0.85, 0.78, 0.85]} rotation={[0, 0.4, 0]} castShadow>
          <meshStandardMaterial color="#34D399" roughness={0.68} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[0.15, 0, -1.36]} scale={[0.92, 0.9, 0.92]} rotation={[0, 0.2, 0]} castShadow>
          <meshStandardMaterial color="#10B981" roughness={0.68} />
        </mesh>
      </group>

      {/* Rising Translucent Bubbles */}
      <group ref={bubblesGroupRef}>
        {OCEAN_BUBBLES.map(([x, y, z, r], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={r}>
            <meshStandardMaterial
              color="#E0F2FE"
              transparent
              opacity={0.72}
              roughness={0.08}
              metalness={0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const ARCTIC_FLAKES = [
  [-1.0, 0.9, -0.4, 0.4],
  [1.05, 1.1, -0.5, 1.2],
  [-0.5, 1.35, -0.8, 2.1],
  [0.65, 1.25, -0.75, 3.0],
  [0.05, 1.48, -0.9, 4.1],
  [-1.2, 0.65, 0.1, 5.2],
];

export function ArcticHabitat() {
  const snowRef = useRef();
  const { icePrism, duneMound, hillDome, sphere } = getEnvironmentGeometries();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!snowRef.current) return;
    snowRef.current.children.forEach((child, idx) => {
      const f = ARCTIC_FLAKES[idx];
      child.position.y = f[1] + Math.sin(t * 1.4 + f[3]) * 0.12;
      child.position.x = f[0] + Math.cos(t * 1.1 + f[3]) * 0.06;
    });
  });

  return (
    <group>
      {/* Distant Glacial Icebergs & Snow Hills */}
      <mesh geometry={hillDome} position={[-2.9, -0.46, -5.8]} scale={[1.2, 1.0, 1.0]}>
        <meshStandardMaterial color="#E0F2FE" roughness={0.8} />
      </mesh>
      <mesh geometry={hillDome} position={[2.6, -0.48, -6.2]} scale={[1.35, 1.1, 1.0]}>
        <meshStandardMaterial color="#BAE6FD" roughness={0.78} />
      </mesh>
      <mesh geometry={icePrism} position={[-1.4, 0.6, -6.2]} scale={[2.6, 2.4, 2.2]}>
        <meshStandardMaterial color="#7DD3FC" roughness={0.28} flatShading />
      </mesh>
      <mesh geometry={icePrism} position={[1.8, 0.45, -6.5]} scale={[2.2, 1.9, 2.0]}>
        <meshStandardMaterial color="#BAE6FD" roughness={0.3} flatShading />
      </mesh>

      {/* Smooth Snow Drifts along Pedestal Back */}
      <mesh geometry={duneMound} position={[-0.78, -0.01, -0.96]} rotation={[0, 0.35, 0]} receiveShadow>
        <meshStandardMaterial color="#FFFFFF" roughness={0.86} />
      </mesh>
      <mesh geometry={duneMound} position={[0.76, -0.01, -1.0]} rotation={[0, -0.35, 0]} scale={[0.92, 0.88, 0.92]} receiveShadow>
        <meshStandardMaterial color="#F0F9FF" roughness={0.86} />
      </mesh>

      {/* Faceted Crystal Iceberg Formations framing the Polar Bear */}
      <group position={[-1.24, 0, -0.86]}>
        <mesh geometry={icePrism} position={[0, 0.48, 0]} scale={[0.92, 1.05, 0.85]} rotation={[0, 0.4, 0.06]} castShadow>
          <meshStandardMaterial color="#7DD3FC" roughness={0.22} transparent opacity={0.92} flatShading />
        </mesh>
        <mesh geometry={icePrism} position={[0.24, 0.3, 0.14]} scale={[0.62, 0.66, 0.62]} rotation={[0.08, -0.3, -0.1]} castShadow>
          <meshStandardMaterial color="#BAE6FD" roughness={0.25} transparent opacity={0.9} flatShading />
        </mesh>
      </group>

      <group position={[1.22, 0, -0.88]}>
        <mesh geometry={icePrism} position={[0, 0.44, 0]} scale={[0.88, 0.96, 0.84]} rotation={[0, -0.5, -0.06]} castShadow>
          <meshStandardMaterial color="#7DD3FC" roughness={0.22} transparent opacity={0.92} flatShading />
        </mesh>
        <mesh geometry={icePrism} position={[-0.22, 0.28, 0.12]} scale={[0.56, 0.62, 0.56]} rotation={[0.05, 0.3, 0.08]} castShadow>
          <meshStandardMaterial color="#E0F2FE" roughness={0.26} transparent opacity={0.92} flatShading />
        </mesh>
      </group>

      <mesh geometry={icePrism} position={[0.05, 0.34, -1.36]} scale={[0.72, 0.72, 0.65]} rotation={[-0.08, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#BAE6FD" roughness={0.24} transparent opacity={0.9} flatShading />
      </mesh>

      {/* Soft Floating Snow Crystals */}
      <group ref={snowRef}>
        {ARCTIC_FLAKES.map(([x, y, z], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={0.03}>
            <meshStandardMaterial color="#FFFFFF" emissive="#E0F2FE" emissiveIntensity={0.35} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function TropicalTree({ position, scale = 1, flip = 1 }) {
  const { treeTrunk, fernLeaf, sphere } = getEnvironmentGeometries();
  const frondAngles = [0, 1.05, 2.1, 3.14, 4.2, 5.25];
  return (
    <group position={position} scale={[scale * flip, scale, scale]}>
      <mesh geometry={treeTrunk} castShadow>
        <meshStandardMaterial color="#7C4520" roughness={0.86} />
      </mesh>
      {/* Lush tropical leaf crown */}
      <mesh geometry={sphere} position={[0, 1.24, 0]} scale={[0.42, 0.24, 0.42]} castShadow>
        <meshStandardMaterial color="#16A34A" roughness={0.78} />
      </mesh>
      {frondAngles.map((a, idx) => (
        <mesh
          key={idx}
          geometry={fernLeaf}
          position={[0, 1.25, 0]}
          rotation={[1.15, a, 0]}
          scale={[1.18, 1.32, 1.0]}
          castShadow
        >
          <meshStandardMaterial color={idx % 2 === 0 ? '#22C55E' : '#15803D'} roughness={0.74} />
        </mesh>
      ))}
    </group>
  );
}

function FernCluster({ position, scale = 1 }) {
  const { fernLeaf } = getEnvironmentGeometries();
  const angles = [-0.8, -0.25, 0.3, 0.85];
  return (
    <group position={position} scale={scale}>
      {angles.map((a, idx) => (
        <mesh
          key={idx}
          geometry={fernLeaf}
          rotation={[0.85, a, 0]}
          scale={[0.85, 0.92, 0.85]}
          castShadow
        >
          <meshStandardMaterial color={idx % 2 === 0 ? '#22C55E' : '#16A34A'} roughness={0.76} />
        </mesh>
      ))}
    </group>
  );
}

export function TropicalForestHabitat() {
  const vinesRef = useRef();
  const { vineStrand, hillDome, pebble, sphere } = getEnvironmentGeometries();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!vinesRef.current) return;
    vinesRef.current.children.forEach((vine, idx) => {
      vine.rotation.z = Math.sin(t * 1.6 + idx * 1.1) * 0.1;
      vine.rotation.x = Math.cos(t * 1.2 + idx * 0.8) * 0.05;
    });
  });

  return (
    <group>
      {/* Distant Lush Rainforest Canopy Hills */}
      <mesh geometry={hillDome} position={[-2.8, -0.46, -5.8]} scale={[1.3, 1.05, 1.0]}>
        <meshStandardMaterial color="#16A34A" roughness={0.9} />
      </mesh>
      <mesh geometry={hillDome} position={[2.5, -0.44, -6.2]} scale={[1.4, 1.15, 1.0]}>
        <meshStandardMaterial color="#15803D" roughness={0.9} />
      </mesh>

      {/* Tall Tropical Canopy Trees */}
      <TropicalTree position={[-1.24, 0, -0.9]} scale={1.02} />
      <TropicalTree position={[1.24, 0, -0.94]} scale={0.94} flip={-1} />

      {/* Gently Swaying Hanging Vines */}
      <group ref={vinesRef}>
        <group position={[-1.02, 1.22, -0.78]}>
          <mesh geometry={vineStrand} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.78} />
          </mesh>
          <mesh geometry={sphere} position={[0.02, -0.32, 0.03]} scale={[0.045, 0.025, 0.025]}>
            <meshStandardMaterial color="#4ADE80" roughness={0.72} />
          </mesh>
        </group>
        <group position={[-0.78, 1.18, -0.98]}>
          <mesh geometry={vineStrand} scale={[0.9, 0.82, 0.9]} castShadow>
            <meshStandardMaterial color="#22C55E" roughness={0.78} />
          </mesh>
        </group>
        <group position={[1.0, 1.16, -0.8]}>
          <mesh geometry={vineStrand} scale={[0.95, 0.9, 0.95]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.78} />
          </mesh>
          <mesh geometry={sphere} position={[-0.02, -0.36, 0.02]} scale={[0.045, 0.025, 0.025]}>
            <meshStandardMaterial color="#4ADE80" roughness={0.72} />
          </mesh>
        </group>
        <group position={[0.76, 1.12, -1.0]}>
          <mesh geometry={vineStrand} scale={[0.85, 0.78, 0.85]} castShadow>
            <meshStandardMaterial color="#22C55E" roughness={0.78} />
          </mesh>
        </group>
      </group>

      {/* Dense Tropical Ferns, Mossy Rocks & Bright Jungle Flowers */}
      <FernCluster position={[-1.36, 0, -0.38]} scale={0.95} />
      <FernCluster position={[-0.68, 0, -1.26]} scale={1.08} />
      <FernCluster position={[0.0, 0, -1.36]} scale={1.0} />
      <FernCluster position={[0.7, 0, -1.24]} scale={1.05} />
      <FernCluster position={[1.36, 0, -0.36]} scale={0.92} />

      <mesh geometry={pebble} position={[-0.95, 0.04, -1.08]} scale={[1.15, 0.65, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#64748B" roughness={0.86} />
      </mesh>
      <mesh geometry={pebble} position={[0.95, 0.04, -1.1]} scale={[1.05, 0.6, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#475569" roughness={0.86} />
      </mesh>

      {/* Bright tropical flower blossoms rooted on stems */}
      {[
        [-0.86, 0.14, -1.16, '#FB7185'],
        [0.12, 0.12, -1.32, '#FBBF24'],
        [0.88, 0.14, -1.16, '#F472B6'],
      ].map(([x, y, z, col], idx) => (
        <FlowerBlossom key={idx} position={[x, 0, z]} height={y} color={col} scale={0.052} />
      ))}
    </group>
  );
}

export function WelcomeIslandAccents() {
  const { pebble } = getEnvironmentGeometries();
  return (
    <group>
      <GrassCluster position={[-2.2, 0, -1.75]} scale={0.95} color="#4ADE80" tipColor="#86EFAC" />
      <GrassCluster position={[2.25, 0, -1.68]} scale={0.92} color="#4ADE80" tipColor="#86EFAC" />
      <GrassCluster position={[0.1, 0, -2.55]} scale={1.0} color="#22C55E" tipColor="#86EFAC" />
      <mesh geometry={pebble} position={[-2.0, 0.04, -1.95]} scale={[1.1, 0.6, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#CBD5E1" roughness={0.85} />
      </mesh>
      <mesh geometry={pebble} position={[2.02, 0.04, -1.92]} scale={[1.0, 0.55, 0.85]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" roughness={0.85} />
      </mesh>
    </group>
  );
}

/**
 * African Savanna (Elephant): open grassland with acacia trees, watering hole & distant hills.
 */
export function AfricanSavannaHabitat() {
  const rippleRef = useRef();
  const { hillDome, pebble } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    if (!rippleRef.current) return;
    const pulse = 1 + Math.sin(clock.getElapsedTime() * 2.2) * 0.08;
    rippleRef.current.scale.set(pulse, pulse, 1);
  });

  return (
    <group>
      <mesh geometry={hillDome} position={[-2.9, -0.45, -5.8]} scale={[1.25, 1.0, 1.0]}>
        <meshStandardMaterial color="#A3E635" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[2.6, -0.48, -6.2]} scale={[1.4, 1.15, 1.0]}>
        <meshStandardMaterial color="#84CC16" roughness={0.92} />
      </mesh>

      <AcaciaTree position={[-1.26, 0, -0.92]} scale={0.98} />
      <AcaciaTree position={[1.26, 0, -0.96]} scale={0.88} flip={-1} />

      {/* Savanna Watering Hole with Shimmering Ripple */}
      <group position={[-0.95, 0.015, -0.58]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[0.52, 26]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.18} metalness={0.08} transparent opacity={0.9} />
        </mesh>
        <mesh ref={rippleRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.3, 0.39, 24]} />
          <meshStandardMaterial color="#BAE6FD" transparent opacity={0.78} roughness={0.2} />
        </mesh>
      </group>

      <mesh geometry={pebble} position={[0.96, 0.04, -1.08]} scale={[1.2, 0.65, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh geometry={pebble} position={[-0.36, 0.04, -1.3]} scale={[1.0, 0.55, 0.85]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.88} />
      </mesh>

      <GrassCluster position={[0.28, 0, -1.38]} scale={1.1} color="#65A30D" tipColor="#CA8A04" />
      <GrassCluster position={[1.38, 0, -0.28]} scale={1.05} color="#84CC16" tipColor="#EAB308" />
      <GrassCluster position={[-1.44, 0, 0.12]} scale={0.95} color="#65A30D" tipColor="#84CC16" />
    </group>
  );
}

function WoodlandTree({ position, scale = 1, isPine = false }) {
  const { treeTrunk, pineCone, sphere } = getEnvironmentGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={treeTrunk} castShadow>
        <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
      </mesh>
      {isPine ? (
        <>
          <mesh geometry={pineCone} position={[0, 0.96, 0]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.84} />
          </mesh>
          <mesh geometry={pineCone} position={[0, 1.32, 0]} scale={[0.78, 0.85, 0.78]} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.84} />
          </mesh>
        </>
      ) : (
        <>
          <mesh geometry={sphere} position={[0, 1.24, 0]} scale={[0.46, 0.36, 0.44]} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.82} />
          </mesh>
          <mesh geometry={sphere} position={[-0.22, 1.14, 0.08]} scale={[0.3, 0.26, 0.3]} castShadow>
            <meshStandardMaterial color="#22C55E" roughness={0.82} />
          </mesh>
          <mesh geometry={sphere} position={[0.2, 1.16, -0.06]} scale={[0.28, 0.24, 0.28]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.82} />
          </mesh>
        </>
      )}
    </group>
  );
}

/**
 * Temperate Woodland Forest (Fox & Squirrel): oak/pine trees, ferns & mossy stones.
 */
export function ForestHabitat() {
  const canopySwayRef = useRef();
  const { hillDome, pebble } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    if (!canopySwayRef.current) return;
    canopySwayRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.2) * 0.02;
  });

  return (
    <group>
      <mesh geometry={hillDome} position={[-2.8, -0.46, -5.8]} scale={[1.3, 1.05, 1.0]}>
        <meshStandardMaterial color="#22C55E" roughness={0.9} />
      </mesh>
      <mesh geometry={hillDome} position={[2.5, -0.44, -6.2]} scale={[1.4, 1.15, 1.0]}>
        <meshStandardMaterial color="#16A34A" roughness={0.9} />
      </mesh>

      <WoodlandTree position={[-1.24, 0, -0.9]} scale={0.98} isPine />
      <WoodlandTree position={[1.24, 0, -0.92]} scale={0.95} />
      <WoodlandTree position={[0.1, 0, -1.42]} scale={0.82} isPine />

      <group ref={canopySwayRef}>
        <FernCluster position={[-1.36, 0, -0.34]} scale={0.9} />
        <FernCluster position={[-0.58, 0, -1.28]} scale={1.0} />
        <FernCluster position={[0.64, 0, -1.26]} scale={0.95} />
        <FernCluster position={[1.36, 0, -0.32]} scale={0.88} />
      </group>

      <mesh geometry={pebble} position={[-0.92, 0.04, -1.08]} scale={[1.2, 0.65, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#64748B" map={stoneMap} roughness={0.86} />
      </mesh>
      <mesh geometry={pebble} position={[0.92, 0.04, -1.12]} scale={[1.05, 0.6, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.86} />
      </mesh>

      {[
        [-0.78, 0.12, -1.16, '#FBBF24'],
        [0.78, 0.12, -1.16, '#FB7185'],
      ].map(([x, y, z, col], idx) => (
        <FlowerBlossom key={idx} position={[x, 0, z]} height={y} color={col} scale={0.048} />
      ))}
    </group>
  );
}

/**
 * Grassland / Farm Pasture (Cow): green fields, wooden fences, hay & flowers.
 */
export function GrasslandFarmHabitat() {
  const { hillDome, fenceBeam, fencePost, cylinder } = getEnvironmentGeometries();
  const woodMap = getWoodTexture();
  return (
    <group>
      <mesh geometry={hillDome} position={[-2.9, -0.45, -5.8]} scale={[1.25, 1.0, 1.0]}>
        <meshStandardMaterial color="#84CC16" roughness={0.92} />
      </mesh>
      <mesh geometry={hillDome} position={[2.6, -0.48, -6.2]} scale={[1.35, 1.12, 1.0]}>
        <meshStandardMaterial color="#4ADE80" roughness={0.92} />
      </mesh>

      {/* Wooden Farm Fence Arc along Back */}
      {[
        { pos: [-1.06, 0.19, -1.04], rotY: 0.48 },
        { pos: [-0.38, 0.19, -1.36], rotY: 0.15 },
        { pos: [0.38, 0.19, -1.36], rotY: -0.15 },
        { pos: [1.06, 0.19, -1.04], rotY: -0.48 },
      ].map((seg, idx) => (
        <group key={idx} position={seg.pos} rotation={[0, seg.rotY, 0]}>
          <mesh geometry={fencePost} position={[-0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fencePost} position={[0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, 0.08, 0]} castShadow>
            <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, -0.05, 0]} castShadow>
            <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
          </mesh>
        </group>
      ))}

      {/* Golden Round Hay Bale */}
      <mesh
        geometry={cylinder}
        position={[-1.12, 0.18, -0.62]}
        rotation={[0, 0.4, Math.PI / 2]}
        scale={[0.18, 0.28, 0.18]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#FBBF24" roughness={0.88} />
      </mesh>

      <GrassCluster position={[1.32, 0, -0.35]} scale={1.05} color="#4ADE80" tipColor="#84CC16" />
      <GrassCluster position={[-1.38, 0, 0.12]} scale={0.95} color="#22C55E" tipColor="#84CC16" />
      <GrassCluster position={[0.02, 0, -1.46]} scale={1.0} color="#65A30D" tipColor="#A3E635" />

      {[
        [1.12, 0.12, -0.78, '#FBBF24'],
        [-0.78, 0.12, -0.96, '#FB7185'],
      ].map(([x, y, z, col], idx) => (
        <FlowerBlossom key={idx} position={[x, 0, z]} height={y} color={col} scale={0.048} />
      ))}
    </group>
  );
}
