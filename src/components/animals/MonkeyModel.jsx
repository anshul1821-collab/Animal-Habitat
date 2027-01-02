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

const MONKEY_FUR = '#8C4B21';
const MONKEY_FUR_DARK = '#6E3816';
const MONKEY_PEACH = '#F0C090';
const MONKEY_BLUSH = '#FB7185';

let cachedMonkeyGeos = null;
function getMonkeyGeometries() {
  if (cachedMonkeyGeos) return cachedMonkeyGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.34],
      [0.24, -0.24],
      [0.28, -0.02],
      [0.24, 0.22],
      [0.16, 0.34],
      [0.0, 0.39],
    ],
    { radialSegments: 26, curveSamples: 22, scaleX: 1.0, scaleZ: 0.92 }
  );

  const belly = createSculptedLathe(
    [
      [0.0, -0.24],
      [0.21, -0.1],
      [0.21, 0.14],
      [0.0, 0.28],
    ],
    { radialSegments: 20, curveSamples: 16, scaleX: 0.92, scaleZ: 0.56 }
  );

  const arm = createTaperedLimb({
    topRadius: 0.095,
    midRadius: 0.075,
    bottomRadius: 0.068,
    length: 0.52,
  });

  const leg = createTaperedLimb({
    topRadius: 0.11,
    midRadius: 0.085,
    bottomRadius: 0.072,
    length: 0.38,
  });

  // Long playful spiral-curled prehensile monkey tail (capped cleanly via createTaperedTube)
  const tail = createTaperedTube(
    [
      [0, 0, 0],
      [0.06, 0.02, -0.22],
      [0.2, 0.22, -0.44],
      [0.34, 0.54, -0.46],
      [0.22, 0.78, -0.34],
      [0.08, 0.72, -0.24],
      [0.14, 0.58, -0.26],
    ],
    { startRadius: 0.052, endRadius: 0.026, tubularSegments: 36, radialSegments: 12 }
  );

  const hairTuft = createTeardropTuft(0.085, 0.22, 0.72);

  cachedMonkeyGeos = { torso, belly, arm, leg, tail, hairTuft };
  return cachedMonkeyGeos;
}

