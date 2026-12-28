import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';
import {
  getBarkTexture,
  getHayTexture,
  getShingleTexture,
  getStoneTexture,
  getWaterTexture,
  getWoodTexture,
  getWovenTexture,
} from '../../utils/proceduralTextures';
import ElephantModel from '../animals/ElephantModel';

let cachedHomeGeos = null;
function getHomeGeometries() {
  if (cachedHomeGeos) return cachedHomeGeos;

  const rock = new THREE.DodecahedronGeometry(0.32, 1);
  const sphere = new THREE.SphereGeometry(1, 14, 12);
  const grassBlade = createTeardropTuft(0.05, 0.22, 0.45);
  const leaf = createTeardropTuft(0.09, 0.28, 0.35);
  const fernLeaf = createTeardropTuft(0.1, 0.32, 0.3);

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
    { startRadius: 0.11, endRadius: 0.062, tubularSegments: 16, radialSegments: 12 }
  );

  const branchArm = createTaperedTube(
    [
      [0, 0, 0],
      [-0.18, 0.06, 0.06],
      [-0.42, 0.08, 0.12],
      [-0.56, 0.12, 0.12],
    ],
    { startRadius: 0.072, endRadius: 0.042, tubularSegments: 14, radialSegments: 10 }
  );

  const rootFlare = new THREE.ConeGeometry(0.16, 0.22, 8);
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

  const pineCone = new THREE.ConeGeometry(0.36, 0.68, 12);
  const fenceBeam = new THREE.BoxGeometry(0.64, 0.048, 0.04);
  const fencePost = new THREE.CylinderGeometry(0.036, 0.042, 0.38, 10);
  const hayBale = new THREE.CylinderGeometry(0.16, 0.16, 0.28, 18);
  hayBale.rotateZ(Math.PI / 2);
  const twineBand = new THREE.TorusGeometry(0.164, 0.011, 8, 22);
  twineBand.rotateY(Math.PI / 2);

  const flowerStem = new THREE.CylinderGeometry(0.01, 0.013, 0.13, 8);
  const flowerPetal = new THREE.SphereGeometry(0.036, 10, 8);
  const milkCan = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.075, 0.0],
      [0.08, 0.17],
      [0.052, 0.23],
      [0.048, 0.27],
      [0.058, 0.285],
      [0.0, 0.29],
    ],
    { radialSegments: 16, curveSamples: 12 }
  );
  const bowlOuter = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.095, 0.0],
      [0.115, 0.068],
      [0.105, 0.074],
      [0.085, 0.022],
      [0.0, 0.02],
    ],
    { radialSegments: 18, curveSamples: 10 }
  );
  const horseshoe = new THREE.TorusGeometry(0.065, 0.016, 8, 16, Math.PI * 1.45);
  const rope = new THREE.CylinderGeometry(0.018, 0.018, 0.26, 8);

  cachedHomeGeos = {
    rock,
    sphere,
    grassBlade,
    leaf,
    fernLeaf,
    nestBowl,
    hiveBody,
    treeTrunk,
    branchArm,
    rootFlare,
    hexCell,
    burrowMound,
    pineCone,
    fenceBeam,
    fencePost,
    hayBale,
    twineBand,
    flowerStem,
    flowerPetal,
    milkCan,
    bowlOuter,
    horseshoe,
    rope,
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

function HomeFlower({ position = [0, 0, 0], height = 0.14, color = '#FB7185', seed = 0 }) {
  const { flowerStem, flowerPetal, grassBlade, sphere } = getHomeGeometries();
  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh geometry={flowerStem} position={[0, height * 0.48, 0]} castShadow>
        <meshStandardMaterial color="#15803D" roughness={0.78} />
      </mesh>
      <mesh geometry={grassBlade} position={[0, 0, 0]} rotation={[0.52, seed, 0.34]} scale={0.48}>
        <meshStandardMaterial color="#22C55E" roughness={0.8} />
      </mesh>
      <group position={[0, height, 0]}>
        {[0, 1, 2, 3, 4].map((p) => {
          const ang = (p / 5) * Math.PI * 2 + seed * 0.3;
          return (
            <mesh
              key={p}
              geometry={flowerPetal}
              position={[Math.cos(ang) * 0.032, 0, Math.sin(ang) * 0.032]}
              scale={[1.05, 0.42, 0.85]}
              rotation={[0, -ang, 0]}
              castShadow
            >
              <meshStandardMaterial color={color} roughness={0.48} />
            </mesh>
          );
        })}
        <mesh geometry={sphere} position={[0, 0.01, 0]} scale={0.024}>
          <meshStandardMaterial color="#FACC15" roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
}

function HomeFern({ position, scale = 1 }) {
  const { fernLeaf } = getHomeGeometries();
  return (
    <group position={position} scale={scale}>
      {[-0.8, -0.25, 0.35, 0.9].map((ang, i) => (
        <mesh key={i} geometry={fernLeaf} rotation={[0.85, ang, 0]} scale={0.78} castShadow>
          <meshStandardMaterial color={i % 2 === 0 ? '#16A34A' : '#22C55E'} roughness={0.78} />
        </mesh>
      ))}
    </group>
  );
}

function TwinedHayBale({ position, rotation = [0, 0, 0] }) {
  const { hayBale, twineBand } = getHomeGeometries();
  const hayMap = getHayTexture();
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={hayBale} castShadow receiveShadow>
        <meshStandardMaterial color="#F59E0B" map={hayMap} roughness={0.88} />
      </mesh>
      <mesh geometry={twineBand} position={[-0.08, 0, 0]}>
        <meshStandardMaterial color="#78350F" roughness={0.9} />
      </mesh>
      <mesh geometry={twineBand} position={[0.08, 0, 0]}>
        <meshStandardMaterial color="#78350F" roughness={0.9} />
      </mesh>
    </group>
  );
}

