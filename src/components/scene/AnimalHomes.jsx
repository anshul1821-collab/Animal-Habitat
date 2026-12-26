import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';
import { getStoneTexture, getWoodTexture } from '../../utils/proceduralTextures';
import ElephantModel from '../animals/ElephantModel';

let cachedHomeGeos = null;
function getHomeGeometries() {
  if (cachedHomeGeos) return cachedHomeGeos;

  const rock = new THREE.DodecahedronGeometry(0.32, 1);
  const sphere = new THREE.SphereGeometry(1, 14, 12);
  const grassBlade = createTeardropTuft(0.05, 0.22, 0.45);
  const leaf = createTeardropTuft(0.09, 0.28, 0.35);

  const nestBowl = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.24, 0.03],
      [0.36, 0.14],
      [0.42, 0.28],
      [0.35, 0.3],
      [0.28, 0.16],
      [0.16, 0.08],
      [0.0, 0.06],
    ],
    { radialSegments: 26, curveSamples: 20, scaleX: 1.05, scaleZ: 1.0 }
  );

  const hiveBody = createSculptedLathe(
    [
      [0.0, -0.32],
      [0.22, -0.26],
      [0.34, -0.14],
      [0.3, -0.02],
      [0.35, 0.08],
      [0.26, 0.22],
      [0.16, 0.32],
      [0.0, 0.38],
    ],
    { radialSegments: 26, curveSamples: 26, scaleX: 1.0, scaleZ: 1.0 }
  );

  const treeTrunk = createTaperedTube(
    [
      [0, 0, 0],
      [-0.02, 0.45, 0.02],
      [-0.08, 0.92, 0.04],
      [-0.14, 1.38, 0.02],
    ],
    { startRadius: 0.1, endRadius: 0.06, tubularSegments: 16, radialSegments: 10 }
  );

  const branchArm = createTaperedTube(
    [
      [0, 0, 0],
      [-0.18, 0.06, 0.06],
      [-0.42, 0.08, 0.12],
      [-0.56, 0.12, 0.12],
    ],
    { startRadius: 0.068, endRadius: 0.04, tubularSegments: 14, radialSegments: 8 }
  );

  const hexCell = new THREE.CylinderGeometry(0.052, 0.052, 0.04, 6);
  hexCell.rotateX(Math.PI / 2);

  const burrowMound = createSculptedLathe(
    [
      [0.0, 0.72],
      [0.36, 0.66],
      [0.64, 0.42],
      [0.78, 0.12],
      [0.82, 0.0],
    ],
    { radialSegments: 26, curveSamples: 18, scaleX: 1.08, scaleZ: 0.85 }
  );

  const pineCone = new THREE.ConeGeometry(0.36, 0.68, 10);
  const fenceBeam = new THREE.BoxGeometry(0.64, 0.045, 0.038);
  const fencePost = new THREE.CylinderGeometry(0.036, 0.04, 0.36, 10);
  const hayBale = new THREE.CylinderGeometry(0.16, 0.16, 0.26, 16);
  hayBale.rotateZ(Math.PI / 2);
  const flowerStem = new THREE.CylinderGeometry(0.011, 0.014, 0.12, 8);

  cachedHomeGeos = {
    rock,
    sphere,
    grassBlade,
    leaf,
    nestBowl,
    hiveBody,
    treeTrunk,
    branchArm,
    hexCell,
    burrowMound,
    pineCone,
    fenceBeam,
    fencePost,
    hayBale,
    flowerStem,
  };
  return cachedHomeGeos;
}

function GrassTuft({ position, scale = 1, color = '#4ADE80' }) {
  const { grassBlade } = getHomeGeometries();
  return (
    <group position={position} scale={scale}>
      <mesh geometry={grassBlade} rotation={[0.08, 0, 0.12]} castShadow>
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
      <mesh geometry={grassBlade} position={[-0.04, 0, 0.02]} rotation={[-0.1, 0.4, 0.3]} scale={0.85} castShadow>
        <meshStandardMaterial color="#86EFAC" roughness={0.82} />
      </mesh>
      <mesh geometry={grassBlade} position={[0.04, 0, -0.02]} rotation={[0.1, -0.3, -0.28]} scale={0.88} castShadow>
        <meshStandardMaterial color={color} roughness={0.82} />
      </mesh>
    </group>
  );
}

/**
 * 1 & 7. LION / FOX -> ROCKY / WOODLAND DEN
 * Wide stone arch shelter with shaded interior; adds forest pines/ferns when variant="forest".
 */
