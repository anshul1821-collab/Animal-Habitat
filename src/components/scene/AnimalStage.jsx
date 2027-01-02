import React, { Suspense, memo, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import AnimalModel from '../animals/AnimalModel';
import { disposeSmileGeometries } from '../animals/AnimalParts';
import { disposeCachedTextures } from '../../utils/proceduralTextures';
import HabitatBackdrop from './HabitatBackdrop';
import WelcomeShowcase from './WelcomeShowcase';
import AdventureMap3D from './AdventureMap3D';
import CelebrationParticles from './CelebrationParticles';
import FoodProp3D from './FoodProp3D';

const SHOWCASE_MODES = new Set(['home', 'homes-intro', 'activities', 'progress', 'complete', 'champion']);

const FOG_COLORS = {
  showcase: '#DCF0FA',
  grassland: '#E5F7CA',
  'grassland-farm': '#DCFCE7',
  'african-savanna': '#FEF3C7',
  forest: '#DCFCE7',
  desert: '#FBE2B4',
  ocean: '#7DD3FC',
  arctic: '#E0F2FE',
  'tropical-forest': '#CCF5E1',
};

function getDevicePerformanceProfile(viewportWidth) {
  if (typeof window === 'undefined') {
    return { dpr: [1, 1.5], shadowMapSize: 1024 };
  }
  const narrow = viewportWidth <= 900 || Math.min(window.innerWidth, window.innerHeight) <= 600;
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;
  const lowMem =
    typeof navigator !== 'undefined' &&
    typeof navigator.deviceMemory === 'number' &&
    navigator.deviceMemory <= 4;
  const constrained = Boolean(narrow || lowCores || lowMem);
  return {
    dpr: constrained ? [1, 1.25] : [1, 1.5],
    shadowMapSize: constrained ? 512 : 1024,
  };
}

function minDistanceForHorizontalSpan(halfWidth, aspect, fovDeg) {
  const halfTan = Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
  return halfWidth / Math.max(0.14, aspect * halfTan);
}

/**
 * Smoothly adapts FOV, camera position, and OrbitControls target for desktop,
 * tablet, portrait phone, and landscape phone viewports without cutting off animals.
 */
function CameraController({ mode, activity, animal, solved, controlsRef }) {
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3(0, 1.55, 4.5));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.56, 0));
  const isTransitioning = useRef(true);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return undefined;
    const handleUserDragStart = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener('start', handleUserDragStart);
    return () => {
      controls.removeEventListener('start', handleUserDragStart);
    };
  }, [controlsRef]);

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const isPortraitPhone = aspect < 0.72;
    const isPortraitTablet = aspect >= 0.72 && aspect < 1.05;
    const targetFov = isPortraitPhone ? 48 : isPortraitTablet ? 44 : 40;

    if (Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    const shortBoost = size.height < 640 ? (640 - size.height) * 0.0052 : 0;
    const mobileTargetShiftY = isPortraitPhone ? -0.08 : 0;

    if (mode === 'home') {
      const spanDist = minDistanceForHorizontalSpan(2.92, aspect, targetFov) + 0.35;
      const dist = Math.max(7.25, spanDist) + shortBoost;
      desiredPos.current.set(0, isPortraitPhone ? 1.92 : 2.02, dist);
      desiredTarget.current.set(0, 0.78 + (isPortraitPhone ? -0.22 : 0), 0);
    } else if (mode === 'activities') {
      const isPortraitMap = aspect < 0.85;
      const mapFov = isPortraitMap ? (aspect < 0.6 ? 48 : 44) : 38;
      if (Math.abs(camera.fov - mapFov) > 0.1) {
        camera.fov = mapFov;
        camera.updateProjectionMatrix();
      }
      if (isPortraitMap) {
        const spanX = minDistanceForHorizontalSpan(2.96, aspect, mapFov);
        const halfTanV = Math.tan(THREE.MathUtils.degToRad(mapFov * 0.5));
        const spanV = 4.65 / (halfTanV * 0.78);
        const dist = Math.max(12.2, spanX, spanV * 0.76);
        desiredPos.current.set(0, dist * 0.72, dist * 0.68);
        desiredTarget.current.set(0, 0.08, 0.22);
      } else {
        const spanX = minDistanceForHorizontalSpan(5.45, aspect, mapFov);
        const halfTanV = Math.tan(THREE.MathUtils.degToRad(mapFov * 0.5));
        const spanV = 3.55 / (halfTanV * 0.57);
        const isShortLand = size.height < 520;
        const dist = Math.max(10.8, spanX, spanV * 0.64) + (isShortLand ? 1.8 : 0);
        desiredPos.current.set(0, dist * 0.57, dist * 0.82);
        desiredTarget.current.set(0, 0.12, isShortLand ? -0.38 : 0.02);
      }
    } else if (mode === 'homes-intro' || mode === 'progress') {
      const spanDist = minDistanceForHorizontalSpan(2.35, aspect, targetFov) + 0.55;
      const dist = Math.max(7.6, spanDist) + shortBoost;
      desiredPos.current.set(0, 2.32, dist);
      desiredTarget.current.set(0, 0.68 + mobileTargetShiftY, 0);
    } else if (mode === 'discover') {
      const baseDist = (animal?.cameraDistance || 4.9) + 0.55;
      const spanDist = minDistanceForHorizontalSpan(1.4, aspect, targetFov) + 0.35;
      const dist = Math.max(baseDist, spanDist) + shortBoost;
      const height = (animal?.cameraHeight || 1.65) + 0.12;
      const targetY = (animal?.targetY || 0.72) - 0.28 + mobileTargetShiftY * 0.6;
      desiredPos.current.set(0, height, dist);
      desiredTarget.current.set(0, targetY, 0);
    } else if (mode === 'complete' || mode === 'champion') {
      const spanDist = minDistanceForHorizontalSpan(2.25, aspect, targetFov) + 0.5;
      const dist = Math.max(7.2, spanDist) + shortBoost;
      desiredPos.current.set(0, 2.28, dist);
      desiredTarget.current.set(0, 0.66 + mobileTargetShiftY, 0);
    } else if (activity === 'homes') {
      const baseDist = solved ? animal?.solvedCameraDistance || 5.75 : animal?.cameraDistance || 4.65;
      const reqSpan = solved ? 1.52 : 1.18;
      const spanDist = minDistanceForHorizontalSpan(reqSpan, aspect, targetFov) + 0.35;
      const dist = Math.max(baseDist, spanDist) + shortBoost;
      const baseHeight = solved ? animal?.solvedCameraHeight || 1.8 : animal?.cameraHeight || 1.6;
      const targetX = solved ? (isPortraitPhone ? 0.18 : 0.25) : -0.1;
      const targetY = (animal?.targetY || 0.65) - (solved ? 0.14 : 0.12) + mobileTargetShiftY * 0.5;
      desiredPos.current.set(targetX * 0.4, baseHeight, dist);
      desiredTarget.current.set(targetX, targetY, 0);
    } else {
      const solvedZoomOut = solved && activity === 'habitats' ? 0.55 : solved && activity === 'food' ? 0.25 : 0;
      const baseDist = (animal?.cameraDistance || 4.9) + solvedZoomOut;
      const reqSpan = solved && activity === 'habitats' ? 1.44 : 1.2;
      const spanDist = minDistanceForHorizontalSpan(reqSpan, aspect, targetFov) + 0.35;
      const dist = Math.max(baseDist, spanDist) + shortBoost;
      const height = (animal?.cameraHeight || 1.65) + (solved ? 0.12 : 0);
      const targetY = (animal?.targetY || 0.72) - (solved ? 0.2 : 0.14) + mobileTargetShiftY * 0.5;
      desiredPos.current.set(0, height, dist);
      desiredTarget.current.set(0, targetY, 0);
    }
    isTransitioning.current = true;
  }, [mode, activity, animal, solved, size.width, size.height, camera]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;
    const factor = Math.min(1, delta * 5.2);
    camera.position.lerp(desiredPos.current, factor);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, factor);
      controlsRef.current.update();
    } else {
      camera.lookAt(desiredTarget.current);
    }

    const posDone = camera.position.distanceTo(desiredPos.current) < 0.025;
    const targetDone =
      !controlsRef.current || controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025;
    if (posDone && targetDone) {
      camera.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      isTransitioning.current = false;
    }
  });

  return null;
}

