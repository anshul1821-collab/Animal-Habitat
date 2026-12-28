import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedLimb, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile, SculptedPaw, WhiskerSet, getFurMatProps } from './AnimalParts';

const SQUIRREL_FUR = '#C2591D';
const SQUIRREL_TAIL = '#9A3412';
const SQUIRREL_CREAM = '#FFF1D6';
const ACORN_NUT = '#D97706';
const ACORN_CAP = '#78350F';

let cachedSquirrelGeos = null;
function getSquirrelGeometries() {
  if (cachedSquirrelGeos) return cachedSquirrelGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.26],
      [0.2, -0.18],
      [0.22, -0.02],
      [0.18, 0.14],
      [0.13, 0.26],
      [0.0, 0.3],
    ],
    { radialSegments: 24, curveSamples: 20, scaleX: 0.96, scaleZ: 0.96 }
  );

  const belly = createSculptedLathe(
    [
      [0.0, -0.16],
      [0.15, -0.04],
      [0.14, 0.12],
      [0.0, 0.2],
    ],
    { radialSegments: 18, curveSamples: 14, scaleX: 0.88, scaleZ: 0.54 }
  );

  const arm = createTaperedLimb({
    topRadius: 0.06,
    midRadius: 0.05,
    bottomRadius: 0.044,
    length: 0.24,
  });

  // Iconic big S-curved bushy squirrel tail framed cleanly behind head
  const tailSpine = createTaperedTube(
    [
      [0, 0, 0],
      [0, 0.08, -0.18],
      [0, 0.36, -0.32],
      [0, 0.68, -0.26],
      [0, 0.84, -0.12],
      [0, 0.78, -0.05],
    ],
    { startRadius: 0.068, endRadius: 0.145, tubularSegments: 30, radialSegments: 14 }
  );

  const ear = createTeardropTuft(0.068, 0.19, 0.45);
  const tuft = createTeardropTuft(0.032, 0.09, 0.55);

  cachedSquirrelGeos = { torso, belly, arm, tailSpine, ear, tuft };
  return cachedSquirrelGeos;
}

