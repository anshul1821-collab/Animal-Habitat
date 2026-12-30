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

const DOG_COAT = '#CA7E3E';
const DOG_CREAM = '#F6E7C3';
const DOG_EAR = '#7C370E';
const DOG_NOSE = '#1E293B';

let cachedDogGeos = null;
function getDogGeometries() {
  if (cachedDogGeos) return cachedDogGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.44],
      [0.2, -0.36],
      [0.26, -0.14],
      [0.25, 0.12],
      [0.28, 0.3],
      [0.21, 0.42],
      [0.0, 0.47],
    ],
    { radialSegments: 28, curveSamples: 24, scaleX: 0.94, scaleZ: 1.0 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.34],
      [0.17, -0.2],
      [0.19, 0.05],
      [0.2, 0.28],
      [0.0, 0.36],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 0.85, scaleZ: 0.56 }
  );
  belly.rotateX(Math.PI / 2);

  const leg = createTaperedLimb({
    topRadius: 0.105,
    midRadius: 0.085,
    bottomRadius: 0.075,
    length: 0.4,
  });

  const snout = createSculptedLathe(
    [
      [0.0, -0.04],
      [0.15, 0.02],
      [0.13, 0.12],
      [0.09, 0.2],
      [0.0, 0.23],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 1.08, scaleZ: 0.88 }
  );
  snout.rotateX(Math.PI / 2);

  const tail = createTaperedTube(
    [
      [0, 0, 0],
      [0, 0.08, -0.14],
      [0, 0.24, -0.2],
      [0, 0.34, -0.14],
    ],
    { startRadius: 0.05, endRadius: 0.032, tubularSegments: 18, radialSegments: 10 }
  );

  const ear = createTeardropTuft(0.105, 0.28, 0.42);
  ear.rotateZ(Math.PI);

  cachedDogGeos = { torso, belly, leg, snout, tail, ear };
  return cachedDogGeos;
}

