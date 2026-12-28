import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedLimb, createTeardropTuft } from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, WhiskerSet, getFurMatProps } from './AnimalParts';

const FOX_ORANGE = '#EA580C';
const FOX_CREAM = '#FFF7ED';
const FOX_DARK = '#292524';

let cachedFoxGeos = null;
function getFoxGeometries() {
  if (cachedFoxGeos) return cachedFoxGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.44],
      [0.2, -0.36],
      [0.25, -0.14],
      [0.23, 0.12],
      [0.26, 0.3],
      [0.2, 0.42],
      [0.0, 0.47],
    ],
    { radialSegments: 28, curveSamples: 24, scaleX: 0.9, scaleZ: 1.0 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.32],
      [0.16, -0.18],
      [0.18, 0.05],
      [0.19, 0.26],
      [0.0, 0.34],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 0.85, scaleZ: 0.54 }
  );
  belly.rotateX(Math.PI / 2);

  const leg = createTaperedLimb({
    topRadius: 0.09,
    midRadius: 0.068,
    bottomRadius: 0.058,
    length: 0.42,
  });

  const snout = createSculptedLathe(
    [
      [0.0, -0.04],
      [0.14, 0.02],
      [0.1, 0.14],
      [0.055, 0.26],
      [0.0, 0.31],
    ],
    { radialSegments: 20, curveSamples: 18, scaleX: 1.02, scaleZ: 0.84 }
  );
  snout.rotateX(Math.PI / 2);

  const bushyTail = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.12, 0.12],
      [0.2, 0.32],
      [0.17, 0.52],
      [0.09, 0.68],
      [0.0, 0.76],
    ],
    { radialSegments: 22, curveSamples: 20, scaleX: 0.92, scaleZ: 1.05 }
  );
  bushyTail.rotateX(-Math.PI / 3);

  const earOuter = createTeardropTuft(0.1, 0.26, 0.45);
  const earInner = createTeardropTuft(0.06, 0.17, 0.3);

  cachedFoxGeos = { torso, belly, leg, snout, bushyTail, earOuter, earInner };
  return cachedFoxGeos;
}

