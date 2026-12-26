import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COLORS = ['#FBBF24', '#FB7185', '#34D399', '#38BDF8', '#A78BFA'];

const PARTICLE_GEOS = [
  new THREE.OctahedronGeometry(0.055, 0),
  new THREE.OctahedronGeometry(0.073, 0),
  new THREE.OctahedronGeometry(0.091, 0),
];

const PARTICLE_MATS = COLORS.map(
  (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.25,
      emissive: color,
      emissiveIntensity: 0.25,
    })
);

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  angle: (i / 18) * Math.PI * 2,
  radius: 0.85 + (i % 3) * 0.28,
  baseY: 0.55 + (i % 4) * 0.26,
  speed: 1.5 + (i % 3) * 0.45,
  geo: PARTICLE_GEOS[i % 3],
  mat: PARTICLE_MATS[i % COLORS.length],
  phase: i * 0.5,
}));

export default function CelebrationParticles({ active = false }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current || !active) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const p = PARTICLES[idx];
      const a = p.angle + t * 0.9;
      child.position.x = Math.cos(a) * p.radius;
      child.position.z = Math.sin(a) * p.radius;
      child.position.y = p.baseY + Math.sin(t * p.speed + p.phase) * 0.28;
      child.rotation.x = t * 2.4 + p.phase;
      child.rotation.y = t * 3.0;
    });
  });

  if (!active) return null;

  return (
    <group ref={groupRef}>
      {PARTICLES.map((p, idx) => (
        <mesh
          key={idx}
          geometry={p.geo}
          material={p.mat}
          position={[Math.cos(p.angle) * p.radius, p.baseY, Math.sin(p.angle) * p.radius]}
        />
      ))}
    </group>
  );
}
