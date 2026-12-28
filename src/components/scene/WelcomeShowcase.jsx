import React, { memo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import LionModel from '../animals/LionModel';
import CamelModel from '../animals/CamelModel';
import DolphinModel from '../animals/DolphinModel';
import PolarBearModel from '../animals/PolarBearModel';
import MonkeyModel from '../animals/MonkeyModel';
import RabbitModel from '../animals/RabbitModel';
import BirdModel from '../animals/BirdModel';
import BeeModel from '../animals/BeeModel';
import DogModel from '../animals/DogModel';

/**
 * Cheerful 3D group showcase of the five animals for either Habitats or Animal Homes mode.
 */
function WelcomeShowcase({ activity = 'habitats' }) {
  const carouselRef = useRef();

  useFrame(({ clock }) => {
    if (!carouselRef.current) return;
    carouselRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.35) * 0.24;
  });

  if (activity === 'homes') {
    return (
      <group ref={carouselRef} position={[0, 0, 0]}>
        {/* Center Hero: Dog */}
        <group position={[0, 0, 0.32]} scale={0.95}>
          <DogModel mood="idle" />
        </group>

        {/* Left Front: Rabbit */}
        <group position={[-1.42, 0, 0.72]} rotation={[0, 0.4, 0]} scale={0.92}>
          <RabbitModel mood="idle" />
        </group>

        {/* Right Front: Bird */}
        <group position={[1.42, 0, 0.72]} rotation={[0, -0.42, 0]} scale={0.98}>
          <BirdModel mood="idle" />
        </group>

        {/* Back Left: Lion */}
        <group position={[-1.25, 0, -1.0]} rotation={[0, 0.35, 0]} scale={0.78}>
          <LionModel mood="idle" />
        </group>

        {/* Back Right: Bee */}
        <group position={[1.22, 0.14, -0.95]} rotation={[0, -0.35, 0]} scale={0.98}>
          <BeeModel mood="idle" />
        </group>
      </group>
    );
  }

  return (
    <group ref={carouselRef} position={[0, 0, 0]}>
      {/* Center Hero: Lion */}
      <group position={[0, 0, 0.28]} scale={0.96}>
        <LionModel mood="idle" />
      </group>

      {/* Left Front: Polar Bear */}
      <group position={[-1.48, 0, 0.72]} rotation={[0, 0.42, 0]} scale={0.78}>
        <PolarBearModel mood="idle" />
      </group>

      {/* Right Front: Dolphin */}
      <group position={[1.42, 0, 0.72]} rotation={[0, -0.45, 0]} scale={0.78}>
        <DolphinModel mood="idle" />
      </group>

      {/* Back Left: Camel */}
      <group position={[-1.28, 0, -1.05]} rotation={[0, 0.36, 0]} scale={0.76}>
        <CamelModel mood="idle" />
      </group>

      {/* Back Right: Monkey */}
      <group position={[1.25, 0, -0.95]} rotation={[0, -0.35, 0]} scale={0.82}>
        <MonkeyModel mood="idle" />
      </group>
    </group>
  );
}

export default memo(WelcomeShowcase);
