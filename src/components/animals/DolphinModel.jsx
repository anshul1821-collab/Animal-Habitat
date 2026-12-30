import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBeveledShapeGeometry, createSculptedLathe, createTaperedTube } from '../../utils/geometryHelpers';
import { CartoonEye } from './AnimalParts';
import { getDolphinSkinTexture, getWaterTexture } from '../../utils/proceduralTextures';

const DOLPHIN_BLUE = '#3A8FD6';
const DOLPHIN_LIGHT = '#67ACE6';
const DOLPHIN_BELLY = '#EDF5FB';

let cachedDolphinGeos = null;
function getDolphinGeometries() {
  if (cachedDolphinGeos) return cachedDolphinGeos;

  const body = createSculptedLathe(
    [
      [0.0, -0.78],
      [0.07, -0.7],
      [0.12, -0.52],
      [0.21, -0.28],
      [0.29, -0.02],
      [0.32, 0.24],
      [0.28, 0.44],
      [0.19, 0.56],
      [0.0, 0.62],
    ],
    { radialSegments: 32, curveSamples: 30, scaleX: 0.9, scaleZ: 1.02 }
  );
  body.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.52],
      [0.14, -0.3],
      [0.23, 0.0],
      [0.24, 0.28],
      [0.16, 0.46],
      [0.0, 0.54],
    ],
    { radialSegments: 24, curveSamples: 22, scaleX: 0.78, scaleZ: 0.62 }
  );
  belly.rotateX(Math.PI / 2);

  const snout = createSculptedLathe(
    [
      [0.0, -0.04],
      [0.115, 0.02],
      [0.085, 0.14],
      [0.055, 0.25],
      [0.0, 0.29],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 1.05, scaleZ: 0.76 }
  );
  snout.rotateX(Math.PI / 2);

  // Curved crescent dorsal fin
  const dorsalFin = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.16, 0.0],
      [0.04, 0.24, -0.14, 0.34],
      [-0.08, 0.16, -0.16, 0],
    ],
    { depth: 0.04, bevelThickness: 0.018, bevelSize: 0.014 }
  );
  dorsalFin.rotateY(-Math.PI / 2);

  // Symmetrical mirrored pectoral flippers (no negative scale determinant)
  const flipperRight = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.11, -0.03],
      [0.25, -0.18, 0.31, -0.32],
      [0.16, -0.3, 0.02, -0.14],
    ],
    { depth: 0.028, bevelThickness: 0.014, bevelSize: 0.012 }
  );

  const flipperLeft = createBeveledShapeGeometry(
    [
      [0, 0],
      [-0.02, -0.14],
      [-0.16, -0.3, -0.31, -0.32],
      [-0.25, -0.18, -0.11, -0.03],
    ],
    { depth: 0.028, bevelThickness: 0.014, bevelSize: 0.012 }
  );

  // Symmetrical horizontal two-lobed tail fluke
  const tailFluke = createBeveledShapeGeometry(
    [
      [0, 0.04],
      [0.16, 0.02, 0.32, -0.14],
      [0.18, -0.12, 0.05, -0.05],
      [0, -0.02],
      [-0.05, -0.05],
      [-0.18, -0.12, -0.32, -0.14],
      [-0.16, 0.02, 0, 0.04],
    ],
    { depth: 0.028, bevelThickness: 0.014, bevelSize: 0.012 }
  );
  tailFluke.rotateX(Math.PI / 2);

  // Curved dolphin grin hugging the outer contour of the beak
  const smileCurve = createTaperedTube(
    [
      [-0.124, -0.052, 0.56],
      [-0.088, -0.072, 0.68],
      [0, -0.082, 0.796],
      [0.088, -0.072, 0.68],
      [0.124, -0.052, 0.56],
    ],
    { startRadius: 0.007, endRadius: 0.007, tubularSegments: 22, radialSegments: 8 }
  );

  cachedDolphinGeos = { body, belly, snout, dorsalFin, flipperLeft, flipperRight, tailFluke, smileCurve };
  return cachedDolphinGeos;
}

const SPLASH_DROPLETS = [
  [-0.65, 0.06, 0.35, 0.055],
  [0.72, 0.08, 0.18, 0.045],
  [-0.4, 0.05, -0.62, 0.048],
  [0.52, 0.07, -0.5, 0.06],
];

