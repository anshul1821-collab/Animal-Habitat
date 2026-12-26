import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBeveledShapeGeometry, createSculptedLathe, createTaperedTube } from '../../utils/geometryHelpers';
import { CartoonEye, CartoonSmile } from './AnimalParts';

const BEE_GOLD = '#FACC15';
const BEE_DARK = '#292524';
const BEE_WING = '#F0F9FF';

let cachedBeeGeos = null;
function getBeeGeometries() {
  if (cachedBeeGeos) return cachedBeeGeos;

  const body = createSculptedLathe(
    [
      [0.0, -0.34],
      [0.14, -0.26],
      [0.24, -0.08],
      [0.25, 0.1],
      [0.18, 0.26],
      [0.0, 0.32],
    ],
    { radialSegments: 26, curveSamples: 22, scaleX: 1.0, scaleZ: 0.96 }
  );
  body.rotateX(Math.PI / 2);

  const stripeMid = new THREE.TorusGeometry(0.245, 0.036, 12, 28);
  const stripeBack = new THREE.TorusGeometry(0.205, 0.034, 12, 26);

  const wingRight = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.18, 0.14, 0.34, 0.06],
      [0.36, -0.1, 0.14, -0.14],
      [0.04, -0.06],
    ],
    { depth: 0.016, bevelThickness: 0.008, bevelSize: 0.008 }
  );
  wingRight.rotateX(-Math.PI / 2.2);

  const wingLeft = createBeveledShapeGeometry(
    [
      [0, 0],
      [-0.04, -0.06],
      [-0.14, -0.14],
      [-0.36, -0.1, -0.34, 0.06],
      [-0.18, 0.14, 0, 0],
    ],
    { depth: 0.016, bevelThickness: 0.008, bevelSize: 0.008 }
  );
  wingLeft.rotateX(-Math.PI / 2.2);

  const antennaLeft = createTaperedTube(
    [
      [0, 0, 0],
      [-0.03, 0.1, 0.04],
      [-0.08, 0.16, 0.08],
    ],
    { startRadius: 0.012, endRadius: 0.009, tubularSegments: 12, radialSegments: 8 }
  );

  const antennaRight = createTaperedTube(
    [
      [0, 0, 0],
      [0.03, 0.1, 0.04],
      [0.08, 0.16, 0.08],
    ],
    { startRadius: 0.012, endRadius: 0.009, tubularSegments: 12, radialSegments: 8 }
  );

  cachedBeeGeos = { body, stripeMid, stripeBack, wingLeft, wingRight, antennaLeft, antennaRight };
  return cachedBeeGeos;
}

