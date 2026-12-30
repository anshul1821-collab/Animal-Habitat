import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createSculptedLathe,
  createTaperedLimb,
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, getFurMatProps } from './AnimalParts';

const CAMEL_SAND = '#DDA059';
const CAMEL_WARM = '#C6823B';
const CAMEL_CREAM = '#F6E1BF';
const CAMEL_TUFT = '#935520';

let cachedCamelGeos = null;
function getCamelGeometries() {
  if (cachedCamelGeos) return cachedCamelGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.58],
      [0.24, -0.48],
      [0.34, -0.2],
      [0.37, 0.06],
      [0.35, 0.32],
      [0.26, 0.5],
      [0.0, 0.58],
    ],
    { radialSegments: 28, curveSamples: 26, scaleX: 0.88, scaleZ: 1.06 }
  );
  torso.rotateX(Math.PI / 2);

  const hump = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.3, 0.05],
      [0.28, 0.24],
      [0.21, 0.42],
      [0.11, 0.52],
      [0.0, 0.56],
    ],
    { radialSegments: 26, curveSamples: 22, scaleX: 0.86, scaleZ: 1.24 }
  );

  const neck = createTaperedTube(
    [
      [0, 0, 0],
      [0, -0.08, 0.19],
      [0, 0.06, 0.36],
      [0, 0.34, 0.42],
      [0, 0.58, 0.42],
    ],
    { startRadius: 0.175, endRadius: 0.115, tubularSegments: 28, radialSegments: 18 }
  );

  const leg = createTaperedLimb({
    topRadius: 0.115,
    midRadius: 0.072,
    bottomRadius: 0.068,
    length: 0.68,
  });

  const snout = createSculptedLathe(
    [
      [0.0, -0.06],
      [0.145, 0.02],
      [0.135, 0.18],
      [0.11, 0.3],
      [0.0, 0.34],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 0.94, scaleZ: 0.84 }
  );
  snout.rotateX(Math.PI / 2);

  const tail = createTaperedTube(
    [
      [0, 0, 0],
      [0, -0.18, -0.08],
      [0.02, -0.38, -0.07],
    ],
    { startRadius: 0.036, endRadius: 0.02, tubularSegments: 16 }
  );

  const tuft = createTeardropTuft(0.08, 0.19, 0.75);

  cachedCamelGeos = { torso, hump, neck, leg, snout, tail, tuft };
  return cachedCamelGeos;
}

