import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createTaperedTube } from '../../utils/geometryHelpers';

const SHARED_EYE_GEOS = {
  sclera: new THREE.SphereGeometry(0.078, 20, 16),
  iris: new THREE.SphereGeometry(0.056, 18, 14),
  pupil: new THREE.SphereGeometry(0.039, 16, 12),
  catchPrimary: new THREE.SphereGeometry(0.015, 10, 10),
  catchSecondary: new THREE.SphereGeometry(0.008, 8, 8),
  eyelid: new THREE.SphereGeometry(0.092, 18, 14),
  lashSide: new THREE.CapsuleGeometry(0.006, 0.028, 4, 8),
  lashCenter: new THREE.CapsuleGeometry(0.006, 0.03, 4, 8),
};

const SHARED_EYE_MATS = {
  sclera: new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.14, metalness: 0.02 }),
  pupil: new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.08 }),
  catchlight: new THREE.MeshBasicMaterial({ color: '#FFFFFF' }),
  lash: new THREE.MeshStandardMaterial({ color: '#291D14', roughness: 0.6 }),
};

const SHARED_PAW_GEOS = {
  pad: new THREE.SphereGeometry(0.105, 18, 14),
  toe: new THREE.SphereGeometry(0.042, 14, 12),
};

/**
 * Expressive cartoon eye with sclera, iris, pupil, twin catchlights, and clean blinking eyelid.
 */
export function CartoonEye({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  irisColor = '#4A3222',
  eyelidColor = '#F5A623',
  blinkOffset = 0,
  showLashes = false,
}) {
  const lidRef = useRef();

  useFrame(({ clock }) => {
    if (!lidRef.current) return;
    const t = (clock.getElapsedTime() + blinkOffset) % 3.8;
    const isBlinking = t > 3.62;
    const blinkAmount = isBlinking ? Math.sin(((t - 3.62) / 0.18) * Math.PI) : 0;
    lidRef.current.scale.set(1.02, 0.05 + blinkAmount * 0.96, 1.02);
    lidRef.current.visible = blinkAmount > 0.06;
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Glossy sclera */}
      <mesh geometry={SHARED_EYE_GEOS.sclera} material={SHARED_EYE_MATS.sclera} castShadow={false} />
      {/* Iris */}
      <mesh geometry={SHARED_EYE_GEOS.iris} position={[0, 0, 0.036]}>
        <meshStandardMaterial color={irisColor} roughness={0.18} />
      </mesh>
      {/* Pupil */}
      <mesh geometry={SHARED_EYE_GEOS.pupil} material={SHARED_EYE_MATS.pupil} position={[0, 0, 0.054]} />
      {/* Primary specular catchlight */}
      <mesh
        geometry={SHARED_EYE_GEOS.catchPrimary}
        material={SHARED_EYE_MATS.catchlight}
        position={[0.022, 0.024, 0.082]}
      />
      {/* Secondary subtle catchlight */}
      <mesh
        geometry={SHARED_EYE_GEOS.catchSecondary}
        material={SHARED_EYE_MATS.catchlight}
        position={[-0.018, -0.016, 0.08]}
      />
      {/* Animated blink eyelid sized cleanly outside catchlights (z_max = 0.108 > 0.097) */}
      <mesh ref={lidRef} geometry={SHARED_EYE_GEOS.eyelid} position={[0, 0.004, 0.014]} visible={false}>
        <meshStandardMaterial color={eyelidColor} roughness={0.75} />
      </mesh>
      {/* Cute curved eyelashes (used for camel charm) */}
      {showLashes && (
        <group position={[0, 0.064, 0.032]}>
          <mesh
            geometry={SHARED_EYE_GEOS.lashSide}
            material={SHARED_EYE_MATS.lash}
            position={[-0.025, 0.012, 0]}
            rotation={[0, 0, 0.45]}
          />
          <mesh
            geometry={SHARED_EYE_GEOS.lashCenter}
            material={SHARED_EYE_MATS.lash}
            position={[0, 0.018, 0.005]}
            rotation={[0, 0, 0.05]}
          />
          <mesh
            geometry={SHARED_EYE_GEOS.lashSide}
            material={SHARED_EYE_MATS.lash}
            position={[0.026, 0.012, 0]}
            rotation={[0, 0, -0.45]}
          />
        </group>
      )}
    </group>
  );
}

const SMILE_GEO_CACHE = new Map();

/**
 * Disposes cached smile tube geometries cleanly on full stage teardown.
 */
export function disposeSmileGeometries() {
  SMILE_GEO_CACHE.forEach((geo) => {
    if (geo && typeof geo.dispose === 'function') {
      geo.dispose();
    }
  });
  SMILE_GEO_CACHE.clear();
}

/**
 * Cute 3D smile line made with a curved tube (cached by parameters to avoid buffer leaks).
 */
export function CartoonSmile({
  position = [0, 0, 0],
  width = 0.14,
  dip = 0.035,
  thickness = 0.012,
  color = '#4A2C1D',
  doubleCurve = false,
}) {
  const geo = useMemo(() => {
    const key = `${width}|${dip}|${thickness}|${doubleCurve}`;
    if (SMILE_GEO_CACHE.has(key)) return SMILE_GEO_CACHE.get(key);

    const hw = width * 0.5;
    const pts = doubleCurve
      ? [
          [-hw, dip * 0.5, 0],
          [-hw * 0.5, -dip, 0.018],
          [0, dip * 0.35, 0.024],
          [hw * 0.5, -dip, 0.018],
          [hw, dip * 0.5, 0],
        ]
      : [
          [-hw, dip * 0.6, 0],
          [-hw * 0.45, -dip * 0.7, 0.018],
          [0, -dip, 0.022],
          [hw * 0.45, -dip * 0.7, 0.018],
          [hw, dip * 0.6, 0],
        ];
    const created = createTaperedTube(pts, {
      startRadius: thickness,
      endRadius: thickness,
      tubularSegments: 18,
      radialSegments: 8,
    });
    SMILE_GEO_CACHE.set(key, created);
    return created;
  }, [width, dip, thickness, doubleCurve]);

  return (
    <mesh geometry={geo} position={position}>
      <meshStandardMaterial color={color} roughness={0.55} />
    </mesh>
  );
}

/**
 * Rounded cartoon paw with two or three distinct sculpted toes.
 */
export function SculptedPaw({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#F5A623',
  padColor = '#FAD7A0',
  scale = 1,
  toeCount = 3,
}) {
  const toeOffsets = useMemo(() => {
    if (toeCount === 2) {
      return [
        [-0.035, -0.015, 0.08],
        [0.035, -0.015, 0.08],
      ];
    }
    return [
      [-0.048, -0.016, 0.072],
      [0, -0.016, 0.086],
      [0.048, -0.016, 0.072],
    ];
  }, [toeCount]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={SHARED_PAW_GEOS.pad} castShadow receiveShadow scale={[1.05, 0.65, 1.25]}>
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
      {toeOffsets.map((pos, idx) => (
        <mesh
          key={idx}
          geometry={SHARED_PAW_GEOS.toe}
          position={pos}
          castShadow
          receiveShadow
          scale={[0.9, 0.78, 1.2]}
        >
          <meshStandardMaterial color={padColor} roughness={0.72} />
        </mesh>
      ))}
    </group>
  );
}
