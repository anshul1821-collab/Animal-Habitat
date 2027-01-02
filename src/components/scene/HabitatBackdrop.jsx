import React, { memo, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getGroundTexture, getStoneTexture } from '../../utils/proceduralTextures';
import {
  AfricanSavannaHabitat,
  ArcticHabitat,
  DesertHabitat,
  ForestHabitat,
  GrasslandFarmHabitat,
  GrasslandHabitat,
  NeutralPanoramaBackdrop,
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
const CLOUD_MAT = new THREE.MeshStandardMaterial({ color: '#FFFDF9', roughness: 0.96 });

// Unit-radius pedestal cylinders scaled smoothly across modes without reallocating geometry
const PEDESTAL_GEO_TOP = new THREE.CylinderGeometry(1, 1.04, 0.14, 42);
const PEDESTAL_GEO_TRIM = new THREE.CylinderGeometry(1.04, 1.01, 0.075, 42);
const PEDESTAL_GEO_BASE = new THREE.CylinderGeometry(0.99, 0.84, 0.28, 42);
const NEUTRAL_PEBBLE_GEO = new THREE.SphereGeometry(0.12, 10, 8);

const PEDESTAL_THEMES = {
  welcome: { top: '#8DD67A', trim: '#E5CFA0', base: '#B56E3E' },
  neutral: { top: '#EFE8DA', trim: '#E8CFA0', base: '#B9723C' },
  homes: { top: '#8BC95E', trim: '#E5CFA0', base: '#9B5A24' },
  'homes-rocks': { top: '#B5BE71', trim: '#E5CFA0', base: '#A86730' },
  'homes-forest': { top: '#6EAA67', trim: '#C9B387', base: '#6E3E1D' },
  grassland: { top: '#C4C268', trim: '#C9A860', base: '#9E6A3B' },
  'grassland-horse': { top: '#7EC462', trim: '#C9B882', base: '#8B6538' },
  'african-savanna': { top: '#CCC16E', trim: '#C4A15A', base: '#9E6A3B' },
  forest: { top: '#5D8C52', trim: '#987E56', base: '#623B1F' },
  'forest-squirrel': { top: '#8F9150', trim: '#B57F47', base: '#6D3F1E' },
  'grassland-farm': { top: '#7AB85C', trim: '#D6B87A', base: '#8A5A2F' },
  desert: { top: '#E9C37A', trim: '#D49A5A', base: '#A65F2D' },
  ocean: { top: '#2489BF', trim: '#4CAFD6', base: '#0C4A6E' },
  arctic: { top: '#DCEBF5', trim: '#9CC7E3', base: '#3B7EA8' },
  'tropical-forest': { top: '#438F4D', trim: '#84A874', base: '#634124' },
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
 * When `fullLandscape` is enabled (homepage / showcase screens), omits the small circular floating
 * pedestal so `WelcomeShowcase` fills the frame with a continuous Wildlife Sanctuary landscape.
 */
function HabitatBackdrop({
  isWelcome = false,
  fullLandscape = false,
  hideClouds = false,
  solved = false,
  activity = 'habitats',
  animalId = null,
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
    if (activeHabitat === 'grassland' && animalId === 'horse') {
      themeKey = 'grassland-horse';
    } else if (activeHabitat === 'forest' && animalId === 'squirrel') {
      themeKey = 'forest-squirrel';
    } else {
      themeKey = activeHabitat;
    }
  }

  const theme = PEDESTAL_THEMES[themeKey] || PEDESTAL_THEMES.neutral;
  const radius = isWelcome ? 3.25 : isHomesPlay ? 2.08 : 1.78;
  const activeKey = activeHabitat || activeHome || null;
  const groundMap = getGroundTexture();
  const stoneMap = getStoneTexture();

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
    if (!habitatPopRef.current || !activeHome) return;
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
      {/* Hide small floating disc when panoramic sanctuary landscape is active */}
      {!fullLandscape && (
        <>
          <mesh geometry={PEDESTAL_GEO_TOP} position={[0, -0.07, 0]} scale={[radius, 1, radius]} receiveShadow>
            <meshStandardMaterial color={theme.top} map={groundMap} roughness={0.86} />
          </mesh>

          <mesh geometry={PEDESTAL_GEO_TRIM} position={[0, -0.145, 0]} scale={[radius, 1, radius]} receiveShadow>
            <meshStandardMaterial color={theme.trim} map={groundMap} roughness={0.82} />
          </mesh>

          <mesh geometry={PEDESTAL_GEO_BASE} position={[0, -0.3, 0]} scale={[radius, 1, radius]} receiveShadow>
            <meshStandardMaterial color={theme.base} map={stoneMap} roughness={0.88} />
          </mesh>
        </>
      )}

      {/* Fallback welcome accents only if a non-landscape showcase renders */}
      {isWelcome && !fullLandscape && <WelcomeIslandAccents />}

      {/* Activity 2 Natural Environment + Grounded Panoramic Horizon */}
      {isHomesPlay && (
        <>
          <NeutralPanoramaBackdrop envType={environment} />
          <HomeActivityEnvironment envType={environment} />
        </>
      )}

      {/* Soft Neutral Panorama when guessing in Activity 1 / Food / Wild-Domestic / Quiz */}
      {!fullLandscape && !isHomesPlay && !activeHabitat && <NeutralPanoramaBackdrop />}

      {/* Neutral Subtle Ground Pebbles while Guessing in Activity 1 */}
      {!isWelcome && !isHomesPlay && !activeHabitat && (
        <group>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[-1.12, 0.02, -0.95]} scale={[1.2, 0.65, 1.0]} castShadow receiveShadow>
            <meshStandardMaterial color="#CBD5E1" map={stoneMap} roughness={0.85} />
          </mesh>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[-0.92, 0.015, -1.12]} scale={[0.67, 0.4, 0.6]} castShadow receiveShadow>
            <meshStandardMaterial color="#94A3B8" map={stoneMap} roughness={0.85} />
          </mesh>
          <mesh geometry={NEUTRAL_PEBBLE_GEO} position={[1.1, 0.02, -0.92]} scale={[0.92, 0.54, 0.79]} castShadow receiveShadow>
            <meshStandardMaterial color="#CBD5E1" map={stoneMap} roughness={0.85} />
          </mesh>
        </group>
      )}

      {/* Full grounded 3D Habitat panorama (keeps continuous horizon floor anchored at y=-0.30!) */}
      {SpecificHabitat && <SpecificHabitat animalId={animalId} />}

      {/* 3D Animal Home pops cheerfully into view upon solving Activity 2 */}
      {SpecificHome && (
        <group ref={habitatPopRef} scale={[0.65, 0.08, 0.65]}>
          {activeHome === 'burrow' ? (
            <BurrowHome revealInterior={burrowRevealed} />
          ) : activeHome === 'den' && environment === 'forest-woods' ? (
            <DenHome variant="forest" />
          ) : (
            <SpecificHome />
          )}
        </group>
      )}

      {/* Soft Sunlit Clouds High in Sky (hidden underwater in Ocean habitat or when bespoke clouds render) */}
      {activeHabitat !== 'ocean' && !hideClouds && (
        <>
          <FluffyCloud position={[-5.2, 3.8, -11.2]} scale={1.32} speed={0.2} />
          <FluffyCloud position={[5.4, 4.1, -11.8]} scale={1.4} speed={0.16} />
          <FluffyCloud position={[0.4, 4.85, -12.6]} scale={1.08} speed={0.12} />
        </>
      )}
    </group>
  );
}

export default memo(HabitatBackdrop);
