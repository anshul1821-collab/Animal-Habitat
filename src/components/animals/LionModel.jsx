import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createBeveledShapeGeometry,
  createSculptedLathe,
  createTaperedLimb,
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, WhiskerSet, getFurMatProps } from './AnimalParts';

const FUR_GOLD = '#F5A623';
const FUR_CREAM = '#FFF0C9';
const MANE_DARK = '#B85014';
const MANE_WARM = '#D96B1B';
const NOSE_COLOR = '#6E2E1E';

let cachedLionGeos = null;
function getLionGeometries() {
  if (cachedLionGeos) return cachedLionGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.54],
      [0.24, -0.46],
      [0.32, -0.22],
      [0.29, 0.05],
      [0.35, 0.34],
      [0.28, 0.52],
      [0.0, 0.58],
    ],
    { radialSegments: 28, curveSamples: 26, scaleX: 0.96, scaleZ: 1.02 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.42],
      [0.2, -0.3],
      [0.23, 0.0],
      [0.25, 0.32],
      [0.0, 0.44],
    ],
    { radialSegments: 20, curveSamples: 18, scaleX: 0.9, scaleZ: 0.55 }
  );
  belly.rotateX(Math.PI / 2);

  const legFront = createTaperedLimb({
    topRadius: 0.135,
    midRadius: 0.105,
    bottomRadius: 0.088,
    length: 0.52,
  });
  const legBack = createTaperedLimb({
    topRadius: 0.155,
    midRadius: 0.11,
    bottomRadius: 0.086,
    length: 0.52,
  });

  const tailCurve = createTaperedTube(
    [
      [0, 0, 0],
      [0.04, -0.02, -0.18],
      [0.12, 0.14, -0.36],
      [0.16, 0.38, -0.42],
    ],
    { startRadius: 0.05, endRadius: 0.032, tubularSegments: 24 }
  );

  const tailTuft = createTeardropTuft(0.11, 0.24, 0.95);
  const manePetalOuter = createTeardropTuft(0.155, 0.36, 0.58);
  const manePetalInner = createTeardropTuft(0.13, 0.28, 0.62);

  const nose = createBeveledShapeGeometry(
    [
      [-0.075, 0.04],
      [0, 0.06],
      [0.075, 0.04],
      [0.025, -0.045],
      [0, -0.06],
      [-0.025, -0.045],
    ],
    { depth: 0.04, bevelThickness: 0.022, bevelSize: 0.018 }
  );

  cachedLionGeos = {
    torso,
    belly,
    legFront,
    legBack,
    tailCurve,
    tailTuft,
    manePetalOuter,
    manePetalInner,
    nose,
  };
  return cachedLionGeos;
}

const MANE_OUTER_PETALS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  return {
    angle,
    x: Math.cos(angle) * 0.35,
    y: Math.sin(angle) * 0.35,
    color: i % 2 === 0 ? MANE_DARK : MANE_WARM,
  };
});

const MANE_INNER_PETALS = Array.from({ length: 12 }, (_, i) => {
  const angle = ((i + 0.5) / 12) * Math.PI * 2;
  return {
    angle,
    x: Math.cos(angle) * 0.29,
    y: Math.sin(angle) * 0.29,
    color: i % 2 === 0 ? MANE_WARM : MANE_DARK,
  };
});

