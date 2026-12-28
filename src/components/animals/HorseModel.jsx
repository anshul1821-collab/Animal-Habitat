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

const HORSE_COAT = '#A1552B';
const HORSE_MANE = '#451A03';
const HORSE_BLAZE = '#FEF3C7';
const HORSE_HOOF = '#334155';

let cachedHorseGeos = null;
function getHorseGeometries() {
  if (cachedHorseGeos) return cachedHorseGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.56],
      [0.24, -0.46],
      [0.33, -0.18],
      [0.34, 0.08],
      [0.33, 0.34],
      [0.24, 0.5],
      [0.0, 0.57],
    ],
    { radialSegments: 28, curveSamples: 26, scaleX: 0.88, scaleZ: 1.04 }
  );
  torso.rotateX(Math.PI / 2);

  const leg = createTaperedLimb({
    topRadius: 0.105,
    midRadius: 0.072,
    bottomRadius: 0.064,
    length: 0.64,
  });

  const neck = createTaperedTube(
    [
      [0, 0, 0],
      [0, 0.18, 0.16],
      [0, 0.42, 0.28],
      [0, 0.56, 0.34],
    ],
    { startRadius: 0.17, endRadius: 0.115, tubularSegments: 22, radialSegments: 16 }
  );

  const snout = createSculptedLathe(
    [
      [0.0, -0.05],
      [0.145, 0.02],
      [0.125, 0.18],
      [0.098, 0.32],
      [0.0, 0.36],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 0.9, scaleZ: 0.88 }
  );
  snout.rotateX(Math.PI / 2);

  const tailCurve = createTaperedTube(
    [
      [0, 0, 0],
      [0, -0.14, -0.14],
      [0, -0.42, -0.18],
      [0.02, -0.62, -0.12],
    ],
    { startRadius: 0.058, endRadius: 0.078, tubularSegments: 20, radialSegments: 12 }
  );

  const tuft = createTeardropTuft(0.085, 0.2, 0.65);

  cachedHorseGeos = { torso, leg, neck, snout, tailCurve, tuft };
  return cachedHorseGeos;
}