export function DenHome({ variant = 'savanna' }) {
  const { rock, treeTrunk, pineCone } = getHomeGeometries();
  const isForest = variant === 'forest';
  const stoneMap = getStoneTexture();
  const woodMap = getWoodTexture();
  return (
    <group position={[0.68, 0, -0.14]} rotation={[0, -0.42, 0]}>
      {isForest && (
        <group position={[0.45, 0, -0.45]}>
          <mesh geometry={treeTrunk} scale={[0.9, 0.9, 0.9]} castShadow>
            <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.12, 0.92, 0]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.84} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.14, 1.28, 0]} scale={0.78} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.84} />
          </mesh>
        </group>
      )}
      {/* Cozy Cave Floor Bed */}
      <mesh position={[0, 0.025, -0.08]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.74, 28]} />
        <meshStandardMaterial color="#64748B" map={stoneMap} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.032, -0.12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.52, 24]} />
        <meshStandardMaterial color="#D6D3D1" map={stoneMap} roughness={0.92} />
      </mesh>

      {/* Dark Shadowed Inner Cave Backdrop */}
      <mesh position={[0, 0.52, -0.44]} scale={[2.1, 1.85, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.38, 16, 14]} />
        <meshStandardMaterial color="#334155" roughness={0.95} />
      </mesh>

      {/* Left & Right Rock Pillars */}
      <mesh geometry={rock} position={[-0.64, 0.34, 0.08]} scale={[0.95, 1.25, 1.05]} rotation={[0.2, 0.5, 0.1]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[-0.58, 0.74, -0.04]} scale={[0.82, 0.9, 0.92]} rotation={[-0.2, 0.2, -0.25]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.64, 0.34, 0.08]} scale={[0.95, 1.25, 1.05]} rotation={[-0.1, -0.4, -0.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.58, 0.74, -0.04]} scale={[0.82, 0.9, 0.92]} rotation={[0.2, -0.3, 0.22]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>

      {/* Rocky Cave Roof & Arch Capstones (plenty of clearance: y ~ 1.15) */}
      <mesh geometry={rock} position={[-0.3, 1.06, -0.08]} scale={[1.05, 0.78, 1.1]} rotation={[0.1, 0.3, 0.2]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.28, 1.05, -0.08]} scale={[1.02, 0.76, 1.08]} rotation={[-0.1, -0.4, -0.18]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0, 1.18, -0.14]} scale={[1.18, 0.72, 1.12]} rotation={[0.15, 0.2, 0.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>

      {/* Savanna Grass Accents on Den */}
      <GrassTuft position={[-0.72, 0.0, 0.36]} scale={0.95} color="#84CC16" />
      <GrassTuft position={[0.72, 0.0, 0.36]} scale={0.9} color="#65A30D" />
      <GrassTuft position={[0.04, 1.36, -0.12]} scale={0.75} color="#84CC16" />
    </group>
  );
}

/**
 * 2. RABBIT -> UNDERGROUND BURROW
 * Lush grassy mound with visible tunnel entrance & animated cutaway reveal of cozy interior.
 */