export default function LionModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const frontLeftLegRef = useRef();
  const frontRightLegRef = useRef();
  const backLeftLegRef = useRef();
  const backRightLegRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();

  const geometries = getLionGeometries();
  const furMat = getFurMatProps(0.8, 0.018);
  const maneMat = getFurMatProps(0.86, 0.024);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;

    if (effectiveMood === 'eat') {
      const chew = Math.sin(t * 7.5);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) {
        bodyRef.current.scale.set(1, 1 + Math.sin(t * 3.0) * 0.015, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0.05, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.14 + chew * 0.06, smooth);
        headRef.current.rotation.y = Math.sin(t * 2.5) * 0.06;
        headRef.current.rotation.z = Math.sin(t * 3.5) * 0.04;
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 6.5) * 0.35;
      }
      if (frontLeftLegRef.current && frontRightLegRef.current && backLeftLegRef.current && backRightLegRef.current) {
        frontLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftLegRef.current.rotation.x, 0, smooth);
        frontRightLegRef.current.rotation.x = THREE.MathUtils.lerp(frontRightLegRef.current.rotation.x, 0, smooth);
        backLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(backLeftLegRef.current.rotation.x, 0, smooth);
        backRightLegRef.current.rotation.x = THREE.MathUtils.lerp(backRightLegRef.current.rotation.x, 0, smooth);
      }
    } else if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 9.5);
      rootRef.current.position.y = Math.abs(stride) * 0.04;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) {
        bodyRef.current.scale.set(1, 1, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0.04, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.02, smooth);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = Math.sin(t * 4.8) * 0.05;
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 9) * 0.35;
      }
      if (
        frontLeftLegRef.current &&
        frontRightLegRef.current &&
        backLeftLegRef.current &&
        backRightLegRef.current
      ) {
        frontLeftLegRef.current.rotation.x = stride * 0.38;
        frontRightLegRef.current.rotation.x = -stride * 0.38;
        backLeftLegRef.current.rotation.x = -stride * 0.34;
        backRightLegRef.current.rotation.x = stride * 0.34;
      }
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 7.2));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.34, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.6) * 0.16,
        smooth
      );
      if (bodyRef.current) {
        bodyRef.current.scale.set(1, 1, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, -hop * 0.14, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          -0.1 + Math.sin(t * 7.2) * 0.12,
          smooth
        );
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5) * 0.1,
          smooth
        );
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 14) * 0.55;
        tailRef.current.rotation.z = Math.cos(t * 14) * 0.25;
      }
      if (
        frontLeftLegRef.current &&
        frontRightLegRef.current &&
        backLeftLegRef.current &&
        backRightLegRef.current
      ) {
        frontLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(
          frontLeftLegRef.current.rotation.x,
          -hop * 0.55,
          smooth
        );
        frontRightLegRef.current.rotation.x = THREE.MathUtils.lerp(
          frontRightLegRef.current.rotation.x,
          -hop * 0.45,
          smooth
        );
        backLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(backLeftLegRef.current.rotation.x, 0, smooth);
        backRightLegRef.current.rotation.x = THREE.MathUtils.lerp(backRightLegRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earPerk = Math.abs(Math.sin(t * 7.2)) * 0.14;
        leftEarRef.current.rotation.z = 0.35 + earPerk;
        rightEarRef.current.rotation.z = -0.35 - earPerk;
      }
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) {
        bodyRef.current.scale.set(1, 1, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 6.5) * 0.18,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.08, smooth);
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 2.2) * 0.14;
        tailRef.current.rotation.z = THREE.MathUtils.lerp(tailRef.current.rotation.z, 0, smooth);
      }
      if (
        frontLeftLegRef.current &&
        frontRightLegRef.current &&
        backLeftLegRef.current &&
        backRightLegRef.current
      ) {
        frontLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftLegRef.current.rotation.x, 0, smooth);
        frontRightLegRef.current.rotation.x = THREE.MathUtils.lerp(frontRightLegRef.current.rotation.x, 0, smooth);
        backLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(backLeftLegRef.current.rotation.x, 0, smooth);
        backRightLegRef.current.rotation.x = THREE.MathUtils.lerp(backRightLegRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.z = THREE.MathUtils.lerp(leftEarRef.current.rotation.z, 0.35, smooth);
        rightEarRef.current.rotation.z = THREE.MathUtils.lerp(rightEarRef.current.rotation.z, -0.35, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2.2) * 0.018;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 0.7) * 0.06,
        smooth
      );
      if (bodyRef.current) {
        bodyRef.current.scale.set(1 + breathe * 0.6, 1 + breathe, 1);
        bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          Math.sin(t * 1.1) * 0.12,
          smooth
        );
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 0.9) * 0.05,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          Math.sin(t * 1.8) * 0.035,
          smooth
        );
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 3.1) * 0.28;
        tailRef.current.rotation.z = Math.cos(t * 2.2) * 0.08;
      }
      if (
        frontLeftLegRef.current &&
        frontRightLegRef.current &&
        backLeftLegRef.current &&
        backRightLegRef.current
      ) {
        frontLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftLegRef.current.rotation.x, 0, smooth);
        frontRightLegRef.current.rotation.x = THREE.MathUtils.lerp(frontRightLegRef.current.rotation.x, 0, smooth);
        backLeftLegRef.current.rotation.x = THREE.MathUtils.lerp(backLeftLegRef.current.rotation.x, 0, smooth);
        backRightLegRef.current.rotation.x = THREE.MathUtils.lerp(backRightLegRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earWiggle = Math.max(0, Math.sin(t * 2.7)) * 0.12;
        leftEarRef.current.rotation.z = 0.35 + earWiggle;
        rightEarRef.current.rotation.z = -0.35 - earWiggle;
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Torso + Chest Bib */}
      <group ref={bodyRef} position={[0, 0.64, -0.04]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <mesh geometry={geometries.belly} position={[0, -0.17, 0.03]} receiveShadow>
          <meshStandardMaterial color={FUR_CREAM} {...furMat} />
        </mesh>
        {/* Fluffy muscular shoulder ridge */}
        <mesh position={[0, 0.19, 0.24]} scale={[1.05, 0.72, 0.9]} castShadow>
          <sphereGeometry args={[0.25, 20, 16]} />
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        {/* Fluffy chest mane bib */}
        <mesh position={[0, 0.04, 0.44]} scale={[0.92, 0.98, 0.72]} castShadow>
          <sphereGeometry args={[0.29, 22, 18]} />
          <meshStandardMaterial color={MANE_DARK} {...maneMat} />
        </mesh>
        <mesh position={[0, -0.11, 0.47]} scale={[0.68, 0.62, 0.56]} castShadow>
          <sphereGeometry args={[0.21, 16, 12]} />
          <meshStandardMaterial color={MANE_WARM} {...maneMat} />
        </mesh>
      </group>

      {/* Four sculpted legs + paws with subtle lion claws */}
      <group ref={frontLeftLegRef} position={[-0.2, 0.56, 0.28]}>
        <mesh geometry={geometries.legFront} castShadow receiveShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.5, 0.03]} color={FUR_GOLD} padColor={FUR_CREAM} showClaws clawColor="#451A03" />
      </group>

      <group ref={frontRightLegRef} position={[0.2, 0.56, 0.28]}>
        <mesh geometry={geometries.legFront} castShadow receiveShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.5, 0.03]} color={FUR_GOLD} padColor={FUR_CREAM} showClaws clawColor="#451A03" />
      </group>

      <group ref={backLeftLegRef} position={[-0.21, 0.57, -0.34]}>
        <mesh position={[0, -0.04, 0]} scale={[0.9, 1.05, 1.05]} castShadow>
          <sphereGeometry args={[0.16, 16, 14]} />
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <mesh geometry={geometries.legBack} castShadow receiveShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.51, 0.03]} color={FUR_GOLD} padColor={FUR_CREAM} showClaws clawColor="#451A03" />
      </group>

      <group ref={backRightLegRef} position={[0.21, 0.57, -0.34]}>
        <mesh position={[0, -0.04, 0]} scale={[0.9, 1.05, 1.05]} castShadow>
          <sphereGeometry args={[0.16, 16, 14]} />
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <mesh geometry={geometries.legBack} castShadow receiveShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <SculptedPaw position={[0, -0.51, 0.03]} color={FUR_GOLD} padColor={FUR_CREAM} showClaws clawColor="#451A03" />
      </group>

      {/* Curved Tail + Layered Chestnut Tuft aligned cleanly to tip */}
      <group ref={tailRef} position={[0, 0.68, -0.51]}>
        <mesh geometry={geometries.tailCurve} castShadow>
          <meshStandardMaterial color={FUR_GOLD} {...furMat} />
        </mesh>
        <mesh
          geometry={geometries.tailTuft}
          position={[0.16, 0.36, -0.42]}
          rotation={[-0.18, 0, -0.15]}
          castShadow
        >
          <meshStandardMaterial color={MANE_DARK} {...maneMat} />
        </mesh>
        <mesh
          geometry={geometries.tailTuft}
          position={[0.165, 0.42, -0.435]}
          rotation={[-0.22, 0.4, -0.12]}
          scale={0.76}
          castShadow
        >
          <meshStandardMaterial color="#7C2D12" {...maneMat} />
        </mesh>
      </group>

      {/* Head & Layered Sunflower Mane */}
      <group ref={headRef} position={[0, 1.02, 0.44]}>
        {/* Outer Mane Collar */}
        <group position={[0, 0, -0.04]}>
          <mesh scale={[1.02, 1.02, 0.72]} castShadow>
            <sphereGeometry args={[0.42, 24, 20]} />
            <meshStandardMaterial color={MANE_DARK} roughness={0.84} />
          </mesh>
          {MANE_OUTER_PETALS.map((petal, idx) => (
            <mesh
              key={`outer-${idx}`}
              geometry={geometries.manePetalOuter}
              position={[petal.x, petal.y, -0.03]}
              rotation={[0, 0, petal.angle - Math.PI / 2]}
              castShadow
            >
              <meshStandardMaterial color={petal.color} roughness={0.84} />
            </mesh>
          ))}
          {MANE_INNER_PETALS.map((petal, idx) => (
            <mesh
              key={`inner-${idx}`}
              geometry={geometries.manePetalInner}
              position={[petal.x, petal.y, 0.06]}
              rotation={[0.12, 0, petal.angle - Math.PI / 2]}
              castShadow
            >
              <meshStandardMaterial color={petal.color} roughness={0.82} />
            </mesh>
          ))}
        </group>

        {/* Rounded Ears poking out of mane */}
        <group ref={leftEarRef} position={[-0.27, 0.32, 0.06]} rotation={[0, 0, 0.35]}>
          <mesh scale={[1, 1, 0.6]} castShadow>
            <sphereGeometry args={[0.11, 16, 14]} />
            <meshStandardMaterial color={FUR_GOLD} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.038]} scale={[0.64, 0.64, 0.4]}>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color={FUR_CREAM} roughness={0.82} />
          </mesh>
        </group>
        <group ref={rightEarRef} position={[0.27, 0.32, 0.06]} rotation={[0, 0, -0.35]}>
          <mesh scale={[1, 1, 0.6]} castShadow>
            <sphereGeometry args={[0.11, 16, 14]} />
            <meshStandardMaterial color={FUR_GOLD} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.038]} scale={[0.64, 0.64, 0.4]}>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color={FUR_CREAM} roughness={0.82} />
          </mesh>
        </group>

        {/* Head Sphere */}
        <mesh position={[0, 0, 0.14]} scale={[1.05, 0.96, 0.96]} castShadow receiveShadow>
          <sphereGeometry args={[0.32, 26, 22]} />
          <meshStandardMaterial color={FUR_GOLD} roughness={0.76} />
        </mesh>

        {/* Forehead Mane Hair Tuft */}
        <mesh
          geometry={geometries.manePetalInner}
          position={[0, 0.25, 0.22]}
          rotation={[0.45, 0, 0]}
          scale={[0.75, 0.72, 0.75]}
          castShadow
        >
          <meshStandardMaterial color={MANE_WARM} roughness={0.82} />
        </mesh>

        {/* Plump Cream Muzzle Cheeks + Chin */}
        <mesh position={[-0.085, -0.075, 0.39]} scale={[1.08, 0.88, 0.92]} castShadow>
          <sphereGeometry args={[0.115, 18, 14]} />
          <meshStandardMaterial color={FUR_CREAM} roughness={0.8} />
        </mesh>
        <mesh position={[0.085, -0.075, 0.39]} scale={[1.08, 0.88, 0.92]} castShadow>
          <sphereGeometry args={[0.115, 18, 14]} />
          <meshStandardMaterial color={FUR_CREAM} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.145, 0.35]} scale={[1.0, 0.75, 0.85]}>
          <sphereGeometry args={[0.09, 16, 12]} />
          <meshStandardMaterial color={FUR_CREAM} roughness={0.8} />
        </mesh>

        {/* Rosy Cheek Blush positioned on skull surface (z_surf ~ 0.387) */}
        <mesh position={[-0.19, -0.05, 0.385]} rotation={[0, -0.45, 0]} scale={[1.1, 0.72, 0.38]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          <meshStandardMaterial color="#FB923C" roughness={0.85} />
        </mesh>
        <mesh position={[0.19, -0.05, 0.385]} rotation={[0, 0.45, 0]} scale={[1.1, 0.72, 0.38]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          <meshStandardMaterial color="#FB923C" roughness={0.85} />
        </mesh>

        {/* Glossy Lion Nose + Whiskers with Muzzle Follicle Dots */}
        <mesh geometry={geometries.nose} position={[0, -0.012, 0.478]} castShadow>
          <meshStandardMaterial color={NOSE_COLOR} roughness={0.22} metalness={0.05} />
        </mesh>
        <WhiskerSet
          position={[0, -0.068, 0.455]}
          spread={0.115}
          length={0.17}
          thickness={0.005}
          color="#451A03"
          showDots
        />

        {/* Double-curved Friendly Lion Smile flush outside muzzle cheeks */}
        <CartoonSmile
          position={[0, -0.084, 0.488]}
          width={0.17}
          dip={0.032}
          thickness={0.011}
          doubleCurve
        />

        {/* Expressive Cartoon Eyes aligned cleanly on skull surface */}
        <CartoonEye
          position={[-0.12, 0.085, 0.4]}
          rotation={[0, -0.16, 0]}
          scale={1.06}
          irisColor="#6B3E1E"
          eyelidColor={FUR_GOLD}
          blinkOffset={0.3}
        />
        <CartoonEye
          position={[0.12, 0.085, 0.4]}
          rotation={[0, 0.16, 0]}
          scale={1.06}
          irisColor="#6B3E1E"
          eyelidColor={FUR_GOLD}
          blinkOffset={0.3}
        />

        {/* Friendly Eyebrow Arches */}
        <mesh position={[-0.125, 0.19, 0.38]} rotation={[0, -0.15, 0.15]} scale={[1.4, 0.55, 0.7]}>
          <sphereGeometry args={[0.042, 12, 10]} />
          <meshStandardMaterial color={MANE_DARK} roughness={0.8} />
        </mesh>
        <mesh position={[0.125, 0.19, 0.38]} rotation={[0, 0.15, -0.15]} scale={[1.4, 0.55, 0.7]}>
          <sphereGeometry args={[0.042, 12, 10]} />
          <meshStandardMaterial color={MANE_DARK} roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
