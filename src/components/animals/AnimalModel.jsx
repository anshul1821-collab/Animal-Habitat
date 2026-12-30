import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import LionModel from './LionModel';
import CamelModel from './CamelModel';
import DolphinModel from './DolphinModel';
import PolarBearModel from './PolarBearModel';
import MonkeyModel from './MonkeyModel';
import RabbitModel from './RabbitModel';
import BirdModel from './BirdModel';
import BeeModel from './BeeModel';
import DogModel from './DogModel';
import ElephantModel from './ElephantModel';
import FoxModel from './FoxModel';
import HorseModel from './HorseModel';
import CowModel from './CowModel';
import SquirrelModel from './SquirrelModel';

const MODEL_COMPONENTS = {
  lion: LionModel,
  camel: CamelModel,
  dolphin: DolphinModel,
  'polar-bear': PolarBearModel,
  monkey: MonkeyModel,
  rabbit: RabbitModel,
  bird: BirdModel,
  bee: BeeModel,
  dog: DogModel,
  elephant: ElephantModel,
  fox: FoxModel,
  horse: HorseModel,
  cow: CowModel,
  squirrel: SquirrelModel,
};

const HOME_START_SCALE = {
  lion: 0.78,
  rabbit: 0.74,
  bird: 0.88,
  bee: 0.88,
  dog: 0.72,
  elephant: 0.72,
  fox: 0.78,
  horse: 0.65,
  cow: 0.72,
  squirrel: 0.86,
};

const HOME_START_X = {
  lion: -0.2,
  fox: -0.2,
  rabbit: -0.28,
  elephant: -0.18,
  horse: -0.24,
  cow: -0.24,
  dog: -0.22,
  bird: -0.18,
  bee: -0.18,
  squirrel: -0.18,
};

/**
 * Computes smooth collision-free center-line entry/exit poses for all 10 animals
 * in Find the Animal's Home mode.
 */
