import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSculptedLathe, createTaperedTube, createTeardropTuft } from '../../utils/geometryHelpers';

let cachedFoodGeos = null;
function getFoodGeometries() {
  if (cachedFoodGeos) return cachedFoodGeos;

  const sphere = new THREE.SphereGeometry(1, 14, 12);
  const cylinder = new THREE.CylinderGeometry(0.14, 0.14, 0.09, 18);
  const plate = new THREE.CylinderGeometry(0.24, 0.26, 0.04, 20);
  const fishTail = new THREE.ConeGeometry(0.1, 0.14, 4);
  const leaf = createTeardropTuft(0.08, 0.28, 0.4);
  const fishBody = createSculptedLathe(
    [
      [0.0, -0.22],
      [0.08, -0.14],
      [0.11, 0.0],
      [0.08, 0.14],
      [0.0, 0.2],
    ],
    { radialSegments: 16, curveSamples: 14, scaleX: 0.72, scaleZ: 1.0 }
  );
  fishBody.rotateX(Math.PI / 2);

  const banana = createTaperedTube(
    [
      [-0.12, 0.02, 0],
      [-0.04, -0.04, 0.02],
      [0.06, -0.03, 0.02],
      [0.14, 0.04, 0],
    ],
    { startRadius: 0.022, endRadius: 0.024, tubularSegments: 14, radialSegments: 8 }
  );

  const boneShaft = new THREE.CylinderGeometry(0.028, 0.028, 0.22, 10);
  boneShaft.rotateZ(Math.PI / 2);

  cachedFoodGeos = { sphere, cylinder, plate, fishTail, leaf, fishBody, banana, boneShaft };
  return cachedFoodGeos;
}

const FOOD_POSITIONS_BY_ANIMAL = {
  lion: [0.22, 0.04, 0.76],
  camel: [0.2, 0.88, 0.92],
  dolphin: [0.16, 0.56, 0.82],
  'polar-bear': [0.22, 0.05, 0.76],
  monkey: [0.18, 0.46, 0.54],
  elephant: [0.24, 0.42, 0.96],
  fox: [0.18, 0.04, 0.68],
  horse: [0.2, 0.82, 0.88],
  cow: [0.2, 0.48, 0.86],
  squirrel: [0.16, 0.34, 0.48],
};

/**
 * Lightweight animated 3D food prop shown when the child answers correctly in the Feeding Activity.
 */
