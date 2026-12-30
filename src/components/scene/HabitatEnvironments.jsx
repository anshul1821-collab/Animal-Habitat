import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';
import {
  getBarkTexture,
  getGroundTexture,
  getHayTexture,
  getStoneTexture,
  getWaterTexture,
  getWoodTexture,
  getWovenTexture,
} from '../../utils/proceduralTextures';

export const WORLD_GROUND_Y = -0.3;

let cachedEnvGeos = null;
function getEnvironmentGeometries() {
  if (cachedEnvGeos) return cachedEnvGeos;

  const grassBlade = createTeardropTuft(0.052, 0.23, 0.42);
  const fernLeaf = createTeardropTuft(0.105, 0.34, 0.28);
  const palmFrond = createTaperedTube(
    [
      [0, 0, 0],
      [0.16, 0.14, 0],
      [0.42, 0.12, 0],
      [0.64, -0.04, 0],
    ],
    { startRadius: 0.055, endRadius: 0.012, tubularSegments: 12, radialSegments: 6 }
  );
  palmFrond.scale(1, 0.28, 2.1);

  const duneMound = createSculptedLathe(
    [
      [0.0, 0.24],
      [0.26, 0.2],
      [0.54, 0.1],
      [0.74, 0.0],
    ],
    { radialSegments: 22, curveSamples: 14, scaleX: 1.38, scaleZ: 0.72 }
  );

  // Solid rounded terrain dome-hill grounded BELOW WORLD_GROUND_Y (never a thin floating wing!)
  const ridgeHill = new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const horizonDisc = new THREE.CircleGeometry(30, 56);
  const horizonHalo = new THREE.CircleGeometry(2.5, 28);
  const horizonCore = new THREE.CircleGeometry(1.3, 28);
  const siloBody = new THREE.CylinderGeometry(0.32, 0.34, 1.35, 14);
  const siloRoof = new THREE.SphereGeometry(0.32, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);

  const mountainPeak = new THREE.ConeGeometry(1.15, 1.9, 6);
  const snowCap = new THREE.ConeGeometry(0.49, 0.78, 6);
  const mesaButte = new THREE.CylinderGeometry(0.88, 1.38, 1.05, 7);

  const kelpRibbon = createTaperedTube(
    [
      [0, 0, 0],
      [0.05, 0.22, 0.03],
      [-0.04, 0.46, -0.02],
      [0.04, 0.7, 0.02],
      [0.0, 0.92, 0],
    ],
    { startRadius: 0.044, endRadius: 0.012, tubularSegments: 16, radialSegments: 7 }
  );

  const vineStrand = createTaperedTube(
    [
      [0, 0, 0],
      [0.04, -0.2, 0.03],
      [-0.03, -0.4, 0.02],
      [0.02, -0.58, -0.02],
    ],
    { startRadius: 0.017, endRadius: 0.009, tubularSegments: 12, radialSegments: 6 }
  );

  // Naturally curved bark trunk + angled forked branch arms
  const treeTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.03, 0.38, 0.02],
      [-0.02, 0.82, -0.01],
      [0.0, 1.24, 0.0],
    ],
    { startRadius: 0.095, endRadius: 0.05, tubularSegments: 14, radialSegments: 10 }
  );
  const acaciaTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.05, 0.38, 0.02],
      [0.02, 0.78, -0.02],
      [-0.04, 1.12, 0.0],
    ],
    { startRadius: 0.09, endRadius: 0.048, tubularSegments: 14, radialSegments: 10 }
  );
  const palmTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [0.08, 0.42, 0.03],
      [0.18, 0.88, -0.02],
      [0.12, 1.38, -0.04],
    ],
    { startRadius: 0.082, endRadius: 0.048, tubularSegments: 16, radialSegments: 9 }
  );
  const branchArm = createTaperedTube(
    [
      [0, 0, 0],
      [0.16, 0.14, 0.04],
      [0.34, 0.24, 0.08],
    ],
    { startRadius: 0.038, endRadius: 0.018, tubularSegments: 10, radialSegments: 7 }
  );
  const tallNestBranch = createTaperedTube(
    [
      [0, 0, 0],
      [0.18, 0.08, 0.06],
      [0.38, 0.12, 0.12],
      [0.52, 0.14, 0.12],
    ],
    { startRadius: 0.046, endRadius: 0.022, tubularSegments: 12, radialSegments: 7 }
  );
  const dreyBowl = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.12, 0.02],
      [0.18, 0.08],
      [0.2, 0.15],
      [0.14, 0.17],
      [0.0, 0.15],
    ],
    { radialSegments: 16, curveSamples: 12 }
  );
  const fallenLog = new THREE.CylinderGeometry(0.11, 0.125, 0.72, 12);
  fallenLog.rotateZ(Math.PI / 2);
  fallenLog.rotateY(0.28);

  const rootFlare = new THREE.ConeGeometry(0.14, 0.18, 8);
  const boulder = new THREE.DodecahedronGeometry(0.16, 1);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 16);
  const sphere = new THREE.SphereGeometry(1, 12, 10);
  const leafCluster = new THREE.IcosahedronGeometry(1, 1);
  const capsule = new THREE.CapsuleGeometry(0.064, 0.38, 6, 10);
  const icePrism = new THREE.ConeGeometry(0.32, 0.92, 5);
  const pineTier = new THREE.ConeGeometry(0.42, 0.56, 8);
  const coralBranch = new THREE.CapsuleGeometry(0.04, 0.2, 5, 8);
  const fenceBeam = new THREE.BoxGeometry(0.68, 0.046, 0.04);
  const fencePost = new THREE.CylinderGeometry(0.036, 0.042, 0.38, 9);
  const twineBand = new THREE.TorusGeometry(0.185, 0.012, 8, 20);
  twineBand.rotateY(Math.PI / 2);

  const flowerStem = new THREE.CylinderGeometry(0.01, 0.013, 0.13, 7);
  const flowerPetal = new THREE.SphereGeometry(0.036, 9, 7);
  const starArm = new THREE.ConeGeometry(0.03, 0.11, 7);
  const pebbleTiny = new THREE.DodecahedronGeometry(0.042, 0);
  const fallenLeaf = new THREE.SphereGeometry(0.045, 7, 5);
  fallenLeaf.scale(1.4, 0.16, 0.85);
  const mushroomCap = new THREE.SphereGeometry(0.055, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const mushroomStem = new THREE.CylinderGeometry(0.018, 0.024, 0.07, 8);
  const rayPlane = new THREE.PlaneGeometry(0.95, 3.2);
  const bushTuft = new THREE.IcosahedronGeometry(0.22, 1);

  cachedEnvGeos = {
    grassBlade,
    fernLeaf,
    palmFrond,
    duneMound,
    ridgeHill,
    horizonDisc,
    horizonHalo,
    horizonCore,
    siloBody,
    siloRoof,
    mountainPeak,
    snowCap,
    mesaButte,
    kelpRibbon,
    vineStrand,
    treeTrunk,
    acaciaTrunk,
    palmTrunk,
    branchArm,
    tallNestBranch,
    dreyBowl,
    fallenLog,
    rootFlare,
    boulder,
    cylinder,
    sphere,
    leafCluster,
    capsule,
    icePrism,
    pineTier,
    coralBranch,
    fenceBeam,
    fencePost,
    twineBand,
    flowerStem,
    flowerPetal,
    starArm,
    pebbleTiny,
    fallenLeaf,
    mushroomCap,
    mushroomStem,
    rayPlane,
    bushTuft,
  };
  return cachedEnvGeos;
}

/**
 * Instanced scatter for ground pebbles or fallen autumn leaves (1 draw call!).
 */
function InstancedGroundScatter({ items, geometry, color = '#D97706', roughness = 0.84, castShadow = false }) {
  const meshRef = useRef();
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, roughness }), [color, roughness]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    items.forEach(([x, y, z, rx, ry, rz, sx, sy, sz], idx) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(rx, ry, rz);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [items]);

  useEffect(() => () => mat.dispose(), [mat]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, mat, items.length]}
      receiveShadow
      castShadow={castShadow}
    />
  );
}

/**
 * Shared 5-petal wildflower with yellow pollen center, stem & base leaf grounded at y=0.
 */
export function FlowerBlossom({ position = [0, 0, 0], height = 0.14, color = '#FB7185', scale = 1 }) {
  const { flowerStem, flowerPetal, grassBlade, sphere } = getEnvironmentGeometries();
  const seed = position[0] * 3.1 + position[2] * 1.7;
  return (
    <group position={[position[0], position[1], position[2]]} scale={scale}>
      <mesh geometry={flowerStem} position={[0, height * 0.48, 0]} castShadow>
        <meshStandardMaterial color="#15803D" roughness={0.78} />
      </mesh>
      <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.48, seed, 0.32]} scale={0.5}>
        <meshStandardMaterial color="#22C55E" roughness={0.8} />
      </mesh>
      <group position={[0, height, 0]}>
        {[0, 1, 2, 3, 4].map((p) => {
          const ang = (p / 5) * Math.PI * 2 + seed * 0.25;
          return (
            <mesh
              key={p}
              geometry={flowerPetal}
              position={[Math.cos(ang) * 0.034, 0, Math.sin(ang) * 0.034]}
              scale={[1.05, 0.42, 0.84]}
              rotation={[0, -ang, 0]}
              castShadow
            >
              <meshStandardMaterial color={color} roughness={0.48} />
            </mesh>
          );
        })}
        <mesh geometry={sphere} position={[0, 0.011, 0]} scale={0.025}>
          <meshStandardMaterial color="#FACC15" roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Shared lush multi-puff organic shrub cluster grounded cleanly at y=0.
 */
export function BushCluster({ position = [0, 0, 0], scale = 1, tint = '#2F6F38', highlight = '#4A8B45' }) {
  const { bushTuft } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={bushTuft} position={[0, 0.14, 0]} scale={[1.0, 0.72, 0.9]} castShadow receiveShadow flatShading>
        <meshStandardMaterial color={tint} roughness={0.88} />
      </mesh>
      <mesh geometry={bushTuft} position={[-0.14, 0.11, 0.06]} scale={[0.72, 0.58, 0.7]} castShadow receiveShadow flatShading>
        <meshStandardMaterial color={highlight} roughness={0.88} />
      </mesh>
      <mesh geometry={bushTuft} position={[0.15, 0.11, 0.04]} scale={[0.76, 0.6, 0.72]} castShadow receiveShadow flatShading>
        <meshStandardMaterial color={highlight} roughness={0.88} />
      </mesh>
    </group>
  );
}

/**
 * Ground-anchored swaying grass cluster (rotates around its OWN root, never world origin!).
 */
export function GrassCluster({ position, scale = 1, color = '#5D8F29', tipColor = '#8AB045', swayPhase = 0 }) {
  const { grassBlade } = getEnvironmentGeometries();
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.6 + swayPhase) * 0.045;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.08, 0, 0.12]} castShadow>
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <mesh geometry={grassBlade} position={[-0.045, 0, 0.02]} rotation={[-0.12, 0.4, 0.28]} scale={0.82} castShadow>
        <meshStandardMaterial color={tipColor} roughness={0.86} />
      </mesh>
      <mesh geometry={grassBlade} position={[0.048, 0, -0.02]} rotation={[0.12, -0.32, -0.26]} scale={0.88} castShadow>
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
    </group>
  );
}

