import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createTaperedTube } from '../../utils/geometryHelpers';
import { getFurBumpTexture, getFurTintTexture } from '../../utils/proceduralTextures';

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
  sclera: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.14, metalness: 0.02 }),
  pupil: new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.08 }),
  catchlight: new THREE.MeshBasicMaterial({ color: '#FFFFFF' }),
  lash: new THREE.MeshStandardMaterial({ color: '#291D14', roughness: 0.6 }),
};

const SHARED_PAW_GEOS = {
  pad: new THREE.SphereGeometry(0.105, 18, 14),
  toe: new THREE.SphereGeometry(0.042, 14, 12),
  claw: new THREE.ConeGeometry(0.014, 0.042, 8),
  dot: new THREE.SphereGeometry(0.01, 8, 6),
};
SHARED_PAW_GEOS.claw.rotateX(Math.PI / 2);

const WHISKER_GEO_CACHE = new Map();
const SMILE_GEO_CACHE = new Map();

/**
 * Disposes cached smile and whisker tube geometries cleanly on full stage teardown.
 */
export function disposeSmileGeometries() {
  SMILE_GEO_CACHE.forEach((geo) => {
    if (geo && typeof geo.dispose === 'function') {
      geo.dispose();
    }
  });
  SMILE_GEO_CACHE.clear();
  WHISKER_GEO_CACHE.forEach((pack) => {
    [...(pack.left || []), ...(pack.right || [])].forEach((g) => {
      if (g && typeof g.dispose === 'function') g.dispose();
    });
  });
  WHISKER_GEO_CACHE.clear();
  FUR_PROP_CACHE.clear();
}

const FUR_PROP_CACHE = new Map();

/**
 * Returns memoized shared PBR material props for furred mammal surfaces with micro-grain and bump depth.
 * Note: Returns a cached props object per (roughness, bumpScale) to avoid redundant GC pressure;
 * always pass fresh texture refs when caches are cleared on teardown.
 */
export function getFurMatProps(roughness = 0.82, bumpScale = 0.016) {
  const map = getFurTintTexture();
  const bumpMap = getFurBumpTexture();
  const key = `${roughness}|${bumpScale}|${map ? 1 : 0}|${bumpMap ? 1 : 0}`;
  const cached = FUR_PROP_CACHE.get(key);
  if (cached && cached.map === map && cached.bumpMap === bumpMap) {
    return cached;
  }
  const props = {
    map,
    bumpMap,
    bumpScale,
    roughness,
  };
  FUR_PROP_CACHE.set(key, props);
  return props;
}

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
      <mesh geometry={SHARED_EYE_GEOS.sclera} material={SHARED_EYE_MATS.sclera} castShadow={false} />
      <mesh geometry={SHARED_EYE_GEOS.iris} position={[0, 0, 0.036]}>
        <meshStandardMaterial color={irisColor} roughness={0.16} />
      </mesh>
      <mesh geometry={SHARED_EYE_GEOS.pupil} material={SHARED_EYE_MATS.pupil} position={[0, 0, 0.054]} />
      <mesh
        geometry={SHARED_EYE_GEOS.catchPrimary}
        material={SHARED_EYE_MATS.catchlight}
        position={[0.022, 0.024, 0.082]}
      />
      <mesh
        geometry={SHARED_EYE_GEOS.catchSecondary}
        material={SHARED_EYE_MATS.catchlight}
        position={[-0.018, -0.016, 0.08]}
      />
      <mesh ref={lidRef} geometry={SHARED_EYE_GEOS.eyelid} position={[0, 0.004, 0.014]} visible={false}>
        <meshStandardMaterial color={eyelidColor} roughness={0.75} />
      </mesh>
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
 * Delicate symmetrical 3D whiskers (cached geometry) for felines, foxes, and rodents.
 */
export function WhiskerSet({
  position = [0, 0, 0],
  spread = 0.07,
  length = 0.13,
  thickness = 0.0045,
  color = '#332419',
  showDots = false,
}) {
  const geos = useMemo(() => {
    const key = `${length}|${thickness}`;
    if (WHISKER_GEO_CACHE.has(key)) return WHISKER_GEO_CACHE.get(key);
    const right = [
      createTaperedTube(
        [
          [0, 0.015, 0],
          [length * 0.55, 0.028, -0.01],
          [length, 0.022, -0.032],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
      createTaperedTube(
        [
          [0, 0, 0],
          [length * 0.55, -0.004, -0.012],
          [length * 1.04, -0.016, -0.036],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
      createTaperedTube(
        [
          [0, -0.016, 0],
          [length * 0.52, -0.03, -0.012],
          [length * 0.94, -0.052, -0.032],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
    ];
    const left = [
      createTaperedTube(
        [
          [0, 0.015, 0],
          [-length * 0.55, 0.028, -0.01],
          [-length, 0.022, -0.032],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
      createTaperedTube(
        [
          [0, 0, 0],
          [-length * 0.55, -0.004, -0.012],
          [-length * 1.04, -0.016, -0.036],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
      createTaperedTube(
        [
          [0, -0.016, 0],
          [-length * 0.52, -0.03, -0.012],
          [-length * 0.94, -0.052, -0.032],
        ],
        { startRadius: thickness, endRadius: thickness * 0.45, tubularSegments: 8, radialSegments: 6 }
      ),
    ];
    const pack = { left, right };
    WHISKER_GEO_CACHE.set(key, pack);
    return pack;
  }, [length, thickness]);

  return (
    <group position={position}>
      <group position={[-spread, 0, 0]}>
        {geos.left.map((g, i) => (
          <mesh key={`wl-${i}`} geometry={g}>
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
        ))}
        {showDots && (
          <>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[0.01, 0.014, 0.01]} scale={0.75}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[-0.002, -0.004, 0.008]} scale={0.75}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[0.012, -0.02, 0.006]} scale={0.7}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
          </>
        )}
      </group>
      <group position={[spread, 0, 0]}>
        {geos.right.map((g, i) => (
          <mesh key={`wr-${i}`} geometry={g}>
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
        ))}
        {showDots && (
          <>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[-0.01, 0.014, 0.01]} scale={0.75}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[0.002, -0.004, 0.008]} scale={0.75}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
            <mesh geometry={SHARED_PAW_GEOS.dot} position={[-0.012, -0.02, 0.006]} scale={0.7}>
              <meshStandardMaterial color="#5C3A21" roughness={0.7} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
}

/**
 * Rounded sculpted paw with distinct toes and optional subtle claws or hoof caps.
 */
export function SculptedPaw({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = '#F5A623',
  padColor = '#FAD7A0',
  scale = 1,
  toeCount = 3,
  showClaws = false,
  clawColor = '#44403C',
}) {
  const toeOffsets = useMemo(() => {
    if (toeCount === 2) {
      return [
        [-0.036, -0.015, 0.082],
        [0.036, -0.015, 0.082],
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
        <meshStandardMaterial color={color} {...getFurMatProps(0.78, 0.01)} />
      </mesh>
      {toeOffsets.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh castShadow receiveShadow geometry={SHARED_PAW_GEOS.toe} scale={[0.9, 0.78, 1.2]}>
            <meshStandardMaterial color={padColor} roughness={0.72} />
          </mesh>
          {showClaws && (
            <mesh geometry={SHARED_PAW_GEOS.claw} position={[0, -0.01, 0.056]}>
              <meshStandardMaterial color={clawColor} roughness={0.35} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
