import React, { memo, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createBeveledShapeGeometry,
  createSculptedLathe,
  createTaperedTube,
  createTeardropTuft,
} from '../../utils/geometryHelpers';
import {
  getFishScaleTexture,
  getHayTexture,
  getWoodTexture,
  getWovenTexture,
} from '../../utils/proceduralTextures';

let cachedFoodGeos = null;
function getFoodGeometries() {
  if (cachedFoodGeos) return cachedFoodGeos;

  const sphere = new THREE.SphereGeometry(1, 14, 12);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const cylinder = new THREE.CylinderGeometry(1, 1, 1, 20);
  const leaf = createTeardropTuft(0.075, 0.25, 0.36);

  // Carved wooden bowl / woven basket lathe (hollow silhouette)
  const bowl = createSculptedLathe(
    [
      [0.0, 0.0],
      [0.16, 0.0],
      [0.24, 0.05],
      [0.28, 0.13],
      [0.25, 0.14],
      [0.2, 0.07],
      [0.12, 0.03],
      [0.0, 0.03],
    ],
    { radialSegments: 24, curveSamples: 18 }
  );

  const basketHandle = createTaperedTube(
    [
      [-0.26, 0.12, 0],
      [-0.2, 0.3, 0],
      [0, 0.36, 0],
      [0.2, 0.3, 0],
      [0.26, 0.12, 0],
    ],
    { startRadius: 0.018, endRadius: 0.018, tubularSegments: 20, radialSegments: 8 }
  );

  // Realistic sculpted fish body + dorsal/tail fins
  const fishBody = createSculptedLathe(
    [
      [0.0, -0.23],
      [0.05, -0.17],
      [0.105, -0.04],
      [0.118, 0.07],
      [0.088, 0.16],
      [0.0, 0.21],
    ],
    { radialSegments: 20, curveSamples: 18, scaleX: 0.62, scaleZ: 1.0 }
  );
  fishBody.rotateX(Math.PI / 2);

  const fishTail = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.12, 0.1],
      [0.06, 0.0],
      [0.12, -0.1],
    ],
    { depth: 0.016, bevelThickness: 0.008, bevelSize: 0.006 }
  );
  fishTail.rotateY(-Math.PI / 2);

  const fishDorsal = createBeveledShapeGeometry(
    [
      [-0.08, 0],
      [0.06, 0],
      [-0.02, 0.09],
    ],
    { depth: 0.012, bevelThickness: 0.006, bevelSize: 0.004 }
  );
  fishDorsal.rotateY(-Math.PI / 2);

  // Marbled T-bone steak slab
  const steakShape = createBeveledShapeGeometry(
    [
      [-0.14, -0.05],
      [-0.16, 0.05, -0.06, 0.12],
      [0.06, 0.14, 0.15, 0.06],
      [0.16, -0.04, 0.06, -0.12],
      [-0.06, -0.13, -0.14, -0.05],
    ],
    { depth: 0.055, bevelThickness: 0.014, bevelSize: 0.012 }
  );
  steakShape.rotateX(-Math.PI / 2);

  // Curved banana
  const banana = createTaperedTube(
    [
      [-0.11, 0.02, 0],
      [-0.04, -0.045, 0.015],
      [0.06, -0.035, 0.015],
      [0.13, 0.045, 0],
    ],
    { startRadius: 0.02, endRadius: 0.024, tubularSegments: 16, radialSegments: 10 }
  );

  // Apple lathe with dimple top/bottom
  const apple = createSculptedLathe(
    [
      [0.0, 0.01],
      [0.055, 0.0],
      [0.082, 0.05],
      [0.084, 0.11],
      [0.052, 0.145],
      [0.0, 0.128],
    ],
    { radialSegments: 18, curveSamples: 14 }
  );

  // Golden hay sheaf cylinder
  const hayBundle = new THREE.CylinderGeometry(0.11, 0.11, 0.34, 16);
  hayBundle.rotateZ(Math.PI / 2);

  // Prickly pear cactus paddle
  const cactusPad = createBeveledShapeGeometry(
    [
      [0, 0],
      [0.075, 0.04, 0.095, 0.14],
      [0.08, 0.24, 0, 0.27],
      [-0.08, 0.24, -0.095, 0.14],
      [-0.075, 0.04, 0, 0],
    ],
    { depth: 0.03, bevelThickness: 0.01, bevelSize: 0.008 }
  );

  // Ground wooden trough plank slab
  const troughBase = new THREE.BoxGeometry(0.58, 0.05, 0.34);
  const troughSideL = new THREE.BoxGeometry(0.58, 0.13, 0.04);
  const troughEnd = new THREE.BoxGeometry(0.04, 0.13, 0.34);

  cachedFoodGeos = {
    sphere,
    box,
    cylinder,
    leaf,
    bowl,
    basketHandle,
    fishBody,
    fishTail,
    fishDorsal,
    steakShape,
    banana,
    apple,
    hayBundle,
    cactusPad,
    troughBase,
    troughSideL,
    troughEnd,
  };
  return cachedFoodGeos;
}

