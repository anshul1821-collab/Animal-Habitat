import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedLimb } from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, getFurMatProps } from './AnimalParts';

const BEAR_SNOW = '#EEF3F8';
const BEAR_ICE = '#D5E4F4';
const BEAR_MUZZLE = '#E5EDF5';
const BEAR_PINK = '#FDA4AF';
const BEAR_NOSE = '#1E293B';

let cachedBearGeos = null;
function getBearGeometries() {
  if (cachedBearGeos) return cachedBearGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.56],
      [0.31, -0.46],
      [0.42, -0.18],
      [0.41, 0.14],
      [0.36, 0.42],
      [0.24, 0.56],
      [0.0, 0.62],
    ],
    { radialSegments: 30, curveSamples: 26, scaleX: 1.02, scaleZ: 1.04 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.44],
      [0.26, -0.28],
      [0.31, 0.02],
      [0.28, 0.34],
      [0.0, 0.46],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 0.92, scaleZ: 0.58 }
  );
  belly.rotateX(Math.PI / 2);

  const legFront = createTaperedLimb({
    topRadius: 0.165,
    midRadius: 0.145,
    bottomRadius: 0.125,
    length: 0.5,
  });
  const legBack = createTaperedLimb({
    topRadius: 0.185,
    midRadius: 0.15,
    bottomRadius: 0.125,
    length: 0.5,
  });

  const snout = createSculptedLathe(
    [
      [0.0, -0.04],
      [0.185, 0.02],
      [0.165, 0.14],
      [0.11, 0.24],
      [0.0, 0.28],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 1.08, scaleZ: 0.88 }
  );
  snout.rotateX(Math.PI / 2);

  cachedBearGeos = { torso, belly, legFront, legBack, snout };
  return cachedBearGeos;
}