/**
 * 1 & 7. LION / FOX -> ROCKY / WOODLAND DEN
 * Layered stone arch shelter with mossy boulders, slate ledge & shaded interior.
 */
export function DenHome({ variant = 'savanna' }) {
  const { rock, treeTrunk, pineCone, rootFlare } = getHomeGeometries();
  const isForest = variant === 'forest';
  const stoneMap = getStoneTexture();
  const barkMap = getBarkTexture();

  return (
    <group position={[0.68, 0, -0.14]} rotation={[0, -0.42, 0]}>
      {isForest && (
        <group position={[0.45, 0, -0.45]}>
          <mesh geometry={rootFlare} position={[0, 0.09, 0]} castShadow>
            <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
          </mesh>
          <mesh geometry={treeTrunk} scale={[0.92, 0.92, 0.92]} castShadow>
            <meshStandardMaterial color="#7C4520" map={barkMap} roughness={0.9} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.12, 0.9, 0]} castShadow>
            <meshStandardMaterial color="#15803D" roughness={0.84} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.13, 1.24, 0]} scale={0.8} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.84} />
          </mesh>
          <mesh geometry={pineCone} position={[-0.14, 1.5, 0]} scale={0.58} castShadow>
            <meshStandardMaterial color="#22C55E" roughness={0.82} />
          </mesh>
        </group>
      )}

      {/* Flat Slate Entry Shelf & Cozy Stone Chamber Floor */}
      <mesh position={[0, 0.024, 0.14]} receiveShadow>
        <cylinderGeometry args={[0.72, 0.8, 0.048, 28]} />
        <meshStandardMaterial color="#64748B" map={stoneMap} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.036, -0.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.56, 26]} />
        <meshStandardMaterial color="#D6D3D1" map={stoneMap} roughness={0.92} />
      </mesh>

      {/* Dark Shadowed Inner Cave Backdrop */}
      <mesh position={[0, 0.52, -0.44]} scale={[2.12, 1.85, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.38, 16, 14]} />
        <meshStandardMaterial color="#1E293B" roughness={0.96} />
      </mesh>

      {/* Left & Right Stratified Rock Pillars */}
      <mesh geometry={rock} position={[-0.64, 0.34, 0.08]} scale={[0.98, 1.28, 1.08]} rotation={[0.2, 0.5, 0.1]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[-0.58, 0.74, -0.04]} scale={[0.84, 0.92, 0.94]} rotation={[-0.2, 0.2, -0.25]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.64, 0.34, 0.08]} scale={[0.98, 1.28, 1.08]} rotation={[-0.1, -0.4, -0.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.58, 0.74, -0.04]} scale={[0.84, 0.92, 0.94]} rotation={[0.2, -0.3, 0.22]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>

      {/* Rocky Cave Roof & Arch Capstones (tall clearance y ~ 1.15) */}
      <mesh geometry={rock} position={[-0.31, 1.06, -0.08]} scale={[1.08, 0.8, 1.12]} rotation={[0.1, 0.3, 0.2]} castShadow receiveShadow>
        <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0.29, 1.05, -0.08]} scale={[1.04, 0.78, 1.1]} rotation={[-0.1, -0.4, -0.18]} castShadow receiveShadow>
        <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
      </mesh>
      <mesh geometry={rock} position={[0, 1.2, -0.14]} scale={[1.22, 0.72, 1.16]} rotation={[0.15, 0.2, 0.05]} castShadow receiveShadow>
        <meshStandardMaterial color="#78716C" map={stoneMap} roughness={0.9} flatShading />
      </mesh>

      {/* Natural Moss Patches & Ferns/Grass */}
      <mesh geometry={rock} position={[-0.36, 1.28, -0.06]} scale={[0.62, 0.16, 0.56]} receiveShadow>
        <meshStandardMaterial color={isForest ? '#16A34A' : '#65A30D'} roughness={0.9} />
      </mesh>
      <mesh geometry={rock} position={[0.38, 0.9, 0.18]} scale={[0.38, 0.12, 0.3]} receiveShadow>
        <meshStandardMaterial color={isForest ? '#22C55E' : '#84CC16'} roughness={0.9} />
      </mesh>

      {isForest ? (
        <>
          <HomeFern position={[-0.78, 0, 0.34]} scale={0.92} />
          <HomeFern position={[0.78, 0, 0.34]} scale={0.88} />
        </>
      ) : (
        <>
          <GrassTuft position={[-0.72, 0.0, 0.36]} scale={0.95} color="#84CC16" />
          <GrassTuft position={[0.72, 0.0, 0.36]} scale={0.9} color="#65A30D" />
        </>
      )}
      <GrassTuft position={[0.04, 1.36, -0.12]} scale={0.78} color={isForest ? '#22C55E' : '#84CC16'} />
    </group>
  );
}

