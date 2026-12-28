import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createSculptedLathe,
  createTaperedLimb,
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, getFurMatProps } from './AnimalParts';

const COW_WHITE = '#FFFDF9';
const COW_SPOT = '#1E293B';
const COW_PINK = '#FDA4AF';
const COW_HORN = '#FDE68A';

let cachedCowGeos = null;
function getCowGeometries() {
  if (cachedCowGeos) return cachedCowGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.54],
      [0.27, -0.46],
      [0.36, -0.18],
      [0.37, 0.12],
      [0.35, 0.38],
      [0.24, 0.52],
      [0.0, 0.58],
    ],
    { radialSegments: 28, curveSamples: 26, scaleX: 1.0, scaleZ: 1.04 }
  );
  torso.rotateX(Math.PI / 2);

  const leg = createTaperedLimb({
    topRadius: 0.115,
    midRadius: 0.088,
    bottomRadius: 0.078,
    length: 0.5,
  });

  const hornRight = createTaperedTube(
    [
      [0, 0, 0],
      [0.05, 0.06, 0.01],
      [0.06, 0.14, 0.04],
    ],
    { startRadius: 0.038, endRadius: 0.012, tubularSegments: 12, radialSegments: 10 }
  );

  const hornLeft = createTaperedTube(
    [
      [0, 0, 0],
      [-0.05, 0.06, 0.01],
      [-0.06, 0.14, 0.04],
    ],
    { startRadius: 0.038, endRadius: 0.012, tubularSegments: 12, radialSegments: 10 }
  );

  const tail = createTaperedTube(
    [
      [0, 0, 0],
      [0, -0.18, -0.07],
      [0.02, -0.36, -0.05],
    ],
    { startRadius: 0.03, endRadius: 0.018, tubularSegments: 16 }
  );

  const tuft = createTeardropTuft(0.065, 0.16, 0.75);

  cachedCowGeos = { torso, leg, hornLeft, hornRight, tail, tuft };
  return cachedCowGeos;
}