export default function PolarBearModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyGroupRef = useRef();
  const headRef = useRef();
  const frontLeftRef = useRef();
  const frontRightRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();

  const geometries = getBearGeometries();
  const plushMat = getFurMatProps(0.88, 0.025);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    if (action === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyGroupRef.current) {
        bodyGroupRef.current.scale.set(1, 1 + Math.sin(t * 2.8) * 0.014, 1);
        bodyGroupRef.current.rotation.x = THREE.MathUtils.lerp(bodyGroupRef.current.rotation.x, 0.08, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          0.18 + Math.sin(t * 7.8) * 0.06,
          smooth
        );
        headRef.current.rotation.y = Math.sin(t * 2.4) * 0.06;
        headRef.current.rotation.z = Math.sin(t * 3.2) * 0.035;
      }
      if (frontLeftRef.current && frontRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earBob = Math.max(0, Math.sin(t * 4.5)) * 0.08;
        leftEarRef.current.rotation.z = 0.2 + earBob;
        rightEarRef.current.rotation.z = -0.2 - earBob;
      }
    } else if (mood === 'happy') {
      const bounce = Math.abs(Math.sin(t * 6.5));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, bounce * 0.26, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3.2) * 0.14,
        smooth
      );
      if (bodyGroupRef.current) {
        bodyGroupRef.current.scale.set(1, 1, 1);
        bodyGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          bodyGroupRef.current.rotation.x,
          -0.12 - bounce * 0.08,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          0.06 + Math.sin(t * 6.5) * 0.08,
          smooth
        );
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5) * 0.1,
          smooth
        );
      }
      if (frontLeftRef.current && frontRightRef.current) {
        frontLeftRef.current.rotation.x = -0.82 - Math.sin(t * 9) * 0.32;
        frontRightRef.current.rotation.x = -0.82 + Math.sin(t * 9) * 0.32;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earBob = bounce * 0.12;
        leftEarRef.current.rotation.z = 0.2 + earBob;
        rightEarRef.current.rotation.z = -0.2 - earBob;
      }
    } else if (mood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyGroupRef.current) {
        bodyGroupRef.current.scale.set(1, 1, 1);
        bodyGroupRef.current.rotation.x = THREE.MathUtils.lerp(bodyGroupRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.05, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5.2) * 0.16,
          smooth
        );
      }
      if (frontLeftRef.current && frontRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        leftEarRef.current.rotation.z = THREE.MathUtils.lerp(leftEarRef.current.rotation.z, 0.2, smooth);
        rightEarRef.current.rotation.z = THREE.MathUtils.lerp(rightEarRef.current.rotation.z, -0.2, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2.0) * 0.02;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 0.55) * 0.07,
        smooth
      );
      if (bodyGroupRef.current) {
        bodyGroupRef.current.scale.set(1 + breathe * 0.6, 1 + breathe, 1);
        bodyGroupRef.current.rotation.x = THREE.MathUtils.lerp(bodyGroupRef.current.rotation.x, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          Math.sin(t * 1.1) * 0.12,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          Math.sin(t * 2.3) * 0.04,
          smooth
        );
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 0.85) * 0.05,
          smooth
        );
      }
      if (frontLeftRef.current && frontRightRef.current) {
        frontLeftRef.current.rotation.x = THREE.MathUtils.lerp(frontLeftRef.current.rotation.x, 0, smooth);
        frontRightRef.current.rotation.x = THREE.MathUtils.lerp(frontRightRef.current.rotation.x, 0, smooth);
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earBob = Math.max(0, Math.sin(t * 2.4)) * 0.1;
        leftEarRef.current.rotation.z = 0.2 + earBob;
        rightEarRef.current.rotation.z = -0.2 - earBob;
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Raised +0.022 so padded paws rest cleanly on y=0 instead of sinking */}
      <group ref={bodyGroupRef} position={[0, 0.662, -0.05]}>
        {/* Chunky Huggable Torso with Thick Plush Arctic Coat */}
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        {/* Cool Glacier-Shaded Belly */}
        <mesh geometry={geometries.belly} position={[0, -0.19, 0.04]} receiveShadow>
          <meshStandardMaterial color={BEAR_ICE} {...plushMat} />
        </mesh>
        {/* Heavy Polar Bear Shoulder Hump */}
        <mesh position={[0, 0.24, 0.22]} scale={[1.15, 0.72, 0.95]} castShadow>
          <sphereGeometry args={[0.26, 20, 16]} />
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        {/* Soft Shoulder Neck Collar */}
        <mesh position={[0, 0.14, 0.36]} scale={[1.08, 0.92, 0.85]} castShadow>
          <sphereGeometry args={[0.29, 20, 16]} />
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        {/* Tiny Cute Pom-Pom Tail */}
        <mesh position={[0, 0.08, -0.58]} scale={[1.0, 0.95, 1.0]} castShadow>
          <sphereGeometry args={[0.115, 16, 14]} />
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>

        {/* Front Paws attached to bodyGroup so bear can wave them when happy */}
        <group ref={frontLeftRef} position={[-0.24, -0.1, 0.34]}>
          <mesh geometry={geometries.legFront} castShadow receiveShadow>
            <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.49, 0.04]}
            color={BEAR_SNOW}
            padColor={BEAR_ICE}
            showClaws
            clawColor="#334155"
            scale={1.16}
          />
        </group>

        <group ref={frontRightRef} position={[0.24, -0.1, 0.34]}>
          <mesh geometry={geometries.legFront} castShadow receiveShadow>
            <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.49, 0.04]}
            color={BEAR_SNOW}
            padColor={BEAR_ICE}
            showClaws
            clawColor="#334155"
            scale={1.16}
          />
        </group>

        {/* Bear Head */}
        <group ref={headRef} position={[0, 0.3, 0.48]}>
          {/* Rounded Skull */}
          <mesh scale={[1.08, 0.96, 1.0]} castShadow receiveShadow>
            <sphereGeometry args={[0.31, 26, 22]} />
            <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
          </mesh>

          {/* Round Cupped Bear Ears */}
          <group ref={leftEarRef} position={[-0.24, 0.25, -0.02]} rotation={[0, 0, 0.2]}>
            <mesh scale={[1.0, 1.0, 0.62]} castShadow>
              <sphereGeometry args={[0.105, 16, 14]} />
              <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
            </mesh>
            <mesh position={[0, -0.01, 0.036]} scale={[0.62, 0.62, 0.36]}>
              <sphereGeometry args={[0.095, 14, 12]} />
              <meshStandardMaterial color={BEAR_ICE} {...plushMat} />
            </mesh>
          </group>
          <group ref={rightEarRef} position={[0.24, 0.25, -0.02]} rotation={[0, 0, -0.2]}>
            <mesh scale={[1.0, 1.0, 0.62]} castShadow>
              <sphereGeometry args={[0.105, 16, 14]} />
              <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
            </mesh>
            <mesh position={[0, -0.01, 0.036]} scale={[0.62, 0.62, 0.36]}>
              <sphereGeometry args={[0.095, 14, 12]} />
              <meshStandardMaterial color={BEAR_ICE} {...plushMat} />
            </mesh>
          </group>

          {/* Protruding Bear Muzzle */}
          <mesh geometry={geometries.snout} position={[0, -0.06, 0.16]} castShadow receiveShadow>
            <meshStandardMaterial color={BEAR_MUZZLE} {...plushMat} />
          </mesh>

          {/* Fluffy Cheek Fur Ruffs */}
          <mesh position={[-0.22, -0.06, 0.14]} scale={[0.92, 0.72, 0.78]} castShadow>
            <sphereGeometry args={[0.125, 14, 10]} />
            <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
          </mesh>
          <mesh position={[0.22, -0.06, 0.14]} scale={[0.92, 0.72, 0.78]} castShadow>
            <sphereGeometry args={[0.125, 14, 10]} />
            <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
          </mesh>

          {/* Shiny Dark Button Nose proud of muzzle tip */}
          <mesh position={[0, 0.012, 0.432]} scale={[1.25, 0.92, 0.85]} castShadow>
            <sphereGeometry args={[0.062, 16, 12]} />
            <meshStandardMaterial color={BEAR_NOSE} roughness={0.2} metalness={0.05} />
          </mesh>

          {/* Cute Friendly Bear Smile cleanly outside muzzle surface */}
          <CartoonSmile
            position={[0, -0.078, 0.432]}
            width={0.145}
            dip={0.026}
            thickness={0.01}
            color="#334155"
            doubleCurve
          />

          {/* Soft Rosy Winter Cheeks */}
          <mesh position={[-0.21, -0.05, 0.25]} scale={[1.15, 0.72, 0.42]}>
            <sphereGeometry args={[0.058, 12, 10]} />
            <meshStandardMaterial color={BEAR_PINK} roughness={0.8} />
          </mesh>
          <mesh position={[0.21, -0.05, 0.25]} scale={[1.15, 0.72, 0.42]}>
            <sphereGeometry args={[0.058, 12, 10]} />
            <meshStandardMaterial color={BEAR_PINK} roughness={0.8} />
          </mesh>

          {/* Expressive Eyes */}
          <CartoonEye
            position={[-0.125, 0.08, 0.285]}
            rotation={[0, -0.18, 0]}
            scale={1.04}
            irisColor="#1E293B"
            eyelidColor={BEAR_SNOW}
            blinkOffset={2.6}
          />
          <CartoonEye
            position={[0.125, 0.08, 0.285]}
            rotation={[0, 0.18, 0]}
            scale={1.04}
            irisColor="#1E293B"
            eyelidColor={BEAR_SNOW}
            blinkOffset={2.6}
          />
        </group>
      </group>

      {/* Back Sturdy Legs */}
      <group position={[-0.25, 0.562, -0.35]}>
        <mesh position={[0, -0.04, 0]} scale={[0.96, 1.08, 1.08]} castShadow>
          <sphereGeometry args={[0.185, 18, 14]} />
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        <mesh geometry={geometries.legBack} castShadow receiveShadow>
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.49, 0.04]}
          color={BEAR_SNOW}
          padColor={BEAR_ICE}
          showClaws
          clawColor="#334155"
          scale={1.16}
        />
      </group>

      <group position={[0.25, 0.562, -0.35]}>
        <mesh position={[0, -0.04, 0]} scale={[0.96, 1.08, 1.08]} castShadow>
          <sphereGeometry args={[0.185, 18, 14]} />
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        <mesh geometry={geometries.legBack} castShadow receiveShadow>
          <meshStandardMaterial color={BEAR_SNOW} {...plushMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.49, 0.04]}
          color={BEAR_SNOW}
          padColor={BEAR_ICE}
          showClaws
          clawColor="#334155"
          scale={1.16}
        />
      </group>
    </group>
  );
}
