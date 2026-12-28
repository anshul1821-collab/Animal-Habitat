import React, { memo, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getGroundTexture } from '../../utils/proceduralTextures';
import {
  AfricanSavannaHabitat,
  ArcticHabitat,
  DesertHabitat,
  ForestHabitat,
  GrasslandFarmHabitat,
  GrasslandHabitat,
  OceanHabitat,
  TropicalForestHabitat,
  WelcomeIslandAccents,
} from './HabitatEnvironments';
import {
  BeehiveHome,
  BurrowHome,
  CowshedHome,
  DenHome,
  HomeActivityEnvironment,
  KennelHome,
  NestHome,
  NoFixedHomeScene,
  StableHome,
  TreeDreyHome,
} from './AnimalHomes';

const CLOUD_GEO_MAIN = new THREE.SphereGeometry(0.62, 14, 10);
const CLOUD_GEO_LEFT = new THREE.SphereGeometry(0.45, 12, 10);
const CLOUD_GEO_RIGHT = new THREE.SphereGeometry(0.48, 12, 10);
const CLOUD_GEO_TOP = new THREE.SphereGeometry(0.42, 12, 10);
const CLOUD_MAT = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.95 });

// Unit-radius pedestal cylinders scaled smoothly across modes without reallocating geometry
const PEDESTAL_GEO_TOP = new THREE.CylinderGeometry(1, 1.03, 0.14, 40);
const PEDESTAL_GEO_TRIM = new THREE.CylinderGeometry(1.03, 1.01, 0.07, 40);
const PEDESTAL_GEO_BASE = new THREE.CylinderGeometry(0.99, 0.84, 0.26, 40);
const NEUTRAL_PEBBLE_GEO = new THREE.SphereGeometry(0.12, 10, 8);

const PEDESTAL_THEMES = {
  welcome: { top: '#A7F3D0', trim: '#FDE68A', base: '#D97736' },
  neutral: { top: '#F5EFE6', trim: '#FDE68A', base: '#D97736' },
  homes: { top: '#A3E635', trim: '#FDE68A', base: '#B45309' },
  'homes-rocks': { top: '#BEF264', trim: '#FDE68A', base: '#C26D2D' },
  'homes-forest': { top: '#86EFAC', trim: '#FDE68A', base: '#78350F' },
  grassland: { top: '#BEF264', trim: '#FDE047', base: '#C26D2D' },
  'african-savanna': { top: '#D9F99D', trim: '#FDE047', base: '#B45309' },
  forest: { top: '#4ADE80', trim: '#BBF7D0', base: '#78350F' },
  'grassland-farm': { top: '#86EFAC', trim: '#FDE68A', base: '#92400E' },
  desert: { top: '#FCD34D', trim: '#FDBA74', base: '#B45309' },
  ocean: { top: '#38BDF8', trim: '#7DD3FC', base: '#0369A1' },
  arctic: { top: '#F0F9FF', trim: '#BAE6FD', base: '#38BDF8' },
  'tropical-forest': { top: '#4ADE80', trim: '#A7F3D0', base: '#854D0E' },
};

const HABITAT_COMPONENTS = {
  grassland: GrasslandHabitat,
  'african-savanna': AfricanSavannaHabitat,
  forest: ForestHabitat,
  'grassland-farm': GrasslandFarmHabitat,
  desert: DesertHabitat,
  ocean: OceanHabitat,
  arctic: ArcticHabitat,
  'tropical-forest': TropicalForestHabitat,
};

const HOME_COMPONENTS = {
  den: DenHome,
  burrow: BurrowHome,
  nest: NestHome,
  beehive: BeehiveHome,
  kennel: KennelHome,
  'no-fixed-home': NoFixedHomeScene,
  stable: StableHome,
  cowshed: CowshedHome,
  'tree-nest': TreeDreyHome,
};

function FluffyCloud({ position = [0, 3, -8], scale = 1, speed = 0.15 }) {
  const cloudRef = useRef();
  const baseX = position[0];

  useFrame(({ clock }) => {
    if (!cloudRef.current) return;
    cloudRef.current.position.x = baseX + Math.sin(clock.getElapsedTime() * speed) * 0.45;
  });

  return (
    <group ref={cloudRef} position={position} scale={scale}>
      <mesh geometry={CLOUD_GEO_MAIN} material={CLOUD_MAT} position={[0, 0, 0]} />
      <mesh geometry={CLOUD_GEO_LEFT} material={CLOUD_MAT} position={[-0.52, -0.1, 0.05]} />
      <mesh geometry={CLOUD_GEO_RIGHT} material={CLOUD_MAT} position={[0.52, -0.08, 0.04]} />
      <mesh geometry={CLOUD_GEO_TOP} material={CLOUD_MAT} position={[0.16, 0.25, -0.04]} />
    </group>
  );
}

/**
 * Renders the 3D stage pedestal, natural environment, and solved habitat / animal home structures.
 */