export default function FoodProp3D({ active = false, foodProp = 'plants', animalId = 'lion' }) {
  const propRef = useRef();
  const popRef = useRef(0.05);
  const geos = getFoodGeometries();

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
    const nibbleBounce = 1 + Math.sin(t * 10) * 0.06;
    const s = popRef.current * nibbleBounce;
    propRef.current.scale.set(s, s, s);
    propRef.current.rotation.y = Math.sin(t * 2.2) * 0.25;
  });

  if (!active) return null;

  const basePos = FOOD_POSITIONS_BY_ANIMAL[animalId] || [0.2, 0.1, 0.74];
  const showGroundPlate = basePos[1] <= 0.08;

  return (
    <group ref={propRef} position={basePos}>
      {/* Ground Plate Pad shown only for ground-level treats so elevated treats never float with a plate */}
      {showGroundPlate && (
        <mesh geometry={geos.plate} position={[0, -0.02, 0]} receiveShadow>
          <meshStandardMaterial color="#FEF3C7" roughness={0.85} />
        </mesh>
      )}

      {foodProp === 'meat' && (
        <group position={[0, 0.06, 0]} rotation={[0.1, 0.4, 0]}>
          <mesh geometry={geos.boneShaft} castShadow>
            <meshStandardMaterial color="#FFFBEB" roughness={0.6} />
          </mesh>
          <mesh geometry={geos.sphere} position={[-0.12, 0.02, 0]} scale={0.036}>
            <meshStandardMaterial color="#FFFBEB" roughness={0.6} />
          </mesh>
          <mesh geometry={geos.sphere} position={[-0.12, -0.02, 0]} scale={0.036}>
            <meshStandardMaterial color="#FFFBEB" roughness={0.6} />
          </mesh>
          <mesh geometry={geos.sphere} position={[0.04, 0, 0]} scale={[0.13, 0.09, 0.1]} castShadow>
            <meshStandardMaterial color="#EF4444" roughness={0.55} />
          </mesh>
          <mesh geometry={geos.sphere} position={[0.04, 0.01, 0.02]} scale={[0.06, 0.045, 0.088]}>
            <meshStandardMaterial color="#FCA5A5" roughness={0.6} />
          </mesh>
        </group>
      )}

      {foodProp === 'fish' && (
        <group position={[0, 0.08, 0]} rotation={[0.1, -0.45, 0.1]}>
          <mesh geometry={geos.fishBody} castShadow>
            <meshStandardMaterial color="#38BDF8" roughness={0.3} metalness={0.1} />
          </mesh>
          <mesh
            geometry={geos.fishTail}
            position={[0, 0, -0.22]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[0.7, 1, 0.4]}
            castShadow
          >
            <meshStandardMaterial color="#0284C7" roughness={0.35} />
          </mesh>
          <mesh geometry={geos.sphere} position={[0.05, 0.03, 0.11]} scale={0.018}>
            <meshStandardMaterial color="#0F172A" />
          </mesh>
        </group>
      )}

      {foodProp === 'fruit' && (
        <group position={[0, 0.06, 0]}>
          <mesh geometry={geos.sphere} position={[-0.07, 0.04, 0]} scale={0.09} castShadow>
            <meshStandardMaterial color="#F43F5E" roughness={0.45} />
          </mesh>
          <mesh geometry={geos.leaf} position={[-0.07, 0.11, 0]} rotation={[0.2, 0, -0.5]} scale={0.35}>
            <meshStandardMaterial color="#22C55E" roughness={0.7} />
          </mesh>
          <mesh geometry={geos.banana} position={[0.07, 0.05, 0.03]} rotation={[0.2, 0.3, -0.2]} castShadow>
            <meshStandardMaterial color="#FACC15" roughness={0.5} />
          </mesh>
        </group>
      )}

      {foodProp === 'mixed-forest' && (
        <group position={[0, 0.05, 0]}>
          {[
            [-0.06, 0.04, 0.02, '#F43F5E'],
            [0.06, 0.05, -0.02, '#8B5CF6'],
            [0, 0.06, 0.06, '#FB7185'],
          ].map(([x, y, z, c], i) => (
            <mesh key={i} geometry={geos.sphere} position={[x, y, z]} scale={0.055} castShadow>
              <meshStandardMaterial color={c} roughness={0.45} />
            </mesh>
          ))}
          <mesh geometry={geos.leaf} position={[0.08, 0.02, 0.05]} rotation={[0.7, 0.3, -0.5]} scale={0.6}>
            <meshStandardMaterial color="#22C55E" roughness={0.72} />
          </mesh>
        </group>
      )}

      {foodProp === 'nuts' && (
        <group position={[0, 0.05, 0]}>
          {[
            [-0.07, 0.04, 0.02],
            [0.07, 0.04, -0.02],
            [0, 0.05, 0.07],
          ].map(([x, y, z], i) => (
            <group key={i} position={[x, y, z]} rotation={[0.2 * i, 0.3 * i, 0.15]}>
              <mesh geometry={geos.sphere} scale={[0.048, 0.06, 0.048]} castShadow>
                <meshStandardMaterial color="#D97706" roughness={0.6} />
              </mesh>
              <mesh geometry={geos.sphere} position={[0, 0.036, 0]} scale={[0.052, 0.028, 0.052]}>
                <meshStandardMaterial color="#78350F" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {foodProp === 'plants' && (
        <group position={[0, 0.02, 0]}>
          {[-0.6, -0.2, 0.2, 0.6].map((rot, idx) => (
            <mesh
              key={idx}
              geometry={geos.leaf}
              position={[rot * 0.08, 0, (idx % 2) * 0.04 - 0.02]}
              rotation={[0.2, rot, rot * 0.5]}
              scale={0.85}
              castShadow
            >
              <meshStandardMaterial color={idx % 2 === 0 ? '#22C55E' : '#84CC16'} roughness={0.75} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