function sampleHomeEntryPose(animalId, progress, baseRotY) {
  const startScale = HOME_START_SCALE[animalId] || 0.82;
  const startX = HOME_START_X[animalId] ?? -0.18;
  const p = THREE.MathUtils.clamp(progress, 0, 1);

  if (animalId === 'lion' || animalId === 'fox') {
    const doorway = [0.56, 0, 0.09];
    const interior = [0.68, 0, -0.14];
    if (p < 0.48) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.48);
      return {
        pos: [THREE.MathUtils.lerp(startX, doorway[0], u), 0, THREE.MathUtils.lerp(0.16, doorway[2], u)],
        rotY: THREE.MathUtils.lerp(baseRotY, 1.5, Math.min(1, u * 2.2)),
        scale: startScale,
        isMoving: true,
      };
    }
    if (p < 0.82) {
      const u = THREE.MathUtils.smoothstep(p, 0.48, 0.82);
      return {
        pos: [
          THREE.MathUtils.lerp(doorway[0], interior[0], u),
          0,
          THREE.MathUtils.lerp(doorway[2], interior[2], u),
        ],
        rotY: THREE.MathUtils.lerp(1.5, 2.35, u),
        scale: startScale,
        isMoving: true,
      };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.82, 1);
    return {
      pos: interior,
      rotY: THREE.MathUtils.lerp(2.35, -0.35, u2),
      scale: startScale,
      isMoving: false,
    };
  }

  if (animalId === 'elephant') {
    if (p < 0.78) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.78);
      const x = THREE.MathUtils.lerp(startX, 0.16, u);
      const z = THREE.MathUtils.lerp(0.16, 0.12, u) + Math.sin(u * Math.PI) * 0.08;
      const rotY = THREE.MathUtils.lerp(baseRotY, 0.65, Math.sin(u * Math.PI));
      return { pos: [x, 0, z], rotY, scale: startScale, isMoving: true };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.78, 1);
    return {
      pos: [0.16, 0, 0.12],
      rotY: THREE.MathUtils.lerp(0.34, 0.18, u2),
      scale: startScale,
      isMoving: false,
    };
  }

  if (animalId === 'horse' || animalId === 'cow' || animalId === 'dog') {
    const doorway =
      animalId === 'horse'
        ? [0.51, 0, 0.35]
        : animalId === 'cow'
        ? [0.52, 0, 0.32]
        : [0.53, 0, 0.31];
    const interior = animalId === 'dog' ? [0.74, 0.08, -0.14] : [0.74, 0.06, -0.14];
    const finalRot = animalId === 'dog' ? -0.38 : -0.36;

    if (p < 0.45) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.45);
      return {
        pos: [
          THREE.MathUtils.lerp(startX, doorway[0], u),
          0,
          THREE.MathUtils.lerp(0.22, doorway[2], u),
        ],
        rotY: THREE.MathUtils.lerp(baseRotY, 1.38, Math.min(1, u * 2.4)),
        scale: startScale,
        isMoving: true,
      };
    }
    if (p < 0.84) {
      const u = THREE.MathUtils.smoothstep(p, 0.45, 0.84);
      return {
        pos: [
          THREE.MathUtils.lerp(doorway[0], interior[0], u),
          THREE.MathUtils.lerp(0, interior[1], u),
          THREE.MathUtils.lerp(doorway[2], interior[2], u),
        ],
        rotY: THREE.MathUtils.lerp(1.38, 2.4, u),
        scale: startScale,
        isMoving: true,
      };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.84, 1);
    return {
      pos: interior,
      rotY: THREE.MathUtils.lerp(2.4, finalRot, u2),
      scale: startScale,
      isMoving: false,
    };
  }

  if (animalId === 'rabbit') {
    const tunnelMouth = [0.04, 0.04, -0.12];
    const chamber = [0.72, 0.05, -0.08];
    if (p < 0.42) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.42);
      return {
        pos: [
          THREE.MathUtils.lerp(startX, tunnelMouth[0], u),
          THREE.MathUtils.lerp(0, tunnelMouth[1], u),
          THREE.MathUtils.lerp(0.14, tunnelMouth[2], u),
        ],
        rotY: THREE.MathUtils.lerp(baseRotY, 1.95, Math.min(1, u * 2.5)),
        scale: startScale,
        isMoving: true,
      };
    }
    if (p < 0.85) {
      const u = THREE.MathUtils.smoothstep(p, 0.42, 0.85);
      return {
        pos: [
          THREE.MathUtils.lerp(tunnelMouth[0], chamber[0], u),
          THREE.MathUtils.lerp(tunnelMouth[1], chamber[1], u),
          THREE.MathUtils.lerp(tunnelMouth[2], chamber[2], u),
        ],
        rotY: THREE.MathUtils.lerp(1.95, 1.48, u),
        scale: startScale,
        isMoving: true,
      };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.85, 1);
    return {
      pos: chamber,
      rotY: THREE.MathUtils.lerp(1.48, -0.22, u2),
      scale: startScale,
      isMoving: false,
    };
  }

  if (animalId === 'bird' || animalId === 'squirrel') {
    const endY = animalId === 'squirrel' ? 0.9 : 0.88;
    const endScale = animalId === 'squirrel' ? 0.74 : 0.78;
    const endPos = [0.59, endY, -0.135];
    if (p < 0.85) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.85);
      const x = THREE.MathUtils.lerp(startX, endPos[0], u);
      const z = THREE.MathUtils.lerp(0.16, endPos[2], u) + Math.sin(u * Math.PI) * 0.16;
      const y = THREE.MathUtils.lerp(0, endPos[1], u) + Math.sin(u * Math.PI) * 0.5;
      const rotY = THREE.MathUtils.lerp(baseRotY, 1.15, Math.sin(u * Math.PI));
      const scale = THREE.MathUtils.lerp(startScale, endScale, u);
      return { pos: [x, y, z], rotY, scale, isMoving: true };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.85, 1);
    return {
      pos: endPos,
      rotY: THREE.MathUtils.lerp(0.32, -0.24, u2),
      scale: endScale,
      isMoving: false,
    };
  }

  if (animalId === 'bee') {
    const endPos = [0.35, 0.18, 0.1];
    if (p < 0.85) {
      const u = THREE.MathUtils.smoothstep(p, 0, 0.85);
      const x = THREE.MathUtils.lerp(startX, endPos[0], u);
      const y = THREE.MathUtils.lerp(0, endPos[1], u) + Math.sin(u * Math.PI * 2) * 0.11;
      const z = THREE.MathUtils.lerp(0.16, endPos[2], u) + Math.sin(u * Math.PI) * 0.14;
      const rotY = THREE.MathUtils.lerp(baseRotY, 1.15, Math.sin(u * Math.PI));
      const scale = THREE.MathUtils.lerp(startScale, 0.76, u);
      return { pos: [x, y, z], rotY, scale, isMoving: true };
    }
    const u2 = THREE.MathUtils.smoothstep(p, 0.85, 1);
    return {
      pos: endPos,
      rotY: THREE.MathUtils.lerp(0.32, -0.28, u2),
      scale: 0.76,
      isMoving: false,
    };
  }

  return { pos: [0, 0, 0], rotY: baseRotY, scale: startScale, isMoving: false };
}

/**
 * Renders the selected 3D animal with a springy entrance pop-in and, in Animal Homes mode,
 * smooth entry and exit animations between starting position and home shelter.
 */
