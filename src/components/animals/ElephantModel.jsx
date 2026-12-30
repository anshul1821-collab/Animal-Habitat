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
import { CartoonEye, CartoonSmile } from './AnimalParts';
import { getElephantHideTexture } from '../../utils/proceduralTextures';

const ELEPHANT_GREY = '#8693A1';
const ELEPHANT_DARK = '#5B6775';
const ELEPHANT_LIGHT = '#BFCAD6';
const ELEPHANT_PINK = '#D8A8B3';
const TUSK_IVORY = '#F8F3E4';

let cachedElephantGeos = null;
function getElephantGeometries() {
  if (cachedElephantGeos) return cachedElephantGeos;

  const torso = createSculptedLathe(
    [
      [0.0, -0.56],
      [0.32, -0.46],
      [0.42, -0.18],
      [0.42, 0.14],
      [0.38, 0.42],
      [0.24, 0.56],
      [0.0, 0.62],
    ],
    { radialSegments: 30, curveSamples: 26, scaleX: 1.0, scaleZ: 1.04 }
  );
  torso.rotateX(Math.PI / 2);

  const belly = createSculptedLathe(
    [
      [0.0, -0.44],
      [0.28, -0.26],
      [0.32, 0.04],
      [0.28, 0.34],
      [0.0, 0.46],
    ],
    { radialSegments: 22, curveSamples: 18, scaleX: 0.9, scaleZ: 0.56 }
  );
  belly.rotateX(Math.PI / 2);

  const leg = createTaperedLimb({
    topRadius: 0.16,
    midRadius: 0.145,
    bottomRadius: 0.135,
    length: 0.5,
  });

  const trunk = createTaperedTube(
    [
      [0, 0.04, 0],
      [0, -0.14, 0.14],
      [0, -0.34, 0.2],
      [0, -0.38, 0.36],
      [0, -0.22, 0.46],
    ],
    { startRadius: 0.125, endRadius: 0.058, tubularSegments: 28, radialSegments: 14 }
  );

  const tuskRight = createTaperedTube(
    [
      [0, 0, 0],
      [0.02, -0.05, 0.12],
      [0.04, 0.02, 0.24],
    ],
    { startRadius: 0.036, endRadius: 0.012, tubularSegments: 14, radialSegments: 10 }
  );

  const tuskLeft = createTaperedTube(
    [
      [0, 0, 0],
      [-0.02, -0.05, 0.12],
      [-0.04, 0.02, 0.24],
    ],
    { startRadius: 0.036, endRadius: 0.012, tubularSegments: 14, radialSegments: 10 }
  );

  const earRight = createBeveledShapeGeometry(
    [
      [0, 0.18],
      [0.26, 0.28, 0.42, 0.06],
      [0.44, -0.2, 0.18, -0.32],
      [0, -0.22],
    ],
    { depth: 0.036, bevelThickness: 0.018, bevelSize: 0.016 }
  );

  const earLeft = createBeveledShapeGeometry(
    [
      [0, 0.18],
      [0, -0.22],
      [-0.18, -0.32],
      [-0.44, -0.2, -0.42, 0.06],
      [-0.26, 0.28, 0, 0.18],
    ],
    { depth: 0.036, bevelThickness: 0.018, bevelSize: 0.016 }
  );

  const tail = createTaperedTube(
    [
      [0, 0, 0],
      [0, -0.18, -0.08],
      [0.02, -0.36, -0.06],
    ],
    { startRadius: 0.032, endRadius: 0.018, tubularSegments: 16 }
  );

  const tailTuft = createTeardropTuft(0.065, 0.16, 0.75);

  cachedElephantGeos = { torso, belly, leg, trunk, tuskLeft, tuskRight, earLeft, earRight, tail, tailTuft };
  return cachedElephantGeos;
}