export function BurrowHome({ revealInterior = false }) {
  const coverRef = useRef();
  const coverMatRef = useRef();
  const { sphere } = getHomeGeometries();

  useFrame((_, delta) => {
    if (!coverRef.current || !coverMatRef.current) return;
    const targetOpacity = revealInterior ? 0.06 : 0.92;
    const targetScaleY = revealInterior ? 0.15 : 1.0;
    coverMatRef.current.opacity = THREE.MathUtils.lerp(
      coverMatRef.current.opacity,
      targetOpacity,
      Math.min(1, delta * 4.5)
    );
    coverRef.current.scale.y = THREE.MathUtils.lerp(
      coverRef.current.scale.y,
      targetScaleY,
      Math.min(1, delta * 4.5)
    );
    coverRef.current.visible = coverMatRef.current.opacity > 0.08;
  });

  return (
    <group position={[0.68, 0, -0.08]} rotation={[0, -0.26, 0]}>
      {/* Warm Soil Chamber Floor */}
      <mesh position={[0.04, 0.03, 0.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.76, 28]} />
        <meshStandardMaterial color="#78350F" roughness={0.92} />
      </mesh>

      {/* Cozy Straw / Hay Nesting Bed inside Burrow */}
      <mesh position={[0.08, 0.045, -0.02]} scale={[1.25, 0.25, 0.95]} receiveShadow>
        <sphereGeometry args={[0.38, 18, 12]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.9} />
      </mesh>

      {/* Back & Right Curved Earth Chamber Walls (tall clearance for Rabbit ears) */}
      <mesh position={[0.08, 0.54, -0.4]} scale={[1.75, 1.38, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.45, 20, 14]} />
        <meshStandardMaterial color="#92400E" roughness={0.92} />
      </mesh>
      <mesh position={[0.64, 0.46, -0.06]} scale={[0.68, 1.25, 1.0]} castShadow receiveShadow>
        <sphereGeometry args={[0.4, 16, 12]} />
        <meshStandardMaterial color="#78350F" roughness={0.92} />
      </mesh>

      {/* Grassy Mound Canopy Arch above Cutaway (bottom clearance ~0.95) */}
      <mesh position={[0.08, 1.15, -0.12]} scale={[1.9, 0.55, 1.28]} castShadow receiveShadow>
        <sphereGeometry args={[0.46, 22, 14]} />
        <meshStandardMaterial color="#4ADE80" roughness={0.85} />
      </mesh>

      {/* Visible Tunnel Entrance Arch on Left Side */}
      <group position={[-0.64, 0.34, 0.12]} rotation={[0, -0.45, 0]}>
        <mesh scale={[0.65, 1.05, 0.85]}>
          <torusGeometry args={[0.3, 0.09, 12, 22, Math.PI]} />
          <meshStandardMaterial color="#A16207" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.02, -0.04]} scale={[0.92, 1.15, 0.3]}>
          <circleGeometry args={[0.26, 18]} />
          <meshStandardMaterial color="#29170B" roughness={0.95} />
        </mesh>
      </group>

      {/* Cute 3D Carrot Waiting Inside the Burrow Chamber */}
      <group position={[0.42, 0.14, -0.06]} rotation={[0.2, 0.3, -1.15]}>
        <mesh castShadow>
          <coneGeometry args={[0.055, 0.2, 12]} />
          <meshStandardMaterial color="#F97316" roughness={0.65} />
        </mesh>
        <mesh geometry={sphere} position={[0, 0.11, 0]} scale={[0.04, 0.06, 0.04]}>
          <meshStandardMaterial color="#22C55E" roughness={0.7} />
        </mesh>
      </group>

      {/* Grass Tufts on Mound Roof */}
      <GrassTuft position={[-0.18, 1.38, -0.08]} scale={0.95} color="#22C55E" />
      <GrassTuft position={[0.24, 1.36, -0.12]} scale={0.88} color="#4ADE80" />

      {/* Front Grassy Earth Cutaway Flap that opens smoothly when Rabbit enters */}
      <mesh ref={coverRef} position={[0.06, 0.45, 0.36]} scale={[1.55, 1.25, 0.45]}>
        <sphereGeometry args={[0.38, 18, 12]} />
        <meshStandardMaterial
          ref={coverMatRef}
          color="#65A30D"
          transparent
          opacity={0.92}
          roughness={0.88}
        />
      </mesh>
    </group>
  );
}

/**
 * 3. BIRD -> TWIG & LEAF NEST ON A TREE BRANCH
 */
export function NestHome() {
  const { treeTrunk, branchArm, nestBowl, leaf, sphere } = getHomeGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={[0.78, 0, -0.14]} rotation={[0, -0.3, 0]}>
      {/* Tree Trunk & Forked Branch */}
      <mesh geometry={treeTrunk} position={[0.32, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 0.72, -0.06]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" map={woodMap} roughness={0.88} />
      </mesh>

      {/* Leafy Canopy Cluster above Nest */}
      <group position={[0.16, 1.4, -0.04]}>
        <mesh geometry={sphere} scale={[0.48, 0.3, 0.44]} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.8} />
        </mesh>
        <mesh geometry={sphere} position={[-0.28, -0.06, 0.08]} scale={[0.34, 0.22, 0.32]} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.8} />
        </mesh>
        <mesh geometry={sphere} position={[0.26, -0.04, -0.06]} scale={[0.32, 0.22, 0.32]} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.8} />
        </mesh>
      </group>

      {/* Woven Twig Nest on the Branch */}
      <group position={[-0.18, 0.82, 0.06]}>
        <mesh geometry={nestBowl} castShadow receiveShadow>
          <meshStandardMaterial color="#92400E" roughness={0.9} />
        </mesh>
        {/* Woven outer twig rings */}
        <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0.12]} castShadow>
          <torusGeometry args={[0.33, 0.036, 8, 22]} />
          <meshStandardMaterial color="#B45309" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0.08, -0.15]} castShadow>
          <torusGeometry args={[0.36, 0.032, 8, 22]} />
          <meshStandardMaterial color="#78350F" roughness={0.92} />
        </mesh>
        {/* Cozy Soft Cream Inner Nest Lining */}
        <mesh position={[0, 0.11, 0]} scale={[1.0, 0.32, 1.0]}>
          <sphereGeometry args={[0.27, 16, 10]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.9} />
        </mesh>
        {/* Cute Leaves Tucked into Nest Rim */}
        <mesh geometry={leaf} position={[-0.36, 0.22, 0.08]} rotation={[0.4, 0.3, 0.9]} scale={0.85} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.75} />
        </mesh>
        <mesh geometry={leaf} position={[0.35, 0.2, 0.1]} rotation={[0.4, -0.3, -0.85]} scale={0.82} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.75} />
        </mesh>
      </group>

      <GrassTuft position={[0.32, 0, 0.14]} scale={0.9} color="#4ADE80" />
    </group>
  );
}

