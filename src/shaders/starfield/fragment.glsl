// ============================================
// Starfield — Fragment Shader
// Multi-layer procedural starfield with
// parallax depth, color temperature, and
// twinkling / scintillation
// ============================================

precision highp float;

uniform float uTime;
uniform float uScrollProgress;
uniform vec2 uResolution;

varying vec2 vUv;

#define NUM_LAYERS 4
#define PI 3.14159265359

// ---- Hash ----
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// ---- Smooth noise for nebula background ----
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

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p *= 2.0;
    amp *= 0.5;
  }
  return value;
}

// ---- Star color from temperature ----
vec3 starColor(float temp) {
  // temp: 0→1 maps from hot blue-white to cool red
  vec3 blueWhite = vec3(0.7, 0.8, 1.0);
  vec3 white     = vec3(1.0, 1.0, 0.98);
  vec3 yellow    = vec3(1.0, 0.9, 0.6);
  vec3 orange    = vec3(1.0, 0.65, 0.3);
  vec3 red       = vec3(1.0, 0.35, 0.15);

  vec3 col = mix(blueWhite, white, smoothstep(0.0, 0.2, temp));
  col = mix(col, yellow, smoothstep(0.15, 0.45, temp));
  col = mix(col, orange, smoothstep(0.4, 0.7, temp));
  col = mix(col, red, smoothstep(0.65, 1.0, temp));
  return col;
}

// ---- Single star layer ----
vec3 starLayer(vec2 uv, float layerIndex, float scale, float parallaxSpeed) {
  vec3 col = vec3(0.0);

  // Parallax scroll offset
  float scrollOffset = uScrollProgress * parallaxSpeed;
  uv.y += scrollOffset;

  // Slow drift
  uv += vec2(uTime * 0.002 * (layerIndex + 1.0), uTime * 0.001);

  vec2 gridUV = uv * scale;
  vec2 cellID = floor(gridUV);
  vec2 cellUV = fract(gridUV) - 0.5;

  // Check neighboring cells to avoid clipping
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 id = cellID + offset;

      float h = hash21(id);

      // Only render some cells as stars (density control)
      float density = 0.7 + layerIndex * 0.05;
      if (h > density) continue;

      // Star position within cell (randomized)
      vec2 starPos = offset + vec2(hash21(id * 1.73), hash21(id * 2.41)) - 0.5;
      float d = length(cellUV - starPos);

      // Star properties from hash
      float sizeSeed = hash21(id * 3.14);
      float tempSeed = hash21(id * 5.67);
      float twinkleSeed = hash21(id * 7.89);

      // Star size — most are tiny, few are large
      float starSize = 0.005 + pow(sizeSeed, 4.0) * 0.04;
      starSize *= (1.0 - layerIndex * 0.15); // Deeper layers = smaller stars

      // Core + glow
      float core = exp(-d * d / (starSize * starSize * 0.5));
      float glow = exp(-d / (starSize * 3.0)) * 0.3;

      float brightness = core + glow;

      // Twinkling / scintillation
      float twinkleFreq = 1.0 + twinkleSeed * 5.0;
      float twinklePhase = twinkleSeed * 100.0;
      float twinkle = sin(uTime * twinkleFreq + twinklePhase);
      twinkle = twinkle * 0.25 + 0.75; // Range: 0.5 to 1.0

      // Occasional bright flare
      float flare = pow(max(0.0, sin(uTime * 0.3 + twinklePhase)), 20.0) * 0.5;

      brightness *= twinkle;
      brightness += flare * core;

      // Depth attenuation — farther layers are dimmer
      float depthFade = 1.0 - layerIndex * 0.2;

      // Color
      vec3 sCol = starColor(tempSeed);
      col += sCol * brightness * depthFade;
    }
  }

  return col;
}

// ---- Main ----
void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / uResolution.y;
  vec2 centeredUV = (vUv - 0.5) * vec2(aspect, 1.0);

  vec3 color = vec3(0.0);

  // ---- Deep space nebula background ----
  vec2 nebulaUV = centeredUV * 2.0 + uTime * 0.01;
  float nebula = fbm(nebulaUV);
  float nebula2 = fbm(nebulaUV * 1.5 + 3.7);

  vec3 nebulaColor = vec3(0.02, 0.01, 0.04) * nebula;
  nebulaColor += vec3(0.01, 0.0, 0.03) * nebula2;
  color += nebulaColor * 0.5;

  // ---- Star layers with increasing depth ----
  color += starLayer(centeredUV, 0.0, 40.0, 0.3);   // Foreground
  color += starLayer(centeredUV, 1.0, 70.0, 0.15);   // Mid-near
  color += starLayer(centeredUV, 2.0, 120.0, 0.08);  // Mid-far
  color += starLayer(centeredUV, 3.0, 200.0, 0.03);  // Background

  // ---- Milky way band (subtle) ----
  float band = exp(-pow(centeredUV.y * 3.0, 2.0));
  float bandNoise = fbm(centeredUV * vec2(8.0, 2.0) + uTime * 0.005);
  color += vec3(0.04, 0.03, 0.06) * band * bandNoise;

  // Vignette
  float vignette = 1.0 - length(vUv - 0.5) * 0.6;
  vignette = max(vignette, 0.0);
  color *= vignette;

  // Gamma
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  gl_FragColor = vec4(color, 1.0);
}