function ElephantFoot({ position, hideMat }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow scale={[1.05, 0.56, 1.1]}>
        <sphereGeometry args={[0.14, 16, 12]} />
        <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
      </mesh>
      {[-0.075, -0.025, 0.025, 0.075].map((x, idx) => (
        <mesh key={idx} position={[x, -0.018, 0.12]} scale={[0.85, 0.72, 0.72]}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshStandardMaterial color="#E7E5E4" roughness={0.42} />
        </mesh>
      ))}
    </group>
  );
}

export default function ElephantModel({ mood = 'idle', action = 'default' }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const trunkRef = useRef();
  const leftEarRef = useRef();
  const rightEarRef = useRef();
  const tailRef = useRef();
  const flRef = useRef();
  const frRef = useRef();
  const blRef = useRef();
  const brRef = useRef();

  const geometries = getElephantGeometries();
  const hideBump = getElephantHideTexture();
  const hideMat = { bumpMap: hideBump, bumpScale: 0.028, roughness: 0.84 };

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 9);
    if (!rootRef.current) return;

    const effectiveMood = action === 'walk' ? 'walk' : action === 'eat' ? 'eat' : mood;

    if (effectiveMood === 'eat') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.06, smooth);
        headRef.current.rotation.z = Math.sin(t * 2.4) * 0.04;
      }
      if (trunkRef.current) {
        trunkRef.current.rotation.x = THREE.MathUtils.lerp(trunkRef.current.rotation.x, 0.25 + Math.sin(t * 4.8) * 0.18, smooth);
        trunkRef.current.rotation.z = Math.sin(t * 3.0) * 0.1;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const flap = Math.sin(t * 4.0) * 0.18;
        leftEarRef.current.rotation.y = -0.22 - flap;
        rightEarRef.current.rotation.y = 0.22 + flap;
      }
    } else if (effectiveMood === 'walk') {
      const stride = Math.sin(t * 7.5);
      rootRef.current.position.y = Math.abs(stride) * 0.035;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = stride * 0.32;
        frRef.current.rotation.x = -stride * 0.32;
        blRef.current.rotation.x = -stride * 0.28;
        brRef.current.rotation.x = stride * 0.28;
      }
      if (trunkRef.current) {
        trunkRef.current.rotation.x = -0.15 + Math.sin(t * 5) * 0.14;
        trunkRef.current.rotation.z = Math.sin(t * 3.8) * 0.1;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const flap = Math.sin(t * 5) * 0.16;
        leftEarRef.current.rotation.y = -0.18 - flap;
        rightEarRef.current.rotation.y = 0.18 + flap;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 6) * 0.2;
    } else if (effectiveMood === 'happy') {
      const hop = Math.abs(Math.sin(t * 6));
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, hop * 0.18, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        Math.sin(t * 3) * 0.14,
        smooth
      );
      if (bodyRef.current) bodyRef.current.scale.set(1, 1, 1);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.12, smooth);
        headRef.current.rotation.z = Math.sin(t * 4.5) * 0.08;
      }
      if (trunkRef.current) {
        trunkRef.current.rotation.x = THREE.MathUtils.lerp(
          trunkRef.current.rotation.x,
          -0.65 + Math.sin(t * 7.5) * 0.22,
          smooth
        );
        trunkRef.current.rotation.z = Math.sin(t * 6) * 0.14;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const flap = Math.sin(t * 8.5) * 0.28;
        leftEarRef.current.rotation.y = -0.25 - flap;
        rightEarRef.current.rotation.y = 0.25 + flap;
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, -hop * 0.28, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, -hop * 0.22, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 10) * 0.35;
    } else if (effectiveMood === 'encourage') {
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, smooth);
      if (headRef.current) {
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 5) * 0.14, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.04, smooth);
      }
      if (trunkRef.current) {
        trunkRef.current.rotation.x = THREE.MathUtils.lerp(trunkRef.current.rotation.x, 0, smooth);
      }
      if (flRef.current && frRef.current && blRef.current && brRef.current) {
        flRef.current.rotation.x = THREE.MathUtils.lerp(flRef.current.rotation.x, 0, smooth);
        frRef.current.rotation.x = THREE.MathUtils.lerp(frRef.current.rotation.x, 0, smooth);
        blRef.current.rotation.x = THREE.MathUtils.lerp(blRef.current.rotation.x, 0, smooth);
        brRef.current.rotation.x = THREE.MathUtils.lerp(brRef.current.rotation.x, 0, smooth);
      }
    } else {
      const breathe = Math.sin(t * 2) * 0.018;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, smooth);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, Math.sin(t * 0.55) * 0.06, smooth);
      if (bodyRef.current) bodyRef.current.scale.set(1 + breathe * 0.6, 1 + breathe, 1);
      if (headRef.current) {
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, Math.sin(t * 1.1) * 0.1, smooth);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, Math.sin(t * 0.9) * 0.04, smooth);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, Math.sin(t * 1.8) * 0.03, smooth);
      }
      if (trunkRef.current) {
        trunkRef.current.rotation.x = THREE.MathUtils.lerp(
          trunkRef.current.rotation.x,
          Math.sin(t * 2.1) * 0.14,
          smooth
        );
        trunkRef.current.rotation.z = Math.sin(t * 1.6) * 0.12;
      }
      if (leftEarRef.current && rightEarRef.current) {
        const earFlap = Math.sin(t * 2.6) * 0.14;
        leftEarRef.current.rotation.y = -0.22 - earFlap;
        rightEarRef.current.rotation.y = 0.22 + earFlap;
      }
      if (tailRef.current) tailRef.current.rotation.z = Math.sin(t * 2.4) * 0.15;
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
      {/* Plump Elephant Torso with Wrinkled Leathery Hide */}
      <group ref={bodyRef} position={[0, 0.72, -0.08]}>
        <mesh geometry={geometries.torso} castShadow receiveShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <mesh geometry={geometries.belly} position={[0, -0.18, 0.03]} receiveShadow>
          <meshStandardMaterial color={ELEPHANT_LIGHT} {...hideMat} />
        </mesh>
        {/* Heavy muscular shoulder ridge */}
        <mesh position={[0, 0.24, 0.2]} scale={[1.1, 0.65, 0.85]} castShadow>
          <sphereGeometry args={[0.25, 18, 14]} />
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
      </group>

      {/* Four Sturdy Pillar Legs + Toenails Flush on y=0 */}
      <group ref={flRef} position={[-0.22, 0.56, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <ElephantFoot position={[0, -0.49, 0.02]} hideMat={hideMat} />
      </group>
      <group ref={frRef} position={[0.22, 0.56, 0.24]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <ElephantFoot position={[0, -0.49, 0.02]} hideMat={hideMat} />
      </group>
      <group ref={blRef} position={[-0.22, 0.56, -0.34]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <ElephantFoot position={[0, -0.49, 0.02]} hideMat={hideMat} />
      </group>
      <group ref={brRef} position={[0.22, 0.56, -0.34]}>
        <mesh geometry={geometries.leg} castShadow receiveShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <ElephantFoot position={[0, -0.49, 0.02]} hideMat={hideMat} />
      </group>

      {/* Short Tail + Tuft */}
      <group ref={tailRef} position={[0, 0.78, -0.58]}>
        <mesh geometry={geometries.tail} castShadow>
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>
        <mesh geometry={geometries.tailTuft} position={[0.02, -0.35, -0.06]} rotation={[Math.PI, 0, 0]} castShadow>
          <meshStandardMaterial color={ELEPHANT_DARK} roughness={0.86} />
        </mesh>
      </group>

      {/* Large Friendly Head, Flapping Ears, Curved Trunk & Ivory Tusks */}
      <group ref={headRef} position={[0, 1.0, 0.4]}>
        <mesh scale={[1.04, 0.98, 0.96]} castShadow receiveShadow>
          <sphereGeometry args={[0.32, 26, 22]} />
          <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
        </mesh>

        {/* Big Fan-Shaped Elephant Ears */}
        <group ref={leftEarRef} position={[-0.27, 0.06, -0.04]} rotation={[0, -0.22, 0]}>
          <mesh geometry={geometries.earLeft} castShadow>
            <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
          </mesh>
          <mesh geometry={geometries.earLeft} position={[-0.02, 0, 0.024]} scale={0.7}>
            <meshStandardMaterial color={ELEPHANT_PINK} roughness={0.86} />
          </mesh>
        </group>

        <group ref={rightEarRef} position={[0.27, 0.06, -0.04]} rotation={[0, 0.22, 0]}>
          <mesh geometry={geometries.earRight} castShadow>
            <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
          </mesh>
          <mesh geometry={geometries.earRight} position={[0.02, 0, 0.024]} scale={0.7}>
            <meshStandardMaterial color={ELEPHANT_PINK} roughness={0.86} />
          </mesh>
        </group>

        {/* Expressive Curled Trunk with Skin Crease Rings & Dual Tip Fingers */}
        <group ref={trunkRef} position={[0, -0.01, 0.27]}>
          <mesh geometry={geometries.trunk} castShadow receiveShadow>
            <meshStandardMaterial color={ELEPHANT_GREY} {...hideMat} />
          </mesh>
          {[
            [0, -0.08, 0.08, 0.082],
            [0, -0.18, 0.14, 0.072],
            [0, -0.3, 0.18, 0.062],
            [0, -0.41, 0.21, 0.052],
          ].map(([rx, ry, rz, rr], i) => (
            <mesh key={i} position={[rx, ry, rz]} rotation={[1.35, 0, 0]} scale={[1.05, 1.0, 0.52]}>
              <torusGeometry args={[rr, 0.011, 8, 16]} />
              <meshStandardMaterial color={ELEPHANT_DARK} roughness={0.88} />
            </mesh>
          ))}
        </group>

        {/* Smooth Rounded Ivory Tusks with Socket Collars */}
        <group position={[-0.13, -0.14, 0.26]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.04, 0.012, 8, 14]} />
            <meshStandardMaterial color={ELEPHANT_DARK} roughness={0.85} />
          </mesh>
          <mesh geometry={geometries.tuskLeft} castShadow>
            <meshStandardMaterial color={TUSK_IVORY} roughness={0.28} metalness={0.04} />
          </mesh>
        </group>
        <group position={[0.13, -0.14, 0.26]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.04, 0.012, 8, 14]} />
            <meshStandardMaterial color={ELEPHANT_DARK} roughness={0.85} />
          </mesh>
          <mesh geometry={geometries.tuskRight} castShadow>
            <meshStandardMaterial color={TUSK_IVORY} roughness={0.28} metalness={0.04} />
          </mesh>
        </group>

        {/* Cute Blush Cheeks & Wide Friendly Smile Visible Around Trunk */}
        <mesh position={[-0.225, -0.05, 0.24]} rotation={[0, -0.5, 0]} scale={[1.1, 0.72, 0.38]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          <meshStandardMaterial color="#FB7185" roughness={0.8} />
        </mesh>
        <mesh position={[0.225, -0.05, 0.24]} rotation={[0, 0.5, 0]} scale={[1.1, 0.72, 0.38]}>
          <sphereGeometry args={[0.05, 12, 10]} />
          <meshStandardMaterial color="#FB7185" roughness={0.8} />
        </mesh>
        <CartoonSmile
          position={[0, -0.125, 0.295]}
          width={0.21}
          dip={0.028}
          thickness={0.01}
          color="#334155"
        />

        {/* Expressive Eyes cleanly on skull surface */}
        <CartoonEye
          position={[-0.142, 0.08, 0.27]}
          rotation={[0, -0.22, 0]}
          scale={1.04}
          irisColor="#334155"
          eyelidColor={ELEPHANT_GREY}
          blinkOffset={0.6}
        />
        <CartoonEye
          position={[0.142, 0.08, 0.27]}
          rotation={[0, 0.22, 0]}
          scale={1.04}
          irisColor="#334155"
          eyelidColor={ELEPHANT_GREY}
          blinkOffset={0.6}
        />
      </group>
    </group>
  );
}