/**
 * 2. RABBIT -> UNDERGROUND BURROW
 * Lush grassy mound with visible tunnel entrance, carrot, flowers & cutaway reveal.
 */
export function BurrowHome({ revealInterior = false }) {
  const coverRef = useRef();
  const coverMatRef = useRef();
  const { sphere, rock } = getHomeGeometries();
  const hayMap = getHayTexture();
  const stoneMap = getStoneTexture();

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
        <circleGeometry args={[0.78, 28]} />
        <meshStandardMaterial color="#78350F" map={stoneMap} roughness={0.94} />
      </mesh>

      {/* Cozy Woven Straw / Hay Nesting Bed inside Burrow */}
      <mesh position={[0.08, 0.048, -0.02]} scale={[1.28, 0.26, 0.96]} receiveShadow>
        <sphereGeometry args={[0.38, 18, 12]} />
        <meshStandardMaterial color="#FDE047" map={hayMap} roughness={0.9} />
      </mesh>

      {/* Back & Right Curved Earth Chamber Walls */}
      <mesh position={[0.08, 0.54, -0.4]} scale={[1.76, 1.38, 0.72]} castShadow receiveShadow>
        <sphereGeometry args={[0.45, 20, 14]} />
        <meshStandardMaterial color="#92400E" map={stoneMap} roughness={0.92} />
      </mesh>
      <mesh position={[0.64, 0.46, -0.06]} scale={[0.68, 1.25, 1.0]} castShadow receiveShadow>
        <sphereGeometry args={[0.4, 16, 12]} />
        <meshStandardMaterial color="#78350F" map={stoneMap} roughness={0.92} />
      </mesh>

      {/* Grassy Mound Canopy Arch above Cutaway */}
      <mesh position={[0.08, 1.15, -0.12]} scale={[1.92, 0.56, 1.3]} castShadow receiveShadow>
        <sphereGeometry args={[0.46, 22, 14]} />
        <meshStandardMaterial color="#4ADE80" roughness={0.85} />
      </mesh>

      {/* Visible Tunnel Entrance Arch with Pebbles on Left Side */}
      <group position={[-0.64, 0.34, 0.12]} rotation={[0, -0.45, 0]}>
        <mesh scale={[0.66, 1.06, 0.86]}>
          <torusGeometry args={[0.3, 0.095, 12, 22, Math.PI]} />
          <meshStandardMaterial color="#A16207" map={stoneMap} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.02, -0.04]} scale={[0.92, 1.15, 0.3]}>
          <circleGeometry args={[0.26, 18]} />
          <meshStandardMaterial color="#29170B" roughness={0.95} />
        </mesh>
        <mesh geometry={rock} position={[-0.28, -0.28, 0.12]} scale={[0.28, 0.18, 0.24]} castShadow>
          <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.86} />
        </mesh>
        <mesh geometry={rock} position={[0.28, -0.28, 0.1]} scale={[0.24, 0.16, 0.22]} castShadow>
          <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.86} />
        </mesh>
      </group>

      {/* Detailed 3D Carrot Waiting Inside the Burrow Chamber */}
      <group position={[0.42, 0.14, -0.06]} rotation={[0.2, 0.3, -1.15]}>
        <mesh castShadow>
          <coneGeometry args={[0.056, 0.22, 14]} />
          <meshStandardMaterial color="#EA580C" roughness={0.55} />
        </mesh>
        <mesh geometry={sphere} position={[-0.015, 0.12, 0]} scale={[0.024, 0.062, 0.024]} rotation={[0, 0, 0.25]}>
          <meshStandardMaterial color="#16A34A" roughness={0.7} />
        </mesh>
        <mesh geometry={sphere} position={[0.015, 0.125, 0.01]} scale={[0.024, 0.065, 0.024]} rotation={[0.1, 0, -0.2]}>
          <meshStandardMaterial color="#22C55E" roughness={0.7} />
        </mesh>
      </group>

      {/* Rooted Wildflowers & Grass on Mound Roof */}
      <GrassTuft position={[-0.18, 1.38, -0.08]} scale={0.95} color="#22C55E" />
      <GrassTuft position={[0.26, 1.36, -0.12]} scale={0.88} color="#4ADE80" />
      <HomeFlower position={[0.05, 1.36, 0.04]} height={0.14} color="#FB7185" seed={0.8} />
      <HomeFlower position={[-0.34, 1.32, 0.02]} height={0.12} color="#FDE047" seed={2.1} />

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
 * 3. BIRD -> WOVEN TWIG & LEAF NEST ON A BARK-TEXTURED BRANCH
 */