const HELPER_BEES = [
  { radius: 0.56, y: 1.05, speed: 2.3, phase: 0 },
  { radius: 0.52, y: 0.72, speed: -2.0, phase: 2.1 },
  { radius: 0.48, y: 1.24, speed: 1.7, phase: 4.2 },
];

/**
 * 4. BEE -> HANGING BEEHIVE WITH HONEYCOMB DETAILS & FLYING BEES
 */
export function BeehiveHome() {
  const beesRef = useRef();
  const { treeTrunk, branchArm, hiveBody, hexCell, leaf, sphere } = getHomeGeometries();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!beesRef.current) return;
    beesRef.current.children.forEach((bee, idx) => {
      const cfg = HELPER_BEES[idx];
      const angle = t * cfg.speed + cfg.phase;
      bee.position.x = -0.18 + Math.cos(angle) * cfg.radius;
      bee.position.z = 0.06 + Math.sin(angle) * cfg.radius;
      bee.position.y = cfg.y + Math.sin(t * 4.5 + cfg.phase) * 0.08;
      bee.rotation.y = -angle + (cfg.speed > 0 ? 0 : Math.PI);
    });
  });

  return (
    <group position={[0.78, 0, -0.12]} rotation={[0, -0.34, 0]}>
      {/* Tree Trunk & Branch Supporting Hive */}
      <mesh geometry={treeTrunk} position={[0.34, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" roughness={0.88} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 1.18, -0.04]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" roughness={0.88} />
      </mesh>
      <mesh geometry={leaf} position={[-0.36, 1.28, 0.06]} rotation={[0.5, 0.2, 0.8]} castShadow>
        <meshStandardMaterial color="#22C55E" roughness={0.75} />
      </mesh>
      <mesh geometry={leaf} position={[0.16, 1.38, -0.02]} rotation={[0.4, -0.3, -0.6]} castShadow>
        <meshStandardMaterial color="#4ADE80" roughness={0.75} />
      </mesh>

      {/* Tiered Golden Beehive */}
      <group position={[-0.18, 0.88, 0.06]}>
        <mesh geometry={hiveBody} castShadow receiveShadow>
          <meshStandardMaterial color="#F59E0B" roughness={0.62} />
        </mesh>

        {/* Dark Rounded Hive Entrance Facing Left-Front */}
        <mesh position={[-0.16, -0.1, 0.28]} rotation={[0, -0.48, 0]} scale={[0.9, 1.15, 0.65]}>
          <sphereGeometry args={[0.1, 14, 12]} />
          <meshStandardMaterial color="#451A03" roughness={0.8} />
        </mesh>

        {/* Hexagonal Honeycomb Patch Detail */}
        <group position={[0.15, 0.02, 0.29]} rotation={[0, 0.45, 0]}>
          {[
            [0, 0, '#FBBF24'],
            [-0.08, 0.05, '#FDE047'],
            [0.08, 0.05, '#D97706'],
            [-0.08, -0.05, '#D97706'],
            [0.08, -0.05, '#FDE047'],
            [0, 0.095, '#FBBF24'],
          ].map(([hx, hy, col], idx) => (
            <mesh key={idx} geometry={hexCell} position={[hx, hy, 0]} castShadow>
              <meshStandardMaterial color={col} roughness={0.45} />
            </mesh>
          ))}
        </group>

        {/* Golden Honey Drop Accent */}
        <mesh geometry={sphere} position={[0.02, -0.32, 0.14]} scale={[0.045, 0.075, 0.045]}>
          <meshStandardMaterial color="#FDE047" roughness={0.22} />
        </mesh>
      </group>

      {/* Tiny Friendly Helper Bees Orbiting Nearby */}
      <group ref={beesRef}>
        {HELPER_BEES.map((_, idx) => (
          <group key={idx} scale={0.9}>
            <mesh geometry={sphere} scale={[0.055, 0.042, 0.042]} castShadow>
              <meshStandardMaterial color="#FACC15" roughness={0.5} />
            </mesh>
            <mesh geometry={sphere} position={[-0.01, 0, 0]} scale={[0.025, 0.044, 0.044]}>
              <meshStandardMaterial color="#292524" roughness={0.6} />
            </mesh>
            <mesh geometry={sphere} position={[0.01, 0.042, 0.022]} scale={[0.03, 0.008, 0.038]}>
              <meshStandardMaterial color="#E0F2FE" transparent opacity={0.85} />
            </mesh>
            <mesh geometry={sphere} position={[0.01, 0.042, -0.022]} scale={[0.03, 0.008, 0.038]}>
              <meshStandardMaterial color="#E0F2FE" transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * 5. DOG -> WOODEN KENNEL WITH HOLLOW ENTRANCE & COZY INTERIOR BED
 */
export function KennelHome() {
  const woodMap = getWoodTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.18}>
      {/* Wooden Base Floor */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.06, 0.96]} />
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.85} />
      </mesh>

      {/* Cozy Blue Cushioned Pet Bed Inside Kennel */}
      <mesh position={[0, 0.08, -0.04]} scale={[1.05, 0.32, 1.0]} receiveShadow>
        <cylinderGeometry args={[0.3, 0.33, 0.14, 20]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.1, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.052, 10, 22]} />
        <meshStandardMaterial color="#BAE6FD" roughness={0.82} />
      </mesh>

      {/* Left, Right & Back Hollow Wooden Walls */}
      <mesh position={[-0.43, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.8, 0.9]} />
        <meshStandardMaterial color="#D97736" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh position={[0.43, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.8, 0.9]} />
        <meshStandardMaterial color="#D97736" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.49, -0.43]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.88, 0.08]} />
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
      </mesh>

      {/* Front Top Header & Doorway Side Trim */}
      <mesh position={[0, 0.84, 0.42]} castShadow>
        <boxGeometry args={[0.9, 0.14, 0.08]} />
        <meshStandardMaterial color="#D97736" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh position={[-0.38, 0.44, 0.42]} castShadow>
        <boxGeometry args={[0.14, 0.78, 0.08]} />
        <meshStandardMaterial color="#F59E0B" map={woodMap} roughness={0.78} />
      </mesh>
      <mesh position={[0.38, 0.44, 0.42]} castShadow>
        <boxGeometry args={[0.14, 0.78, 0.08]} />
        <meshStandardMaterial color="#F59E0B" map={woodMap} roughness={0.78} />
      </mesh>

      {/* Pitched Terracotta-Red Roof */}
      <mesh position={[-0.28, 1.04, 0]} rotation={[0, 0, 0.54]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.09, 1.08]} />
        <meshStandardMaterial color="#EF4444" roughness={0.7} />
      </mesh>
      <mesh position={[0.28, 1.04, 0]} rotation={[0, 0, -0.54]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.09, 1.08]} />
        <meshStandardMaterial color="#DC2626" roughness={0.7} />
      </mesh>
      {/* Roof Ridge Cap */}
      <mesh position={[0, 1.21, 0]} castShadow>
        <boxGeometry args={[0.14, 0.08, 1.1]} />
        <meshStandardMaterial color="#B91C1C" roughness={0.72} />
      </mesh>

      {/* Cute Cream Name/Bone Plaque above Doorway */}
      <mesh position={[0, 0.87, 0.475]} castShadow>
        <boxGeometry args={[0.3, 0.1, 0.03]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.7} />
      </mesh>

      <GrassTuft position={[-0.64, 0, 0.36]} scale={0.9} color="#22C55E" />
      <GrassTuft position={[0.64, 0, 0.36]} scale={0.88} color="#4ADE80" />
    </group>
  );
}