function AnimalStage({
  mode = 'home',
  activity = 'habitats',
  animal = null,
  mood = 'idle',
  solved = false,
  mapStats = null,
  mapHoveredId = null,
  onMapHover = null,
  onMapSelect = null,
  mapAnchorsRef = null,
}) {
  const controlsRef = useRef();
  const isShowcase = SHOWCASE_MODES.has(mode);
  const perf = useMemo(
    () => getDevicePerformanceProfile(typeof window !== 'undefined' ? window.innerWidth : 1280),
    []
  );

  const fogColor = isShowcase
    ? FOG_COLORS.showcase
    : solved && activity === 'habitats' && animal?.correctHabitat
    ? FOG_COLORS[animal.correctHabitat] || FOG_COLORS.showcase
    : FOG_COLORS.showcase;

  const shadowBound = mode === 'activities' ? 6.0 : isShowcase ? 4.2 : 2.5;
  const contextCleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      if (contextCleanupRef.current) {
        contextCleanupRef.current();
        contextCleanupRef.current = null;
      }
      disposeCachedTextures();
      disposeSmileGeometries();
    };
  }, []);

  return (
    <div className="stage-canvas-wrap" aria-hidden="true">
      <Canvas
        shadows
        dpr={perf.dpr}
        camera={{ position: [0, 2.32, 7.6], fov: 40, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.02,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          const onLost = (e) => {
            e.preventDefault();
          };
          dom.addEventListener('webglcontextlost', onLost, false);
          contextCleanupRef.current = () => {
            dom.removeEventListener('webglcontextlost', onLost, false);
          };
        }}
      >
        <Suspense fallback={null}>
          {/* Gentle aerial-perspective haze for landscape depth */}
          <fog
            attach="fog"
            args={[
              fogColor,
              mode === 'home' ? 18 : mode === 'activities' ? 17 : isShowcase ? 12.5 : 11.5,
              mode === 'home' ? 44 : mode === 'activities' ? 42 : isShowcase ? 30 : 28,
            ]}
          />

          {/* Natural Balanced 3-Point Lighting + Dynamic Shadow Frustum */}
          <hemisphereLight args={['#FFFDF8', '#98C7DC', 0.96]} />
          <directionalLight
            key={isShowcase ? 'shadow-wide' : 'shadow-tight'}
            position={[4.6, 7.4, 5.2]}
            intensity={1.56}
            color="#FFF4E0"
            castShadow
            shadow-mapSize={[perf.shadowMapSize, perf.shadowMapSize]}
            shadow-camera-near={1}
            shadow-camera-far={22}
            shadow-camera-left={-shadowBound}
            shadow-camera-right={shadowBound}
            shadow-camera-top={shadowBound}
            shadow-camera-bottom={-shadowBound}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-4.8, 3.8, 2.8]} intensity={0.64} color="#DCEEFF" />
          <pointLight position={[0, 3.6, -4.5]} intensity={0.78} color="#FDE68A" />

          <CameraController
            mode={mode}
            activity={activity}
            animal={animal}
            solved={solved}
            controlsRef={controlsRef}
          />

          <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            minPolarAngle={mode === 'activities' ? Math.PI / 5.4 : Math.PI / 3.4}
            maxPolarAngle={mode === 'activities' ? Math.PI / 2.5 : Math.PI / 2.2}
            minAzimuthAngle={
              mode === 'play' || mode === 'discover'
                ? -Math.PI / 2.4
                : mode === 'activities'
                ? -Math.PI / 20
                : -Math.PI / 7
            }
            maxAzimuthAngle={
              mode === 'play' || mode === 'discover'
                ? Math.PI / 2.4
                : mode === 'activities'
                ? Math.PI / 20
                : Math.PI / 7
            }
          />

          <HabitatBackdrop
            isWelcome={isShowcase}
            fullLandscape={isShowcase}
            hideClouds={mode === 'home' || mode === 'activities'}
            solved={solved}
            activity={activity}
            animalId={animal?.id || null}
            habitatId={animal?.correctHabitat || null}
            homeId={animal?.correctHome || null}
            environment={animal?.environment || 'grassy-meadow'}
          />

          {mode === 'activities' ? (
            <AdventureMap3D
              stats={mapStats}
              hoveredId={mapHoveredId}
              onHoverId={onMapHover || (() => {})}
              onSelectId={onMapSelect || (() => {})}
              anchorsRef={mapAnchorsRef}
            />
          ) : isShowcase ? (
            <group>
              <WelcomeShowcase activity={mode === 'homes-intro' ? 'homes' : activity} />
              {(mode === 'complete' || mode === 'champion') && <CelebrationParticles active />}
            </group>
          ) : (
            animal && (
              <group>
                <AnimalModel
                  animalId={animal.id}
                  mood={mood}
                  baseRotationY={0.34}
                  activity={activity}
                  solved={solved}
                />
                {activity === 'food' && (
                  <FoodProp3D
                    active={solved}
                    foodProp={animal.foodProp || 'plants'}
                    animalId={animal.id}
                  />
                )}
                <CelebrationParticles active={mood === 'happy'} />
              </group>
            )
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}

export default memo(AnimalStage);