export function NestHome() {
  const { treeTrunk, branchArm, rootFlare, nestBowl, leaf, sphere } = getHomeGeometries();
  const barkMap = getBarkTexture();
  const wovenMap = getWovenTexture();
  return (
    <group position={[0.78, 0, -0.14]} rotation={[0, -0.3, 0]}>
      {/* Bark-Textured Tree Trunk with Root Flare & Forked Branch */}
      <mesh geometry={rootFlare} position={[0.32, 0.09, -0.08]} castShadow>
        <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={treeTrunk} position={[0.32, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 0.72, -0.06]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" map={barkMap} roughness={0.88} />
      </mesh>

      {/* Lush Multi-Puff Canopy Cluster above Nest */}
      <group position={[0.16, 1.42, -0.04]}>
        <mesh geometry={sphere} scale={[0.5, 0.32, 0.46]} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.8} />
        </mesh>
        <mesh geometry={sphere} position={[-0.3, -0.06, 0.08]} scale={[0.36, 0.24, 0.34]} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.8} />
        </mesh>
        <mesh geometry={sphere} position={[0.28, -0.04, -0.06]} scale={[0.34, 0.23, 0.34]} castShadow>
          <meshStandardMaterial color="#15803D" roughness={0.8} />
        </mesh>
        <mesh geometry={sphere} position={[0.02, 0.18, 0.04]} scale={[0.32, 0.2, 0.3]} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.78} />
        </mesh>
      </group>

      {/* Woven Twig Nest on the Branch */}
      <group position={[-0.18, 0.82, 0.06]}>
        <mesh geometry={nestBowl} castShadow receiveShadow>
          <meshStandardMaterial color="#92400E" map={wovenMap} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0.12]} castShadow>
          <torusGeometry args={[0.33, 0.036, 8, 24]} />
          <meshStandardMaterial color="#B45309" map={wovenMap} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0.08, -0.15]} castShadow>
          <torusGeometry args={[0.36, 0.032, 8, 24]} />
          <meshStandardMaterial color="#78350F" map={wovenMap} roughness={0.92} />
        </mesh>
        {/* Cozy Soft Down Lining */}
        <mesh position={[0, 0.11, 0]} scale={[1.0, 0.32, 1.0]}>
          <sphereGeometry args={[0.27, 16, 10]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.92} />
        </mesh>
        {/* Leaves & Moss Tucked into Nest Rim */}
        <mesh geometry={leaf} position={[-0.36, 0.22, 0.08]} rotation={[0.4, 0.3, 0.9]} scale={0.88} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.72} />
        </mesh>
        <mesh geometry={leaf} position={[0.35, 0.2, 0.1]} rotation={[0.4, -0.3, -0.85]} scale={0.84} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.72} />
        </mesh>
        <mesh geometry={leaf} position={[0.02, 0.25, -0.33]} rotation={[0.2, 0, 0]} scale={0.7} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.72} />
        </mesh>
      </group>

      <GrassTuft position={[0.32, 0, 0.16]} scale={0.9} color="#4ADE80" />
      <HomeFlower position={[0.1, 0, 0.24]} height={0.13} color="#F472B6" seed={1.2} />
    </group>
  );
}

const HELPER_BEES = [
  { radius: 0.56, y: 1.05, speed: 2.3, phase: 0 },
  { radius: 0.52, y: 0.72, speed: -2.0, phase: 2.1 },
  { radius: 0.48, y: 1.24, speed: 1.7, phase: 4.2 },
];

/**
 * 4. BEE -> HANGING WOVEN BEEHIVE WITH HONEYCOMB, DRIPS & FLYING BEES
 */