export default function CamelModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const neckGroupRef = useRef();
  const headRef = useRef();
  const jawRef = useRef();
  const tailRef = useRef();
  const frontLeftRef = useRef();
  const frontRightRef = useRef();
  const backLeftRef = useRef();
  const backRightRef = useRef();

  const geometries = getCamelGeometries();
  const fleeceMat = getFurMatProps(0.86, 0.022);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    const effectiveMood = action === 'eat' ? 'eat' : mood;
    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(neckGroupRef.current.rotation.x, 0.22, smooth);
        neckGroupRef.current.rotation.y = Math.sin(t * 2.2) * 0.06;
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.14 + Math.sin(t * 7.5) * 0.06, smooth);
      }
      if (jawRef.current) {
        jawRef.current.position.y = -0.095 + Math.sin(t * 8.5) * 0.018;
      }
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * 4.2) * 0.2;
      }
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 6.5));
      const stride = Math.sin(t * 6.5);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.26, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.2) * 0.15,
        smooth
      );
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.x,
          -0.1 + Math.sin(t * 6.5) * 0.1,
          smooth
        );
        neckGroupRef.current.rotation.y = THREE.MathUtils.lerp(neckGroupRef.current.rotation.y, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5.2) * 0.1,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          -0.08 + Math.sin(t * 6.5) * 0.08,
          smooth
        );
      }
      if (jawRef.current) {
        jawRef.current.position.y = THREE.MathUtils.lerp(jawRef.current.position.y, -0.095, smooth);
      }
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = stride * 0.3;
        frontRightRef.current.rotation.x = -stride * 0.3;
        backLeftRef.current.rotation.x = -stride * 0.24;
        backRightRef.current.rotation.x = stride * 0.24;
      }
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * 12) * 0.42;
      }
    } else if (mood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5.5) * 0.16,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.04, smooth);
      }
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(neckGroupRef.current.rotation.x, 0.06, smooth);
        neckGroupRef.current.rotation.y = THREE.MathUtils.lerp(neckGroupRef.current.rotation.y, 0, smooth);
      }
      if (jawRef.current) {
        jawRef.current.position.y = THREE.MathUtils.lerp(jawRef.current.position.y, -0.095, smooth);
      }
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
        backLeftRef.current.rotation.x = THREE.MathUtils.lerp(backLeftRef.current.rotation.x, 0, smooth);
        backRightRef.current.rotation.x = THREE.MathUtils.lerp(backRightRef.current.rotation.x, 0, smooth);
      }
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * 2.4) * 0.12;
      }
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 0.6) * 0.05,
        smooth
      );
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.x,
          Math.sin(t * 1.4) * 0.05,
          smooth
        );
        neckGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          neckGroupRef.current.rotation.y,
          Math.sin(t * 0.8) * 0.08,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          Math.sin(t * 1.8) * 0.04,
          smooth
        );
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 0.9) * 0.05,
          smooth
        );
      }
      if (jawRef.current) {
        jawRef.current.position.y = -0.095 + Math.sin(t * 4.2) * 0.012;
      }
      if (tailRef.current) {
        tailRef.current.rotation.z = Math.sin(t * 2.6) * 0.16;
      }
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
        backLeftRef.current.rotation.x = THREE.MathUtils.lerp(backLeftRef.current.rotation.x, 0, smooth);
        backRightRef.current.rotation.x = THREE.MathUtils.lerp(backRightRef.current.rotation.x, 0, smooth);
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Torso + Iconic Camel Hump with Woolly Fleece Coat */}
      <group position={[0, 0.78, -0.08]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        {/* Warm cream belly */}
        <mesh position={[0, -0.17, 0]} scale={[0.72, 0.56, 1.35]} receiveShadow>
          <sphereGeometry args={[0.31, 20, 16]} />
          <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
        </mesh>
        {/* Prominent Sculpted Hump */}
        <mesh geometry={geometries.hump} position={[0, 0.15, -0.04]} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        {/* Layered Woolly Fur Crest on Top of Hump */}
        <mesh
          geometry={geometries.tuft}
          position={[0, 0.65, -0.06]}
          rotation={[-0.2, 0, 0]}
          scale={[1.45, 0.9, 1.4]}
          castShadow
        >
          <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
        </mesh>
        <mesh position={[-0.08, 0.58, -0.14]} scale={[0.9, 0.65, 1.05]} castShadow>
          <sphereGeometry args={[0.14, 14, 10]} />
          <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
        </mesh>
        <mesh position={[0.08, 0.58, 0.04]} scale={[0.9, 0.65, 1.05]} castShadow>
          <sphereGeometry args={[0.13, 14, 10]} />
          <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
        </mesh>
      </group>

      {/* Four Long Camel Legs with Knees & Wide Two-Toed Cushioned Feet */}
      <group ref={frontLeftRef} position={[-0.18, 0.72, 0.28]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, 0.015]} castShadow>
          <sphereGeometry args={[0.084, 14, 12]} />
          <meshStandardMaterial color="#8B5E3C" {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, 0.082]} scale={[0.92, 1.1, 0.4]}>
          <sphereGeometry args={[0.048, 10, 8]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.72} />
        </mesh>
        <SculptedPaw
          position={[0, -0.66, 0.03]}
          color={CAMEL_SAND}
          padColor={CAMEL_CREAM}
          toeCount={2}
          showClaws
          clawColor="#6B4F35"
          scale={1.08}
        />
      </group>

      <group ref={frontRightRef} position={[0.18, 0.72, 0.28]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, 0.015]} castShadow>
          <sphereGeometry args={[0.084, 14, 12]} />
          <meshStandardMaterial color="#8B5E3C" {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, 0.082]} scale={[0.92, 1.1, 0.4]}>
          <sphereGeometry args={[0.048, 10, 8]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.72} />
        </mesh>
        <SculptedPaw
          position={[0, -0.66, 0.03]}
          color={CAMEL_SAND}
          padColor={CAMEL_CREAM}
          toeCount={2}
          showClaws
          clawColor="#6B4F35"
          scale={1.08}
        />
      </group>

      <group ref={backLeftRef} position={[-0.18, 0.72, -0.44]}>
        <mesh position={[0, -0.05, 0]} scale={[0.92, 1.1, 1.1]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, -0.01]} castShadow>
          <sphereGeometry args={[0.082, 14, 12]} />
          <meshStandardMaterial color={CAMEL_WARM} {...fleeceMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.66, 0.03]}
          color={CAMEL_SAND}
          padColor={CAMEL_CREAM}
          toeCount={2}
          showClaws
          clawColor="#6B4F35"
          scale={1.08}
        />
      </group>

      <group ref={backRightRef} position={[0.18, 0.72, -0.44]}>
        <mesh position={[0, -0.05, 0]} scale={[0.92, 1.1, 1.1]} castShadow>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh position={[0, -0.32, -0.01]} castShadow>
          <sphereGeometry args={[0.082, 14, 12]} />
          <meshStandardMaterial color={CAMEL_WARM} {...fleeceMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.66, 0.03]}
          color={CAMEL_SAND}
          padColor={CAMEL_CREAM}
          toeCount={2}
          showClaws
          clawColor="#6B4F35"
          scale={1.08}
        />
      </group>

      {/* Desert Tail */}
      <group ref={tailRef} position={[0, 0.84, -0.62]}>
        <mesh geometry={geometries.tail} castShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh
          geometry={geometries.tuft}
          position={[0.02, -0.36, -0.07]}
          rotation={[Math.PI, 0, 0]}
          scale={[0.8, 0.85, 0.8]}
          castShadow
        >
          <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
        </mesh>
      </group>

      {/* S-Curved Neck + Head */}
      <group ref={neckGroupRef} position={[0, 0.84, 0.34]}>
        {/* Smooth shoulder blend sphere */}
        <mesh position={[0, -0.02, 0.04]} scale={[0.95, 0.9, 1.0]} castShadow>
          <sphereGeometry args={[0.19, 18, 14]} />
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        <mesh geometry={geometries.neck} castShadow receiveShadow>
          <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
        </mesh>
        {/* Fluffy chest-neck tuft */}
        <mesh
          geometry={geometries.tuft}
          position={[0, -0.14, 0.2]}
          rotation={[2.3, 0, 0]}
          scale={[1.15, 0.9, 1.0]}
          castShadow
        >
          <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
        </mesh>

        {/* Camel Head */}
        <group ref={headRef} position={[0, 0.62, 0.44]}>
          {/* Skull */}
          <mesh scale={[0.94, 0.92, 1.05]} castShadow receiveShadow>
            <sphereGeometry args={[0.21, 22, 18]} />
            <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
          </mesh>

          {/* Fluffy Forehead Hair Tuft */}
          <mesh
            geometry={geometries.tuft}
            position={[0, 0.16, 0.02]}
            rotation={[0.25, 0, 0]}
            scale={[0.95, 0.78, 0.95]}
            castShadow
          >
            <meshStandardMaterial color={CAMEL_TUFT} {...fleeceMat} />
          </mesh>

          {/* Sculpted Long Snout */}
          <mesh geometry={geometries.snout} position={[0, -0.035, 0.08]} castShadow receiveShadow>
            <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
          </mesh>

          {/* Soft Cheek / Upper Lip */}
          <mesh position={[-0.062, -0.065, 0.34]} scale={[1.05, 0.88, 1.05]} castShadow>
            <sphereGeometry args={[0.078, 14, 12]} />
            <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
          </mesh>
          <mesh position={[0.062, -0.065, 0.34]} scale={[1.05, 0.88, 1.05]} castShadow>
            <sphereGeometry args={[0.078, 14, 12]} />
            <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
          </mesh>

          {/* Cute Lower Chin (animated gently for chewing) */}
          <mesh ref={jawRef} position={[0, -0.095, 0.31]} scale={[1.0, 0.65, 1.1]}>
            <sphereGeometry args={[0.068, 14, 10]} />
            <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
          </mesh>

          {/* Nostrils sitting cleanly on front-top slope of snout */}
          <mesh position={[-0.044, 0.012, 0.402]} rotation={[0, 0.3, 0.4]} scale={[0.75, 1.2, 0.65]}>
            <sphereGeometry args={[0.02, 10, 8]} />
            <meshStandardMaterial color="#7C4520" roughness={0.5} />
          </mesh>
          <mesh position={[0.044, 0.012, 0.402]} rotation={[0, -0.3, -0.4]} scale={[0.75, 1.2, 0.65]}>
            <sphereGeometry args={[0.02, 10, 8]} />
            <meshStandardMaterial color="#7C4520" roughness={0.5} />
          </mesh>

          {/* Friendly Smile positioned flush outside snout tip */}
          <CartoonSmile
            position={[0, -0.078, 0.405]}
            width={0.13}
            dip={0.024}
            thickness={0.009}
            color="#6B3D1C"
            doubleCurve
          />

          {/* Small Rounded Side Ears */}
          <group position={[-0.17, 0.14, -0.06]} rotation={[0, -0.3, 0.55]}>
            <mesh scale={[0.75, 1.15, 0.55]} castShadow>
              <sphereGeometry args={[0.078, 14, 12]} />
              <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
            </mesh>
            <mesh position={[0, 0, 0.026]} scale={[0.45, 0.78, 0.35]}>
              <sphereGeometry args={[0.07, 12, 10]} />
              <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
            </mesh>
          </group>
          <group position={[0.17, 0.14, -0.06]} rotation={[0, 0.3, -0.55]}>
            <mesh scale={[0.75, 1.15, 0.55]} castShadow>
              <sphereGeometry args={[0.078, 14, 12]} />
              <meshStandardMaterial color={CAMEL_SAND} {...fleeceMat} />
            </mesh>
            <mesh position={[0, 0, 0.026]} scale={[0.45, 0.78, 0.35]}>
              <sphereGeometry args={[0.07, 12, 10]} />
              <meshStandardMaterial color={CAMEL_CREAM} {...fleeceMat} />
            </mesh>
          </group>

          {/* Protective Sun-Shading Brow Ridges */}
          <mesh position={[-0.125, 0.138, 0.145]} rotation={[0.1, -0.4, 0.1]} scale={[1.2, 0.45, 0.65]}>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshStandardMaterial color={CAMEL_WARM} {...fleeceMat} />
          </mesh>
          <mesh position={[0.125, 0.138, 0.145]} rotation={[0.1, 0.4, -0.1]} scale={[1.2, 0.45, 0.65]}>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshStandardMaterial color={CAMEL_WARM} {...fleeceMat} />
          </mesh>

          {/* Expressive Eyes with Iconic Long Camel Eyelashes */}
          <CartoonEye
            position={[-0.142, 0.075, 0.142]}
            rotation={[0, -0.44, 0]}
            scale={0.96}
            irisColor="#5C3A21"
            eyelidColor={CAMEL_SAND}
            blinkOffset={1.1}
            showLashes
          />
          <CartoonEye
            position={[0.142, 0.075, 0.142]}
            rotation={[0, 0.44, 0]}
            scale={0.96}
            irisColor="#5C3A21"
            eyelidColor={CAMEL_SAND}
            blinkOffset={1.1}
            showLashes
          />
        </group>
      </group>
    </group>
  );
}
