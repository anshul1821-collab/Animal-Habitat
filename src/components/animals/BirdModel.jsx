import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBeveledShapeGeometry, createSculptedLathe, createTeardropTuft } from '../../utils/geometryHelpers';
import { CartoonEye } from './AnimalParts';

const BIRD_BLUE = '#38BDF8';
const BIRD_WING = '#0EA5E9';
const BIRD_BELLY = '#FEF08A';
const BIRD_BEAK = '#F97316';

let cachedBirdGeos = null;
function getBirdGeometries() {
  if (cachedBirdGeos) return cachedBirdGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.32],
      [0.14, -0.24],
      [0.24, -0.06],
      [0.26, 0.12],
      [0.18, 0.26],
      [0.0, 0.31],
    ],
    { radialSegments: 26, curveSamples: 22, scaleX: 0.94, scaleZ: 0.98 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.22],
      [0.19, -0.06],
      [0.2, 0.14],
      [0.0, 0.25],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 0.84, scaleZ: 0.62 }
  );
  belly.rotateX(Math.PI / 2);

  const wingRight = createBeveledShapeGeometry(
    [
      [0, 0.04],
      [0.18, 0.06, 0.32, -0.08],
      [0.26, -0.2, 0.05, -0.18],
      [0, -0.08],
    ],
    { depth: 0.025, bevelThickness: 0.012, bevelSize: 0.01 }
  );

  const wingLeft = createBeveledShapeGeometry(
    [
      [0, 0.04],
      [0, -0.08],
      [-0.05, -0.18],
      [-0.26, -0.2, -0.32, -0.08],
      [-0.18, 0.06, 0, 0.04],
    ],
    { depth: 0.025, bevelThickness: 0.012, bevelSize: 0.01 }
  );

  const tailFeather = createBeveledShapeGeometry(
    [
      [-0.05, 0],
      [0.05, 0],
      [0.13, 0.26],
      [0, 0.32],
      [-0.13, 0.26],
    ],
    { depth: 0.024, bevelThickness: 0.01, bevelSize: 0.01 }
  );
  tailFeather.rotateX(-Math.PI / 3);

  const beak = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.072, 0.02],
      [0.048, 0.1],
      [0.018, 0.16],
      [0.0, 0.18],
    ],
    { radialSegments: 16, curveSamples: 12, scaleX: 1.05, scaleZ: 0.85 }
  );
  beak.rotateX(Math.PI / 2);

  const crownTuft = createTeardropTuft(0.05, 0.14, 0.65);

  cachedBirdGeos = { torso, belly, wingLeft, wingRight, tailFeather, beak, crownTuft };
  return cachedBirdGeos;
}

