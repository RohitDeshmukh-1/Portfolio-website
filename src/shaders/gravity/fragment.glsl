// ============================================
// Gravity Distortion — Fragment Shader
// Screen-space UV distortion around cursor
// for gravitational lensing cursor effect
// ============================================

precision highp float;

uniform float uTime;
uniform vec2 uMouse;      // Mouse position in UV space (0-1)
uniform vec2 uResolution;
uniform float uStrength;  // Distortion strength (0 = none)
uniform sampler2D tDiffuse; // Screen texture (from EffectComposer)

varying vec2 vUv;

#define PI 3.14159265359

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;

  // Aspect-corrected coordinates
  vec2 correctedUV = uv;
  correctedUV.x *= aspect;

  vec2 correctedMouse = uMouse;
  correctedMouse.x *= aspect;

  // Vector from mouse to current pixel
  vec2 delta = correctedUV - correctedMouse;
  float dist = length(delta);

  // ---- Gravitational lensing distortion ----
  // Uses 1/r² falloff (Newtonian gravity approximation)
  float radius = 0.25; // Effect radius
  float influence = smoothstep(radius, 0.0, dist);

  // Distortion magnitude — peaks near the cursor, zero at center and far away
  float distortionMag = uStrength * influence * influence;

  // Direction: push pixels radially outward from cursor (lensing effect)
  vec2 distortDir = normalize(delta + 0.0001);

  // Add tangential component for swirl effect
  vec2 tangent = vec2(-distortDir.y, distortDir.x);
  float swirlAmount = sin(uTime * 0.5) * 0.15;

  vec2 distortOffset = distortDir * distortionMag * 0.08
                     + tangent * distortionMag * swirlAmount * 0.03;

  // Correct for aspect ratio in the offset
  distortOffset.x /= aspect;

  // ---- Apply distortion ----
  vec2 distortedUV = uv + distortOffset;

  // Chromatic aberration at distortion edges
  float chromaStrength = distortionMag * 0.01;
  vec2 chromaR = distortedUV + distortOffset * 0.3;
  vec2 chromaB = distortedUV - distortOffset * 0.3;

  // Sample the screen texture with chromatic split
  vec4 colR = texture2D(tDiffuse, chromaR);
  vec4 colG = texture2D(tDiffuse, distortedUV);
  vec4 colB = texture2D(tDiffuse, chromaB);

  vec3 color = vec3(colR.r, colG.g, colB.b);

  // ---- Subtle gravitational brightening ----
  // Light concentration at the Einstein ring radius
  float einsteinRing = exp(-pow((dist - radius * 0.3) / 0.03, 2.0));
  float brightening = einsteinRing * uStrength * 0.15;
  color += vec3(0.4, 0.5, 0.7) * brightening;

  // ---- Edge darkening (simulates light being bent away) ----
  float centerDarken = exp(-dist * dist / (radius * radius * 0.1));
  centerDarken *= uStrength * 0.1;

  gl_FragColor = vec4(color, 1.0);
}