/**
 * 6. ELEPHANT -> NO FIXED HOME (Open African Savanna Herd + Watering Hole)
 */
export function NoFixedHomeScene() {
  const herdRef = useRef();
  useFrame(({ clock }) => {
    if (!herdRef.current) return;
    const t = clock.getElapsedTime();
    herdRef.current.position.x = Math.sin(t * 0.45) * 0.08;
  });

  return (
    <group>
      {/* Acacia Shade Tree on Right-Back */}
      <group position={[1.18, 0, -0.88]} scale={0.95}>
        <mesh position={[0, 0.62, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.09, 1.24, 12]} />
          <meshStandardMaterial color="#854D0E" roughness={0.88} />
        </mesh>
        <mesh position={[0, 1.26, 0]} scale={[0.72, 0.22, 0.58]} castShadow>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#65A30D" roughness={0.85} />
        </mesh>
      </group>

      {/* Friendly Companion Elephants Showing Herd Travel (clear of watering hole) */}
      <group ref={herdRef}>
        <group position={[-0.36, 0, -1.16]} rotation={[0, 0.55, 0]} scale={0.46}>
          <ElephantModel mood="idle" action="walk" />
        </group>
        <group position={[0.64, 0, -1.04]} rotation={[0, 0.42, 0]} scale={0.36}>
          <ElephantModel mood="happy" action="walk" />
        </group>
      </group>
    </group>
  );
}

