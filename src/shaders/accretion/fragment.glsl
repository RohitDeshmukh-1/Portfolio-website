// ============================================
// Accretion Disk — Fragment Shader
// Procedural volumetric accretion disk with
// FBM noise, Doppler color shifting, and
// temperature-based emission
// ============================================

precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform float uScrollProgress;

varying vec2 vUv;

#define PI 3.14159265359
#define TWO_PI 6.28318530718
#define FBM_OCTAVES 5

// ---- Noise primitives ----
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ---- FBM (Fractional Brownian Motion) ----
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  for (int i = 0; i < FBM_OCTAVES; i++) {
    value += amplitude * noise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

// ---- Domain-warped FBM for swirling detail ----
float warpedFBM(vec2 p) {
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0)),
    fbm(p + vec2(5.2, 1.3))
  );
  vec2 r = vec2(
    fbm(p + 4.0 * q + vec2(1.7, 9.2) + 0.15 * uTime),
    fbm(p + 4.0 * q + vec2(8.3, 2.8) + 0.126 * uTime)
  );
  return fbm(p + 4.0 * r);
}

// ---- Temperature-based blackbody approximation ----
vec3 blackbodyColor(float temp) {
  // temp: 0.0 (cool, red) → 1.0 (hot, blue-white)
  vec3 cool  = vec3(0.6, 0.05, 0.01);   // Deep red
  vec3 warm  = vec3(1.0, 0.35, 0.05);   // Orange
  vec3 hot   = vec3(1.0, 0.85, 0.5);    // Yellow-white
  vec3 vhot  = vec3(0.8, 0.9, 1.0);     // Blue-white

  vec3 col = mix(cool, warm, smoothstep(0.0, 0.3, temp));
  col = mix(col, hot, smoothstep(0.25, 0.6, temp));
  col = mix(col, vhot, smoothstep(0.55, 1.0, temp));
  return col;
}

// ---- Main ----
void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  // Polar coordinates
  float r = length(uv);
  float angle = atan(uv.y, uv.x);

  // Disk geometry — annular ring with smooth edges
  float innerRadius = 0.15;
  float outerRadius = 0.85;
  float diskMask = smoothstep(innerRadius - 0.05, innerRadius + 0.05, r)
                 * smoothstep(outerRadius + 0.05, outerRadius - 0.1, r);

  // Rotation — spiral winding
  float rotation = uTime * 0.4;
  float spiralAngle = angle + rotation - r * 3.0;

  // Noise coordinates in the rotating disk
  vec2 noiseUV = vec2(
    spiralAngle * 2.0,
    r * 8.0
  );

  // FBM turbulence
  float turb = warpedFBM(noiseUV * 0.5);

  // Spiral arm structure
  float arms = sin(spiralAngle * 3.0 + r * 6.0 + turb * 4.0) * 0.5 + 0.5;
  arms = pow(arms, 1.5);

  // Filamentary structure
  float filaments = fbm(vec2(spiralAngle * 8.0 + uTime * 0.2, r * 12.0));
  filaments = smoothstep(0.3, 0.7, filaments);

  // ---- Temperature profile ----
  // Inner edge is hottest, outer edge is coolest
  float radialTemp = 1.0 - smoothstep(innerRadius, outerRadius, r);
  radialTemp = pow(radialTemp, 0.7); // Steeper falloff

  // Modulate temperature with turbulence
  float temperature = radialTemp * (0.7 + 0.3 * turb);

  // ---- Color ----
  vec3 baseColor = blackbodyColor(temperature);

  // Doppler effect: approaching side (left, angle ~ PI) is bluer/brighter
  // Receding side (right, angle ~ 0) is redder/dimmer
  float dopplerFactor = sin(angle + rotation) * 0.4;
  vec3 dopplerColor = baseColor;
  dopplerColor.r *= 1.0 - dopplerFactor * 0.4;
  dopplerColor.b *= 1.0 + dopplerFactor * 0.6;

  // Boost the approaching side
  float dopplerBrightness = 1.0 + dopplerFactor * 0.5;

  // ---- Emission & density ----
  float density = diskMask * (0.3 + 0.7 * arms) * (0.6 + 0.4 * filaments);

  // Volumetric glow — exponential falloff from disk plane
  float glow = exp(-abs(r - (innerRadius + outerRadius) * 0.5) * 3.0);
  glow *= 0.3;

  // Inner rim glow (hot edge emission)
  float innerGlow = exp(-(r - innerRadius) * 8.0) * smoothstep(0.0, innerRadius + 0.1, r);
  innerGlow *= 0.8;

  // ---- Composite ----
  vec3 color = dopplerColor * density * dopplerBrightness * 2.5;

  // Add volumetric glow
  color += baseColor * glow * 0.5;

  // Add inner rim glow (white-hot)
  color += vec3(1.0, 0.9, 0.7) * innerGlow;

  // Outer haze
  float outerHaze = smoothstep(outerRadius + 0.2, outerRadius - 0.2, r)
                  * smoothstep(innerRadius - 0.1, innerRadius + 0.3, r);
  color += vec3(0.3, 0.05, 0.01) * outerHaze * turb * 0.15;

  // Alpha
  float alpha = density + glow + innerGlow * 0.5;
  alpha = clamp(alpha, 0.0, 1.0);

  // Scroll fade
  float scrollFade = mix(1.0, 0.0, smoothstep(0.0, 0.5, uScrollProgress));
  color *= scrollFade;
  alpha *= scrollFade;

  // Tone mapping
  color = color / (color + 1.0); // Reinhard
  color = pow(color, vec3(1.0 / 2.2)); // Gamma

  gl_FragColor = vec4(color, alpha);
}