export function BeehiveHome() {
  const beesRef = useRef();
  const { treeTrunk, branchArm, rootFlare, hiveBody, hexCell, leaf, sphere, rope } = getHomeGeometries();
  const barkMap = getBarkTexture();
  const wovenMap = getWovenTexture();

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
      <mesh geometry={rootFlare} position={[0.34, 0.09, -0.08]} castShadow>
        <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={treeTrunk} position={[0.34, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 1.26, -0.04]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" map={barkMap} roughness={0.88} />
      </mesh>
      {/* Hanging Twisted Rope / Stem Connecting Hive to Branch */}
      <mesh geometry={rope} position={[-0.18, 1.24, 0.06]} castShadow>
        <meshStandardMaterial color="#78350F" map={wovenMap} roughness={0.92} />
      </mesh>
      <mesh geometry={leaf} position={[-0.36, 1.38, 0.06]} rotation={[0.5, 0.2, 0.8]} castShadow>
        <meshStandardMaterial color="#22C55E" roughness={0.75} />
      </mesh>
      <mesh geometry={leaf} position={[0.16, 1.44, -0.02]} rotation={[0.4, -0.3, -0.6]} castShadow>
        <meshStandardMaterial color="#4ADE80" roughness={0.75} />
      </mesh>

      {/* Tiered Golden Woven Beehive */}
      <group position={[-0.18, 0.88, 0.06]}>
        <mesh geometry={hiveBody} castShadow receiveShadow>
          <meshStandardMaterial color="#F59E0B" map={wovenMap} roughness={0.58} />
        </mesh>

        {/* Dark Rounded Hive Entrance Facing Left-Front */}
        <mesh position={[-0.16, -0.1, 0.28]} rotation={[0, -0.48, 0]} scale={[0.9, 1.15, 0.65]}>
          <sphereGeometry args={[0.1, 14, 12]} />
          <meshStandardMaterial color="#451A03" roughness={0.85} />
        </mesh>
        {/* Beeswax Rim Around Entrance */}
        <mesh position={[-0.15, -0.1, 0.26]} rotation={[0, -0.48, 0]}>
          <torusGeometry args={[0.095, 0.018, 8, 18]} />
          <meshStandardMaterial color="#FBBF24" roughness={0.4} />
        </mesh>

        {/* Glossy Hexagonal Honeycomb Patch Detail */}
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
              <meshStandardMaterial color={col} roughness={0.28} metalness={0.08} />
            </mesh>
          ))}
        </group>

        {/* Glossy Golden Honey Drips */}
        <mesh geometry={sphere} position={[0.02, -0.33, 0.14]} scale={[0.042, 0.075, 0.042]}>
          <meshPhysicalMaterial color="#FDE047" roughness={0.14} clearcoat={0.9} clearcoatRoughness={0.08} />
        </mesh>
        <mesh geometry={sphere} position={[-0.08, -0.27, 0.2]} scale={[0.026, 0.052, 0.026]}>
          <meshPhysicalMaterial color="#FBBF24" roughness={0.14} clearcoat={0.9} clearcoatRoughness={0.08} />
        </mesh>
      </group>

      {/* Tiny Friendly Helper Bees Orbiting Nearby */}
      <group ref={beesRef}>
        {HELPER_BEES.map((_, idx) => (
          <group key={idx} scale={0.9}>
            <mesh geometry={sphere} scale={[0.055, 0.042, 0.042]} castShadow>
              <meshStandardMaterial color="#FACC15" roughness={0.48} />
            </mesh>
            <mesh geometry={sphere} position={[-0.01, 0, 0]} scale={[0.025, 0.044, 0.044]}>
              <meshStandardMaterial color="#292524" roughness={0.6} />
            </mesh>
            <mesh geometry={sphere} position={[0.01, 0.042, 0.022]} scale={[0.032, 0.008, 0.04]}>
              <meshStandardMaterial color="#E0F2FE" transparent opacity={0.85} />
            </mesh>
            <mesh geometry={sphere} position={[0.01, 0.042, -0.022]} scale={[0.032, 0.008, 0.04]}>
              <meshStandardMaterial color="#E0F2FE" transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      <HomeFlower position={[0.1, 0, 0.3]} height={0.14} color="#FDE047" seed={0.6} />
      <HomeFlower position={[-0.08, 0, 0.38]} height={0.12} color="#FB7185" seed={2.4} />
    </group>
  );
}

/**
 * 5. DOG -> SHINGLE-ROOFED WOODEN KENNEL WITH BED, BONE PLAQUE & WATER BOWL
 */
export function KennelHome() {
  const { bowlOuter, sphere } = getHomeGeometries();
  const woodMap = getWoodTexture();
  const shingleMap = getShingleTexture();
  const waterMap = getWaterTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.18}>
      {/* Wooden Deck Base Floor */}
      <mesh position={[0, 0.032, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.064, 1.04]} />
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.84} />
      </mesh>

      {/* Cozy Blue Cushioned Pet Bed Inside Kennel */}
      <mesh position={[0, 0.08, -0.04]} scale={[1.05, 0.32, 1.0]} receiveShadow>
        <cylinderGeometry args={[0.3, 0.33, 0.14, 20]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.1, -0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.28, 0.052, 10, 22]} />
        <meshStandardMaterial color="#BAE6FD" roughness={0.84} />
      </mesh>

      {/* Left, Right & Back Planked Wooden Walls */}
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

      {/* Corner Cream Trim Posts */}
      {[[-0.44, 0.42], [0.44, 0.42], [-0.44, -0.42], [0.44, -0.42]].map(([px, pz], i) => (
        <mesh key={i} position={[px, 0.45, pz]} castShadow>
          <boxGeometry args={[0.075, 0.82, 0.075]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.78} />
        </mesh>
      ))}

      {/* Front Header, Side Doorway Framing & Cozy Round Attic Vent */}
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
      {/* Cute Arched Door Trim */}
      <mesh position={[0, 0.77, 0.465]} castShadow>
        <boxGeometry args={[0.58, 0.045, 0.03]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.75} />
      </mesh>

      {/* Pitched Shingled Terracotta-Red Roof */}
      <mesh position={[-0.29, 1.05, 0]} rotation={[0, 0, 0.54]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.095, 1.1]} />
        <meshStandardMaterial color="#DC2626" map={shingleMap} roughness={0.68} />
      </mesh>
      <mesh position={[0.29, 1.05, 0]} rotation={[0, 0, -0.54]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.095, 1.1]} />
        <meshStandardMaterial color="#B91C1C" map={shingleMap} roughness={0.68} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <boxGeometry args={[0.15, 0.085, 1.12]} />
        <meshStandardMaterial color="#991B1B" roughness={0.72} />
      </mesh>

      {/* Cute Cream Plaque with Bone Emblem above Doorway */}
      <group position={[0, 0.89, 0.475]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.11, 0.03]} />
          <meshStandardMaterial color="#FEF3C7" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.15, 0.026, 0.015]} />
          <meshStandardMaterial color="#D97706" roughness={0.65} />
        </mesh>
        {[-0.075, 0.075].map((bx, i) => (
          <React.Fragment key={i}>
            <mesh geometry={sphere} position={[bx, 0.014, 0.02]} scale={0.018}>
              <meshStandardMaterial color="#D97706" roughness={0.65} />
            </mesh>
            <mesh geometry={sphere} position={[bx, -0.014, 0.02]} scale={0.018}>
              <meshStandardMaterial color="#D97706" roughness={0.65} />
            </mesh>
          </React.Fragment>
        ))}
      </group>

      {/* Glossy Red Water Bowl outside right-front */}
      <group position={[0.62, 0, 0.4]}>
        <mesh geometry={bowlOuter} castShadow receiveShadow>
          <meshStandardMaterial color="#EF4444" roughness={0.32} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0.056, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.095, 16]} />
          <meshPhysicalMaterial
            color="#38BDF8"
            map={waterMap}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      </group>

      <GrassTuft position={[-0.64, 0, 0.36]} scale={0.9} color="#22C55E" />
      <HomeFlower position={[-0.72, 0, 0.14]} height={0.13} color="#FDE047" seed={1.1} />
    </group>
  );
}