export default function DogModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const frontLeftRef = useRef();
  const frontRightRef = useRef();
  const backLeftRef = useRef();
  const backRightRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();

  const geometries = getDogGeometries();
  const coatMat = getFurMatProps(0.8, 0.017);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : mood;

    if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 10);
      rootRef.current.position.y = Math.abs(stride) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = stride * 0.42;
        frontRightRef.current.rotation.x = -stride * 0.42;
        backLeftRef.current.rotation.x = -stride * 0.38;
        backRightRef.current.rotation.x = stride * 0.38;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 16) * 0.45;
      if (headRef.current) {
        headRef.current.rotation.y = 0;
        headRef.current.rotation.z = Math.sin(t * 5) * 0.06;
      }
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 7.2));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.24, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.8) * 0.16,
        smooth
      );
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = -hop * 0.42;
        frontRightRef.current.rotation.x = -hop * 0.34;
        backLeftRef.current.rotation.x = THREE.MathUtils.lerp(backLeftRef.current.rotation.x, 0, smooth);
        backRightRef.current.rotation.x = THREE.MathUtils.lerp(backRightRef.current.rotation.x, 0, smooth);
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 18) * 0.55;
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 5.2) * 0.12;
        headRef.current.rotation.x = -0.06;
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.z = 0.22 + hop * 0.18;
        rightEarRef.current.rotation.z = -0.22 - hop * 0.18;
      }
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.2) * 0.2, smooth);
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 4) * 0.22;
      if (frontLeftRef.current && frontRightRef.current && backLeftRef.current && backRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
        backLeftRef.current.rotation.x = THREE.MathUtils.lerp(backLeftRef.current.rotation.x, 0, smooth);
        backRightRef.current.rotation.x = THREE.MathUtils.lerp(backRightRef.current.rotation.x, 0, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2.3) * 0.018;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.7) * 0.06, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1 + breathe * 0.5, 1 + breathe, 1);
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.2) * 0.12;
        headRef.current.rotation.z = Math.sin(t * 1.1) * 0.08;
        headRef.current.rotation.x = Math.sin(t * 2.0) * 0.04;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 7.5) * 0.36;
      if (leftEarRef.current && rightEarRef.current) {
        const earWiggle = Math.max(0, Math.sin(t * 2.5)) * 0.08;
        leftEarRef.current.rotation.z = 0.18 + earWiggle;
        rightEarRef.current.rotation.z = -0.18 - earWiggle;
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
      {/* Torso + Cream Chest */}
      <group ref={bodyRef} position={[0, 0.48, -0.04]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <mesh geometry={geometries.belly} position={[0, -0.13, 0.04]} receiveShadow>
          <meshStandardMaterial color={DOG_CREAM} {...coatMat} />
        </mesh>
        {/* Warm cream chest */}
        <mesh position={[0, 0.02, 0.33]} scale={[0.92, 0.96, 0.72]} castShadow>
          <sphereGeometry args={[0.21, 18, 14]} />
          <meshStandardMaterial color={DOG_CREAM} {...coatMat} />
        </mesh>
      </group>

      {/* Four Sturdy Dog Legs with Paws flush on y=0 */}
      <group ref={frontLeftRef} position={[-0.155, 0.44, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <SculptedPaw position={[0, -0.39, 0.03]} color={DOG_CREAM} padColor={DOG_CREAM} scale={0.92} />
      </group>

      <group ref={frontRightRef} position={[0.155, 0.44, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <SculptedPaw position={[0, -0.39, 0.03]} color={DOG_CREAM} padColor={DOG_CREAM} scale={0.92} />
      </group>

      <group ref={backLeftRef} position={[-0.16, 0.44, -0.28]}>
        <mesh position={[0, -0.03, 0]} scale={[0.92, 1.05, 1.08]} castShadow>
          <sphereGeometry args={[0.125, 16, 14]} />
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <SculptedPaw position={[0, -0.39, 0.03]} color={DOG_CREAM} padColor={DOG_CREAM} scale={0.92} />
      </group>

      <group ref={backRightRef} position={[0.16, 0.44, -0.28]}>
        <mesh position={[0, -0.03, 0]} scale={[0.92, 1.05, 1.08]} castShadow>
          <sphereGeometry args={[0.125, 16, 14]} />
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
        <SculptedPaw position={[0, -0.39, 0.03]} color={DOG_CREAM} padColor={DOG_CREAM} scale={0.92} />
      </group>

      {/* Wagging Tail */}
      <group ref={tailRef} position={[0, 0.56, -0.43]}>
        <mesh geometry={geometries.tail} castShadow>
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>
      </group>

      {/* Red Dog Collar + Golden Tag */}
      <group position={[0, 0.65, 0.27]}>
        <mesh rotation={[Math.PI / 2.2, 0, 0]} castShadow>
          <torusGeometry args={[0.195, 0.032, 12, 24]} />
          <meshStandardMaterial color="#DC2626" roughness={0.45} />
        </mesh>
        <mesh position={[0, -0.05, 0.2]} castShadow>
          <sphereGeometry args={[0.042, 14, 12]} />
          <meshStandardMaterial color="#F59E0B" roughness={0.26} metalness={0.78} />
        </mesh>
      </group>

      {/* Friendly Puppy Head */}
      <group ref={headRef} position={[0, 0.82, 0.35]}>
        <mesh scale={[1.04, 0.96, 0.98]} castShadow receiveShadow>
          <sphereGeometry args={[0.26, 24, 20]} />
          <meshStandardMaterial color={DOG_COAT} {...coatMat} />
        </mesh>

        {/* Soft Floppy Dog Ears */}
        <group ref={leftEarRef} position={[-0.22, 0.08, -0.01]} rotation={[0.1, 0, 0.18]}>
          <mesh geometry={geometries.ear} castShadow>
            <meshStandardMaterial color={DOG_EAR} {...coatMat} />
          </mesh>
        </group>
        <group ref={rightEarRef} position={[0.22, 0.08, -0.01]} rotation={[0.1, 0, -0.18]}>
          <mesh geometry={geometries.ear} castShadow>
            <meshStandardMaterial color={DOG_EAR} {...coatMat} />
          </mesh>
        </group>

        {/* Cream Muzzle Snout */}
        <mesh geometry={geometries.snout} position={[0, -0.048, 0.14]} castShadow receiveShadow>
          <meshStandardMaterial color={DOG_CREAM} {...coatMat} />
        </mesh>

        {/* Shiny Dark Puppy Nose */}
        <mesh position={[0, 0.004, 0.368]} scale={[1.25, 0.9, 0.85]} castShadow>
          <sphereGeometry args={[0.05, 14, 12]} />
          <meshStandardMaterial color={DOG_NOSE} roughness={0.2} />
        </mesh>

        {/* Friendly Smile */}
        <CartoonSmile
          position={[0, -0.068, 0.364]}
          width={0.135}
          dip={0.026}
          thickness={0.009}
          color="#4A2C1D"
          doubleCurve
        />

        {/* Rosy Cheeks */}
        <mesh position={[-0.175, -0.042, 0.21]} rotation={[0, -0.45, 0]} scale={[1.1, 0.72, 0.4]}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <meshStandardMaterial color="#FB7185" roughness={0.8} />
        </mesh>
        <mesh position={[0.175, -0.042, 0.21]} rotation={[0, 0.45, 0]} scale={[1.1, 0.72, 0.4]}>
          <sphereGeometry args={[0.042, 10, 8]} />
          <meshStandardMaterial color="#FB7185" roughness={0.8} />
        </mesh>

        {/* Expressive Puppy Eyes */}
        <CartoonEye
          position={[-0.105, 0.068, 0.238]}
          rotation={[0, -0.18, 0]}
          scale={0.96}
          irisColor="#4A2C16"
          eyelidColor={DOG_COAT}
          blinkOffset={1.6}
        />
        <CartoonEye
          position={[0.105, 0.068, 0.238]}
          rotation={[0, 0.18, 0]}
          scale={0.96}
          irisColor="#4A2C16"
          eyelidColor={DOG_COAT}
          blinkOffset={1.6}
        />
      </group>
    </group>
  );
}