function FernCluster({ position, scale = 1, tintA = '#2D7B46', tintB = '#3F9656', swayPhase = 0 }) {
  const { fernLeaf } = getEnvironmentGeometries();
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.3 + swayPhase) * 0.032;
  });
  const angles = [-0.85, -0.25, 0.32, 0.88];
  return (
    <group ref={ref} position={position} scale={scale}>
      {angles.map((a, idx) => (
        <mesh key={idx} geometry={fernLeaf} rotation={[0.88, a, 0]} scale={[0.82, 0.9, 0.82]} castShadow>
          <meshStandardMaterial color={idx % 2 === 0 ? tintA : tintB} roughness={0.82} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Individually proportioned African Umbrella Acacia Tree:
 * Curved bark trunk + 3 forked tapering branches + 6 airy small foliage tufts
 * (replaces the old giant flat green pancake!).
 */
export function AcaciaTree({ position, scale = 1, flip = 1 }) {
  const { acaciaTrunk, rootFlare, branchArm, leafCluster } = getEnvironmentGeometries();
  const barkMap = getBarkTexture();
  return (
    <group position={position} scale={[scale * flip, scale, scale]}>
      <mesh geometry={rootFlare} position={[0, 0.08, 0]} castShadow>
        <meshStandardMaterial color="#5C3A21" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={acaciaTrunk} castShadow>
        <meshStandardMaterial color="#7C4E28" map={barkMap} roughness={0.9} />
      </mesh>
      {/* 3 Visible Forked Branches reaching outward into umbrella crown */}
      <mesh geometry={branchArm} position={[0.01, 0.86, 0]} rotation={[0.08, 0.2, 0.28]} castShadow>
        <meshStandardMaterial color="#7C4E28" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={branchArm} position={[-0.02, 0.94, 0.01]} rotation={[-0.1, 2.5, 0.36]} scale={0.95} castShadow>
        <meshStandardMaterial color="#7C4E28" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={branchArm} position={[-0.03, 0.98, -0.02]} rotation={[0.16, -1.6, 0.22]} scale={0.8} castShadow>
        <meshStandardMaterial color="#6D4422" map={barkMap} roughness={0.9} />
      </mesh>
      {/* Airy layered umbrella foliage sub-clusters (sky peeks cleanly underneath & around!) */}
      <mesh geometry={leafCluster} position={[-0.04, 1.24, 0.0]} scale={[0.36, 0.12, 0.28]} castShadow flatShading>
        <meshStandardMaterial color="#4D7524" roughness={0.88} />
      </mesh>
      <mesh geometry={leafCluster} position={[0.32, 1.18, 0.06]} scale={[0.26, 0.1, 0.22]} castShadow flatShading>
        <meshStandardMaterial color="#668C2E" roughness={0.88} />
      </mesh>
      <mesh geometry={leafCluster} position={[-0.3, 1.22, 0.02]} scale={[0.27, 0.1, 0.23]} castShadow flatShading>
        <meshStandardMaterial color="#5E852A" roughness={0.88} />
      </mesh>
      <mesh geometry={leafCluster} position={[0.08, 1.32, -0.14]} scale={[0.25, 0.09, 0.21]} castShadow flatShading>
        <meshStandardMaterial color="#789D36" roughness={0.86} />
      </mesh>
      <mesh geometry={leafCluster} position={[-0.14, 1.31, 0.12]} scale={[0.22, 0.08, 0.19]} castShadow flatShading>
        <meshStandardMaterial color="#789D36" roughness={0.86} />
      </mesh>
    </group>
  );
}

/**
 * Individual Woodland Oak (with visible forked branches + asymmetric leafy crown) or Layered Pine.
 */
export function WoodlandTree({
  position,
  scale = 1,
  isPine = false,
  leafTone = '#2E7D3F',
  accentTone = '#489A54',
  darkTone = '#215F2F',
}) {
  const { treeTrunk, rootFlare, branchArm, pineTier, leafCluster } = getEnvironmentGeometries();
  const barkMap = getBarkTexture();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={rootFlare} position={[0, 0.08, 0]} castShadow>
        <meshStandardMaterial color="#543219" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={treeTrunk} castShadow>
        <meshStandardMaterial color="#704422" map={barkMap} roughness={0.9} />
      </mesh>
      {isPine ? (
        <>
          <mesh geometry={pineTier} position={[0, 0.68, 0]} rotation={[0, 0.2, 0]} scale={[1.05, 0.92, 1.05]} castShadow flatShading>
            <meshStandardMaterial color={darkTone} roughness={0.88} />
          </mesh>
          <mesh geometry={pineTier} position={[0, 0.96, 0]} rotation={[0, 0.85, 0]} scale={[0.84, 0.88, 0.84]} castShadow flatShading>
            <meshStandardMaterial color={leafTone} roughness={0.86} />
          </mesh>
          <mesh geometry={pineTier} position={[0, 1.24, 0]} rotation={[0, 1.4, 0]} scale={[0.64, 0.85, 0.64]} castShadow flatShading>
            <meshStandardMaterial color={accentTone} roughness={0.86} />
          </mesh>
          <mesh geometry={pineTier} position={[0, 1.48, 0]} rotation={[0, 0.5, 0]} scale={[0.42, 0.8, 0.42]} castShadow flatShading>
            <meshStandardMaterial color={accentTone} roughness={0.84} />
          </mesh>
        </>
      ) : (
        <>
          <mesh geometry={branchArm} position={[0, 0.86, 0]} rotation={[0.05, 0.3, 0.42]} scale={0.76} castShadow>
            <meshStandardMaterial color="#704422" map={barkMap} roughness={0.9} />
          </mesh>
          <mesh geometry={branchArm} position={[0, 0.92, 0]} rotation={[0.08, 2.8, 0.48]} scale={0.7} castShadow>
            <meshStandardMaterial color="#704422" map={barkMap} roughness={0.9} />
          </mesh>
          {/* Multi-cluster rounded oak crown */}
          <mesh geometry={leafCluster} position={[0, 1.24, 0]} scale={[0.31, 0.25, 0.29]} castShadow flatShading>
            <meshStandardMaterial color={leafTone} roughness={0.86} />
          </mesh>
          <mesh geometry={leafCluster} position={[0.24, 1.15, 0.06]} scale={[0.22, 0.19, 0.21]} castShadow flatShading>
            <meshStandardMaterial color={accentTone} roughness={0.86} />
          </mesh>
          <mesh geometry={leafCluster} position={[-0.23, 1.16, -0.05]} scale={[0.23, 0.2, 0.21]} castShadow flatShading>
            <meshStandardMaterial color={darkTone} roughness={0.86} />
          </mesh>
          <mesh geometry={leafCluster} position={[0.06, 1.42, 0.04]} scale={[0.22, 0.18, 0.2]} castShadow flatShading>
            <meshStandardMaterial color={accentTone} roughness={0.84} />
          </mesh>
          <mesh geometry={leafCluster} position={[-0.1, 1.38, -0.08]} scale={[0.19, 0.16, 0.18]} castShadow flatShading>
            <meshStandardMaterial color={leafTone} roughness={0.86} />
          </mesh>
        </>
      )}
    </group>
  );
}

/**
 * Individual Slender Tropical Palm with naturally drooping curved fronds.
 */
export function TropicalTree({ position, scale = 1, flip = 1 }) {
  const { palmTrunk, rootFlare, palmFrond, leafCluster } = getEnvironmentGeometries();
  const barkMap = getBarkTexture();
  const frondAngles = [0, 0.9, 1.85, 2.8, 3.75, 4.7, 5.55];
  return (
    <group position={position} scale={[scale * flip, scale, scale]}>
      <mesh geometry={rootFlare} position={[0, 0.08, 0]} castShadow>
        <meshStandardMaterial color="#5C3A21" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={palmTrunk} castShadow>
        <meshStandardMaterial color="#8A5A32" map={barkMap} roughness={0.88} />
      </mesh>
      <group position={[0.12, 1.36, -0.04]}>
        <mesh geometry={leafCluster} scale={[0.11, 0.09, 0.11]}>
          <meshStandardMaterial color="#5C3A21" roughness={0.85} />
        </mesh>
        {frondAngles.map((a, idx) => (
          <mesh
            key={idx}
            geometry={palmFrond}
            rotation={[0.06, a, -0.14 - (idx % 2) * 0.12]}
            scale={idx % 2 === 0 ? 0.88 : 0.74}
            castShadow
          >
            <meshStandardMaterial color={idx % 2 === 0 ? '#2D8A4E' : '#3CA35E'} roughness={0.78} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Continuous ground plane stretching past the fog horizon + solid grounded rolling hills.
 * Guarantees NO habitat or stage ever floats in an empty void.
 */
export function PanoramaFloor({ color = '#79BF61', innerRingColor = null, roughness = 0.94 }) {
  const { horizonDisc } = getEnvironmentGeometries();
  return (
    <group>
      <mesh
        geometry={horizonDisc}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, WORLD_GROUND_Y, 0]}
        receiveShadow
      >
        <meshStandardMaterial color={color} roughness={roughness} />
      </mesh>
      {innerRingColor && (
        <mesh
          geometry={horizonDisc}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, WORLD_GROUND_Y + 0.008, 0]}
          scale={[0.26, 0.26, 1]}
          receiveShadow
        >
          <meshStandardMaterial color={innerRingColor} roughness={roughness - 0.02} />
        </mesh>
      )}
    </group>
  );
}

function GroundedHill({ x = 0, z = -9, sx = 4.6, sy = 1.6, sz = 3.2, color = '#67AE5C', flatShading = false }) {
  const { ridgeHill } = getEnvironmentGeometries();
  return (
    <mesh
      geometry={ridgeHill}
      position={[x, WORLD_GROUND_Y - sy * 0.14, z]}
      scale={[sx, sy, sz]}
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={0.94} flatShading={flatShading} />
    </mesh>
  );
}

function GroundedMesa({ x = 0, z = -12, sx = 1.8, sy = 1.2, sz = 1.0, color = '#C87E49' }) {
  const { mesaButte } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  return (
    <mesh
      geometry={mesaButte}
      position={[x, WORLD_GROUND_Y + sy * 0.42, z]}
      scale={[sx, sy, sz]}
    >
      <meshStandardMaterial color={color} map={stoneMap} roughness={0.92} flatShading />
    </mesh>
  );
}

function GroundedPeak({ x = 0, z = -12, sx = 1.5, sy = 1.8, rockColor = '#8FB4D1', snowColor = '#F1F7FC' }) {
  const { mountainPeak, snowCap } = getEnvironmentGeometries();
  return (
    <group position={[x, WORLD_GROUND_Y + sy * 0.84, z]}>
      <mesh geometry={mountainPeak} scale={[sx, sy, sx * 0.72]}>
        <meshStandardMaterial color={rockColor} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={snowCap} position={[0, sy * 0.57, 0]} scale={[sx, sy, sx * 0.72]}>
        <meshStandardMaterial color={snowColor} roughness={0.84} flatShading />
      </mesh>
    </group>
  );
}

export function HorizonSun({ position = [5.2, 4.0, -15.5], coreColor = '#FEF08A', haloColor = '#FEF9C3', scale = 1 }) {
  const { horizonCore, horizonHalo } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={horizonCore}>
        <meshBasicMaterial color={coreColor} transparent opacity={0.95} fog={false} depthWrite={false} />
      </mesh>
      <mesh geometry={horizonHalo} position={[0, 0, -0.05]}>
        <meshBasicMaterial color={haloColor} transparent opacity={0.34} fog={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

/**
 * Soft, neutral sunlit horizon used when guessing (Activity 1) or in Food/Wild-or-Domestic/Quiz
 * so the stage looks warm and complete without spoiling the habitat answer.
 */
export function NeutralPanoramaBackdrop({ envType = null }) {
  if (envType === 'savanna-water') {
    return (
      <group>
        <PanoramaFloor color="#C2B565" innerRingColor="#B8A954" />
        <HorizonSun position={[4.8, 3.8, -15.5]} coreColor="#FDE68A" haloColor="#FEF3C7" />
        <GroundedHill x={-6.4} z={-8.8} sx={5.4} sy={1.5} sz={3.0} color="#B5A456" />
        <GroundedHill x={6.2} z={-9.2} sx={5.8} sy={1.65} sz={3.2} color="#9C9B48" />
        <GroundedHill x={0.4} z={-13.2} sx={7.4} sy={1.35} sz={3.4} color="#C4B669" />
        <GroundedMesa x={-3.4} z={-12.4} sx={1.7} sy={1.35} sz={1.0} color="#B89B6A" />
        <AcaciaTree position={[-4.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.15} />
        <AcaciaTree position={[4.6, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.08} flip={-1} />
        <AcaciaTree position={[-8.2, WORLD_GROUND_Y - 0.02, -6.2]} scale={1.25} />
        <AcaciaTree position={[7.8, WORLD_GROUND_Y - 0.02, -6.4]} scale={1.2} flip={-1} />
      </group>
    );
  }
  if (envType === 'forest-woods') {
    return (
      <group>
        <PanoramaFloor color="#4C8245" innerRingColor="#568E4D" />
        <HorizonSun position={[-4.6, 4.1, -15.5]} coreColor="#FEF08A" haloColor="#DCFCE7" scale={0.92} />
        <GroundedHill x={-6.0} z={-8.4} sx={5.2} sy={2.0} sz={3.2} color="#3A7D44" />
        <GroundedHill x={5.8} z={-8.8} sx={5.6} sy={2.15} sz={3.4} color="#2D6A38" />
        <GroundedHill x={0.0} z={-12.6} sx={7.6} sy={1.85} sz={3.4} color="#4A8E4E" />
        <WoodlandTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.6]} scale={1.25} isPine />
        <WoodlandTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.4]} scale={1.35} />
        <WoodlandTree position={[4.2, WORLD_GROUND_Y - 0.02, -4.8]} scale={1.2} />
        <WoodlandTree position={[6.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.38} isPine />
        <WoodlandTree position={[-2.4, WORLD_GROUND_Y - 0.02, -7.8]} scale={1.28} />
        <WoodlandTree position={[2.8, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.32} isPine />
      </group>
    );
  }
  if (envType) {
    // Activity 2 meadow / rocky / farm-pasture backdrop
    const isFarm = envType === 'farm-pasture';
    return (
      <group>
        <PanoramaFloor color={isFarm ? '#73B85A' : '#7EC96D'} innerRingColor={isFarm ? '#6EB052' : '#73BE60'} />
        <HorizonSun position={[5.2, 4.0, -15.5]} scale={0.95} />
        <GroundedHill x={-6.2} z={-8.6} sx={5.6} sy={1.9} sz={3.2} color="#5BA854" />
        <GroundedHill x={6.0} z={-9.0} sx={5.8} sy={2.05} sz={3.4} color="#4A9948" />
        <GroundedHill x={0.0} z={-12.8} sx={7.6} sy={1.7} sz={3.2} color="#6AB862" />
        <WoodlandTree position={[-4.6, WORLD_GROUND_Y - 0.02, -5.0]} scale={1.18} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
        <WoodlandTree position={[4.8, WORLD_GROUND_Y - 0.02, -5.2]} scale={1.12} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
        <WoodlandTree position={[-7.6, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.26} isPine />
        <WoodlandTree position={[7.6, WORLD_GROUND_Y - 0.02, -6.0]} scale={1.22} />
      </group>
    );
  }
  // Neutral calm pastel diorama horizon for guessing & non-habitat quizzes
  return (
    <group>
      <PanoramaFloor color="#DCEBC9" innerRingColor="#D2E4BC" />
      <HorizonSun position={[5.0, 4.1, -15.8]} coreColor="#FEF9C3" haloColor="#E0F2FE" scale={0.9} />
      <GroundedHill x={-6.4} z={-9.2} sx={5.8} sy={1.7} sz={3.4} color="#C3DDB2" />
      <GroundedHill x={6.2} z={-9.6} sx={6.0} sy={1.85} sz={3.5} color="#B5D4A5" />
      <GroundedHill x={0.2} z={-13.4} sx={8.0} sy={1.55} sz={3.6} color="#CBE2BE" />
      <GroundedHill x={-9.2} z={-7.8} sx={4.6} sy={1.35} sz={3.0} color="#B9D6A9" />
      <GroundedHill x={9.2} z={-8.0} sx={4.8} sy={1.45} sz={3.0} color="#B9D6A9" />
    </group>
  );
}

/* ================= 1 & 8. GRASSLAND: LION (SAVANNA) vs HORSE (GREEN MEADOW) ================= */

function LionSavannaHabitat() {
  const { boulder, pebbleTiny } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  const pebbleItems = useMemo(
    () => [
      [-1.12, 0.015, -0.68, 0.2, 0.6, 0.1, 1.1, 0.55, 0.9],
      [-0.75, 0.012, -1.2, 0.1, 1.3, 0.2, 0.9, 0.5, 0.8],
      [0.84, 0.014, -1.06, 0.2, 2.2, 0.1, 1.0, 0.52, 0.85],
      [1.24, 0.012, -0.45, 0.3, 0.9, 0.1, 0.8, 0.45, 0.75],
      [0.42, 0.01, -1.32, 0.1, 0.3, 0.2, 0.7, 0.42, 0.68],
      [-0.38, 0.01, -1.26, 0.2, 1.8, 0.1, 0.8, 0.48, 0.7],
    ],
    []
  );

  return (
    <group>
      {/* Continuous golden savanna plains stretching smoothly to horizon */}
      <PanoramaFloor color="#C9B45A" innerRingColor="#BEAA50" />
      <HorizonSun position={[5.4, 3.85, -15.6]} coreColor="#FDE68A" haloColor="#FEF3C7" scale={1.12} />

      {/* Grounded rolling savanna foothills & distant ochre mesas */}
      <GroundedHill x={-6.6} z={-8.8} sx={5.8} sy={1.55} sz={3.2} color="#B8A24E" />
      <GroundedHill x={6.4} z={-9.2} sx={6.2} sy={1.7} sz={3.4} color="#A69944" />
      <GroundedHill x={0.2} z={-13.2} sx={7.8} sy={1.35} sz={3.4} color="#C4B062" />
      <GroundedHill x={-10.2} z={-6.2} sx={4.2} sy={1.25} sz={3.0} color="#AD9B4B" />
      <GroundedHill x={10.2} z={-6.4} sx={4.4} sy={1.3} sz={3.0} color="#9F9245" />
      <GroundedMesa x={-3.2} z={-12.2} sx={2.0} sy={1.5} sz={1.0} color="#C09A66" />
      <GroundedMesa x={3.8} z={-13.0} sx={1.7} sy={1.15} sz={0.95} color="#B18B5B" />

      {/* Midground panorama Acacia grove (flanking sides, open sky behind Lion's mane!) */}
      <AcaciaTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.4]} scale={1.18} />
      <AcaciaTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.32} flip={-1} />
      <AcaciaTree position={[4.1, WORLD_GROUND_Y - 0.02, -4.8]} scale={1.15} flip={-1} />
      <AcaciaTree position={[7.0, WORLD_GROUND_Y - 0.02, -6.0]} scale={1.3} />
      <AcaciaTree position={[-2.9, WORLD_GROUND_Y - 0.02, -7.8]} scale={1.25} />
      <AcaciaTree position={[3.1, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.18} flip={-1} />
      <mesh geometry={boulder} position={[-3.4, WORLD_GROUND_Y + 0.08, -3.5]} scale={[2.4, 1.15, 1.6]} receiveShadow>
        <meshStandardMaterial color="#9E8F7B" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[3.6, WORLD_GROUND_Y + 0.06, -3.8]} scale={[2.0, 0.95, 1.4]} receiveShadow>
        <meshStandardMaterial color="#8A7C6A" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <BushCluster position={[-3.9, WORLD_GROUND_Y, -3.0]} scale={1.15} tint="#6B7E2D" highlight="#8A9C3F" />
      <BushCluster position={[3.8, WORLD_GROUND_Y, -3.2]} scale={1.08} tint="#6B7E2D" highlight="#8A9C3F" />

      {/* On-platform Acacia accents, kopje stones & swaying savanna grass */}
      <AcaciaTree position={[-1.44, 0, -0.92]} scale={0.86} />
      <AcaciaTree position={[1.42, 0, -0.96]} scale={0.78} flip={-1} />

      <mesh geometry={boulder} position={[-1.08, 0.055, -1.06]} scale={[1.55, 0.72, 1.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#9E8F7B" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[1.08, 0.045, -1.1]} scale={[1.3, 0.62, 1.0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8A7C6A" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <BushCluster position={[-1.32, 0, -0.68]} scale={0.7} tint="#6B7E2D" highlight="#8A9C3F" />
      <BushCluster position={[1.32, 0, -0.76]} scale={0.62} tint="#6B7E2D" highlight="#8A9C3F" />

      <GrassCluster position={[-1.46, 0, -0.25]} scale={0.95} color="#7A8F2A" tipColor="#C4A63B" swayPhase={0.2} />
      <GrassCluster position={[-0.78, 0, -1.24]} scale={1.08} color="#8B9E34" tipColor="#D1AE41" swayPhase={1.1} />
      <GrassCluster position={[0.04, 0, -1.38]} scale={0.9} color="#7A8F2A" tipColor="#B79E38" swayPhase={2.2} />
      <GrassCluster position={[0.78, 0, -1.22]} scale={1.02} color="#8B9E34" tipColor="#C4A63B" swayPhase={3.1} />
      <GrassCluster position={[1.42, 0, -0.26]} scale={0.96} color="#7A8F2A" tipColor="#D1AE41" swayPhase={4.0} />
      <InstancedGroundScatter items={pebbleItems} geometry={pebbleTiny} color="#9E8F7B" roughness={0.9} />
    </group>
  );
}

function HorseMeadowHabitat() {
  const { boulder, fenceBeam, fencePost } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  const woodMap = getWoodTexture();

  return (
    <group>
      {/* Continuous sunlit emerald meadow floor + soft rolling hills */}
      <PanoramaFloor color="#7CC464" innerRingColor="#70B858" />
      <HorizonSun position={[-4.8, 4.0, -15.6]} scale={1.0} />

      <GroundedHill x={-6.4} z={-8.8} sx={5.8} sy={2.05} sz={3.4} color="#61AB56" />
      <GroundedHill x={6.2} z={-9.0} sx={6.0} sy={2.15} sz={3.5} color="#4F9948" />
      <GroundedHill x={0.2} z={-12.6} sx={7.8} sy={1.85} sz={3.4} color="#72B864" />
      <GroundedHill x={-10.0} z={-6.2} sx={4.2} sy={1.5} sz={3.0} color="#5BA450" />
      <GroundedHill x={10.0} z={-6.4} sx={4.4} sy={1.55} sz={3.0} color="#539D49" />

      {/* Panoramic paddock fence & scattered distant meadow oaks */}
      <WoodlandTree position={[-4.6, WORLD_GROUND_Y - 0.02, -4.8]} scale={1.2} leafTone="#3C8D47" accentTone="#5EB363" darkTone="#296633" />
      <WoodlandTree position={[-7.2, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.32} leafTone="#357F41" accentTone="#57A85C" darkTone="#245C2E" />
      <WoodlandTree position={[4.5, WORLD_GROUND_Y - 0.02, -5.0]} scale={1.16} leafTone="#3C8D47" accentTone="#5EB363" darkTone="#296633" />
      <WoodlandTree position={[7.4, WORLD_GROUND_Y - 0.02, -6.2]} scale={1.28} leafTone="#357F41" accentTone="#57A85C" darkTone="#245C2E" />
      <WoodlandTree position={[-2.8, WORLD_GROUND_Y - 0.02, -8.0]} scale={1.24} leafTone="#3C8D47" accentTone="#5EB363" darkTone="#296633" />
      {[
        { pos: [-3.4, WORLD_GROUND_Y + 0.24, -3.9], rotY: 0.22 },
        { pos: [-2.4, WORLD_GROUND_Y + 0.24, -4.15], rotY: 0.14 },
        { pos: [2.5, WORLD_GROUND_Y + 0.24, -4.1], rotY: -0.15 },
        { pos: [3.5, WORLD_GROUND_Y + 0.24, -3.85], rotY: -0.25 },
      ].map((seg, idx) => (
        <group key={idx} position={seg.pos} rotation={[0, seg.rotY, 0]} scale={1.45}>
          <mesh geometry={fencePost} position={[-0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
          </mesh>
          <mesh geometry={fencePost} position={[0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, 0.08, 0]} castShadow>
            <meshStandardMaterial color="#A87446" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, -0.05, 0]} castShadow>
            <meshStandardMaterial color="#A87446" map={woodMap} roughness={0.86} />
          </mesh>
        </group>
      ))}
      <BushCluster position={[-4.0, WORLD_GROUND_Y, -3.4]} scale={1.1} tint="#357F41" highlight="#55AA5A" />
      <BushCluster position={[4.1, WORLD_GROUND_Y, -3.5]} scale={1.08} tint="#357F41" highlight="#55AA5A" />

      {/* On-platform oaks, fence, grass & wildflowers */}
      <WoodlandTree position={[-1.4, 0, -0.92]} scale={0.88} leafTone="#3C8D47" accentTone="#5EB363" darkTone="#296633" />
      <WoodlandTree position={[1.42, 0, -0.96]} scale={0.8} leafTone="#3C8D47" accentTone="#5EB363" darkTone="#296633" />
      <group position={[-0.45, 0.19, -1.36]} rotation={[0, 0.12, 0]}>
        <mesh geometry={fencePost} position={[-0.32, 0, 0]} castShadow>
          <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
        </mesh>
        <mesh geometry={fencePost} position={[0.32, 0, 0]} castShadow>
          <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, 0.08, 0]} castShadow>
          <meshStandardMaterial color="#A87446" map={woodMap} roughness={0.86} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, -0.05, 0]} castShadow>
          <meshStandardMaterial color="#A87446" map={woodMap} roughness={0.86} />
        </mesh>
      </group>
      <BushCluster position={[1.18, 0, -0.96]} scale={0.68} tint="#357F41" highlight="#55AA5A" />
      <mesh geometry={boulder} position={[-1.08, 0.045, -1.14]} scale={[1.1, 0.56, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#9CA3AF" map={stoneMap} roughness={0.88} flatShading />
      </mesh>

      <GrassCluster position={[-1.36, 0, -0.25]} scale={0.96} color="#4B9B4A" tipColor="#7ED06D" swayPhase={0.5} />
      <GrassCluster position={[0.35, 0, -1.34]} scale={1.0} color="#4B9B4A" tipColor="#7ED06D" swayPhase={1.8} />
      <GrassCluster position={[1.38, 0, -0.22]} scale={0.94} color="#3D8A3E" tipColor="#6EBE5F" swayPhase={2.9} />
      {[
        [-0.95, 0, -0.82, '#FACC15', 0.13],
        [-0.62, 0, -1.24, '#FB7185', 0.14],
        [0.72, 0, -1.18, '#F8FAFC', 0.13],
        [1.06, 0, -0.58, '#FACC15', 0.14],
      ].map(([x, y, z, col, h], i) => (
        <FlowerBlossom key={i} position={[x, y, z]} height={h} color={col} />
      ))}
    </group>
  );
}

export function GrasslandHabitat({ animalId = 'lion' }) {
  if (animalId === 'horse') return <HorseMeadowHabitat />;
  return <LionSavannaHabitat />;
}

/* ================= 2. DESERT (CAMEL) ================= */

function SaguaroCactus({ position, scale = 1, rotationY = 0 }) {
  const { capsule, sphere } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <mesh geometry={capsule} position={[0, 0.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3B7D44" roughness={0.82} />
      </mesh>
      <mesh geometry={capsule} position={[-0.11, 0.3, 0]} scale={[0.7, 0.52, 0.7]} rotation={[0, 0, 0.55]} castShadow>
        <meshStandardMaterial color="#316A39" roughness={0.82} />
      </mesh>
      <mesh geometry={capsule} position={[-0.17, 0.42, 0]} scale={[0.68, 0.42, 0.68]} castShadow>
        <meshStandardMaterial color="#3B7D44" roughness={0.82} />
      </mesh>
      <mesh geometry={capsule} position={[0.11, 0.23, 0]} scale={[0.7, 0.48, 0.7]} rotation={[0, 0, -0.55]} castShadow>
        <meshStandardMaterial color="#316A39" roughness={0.82} />
      </mesh>
      <mesh geometry={capsule} position={[0.17, 0.34, 0]} scale={[0.65, 0.4, 0.65]} castShadow>
        <meshStandardMaterial color="#3B7D44" roughness={0.82} />
      </mesh>
      <mesh geometry={sphere} position={[0, 0.52, 0]} scale={0.044}>
        <meshStandardMaterial color="#E06D7E" roughness={0.55} />
      </mesh>
      <mesh geometry={sphere} position={[0, 0.54, 0]} scale={0.02}>
        <meshStandardMaterial color="#FACC15" roughness={0.45} />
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
        <mesh key={idx} geometry={fernLeaf} rotation={[0.78, a, 0]} scale={0.56} castShadow>
          <meshStandardMaterial color={idx % 2 === 0 ? '#5F7E3D' : '#739149'} roughness={0.8} />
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
  const { duneMound, ridgeHill, mesaButte, boulder, sphere, pebbleTiny } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  const groundMap = getGroundTexture();

  const desertPebbles = useMemo(
    () => [
      [-1.08, 0.015, -0.42, 0.2, 0.5, 0.1, 1.2, 0.55, 0.9],
      [-0.48, 0.012, -1.2, 0.1, 1.7, 0.2, 0.9, 0.5, 0.8],
      [0.45, 0.014, -1.16, 0.3, 0.8, 0.1, 1.0, 0.52, 0.88],
      [1.15, 0.012, -0.35, 0.1, 2.4, 0.2, 0.85, 0.45, 0.75],
      [0.05, 0.01, -1.36, 0.2, 0.2, 0.1, 0.75, 0.42, 0.7],
    ],
    []
  );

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
      {/* Continuous golden desert sand sea stretching smoothly to warm fog horizon */}
      <PanoramaFloor color="#EDC882" innerRingColor="#E5BB6C" />
      <HorizonSun position={[-4.9, 3.8, -15.4]} coreColor="#FEF08A" haloColor="#FDE68A" scale={1.16} />

      {/* Layered sweeping SOLID sand dunes encircling the panorama (NO floating wings!) */}
      <GroundedHill x={-6.4} z={-7.8} sx={6.2} sy={1.75} sz={3.6} color="#E6B662" />
      <GroundedHill x={6.4} z={-8.2} sx={6.4} sy={1.9} sz={3.8} color="#DDA64D" />
      <GroundedHill x={-1.0} z={-11.8} sx={8.2} sy={1.65} sz={4.0} color="#EBC06F" />
      <GroundedHill x={-10.2} z={-5.8} sx={4.6} sy={1.45} sz={3.4} color="#DAA24A" />
      <GroundedHill x={10.2} z={-6.0} sx={4.8} sy={1.55} sz={3.4} color="#D49842" />

      {/* Grounded terracotta desert mesas seated deep into the dunes */}
      <GroundedMesa x={-3.6} z={-11.4} sx={2.25} sy={1.75} sz={1.1} color="#CC7F48" />
      <GroundedMesa x={3.8} z={-12.2} sx={1.95} sy={1.45} sz={1.0} color="#BA6F3D" />
      <GroundedMesa x={-0.2} z={-14.2} sx={1.65} sy={1.1} sz={0.95} color="#D48B56" />

      {/* Distant desert oasis pool & date palms off on right midground */}
      <group position={[4.6, WORLD_GROUND_Y + 0.015, -5.2]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.85, 1]}>
          <circleGeometry args={[1.05, 24]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.22} />
        </mesh>
        <TropicalTree position={[0.92, -0.02, -0.35]} scale={1.15} />
        <TropicalTree position={[-0.78, -0.02, -0.62]} scale={0.96} flip={-1} />
      </group>

      {/* Midground panorama cacti & red sandstone outcrops */}
      <SaguaroCactus position={[-4.2, WORLD_GROUND_Y - 0.02, -3.6]} scale={1.75} rotationY={0.4} />
      <SaguaroCactus position={[-6.0, WORLD_GROUND_Y - 0.02, -4.8]} scale={2.0} rotationY={-0.2} />
      <SaguaroCactus position={[7.2, WORLD_GROUND_Y - 0.02, -5.4]} scale={1.85} rotationY={0.25} />
      <mesh geometry={boulder} position={[-3.3, WORLD_GROUND_Y + 0.14, -3.4]} scale={[2.6, 1.35, 1.8]} receiveShadow>
        <meshStandardMaterial color="#C2743D" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[3.2, WORLD_GROUND_Y + 0.1, -3.6]} scale={[2.2, 1.1, 1.5]} receiveShadow>
        <meshStandardMaterial color="#AD6333" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <DesertAgave position={[-2.6, WORLD_GROUND_Y, -3.2]} scale={1.15} />
      <DesertAgave position={[2.8, WORLD_GROUND_Y, -3.3]} scale={1.08} />

      {/* On-platform sculpted dunes, sandstone outcrops, cacti & desert agave */}
      <mesh geometry={duneMound} position={[-0.82, -0.02, -0.96]} rotation={[0, 0.32, 0]} receiveShadow>
        <meshStandardMaterial color="#EFC97D" map={groundMap} roughness={0.92} />
      </mesh>
      <mesh geometry={duneMound} position={[0.78, -0.02, -1.04]} rotation={[0, -0.38, 0]} scale={[0.92, 0.84, 0.9]} receiveShadow>
        <meshStandardMaterial color="#E5BA69" map={groundMap} roughness={0.92} />
      </mesh>
      <mesh geometry={boulder} position={[-1.12, 0.06, -0.98]} scale={[1.65, 0.88, 1.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#C2743D" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[1.05, 0.05, -1.12]} scale={[1.38, 0.72, 0.96]} castShadow receiveShadow>
        <meshStandardMaterial color="#AD6333" map={stoneMap} roughness={0.9} flatShading />
      </mesh>

      <SaguaroCactus position={[-1.36, 0, -0.78]} scale={1.12} rotationY={0.25} />
      <SaguaroCactus position={[1.34, 0, -0.84]} scale={0.92} rotationY={-0.3} />

      <DesertAgave position={[-0.48, 0, -1.32]} scale={0.82} />
      <DesertAgave position={[0.56, 0, -1.26]} scale={0.74} />
      <InstancedGroundScatter items={desertPebbles} geometry={pebbleTiny} color="#B56E3E" roughness={0.9} />

      <group ref={motesRef}>
        {DESERT_MOTES.map(([x, y, z], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={0.022}>
            <meshStandardMaterial color="#FEF3C7" emissive="#FDE047" emissiveIntensity={0.42} transparent opacity={0.72} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ================= 3. OCEAN (DOLPHIN) ================= */

const OCEAN_BUBBLES = [
  [-0.95, 0.45, -0.45, 0.052, 1.3, 0.2],
  [0.92, 0.65, -0.35, 0.044, 1.5, 1.1],
  [-0.55, 0.95, -0.78, 0.058, 1.1, 2.0],
  [0.62, 1.05, -0.72, 0.04, 1.4, 2.8],
  [-1.12, 0.85, 0.08, 0.036, 1.6, 3.6],
  [1.08, 0.55, 0.14, 0.048, 1.25, 4.2],
  [0.12, 1.32, -0.92, 0.05, 1.35, 5.0],
  [-0.25, 1.18, -0.85, 0.038, 1.55, 0.7],
];

function SeabedStarfish({ position, color = '#E96A7E', scale = 1 }) {
  const { starArm } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale}>
      {[0, 1, 2, 3, 4].map((i) => {
        const ang = (i / 5) * Math.PI * 2;
        return (
          <mesh
            key={i}
            geometry={starArm}
            position={[Math.cos(ang) * 0.042, 0.015, Math.sin(ang) * 0.042]}
            rotation={[Math.PI / 2, 0, -ang + Math.PI / 2]}
          >
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
        );
      })}
    </group>
  );
}

export function OceanHabitat() {
  const kelpGroupRef = useRef();
  const bubblesGroupRef = useRef();
  const { kelpRibbon, coralBranch, boulder, duneMound, ridgeHill, sphere, rayPlane, pebbleTiny } =
    getEnvironmentGeometries();
  const waterMap = getWaterTexture();
  const stoneMap = getStoneTexture();

  const seaPebbles = useMemo(
    () => [
      [-0.85, 0.012, -0.58, 0.2, 0.4, 0.1, 1.1, 0.5, 0.9],
      [-0.18, 0.012, -1.24, 0.1, 1.2, 0.2, 0.9, 0.52, 0.8],
      [0.32, 0.012, -1.16, 0.2, 2.0, 0.1, 1.1, 0.5, 0.85],
      [0.95, 0.012, -0.62, 0.3, 0.9, 0.1, 0.8, 0.45, 0.78],
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (kelpGroupRef.current) {
      kelpGroupRef.current.children.forEach((child, idx) => {
        child.rotation.z = Math.sin(t * 1.7 + idx * 0.9) * 0.1;
      });
    }
    if (bubblesGroupRef.current) {
      bubblesGroupRef.current.children.forEach((child, idx) => {
        const b = OCEAN_BUBBLES[idx];
        const rise = (t * 0.28 * b[4] + b[5]) % 1.15;
        child.position.y = 0.22 + rise * 1.25;
        child.position.x = b[0] + Math.sin(t * 2.1 + b[5]) * 0.06;
      });
    }
  });

  return (
    <group>
      {/* Continuous bright sandy-cerulean seabed + sunlit water surface glow above */}
      <PanoramaFloor color="#1E82B8" innerRingColor="#2994CC" />
      <HorizonSun position={[0.2, 4.4, -14.8]} coreColor="#E0F2FE" haloColor="#BAE6FD" scale={1.45} />

      {/* Solid undulating underwater canyon ridges */}
      <GroundedHill x={-6.4} z={-8.4} sx={5.6} sy={2.4} sz={3.6} color="#0E6BA0" flatShading />
      <GroundedHill x={6.4} z={-8.8} sx={6.0} sy={2.6} sz={3.8} color="#0B5C8C" flatShading />
      <GroundedHill x={-0.4} z={-12.6} sx={8.0} sy={2.1} sz={3.8} color="#1274AB" flatShading />
      <GroundedHill x={-9.8} z={-5.8} sx={4.4} sy={1.8} sz={3.2} color="#09527E" flatShading />
      <GroundedHill x={9.8} z={-6.0} sx={4.6} sy={1.9} sz={3.2} color="#09527E" flatShading />

      {/* Panoramic diagonal sunlit god-ray shafts streaming down through water */}
      {[-3.6, -1.5, 0.4, 2.3, 4.0].map((rx, idx) => (
        <mesh
          key={idx}
          geometry={rayPlane}
          position={[rx, 2.2, -5.2 - (idx % 2) * 1.4]}
          rotation={[0, 0, -0.22]}
          scale={[1.25, 1.45, 1]}
        >
          <meshBasicMaterial color="#BAE6FD" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Distant flanking kelp curtains & coral reef outcrops */}
      <mesh geometry={kelpRibbon} position={[-4.2, WORLD_GROUND_Y, -4.2]} scale={2.4}>
        <meshStandardMaterial color="#0E9F6E" roughness={0.72} />
      </mesh>
      <mesh geometry={kelpRibbon} position={[-3.6, WORLD_GROUND_Y, -4.8]} scale={[2.0, 1.9, 2.0]} rotation={[0, 0.9, 0]}>
        <meshStandardMaterial color="#10B981" roughness={0.72} />
      </mesh>
      <mesh geometry={kelpRibbon} position={[4.1, WORLD_GROUND_Y, -4.4]} scale={2.3} rotation={[0, -0.6, 0]}>
        <meshStandardMaterial color="#0D8C63" roughness={0.72} />
      </mesh>
      <mesh geometry={kelpRibbon} position={[3.5, WORLD_GROUND_Y, -5.0]} scale={[1.9, 1.8, 1.9]} rotation={[0, 0.5, 0]}>
        <meshStandardMaterial color="#2CA67B" roughness={0.72} />
      </mesh>
      <mesh geometry={boulder} position={[-3.3, WORLD_GROUND_Y + 0.14, -3.5]} scale={[2.5, 1.3, 1.7]} receiveShadow>
        <meshStandardMaterial color="#335C7A" map={stoneMap} roughness={0.86} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[3.4, WORLD_GROUND_Y + 0.12, -3.7]} scale={[2.4, 1.15, 1.6]} receiveShadow>
        <meshStandardMaterial color="#2B4E6B" map={stoneMap} roughness={0.86} flatShading />
      </mesh>
      <group position={[-3.1, WORLD_GROUND_Y + 0.3, -3.2]} scale={2.1}>
        <mesh geometry={coralBranch} position={[0, 0.12, 0]} rotation={[0, 0, 0.18]}>
          <meshStandardMaterial color="#E96A7E" roughness={0.68} />
        </mesh>
        <mesh geometry={coralBranch} position={[-0.08, 0.08, 0.04]} rotation={[0.2, 0, 0.55]} scale={0.78}>
          <meshStandardMaterial color="#F7A1AF" roughness={0.68} />
        </mesh>
      </group>
      <group position={[3.2, WORLD_GROUND_Y + 0.28, -3.4]} scale={2.0}>
        <mesh geometry={coralBranch} position={[0, 0.12, 0]} rotation={[0, 0, -0.16]}>
          <meshStandardMaterial color="#F59E6B" roughness={0.68} />
        </mesh>
        <mesh geometry={coralBranch} position={[0.08, 0.08, 0.04]} rotation={[0.15, 0, -0.5]} scale={0.75}>
          <meshStandardMaterial color="#FB923C" roughness={0.68} />
        </mesh>
      </group>

      {/* Midground: Sandy seabed drifts, coral reefs, kelp forests & rocks */}
      <mesh geometry={duneMound} position={[-0.86, -0.02, -0.98]} rotation={[0, 0.3, 0]} receiveShadow>
        <meshStandardMaterial color="#60A5FA" map={waterMap} roughness={0.88} />
      </mesh>
      <mesh geometry={duneMound} position={[0.84, -0.02, -1.0]} rotation={[0, -0.34, 0]} scale={[0.92, 0.8, 0.88]} receiveShadow>
        <meshStandardMaterial color="#38BDF8" map={waterMap} roughness={0.88} />
      </mesh>
      <mesh geometry={boulder} position={[-1.12, 0.055, -0.9]} scale={[1.45, 0.72, 1.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#475569" map={stoneMap} roughness={0.86} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[1.08, 0.055, -0.96]} scale={[1.35, 0.66, 0.98]} castShadow receiveShadow>
        <meshStandardMaterial color="#334155" map={stoneMap} roughness={0.86} flatShading />
      </mesh>

      <group position={[-0.98, 0.08, -0.78]}>
        <mesh geometry={coralBranch} position={[0, 0.12, 0]} rotation={[0, 0, 0.15]} castShadow>
          <meshStandardMaterial color="#E96A7E" roughness={0.66} />
        </mesh>
        <mesh geometry={coralBranch} position={[-0.08, 0.09, 0.04]} rotation={[0.2, 0, 0.55]} scale={0.78} castShadow>
          <meshStandardMaterial color="#F7A1AF" roughness={0.66} />
        </mesh>
        <mesh geometry={coralBranch} position={[0.08, 0.1, -0.02]} rotation={[-0.1, 0, -0.48]} scale={0.82} castShadow>
          <meshStandardMaterial color="#D94660" roughness={0.66} />
        </mesh>
      </group>
      <group position={[0.98, 0.08, -0.82]}>
        <mesh geometry={coralBranch} position={[0, 0.11, 0]} rotation={[0, 0, -0.15]} castShadow>
          <meshStandardMaterial color="#F59E6B" roughness={0.66} />
        </mesh>
        <mesh geometry={coralBranch} position={[0.08, 0.08, 0.04]} rotation={[0.15, 0, -0.52]} scale={0.75} castShadow>
          <meshStandardMaterial color="#FB923C" roughness={0.66} />
        </mesh>
      </group>

      <group ref={kelpGroupRef}>
        <mesh geometry={kelpRibbon} position={[-1.34, 0, -0.72]} scale={1.04} castShadow>
          <meshStandardMaterial color="#10B981" roughness={0.66} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[-1.2, 0, -0.92]} scale={[0.9, 0.84, 0.9]} rotation={[0, 0.8, 0]} castShadow>
          <meshStandardMaterial color="#2CA67B" roughness={0.66} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[1.32, 0, -0.74]} scale={0.98} rotation={[0, -0.5, 0]} castShadow>
          <meshStandardMaterial color="#0D8C63" roughness={0.66} />
        </mesh>
        <mesh geometry={kelpRibbon} position={[1.18, 0, -0.96]} scale={[0.85, 0.78, 0.85]} rotation={[0, 0.4, 0]} castShadow>
          <meshStandardMaterial color="#2CA67B" roughness={0.66} />
        </mesh>
      </group>

      {/* Foreground: Starfish, seabed pebbles & rising bubbles */}
      <SeabedStarfish position={[-0.48, 0.015, -1.04]} color="#E96A7E" scale={1.12} />
      <SeabedStarfish position={[0.6, 0.015, -1.16]} color="#EAB308" scale={0.88} />
      <InstancedGroundScatter items={seaPebbles} geometry={pebbleTiny} color="#475569" roughness={0.86} />

      <group ref={bubblesGroupRef}>
        {OCEAN_BUBBLES.map(([x, y, z, r], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={r}>
            <meshStandardMaterial color="#E0F2FE" transparent opacity={0.72} roughness={0.08} metalness={0.22} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ================= 4. ARCTIC (POLAR BEAR) ================= */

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
  const { icePrism, duneMound, sphere } = getEnvironmentGeometries();
  const waterMap = getWaterTexture();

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
      {/* Continuous pale-blue Arctic snow plain stretching smoothly to polar horizon */}
      <PanoramaFloor color="#DDECF7" innerRingColor="#CFE4F4" />
      <HorizonSun position={[-4.8, 3.85, -15.6]} coreColor="#FFFFFF" haloColor="#E0F2FE" scale={1.1} />

      {/* Solid glacial snowdrift hills encircling the horizon */}
      <GroundedHill x={-6.4} z={-8.4} sx={6.0} sy={1.9} sz={3.6} color="#CAE3F5" />
      <GroundedHill x={6.4} z={-8.8} sx={6.2} sy={2.05} sz={3.8} color="#B8D9F0" />
      <GroundedHill x={-0.6} z={-12.6} sx={8.2} sy={1.7} sz={3.8} color="#D2E7F7" />
      <GroundedHill x={-10.0} z={-6.0} sx={4.6} sy={1.6} sz={3.2} color="#C0DCF0" />
      <GroundedHill x={10.0} z={-6.2} sx={4.8} sy={1.7} sz={3.2} color="#B5D4EC" />

      {/* Grounded snow-capped Arctic mountain peaks seated deep into the terrain */}
      <GroundedPeak x={-5.4} z={-11.2} sx={2.2} sy={2.25} />
      <GroundedPeak x={-2.2} z={-12.2} sx={1.9} sy={2.0} rockColor="#85A9C7" />
      <GroundedPeak x={1.4} z={-12.8} sx={2.4} sy={2.5} rockColor="#7BA1C2" />
      <GroundedPeak x={4.8} z={-11.8} sx={2.0} sy={2.1} rockColor="#8FB4D1" />
      <GroundedPeak x={8.0} z={-10.8} sx={1.8} sy={1.85} rockColor="#85A9C7" />

      {/* Distant frozen glacial fjord lagoon & flanking icebergs */}
      <mesh position={[4.6, WORLD_GROUND_Y + 0.015, -5.0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.8, 0.9, 1]}>
        <circleGeometry args={[1.35, 24]} />
        <meshStandardMaterial color="#7DD3FC" map={waterMap} roughness={0.28} />
      </mesh>
      <mesh geometry={icePrism} position={[-4.2, WORLD_GROUND_Y + 0.95, -4.4]} scale={[2.2, 2.3, 1.9]} rotation={[0, 0.4, 0.05]}>
        <meshStandardMaterial color="#93C5FD" roughness={0.34} flatShading />
      </mesh>
      <mesh geometry={icePrism} position={[-3.3, WORLD_GROUND_Y + 0.58, -4.0]} scale={[1.5, 1.45, 1.3]} rotation={[0.06, -0.3, -0.08]}>
        <meshStandardMaterial color="#BAE6FD" roughness={0.32} flatShading />
      </mesh>
      <mesh geometry={icePrism} position={[4.1, WORLD_GROUND_Y + 0.85, -4.6]} scale={[2.0, 2.1, 1.7]} rotation={[0, -0.45, -0.06]}>
        <meshStandardMaterial color="#93C5FD" roughness={0.34} flatShading />
      </mesh>
      <mesh geometry={icePrism} position={[5.6, WORLD_GROUND_Y + 0.65, -5.8]} scale={[1.8, 1.6, 1.5]} rotation={[0.04, 0.35, 0.06]}>
        <meshStandardMaterial color="#E0F2FE" roughness={0.3} flatShading />
      </mesh>

      {/* Midground: Glacial blue-white snowdrifts + wide crystal ice spires */}
      <mesh geometry={duneMound} position={[-0.86, -0.01, -0.98]} rotation={[0, 0.35, 0]} receiveShadow>
        <meshStandardMaterial color="#E6F2FA" roughness={0.88} />
      </mesh>
      <mesh geometry={duneMound} position={[0.84, -0.01, -1.02]} rotation={[0, -0.35, 0]} scale={[0.92, 0.86, 0.9]} receiveShadow>
        <meshStandardMaterial color="#DCEBF7" roughness={0.88} />
      </mesh>
      {/* Frozen glacial water pool along right-back edge */}
      <mesh position={[0.78, 0.015, -0.56]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.42, 24]} />
        <meshPhysicalMaterial color="#5FBBE8" map={waterMap} roughness={0.12} clearcoat={0.85} transparent opacity={0.88} />
      </mesh>

      <group position={[-1.34, 0, -0.84]}>
        <mesh geometry={icePrism} position={[0, 0.45, 0]} scale={[0.86, 0.98, 0.8]} rotation={[0, 0.4, 0.06]} castShadow>
          <meshPhysicalMaterial color="#7DD3FC" roughness={0.12} clearcoat={0.9} transparent opacity={0.9} flatShading />
        </mesh>
        <mesh geometry={icePrism} position={[0.24, 0.28, 0.14]} scale={[0.58, 0.62, 0.58]} rotation={[0.08, -0.3, -0.1]} castShadow>
          <meshPhysicalMaterial color="#BAE6FD" roughness={0.15} clearcoat={0.85} transparent opacity={0.9} flatShading />
        </mesh>
      </group>
      <group position={[1.32, 0, -0.88]}>
        <mesh geometry={icePrism} position={[0, 0.42, 0]} scale={[0.82, 0.9, 0.78]} rotation={[0, -0.5, -0.06]} castShadow>
          <meshPhysicalMaterial color="#7DD3FC" roughness={0.12} clearcoat={0.9} transparent opacity={0.9} flatShading />
        </mesh>
        <mesh geometry={icePrism} position={[-0.22, 0.26, 0.12]} scale={[0.54, 0.58, 0.54]} rotation={[0.05, 0.3, 0.08]} castShadow>
          <meshPhysicalMaterial color="#E0F2FE" roughness={0.16} clearcoat={0.85} transparent opacity={0.92} flatShading />
        </mesh>
      </group>

      {/* Foreground: Subtle drifting snow crystals */}
      <group ref={snowRef}>
        {ARCTIC_FLAKES.map(([x, y, z], idx) => (
          <mesh key={idx} geometry={sphere} position={[x, y, z]} scale={0.028}>
            <meshStandardMaterial color="#FFFFFF" emissive="#E0F2FE" emissiveIntensity={0.38} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ================= 5. TROPICAL FOREST (MONKEY) ================= */

export function TropicalForestHabitat() {
  const vinesRef = useRef();
  const { vineStrand, boulder, sphere } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!vinesRef.current) return;
    vinesRef.current.children.forEach((vine, idx) => {
      vine.rotation.z = Math.sin(t * 1.5 + idx * 1.1) * 0.08;
    });
  });

  return (
    <group>
      {/* Continuous lush emerald rainforest floor + misty layered jungle hills */}
      <PanoramaFloor color="#3D8A4D" innerRingColor="#459454" />
      <HorizonSun position={[4.6, 4.1, -15.6]} coreColor="#FEF9C3" haloColor="#A7F3D0" scale={1.0} />

      <GroundedHill x={-6.4} z={-8.4} sx={6.0} sy={2.35} sz={3.6} color="#27824A" />
      <GroundedHill x={6.4} z={-8.8} sx={6.2} sy={2.45} sz={3.8} color="#1F6D3D" />
      <GroundedHill x={0.0} z={-12.8} sx={8.2} sy={2.15} sz={3.8} color="#2E8B52" />
      <GroundedHill x={-10.0} z={-6.0} sx={4.6} sy={1.9} sz={3.2} color="#1D6639" />
      <GroundedHill x={10.0} z={-6.2} sx={4.8} sy={2.0} sz={3.2} color="#1D6639" />

      {/* Panoramic individual Palms & Rainforest Trees (airy clearing behind Monkey's face!) */}
      <TropicalTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.4]} scale={1.38} />
      <WoodlandTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.45} leafTone="#227B43" accentTone="#3FA360" darkTone="#17562E" />
      <WoodlandTree position={[4.2, WORLD_GROUND_Y - 0.02, -4.6]} scale={1.35} leafTone="#21783F" accentTone="#40A35C" darkTone="#17542C" />
      <TropicalTree position={[6.8, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.42} flip={-1} />
      <WoodlandTree position={[-2.8, WORLD_GROUND_Y - 0.02, -7.8]} scale={1.4} leafTone="#227B43" accentTone="#3FA360" darkTone="#17562E" />
      <TropicalTree position={[3.0, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.34} flip={-1} />
      <FernCluster position={[-3.3, WORLD_GROUND_Y, -3.2]} scale={1.8} swayPhase={0.8} />
      <FernCluster position={[3.4, WORLD_GROUND_Y, -3.4]} scale={1.75} swayPhase={2.2} />
      <BushCluster position={[-4.8, WORLD_GROUND_Y, -3.6]} scale={1.35} tint="#1E6B38" highlight="#349454" />
      <BushCluster position={[4.9, WORLD_GROUND_Y, -3.8]} scale={1.3} tint="#1E6B38" highlight="#349454" />

      {/* On-platform curved Tropical Palms + Rainforest Tree wide on sides */}
      <TropicalTree position={[-1.42, 0, -0.9]} scale={0.9} />
      <WoodlandTree position={[1.4, 0, -0.94]} scale={0.86} leafTone="#21783F" accentTone="#40A35C" darkTone="#17542C" />

      <group ref={vinesRef}>
        <group position={[-1.12, 1.2, -0.82]}>
          <mesh geometry={vineStrand} castShadow>
            <meshStandardMaterial color="#1E6B38" roughness={0.8} />
          </mesh>
          <mesh geometry={sphere} position={[0.02, -0.28, 0.03]} scale={[0.045, 0.024, 0.024]}>
            <meshStandardMaterial color="#40A35C" roughness={0.74} />
          </mesh>
        </group>
        <group position={[1.08, 1.12, -0.86]}>
          <mesh geometry={vineStrand} scale={[0.9, 0.85, 0.9]} castShadow>
            <meshStandardMaterial color="#1E6B38" roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Foreground: Broad tropical ferns, mossy stones & vibrant orchids */}
      <FernCluster position={[-1.38, 0, -0.34]} scale={0.9} swayPhase={0.3} />
      <FernCluster position={[-0.72, 0, -1.24]} scale={1.0} swayPhase={1.4} />
      <FernCluster position={[0.02, 0, -1.36]} scale={0.94} swayPhase={2.4} />
      <FernCluster position={[0.74, 0, -1.22]} scale={0.98} swayPhase={3.3} />
      <FernCluster position={[1.38, 0, -0.32]} scale={0.88} swayPhase={4.2} />

      <mesh geometry={boulder} position={[-1.0, 0.045, -1.08]} scale={[1.25, 0.65, 0.96]} castShadow receiveShadow>
        <meshStandardMaterial color="#64748B" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[1.02, 0.045, -1.1]} scale={[1.15, 0.6, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#475569" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      {[
        [-0.84, 0, -1.14, '#E85D7A', 0.14],
        [0.14, 0, -1.32, '#F5B82E', 0.13],
        [0.86, 0, -1.16, '#DA6BB5', 0.14],
      ].map(([x, y, z, col, h], i) => (
        <FlowerBlossom key={i} position={[x, y, z]} height={h} color={col} />
      ))}
    </group>
  );
}

/* ================= 6. AFRICAN SAVANNA (ELEPHANT) ================= */

export function AfricanSavannaHabitat() {
  const rippleRef = useRef();
  const { boulder } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  const waterMap = getWaterTexture();

  useFrame(({ clock }) => {
    if (!rippleRef.current) return;
    const pulse = 1 + Math.sin(clock.getElapsedTime() * 2.1) * 0.07;
    rippleRef.current.scale.set(pulse, pulse, 1);
  });

  return (
    <group>
      {/* Continuous wide amber-green savanna plains */}
      <PanoramaFloor color="#C1BC66" innerRingColor="#B5AF59" />
      <HorizonSun position={[-5.2, 3.85, -15.6]} coreColor="#FDE68A" haloColor="#FEF3C7" scale={1.14} />

      {/* Grounded rolling savanna horizon hills & flat-topped mesas */}
      <GroundedHill x={-6.4} z={-8.8} sx={6.0} sy={1.55} sz={3.4} color="#B5AC5C" />
      <GroundedHill x={6.4} z={-9.2} sx={6.2} sy={1.7} sz={3.6} color="#9BA64D" />
      <GroundedHill x={0.4} z={-13.2} sx={8.0} sy={1.38} sz={3.6} color="#BEB866" />
      <GroundedHill x={-10.2} z={-6.2} sx={4.6} sy={1.3} sz={3.2} color="#ABA455" />
      <GroundedHill x={10.2} z={-6.4} sx={4.6} sy={1.35} sz={3.2} color="#9CA34F" />
      <GroundedMesa x={-3.6} z={-12.4} sx={1.8} sy={1.25} sz={0.95} color="#B89F72" />
      <GroundedMesa x={3.2} z={-12.6} sx={2.2} sy={1.45} sz={1.0} color="#C4A673" />

      {/* Distant wide river pool shimmering along right savanna plain */}
      <mesh position={[4.8, WORLD_GROUND_Y + 0.014, -5.2]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.1, 0.85, 1]}>
        <circleGeometry args={[1.1, 24]} />
        <meshStandardMaterial color="#38BDF8" map={waterMap} roughness={0.22} />
      </mesh>

      {/* Panoramic branched Acacia trees framing left & right */}
      <AcaciaTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.4]} scale={1.22} />
      <AcaciaTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.34} flip={-1} />
      <AcaciaTree position={[4.2, WORLD_GROUND_Y - 0.02, -4.6]} scale={1.18} flip={-1} />
      <AcaciaTree position={[7.0, WORLD_GROUND_Y - 0.02, -6.0]} scale={1.32} />
      <AcaciaTree position={[-2.8, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.28} />
      <AcaciaTree position={[3.0, WORLD_GROUND_Y - 0.02, -8.4]} scale={1.22} flip={-1} />
      <BushCluster position={[-3.6, WORLD_GROUND_Y, -3.2]} scale={1.15} tint="#6B7E2D" highlight="#8A9C3F" />
      <BushCluster position={[3.7, WORLD_GROUND_Y, -3.4]} scale={1.12} tint="#6B7E2D" highlight="#8A9C3F" />

      {/* On-platform Acacia trees + clear sky behind Elephant */}
      <AcaciaTree position={[-1.44, 0, -0.92]} scale={0.88} />
      <AcaciaTree position={[1.44, 0, -0.98]} scale={0.8} flip={-1} />
      <BushCluster position={[1.28, 0, -0.78]} scale={0.68} tint="#6B7E2D" highlight="#8A9C3F" />

      {/* Foreground: Natural watering hole positioned left-front clear of Elephant's feet */}
      <group position={[-0.98, 0.015, -0.58]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[0.48, 26]} />
          <meshPhysicalMaterial color="#38BDF8" map={waterMap} roughness={0.08} clearcoat={1} transparent opacity={0.92} />
        </mesh>
        <mesh ref={rippleRef} position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.28, 0.36, 24]} />
          <meshStandardMaterial color="#BAE6FD" transparent opacity={0.78} roughness={0.2} />
        </mesh>
      </group>
      <mesh geometry={boulder} position={[1.04, 0.045, -1.1]} scale={[1.3, 0.65, 0.95]} castShadow receiveShadow>
        <meshStandardMaterial color="#9E8F7B" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <GrassCluster position={[0.26, 0, -1.36]} scale={1.06} color="#7A8F2A" tipColor="#C4A63B" swayPhase={0.6} />
      <GrassCluster position={[1.42, 0, -0.26]} scale={0.98} color="#8B9E34" tipColor="#D1AE41" swayPhase={1.9} />
      <GrassCluster position={[-1.44, 0, 0.14]} scale={0.9} color="#7A8F2A" tipColor="#B79E38" swayPhase={3.2} />
    </group>
  );
}

/* ================= 7 & 10. FOREST: FOX (WOODLAND LOG) vs SQUIRREL (OAK DREY & LEAVES) ================= */

function Mushroom({ position, scale = 1 }) {
  const { mushroomCap, mushroomStem } = getEnvironmentGeometries();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={mushroomStem} position={[0, 0.035, 0]} castShadow>
        <meshStandardMaterial color="#EFE7DA" roughness={0.84} />
      </mesh>
      <mesh geometry={mushroomCap} position={[0, 0.068, 0]} castShadow>
        <meshStandardMaterial color="#C9523C" roughness={0.65} />
      </mesh>
    </group>
  );
}

function FoxWoodlandHabitat() {
  const { boulder, fallenLog } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  const barkMap = getBarkTexture();

  return (
    <group>
      {/* Continuous mossy woodland clearing + layered forest hills */}
      <PanoramaFloor color="#4C8245" innerRingColor="#568E4E" />
      <HorizonSun position={[-4.8, 4.1, -15.6]} coreColor="#FEF08A" haloColor="#DCFCE7" scale={0.95} />

      <GroundedHill x={-6.4} z={-8.4} sx={6.0} sy={2.15} sz={3.6} color="#3A7D44" />
      <GroundedHill x={6.4} z={-8.8} sx={6.2} sy={2.3} sz={3.8} color="#2D6A38" />
      <GroundedHill x={0.0} z={-12.6} sx={8.0} sy={1.9} sz={3.6} color="#458A4A" />
      <GroundedHill x={-10.0} z={-6.0} sx={4.6} sy={1.75} sz={3.2} color="#31703B" />
      <GroundedHill x={10.0} z={-6.2} sx={4.8} sy={1.8} sz={3.2} color="#2A6234" />

      {/* Panoramic Pine & branched Oak woodland ring */}
      <WoodlandTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.4]} scale={1.32} isPine />
      <WoodlandTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.4} />
      <WoodlandTree position={[4.1, WORLD_GROUND_Y - 0.02, -4.6]} scale={1.28} />
      <WoodlandTree position={[6.8, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.42} isPine />
      <WoodlandTree position={[-2.9, WORLD_GROUND_Y - 0.02, -7.8]} scale={1.34} isPine />
      <WoodlandTree position={[3.0, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.3} />
      <BushCluster position={[-3.6, WORLD_GROUND_Y, -3.2]} scale={1.22} />
      <BushCluster position={[3.6, WORLD_GROUND_Y, -3.4]} scale={1.18} />

      {/* On-platform Individual Pine + branched Oak trees + Fallen Mossy Log */}
      <WoodlandTree position={[-1.42, 0, -0.92]} scale={0.94} isPine />
      <WoodlandTree position={[1.4, 0, -0.94]} scale={0.88} />

      <group position={[-0.78, 0.09, -1.16]}>
        <mesh geometry={fallenLog} castShadow receiveShadow>
          <meshStandardMaterial color="#6D4423" map={barkMap} roughness={0.92} />
        </mesh>
        <mesh geometry={boulder} position={[-0.14, 0.09, 0.02]} scale={[0.7, 0.2, 0.52]}>
          <meshStandardMaterial color="#46853F" roughness={0.9} />
        </mesh>
      </group>
      <BushCluster position={[1.14, 0, -0.96]} scale={0.72} />

      {/* Foreground: Ground-anchored ferns, mossy stones & woodland mushrooms */}
      <FernCluster position={[-1.36, 0, -0.32]} scale={0.88} swayPhase={0.4} />
      <FernCluster position={[0.56, 0, -1.28]} scale={0.92} swayPhase={1.5} />
      <FernCluster position={[1.38, 0, -0.3]} scale={0.85} swayPhase={2.6} />
      <mesh geometry={boulder} position={[0.92, 0.045, -1.14]} scale={[1.2, 0.62, 0.92]} castShadow receiveShadow>
        <meshStandardMaterial color="#64748B" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <Mushroom position={[-0.4, 0, -1.2]} scale={0.95} />
      <Mushroom position={[-0.28, 0, -1.26]} scale={0.72} />
      <FlowerBlossom position={[0.76, 0, -1.12]} height={0.13} color="#FBBF24" />
    </group>
  );
}

function SquirrelOakForestHabitat() {
  const { boulder, tallNestBranch, dreyBowl, fallenLeaf } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  const barkMap = getBarkTexture();
  const wovenMap = getWovenTexture();

  const amberLeaves = useMemo(
    () => [
      [-1.02, 0.012, -0.58, 0.1, 0.4, 0.08, 1.0, 1, 1.0],
      [-0.64, 0.012, -1.18, 0.05, 1.2, -0.05, 1.2, 1, 1.1],
      [0.12, 0.012, -1.24, -0.08, 2.0, 0.05, 0.95, 1, 0.9],
      [0.72, 0.012, -0.96, 0.06, 0.8, 0.1, 1.1, 1, 1.0],
      [1.12, 0.012, -0.45, -0.05, 2.6, 0.08, 1.0, 1, 1.05],
      [-0.28, 0.012, -1.04, 0.04, 1.7, -0.06, 0.9, 1, 0.95],
      [0.45, 0.012, -1.32, 0.08, 0.3, 0.04, 1.15, 1, 1.1],
    ],
    []
  );
  const russetLeaves = useMemo(
    () => [
      [-1.18, 0.012, -0.32, 0.06, 1.4, 0.08, 1.0, 1, 1.0],
      [-0.44, 0.012, -1.34, -0.06, 0.5, 0.06, 1.1, 1, 1.0],
      [0.28, 0.012, -1.12, 0.05, 2.3, -0.05, 0.9, 1, 0.9],
      [0.88, 0.012, -0.68, -0.04, 1.1, 0.09, 1.05, 1, 1.1],
      [1.22, 0.012, -0.22, 0.07, 2.9, 0.04, 0.95, 1, 0.95],
    ],
    []
  );

  return (
    <group>
      {/* Continuous golden-olive autumn oak forest floor + layered hills */}
      <PanoramaFloor color="#889347" innerRingColor="#7C883E" />
      <HorizonSun position={[5.0, 4.0, -15.6]} coreColor="#FDE68A" haloColor="#FEF3C7" scale={1.0} />

      <GroundedHill x={-6.4} z={-8.4} sx={6.0} sy={2.15} sz={3.6} color="#6B8E38" />
      <GroundedHill x={6.4} z={-8.8} sx={6.2} sy={2.25} sz={3.8} color="#587A30" />
      <GroundedHill x={0.0} z={-12.6} sx={8.0} sy={1.9} sz={3.6} color="#78943A" />
      <GroundedHill x={-10.0} z={-6.0} sx={4.6} sy={1.7} sz={3.2} color="#648332" />
      <GroundedHill x={10.0} z={-6.2} sx={4.8} sy={1.75} sz={3.2} color="#5D782C" />

      {/* Panoramic golden & russet autumn oaks encircling the clearing */}
      <WoodlandTree position={[-4.2, WORLD_GROUND_Y - 0.02, -4.5]} scale={1.32} leafTone="#8A7A2C" accentTone="#C98E2B" darkTone="#5E521C" />
      <WoodlandTree position={[-6.8, WORLD_GROUND_Y - 0.02, -5.6]} scale={1.4} leafTone="#9E622B" accentTone="#D18A36" darkTone="#6E411A" />
      <WoodlandTree position={[4.2, WORLD_GROUND_Y - 0.02, -4.7]} scale={1.28} leafTone="#4E7E32" accentTone="#89A13B" darkTone="#355B21" />
      <WoodlandTree position={[6.8, WORLD_GROUND_Y - 0.02, -5.8]} scale={1.38} leafTone="#6A8C2E" accentTone="#B78A2D" darkTone="#4B6620" />
      <WoodlandTree position={[-2.9, WORLD_GROUND_Y - 0.02, -7.9]} scale={1.32} leafTone="#6A8C2E" accentTone="#C99632" darkTone="#4B6620" />
      <WoodlandTree position={[3.0, WORLD_GROUND_Y - 0.02, -8.3]} scale={1.3} leafTone="#8F632C" accentTone="#C98A35" darkTone="#63421B" />
      <BushCluster position={[-3.6, WORLD_GROUND_Y, -3.2]} scale={1.18} tint="#5E6E2A" highlight="#8A9936" />
      <BushCluster position={[3.6, WORLD_GROUND_Y, -3.4]} scale={1.14} tint="#5E6E2A" highlight="#8A9936" />

      {/* On-platform Tall Oak Trees with VISIBLE Woven Tree Nest (Drey) perched on side branch */}
      <WoodlandTree position={[-1.4, 0, -0.92]} scale={0.92} leafTone="#6A8C2E" accentTone="#B78A2D" darkTone="#4B6620" />
      <group position={[1.36, 0, -0.94]}>
        <WoodlandTree position={[0, 0, 0]} scale={0.96} leafTone="#4E7E32" accentTone="#89A13B" darkTone="#355B21" />
        {/* Side branch extending visibly inward with Squirrel's leafy drey nest */}
        <group position={[-0.02, 0.68, 0.02]} rotation={[0, Math.PI, 0]}>
          <mesh geometry={tallNestBranch} castShadow>
            <meshStandardMaterial color="#704422" map={barkMap} roughness={0.9} />
          </mesh>
          <mesh geometry={dreyBowl} position={[0.34, 0.1, 0.1]} castShadow>
            <meshStandardMaterial color="#78421B" map={wovenMap} roughness={0.9} />
          </mesh>
        </group>
      </group>
      <BushCluster position={[-1.08, 0, -1.04]} scale={0.68} tint="#4F6E2A" highlight="#7E9138" />

      {/* Foreground: Ferns, mossy rock & instanced fallen autumn leaves (2 draw calls total!) */}
      <FernCluster position={[-1.36, 0, -0.3]} scale={0.86} tintA="#557A32" tintB="#83993D" swayPhase={0.7} />
      <FernCluster position={[1.32, 0, -0.3]} scale={0.84} tintA="#4A6E2D" tintB="#728B37" swayPhase={2.2} />
      <mesh geometry={boulder} position={[-0.78, 0.045, -1.16]} scale={[1.15, 0.58, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <InstancedGroundScatter items={amberLeaves} geometry={fallenLeaf} color="#D98A2B" roughness={0.84} />
      <InstancedGroundScatter items={russetLeaves} geometry={fallenLeaf} color="#A84A24" roughness={0.86} />
    </group>
  );
}

export function ForestHabitat({ animalId = 'fox' }) {
  if (animalId === 'squirrel') return <SquirrelOakForestHabitat />;
  return <FoxWoodlandHabitat />;
}

/* ================= 9. FARM / GRASSLAND (COW) ================= */

export function GrasslandFarmHabitat() {
  const { fenceBeam, fencePost, cylinder, twineBand, siloBody, siloRoof } = getEnvironmentGeometries();
  const woodMap = getWoodTexture();
  const hayMap = getHayTexture();

  return (
    <group>
      {/* Continuous sunlit green farm pasture stretching to horizon */}
      <PanoramaFloor color="#78BC5A" innerRingColor="#6DB250" />
      <HorizonSun position={[5.2, 4.05, -15.6]} scale={1.02} />

      {/* Grounded rolling green pasture hills */}
      <GroundedHill x={-6.4} z={-8.6} sx={6.0} sy={2.05} sz={3.6} color="#68AD52" />
      <GroundedHill x={6.2} z={-9.0} sx={6.2} sy={2.15} sz={3.8} color="#539A4A" />
      <GroundedHill x={0.2} z={-12.8} sx={8.0} sy={1.85} sz={3.6} color="#74B55E" />
      <GroundedHill x={-10.0} z={-6.2} sx={4.6} sy={1.55} sz={3.2} color="#5DA14C" />
      <GroundedHill x={10.0} z={-6.4} sx={4.8} sy={1.6} sz={3.2} color="#4F9346" />

      {/* Grounded red farm barn & cylindrical silo on back-left pasture */}
      <group position={[-4.8, WORLD_GROUND_Y - 0.02, -6.8]} rotation={[0, 0.35, 0]} scale={1.15}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.3, 0.9, 1.0]} />
          <meshStandardMaterial color="#B53832" map={woodMap} roughness={0.86} />
        </mesh>
        <mesh position={[0, 1.06, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.04, 0.56, 4]} />
          <meshStandardMaterial color="#7D2622" roughness={0.84} />
        </mesh>
        {/* Cream barn door trim */}
        <mesh position={[0, 0.32, 0.51]}>
          <boxGeometry args={[0.42, 0.56, 0.04]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.82} />
        </mesh>
        {/* Adjacent farm silo */}
        <mesh geometry={siloBody} position={[1.02, 0.66, -0.1]}>
          <meshStandardMaterial color="#CBD5E1" roughness={0.58} metalness={0.18} />
        </mesh>
        <mesh geometry={siloRoof} position={[1.02, 1.32, -0.1]}>
          <meshStandardMaterial color="#94A3B8" roughness={0.48} metalness={0.28} />
        </mesh>
      </group>

      {/* Panoramic shade oaks & distant golden hay bales on right field */}
      <WoodlandTree position={[4.6, WORLD_GROUND_Y - 0.02, -5.0]} scale={1.2} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
      <WoodlandTree position={[7.4, WORLD_GROUND_Y - 0.02, -6.2]} scale={1.32} leafTone="#357F41" accentTone="#57A85C" darkTone="#245C2E" />
      <WoodlandTree position={[-7.6, WORLD_GROUND_Y - 0.02, -6.0]} scale={1.28} leafTone="#357F41" accentTone="#57A85C" darkTone="#245C2E" />
      <WoodlandTree position={[2.8, WORLD_GROUND_Y - 0.02, -8.2]} scale={1.24} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
      <group position={[3.6, WORLD_GROUND_Y + 0.27, -3.9]} rotation={[0, 0.5, 0]} scale={1.5}>
        <mesh geometry={cylinder} rotation={[0, 0, Math.PI / 2]} scale={[0.18, 0.28, 0.18]}>
          <meshStandardMaterial color="#E69E24" map={hayMap} roughness={0.9} />
        </mesh>
        <mesh geometry={twineBand} position={[-0.08, 0, 0]}>
          <meshStandardMaterial color="#78350F" roughness={0.9} />
        </mesh>
        <mesh geometry={twineBand} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#78350F" roughness={0.9} />
        </mesh>
      </group>
      <group position={[4.4, WORLD_GROUND_Y + 0.25, -4.3]} rotation={[0, -0.35, 0]} scale={1.4}>
        <mesh geometry={cylinder} rotation={[0, 0, Math.PI / 2]} scale={[0.18, 0.28, 0.18]}>
          <meshStandardMaterial color="#DDA026" map={hayMap} roughness={0.9} />
        </mesh>
      </group>

      {/* On-platform shade oak trees + wooden pasture fence arc */}
      <WoodlandTree position={[-1.44, 0, -0.96]} scale={0.82} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
      <WoodlandTree position={[1.42, 0, -0.98]} scale={0.78} leafTone="#3C8D47" accentTone="#63B465" darkTone="#296633" />
      {[
        { pos: [-1.06, 0.19, -1.04], rotY: 0.48 },
        { pos: [-0.38, 0.19, -1.36], rotY: 0.15 },
        { pos: [0.38, 0.19, -1.36], rotY: -0.15 },
        { pos: [1.06, 0.19, -1.04], rotY: -0.48 },
      ].map((seg, idx) => (
        <group key={idx} position={seg.pos} rotation={[0, seg.rotY, 0]}>
          <mesh geometry={fencePost} position={[-0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
          </mesh>
          <mesh geometry={fencePost} position={[0.32, 0, 0]} castShadow>
            <meshStandardMaterial color="#8A5A32" map={woodMap} roughness={0.88} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, 0.08, 0]} castShadow>
            <meshStandardMaterial color="#AA7242" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, -0.05, 0]} castShadow>
            <meshStandardMaterial color="#AA7242" map={woodMap} roughness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Foreground: Twine-tied golden hay bale, grass & flowers */}
      <group position={[-1.12, 0.18, -0.62]} rotation={[0, 0.4, 0]}>
        <mesh geometry={cylinder} rotation={[0, 0, Math.PI / 2]} scale={[0.18, 0.28, 0.18]} castShadow receiveShadow>
          <meshStandardMaterial color="#E69E24" map={hayMap} roughness={0.9} />
        </mesh>
        <mesh geometry={twineBand} position={[-0.08, 0, 0]}>
          <meshStandardMaterial color="#78350F" roughness={0.9} />
        </mesh>
        <mesh geometry={twineBand} position={[0.08, 0, 0]}>
          <meshStandardMaterial color="#78350F" roughness={0.9} />
        </mesh>
      </group>
      <GrassCluster position={[1.32, 0, -0.35]} scale={1.0} color="#4A9C48" tipColor="#7FC969" swayPhase={0.9} />
      <GrassCluster position={[-1.38, 0, 0.12]} scale={0.92} color="#3B893D" tipColor="#6EBE5F" swayPhase={2.1} />
      <GrassCluster position={[0.02, 0, -1.42]} scale={0.96} color="#5D9A36" tipColor="#90C451" swayPhase={3.4} />
      {[
        [1.12, 0, -0.78, '#FACC15', 0.13],
        [-0.78, 0, -0.96, '#FB7185', 0.13],
      ].map(([x, y, z, col, h], idx) => (
        <FlowerBlossom key={idx} position={[x, y, z]} height={h} color={col} />
      ))}
    </group>
  );
}

export function WelcomeIslandAccents() {
  const { boulder } = getEnvironmentGeometries();
  const stoneMap = getStoneTexture();
  return (
    <group>
      <GrassCluster position={[-2.2, 0, -1.75]} scale={0.95} color="#4A9C48" tipColor="#7FC969" swayPhase={0.4} />
      <GrassCluster position={[2.25, 0, -1.68]} scale={0.92} color="#4A9C48" tipColor="#7FC969" swayPhase={1.6} />
      <GrassCluster position={[0.1, 0, -2.55]} scale={1.0} color="#3B893D" tipColor="#6EBE5F" swayPhase={2.8} />
      <mesh geometry={boulder} position={[-2.0, 0.04, -1.95]} scale={[1.1, 0.6, 0.9]} castShadow receiveShadow>
        <meshStandardMaterial color="#CBD5E1" map={stoneMap} roughness={0.85} flatShading />
      </mesh>
      <mesh geometry={boulder} position={[2.02, 0.04, -1.92]} scale={[1.0, 0.55, 0.85]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}
