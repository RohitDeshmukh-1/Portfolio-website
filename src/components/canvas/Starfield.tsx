'use client';

import { useRef, useMemo } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '@/stores/useAppStore';
import vertexShader from '@/shaders/starfield/vertex.glsl';
import fragmentShader from '@/shaders/starfield/fragment.glsl';

const StarfieldMaterial = shaderMaterial(
  {
    uTime: 0,
    uScrollProgress: 0,
    uResolution: new THREE.Vector2(1, 1),
  },
  vertexShader,
  fragmentShader
);

extend({ StarfieldMaterial });

declare module '@react-three/fiber' {
  interface ThreeElements {
    starfieldMaterial: JSX.IntrinsicElements['shaderMaterial'] & {
      uTime?: number;
      uScrollProgress?: number;
      uResolution?: THREE.Vector2;
    };
  }
}

/**
 * Procedural starfield component with parallax depth layers.
 * Uses a custom shader for efficient GPU-based star rendering.
 */
export default function Starfield() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsRef = useRef<THREE.Points>(null);

  // Generate star positions
  const { positions, colors, sizes } = useMemo(() => {
    const count = 3000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Spread stars in a large sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 20 + Math.random() * 80;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Star color temperature variation
      const temp = Math.random();
      if (temp < 0.6) {
        // White-blue stars
        col[i * 3] = 0.8 + Math.random() * 0.2;
        col[i * 3 + 1] = 0.85 + Math.random() * 0.15;
        col[i * 3 + 2] = 1.0;
      } else if (temp < 0.85) {
        // Yellow stars
        col[i * 3] = 1.0;
        col[i * 3 + 1] = 0.9 + Math.random() * 0.1;
        col[i * 3 + 2] = 0.6 + Math.random() * 0.2;
      } else {
        // Red giants
        col[i * 3] = 1.0;
        col[i * 3 + 1] = 0.4 + Math.random() * 0.3;
        col[i * 3 + 2] = 0.2 + Math.random() * 0.2;
      }

      siz[i] = 0.5 + Math.random() * 2.0;
    }

    return { positions: pos, colors: col, sizes: siz };
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const state = useAppStore.getState();

    // Slow rotation for ambient movement
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.005;
    pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.003) * 0.02;

    // Parallax based on scroll
    pointsRef.current.position.z = state.scrollProgress * -10;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