/**
 * 8. HORSE -> WOODEN STABLE WITH WIDE STALL DOORWAY & HAY
 */
export function StableHome() {
  const { hayBale } = getHomeGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.18}>
      {/* Timber Base Floor & Straw Bed */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.04, 0.06, 1.04]} />
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.065, -0.04]} receiveShadow>
        <boxGeometry args={[0.84, 0.03, 0.84]} />
        <meshStandardMaterial color="#FDE047" roughness={0.92} />
      </mesh>

      {/* Tall Timber Walls (doorway clearance ~1.02 * 1.18 = 1.20) */}
      <mesh position={[-0.48, 0.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.98, 0.98]} />
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.82} />
      </mesh>
      <mesh position={[0.48, 0.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.98, 0.98]} />
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.54, -0.48]} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.98, 0.08]} />
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.84} />
      </mesh>

      {/* Front Timber Frame & Top Header Beam */}
      <mesh position={[0, 1.02, 0.46]} castShadow>
        <boxGeometry args={[1.02, 0.14, 0.08]} />
        <meshStandardMaterial color="#D97706" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh position={[-0.44, 0.52, 0.46]} castShadow>
        <boxGeometry args={[0.12, 0.94, 0.08]} />
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.84} />
      </mesh>
      <mesh position={[0.44, 0.52, 0.46]} castShadow>
        <boxGeometry args={[0.12, 0.94, 0.08]} />
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.84} />
      </mesh>

      {/* Pitched Warm Barn Roof */}
      <mesh position={[-0.31, 1.22, 0]} rotation={[0, 0, 0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.09, 1.16]} />
        <meshStandardMaterial color="#9A3412" roughness={0.76} />
      </mesh>
      <mesh position={[0.31, 1.22, 0]} rotation={[0, 0, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.09, 1.16]} />
        <meshStandardMaterial color="#7C2D12" roughness={0.76} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.14, 0.08, 1.18]} />
        <meshStandardMaterial color="#451A03" roughness={0.78} />
      </mesh>

      {/* Golden Hay Bale Beside Stall */}
      <mesh geometry={hayBale} position={[0.72, 0.16, 0.24]} rotation={[0, 0.4, 0]} castShadow>
        <meshStandardMaterial color="#FBBF24" roughness={0.88} />
      </mesh>
      <GrassTuft position={[-0.7, 0, 0.36]} scale={0.95} color="#4ADE80" />
    </group>
  );
}

/**
 * 9. COW -> FARM COWSHED WITH OPEN SHELTER, FEEDING TROUGH & FENCES
 */