const FOOD_POSITIONS_BY_ANIMAL = {
  lion: [0.22, 0.0, 0.86],
  camel: [0.22, 0.0, 0.86],
  dolphin: [0.16, 0.56, 0.88],
  'polar-bear': [0.22, 0.0, 0.84],
  monkey: [0.2, 0.0, 0.68],
  elephant: [0.22, 0.0, 0.9],
  fox: [0.18, 0.0, 0.72],
  horse: [0.2, 0.0, 0.86],
  cow: [0.2, 0.0, 0.84],
  squirrel: [0.18, 0.0, 0.56],
};

function DetailedFish({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const geos = getFoodGeometries();
  const scaleMap = getFishScaleTexture();
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={geos.fishBody} castShadow>
        <meshPhysicalMaterial
          color="#38BDF8"
          map={scaleMap}
          roughness={0.22}
          metalness={0.28}
          clearcoat={0.9}
          clearcoatRoughness={0.14}
        />
      </mesh>
      <mesh geometry={geos.fishTail} position={[0, 0, -0.22]} castShadow>
        <meshStandardMaterial color="#0284C7" roughness={0.3} metalness={0.15} />
      </mesh>
      <mesh geometry={geos.fishDorsal} position={[0, 0.1, -0.02]}>
        <meshStandardMaterial color="#0369A1" roughness={0.32} />
      </mesh>
      <mesh geometry={geos.sphere} position={[0.044, 0.032, 0.12]} scale={0.017}>
        <meshStandardMaterial color="#0F172A" roughness={0.1} />
      </mesh>
      <mesh geometry={geos.sphere} position={[-0.044, 0.032, 0.12]} scale={0.017}>
        <meshStandardMaterial color="#0F172A" roughness={0.1} />
      </mesh>
    </group>
  );
}