export default function FoxModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const flRef = useRef();
  const frRef = useRef();
  const blRef = useRef();
  const brRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();

  const geometries = getFoxGeometries();
  const furMat = getFurMatProps(0.8, 0.018);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;

    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.16 + Math.sin(t * 8) * 0.06, smooth);
        headRef.current.rotation.z = Math.sin(t * 4) * 0.05;
      }
      if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 8) * 0.3;
    } else if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 10.5);
      rootRef.current.position.y = Math.abs(stride) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = stride * 0.44;
        frRef.current.rotation.x = -stride * 0.44;
        blRef.current.rotation.x = -stride * 0.4;
        brRef.current.rotation.x = stride * 0.4;
      }
      if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 12) * 0.28;
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 7.6));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.26, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.8) * 0.18,
        smooth
      );
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 5.2) * 0.12;
        headRef.current.rotation.x = -0.06;
      }
      if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 14) * 0.45;
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = -hop * 0.4;
        frRef.current.rotation.x = -hop * 0.34;
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.4) * 0.18, smooth);
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, 0, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, 0, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2.4) * 0.018;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.7) * 0.06, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1 + breathe * 0.5, 1 + breathe, 1);
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.3) * 0.14;
        headRef.current.rotation.z = Math.sin(t * 1.0) * 0.06;
        headRef.current.rotation.x = Math.sin(t * 2.1) * 0.04;
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 3.2) * 0.25;
        tailRef.current.rotation.z = Math.cos(t * 2.2) * 0.08;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earTwitch = Math.max(0, Math.sin(t * 3.0)) * 0.1;
        leftEarRef.current.rotation.z = 0.2 + earTwitch;
        rightEarRef.current.rotation.z = -0.2 - earTwitch;
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, 0, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, 0, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Sleek Orange Fox Torso + Fluffy Cream Chest */}
      <group ref={bodyRef} position={[0, 0.49, -0.04]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh geometry={geometries.belly} position={[0, -0.11, 0.04]} receiveShadow>
          <meshStandardMaterial color={FOX_CREAM} {...furMat} />
        </mesh>
        <mesh position={[0, 0.02, 0.32]} scale={[0.9, 0.96, 0.72]} castShadow>
          <sphereGeometry args={[0.19, 18, 14]} />
          <meshStandardMaterial color={FOX_CREAM} {...furMat} />
        </mesh>
      </group>

      {/* Four Slender Legs with True Dark Tapered Fox Stockings */}
      <group ref={flRef} position={[-0.145, 0.46, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh position={[0, -0.32, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.06, 0.18, 14]} />
          <meshStandardMaterial color={FOX_DARK} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.41, 0.02]} color={FOX_DARK} padColor={FOX_DARK} scale={0.84} showClaws clawColor="#57534E" />
      </group>
      <group ref={frRef} position={[0.145, 0.46, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh position={[0, -0.32, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.06, 0.18, 14]} />
          <meshStandardMaterial color={FOX_DARK} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.41, 0.02]} color={FOX_DARK} padColor={FOX_DARK} scale={0.84} showClaws clawColor="#57534E" />
      </group>
      <group ref={blRef} position={[-0.15, 0.46, -0.28]}>
        <mesh position={[0, -0.03, 0]} scale={[0.9, 1.05, 1.08]} castShadow>
          <sphereGeometry args={[0.115, 14, 12]} />
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh position={[0, -0.32, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.06, 0.18, 14]} />
          <meshStandardMaterial color={FOX_DARK} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.41, 0.02]} color={FOX_DARK} padColor={FOX_DARK} scale={0.84} showClaws clawColor="#57534E" />
      </group>
      <group ref={brRef} position={[0.15, 0.46, -0.28]}>
        <mesh position={[0, -0.03, 0]} scale={[0.9, 1.05, 1.08]} castShadow>
          <sphereGeometry args={[0.115, 14, 12]} />
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh position={[0, -0.32, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.06, 0.18, 14]} />
          <meshStandardMaterial color={FOX_DARK} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.41, 0.02]} color={FOX_DARK} padColor={FOX_DARK} scale={0.84} showClaws clawColor="#57534E" />
      </group>

      {/* Big Layered Bushy Fox Tail with Creamy Feathered Tip */}
      <group ref={tailRef} position={[0, 0.52, -0.42]}>
        <mesh geometry={geometries.bushyTail} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} {...furMat} />
        </mesh>
        <mesh position={[0, 0.28, -0.49]} rotation={[-Math.PI / 3, 0, 0]} scale={[0.96, 1.0, 0.96]} castShadow>
          <sphereGeometry args={[0.115, 14, 10]} />
          <meshStandardMaterial color="#FB923C" {...furMat} />
        </mesh>
        <mesh position={[0, 0.36, -0.63]} rotation={[-Math.PI / 3, 0, 0]} scale={[0.9, 1.2, 0.9]} castShadow>
          <sphereGeometry args={[0.1, 16, 12]} />
          <meshStandardMaterial color={FOX_CREAM} {...furMat} />
        </mesh>
      </group>

      {/* Clever Pointed Fox Head */}
      <group ref={headRef} position={[0, 0.82, 0.35]}>
        <mesh scale={[1.05, 0.94, 0.98]} castShadow receiveShadow>
          <sphereGeometry args={[0.24, 24, 20]} />
          <meshStandardMaterial color={FOX_ORANGE} roughness={0.78} />
        </mesh>

        {/* Cream Cheek Ruff Tufts */}
        <mesh position={[-0.17, -0.05, 0.08]} scale={[0.85, 0.72, 0.75]} castShadow>
          <sphereGeometry args={[0.115, 16, 12]} />
          <meshStandardMaterial color={FOX_CREAM} roughness={0.84} />
        </mesh>
        <mesh position={[0.17, -0.05, 0.08]} scale={[0.85, 0.72, 0.75]} castShadow>
          <sphereGeometry args={[0.115, 16, 12]} />
          <meshStandardMaterial color={FOX_CREAM} roughness={0.84} />
        </mesh>

        {/* Pointed Upright Fox Ears */}
        <group ref={leftEarRef} position={[-0.15, 0.16, -0.02]} rotation={[0.05, -0.15, 0.2]}>
          <mesh geometry={geometries.earOuter} castShadow>
            <meshStandardMaterial color={FOX_ORANGE} roughness={0.8} />
          </mesh>
          <mesh geometry={geometries.earInner} position={[0, 0.02, 0.028]}>
            <meshStandardMaterial color={FOX_CREAM} roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.22, 0]} scale={[0.55, 0.8, 0.5]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <meshStandardMaterial color={FOX_DARK} roughness={0.8} />
          </mesh>
        </group>

        <group ref={rightEarRef} position={[0.15, 0.16, -0.02]} rotation={[0.05, 0.15, -0.2]}>
          <mesh geometry={geometries.earOuter} castShadow>
            <meshStandardMaterial color={FOX_ORANGE} roughness={0.8} />
          </mesh>
          <mesh geometry={geometries.earInner} position={[0, 0.02, 0.028]}>
            <meshStandardMaterial color={FOX_CREAM} roughness={0.84} />
          </mesh>
          <mesh position={[0, 0.22, 0]} scale={[0.55, 0.8, 0.5]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <meshStandardMaterial color={FOX_DARK} roughness={0.8} />
          </mesh>
        </group>

        {/* Pointed Snout + Cream Chin */}
        <mesh geometry={geometries.snout} position={[0, -0.045, 0.12]} castShadow receiveShadow>
          <meshStandardMaterial color={FOX_ORANGE} roughness={0.78} />
        </mesh>
        <mesh position={[0, -0.085, 0.28]} scale={[0.92, 0.55, 1.35]}>
          <sphereGeometry args={[0.082, 14, 10]} />
          <meshStandardMaterial color={FOX_CREAM} roughness={0.82} />
        </mesh>

        {/* Shiny Dark Nose Tip, Delicate Whiskers & Friendly Smile */}
        <mesh position={[0, -0.015, 0.43]} scale={[1.1, 0.9, 0.9]} castShadow>
          <sphereGeometry args={[0.038, 12, 10]} />
          <meshStandardMaterial color={FOX_DARK} roughness={0.18} metalness={0.05} />
        </mesh>
        <WhiskerSet
          position={[0, -0.048, 0.34]}
          spread={0.072}
          length={0.135}
          thickness={0.004}
          color={FOX_DARK}
        />
        <CartoonSmile
          position={[0, -0.072, 0.37]}
          width={0.115}
          dip={0.02}
          thickness={0.008}
          color={FOX_DARK}
          doubleCurve
        />

        <CartoonEye
          position={[-0.095, 0.055, 0.214]}
          rotation={[0, -0.2, 0]}
          scale={0.92}
          irisColor="#9A3412"
          eyelidColor={FOX_ORANGE}
          blinkOffset={1.2}
        />
        <CartoonEye
          position={[0.095, 0.055, 0.214]}
          rotation={[0, 0.2, 0]}
          scale={0.92}
          irisColor="#9A3412"
          eyelidColor={FOX_ORANGE}
          blinkOffset={1.2}
        />
      </group>
    </group>
  );
}
