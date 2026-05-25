'use client';

import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useAppStore } from '@/stores/useAppStore';

/**
 * Post-processing pipeline: Bloom, Vignette, and Film Grain.
 * Automatically scales effects based on quality level.
 */
export default function PostProcessing() {
  const quality = useAppStore((s) => s.quality);

  // Disable post-processing on low quality
  if (quality === 'low') return null;

  return (
    <EffectComposer>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        intensity={quality === 'ultra' ? 1.5 : 1.0}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
      {quality !== 'medium' ? <Noise opacity={0.04} /> : <></>}
    </EffectComposer>
  );
}
