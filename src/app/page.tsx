'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import ResearchLab from '@/components/sections/ResearchLab';
import Observatory from '@/components/sections/Observatory';
import Resume from '@/components/sections/Resume';
import TechStack from '@/components/sections/TechStack';
import Contact from '@/components/sections/Contact';
import { useScrollProgress } from '@/hooks/useScrollProgress';

// Dynamic imports for client-only components (no SSR)
const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
});

const GravityCursor = dynamic(() => import('@/components/ui/GravityCursor'), {
  ssr: false,
});

const HUD = dynamic(() => import('@/components/ui/HUD'), {
  ssr: false,
});

const TelemetryBar = dynamic(() => import('@/components/ui/TelemetryBar'), {
  ssr: false,
});

const NavigationOrbit = dynamic(
  () => import('@/components/ui/NavigationOrbit'),
  { ssr: false }
);

const Terminal = dynamic(() => import('@/components/ui/Terminal'), {
  ssr: false,
});

const ScanlineOverlay = dynamic(
  () => import('@/components/ui/ScanlineOverlay'),
  { ssr: false }
);

export default function HomePage() {
  // Initialize scroll triggers
  useScrollProgress();

  return (
    <>
      {/* 3D Background Canvas — fixed, renders behind everything */}
      <Scene />

      {/* Global UI overlays */}
      <GravityCursor />
      <HUD />
      <TelemetryBar />
      <NavigationOrbit />
      <Terminal />
      <ScanlineOverlay />

      {/* Content sections — scroll journey */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <ResearchLab />
        <Observatory />
        <Resume />
        <TechStack />
        <Contact />
      </main>
    </>
  );
}