export default function MonkeyModel({ mood = 'idle', action = 'default', wave = false }) {
  const rootRef = useRef();
  const torsoGroupRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const tailRef = useRef();

  const geometries = getMonkeyGeometries();
  const furMat = getFurMatProps(0.8, 0.018);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    if (action === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (torsoGroupRef.current) {
        torsoGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          torsoGroupRef.current.rotation.z,
          Math.sin(t * 3.0) * 0.03,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          0.12 + Math.sin(t * 8.4) * 0.06,
          smooth
        );
        headRef.current.rotation.y = Math.sin(t * 2.8) * 0.06;
        headRef.current.rotation.z = Math.sin(t * 3.8) * 0.04;
      }
      if (leftArmRef.current && rightArmRef.current) {
        // Right hand gently reaches toward mouth as if snacking on fruit
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -1.05 + Math.sin(t * 8.4) * 0.14, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.28, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.35, smooth);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.32, smooth);
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 5.2) * 0.28;
      }
    } else if (mood === 'happy') {
      const jump = Math.abs(Math.sin(t * 7.8));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, jump * 0.36, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 4.2) * 0.24,
        smooth
      );
      if (torsoGroupRef.current) {
        torsoGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          torsoGroupRef.current.rotation.z,
          Math.sin(t * 7.8) * 0.09,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          -Math.sin(t * 7.8) * 0.12,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          -0.06 + Math.sin(t * 7.8) * 0.08,
          smooth
        );
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.z,
          -2.35 - Math.sin(t * 14) * 0.35,
          smooth
        );
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
          rightArmRef.current.rotation.z,
          2.35 + Math.sin(t * 14) * 0.35,
          smooth
        );
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.15, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.15, smooth);
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 12) * 0.45;
        tailRef.current.rotation.z = THREE.MathUtils.lerp(tailRef.current.rotation.z, 0, smooth);
      }
    } else if (mood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (torsoGroupRef.current) {
        torsoGroupRef.current.rotation.z = THREE.MathUtils.lerp(torsoGroupRef.current.rotation.z, 0, smooth);
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.06, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 5.2) * 0.18,
          smooth
        );
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.3, smooth);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.3, smooth);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.1, smooth);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.1, smooth);
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 2.4) * 0.18;
        tailRef.current.rotation.z = THREE.MathUtils.lerp(tailRef.current.rotation.z, 0, smooth);
      }
    } else {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 0.8) * 0.08,
        smooth
      );
      if (torsoGroupRef.current) {
        torsoGroupRef.current.rotation.z = THREE.MathUtils.lerp(
          torsoGroupRef.current.rotation.z,
          Math.sin(t * 1.9) * 0.055,
          smooth
        );
      }
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(
          headRef.current.rotation.y,
          Math.sin(t * 1.3) * 0.14,
          smooth
        );
        headRef.current.rotation.z = THREE.MathUtils.lerp(
          headRef.current.rotation.z,
          Math.sin(t * 1.6) * 0.08,
          smooth
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0, smooth);
      }
      if (leftArmRef.current && rightArmRef.current) {
        if (wave) {
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.z,
            -0.36 - Math.sin(t * 2.2) * 0.08,
            smooth
          );
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            0.08 + Math.sin(t * 1.9) * 0.06,
            smooth
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.z,
            2.38 + Math.sin(t * 7.2) * 0.24,
            smooth
          );
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -0.25 + Math.cos(t * 3.6) * 0.06,
            smooth
          );
        } else {
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.z,
            -0.32 - Math.sin(t * 2.2) * 0.1,
            smooth
          );
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.z,
            0.32 + Math.cos(t * 2.2) * 0.1,
            smooth
          );
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
            leftArmRef.current.rotation.x,
            Math.sin(t * 2.2) * 0.12,
            smooth
          );
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.x,
            -Math.sin(t * 2.2) * 0.12,
            smooth
          );
        }
      }
      if (tailRef.current) {
        tailRef.current.rotation.y = Math.sin(t * 2.6) * 0.22;
        tailRef.current.rotation.z = Math.cos(t * 2.0) * 0.08;
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Upright Playful Body Group */}
      <group ref={torsoGroupRef} position={[0, 0.68, 0]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
        </mesh>
        {/* Warm Peach Belly */}
        <mesh geometry={geometries.belly} position={[0, -0.02, 0.14]} receiveShadow>
          <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
        </mesh>

        {/* Spiraling Prehensile Tail */}
        <group ref={tailRef} position={[0, -0.18, -0.22]}>
          <mesh geometry={geometries.tail} castShadow>
            <meshStandardMaterial color={MONKEY_FUR_DARK} {...furMat} />
          </mesh>
        </group>

        {/* Playful Articulated Arms with rounded shoulder spheres */}
        <group ref={leftArmRef} position={[-0.23, 0.22, 0.03]} rotation={[0.1, 0, -0.32]}>
          <mesh scale={[1, 1, 1]} castShadow>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>
          <mesh geometry={geometries.arm} castShadow receiveShadow>
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.51, 0.02]}
            color={MONKEY_PEACH}
            padColor={MONKEY_PEACH}
            scale={0.85}
          />
        </group>

        <group ref={rightArmRef} position={[0.23, 0.22, 0.03]} rotation={[0.1, 0, 0.32]}>
          <mesh scale={[1, 1, 1]} castShadow>
            <sphereGeometry args={[0.1, 14, 12]} />
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>
          <mesh geometry={geometries.arm} castShadow receiveShadow>
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>
          <SculptedPaw
            position={[0, -0.51, 0.02]}
            color={MONKEY_PEACH}
            padColor={MONKEY_PEACH}
            scale={0.85}
          />
        </group>

        {/* Cute Expressive Monkey Head */}
        <group ref={headRef} position={[0, 0.58, 0.06]}>
          {/* Brown Cranium */}
          <mesh scale={[1.04, 0.98, 0.96]} castShadow receiveShadow>
            <sphereGeometry args={[0.31, 26, 22]} />
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>

          {/* Expressive Soft Brow Ridge & Cheek Fur Tufts */}
          <mesh position={[0, 0.145, 0.24]} scale={[1.38, 0.34, 0.55]}>
            <sphereGeometry args={[0.125, 16, 10]} />
            <meshStandardMaterial color={MONKEY_FUR_DARK} {...furMat} />
          </mesh>
          <mesh position={[-0.25, -0.06, 0.06]} scale={[0.85, 0.72, 0.7]} castShadow>
            <sphereGeometry args={[0.095, 12, 10]} />
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>
          <mesh position={[0.25, -0.06, 0.06]} scale={[0.85, 0.72, 0.7]} castShadow>
            <sphereGeometry args={[0.095, 12, 10]} />
            <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
          </mesh>

          {/* Cheeky Crown Hair Tufts */}
          <mesh
            geometry={geometries.hairTuft}
            position={[0, 0.26, 0.02]}
            rotation={[-0.25, 0, 0.12]}
            castShadow
          >
            <meshStandardMaterial color={MONKEY_FUR_DARK} {...furMat} />
          </mesh>
          <mesh
            geometry={geometries.hairTuft}
            position={[-0.05, 0.25, -0.02]}
            rotation={[-0.35, 0, 0.42]}
            scale={[0.78, 0.78, 0.78]}
            castShadow
          >
            <meshStandardMaterial color={MONKEY_FUR_DARK} {...furMat} />
          </mesh>

          {/* Iconic Big Rounded Side Ears */}
          <group position={[-0.31, 0.02, -0.02]} rotation={[0, -0.18, 0.1]}>
            <mesh scale={[1.0, 1.04, 0.42]} castShadow>
              <sphereGeometry args={[0.145, 18, 14]} />
              <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
            </mesh>
            <mesh position={[0, 0, 0.025]} scale={[0.68, 0.7, 0.28]}>
              <sphereGeometry args={[0.14, 16, 12]} />
              <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
            </mesh>
          </group>

          <group position={[0.31, 0.02, -0.02]} rotation={[0, 0.18, -0.1]}>
            <mesh scale={[1.0, 1.04, 0.42]} castShadow>
              <sphereGeometry args={[0.145, 18, 14]} />
              <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
            </mesh>
            <mesh position={[0, 0, 0.025]} scale={[0.68, 0.7, 0.28]}>
              <sphereGeometry args={[0.14, 16, 12]} />
              <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
            </mesh>
          </group>

          {/* Heart-shaped Peach Face Mask (upper eye pads + lower muzzle) */}
          <mesh position={[-0.095, 0.055, 0.215]} scale={[1.0, 0.96, 0.68]}>
            <sphereGeometry args={[0.135, 18, 14]} />
            <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
          </mesh>
          <mesh position={[0.095, 0.055, 0.215]} scale={[1.0, 0.96, 0.68]}>
            <sphereGeometry args={[0.135, 18, 14]} />
            <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
          </mesh>
          {/* Protruding Cheerful Peach Muzzle */}
          <mesh position={[0, -0.085, 0.24]} scale={[1.28, 0.92, 0.85]} castShadow>
            <sphereGeometry args={[0.175, 22, 18]} />
            <meshStandardMaterial color={MONKEY_PEACH} {...furMat} />
          </mesh>

          {/* Cute Nostrils */}
          <mesh position={[-0.032, -0.018, 0.382]} scale={[0.8, 1.15, 0.6]}>
            <sphereGeometry args={[0.017, 10, 8]} />
            <meshStandardMaterial color={MONKEY_FUR_DARK} roughness={0.5} />
          </mesh>
          <mesh position={[0.032, -0.018, 0.382]} scale={[0.8, 1.15, 0.6]}>
            <sphereGeometry args={[0.017, 10, 8]} />
            <meshStandardMaterial color={MONKEY_FUR_DARK} roughness={0.5} />
          </mesh>

          {/* Wide Joyful Smile cleanly proud of muzzle */}
          <CartoonSmile
            position={[0, -0.085, 0.382]}
            width={0.19}
            dip={0.042}
            thickness={0.011}
            color="#5C2D12"
          />

          {/* Rosy Blush Cheeks resting cleanly on muzzle surface (z_surf ~ 0.333) */}
          <mesh position={[-0.168, -0.052, 0.334]} rotation={[0, -0.45, 0]} scale={[1.05, 0.72, 0.38]}>
            <sphereGeometry args={[0.045, 12, 10]} />
            <meshStandardMaterial color={MONKEY_BLUSH} roughness={0.8} />
          </mesh>
          <mesh position={[0.168, -0.052, 0.334]} rotation={[0, 0.45, 0]} scale={[1.05, 0.72, 0.38]}>
            <sphereGeometry args={[0.045, 12, 10]} />
            <meshStandardMaterial color={MONKEY_BLUSH} roughness={0.8} />
          </mesh>

          {/* Expressive Monkey Eyes cleanly aligned with upper face mask (z_surf ~ 0.306) */}
          <CartoonEye
            position={[-0.102, 0.07, 0.298]}
            rotation={[0, -0.14, 0]}
            scale={1.04}
            irisColor="#4A2C16"
            eyelidColor={MONKEY_PEACH}
            blinkOffset={0.8}
          />
          <CartoonEye
            position={[0.102, 0.07, 0.298]}
            rotation={[0, 0.14, 0]}
            scale={1.04}
            irisColor="#4A2C16"
            eyelidColor={MONKEY_PEACH}
            blinkOffset={0.8}
          />
        </group>
      </group>

      {/* Rounded Hip Joints + Playful Legs & Feet */}
      <group position={[-0.16, 0.42, 0.02]}>
        <mesh scale={[1.0, 1.0, 1.0]} castShadow>
          <sphereGeometry args={[0.125, 14, 12]} />
          <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.36, 0.04]}
          color={MONKEY_PEACH}
          padColor={MONKEY_PEACH}
          scale={0.95}
        />
      </group>

      <group position={[0.16, 0.42, 0.02]}>
        <mesh scale={[1.0, 1.0, 1.0]} castShadow>
          <sphereGeometry args={[0.125, 14, 12]} />
          <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
        </mesh>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={MONKEY_FUR} {...furMat} />
        </mesh>
        <SculptedPaw
          position={[0, -0.36, 0.04]}
          color={MONKEY_PEACH}
          padColor={MONKEY_PEACH}
          scale={0.95}
        />
      </group>
    </group>
  );
}
