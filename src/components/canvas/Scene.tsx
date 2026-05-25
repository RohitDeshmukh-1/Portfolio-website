'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Preload, PerformanceMonitor } from '@react-three/drei';
import { useAppStore } from '@/stores/useAppStore';
import BlackHole from './BlackHole';
import Starfield from './Starfield';
import PostProcessing from './PostProcessing';

/**
 * Main R3F Canvas scene wrapper.
 * Renders fixed behind all content sections.
 * Dynamically imported with next/dynamic ssr:false from page.tsx.
 */
export default function Scene() {
  const setQuality = useAppStore((s) => s.setQuality);

  return (
    <div className="canvas-container">
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 1000 }}
      >
        <PerformanceMonitor
          onIncline={() => setQuality('ultra')}
          onDecline={() => setQuality('medium')}
          flipflops={3}
          onFallback={() => setQuality('low')}
        >
          <Suspense fallback={null}>
            <Starfield />
            <BlackHole />
            <PostProcessing />
            <Preload all />
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
