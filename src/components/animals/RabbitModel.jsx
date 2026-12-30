import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedLimb, createTeardropTuft } from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, getFurMatProps } from './AnimalParts';

const RABBIT_FUR = '#F5ECE2';
const RABBIT_BELLY = '#FAF7F2';
const RABBIT_PINK = '#EBA0BB';
const RABBIT_NOSE = '#E86E9F';

let cachedRabbitGeos = null;
function getRabbitGeometries() {
  if (cachedRabbitGeos) return cachedRabbitGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.3],
      [0.24, -0.22],
      [0.27, -0.04],
      [0.22, 0.16],
      [0.15, 0.3],
      [0.0, 0.35],
    ],
    { radialSegments: 26, curveSamples: 22, scaleX: 0.96, scaleZ: 1.04 }
  );

  const belly = createSculptedLathe(
    [
      [0.0, -0.2],
      [0.19, -0.06],
      [0.17, 0.14],
      [0.0, 0.24],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 0.88, scaleZ: 0.56 }
  );

  const frontLeg = createTaperedLimb({
    topRadius: 0.072,
    midRadius: 0.06,
    bottomRadius: 0.052,
    length: 0.32,
  });

  const earOuter = createTeardropTuft(0.088, 0.38, 0.42);
  const earInner = createTeardropTuft(0.054, 0.28, 0.28);

  cachedRabbitGeos = { torso, belly, frontLeg, earOuter, earInner };
  return cachedRabbitGeos;
}