export function CowshedHome() {
  const { hayBale, fenceBeam, fencePost } = getHomeGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.16}>
      {/* Shed Floor & Straw */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.06, 0.06, 1.02]} />
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.065, -0.05]} receiveShadow>
        <boxGeometry args={[0.88, 0.03, 0.8]} />
        <meshStandardMaterial color="#FDE68A" roughness={0.92} />
      </mesh>

      {/* Barn-Red Shed Walls with Cream Timber Posts */}
      <mesh position={[-0.49, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.86, 0.94]} />
        <meshStandardMaterial color="#DC2626" map={woodMap} roughness={0.78} />
      </mesh>
      <mesh position={[0.49, 0.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.86, 0.94]} />
        <meshStandardMaterial color="#DC2626" map={woodMap} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.48, -0.46]} castShadow receiveShadow>
        <boxGeometry args={[1.02, 0.86, 0.08]} />
        <meshStandardMaterial color="#B91C1C" map={woodMap} roughness={0.8} />
      </mesh>

      {/* Cream Front Posts & Top Beam */}
      <mesh position={[-0.46, 0.48, 0.44]} castShadow>
        <boxGeometry args={[0.1, 0.86, 0.1]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
      </mesh>
      <mesh position={[0.46, 0.48, 0.44]} castShadow>
        <boxGeometry args={[0.1, 0.86, 0.1]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.9, 0.44]} castShadow>
        <boxGeometry args={[1.04, 0.12, 0.1]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
      </mesh>

      {/* Slanted Farm Shed Roof */}
      <mesh position={[0, 1.0, -0.02]} rotation={[0.16, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.22, 0.08, 1.18]} />
        <meshStandardMaterial color="#991B1B" roughness={0.74} />
      </mesh>

      {/* Hay Bale & Short Pasture Fence Accent */}
      <mesh geometry={hayBale} position={[-0.72, 0.16, 0.2]} rotation={[0, -0.3, 0]} castShadow>
        <meshStandardMaterial color="#FBBF24" roughness={0.88} />
      </mesh>
      <group position={[0.74, 0.18, 0.28]} rotation={[0, -0.7, 0]}>
        <mesh geometry={fencePost} position={[-0.25, 0, 0]} castShadow>
          <meshStandardMaterial color="#92400E" roughness={0.86} />
        </mesh>
        <mesh geometry={fencePost} position={[0.25, 0, 0]} castShadow>
          <meshStandardMaterial color="#92400E" roughness={0.86} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, 0.06, 0]} castShadow>
          <meshStandardMaterial color="#B45309" roughness={0.84} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, -0.06, 0]} castShadow>
          <meshStandardMaterial color="#B45309" roughness={0.84} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 10. SQUIRREL -> LEAFY TREE NEST (DREY) IN HIGH FOREST TREE
 */
export function TreeDreyHome() {
  const { treeTrunk, branchArm, nestBowl, leaf, sphere } = getHomeGeometries();
  const woodMap = getWoodTexture();
  return (
    <group position={[0.78, 0, -0.14]} rotation={[0, -0.3, 0]}>
      {/* Tall Oak Trunk & Branch */}
      <mesh geometry={treeTrunk} position={[0.32, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 0.72, -0.06]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" map={woodMap} roughness={0.88} />
      </mesh>

      {/* Lush Tree Canopy */}
      <group position={[0.16, 1.44, -0.04]}>
        <mesh geometry={sphere} scale={[0.52, 0.34, 0.48]} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.82} />
        </mesh>
        <mesh geometry={sphere} position={[-0.28, -0.05, 0.08]} scale={[0.36, 0.24, 0.34]} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.82} />
        </mesh>
        <mesh geometry={sphere} position={[0.28, -0.04, -0.06]} scale={[0.34, 0.24, 0.34]} castShadow>
          <meshStandardMaterial color="#15803D" roughness={0.82} />
        </mesh>
      </group>

      {/* Squirrel's Rounded Leaf-and-Twig Drey */}
      <group position={[-0.18, 0.84, 0.06]}>
        <mesh geometry={nestBowl} scale={0.92} castShadow receiveShadow>
          <meshStandardMaterial color="#78350F" roughness={0.9} />
        </mesh>
        {/* Leafy Domed Top Roof Leaving Open Front Hollow */}
        <mesh geometry={sphere} position={[0.04, 0.34, -0.08]} scale={[0.34, 0.24, 0.3]} castShadow>
          <meshStandardMaterial color="#15803D" roughness={0.84} />
        </mesh>
        <mesh geometry={leaf} position={[-0.32, 0.2, 0.08]} rotation={[0.4, 0.2, 0.85]} scale={0.88} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.76} />
        </mesh>
        <mesh geometry={leaf} position={[0.3, 0.22, 0.1]} rotation={[0.4, -0.3, -0.82]} scale={0.85} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.76} />
        </mesh>
      </group>

      <GrassTuft position={[0.32, 0, 0.14]} scale={0.92} color="#22C55E" />
    </group>
  );
}