/**
 * 6. ELEPHANT -> NO FIXED HOME (Open African Savanna Herd + Textured Acacia)
 */
export function NoFixedHomeScene() {
  const herdRef = useRef();
  const { rootFlare, sphere } = getHomeGeometries();
  const barkMap = getBarkTexture();

  useFrame(({ clock }) => {
    if (!herdRef.current) return;
    const t = clock.getElapsedTime();
    herdRef.current.position.x = Math.sin(t * 0.45) * 0.08;
  });

  return (
    <group>
      {/* Bark-Textured Acacia Shade Tree on Right-Back (NO permanent shelter!) */}
      <group position={[1.18, 0, -0.88]} scale={0.98}>
        <mesh geometry={rootFlare} position={[0, 0.09, 0]} castShadow>
          <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.62, 0]} castShadow>
          <cylinderGeometry args={[0.058, 0.095, 1.24, 14]} />
          <meshStandardMaterial color="#854D0E" map={barkMap} roughness={0.9} />
        </mesh>
        <mesh geometry={sphere} position={[0, 1.26, 0]} scale={[0.74, 0.22, 0.6]} castShadow>
          <meshStandardMaterial color="#4D7C0F" roughness={0.85} />
        </mesh>
        <mesh geometry={sphere} position={[0.26, 1.34, 0.06]} scale={[0.45, 0.17, 0.4]} castShadow>
          <meshStandardMaterial color="#65A30D" roughness={0.85} />
        </mesh>
        <mesh geometry={sphere} position={[-0.24, 1.22, -0.08]} scale={[0.42, 0.16, 0.36]} castShadow>
          <meshStandardMaterial color="#84CC16" roughness={0.85} />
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
 * 8. HORSE -> SHINGLED WOODEN STABLE WITH HORSESHOE, X-BRACING & HAY BALE
 */
export function StableHome() {
  const { horseshoe, sphere } = getHomeGeometries();
  const woodMap = getWoodTexture();
  const shingleMap = getShingleTexture();
  const hayMap = getHayTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.18}>
      {/* Timber Base Floor & Textured Straw Bedding */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.04, 0.06, 1.04]} />
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.065, -0.04]} receiveShadow>
        <boxGeometry args={[0.84, 0.032, 0.84]} />
        <meshStandardMaterial color="#FDE047" map={hayMap} roughness={0.92} />
      </mesh>

      {/* Tall Timber Walls with X-Trim */}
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
      {/* Left-Side Cream Barn X-Brace */}
      <mesh position={[-0.53, 0.48, 0]} rotation={[0.75, 0, 0]}>
        <boxGeometry args={[0.025, 0.92, 0.05]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.82} />
      </mesh>
      <mesh position={[-0.53, 0.48, 0]} rotation={[-0.75, 0, 0]}>
        <boxGeometry args={[0.025, 0.92, 0.05]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.82} />
      </mesh>

      {/* Front Timber Frame & Header Beam */}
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

      {/* Golden Horseshoe Emblem & Warm Lantern */}
      <mesh geometry={horseshoe} position={[0, 1.03, 0.51]} rotation={[0, 0, Math.PI * 0.78]}>
        <meshStandardMaterial color="#FBBF24" metalness={0.55} roughness={0.28} />
      </mesh>
      <group position={[0.44, 0.88, 0.53]}>
        <mesh geometry={sphere} scale={[0.04, 0.055, 0.04]}>
          <meshStandardMaterial color="#FDE047" emissive="#F59E0B" emissiveIntensity={0.65} roughness={0.2} />
        </mesh>
      </group>

      {/* Pitched Shingled Barn Roof */}
      <mesh position={[-0.31, 1.22, 0]} rotation={[0, 0, 0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.095, 1.18]} />
        <meshStandardMaterial color="#9A3412" map={shingleMap} roughness={0.72} />
      </mesh>
      <mesh position={[0.31, 1.22, 0]} rotation={[0, 0, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.095, 1.18]} />
        <meshStandardMaterial color="#7C2D12" map={shingleMap} roughness={0.72} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.15, 0.085, 1.2]} />
        <meshStandardMaterial color="#451A03" roughness={0.78} />
      </mesh>

      {/* Tied Golden Hay Bale Beside Stall */}
      <TwinedHayBale position={[0.72, 0.16, 0.24]} rotation={[0, 0.4, 0]} />
      <GrassTuft position={[-0.7, 0, 0.36]} scale={0.95} color="#4ADE80" />
    </group>
  );
}