export default function CowModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const jawRef = useRef();
  const tailRef = useRef();
  const flRef = useRef();
  const frRef = useRef();
  const blRef = useRef();
  const brRef = useRef();

  const geometries = getCowGeometries();
  const coatMat = getFurMatProps(0.8, 0.015);
  const bellRef = useRef();

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;
    if (bellRef.current) {
      bellRef.current.rotation.z = Math.sin(t * (effectiveMood === 'happy' ? 12 : effectiveMood === 'eat' ? 7 : 2.6)) * (effectiveMood === 'happy' ? 0.35 : 0.12);
    }

    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.2, smooth);
        headRef.current.rotation.z = Math.sin(t * 2.5) * 0.04;
      }
      if (jawRef.current) jawRef.current.position.y = -0.105 + Math.sin(t * 8.2) * 0.018;
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 4.5) * 0.22;
    } else if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 7.8);
      rootRef.current.position.y = Math.abs(stride) * 0.035;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = stride * 0.34;
        frRef.current.rotation.x = -stride * 0.34;
        blRef.current.rotation.x = -stride * 0.3;
        brRef.current.rotation.x = stride * 0.3;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 8) * 0.24;
    } else if (effectiveMood === 'happy') {
      const bounce = Math.abs(Math.sin(t * 6.2));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, bounce * 0.22, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.2) * 0.14,
        smooth
      );
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 5) * 0.1;
        headRef.current.rotation.x = -0.06;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 12) * 0.42;
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = -bounce * 0.36;
        frRef.current.rotation.x = -bounce * 0.3;
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.2) * 0.15, smooth);
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, 0, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, 0, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2.0) * 0.018;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.55) * 0.05, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1 + breathe * 0.6, 1 + breathe, 1);
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.1) * 0.1;
        headRef.current.rotation.z = Math.sin(t * 0.9) * 0.04;
      }
      if (jawRef.current) {
        jawRef.current.position.y = -0.105 + Math.sin(t * 4.4) * 0.01;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 2.6) * 0.18;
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
      {/* Plump Cow Torso with Multi-Lobe Organic Holstein Spots & Farm Collar */}
      <group ref={bodyRef} position={[0, 0.64, -0.06]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={COW_WHITE} {...coatMat} />
        </mesh>

        {/* Red Leather Collar & Swaying Golden Farm Bell */}
        <group position={[0, 0.1, 0.38]} rotation={[0.52, 0, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.27, 0.032, 10, 26]} />
            <meshStandardMaterial color="#DC2626" roughness={0.55} />
          </mesh>
          <group ref={bellRef} position={[0, -0.29, 0.03]} rotation={[-0.45, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.038, 0.056, 0.078, 14]} />
              <meshStandardMaterial color="#F59E0B" roughness={0.28} metalness={0.78} />
            </mesh>
            <mesh position={[0, -0.045, 0]}>
              <sphereGeometry args={[0.018, 10, 8]} />
              <meshStandardMaterial color="#B45309" roughness={0.35} metalness={0.7} />
            </mesh>
          </group>
        </group>

        {/* Smooth Dark Multi-Lobe Cow Spots Proud of Torso Surface */}
        <mesh position={[-0.312, 0.1, 0.12]} rotation={[0, -0.2, 0.25]} scale={[0.42, 0.9, 1.1]}>
          <sphereGeometry args={[0.17, 14, 12]} />
          <meshStandardMaterial color={COW_SPOT} {...coatMat} />
        </mesh>
        <mesh position={[-0.33, -0.03, 0.04]} rotation={[0.1, -0.15, 0.18]} scale={[0.38, 0.55, 0.72]}>
          <sphereGeometry args={[0.11, 12, 10]} />
          <meshStandardMaterial color={COW_SPOT} {...coatMat} />
        </mesh>
        <mesh position={[0.305, 0.14, -0.12]} rotation={[0.1, 0.2, -0.3]} scale={[0.42, 0.85, 1.15]}>
          <sphereGeometry args={[0.18, 14, 12]} />
          <meshStandardMaterial color={COW_SPOT} {...coatMat} />
        </mesh>
        <mesh position={[-0.255, 0.16, -0.28]} rotation={[0.2, -0.3, 0.35]} scale={[0.4, 0.72, 0.95]}>
          <sphereGeometry args={[0.14, 12, 10]} />
          <meshStandardMaterial color={COW_SPOT} {...coatMat} />
        </mesh>

        {/* Soft Pink Udder */}
        <mesh position={[0, -0.28, -0.18]} scale={[1.05, 0.75, 1.1]} castShadow>
          <sphereGeometry args={[0.13, 14, 12]} />
          <meshStandardMaterial color={COW_PINK} roughness={0.78} />
        </mesh>
      </group>

      {/* Four Sturdy Legs + Dark Hooves Flush on y=0 */}
      <group ref={flRef} position={[-0.19, 0.56, 0.26]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.515, 0.01]} castShadow>
          <cylinderGeometry args={[0.082, 0.092, 0.1, 16]} />
          <meshStandardMaterial color={COW_SPOT} roughness={0.6} />
        </mesh>
      </group>

      <group ref={frRef} position={[0.19, 0.56, 0.26]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.515, 0.01]} castShadow>
          <cylinderGeometry args={[0.082, 0.092, 0.1, 16]} />
          <meshStandardMaterial color={COW_SPOT} roughness={0.6} />
        </mesh>
      </group>

      <group ref={blRef} position={[-0.195, 0.56, -0.34]}>
        <mesh position={[0, -0.04, 0]} scale={[0.92, 1.06, 1.08]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.515, 0.01]} castShadow>
          <cylinderGeometry args={[0.082, 0.092, 0.1, 16]} />
          <meshStandardMaterial color={COW_SPOT} roughness={0.6} />
        </mesh>
      </group>

      <group ref={brRef} position={[0.195, 0.56, -0.34]}>
        <mesh position={[0, -0.04, 0]} scale={[0.92, 1.06, 1.08]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.515, 0.01]} castShadow>
          <cylinderGeometry args={[0.082, 0.092, 0.1, 16]} />
          <meshStandardMaterial color={COW_SPOT} roughness={0.6} />
        </mesh>
      </group>

      {/* Cow Tail + Dark Tuft */}
      <group ref={tailRef} position={[0, 0.72, -0.56]}>
        <mesh geometry={geometries.tail} castShadow>
          <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
        </mesh>
        <mesh geometry={geometries.tuft} position={[0.02, -0.35, -0.05]} rotation={[Math.PI, 0, 0]} castShadow>
          <meshStandardMaterial color={COW_SPOT} roughness={0.84} />
        </mesh>
      </group>

      {/* Friendly Cow Head */}
      <group ref={headRef} position={[0, 0.9, 0.44]}>
        <mesh scale={[1.04, 0.96, 0.96]} castShadow receiveShadow>
          <sphereGeometry args={[0.27, 24, 20]} />
          <meshStandardMaterial color={COW_WHITE} roughness={0.78} />
        </mesh>

        {/* Cute Black Eye Patch Spot */}
        <mesh position={[-0.12, 0.075, 0.215]} rotation={[0, -0.35, 0]} scale={[1.0, 1.0, 0.35]}>
          <sphereGeometry args={[0.095, 14, 12]} />
          <meshStandardMaterial color={COW_SPOT} roughness={0.82} />
        </mesh>

        {/* Curved Cream Horns */}
        <mesh geometry={geometries.hornLeft} position={[-0.14, 0.2, 0.02]} castShadow>
          <meshStandardMaterial color={COW_HORN} roughness={0.5} />
        </mesh>
        <mesh geometry={geometries.hornRight} position={[0.14, 0.2, 0.02]} castShadow>
          <meshStandardMaterial color={COW_HORN} roughness={0.5} />
        </mesh>

        {/* Outward Cow Ears */}
        <group position={[-0.26, 0.1, -0.02]} rotation={[0, 0.15, 0.35]}>
          <mesh scale={[1.25, 0.65, 0.52]} castShadow>
            <sphereGeometry args={[0.095, 14, 12]} />
            <meshStandardMaterial color={COW_SPOT} roughness={0.8} />
          </mesh>
        </group>
        <group position={[0.26, 0.1, -0.02]} rotation={[0, -0.15, -0.35]}>
          <mesh scale={[1.25, 0.65, 0.52]} castShadow>
            <sphereGeometry args={[0.095, 14, 12]} />
            <meshStandardMaterial color={COW_WHITE} roughness={0.8} />
          </mesh>
        </group>

        {/* Wide Soft Pink Cow Muzzle */}
        <mesh position={[0, -0.08, 0.21]} scale={[1.28, 0.8, 0.86]} castShadow receiveShadow>
          <sphereGeometry args={[0.165, 20, 16]} />
          <meshStandardMaterial color={COW_PINK} roughness={0.78} />
        </mesh>

        {/* Animated Gentle Chewing Chin */}
        <mesh ref={jawRef} position={[0, -0.105, 0.22]} scale={[0.92, 0.55, 0.85]}>
          <sphereGeometry args={[0.1, 14, 10]} />
          <meshStandardMaterial color="#FBCFE8" roughness={0.82} />
        </mesh>

        {/* Nostrils & Wide Smile */}
        <mesh position={[-0.058, -0.045, 0.348]} rotation={[0, 0.2, 0.35]} scale={[0.75, 1.2, 0.6]}>
          <sphereGeometry args={[0.022, 10, 8]} />
          <meshStandardMaterial color="#9D174D" roughness={0.5} />
        </mesh>
        <mesh position={[0.058, -0.045, 0.348]} rotation={[0, -0.2, -0.35]} scale={[0.75, 1.2, 0.6]}>
          <sphereGeometry args={[0.022, 10, 8]} />
          <meshStandardMaterial color="#9D174D" roughness={0.5} />
        </mesh>
        <CartoonSmile
          position={[0, -0.108, 0.348]}
          width={0.165}
          dip={0.028}
          thickness={0.009}
          color="#831843"
        />

        {/* Expressive Cow Eyes */}
        <CartoonEye
          position={[-0.12, 0.075, 0.238]}
          rotation={[0, -0.22, 0]}
          scale={0.95}
          irisColor="#334155"
          eyelidColor={COW_SPOT}
          blinkOffset={1.0}
        />
        <CartoonEye
          position={[0.12, 0.075, 0.238]}
          rotation={[0, 0.22, 0]}
          scale={0.95}
          irisColor="#334155"
          eyelidColor={COW_WHITE}
          blinkOffset={1.0}
        />
      </group>
    </group>
  );
}