export default function DolphinModel({ mood = 'idle', action = 'default', showWaterBase = true }) {
  const swimGroupRef = useRef();
  const tailGroupRef = useRef();
  const leftFlipperRef = useRef();
  const rightFlipperRef = useRef();
  const splashRef = useRef();
  const happyTimerRef = useRef(0);

  const geometries = getDolphinGeometries();
  const skinMap = getDolphinSkinTexture();
  const waterMap = getWaterTexture();

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 8);
    if (!swimGroupRef.current) return;

    if (action === 'eat') {
      happyTimerRef.current = 0;
      swimGroupRef.current.position.y = THREE.MathUtils.lerp(
        swimGroupRef.current.position.y,
        0.62 + Math.sin(t * 4.5) * 0.04,
        smooth
      );
      swimGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.x,
        0.16 + Math.sin(t * 8.2) * 0.06,
        smooth
      );
      swimGroupRef.current.rotation.z = THREE.MathUtils.lerp(swimGroupRef.current.rotation.z, 0, smooth);
      swimGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.y,
        Math.sin(t * 3.0) * 0.1,
        smooth
      );
      if (tailGroupRef.current) tailGroupRef.current.rotation.x = Math.sin(t * 10) * 0.34;
      if (leftFlipperRef.current && rightFlipperRef.current) {
        leftFlipperRef.current.rotation.z = 0.32 + Math.sin(t * 9) * 0.2;
        rightFlipperRef.current.rotation.z = -0.32 - Math.sin(t * 9) * 0.2;
      }
      if (splashRef.current) {
        const pulse = 1 + Math.sin(t * 4.5) * 0.06;
        splashRef.current.scale.set(pulse, 1, pulse);
      }
    } else if (mood === 'happy') {
      happyTimerRef.current += delta;
      const ht = happyTimerRef.current;
      const leapCycle = (ht * 1.45) % 1;
      const leapY = Math.sin(leapCycle * Math.PI) * 0.58;
      // Bounded smooth barrel roll that completes clean 2*PI turns without runaway radians
      const rollAngle = Math.sin(ht * 3.8) * 0.42;

      swimGroupRef.current.position.y = THREE.MathUtils.lerp(swimGroupRef.current.position.y, 0.72 + leapY, smooth);
      swimGroupRef.current.rotation.z = THREE.MathUtils.lerp(swimGroupRef.current.rotation.z, rollAngle, smooth);
      swimGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.x,
        Math.cos(leapCycle * Math.PI) * -0.36,
        smooth
      );
      swimGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.y,
        Math.sin(ht * 3.2) * 0.16,
        smooth
      );
      if (tailGroupRef.current) tailGroupRef.current.rotation.x = Math.sin(t * 14) * 0.42;
      if (leftFlipperRef.current && rightFlipperRef.current) {
        leftFlipperRef.current.rotation.z = 0.3 + Math.sin(t * 14) * 0.32;
        rightFlipperRef.current.rotation.z = -0.3 - Math.sin(t * 14) * 0.32;
      }
      if (splashRef.current) {
        const pulse = 1 + Math.sin(t * 8) * 0.1;
        splashRef.current.scale.set(pulse, 1, pulse);
      }
    } else if (mood === 'encourage') {
      happyTimerRef.current = 0;
      swimGroupRef.current.position.y = THREE.MathUtils.lerp(
        swimGroupRef.current.position.y,
        0.68 + Math.sin(t * 2.5) * 0.06,
        smooth
      );
      swimGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.z,
        Math.sin(t * 5) * 0.2,
        smooth
      );
      swimGroupRef.current.rotation.x = THREE.MathUtils.lerp(swimGroupRef.current.rotation.x, 0, smooth);
      swimGroupRef.current.rotation.y = THREE.MathUtils.lerp(swimGroupRef.current.rotation.y, 0, smooth);
      if (tailGroupRef.current) tailGroupRef.current.rotation.x = Math.sin(t * 4.0) * 0.18;
      if (leftFlipperRef.current && rightFlipperRef.current) {
        leftFlipperRef.current.rotation.z = 0.35 + Math.sin(t * 3.0) * 0.1;
        rightFlipperRef.current.rotation.z = -0.35 - Math.sin(t * 3.0) * 0.1;
      }
      if (splashRef.current) {
        const pulse = 1 + Math.sin(t * 2.5) * 0.04;
        splashRef.current.scale.set(pulse, 1, pulse);
      }
    } else {
      happyTimerRef.current = 0;
      const wave = Math.sin(t * 2.4);
      swimGroupRef.current.position.y = THREE.MathUtils.lerp(
        swimGroupRef.current.position.y,
        0.72 + wave * 0.11,
        smooth
      );
      swimGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.x,
        Math.cos(t * 2.4) * 0.16,
        smooth
      );
      swimGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.z,
        Math.sin(t * 1.1) * 0.08,
        smooth
      );
      swimGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        swimGroupRef.current.rotation.y,
        Math.sin(t * 0.8) * 0.1,
        smooth
      );
      if (tailGroupRef.current) {
        tailGroupRef.current.rotation.x = Math.sin(t * 5.4) * 0.28;
      }
      if (leftFlipperRef.current && rightFlipperRef.current) {
        const flap = Math.sin(t * 3.2) * 0.14;
        leftFlipperRef.current.rotation.z = 0.35 + flap;
        rightFlipperRef.current.rotation.z = -0.35 - flap;
      }
      if (splashRef.current) {
        const pulse = 1 + Math.sin(t * 2.4) * 0.05;
        splashRef.current.scale.set(pulse, 1, pulse);
      }
    }
  });

  return (
    <group>
      {/* Clean Stylized Water Ripple Surface Ring with Caustics (hidden when sitting inside a pond) */}
      {showWaterBase && (
        <group ref={splashRef} position={[0, 0.035, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[1.05, 36]} />
            <meshStandardMaterial
              color="#38BDF8"
              map={waterMap}
              transparent
              opacity={0.82}
              roughness={0.14}
              metalness={0.08}
            />
          </mesh>
          <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.72, 0.82, 36]} />
            <meshStandardMaterial color="#E0F2FE" transparent opacity={0.88} roughness={0.16} />
          </mesh>
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.42, 0.48, 32]} />
            <meshStandardMaterial color="#FFFFFF" transparent opacity={0.62} roughness={0.18} />
          </mesh>
          {SPLASH_DROPLETS.map(([x, y, z, r], i) => (
            <mesh key={i} position={[x, y, z]}>
              <sphereGeometry args={[r, 12, 10]} />
              <meshStandardMaterial color="#E0F2FE" roughness={0.1} metalness={0.12} transparent opacity={0.88} />
            </mesh>
          ))}
        </group>
      )}

      {/* Main Swimming Dolphin with Glossy Wet Clearcoat Skin */}
      <group ref={swimGroupRef} position={[0, 0.72, 0.04]}>
        {/* Sculpted Hydrodynamic Torso */}
        <mesh geometry={geometries.body} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={DOLPHIN_BLUE}
            map={skinMap}
            roughness={0.22}
            metalness={0.06}
            clearcoat={0.88}
            clearcoatRoughness={0.14}
          />
        </mesh>
        {/* Subtle Melon Forehead Contour */}
        <mesh position={[0, 0.14, 0.42]} scale={[0.92, 0.78, 0.96]}>
          <sphereGeometry args={[0.19, 18, 14]} />
          <meshPhysicalMaterial
            color={DOLPHIN_BLUE}
            map={skinMap}
            roughness={0.22}
            clearcoat={0.88}
            clearcoatRoughness={0.14}
          />
        </mesh>
        {/* Soft Pearl Belly */}
        <mesh geometry={geometries.belly} position={[0, -0.145, 0.05]} receiveShadow>
          <meshPhysicalMaterial color={DOLPHIN_BELLY} roughness={0.22} clearcoat={0.65} clearcoatRoughness={0.18} />
        </mesh>
        {/* Sleek Dorsal Side Accent Stripes */}
        <mesh position={[-0.22, 0.07, -0.1]} rotation={[0.08, -0.12, 0]} scale={[0.18, 0.25, 1.35]}>
          <sphereGeometry args={[0.26, 14, 10]} />
          <meshStandardMaterial color="#74C0FC" roughness={0.24} />
        </mesh>
        <mesh position={[0.22, 0.07, -0.1]} rotation={[0.08, 0.12, 0]} scale={[0.18, 0.25, 1.35]}>
          <sphereGeometry args={[0.26, 14, 10]} />
          <meshStandardMaterial color="#74C0FC" roughness={0.24} />
        </mesh>

        {/* Crescent Dorsal Fin */}
        <mesh geometry={geometries.dorsalFin} position={[0, 0.25, -0.02]} castShadow>
          <meshPhysicalMaterial color={DOLPHIN_LIGHT} roughness={0.22} clearcoat={0.8} clearcoatRoughness={0.15} />
        </mesh>

        {/* Bottlenose Rostrum (Beak) */}
        <mesh geometry={geometries.snout} position={[0, -0.055, 0.52]} castShadow receiveShadow>
          <meshPhysicalMaterial color={DOLPHIN_BLUE} map={skinMap} roughness={0.22} clearcoat={0.85} clearcoatRoughness={0.14} />
        </mesh>
        <mesh position={[0, -0.085, 0.65]} scale={[0.85, 0.45, 1.3]}>
          <sphereGeometry args={[0.075, 16, 12]} />
          <meshStandardMaterial color={DOLPHIN_BELLY} roughness={0.26} />
        </mesh>

        {/* Cute Smile & Rosy Blush positioned cleanly on outer surface */}
        <mesh geometry={geometries.smileCurve}>
          <meshStandardMaterial color="#1E3A5F" roughness={0.45} />
        </mesh>
        <mesh position={[-0.236, -0.02, 0.44]} rotation={[0, -0.58, 0]} scale={[0.5, 0.6, 0.9]}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <meshStandardMaterial color="#FCA5A5" roughness={0.65} />
        </mesh>
        <mesh position={[0.236, -0.02, 0.44]} rotation={[0, 0.58, 0]} scale={[0.5, 0.6, 0.9]}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <meshStandardMaterial color="#FCA5A5" roughness={0.65} />
        </mesh>

        {/* Blowhole Detail resting cleanly on forehead crown (y_surf = 0.315) */}
        <mesh position={[0, 0.308, 0.34]} rotation={[-0.38, 0, 0]} scale={[1.25, 0.45, 0.78]}>
          <sphereGeometry args={[0.028, 12, 8]} />
          <meshStandardMaterial color="#1D4ED8" roughness={0.35} />
        </mesh>

        {/* Expressive Side Eyes positioned cleanly on head surface (x_surf = 0.262) */}
        <CartoonEye
          position={[-0.252, 0.055, 0.39]}
          rotation={[0, -0.62, 0]}
          scale={1.0}
          irisColor="#1E3A5F"
          eyelidColor={DOLPHIN_BLUE}
          blinkOffset={1.9}
        />
        <CartoonEye
          position={[0.252, 0.055, 0.39]}
          rotation={[0, 0.62, 0]}
          scale={1.0}
          irisColor="#1E3A5F"
          eyelidColor={DOLPHIN_BLUE}
          blinkOffset={1.9}
        />

        {/* Pectoral Flippers (symmetrical geometries with outward normals) */}
        <group ref={leftFlipperRef} position={[-0.25, -0.1, 0.16]} rotation={[0.12, -0.45, 0.35]}>
          <mesh geometry={geometries.flipperLeft} castShadow>
            <meshStandardMaterial color={DOLPHIN_LIGHT} roughness={0.25} />
          </mesh>
        </group>
        <group ref={rightFlipperRef} position={[0.25, -0.1, 0.16]} rotation={[0.12, 0.45, -0.35]}>
          <mesh geometry={geometries.flipperRight} castShadow>
            <meshStandardMaterial color={DOLPHIN_LIGHT} roughness={0.25} />
          </mesh>
        </group>

        {/* Articulated Symmetrical Tail Fluke */}
        <group ref={tailGroupRef} position={[0, 0.0, -0.74]}>
          <mesh geometry={geometries.tailFluke} castShadow>
            <meshStandardMaterial color={DOLPHIN_LIGHT} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