export default function BeeModel({ mood = 'idle', action = 'default' }) {
  const hoverRef = useRef();
  const leftWingRef = useRef();
  const rightWingRef = useRef();
  const headRef = useRef();

  const geometries = getBeeGeometries();

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const smooth = Math.min(1, delta * 10);
    if (!hoverRef.current) return;

    const effectiveMood = action === 'walk' ? 'fly' : mood;
    const wingSpeed = effectiveMood === 'happy' || effectiveMood === 'fly' ? 28 : 20;
    const flap = Math.sin(t * wingSpeed) * 0.48;

    if (leftWingRef.current && rightWingRef.current) {
      leftWingRef.current.rotation.z = -0.22 - flap;
      rightWingRef.current.rotation.z = 0.22 + flap;
    }

    if (effectiveMood === 'fly') {
      hoverRef.current.position.y = 0.62 + Math.sin(t * 7) * 0.07;
      hoverRef.current.rotation.x = THREE.MathUtils.lerp(hoverRef.current.rotation.x, 0.22, smooth);
      hoverRef.current.rotation.z = Math.sin(t * 6) * 0.08;
    } else if (effectiveMood === 'happy') {
      hoverRef.current.position.y = 0.68 + Math.abs(Math.sin(t * 6.5)) * 0.16;
      hoverRef.current.rotation.y = Math.sin(t * 5) * 0.24;
      hoverRef.current.rotation.x = THREE.MathUtils.lerp(hoverRef.current.rotation.x, -0.06, smooth);
      if (headRef.current) headRef.current.rotation.z = Math.sin(t * 7) * 0.12;
    } else if (effectiveMood === 'encourage') {
      hoverRef.current.position.y = 0.58 + Math.sin(t * 3) * 0.04;
      hoverRef.current.rotation.z = Math.sin(t * 6) * 0.16;
      hoverRef.current.rotation.x = THREE.MathUtils.lerp(hoverRef.current.rotation.x, 0, smooth);
      if (headRef.current) headRef.current.rotation.z = Math.sin(t * 5.2) * 0.12;
    } else {
      hoverRef.current.position.y = 0.6 + Math.sin(t * 3.2) * 0.08;
      hoverRef.current.rotation.y = THREE.MathUtils.lerp(hoverRef.current.rotation.y, Math.sin(t * 1.1) * 0.12, smooth);
      hoverRef.current.rotation.z = THREE.MathUtils.lerp(hoverRef.current.rotation.z, Math.sin(t * 2.2) * 0.06, smooth);
      hoverRef.current.rotation.x = THREE.MathUtils.lerp(hoverRef.current.rotation.x, 0.06, smooth);
      if (headRef.current) headRef.current.rotation.z = Math.sin(t * 1.5) * 0.06;
    }
  });

  return (
    <group>
      <group ref={hoverRef} position={[0, 0.6, 0]}>
        {/* Striped Plump Bee Abdomen */}
        <mesh geometry={geometries.body} castShadow receiveShadow>
          <meshStandardMaterial color={BEE_GOLD} roughness={0.55} />
        </mesh>
        <mesh geometry={geometries.stripeMid} position={[0, 0, 0.01]} scale={[1, 0.96, 1.35]} castShadow>
          <meshStandardMaterial color={BEE_DARK} roughness={0.65} />
        </mesh>
        <mesh geometry={geometries.stripeBack} position={[0, 0, -0.15]} scale={[1, 0.96, 1.3]} castShadow>
          <meshStandardMaterial color={BEE_DARK} roughness={0.65} />
        </mesh>

        {/* Friendly Rounded Stinger Tail Tip */}
        <mesh position={[0, 0, -0.35]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <coneGeometry args={[0.045, 0.11, 12]} />
          <meshStandardMaterial color={BEE_DARK} roughness={0.6} />
        </mesh>

        {/* Cute Tucked Little Legs */}
        {[
          [-0.1, -0.2, 0.1],
          [0.1, -0.2, 0.1],
          [-0.11, -0.21, -0.05],
          [0.11, -0.21, -0.05],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]} rotation={[0.2, 0, x < 0 ? 0.25 : -0.25]}>
            <capsuleGeometry args={[0.018, 0.07, 4, 8]} />
            <meshStandardMaterial color={BEE_DARK} roughness={0.7} />
          </mesh>
        ))}

        {/* Translucent Pearly Wings */}
        <group ref={leftWingRef} position={[-0.08, 0.22, 0.08]}>
          <mesh geometry={geometries.wingLeft}>
            <meshStandardMaterial color={BEE_WING} transparent opacity={0.78} roughness={0.15} />
          </mesh>
        </group>
        <group ref={rightWingRef} position={[0.08, 0.22, 0.08]}>
          <mesh geometry={geometries.wingRight}>
            <meshStandardMaterial color={BEE_WING} transparent opacity={0.78} roughness={0.15} />
          </mesh>
        </group>

        {/* Expressive Bee Head */}
        <group ref={headRef} position={[0, 0.05, 0.31]}>
          <mesh scale={[1.05, 0.96, 0.95]} castShadow receiveShadow>
            <sphereGeometry args={[0.195, 22, 18]} />
            <meshStandardMaterial color={BEE_GOLD} roughness={0.55} />
          </mesh>

          {/* Cute Curved Antennae */}
          <group position={[-0.06, 0.16, 0.04]}>
            <mesh geometry={geometries.antennaLeft}>
              <meshStandardMaterial color={BEE_DARK} roughness={0.65} />
            </mesh>
            <mesh position={[-0.08, 0.16, 0.08]}>
              <sphereGeometry args={[0.026, 10, 8]} />
              <meshStandardMaterial color={BEE_DARK} roughness={0.55} />
            </mesh>
          </group>
          <group position={[0.06, 0.16, 0.04]}>
            <mesh geometry={geometries.antennaRight}>
              <meshStandardMaterial color={BEE_DARK} roughness={0.65} />
            </mesh>
            <mesh position={[0.08, 0.16, 0.08]}>
              <sphereGeometry args={[0.026, 10, 8]} />
              <meshStandardMaterial color={BEE_DARK} roughness={0.55} />
            </mesh>
          </group>

          {/* Rosy Blush & Friendly Smile */}
          <mesh position={[-0.132, -0.032, 0.132]} rotation={[0, -0.5, 0]} scale={[1.0, 0.72, 0.4]}>
            <sphereGeometry args={[0.034, 10, 8]} />
            <meshStandardMaterial color="#FB7185" roughness={0.75} />
          </mesh>
          <mesh position={[0.132, -0.032, 0.132]} rotation={[0, 0.5, 0]} scale={[1.0, 0.72, 0.4]}>
            <sphereGeometry args={[0.034, 10, 8]} />
            <meshStandardMaterial color="#FB7185" roughness={0.75} />
          </mesh>
          <CartoonSmile position={[0, -0.048, 0.178]} width={0.1} dip={0.022} thickness={0.008} color={BEE_DARK} />

          <CartoonEye
            position={[-0.082, 0.04, 0.155]}
            rotation={[0, -0.18, 0]}
            scale={0.85}
            irisColor="#292524"
            eyelidColor={BEE_GOLD}
            blinkOffset={2.2}
          />
          <CartoonEye
            position={[0.082, 0.04, 0.155]}
            rotation={[0, 0.18, 0]}
            scale={0.85}
            irisColor="#292524"
            eyelidColor={BEE_GOLD}
            blinkOffset={2.2}
          />
        </group>
      </group>
    </group>
  );
}