export default function HorseModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const neckGroupRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const flRef = useRef();
  const frRef = useRef();
  const blRef = useRef();
  const brRef = useRef();

  const geometries = getHorseGeometries();
  const coatMat = getFurMatProps(0.56, 0.012);
  const maneMat = getFurMatProps(0.84, 0.02);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9.5);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;

    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(neckGroupRef.current.rotation.x, 0.28, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = 0.14 + Math.sin(t * 7.8) * 0.06;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 4.5) * 0.22;
    } else if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 9.2);
      rootRef.current.position.y = Math.abs(stride) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = stride * 0.42;
        frRef.current.rotation.x = -stride * 0.42;
        blRef.current.rotation.x = -stride * 0.36;
        brRef.current.rotation.x = stride * 0.36;
      }
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = 0.06 + Math.sin(t * 9.2) * 0.06;
        neckGroupRef.current.rotation.y = 0;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 10) * 0.24;
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 6.8));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.24, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.4) * 0.14,
        smooth
      );
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.x,
          -0.12 + Math.sin(t * 6.8) * 0.1,
          smooth
        );
        neckGroupRef.current.rotation.y = 0;
      }
      if (headRef.current) {
        headRef.current.rotation.x = -0.06 + Math.sin(t * 6.8) * 0.08;
        headRef.current.rotation.z = Math.sin(t * 5) * 0.08;
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = -hop * 0.46;
        frRef.current.rotation.x = -hop * 0.36;
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 12) * 0.36;
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.2) * 0.16, smooth);
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, 0, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, 0, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.6) * 0.05, smooth);
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.x,
          Math.sin(t * 1.5) * 0.04,
          smooth
        );
        neckGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.y,
          Math.sin(t * 0.9) * 0.08,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 1.9) * 0.04;
        headRef.current.rotation.z = Math.sin(t * 1.0) * 0.05;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 2.8) * 0.18;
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
      {/* Horse Torso with Rich Bay Coat Sheen */}
      <group position={[0, 0.78, -0.08]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh position={[0, 0.14, 0.34]} scale={[1.05, 0.78, 0.85]} castShadow>
          <sphereGeometry args={[0.22, 16, 12]} />
          <meshStandardMaterial color="#8F4620" {...coatMat} />
        </mesh>
      </group>

      {/* Four Slender Legs + Fetlock Tufts & Glossy Dark Hooves Flush on y=0 */}
      <group ref={flRef} position={[-0.16, 0.7, 0.3]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh position={[0, -0.58, -0.015]} scale={[0.92, 0.82, 1.05]}>
          <sphereGeometry args={[0.078, 12, 10]} />
          <meshStandardMaterial color={HORSE_MANE} {...maneMat} />
        </mesh>
        <mesh position={[0, -0.655, 0.01]} castShadow>
          <cylinderGeometry args={[0.072, 0.084, 0.1, 16]} />
          <meshStandardMaterial color={HORSE_HOOF} roughness={0.3} metalness={0.08} />
        </mesh>
      </group>

      <group ref={frRef} position={[0.16, 0.7, 0.3]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh position={[0, -0.58, -0.015]} scale={[0.92, 0.82, 1.05]}>
          <sphereGeometry args={[0.078, 12, 10]} />
          <meshStandardMaterial color={HORSE_MANE} {...maneMat} />
        </mesh>
        <mesh position={[0, -0.655, 0.01]} castShadow>
          <cylinderGeometry args={[0.072, 0.084, 0.1, 16]} />
          <meshStandardMaterial color={HORSE_HOOF} roughness={0.3} metalness={0.08} />
        </mesh>
      </group>

      <group ref={blRef} position={[-0.165, 0.7, -0.42]}>
        <mesh position={[0, -0.04, 0]} scale={[0.92, 1.1, 1.12]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh position={[0, -0.58, -0.015]} scale={[0.92, 0.82, 1.05]}>
          <sphereGeometry args={[0.078, 12, 10]} />
          <meshStandardMaterial color={HORSE_MANE} {...maneMat} />
        </mesh>
        <mesh position={[0, -0.655, 0.01]} castShadow>
          <cylinderGeometry args={[0.072, 0.084, 0.1, 16]} />
          <meshStandardMaterial color={HORSE_HOOF} roughness={0.3} metalness={0.08} />
        </mesh>
      </group>

      <group ref={brRef} position={[0.165, 0.7, -0.42]}>
        <mesh position={[0, -0.04, 0]} scale={[0.92, 1.1, 1.12]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} {...coatMat} />
        </mesh>
        <mesh position={[0, -0.58, -0.015]} scale={[0.92, 0.82, 1.05]}>
          <sphereGeometry args={[0.078, 12, 10]} />
          <meshStandardMaterial color={HORSE_MANE} {...maneMat} />
        </mesh>
        <mesh position={[0, -0.655, 0.01]} castShadow>
          <cylinderGeometry args={[0.072, 0.084, 0.1, 16]} />
          <meshStandardMaterial color={HORSE_HOOF} roughness={0.3} metalness={0.08} />
        </mesh>
      </group>

      {/* Flowing Dark Horse Tail */}
      <group ref={tailRef} position={[0, 0.86, -0.6]}>
        <mesh geometry={geometries.tailCurve} castShadow>
          <meshStandardMaterial color={HORSE_MANE} roughness={0.85} />
        </mesh>
      </group>

      {/* Arched Neck + Flowing Mane + Head */}
      <group ref={neckGroupRef} position={[0, 0.84, 0.3]}>
        <mesh geometry={geometries.neck} castShadow receiveShadow>
          <meshStandardMaterial color={HORSE_COAT} roughness={0.74} />
        </mesh>
        {/* Dense Multi-Strand Flowing Dark Mane Along Neck Crest */}
        {[
          [0, 0.1, -0.05, -0.52, 0.95],
          [0, 0.2, 0.0, -0.56, 1.05],
          [0, 0.3, 0.06, -0.6, 1.1],
          [0, 0.4, 0.12, -0.64, 1.1],
          [0, 0.48, 0.18, -0.68, 1.05],
          [0, 0.56, 0.24, -0.74, 0.98],
        ].map(([x, y, z, rx, sc], idx) => (
          <mesh key={idx} geometry={geometries.tuft} position={[x, y, z]} rotation={[rx, 0, idx % 2 === 0 ? 0.08 : -0.08]} scale={sc} castShadow>
            <meshStandardMaterial color={idx % 2 === 0 ? HORSE_MANE : '#5C250B'} {...maneMat} />
          </mesh>
        ))}

        {/* Horse Head */}
        <group ref={headRef} position={[0, 0.58, 0.36]}>
          <mesh scale={[0.92, 0.94, 1.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.205, 22, 18]} />
            <meshStandardMaterial color={HORSE_COAT} roughness={0.74} />
          </mesh>

          {/* Cute Dark Forelock Tuft */}
          <mesh geometry={geometries.tuft} position={[0, 0.14, 0.08]} rotation={[0.55, 0, 0]} scale={0.85} castShadow>
            <meshStandardMaterial color={HORSE_MANE} roughness={0.85} />
          </mesh>

          {/* Pointed Upright Horse Ears */}
          <mesh geometry={geometries.tuft} position={[-0.125, 0.17, -0.04]} rotation={[-0.1, 0, 0.22]} scale={[0.68, 0.92, 0.65]} castShadow>
            <meshStandardMaterial color={HORSE_COAT} roughness={0.76} />
          </mesh>
          <mesh geometry={geometries.tuft} position={[0.125, 0.17, -0.04]} rotation={[-0.1, 0, -0.22]} scale={[0.68, 0.92, 0.65]} castShadow>
            <meshStandardMaterial color={HORSE_COAT} roughness={0.76} />
          </mesh>

          {/* Long Horse Muzzle */}
          <mesh geometry={geometries.snout} position={[0, -0.045, 0.08]} castShadow receiveShadow>
            <meshStandardMaterial color={HORSE_BLAZE} roughness={0.8} />
          </mesh>

          {/* White/Cream Forehead Blaze */}
          <mesh position={[0, 0.055, 0.196]} rotation={[-0.45, 0, 0]} scale={[0.45, 1.0, 0.35]}>
            <sphereGeometry args={[0.078, 12, 10]} />
            <meshStandardMaterial color={HORSE_BLAZE} roughness={0.82} />
          </mesh>

          {/* Nostrils & Cheerful Smile cleanly proud of snout surface */}
          <mesh position={[-0.042, -0.01, 0.422]} scale={[0.75, 1.2, 0.65]}>
            <sphereGeometry args={[0.018, 10, 8]} />
            <meshStandardMaterial color={HORSE_MANE} roughness={0.5} />
          </mesh>
          <mesh position={[0.042, -0.01, 0.422]} scale={[0.75, 1.2, 0.65]}>
            <sphereGeometry args={[0.018, 10, 8]} />
            <meshStandardMaterial color={HORSE_MANE} roughness={0.5} />
          </mesh>
          <CartoonSmile
            position={[0, -0.082, 0.42]}
            width={0.125}
            dip={0.022}
            thickness={0.009}
            color={HORSE_MANE}
            doubleCurve
          />

          <CartoonEye
            position={[-0.132, 0.068, 0.135]}
            rotation={[0, -0.44, 0]}
            scale={0.94}
            irisColor="#4A2C16"
            eyelidColor={HORSE_COAT}
            blinkOffset={1.5}
          />
          <CartoonEye
            position={[0.132, 0.068, 0.135]}
            rotation={[0, 0.44, 0]}
            scale={0.94}
            irisColor="#4A2C16"
            eyelidColor={HORSE_COAT}
            blinkOffset={1.5}
          />
        </group>
      </group>
    </group>
  );
}