export default function SquirrelModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const geometries = getSquirrelGeometries();
  const furMat = getFurMatProps(0.8, 0.018);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;

    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 11) * 0.08 + 0.1;
      }
      if (tailRef.current) tailRef.current.rotation.x = Math.sin(t * 5.5) * 0.14;
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = -0.22 + Math.sin(t * 11) * 0.08;
        rightArmRef.current.rotation.z = 0.22 - Math.sin(t * 11) * 0.08;
      }
    } else if (effectiveMood === 'walk') {
      const hop = Math.abs(Math.sin(t * 11));
      rootRef.current.position.y = hop * 0.22;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = 0.2 - hop * 0.22;
      if (tailRef.current) tailRef.current.rotation.x = -0.18 + Math.sin(t * 14) * 0.16;
    } else if (effectiveMood === 'happy') {
      const bounce = Math.abs(Math.sin(t * 8));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, bounce * 0.26, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 4.5) * 0.22,
        smooth
      );
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 14) * 0.22;
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 7) * 0.12;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = -0.55 - bounce * 0.35;
        rightArmRef.current.rotation.z = 0.55 + bounce * 0.35;
      }
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5.5) * 0.16, smooth);
      }
      if (tailRef.current) tailRef.current.rotation.z = 0;
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.9) * 0.08, smooth);
      if (bodyRef.current) bodyRef.current.rotation.x = THREE.MathUtils.lerp(bodyRef.current.rotation.x, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.8) * 0.16;
        headRef.current.rotation.z = Math.sin(t * 1.3) * 0.08;
      }
      if (tailRef.current) {
        tailRef.current.rotation.x = Math.sin(t * 3.2) * 0.1;
        tailRef.current.rotation.z = Math.sin(t * 2.4) * 0.08;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.25, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.25, smooth);
      }
    }
  });

  return (
    <group ref={rootRef}>
      <group ref={bodyRef}>
        {/* Upright Squirrel Torso + Cream Belly + Distinct Back Fur Stripe */}
        <group position={[0, 0.32, 0.02]}>
          <mesh geometry={geometries.torso} castShadow receiveShadow>
            <meshStandardMaterial color={SQUIRREL_FUR} {...furMat} />
          </mesh>
          <mesh geometry={geometries.belly} position={[0, -0.01, 0.1]} receiveShadow>
            <meshStandardMaterial color={SQUIRREL_CREAM} {...furMat} />
          </mesh>
          <mesh position={[0, 0.02, -0.14]} scale={[0.45, 0.96, 0.55]}>
            <sphereGeometry args={[0.16, 12, 10]} />
            <meshStandardMaterial color="#7C2D12" {...furMat} />
          </mesh>
        </group>

        {/* Hind Haunches & Feet Flush on y=0 */}
        <group position={[-0.135, 0.18, -0.02]}>
          <mesh scale={[0.92, 1.05, 1.1]} castShadow>
            <sphereGeometry args={[0.12, 14, 12]} />
            <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
          </mesh>
          <SculptedPaw
            position={[0.01, -0.14, 0.12]}
            color={SQUIRREL_FUR}
            padColor={SQUIRREL_CREAM}
            scale={[0.76, 0.72, 1.25]}
          />
        </group>
        <group position={[0.135, 0.18, -0.02]}>
          <mesh scale={[0.92, 1.05, 1.1]} castShadow>
            <sphereGeometry args={[0.12, 14, 12]} />
            <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
          </mesh>
          <SculptedPaw
            position={[-0.01, -0.14, 0.12]}
            color={SQUIRREL_FUR}
            padColor={SQUIRREL_CREAM}
            scale={[0.76, 0.72, 1.25]}
          />
        </group>

        {/* Big Layered 3-Lobe Fluffy S-Curved Squirrel Tail */}
        <group ref={tailRef} position={[0, 0.18, -0.18]}>
          <mesh geometry={geometries.tailSpine} castShadow receiveShadow>
            <meshStandardMaterial color={SQUIRREL_TAIL} {...furMat} />
          </mesh>
          <mesh position={[0, 0.36, -0.26]} scale={[0.88, 0.98, 0.88]} castShadow>
            <sphereGeometry args={[0.14, 14, 12]} />
            <meshStandardMaterial color={SQUIRREL_TAIL} {...furMat} />
          </mesh>
          <mesh position={[0, 0.62, -0.24]} scale={[0.98, 1.18, 0.98]} castShadow>
            <sphereGeometry args={[0.18, 18, 14]} />
            <meshStandardMaterial color={SQUIRREL_FUR} {...furMat} />
          </mesh>
          <mesh position={[0, 0.72, -0.18]} scale={[0.68, 0.72, 0.68]} castShadow>
            <sphereGeometry args={[0.12, 12, 10]} />
            <meshStandardMaterial color="#FDBA74" {...furMat} />
          </mesh>
        </group>

        {/* Front Paws Holding a Cute Acorn */}
        <group ref={leftArmRef} position={[-0.14, 0.42, 0.12]} rotation={[-0.65, 0.2, -0.25]}>
          <mesh geometry={geometries.arm} castShadow>
            <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
          </mesh>
          <SculptedPaw position={[0, -0.23, 0.02]} color={SQUIRREL_CREAM} padColor={SQUIRREL_CREAM} scale={0.6} />
        </group>
        <group ref={rightArmRef} position={[0.14, 0.42, 0.12]} rotation={[-0.65, -0.2, 0.25]}>
          <mesh geometry={geometries.arm} castShadow>
            <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
          </mesh>
          <SculptedPaw position={[0, -0.23, 0.02]} color={SQUIRREL_CREAM} padColor={SQUIRREL_CREAM} scale={0.6} />
        </group>

        {/* Cute 3D Acorn */}
        <group position={[0, 0.36, 0.28]} rotation={[0.35, 0, 0.15]}>
          <mesh scale={[0.9, 1.15, 0.9]} castShadow>
            <sphereGeometry args={[0.055, 12, 10]} />
            <meshStandardMaterial color={ACORN_NUT} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.042, 0]} scale={[1.05, 0.55, 1.05]} castShadow>
            <sphereGeometry args={[0.058, 12, 10]} />
            <meshStandardMaterial color={ACORN_CAP} roughness={0.82} />
          </mesh>
        </group>

        {/* Squirrel Head */}
        <group ref={headRef} position={[0, 0.65, 0.1]}>
          <mesh scale={[1.06, 0.96, 0.98]} castShadow receiveShadow>
            <sphereGeometry args={[0.205, 24, 20]} />
            <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
          </mesh>

          {/* Pointed Ears with Fluffy Tufts */}
          <group position={[-0.125, 0.15, -0.02]} rotation={[0, 0, 0.22]}>
            <mesh geometry={geometries.ear} castShadow>
              <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
            </mesh>
            <mesh geometry={geometries.tuft} position={[0, 0.16, 0]} castShadow>
              <meshStandardMaterial color={SQUIRREL_TAIL} roughness={0.84} />
            </mesh>
          </group>
          <group position={[0.125, 0.15, -0.02]} rotation={[0, 0, -0.22]}>
            <mesh geometry={geometries.ear} castShadow>
              <meshStandardMaterial color={SQUIRREL_FUR} roughness={0.78} />
            </mesh>
            <mesh geometry={geometries.tuft} position={[0, 0.16, 0]} castShadow>
              <meshStandardMaterial color={SQUIRREL_TAIL} roughness={0.84} />
            </mesh>
          </group>

          {/* Plump Cream Muzzle Snout + Cheeks + Blush */}
          <mesh position={[0, -0.04, 0.165]} scale={[1.18, 0.92, 0.85]}>
            <sphereGeometry args={[0.095, 16, 12]} />
            <meshStandardMaterial color={SQUIRREL_CREAM} roughness={0.84} />
          </mesh>
          <mesh position={[-0.072, -0.045, 0.155]} scale={[1.1, 0.86, 0.88]}>
            <sphereGeometry args={[0.068, 14, 12]} />
            <meshStandardMaterial color={SQUIRREL_CREAM} roughness={0.84} />
          </mesh>
          <mesh position={[0.072, -0.045, 0.155]} scale={[1.1, 0.86, 0.88]}>
            <sphereGeometry args={[0.068, 14, 12]} />
            <meshStandardMaterial color={SQUIRREL_CREAM} roughness={0.84} />
          </mesh>
          <mesh position={[-0.15, -0.035, 0.155]} rotation={[0, -0.45, 0]} scale={[1.0, 0.72, 0.4]}>
            <sphereGeometry args={[0.036, 10, 8]} />
            <meshStandardMaterial color="#FDA4AF" roughness={0.8} />
          </mesh>
          <mesh position={[0.15, -0.035, 0.155]} rotation={[0, 0.45, 0]} scale={[1.0, 0.72, 0.4]}>
            <sphereGeometry args={[0.036, 10, 8]} />
            <meshStandardMaterial color="#FDA4AF" roughness={0.8} />
          </mesh>

          {/* Nose, Cute Buck Teeth, Delicate Whiskers & Cheerful Smile */}
          <mesh position={[0, -0.015, 0.24]} scale={[1.15, 0.85, 0.85]}>
            <sphereGeometry args={[0.028, 12, 10]} />
            <meshStandardMaterial color="#5C2D12" roughness={0.3} />
          </mesh>
          <mesh position={[-0.012, -0.068, 0.236]}>
            <boxGeometry args={[0.018, 0.026, 0.01]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.22} />
          </mesh>
          <mesh position={[0.012, -0.068, 0.236]}>
            <boxGeometry args={[0.018, 0.026, 0.01]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.22} />
          </mesh>
          <WhiskerSet
            position={[0, -0.036, 0.215]}
            spread={0.056}
            length={0.1}
            thickness={0.0036}
            color="#451A03"
          />
          <CartoonSmile
            position={[0, -0.056, 0.232]}
            width={0.095}
            dip={0.018}
            thickness={0.007}
            color="#5C2D12"
            doubleCurve
          />

          <CartoonEye
            position={[-0.088, 0.05, 0.18]}
            rotation={[0, -0.2, 0]}
            scale={0.84}
            irisColor="#4A2C16"
            eyelidColor={SQUIRREL_FUR}
            blinkOffset={1.8}
          />
          <CartoonEye
            position={[0.088, 0.05, 0.18]}
            rotation={[0, 0.2, 0]}
            scale={0.84}
            irisColor="#4A2C16"
            eyelidColor={SQUIRREL_FUR}
            blinkOffset={1.8}
          />
        </group>
      </group>
    </group>
  );
}