export default function AnimalModel({
  animalId,
  mood = 'idle',
  baseRotationY = 0.32,
  activity = 'habitats',
  solved = false,
}) {
  const entranceRef = useRef();
  const scaleProgress = useRef(0.05);
  const homeProgressRef = useRef(0);
  const actionStateRef = useRef('default');
  const [actionState, setActionState] = useState('default');

  useEffect(() => {
    scaleProgress.current = 0.05;
    homeProgressRef.current = 0;
    actionStateRef.current = 'default';
    setActionState('default');
    if (entranceRef.current) {
      if (activity === 'homes') {
        const s = HOME_START_SCALE[animalId] || 0.82;
        const startX = HOME_START_X[animalId] ?? -0.18;
        const startZ = animalId === 'horse' || animalId === 'cow' || animalId === 'dog' ? 0.22 : 0.16;
        entranceRef.current.position.set(startX, 0, startZ);
        entranceRef.current.rotation.set(0, baseRotationY, 0);
        entranceRef.current.scale.set(s * 0.05, s * 0.05, s * 0.05);
      } else {
        entranceRef.current.position.set(0, 0, 0);
        entranceRef.current.rotation.set(0, baseRotationY, 0);
      }
    }
  }, [animalId, activity, baseRotationY]);

  useFrame(({ clock }, delta) => {
    if (!entranceRef.current) return;

    if (scaleProgress.current < 0.998) {
      scaleProgress.current = THREE.MathUtils.lerp(scaleProgress.current, 1, Math.min(1, delta * 9));
    } else {
      scaleProgress.current = 1;
    }

    if (activity === 'homes') {
      if (solved) {
        if (homeProgressRef.current < 1) {
          homeProgressRef.current = Math.min(1, homeProgressRef.current + delta * 0.62);
        }
        const pose = sampleHomeEntryPose(animalId, homeProgressRef.current, baseRotationY);
        const s = pose.scale * scaleProgress.current;
        entranceRef.current.position.set(pose.pos[0], pose.pos[1], pose.pos[2]);
        entranceRef.current.rotation.y = pose.rotY;
        entranceRef.current.scale.set(s, s, s);
        const nextAction = pose.isMoving ? 'walk' : 'default';
        if (nextAction !== actionStateRef.current) {
          actionStateRef.current = nextAction;
          setActionState(nextAction);
        }
      } else if (homeProgressRef.current > 0.005) {
        // Smooth exit animation back to starting position when replaying
        homeProgressRef.current = Math.max(0, homeProgressRef.current - delta * 1.4);
        const pose = sampleHomeEntryPose(animalId, homeProgressRef.current, baseRotationY);
        const s = pose.scale * scaleProgress.current;
        entranceRef.current.position.set(pose.pos[0], pose.pos[1], pose.pos[2]);
        entranceRef.current.rotation.y = pose.rotY;
        entranceRef.current.scale.set(s, s, s);
        const nextAction = homeProgressRef.current > 0.02 ? 'walk' : 'default';
        if (nextAction !== actionStateRef.current) {
          actionStateRef.current = nextAction;
          setActionState(nextAction);
        }
      } else {
        homeProgressRef.current = 0;
        const s = (HOME_START_SCALE[animalId] || 0.82) * scaleProgress.current;
        const startX = HOME_START_X[animalId] ?? -0.18;
        const startZ =
          animalId === 'horse' || animalId === 'cow' || animalId === 'dog'
            ? 0.22
            : animalId === 'rabbit'
            ? 0.14
            : 0.16;
        entranceRef.current.position.set(startX, 0, startZ);
        entranceRef.current.rotation.y = baseRotationY;
        entranceRef.current.scale.set(s, s, s);
        if (actionStateRef.current !== 'default') {
          actionStateRef.current = 'default';
          setActionState('default');
        }
      }
    } else if (activity === 'food' && solved) {
      // Glide slightly forward toward the 3D food prop while keeping feet planted on y=0
      const t = clock.getElapsedTime();
      const s = scaleProgress.current;
      const forward = animalId === 'dolphin' ? 0.04 : 0.08 + Math.sin(t * 5.2) * 0.018;
      entranceRef.current.position.set(0, 0, forward);
      entranceRef.current.rotation.y = baseRotationY;
      entranceRef.current.rotation.x = 0;
      entranceRef.current.scale.set(s, s, s);
    } else {
      const s = scaleProgress.current;
      entranceRef.current.position.set(0, 0, 0);
      entranceRef.current.rotation.x = 0;
      entranceRef.current.rotation.y = baseRotationY;
      entranceRef.current.scale.set(s, s, s);
    }
  });

  const SpecificAnimal = MODEL_COMPONENTS[animalId];
  if (!SpecificAnimal) return null;

  const effectiveAction = activity === 'food' && solved ? 'eat' : actionState;

  return (
    <group ref={entranceRef} rotation={[0, baseRotationY, 0]}>
      <SpecificAnimal mood={mood} action={effectiveAction} />
    </group>
  );
}