/**
 * 9. COW -> CLASSIC RED BARN COWSHED WITH SHINGLES, MILK CAN, HAY & FENCE
 */
export function CowshedHome() {
  const { fenceBeam, fencePost, milkCan, bowlOuter } = getHomeGeometries();
  const woodMap = getWoodTexture();
  const shingleMap = getShingleTexture();
  const hayMap = getHayTexture();
  const waterMap = getWaterTexture();
  return (
    <group position={[0.74, 0, -0.14]} rotation={[0, -0.44, 0]} scale={1.16}>
      {/* Shed Floor & Textured Straw Bedding */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.06, 0.06, 1.02]} />
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.065, -0.05]} receiveShadow>
        <boxGeometry args={[0.88, 0.032, 0.8]} />
        <meshStandardMaterial color="#FDE68A" map={hayMap} roughness={0.92} />
      </mesh>

      {/* Barn-Red Planked Shed Walls */}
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

      {/* White Barn X-Brace Trim on Visible Left Wall */}
      <mesh position={[-0.535, 0.48, 0]} rotation={[0.78, 0, 0]}>
        <boxGeometry args={[0.025, 0.9, 0.05]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
      </mesh>
      <mesh position={[-0.535, 0.48, 0]} rotation={[-0.78, 0, 0]}>
        <boxGeometry args={[0.025, 0.9, 0.05]} />
        <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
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

      {/* Slanted Shingled Farm Shed Roof */}
      <mesh position={[0, 1.0, -0.02]} rotation={[0.16, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.24, 0.085, 1.2]} />
        <meshStandardMaterial color="#991B1B" map={shingleMap} roughness={0.7} />
      </mesh>

      {/* Classic Shiny Farm Milk Can & Water Bowl */}
      <mesh geometry={milkCan} position={[0.56, 0.02, 0.52]} castShadow>
        <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.28} />
      </mesh>
      <group position={[-0.54, 0, 0.52]}>
        <mesh geometry={bowlOuter} scale={[1.15, 1.0, 1.15]} castShadow>
          <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.11, 16]} />
          <meshPhysicalMaterial color="#38BDF8" map={waterMap} roughness={0.08} clearcoat={1} />
        </mesh>
      </group>

      {/* Tied Hay Bale & Pasture Fence Accent */}
      <TwinedHayBale position={[-0.72, 0.16, 0.2]} rotation={[0, -0.3, 0]} />
      <group position={[0.74, 0.19, 0.28]} rotation={[0, -0.7, 0]}>
        <mesh geometry={fencePost} position={[-0.25, 0, 0]} castShadow>
          <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
        </mesh>
        <mesh geometry={fencePost} position={[0.25, 0, 0]} castShadow>
          <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, 0.06, 0]} castShadow>
          <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
        </mesh>
        <mesh geometry={fenceBeam} position={[0, -0.06, 0]} castShadow>
          <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 10. SQUIRREL -> WOVEN LEAFY TREE NEST (DREY) IN BARK-TEXTURED OAK
 */
export function TreeDreyHome() {
  const { treeTrunk, branchArm, rootFlare, nestBowl, leaf, sphere } = getHomeGeometries();
  const barkMap = getBarkTexture();
  const wovenMap = getWovenTexture();
  return (
    <group position={[0.78, 0, -0.14]} rotation={[0, -0.3, 0]}>
      <mesh geometry={rootFlare} position={[0.32, 0.09, -0.08]} castShadow>
        <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
      </mesh>
      <mesh geometry={treeTrunk} position={[0.32, 0, -0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#7C4520" map={barkMap} roughness={0.9} />
      </mesh>
      <mesh geometry={branchArm} position={[0.26, 0.72, -0.06]} castShadow receiveShadow>
        <meshStandardMaterial color="#854D0E" map={barkMap} roughness={0.88} />
      </mesh>

      {/* Lush Multi-Puff Oak Canopy */}
      <group position={[0.16, 1.44, -0.04]}>
        <mesh geometry={sphere} scale={[0.54, 0.34, 0.5]} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.82} />
        </mesh>
        <mesh geometry={sphere} position={[-0.28, -0.05, 0.08]} scale={[0.38, 0.25, 0.36]} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.82} />
        </mesh>
        <mesh geometry={sphere} position={[0.28, -0.04, -0.06]} scale={[0.35, 0.24, 0.34]} castShadow>
          <meshStandardMaterial color="#15803D" roughness={0.82} />
        </mesh>
        <mesh geometry={sphere} position={[0.04, 0.2, 0.05]} scale={[0.32, 0.2, 0.3]} castShadow>
          <meshStandardMaterial color="#4ADE80" roughness={0.8} />
        </mesh>
      </group>

      {/* Squirrel's Rounded Woven Leaf-and-Twig Drey */}
      <group position={[-0.18, 0.84, 0.06]}>
        <mesh geometry={nestBowl} scale={0.94} castShadow receiveShadow>
          <meshStandardMaterial color="#78350F" map={wovenMap} roughness={0.9} />
        </mesh>
        <mesh geometry={sphere} position={[0.04, 0.34, -0.08]} scale={[0.35, 0.24, 0.31]} castShadow>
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
      <HomeFern position={[0.08, 0, 0.22]} scale={0.72} />
    </group>
  );
}

