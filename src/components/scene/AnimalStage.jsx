import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import AnimalModel from '../animals/AnimalModel';
import { disposeSmileGeometries } from '../animals/AnimalParts';
import { disposeCachedTextures } from '../../utils/proceduralTextures';
import HabitatBackdrop from './HabitatBackdrop';
import WelcomeShowcase from './WelcomeShowcase';
import CelebrationParticles from './CelebrationParticles';
import FoodProp3D from './FoodProp3D';

const SHOWCASE_MODES = new Set(['home', 'homes-intro', 'activities', 'progress', 'complete', 'champion']);

/**
 * Smoothly positions camera and OrbitControls target whenever screen mode, animal,
 * activity, or solved state changes, while immediately yielding on user drag.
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
    const narrowBoost = aspect < 1.15 ? (1.15 - aspect) * 3.3 : 0;
    const shortBoost = size.height < 760 ? (760 - size.height) * 0.0052 : 0;
    const distanceBoost = narrowBoost + shortBoost;

    if (mode === 'home' || mode === 'homes-intro' || mode === 'activities' || mode === 'progress') {
      desiredPos.current.set(0, 2.55, 7.6 + distanceBoost * 1.45);
      desiredTarget.current.set(0, 0.52, 0);
    } else if (mode === 'discover') {
      const dist = (animal?.cameraDistance || 4.9) + distanceBoost + 0.55;
      const height = (animal?.cameraHeight || 1.65) + 0.12;
      const targetY = (animal?.targetY || 0.72) - 0.28;
      desiredPos.current.set(0, height, dist);
      desiredTarget.current.set(0, targetY, 0);
    } else if (mode === 'complete' || mode === 'champion') {
      desiredPos.current.set(0, 2.45, 7.2 + distanceBoost * 1.3);
      desiredTarget.current.set(0, 0.55, 0);
    } else if (activity === 'homes') {
      const baseDist = solved ? animal?.solvedCameraDistance || 5.75 : animal?.cameraDistance || 4.65;
      const baseHeight = solved ? animal?.solvedCameraHeight || 1.8 : animal?.cameraHeight || 1.6;
      const targetX = solved ? 0.25 : -0.1;
      const targetY = (animal?.targetY || 0.65) - (solved ? 0.14 : 0.12);
      desiredPos.current.set(targetX * 0.4, baseHeight, baseDist + distanceBoost);
      desiredTarget.current.set(targetX, targetY, 0);
    } else {
      const solvedZoomOut = solved && activity === 'habitats' ? 0.55 : solved && activity === 'food' ? 0.25 : 0;
      const dist = (animal?.cameraDistance || 4.9) + distanceBoost + solvedZoomOut;
      const height = (animal?.cameraHeight || 1.65) + (solved ? 0.12 : 0);
      const targetY = (animal?.targetY || 0.72) - (solved ? 0.2 : 0.14);
      desiredPos.current.set(0, height, dist);
      desiredTarget.current.set(0, targetY, 0);
    }
    isTransitioning.current = true;
  }, [mode, activity, animal, solved, size.width, size.height]);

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

export default function AnimalStage({
  mode = 'home',
  activity = 'habitats',
  animal = null,
  mood = 'idle',
  solved = false,
}) {
  const controlsRef = useRef();
  const isShowcase = SHOWCASE_MODES.has(mode);

  useEffect(() => {
    return () => {
      disposeCachedTextures();
      disposeSmileGeometries();
    };
  }, []);

  return (
    <div className="stage-canvas-wrap" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.55, 7.6], fov: 40, near: 0.1, far: 55 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Suspense fallback={null}>
          {/* Balanced Storybook 3-Point Lighting + Focused Shadow Frustum */}
          <hemisphereLight args={['#FFFDF7', '#BAE6FD', 0.98]} />
          <directionalLight
            position={[4.2, 7.2, 5.0]}
            intensity={1.65}
            color="#FFF8EB"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={1}
            shadow-camera-far={18}
            shadow-camera-left={-3.2}
            shadow-camera-right={3.2}
            shadow-camera-top={3.2}
            shadow-camera-bottom={-3.2}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-4.5, 3.5, 2.5]} intensity={0.68} color="#DCEEFF" />
          <pointLight position={[0, 3.4, -4]} intensity={0.75} color="#FDE68A" />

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
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.18}
            minAzimuthAngle={mode === 'play' || mode === 'discover' ? -Math.PI / 2.4 : -Math.PI / 5}
            maxAzimuthAngle={mode === 'play' || mode === 'discover' ? Math.PI / 2.4 : Math.PI / 5}
          />

          <HabitatBackdrop
            isWelcome={isShowcase}
            solved={solved}
            activity={activity}
            habitatId={animal?.correctHabitat || null}
            homeId={animal?.correctHome || null}
            environment={animal?.environment || 'grassy-meadow'}
          />

          {isShowcase ? (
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