function WoodenTrough() {
  const geos = getFoodGeometries();
  const woodMap = getWoodTexture();
  return (
    <group>
      <mesh geometry={geos.troughBase} position={[0, 0.025, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.82} />
      </mesh>
      <mesh geometry={geos.troughSideL} position={[0, 0.075, 0.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh geometry={geos.troughSideL} position={[0, 0.075, -0.15]} castShadow receiveShadow>
        <meshStandardMaterial color="#B45309" map={woodMap} roughness={0.8} />
      </mesh>
      <mesh geometry={geos.troughEnd} position={[-0.27, 0.075, 0]} castShadow>
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.84} />
      </mesh>
      <mesh geometry={geos.troughEnd} position={[0.27, 0.075, 0]} castShadow>
        <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.84} />
      </mesh>
    </group>
  );
}

/**
 * Detailed, grounded, real-world 3D food props & containers tailored per animal species.
 */
function FoodProp3D({ active = false, foodProp = 'plants', animalId = 'lion' }) {
  const propRef = useRef();
  const popRef = useRef(0.05);
  const geos = getFoodGeometries();
  const woodMap = getWoodTexture();
  const wovenMap = getWovenTexture();
  const hayMap = getHayTexture();

  useEffect(() => {
    popRef.current = active ? 0.05 : 0;
  }, [active, animalId, foodProp]);

  useFrame(({ clock }, delta) => {
    if (!propRef.current || !active) return;
    if (popRef.current < 0.998) {
      popRef.current = THREE.MathUtils.lerp(popRef.current, 1, Math.min(1, delta * 9));
    } else {
      popRef.current = 1;
    }
    const t = clock.getElapsedTime();
    const s = popRef.current * (1 + (animalId === 'dolphin' ? Math.sin(t * 7) * 0.04 : 0));
    propRef.current.scale.set(s, s, s);
    if (animalId === 'dolphin') {
      propRef.current.rotation.y = Math.sin(t * 2.4) * 0.25;
      propRef.current.position.y = 0.56 + Math.sin(t * 3.5) * 0.04;
    } else {
      propRef.current.rotation.y = 0.12;
      propRef.current.position.y = 0;
    }
  });

  if (!active) return null;

  const basePos = FOOD_POSITIONS_BY_ANIMAL[animalId] || [0.2, 0, 0.78];
  const showGroundPlate = basePos[1] <= 0.08;

  return (
    <group ref={propRef} position={basePos}>
      {/* Grounded Container Plate shown only for ground-level fallback meals */}
      {showGroundPlate && (
        foodProp !== 'plants' &&
        foodProp !== 'meat' &&
        foodProp !== 'fruit' &&
        foodProp !== 'nuts' &&
        foodProp !== 'mixed-forest' &&
        foodProp !== 'fish' ? (
          <mesh geometry={geos.cylinder} position={[0, 0.02, 0]} scale={[0.26, 0.04, 0.26]} receiveShadow>
            <meshStandardMaterial color="#FEF3C7" roughness={0.8} />
          </mesh>
        ) : null
      )}

      {/* 1. LION: Marbled T-bone steak on rustic wooden carving board with rosemary sprig */}
      {foodProp === 'meat' && (
        <group>
          <mesh geometry={geos.box} position={[0, 0.022, 0]} scale={[0.56, 0.044, 0.36]} castShadow receiveShadow>
            <meshStandardMaterial color="#A16207" map={woodMap} roughness={0.78} />
          </mesh>
          <mesh geometry={geos.box} position={[0.31, 0.022, 0]} scale={[0.12, 0.036, 0.1]} castShadow>
            <meshStandardMaterial color="#854D0E" map={woodMap} roughness={0.8} />
          </mesh>
          {/* Thick steak outer seared rim + red marbling + T-bone center */}
          <group position={[-0.02, 0.055, 0]} rotation={[0, 0.18, 0]}>
            <mesh geometry={geos.steakShape} scale={[1.18, 0.95, 1.15]} castShadow>
              <meshStandardMaterial color="#7F1D1D" roughness={0.55} />
            </mesh>
            <mesh geometry={geos.steakShape} position={[0, 0.008, 0]} scale={[1.04, 0.98, 1.0]}>
              <meshStandardMaterial color="#DC2626" roughness={0.48} />
            </mesh>
            <mesh geometry={geos.steakShape} position={[0.02, 0.015, 0.01]} scale={[0.5, 0.96, 0.35]}>
              <meshStandardMaterial color="#FCA5A5" roughness={0.52} />
            </mesh>
            {/* Cream marrow T-bone */}
            <mesh geometry={geos.box} position={[-0.03, 0.028, 0]} scale={[0.028, 0.038, 0.19]}>
              <meshStandardMaterial color="#FFFBEB" roughness={0.5} />
            </mesh>
            <mesh geometry={geos.box} position={[0.03, 0.028, 0]} scale={[0.11, 0.038, 0.028]}>
              <meshStandardMaterial color="#FFFBEB" roughness={0.5} />
            </mesh>
          </group>
          {/* Herb garnish */}
          <mesh geometry={geos.leaf} position={[0.18, 0.05, 0.09]} rotation={[0.9, 0.6, 0.3]} scale={0.55}>
            <meshStandardMaterial color="#16A34A" roughness={0.72} />
          </mesh>
        </group>
      )}

      {/* 2. DOLPHIN & POLAR BEAR: Detailed shimmering scaled fish (ceramic ice dish when grounded) */}
      {foodProp === 'fish' &&
        (showGroundPlate ? (
          <group>
            <mesh geometry={geos.bowl} scale={[1.22, 0.62, 1.05]} castShadow receiveShadow>
              <meshStandardMaterial color="#E0F2FE" roughness={0.28} />
            </mesh>
            {/* Crushed ice cubes inside dish */}
            {[
              [-0.14, 0.055, 0.06],
              [0.08, 0.055, -0.09],
              [0.14, 0.055, 0.07],
              [-0.04, 0.055, -0.06],
            ].map(([ix, iy, iz], i) => (
              <mesh key={i} geometry={geos.box} position={[ix, iy, iz]} rotation={[0.2, i * 0.7, 0.15]} scale={0.055}>
                <meshPhysicalMaterial color="#BAE6FD" transparent opacity={0.82} roughness={0.12} clearcoat={1} />
              </mesh>
            ))}
            <DetailedFish position={[-0.04, 0.11, 0.02]} rotation={[0.15, 0.9, 0.1]} scale={0.95} />
            <DetailedFish position={[0.05, 0.1, -0.06]} rotation={[0.1, 2.2, -0.1]} scale={0.82} />
          </group>
        ) : (
          <DetailedFish position={[0, 0, 0]} rotation={[0.1, -0.45, 0.08]} scale={1.12} />
        ))}

      {/* 3. MONKEY: Woven wicker fruit basket with 3-banana bunch, apple, orange & mango */}
      {foodProp === 'fruit' && (
        <group>
          <mesh geometry={geos.bowl} castShadow receiveShadow>
            <meshStandardMaterial color="#D97706" map={wovenMap} roughness={0.85} />
          </mesh>
          <mesh geometry={geos.basketHandle} castShadow>
            <meshStandardMaterial color="#B45309" map={wovenMap} roughness={0.85} />
          </mesh>
          {/* Glossy Red Apple with stem + leaf */}
          <group position={[-0.09, 0.06, 0.05]}>
            <mesh geometry={geos.apple} castShadow>
              <meshPhysicalMaterial color="#E11D48" roughness={0.32} clearcoat={0.55} />
            </mesh>
            <mesh geometry={geos.cylinder} position={[0, 0.145, 0]} rotation={[0, 0, 0.18]} scale={[0.008, 0.045, 0.008]}>
              <meshStandardMaterial color="#78350F" roughness={0.85} />
            </mesh>
            <mesh geometry={geos.leaf} position={[0.02, 0.145, 0]} rotation={[0.5, 0.2, -0.9]} scale={0.35}>
              <meshStandardMaterial color="#22C55E" roughness={0.68} />
            </mesh>
          </group>
          {/* 3-Banana Bunch */}
          <group position={[0.09, 0.14, -0.02]} rotation={[0.35, -0.5, -0.25]}>
            <mesh geometry={geos.banana} castShadow>
              <meshStandardMaterial color="#FACC15" roughness={0.46} />
            </mesh>
            <mesh geometry={geos.banana} position={[0.01, -0.02, 0.04]} rotation={[0.18, 0.1, 0]} castShadow>
              <meshStandardMaterial color="#EAB308" roughness={0.48} />
            </mesh>
            <mesh geometry={geos.banana} position={[0.01, 0.02, -0.04]} rotation={[-0.18, -0.08, 0]} castShadow>
              <meshStandardMaterial color="#FDE047" roughness={0.46} />
            </mesh>
          </group>
          {/* Bright Orange */}
          <mesh geometry={geos.sphere} position={[0.04, 0.11, 0.1]} scale={0.068} castShadow>
            <meshStandardMaterial color="#F97316" roughness={0.68} />
          </mesh>
        </group>
      )}

      {/* 4. FOX: Carved foraging bowl with berries, glossy beetle/insect, acorn & forest leaf */}
      {foodProp === 'mixed-forest' && (
        <group>
          <mesh geometry={geos.bowl} scale={[1.08, 0.78, 1.08]} castShadow receiveShadow>
            <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.82} />
          </mesh>
          {/* Glossy berries */}
          {[
            [-0.11, 0.09, 0.04, '#E11D48'],
            [-0.04, 0.1, 0.1, '#FB7185'],
            [0.02, 0.095, -0.08, '#7C3AED'],
            [-0.08, 0.09, -0.07, '#6D28D9'],
            [0.08, 0.085, 0.08, '#F43F5E'],
          ].map(([bx, by, bz, c], idx) => (
            <mesh key={idx} geometry={geos.sphere} position={[bx, by, bz]} scale={0.046} castShadow>
              <meshPhysicalMaterial color={c} roughness={0.28} clearcoat={0.65} />
            </mesh>
          ))}
          {/* Cute detailed iridescent woodland beetle/insect */}
          <group position={[0.09, 0.098, -0.01]} rotation={[0.1, -0.7, 0]}>
            <mesh geometry={geos.sphere} scale={[0.036, 0.024, 0.05]} castShadow>
              <meshPhysicalMaterial color="#15803D" metalness={0.55} roughness={0.22} clearcoat={1} />
            </mesh>
            <mesh geometry={geos.sphere} position={[0, 0.002, 0.048]} scale={0.022}>
              <meshStandardMaterial color="#0F172A" roughness={0.25} metalness={0.4} />
            </mesh>
          </group>
          <mesh geometry={geos.leaf} position={[0.14, 0.08, 0.08]} rotation={[1.0, 0.5, -0.6]} scale={0.55}>
            <meshStandardMaterial color="#22C55E" roughness={0.74} />
          </mesh>
        </group>
      )}

      {/* 5. SQUIRREL: Carved wooden nut bowl brimming with acorns, hazelnut, walnut & sunflower seeds */}
      {foodProp === 'nuts' && (
        <group>
          <mesh geometry={geos.bowl} scale={[0.96, 0.72, 0.96]} castShadow receiveShadow>
            <meshStandardMaterial color="#92400E" map={woodMap} roughness={0.82} />
          </mesh>
          {[
            [-0.08, 0.085, 0.04, 0.2],
            [0.08, 0.085, -0.04, -0.3],
            [0, 0.095, 0.06, 0.15],
          ].map(([ax, ay, az, rot], i) => (
            <group key={i} position={[ax, ay, az]} rotation={[0.25, rot * 2, rot]}>
              <mesh geometry={geos.sphere} scale={[0.042, 0.056, 0.042]} castShadow>
                <meshStandardMaterial color="#D97706" roughness={0.5} />
              </mesh>
              <mesh geometry={geos.sphere} position={[0, 0.032, 0]} scale={[0.046, 0.026, 0.046]}>
                <meshStandardMaterial color="#5C2D12" map={wovenMap} roughness={0.88} />
              </mesh>
              <mesh geometry={geos.cylinder} position={[0, 0.06, 0]} scale={[0.006, 0.028, 0.006]}>
                <meshStandardMaterial color="#451A03" roughness={0.85} />
              </mesh>
            </group>
          ))}
          {/* Ribbed walnut */}
          <mesh geometry={geos.sphere} position={[-0.06, 0.08, -0.07]} scale={[0.055, 0.042, 0.048]} castShadow>
            <meshStandardMaterial color="#A16207" map={wovenMap} roughness={0.82} />
          </mesh>
        </group>
      )}

      {/* 6. HERBIVORES (Species-accurate Camel, Elephant, Horse & Cow grounded meals!) */}
      {foodProp === 'plants' && animalId === 'camel' && (
        <group>
          <mesh geometry={geos.cylinder} position={[0, 0.018, 0]} scale={[0.3, 0.036, 0.24]} castShadow receiveShadow>
            <meshStandardMaterial color="#E7C27D" map={wovenMap} roughness={0.9} />
          </mesh>
          {/* Prickly pear cactus paddles + magenta fruit */}
          <mesh geometry={geos.cactusPad} position={[-0.07, 0.03, -0.02]} rotation={[0.1, 0.35, -0.25]} scale={0.9} castShadow>
            <meshStandardMaterial color="#16A34A" roughness={0.76} />
          </mesh>
          <mesh geometry={geos.cactusPad} position={[0.07, 0.03, 0.03]} rotation={[-0.05, -0.45, 0.3]} scale={0.82} castShadow>
            <meshStandardMaterial color="#22C55E" roughness={0.76} />
          </mesh>
          <mesh geometry={geos.sphere} position={[-0.09, 0.28, -0.01]} scale={[0.032, 0.042, 0.032]} castShadow>
            <meshStandardMaterial color="#EC4899" roughness={0.55} />
          </mesh>
          <mesh geometry={geos.hayBundle} position={[0.04, 0.09, -0.08]} rotation={[0, 0.3, 0]} scale={[0.8, 0.55, 0.55]} castShadow>
            <meshStandardMaterial color="#EAB308" map={hayMap} roughness={0.92} />
          </mesh>
        </group>
      )}

      {foodProp === 'plants' && animalId === 'horse' && (
        <group>
          <WoodenTrough />
          <mesh geometry={geos.hayBundle} position={[0, 0.14, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#FACC15" map={hayMap} roughness={0.92} />
          </mesh>
          {/* Twine tie bands */}
          <mesh geometry={geos.cylinder} position={[-0.08, 0.14, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.114, 0.014, 0.114]}>
            <meshStandardMaterial color="#92400E" roughness={0.9} />
          </mesh>
          <mesh geometry={geos.cylinder} position={[0.08, 0.14, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.114, 0.014, 0.114]}>
            <meshStandardMaterial color="#92400E" roughness={0.9} />
          </mesh>
          {/* Fresh grass blades peeking out */}
          {[-0.14, 0.0, 0.14].map((gx, i) => (
            <mesh key={i} geometry={geos.leaf} position={[gx, 0.16, 0.09]} rotation={[0.35, i * 0.4, (i - 1) * 0.3]} scale={0.7}>
              <meshStandardMaterial color="#4ADE80" roughness={0.78} />
            </mesh>
          ))}
        </group>
      )}

      {foodProp === 'plants' && animalId === 'cow' && (
        <group>
          <WoodenTrough />
          {[-0.16, -0.05, 0.06, 0.16].map((gx, i) => (
            <mesh
              key={i}
              geometry={geos.leaf}
              position={[gx, 0.08, (i % 2) * 0.05 - 0.025]}
              rotation={[0.28, i * 0.55, (i - 1.5) * 0.25]}
              scale={0.95}
              castShadow
            >
              <meshStandardMaterial color={i % 2 === 0 ? '#22C55E' : '#4ADE80'} roughness={0.76} />
            </mesh>
          ))}
          {/* Sweet yellow dandelion */}
          <mesh geometry={geos.sphere} position={[0.08, 0.19, 0.06]} scale={[0.04, 0.026, 0.04]}>
            <meshStandardMaterial color="#FDE047" roughness={0.55} />
          </mesh>
        </group>
      )}

      {foodProp === 'plants' && animalId !== 'camel' && animalId !== 'horse' && animalId !== 'cow' && (
        <group>
          {/* Fresh acacia/leafy branch bundle resting on natural patch */}
          <mesh geometry={geos.cylinder} position={[0, 0.015, 0]} scale={[0.3, 0.03, 0.24]} receiveShadow>
            <meshStandardMaterial color="#A3E635" roughness={0.9} />
          </mesh>
          <mesh geometry={geos.cylinder} position={[0, 0.06, 0]} rotation={[0, 0.3, Math.PI / 2.2]} scale={[0.022, 0.44, 0.022]} castShadow>
            <meshStandardMaterial color="#78350F" map={woodMap} roughness={0.9} />
          </mesh>
          {[-0.14, -0.04, 0.08, 0.16].map((lx, idx) => (
            <mesh
              key={idx}
              geometry={geos.leaf}
              position={[lx, 0.07 + (idx % 2) * 0.03, (idx % 2) * 0.06 - 0.03]}
              rotation={[0.45, idx * 0.8, (idx - 1.5) * 0.3]}
              scale={0.92}
              castShadow
            >
              <meshStandardMaterial color={idx % 2 === 0 ? '#16A34A' : '#4ADE80'} roughness={0.74} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

export default memo(FoodProp3D);