/**
 * Natural grassy/garden/savanna/forest ground details around perimeter for Activity 2.
 */
export function HomeActivityEnvironment({ envType = 'grassy-meadow' }) {
  const { rock, pineCone, treeTrunk, rootFlare, fenceBeam, fencePost, sphere } = getHomeGeometries();
  const stoneMap = getStoneTexture();
  const woodMap = getWoodTexture();
  const barkMap = getBarkTexture();
  const waterMap = getWaterTexture();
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

      {/* Soft perimeter shrub for natural layering */}
      <group position={[-1.48, 0, -0.78]}>
        <mesh geometry={sphere} position={[0, 0.16, 0]} scale={[0.24, 0.18, 0.2]} castShadow>
          <meshStandardMaterial color="#16A34A" roughness={0.85} />
        </mesh>
        <mesh geometry={sphere} position={[0.15, 0.12, 0.06]} scale={[0.17, 0.14, 0.16]} castShadow>
          <meshStandardMaterial color="#22C55E" roughness={0.85} />
        </mesh>
      </group>

      {isSavanna && (
        <group position={[-1.08, 0.015, -0.88]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[0.46, 26]} />
            <meshPhysicalMaterial
              color="#38BDF8"
              map={waterMap}
              roughness={0.08}
              clearcoat={1}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.26, 0.33, 24]} />
            <meshStandardMaterial color="#BAE6FD" transparent opacity={0.78} roughness={0.2} />
          </mesh>
        </group>
      )}

      {isForest && (
        <group position={[-1.32, 0, -0.96]} scale={0.88}>
          <mesh geometry={rootFlare} position={[0, 0.09, 0]} castShadow>
            <meshStandardMaterial color="#5C3116" map={barkMap} roughness={0.92} />
          </mesh>
          <mesh geometry={treeTrunk} castShadow>
            <meshStandardMaterial color="#7C4520" map={barkMap} roughness={0.9} />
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
        <group position={[-1.12, 0.19, -1.04]} rotation={[0, 0.45, 0]}>
          <mesh geometry={fencePost} position={[-0.28, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fencePost} position={[0.28, 0, 0]} castShadow>
            <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.86} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, 0.06, 0]} castShadow>
            <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
          </mesh>
          <mesh geometry={fenceBeam} position={[0, -0.06, 0]} castShadow>
            <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.84} />
          </mesh>
        </group>
      )}

      {isRocky ? (
        <>
          <mesh geometry={rock} position={[-1.25, 0.08, -1.05]} scale={[0.95, 0.55, 0.85]} castShadow receiveShadow>
            <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.88} flatShading />
          </mesh>
          <mesh geometry={rock} position={[-0.6, 0.06, -1.38]} scale={[0.7, 0.45, 0.65]} castShadow receiveShadow>
            <meshStandardMaterial color="#A8A29E" map={stoneMap} roughness={0.88} flatShading />
          </mesh>
        </>
      ) : (
        <mesh geometry={rock} position={[-1.28, 0.06, -1.08]} scale={[0.72, 0.42, 0.65]} castShadow receiveShadow>
          <meshStandardMaterial color="#CBD5E1" map={stoneMap} roughness={0.86} />
        </mesh>
      )}

      {(isFlowerMeadow || envType === 'sunny-garden' || envType === 'backyard-lawn' || isForest) &&
        [
          [-1.32, 0, -0.68, '#FB7185', 0.14],
          [-1.08, 0, -1.24, '#FBBF24', 0.15],
          [0.08, 0, -1.42, isFlowerMeadow ? '#A78BFA' : '#F472B6', 0.14],
          ...(isFlowerMeadow
            ? [
                [-1.48, 0, 0.12, '#FBBF24', 0.15],
                [-0.55, 0, -1.46, '#FB7185', 0.13],
              ]
            : []),
        ].map(([x, y, z, col, h], idx) => (
          <HomeFlower key={idx} position={[x, y, z]} height={h} color={col} seed={idx * 1.3} />
        ))}
    </group>
  );
}