function HabitatBackdrop({
  isWelcome = false,
  solved = false,
  activity = 'habitats',
  habitatId = null,
  homeId = null,
  environment = 'grassy-meadow',
}) {
  const habitatPopRef = useRef();
  const popScaleRef = useRef(0.01);
  const [burrowRevealed, setBurrowRevealed] = React.useState(false);

  const isHomesPlay = !isWelcome && activity === 'homes';
  const activeHabitat = !isWelcome && activity === 'habitats' && solved && habitatId ? habitatId : null;
  const activeHome = isHomesPlay && solved && homeId ? homeId : null;

  let themeKey = 'neutral';
  if (isWelcome) {
    themeKey = 'welcome';
  } else if (isHomesPlay) {
    if (environment === 'grassy-rocks' || environment === 'savanna-water') themeKey = 'homes-rocks';
    else if (environment === 'forest-woods') themeKey = 'homes-forest';
    else themeKey = 'homes';
  } else if (activeHabitat) {
    themeKey = activeHabitat;
  }

  const theme = PEDESTAL_THEMES[themeKey] || PEDESTAL_THEMES.neutral;
  const radius = isWelcome ? 3.25 : isHomesPlay ? 2.08 : 1.78;
  const activeKey = activeHabitat || activeHome || null;
  const groundMap = getGroundTexture();

  useEffect(() => {
    popScaleRef.current = activeKey ? 0.08 : 0.01;
    setBurrowRevealed(false);
    if (activeHome === 'burrow') {
      const timer = setTimeout(() => {
        setBurrowRevealed(true);
      }, 650);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [activeKey, activeHome]);

  useFrame((_, delta) => {
    if (!habitatPopRef.current || !activeKey) return;
    if (popScaleRef.current >= 0.999) {
      if (habitatPopRef.current.scale.y !== 1) {
        habitatPopRef.current.scale.set(1, 1, 1);
      }
      return;
    }
    popScaleRef.current = THREE.MathUtils.lerp(popScaleRef.current, 1, Math.min(1, delta * 7.5));
    const s = popScaleRef.current;
    habitatPopRef.current.scale.set(0.65 + s * 0.35, s, 0.65 + s * 0.35);
  });

  const SpecificHabitat = activeHabitat ? HABITAT_COMPONENTS[activeHabitat] : null;
  const SpecificHome = activeHome ? HOME_COMPONENTS[activeHome] : null;

  return (
    <group>
      {/* Main Pedestal Top Surface with Subtle Organic Texture */}
      <mesh geometry={PEDESTAL_GEO_TOP} position={[0, -0.07, 0]} scale={[radius, 1, radius]} receiveShadow>
        <meshStandardMaterial color={theme.top} map={groundMap} roughness={0.86} />
      </mesh>

      {/* Soft Trim Ring */}
      <mesh geometry={PEDESTAL_GEO_TRIM} position={[0, -0.145, 0]} scale={[radius, 1, radius]} receiveShadow>
        <meshStandardMaterial color={theme.trim} roughness={0.82} />
      </mesh>

      {/* Storybook Diorama Base */}
      <mesh geometry={PEDESTAL_GEO_BASE} position={[0, -0.29, 0]} scale={[radius, 1, radius]} receiveShadow>
        <meshStandardMaterial color={theme.base} roughness={0.84} />
      </mesh>

      {/* Welcome Island Subtle Ground Accents */}
      {isWelcome && <WelcomeIslandAccents />}

      {/* Activity 2 Natural Environment */}
      {isHomesPlay && <HomeActivityEnvironment envType={environment} />}

      {/* Neutral Subtle Ground Pebbles while Guessing in Activity 1 */}
      {!isWelcome && !isHomesPlay && !activeHabitat && (
        <group>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[-1.12, 0.02, -0.95]} scale={[1.2, 0.65, 1.0]} castShadow receiveShadow>
            <meshStandardMaterial color="#CBD5E1" roughness={0.85} />
          </mesh>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[-0.92, 0.015, -1.12]} scale={[0.67, 0.4, 0.6]} castShadow receiveShadow>
            <meshStandardMaterial color="#94A3B8" roughness={0.85} />
          </mesh>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[1.1, 0.02, -0.92]} scale={[0.92, 0.54, 0.79]} castShadow receiveShadow>
            <meshStandardMaterial color="#CBD5E1" roughness={0.85} />
          </mesh>
        </group>
      )}

      {/* Full 3D Habitat (Activity 1) or 3D Animal Home (Activity 2) Revealed Upon Solving */}
      {(SpecificHabitat || SpecificHome) && (
        <group ref={habitatPopRef} scale={[0.65, 0.08, 0.65]}>
          {SpecificHabitat && <SpecificHabitat />}
          {SpecificHome &&
            (activeHome === 'burrow' ? (
              <BurrowHome revealInterior={burrowRevealed} />
            ) : activeHome === 'den' && environment === 'forest-woods' ? (
              <DenHome variant="forest" />
            ) : (
              <SpecificHome />
            ))}
        </group>
      )}

      {/* Soft Sunlit Clouds High in Background */}
      <FluffyCloud position={[-4.6, 3.6, -8.5]} scale={1.15} speed={0.22} />
      <FluffyCloud position={[4.8, 3.9, -9.2]} scale={1.25} speed={0.18} />
      <FluffyCloud position={[0.4, 4.7, -10.5]} scale={0.95} speed={0.14} />
    </group>
  );
}

export default memo(HabitatBackdrop);
