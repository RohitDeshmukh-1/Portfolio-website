'use client';

import { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree, extend, type ThreeElements } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '@/stores/useAppStore';
import vertexShader from '@/shaders/blackhole/vertex.glsl';
import fragmentShader from '@/shaders/blackhole/fragment.glsl';

const BlackHoleMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uResolution: new THREE.Vector2(1, 1),
    uScrollProgress: 0,
    uIntensity: 1.0,
  },
  vertexShader,
  fragmentShader
);

extend({ BlackHoleMaterial });

// Augment ThreeElements for R3F custom material
declare module '@react-three/fiber' {
  interface ThreeElements {
    blackHoleMaterial: React.JSX.IntrinsicElements['shaderMaterial'] & {
      uTime?: number;
      uMouse?: THREE.Vector2;
      uResolution?: THREE.Vector2;
      uScrollProgress?: number;
      uIntensity?: number;
    };
  }
}

/**
 * Black hole simulation component using GLSL raymarching.
 * Renders on a fullscreen quad with gravitational lensing.
 */
export default function BlackHole() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const { viewport, size } = useThree();

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    const mat = materialRef.current;
    const state = useAppStore.getState();

    // Direct uniform mutation — no setState
    (mat as any).uTime = clock.getElapsedTime();
    (mat as any).uMouse = mouseRef.current;
    (mat as any).uResolution = new THREE.Vector2(size.width, size.height);
    (mat as any).uScrollProgress = state.scrollProgress;

    // Fade intensity as user scrolls past hero
    const heroFade = Math.max(0, 1 - state.scrollProgress * 5);
    (mat as any).uIntensity = heroFade;
  });

  // Scale quad to fill viewport
  const scale = useMemo(
    () => [viewport.width, viewport.height, 1] as [number, number, number],
    [viewport.width, viewport.height]
  );

  return (
    <mesh scale={scale}>
      <planeGeometry args={[1, 1]} />
      <blackHoleMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