export default function RabbitModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();
  const tailRef = useRef();
  const noseRef = useRef();

  const geometries = getRabbitGeometries();
  const furMat = getFurMatProps(0.86, 0.018);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : mood;

    if (effectiveMood === 'walk') {
      const hop = Math.abs(Math.sin(t * 9.2));
      rootRef.current.position.y = hop * 0.24;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = 0.16 - hop * 0.24;
      if (headRef.current) {
        headRef.current.rotation.x = -0.05;
        headRef.current.rotation.z = Math.sin(t * 4.6) * 0.06;
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.x = -0.18 - hop * 0.25;
        rightEarRef.current.rotation.x = -0.18 - hop * 0.25;
      }
      if (tailRef.current) tailRef.current.rotation.x = Math.sin(t * 14) * 0.2;
    } else if (effectiveMood === 'happy') {
      const bounce = Math.abs(Math.sin(t * 7.2));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, bounce * 0.22, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.5) * 0.16,
        smooth
      );
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 7.2) * 0.1;
        headRef.current.rotation.z = Math.sin(t * 5) * 0.1;
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.x = -0.08 + Math.sin(t * 10) * 0.14;
        rightEarRef.current.rotation.x = -0.08 + Math.cos(t * 10) * 0.14;
      }
      if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 14) * 0.35;
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.2) * 0.16, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.x = THREE.MathUtils.lerp(leftEarRef.current.rotation.x, 0.08, smooth);
        rightEarRef.current.rotation.x = THREE.MathUtils.lerp(rightEarRef.current.rotation.x, -0.08, smooth);
      }
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.7) * 0.06, smooth);
      if (bodyRef.current) {
        const breathe = Math.sin(t * 2.4) * 0.02;
        bodyRef.current.scale.set(1 + breathe * 0.5, 1 + breathe, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.2) * 0.12;
        headRef.current.rotation.z = Math.sin(t * 0.9) * 0.05;
        headRef.current.rotation.x = Math.sin(t * 2.1) * 0.04;
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.x = -0.1 + Math.max(0, Math.sin(t * 2.6)) * 0.12;
        rightEarRef.current.rotation.x = -0.1 + Math.max(0, Math.cos(t * 2.3)) * 0.1;
      }
      if (noseRef.current) {
        noseRef.current.position.y = -0.015 + Math.sin(t * 7.5) * 0.004;
      }
      if (tailRef.current) tailRef.current.rotation.y = Math.sin(t * 2.8) * 0.14;
    }
  });

  return (
    <group ref={rootRef}>
      <group ref={bodyRef}>
        {/* Sitting Plump Torso */}
        <group position={[0, 0.34, -0.02]}>
          <mesh geometry={geometries.torso} castShadow receiveShadow>
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>
          <mesh geometry={geometries.belly} position={[0, -0.02, 0.13]} receiveShadow>
            <meshStandardMaterial color={RABBIT_BELLY} {...furMat} />
          </mesh>
        </group>

        {/* Rounded Haunches & Big Padded Hind Feet resting on y=0 */}
        <group position={[-0.17, 0.21, -0.06]}>
          <mesh scale={[0.92, 1.05, 1.15]} castShadow receiveShadow>
            <sphereGeometry args={[0.145, 16, 14]} />
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[0.01, -0.16, 0.14]}
            color={RABBIT_FUR}
            padColor={RABBIT_BELLY}
            scale={[0.88, 0.85, 1.35]}
          />
        </group>

        <group position={[0.17, 0.21, -0.06]}>
          <mesh scale={[0.92, 1.05, 1.15]} castShadow receiveShadow>
            <sphereGeometry args={[0.145, 16, 14]} />
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[-0.01, -0.16, 0.14]}
            color={RABBIT_FUR}
            padColor={RABBIT_BELLY}
            scale={[0.88, 0.85, 1.35]}
          />
        </group>

        {/* Tucked Front Paws */}
        <group position={[-0.1, 0.36, 0.15]} rotation={[0.15, 0, 0.12]}>
          <mesh geometry={geometries.frontLeg} castShadow receiveShadow>
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.31, 0.03]}
            color={RABBIT_FUR}
            padColor={RABBIT_BELLY}
            scale={0.72}
          />
        </group>

        <group position={[0.1, 0.36, 0.15]} rotation={[0.15, 0, -0.12]}>
          <mesh geometry={geometries.frontLeg} castShadow receiveShadow>
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.31, 0.03]}
            color={RABBIT_FUR}
            padColor={RABBIT_BELLY}
            scale={0.72}
          />
        </group>

        {/* Fluffy Cotton Pom-Pom Tail */}
        <group ref={tailRef} position={[0, 0.19, -0.31]}>
          <mesh castShadow>
            <sphereGeometry args={[0.105, 16, 14]} />
            <meshStandardMaterial color={RABBIT_BELLY} {...furMat} />
          </mesh>
        </group>

        {/* Cute Bunny Head */}
        <group ref={headRef} position={[0, 0.7, 0.09]}>
          <mesh scale={[1.04, 0.94, 0.98]} castShadow receiveShadow>
            <sphereGeometry args={[0.24, 24, 20]} />
            <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
          </mesh>

          {/* Tall Expressive Bunny Ears */}
          <group ref={leftEarRef} position={[-0.11, 0.18, -0.02]} rotation={[-0.1, 0, 0.18]}>
            <mesh geometry={geometries.earOuter} castShadow>
              <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
            </mesh>
            <mesh geometry={geometries.earInner} position={[0, 0.03, 0.025]}>
              <meshStandardMaterial color={RABBIT_PINK} roughness={0.86} />
            </mesh>
          </group>

          <group ref={rightEarRef} position={[0.11, 0.18, -0.02]} rotation={[-0.1, 0, -0.18]}>
            <mesh geometry={geometries.earOuter} castShadow>
              <meshStandardMaterial color={RABBIT_FUR} {...furMat} />
            </mesh>
            <mesh geometry={geometries.earInner} position={[0, 0.03, 0.025]}>
              <meshStandardMaterial color={RABBIT_PINK} roughness={0.86} />
            </mesh>
          </group>

          {/* Plump Bunny Cheeks */}
          <mesh position={[-0.065, -0.052, 0.195]} scale={[1.1, 0.88, 0.9]}>
            <sphereGeometry args={[0.075, 14, 12]} />
            <meshStandardMaterial color={RABBIT_BELLY} roughness={0.84} />
          </mesh>
          <mesh position={[0.065, -0.052, 0.195]} scale={[1.1, 0.88, 0.9]}>
            <sphereGeometry args={[0.075, 14, 12]} />
            <meshStandardMaterial color={RABBIT_BELLY} roughness={0.84} />
          </mesh>

          {/* Rosy Cheek Blush */}
          <mesh position={[-0.155, -0.038, 0.185]} rotation={[0, -0.45, 0]} scale={[1.05, 0.72, 0.4]}>
            <sphereGeometry args={[0.038, 10, 8]} />
            <meshStandardMaterial color={RABBIT_PINK} roughness={0.82} />
          </mesh>
          <mesh position={[0.155, -0.038, 0.185]} rotation={[0, 0.45, 0]} scale={[1.05, 0.72, 0.4]}>
            <sphereGeometry args={[0.038, 10, 8]} />
            <meshStandardMaterial color={RABBIT_PINK} roughness={0.82} />
          </mesh>

          {/* Cute Pink Twitching Nose */}
          <mesh ref={noseRef} position={[0, -0.015, 0.258]} scale={[1.15, 0.85, 0.8]}>
            <sphereGeometry args={[0.032, 12, 10]} />
            <meshStandardMaterial color={RABBIT_NOSE} roughness={0.35} />
          </mesh>

          {/* Double-Curved Bunny Smile */}
          <CartoonSmile
            position={[0, -0.062, 0.255]}
            width={0.11}
            dip={0.02}
            thickness={0.008}
            color="#6B3D4B"
            doubleCurve
          />

          {/* Expressive Bunny Eyes */}
          <CartoonEye
            position={[-0.095, 0.052, 0.205]}
            rotation={[0, -0.18, 0]}
            scale={0.88}
            irisColor="#4A2E35"
            eyelidColor={RABBIT_FUR}
            blinkOffset={0.5}
          />
          <CartoonEye
            position={[0.095, 0.052, 0.205]}
            rotation={[0, 0.18, 0]}
            scale={0.88}
            irisColor="#4A2E35"
            eyelidColor={RABBIT_FUR}
            blinkOffset={0.5}
          />
        </group>
      </group>
    </group>
  );
}