export default function BirdModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const leftWingRef = useRef();
  const rightWingRef = useRef();
  const tailRef = useRef();

  const geometries = getBirdGeometries();

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'fly' : mood;

    if (effectiveMood === 'fly') {
      const flap = Math.sin(t * 16);
      rootRef.current.position.y = 0.08 + Math.sin(t * 8) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = 0.24;
      if (headRef.current) {
        headRef.current.rotation.x = -0.15;
        headRef.current.rotation.z = 0;
      }
      if (leftWingRef.current && rightWingRef.current) {
        leftWingRef.current.rotation.z = 0.25 + flap * 0.72;
        rightWingRef.current.rotation.z = -0.25 - flap * 0.72;
      }
      if (tailRef.current) tailRef.current.rotation.x = 0.25 + Math.sin(t * 12) * 0.12;
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 7.5));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.22, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 4) * 0.2,
        smooth
      );
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, -0.05, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 6.5) * 0.14;
        headRef.current.rotation.x = -0.08;
      }
      if (leftWingRef.current && rightWingRef.current) {
        const flap = Math.sin(t * 13) * 0.55;
        leftWingRef.current.rotation.z = 0.35 + flap;
        rightWingRef.current.rotation.z = -0.35 - flap;
      }
      if (tailRef.current) tailRef.current.rotation.x = 0.2 + Math.sin(t * 10) * 0.18;
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.2) * 0.18, smooth);
      }
      if (leftWingRef.current && rightWingRef.current) {
        leftWingRef.current.rotation.z = THREE.MathUtils.lerp(leftWingRef.current.rotation.z, 0.08, smooth);
        rightWingRef.current.rotation.z = THREE.MathUtils.lerp(rightWingRef.current.rotation.z, -0.08, smooth);
      }
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, Math.max(0, Math.sin(t * 2.8)) * 0.035, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.9) * 0.08, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, -0.14, smooth);
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.6) * 0.18;
        headRef.current.rotation.z = Math.sin(t * 1.2) * 0.08;
        headRef.current.rotation.x = 0.08 + Math.sin(t * 2.4) * 0.05;
      }
      if (leftWingRef.current && rightWingRef.current) {
        const rustle = Math.max(0, Math.sin(t * 3.1)) * 0.14;
        leftWingRef.current.rotation.z = 0.1 + rustle;
        rightWingRef.current.rotation.z = -0.1 - rustle;
      }
      if (tailRef.current) tailRef.current.rotation.x = 0.15 + Math.sin(t * 3.4) * 0.1;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Perched Bird Feet resting cleanly on y=0 */}
      <group position={[-0.085, 0.03, 0.02]}>
        <mesh position={[0, 0.12, -0.02]} rotation={[0.15, 0, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.018, 0.24, 10]} />
          <meshStandardMaterial color={BIRD_BEAK} roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.012, 0.04]} scale={[1.1, 0.45, 1.8]} castShadow>
          <sphereGeometry args={[0.042, 12, 10]} />
          <meshStandardMaterial color={BIRD_BEAK} roughness={0.6} />
        </mesh>
      </group>

      <group position={[0.085, 0.03, 0.02]}>
        <mesh position={[0, 0.12, -0.02]} rotation={[0.15, 0, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.018, 0.24, 10]} />
          <meshStandardMaterial color={BIRD_BEAK} roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.012, 0.04]} scale={[1.1, 0.45, 1.8]} castShadow>
          <sphereGeometry args={[0.042, 12, 10]} />
          <meshStandardMaterial color={BIRD_BEAK} roughness={0.6} />
        </mesh>
      </group>

      {/* Plump Bird Body */}
      <group ref={bodyRef} position={[0, 0.4, 0]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={BIRD_BLUE} roughness={0.68} />
        </mesh>
        <mesh geometry={geometries.belly} position={[0, -0.055, 0.08]} receiveShadow>
          <meshStandardMaterial color={BIRD_BELLY} roughness={0.75} />
        </mesh>

        {/* Fanned Tail Feathers */}
        <group ref={tailRef} position={[0, 0.02, -0.26]}>
          <mesh geometry={geometries.tailFeather} castShadow>
            <meshStandardMaterial color={BIRD_WING} roughness={0.65} />
          </mesh>
        </group>

        {/* Articulated Symmetrical Wings */}
        <group ref={leftWingRef} position={[-0.22, 0.04, 0.02]} rotation={[0.05, 0.15, 0.1]}>
          <mesh geometry={geometries.wingLeft} castShadow>
            <meshStandardMaterial color={BIRD_WING} roughness={0.62} />
          </mesh>
        </group>
        <group ref={rightWingRef} position={[0.22, 0.04, 0.02]} rotation={[0.05, -0.15, -0.1]}>
          <mesh geometry={geometries.wingRight} castShadow>
            <meshStandardMaterial color={BIRD_WING} roughness={0.62} />
          </mesh>
        </group>

        {/* Bird Head */}
        <group ref={headRef} position={[0, 0.25, 0.16]}>
          <mesh scale={[1.02, 0.96, 0.98]} castShadow receiveShadow>
            <sphereGeometry args={[0.205, 22, 18]} />
            <meshStandardMaterial color={BIRD_BLUE} roughness={0.68} />
          </mesh>

          {/* Cute Crown Feather Tuft */}
          <mesh geometry={geometries.crownTuft} position={[0, 0.18, -0.02]} rotation={[-0.35, 0, 0]} castShadow>
            <meshStandardMaterial color={BIRD_WING} roughness={0.68} />
          </mesh>

          {/* Sculpted Orange Beak */}
          <mesh geometry={geometries.beak} position={[0, -0.02, 0.18]} castShadow>
            <meshStandardMaterial color={BIRD_BEAK} roughness={0.4} />
          </mesh>

          {/* Rosy Cheek Dots */}
          <mesh position={[-0.148, -0.035, 0.125]} rotation={[0, -0.58, 0]} scale={[0.45, 0.72, 1.05]}>
            <sphereGeometry args={[0.038, 10, 8]} />
            <meshStandardMaterial color="#FDA4AF" roughness={0.75} />
          </mesh>
          <mesh position={[0.148, -0.035, 0.125]} rotation={[0, 0.58, 0]} scale={[0.45, 0.72, 1.05]}>
            <sphereGeometry args={[0.038, 10, 8]} />
            <meshStandardMaterial color="#FDA4AF" roughness={0.75} />
          </mesh>

          {/* Bright Side-Front Eyes */}
          <CartoonEye
            position={[-0.118, 0.05, 0.145]}
            rotation={[0, -0.45, 0]}
            scale={0.86}
            irisColor="#1E293B"
            eyelidColor={BIRD_BLUE}
            blinkOffset={1.4}
          />
          <CartoonEye
            position={[0.118, 0.05, 0.145]}
            rotation={[0, 0.45, 0]}
            scale={0.86}
            irisColor="#1E293B"
            eyelidColor={BIRD_BLUE}
            blinkOffset={1.4}
          />
        </group>
      </group>
    </group>
  );
}