/**
 * Simple grassy/garden ground details around the perimeter for Activity 2 (never spoils the home).
 */
export function HomeActivityEnvironment({ envType = 'grassy-meadow' }) {
  const { rock, sphere, grassBlade, flowerStem, pineCone, treeTrunk, fenceBeam, fencePost } = getHomeGeometries();
  const isFlowerMeadow = envType === 'flower-meadow';
  const isRocky = envType === 'grassy-rocks';
  const isSavanna = envType === 'savanna-water';
  const isForest = envType === 'forest-woods';
  const isFarm = envType === 'farm-pasture';

  return (
    <group>
      <GrassTuft position={[-1.45, 0, -0.95]} scale={1.05} color="#4ADE80" />
      <GrassTuft position={[-0.95, 0, -1.35]} scale={1.1} color="#22C55E" />
      <GrassTuft position={[0.15, 0, -1.52]} scale={0.95} color="#4ADE80" />
      <GrassTuft position={[-1.55, 0, 0.35]} scale={0.92} color="#86EFAC" />

      {isSavanna && (
        <group position={[-1.08, 0.015, -0.88]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[0.44, 24]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.18} transparent opacity={0.9} />
          </mesh>
          <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.25, 0.32, 22]} />
            <meshStandardMaterial color="#BAE6FD" transparent opacity={0.75} roughness={0.2} />
          </mesh>
        </group>
      )}

      {isForest && (
        <group position={[-1.32, 0, -0.96]} scale={0.86}>
          <mesh geometry={treeTrunk} castShadow>
            <meshStandardMaterial color="#7C4520" roughness={0.88} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.12, 0.96, 0]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.84} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.14, 1.32, 0]} scale={0.78} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.84} />
          </mesh>
        </group>
      )}

      {isFarm && (
        <group position={[-1.12, 0.18, -1.04]} rotation={[0, 0.45, 0]}>
          <mesh geometry={fencePost} position={[-0.28, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" roughness={0.86} />
          </mesh>
          <mesh geometry={fencePost} position={[0.28, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" roughness={0.86} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, 0.06, 0]} castShadow>
            <meshStandardMaterial color="#B45309" roughness={0.84} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, -0.06, 0]} castShadow>
            <meshStandardMaterial color="#B45309" roughness={0.84} />
          </mesh>
        </group>
      )}

      {isRocky ? (
        <>
          <mesh geometry={rock} position={[-1.25, 0.08, -1.05]} scale={[0.95, 0.55, 0.85]} castShadow receiveShadow>
            <meshStandardMaterial color="#94A3B8" roughness={0.88} flatShading />
          </mesh>
          <mesh geometry={rock} position={[-0.6, 0.06, -1.38]} scale={[0.7, 0.45, 0.65]} castShadow receiveShadow>
            <meshStandardMaterial color="#A8A29E" roughness={0.88} flatShading />
          </mesh>
        </>
      ) : (
        <mesh geometry={rock} position={[-1.28, 0.06, -1.08]} scale={[0.72, 0.42, 0.65]} castShadow receiveShadow>
          <meshStandardMaterial color="#CBD5E1" roughness={0.86} />
        </mesh>
      )}

      {(isFlowerMeadow || envType === 'sunny-garden' || envType === 'backyard-lawn' || isForest) &&
        [
          [-1.32, 0.14, -0.68, '#FB7185'],
          [-1.08, 0.14, -1.24, '#FBBF24'],
          [0.08, 0.14, -1.42, isFlowerMeadow ? '#A78BFA' : '#F472B6'],
          ...(isFlowerMeadow
            ? [
                [-1.48, 0.14, 0.12, '#FBBF24'],
                [-0.55, 0.14, -1.46, '#FB7185'],
              ]
            : []),
        ].map(([x, y, z, col], idx) => (
          <group key={idx} position={[x, 0, z]}>
            <mesh geometry={flowerStem} position={[0, y * 0.45, 0]} castShadow>
              <meshStandardMaterial color="#16A34A" roughness={0.78} />
            </mesh>
            <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.45, idx, 0.35]} scale={0.55}>
              <meshStandardMaterial color="#22C55E" roughness={0.8} />
            </mesh>
            <mesh geometry={sphere} position={[0, y, 0]} scale={0.055} castShadow>
              <meshStandardMaterial color={col} roughness={0.55} />
            </mesh>
          </group>
        ))}
    </group>
  );
}
