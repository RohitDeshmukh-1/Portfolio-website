// ============================================
// Wormhole — Fragment Shader
// Tunnel distortion with light streaks,
// energy rings, and collapse/expand animation
// ============================================

precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform float uProgress; // 0 = open tunnel, 1 = collapsed/reveal

varying vec2 vUv;

#define PI 3.14159265359
#define TWO_PI 6.28318530718

// ---- Noise ----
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

float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    val += amp * noise(p);
    p *= 2.0;
    amp *= 0.5;
  }
  return val;
}

// ---- Main ----
void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  // Polar coordinates
  float r = length(uv);
  float angle = atan(uv.y, uv.x);

  // ---- Tunnel geometry ----
  // Collapse/expand: at uProgress=0, wide tunnel; at uProgress=1, collapsed to point
  float tunnelRadius = mix(0.02, 1.5, 1.0 - uProgress);
  float tunnelDepth = 1.0 / (r + 0.001);

  // Tunnel UV mapping
  vec2 tunnelUV = vec2(
    angle / TWO_PI + 0.5,
    tunnelDepth * 0.5 - uTime * 0.5
  );

  // ---- Radial stretch / light streaks ----
  float streakAngle = angle + uTime * 0.1;
  float streaks = 0.0;

  // Multiple streak layers
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float freq = 8.0 + fi * 12.0;
    float speed = 0.3 + fi * 0.2;
    float streak = sin(streakAngle * freq + uTime * speed + fi * 1.7);
    streak = pow(max(0.0, streak), 8.0);
    streak *= exp(-r * (2.0 + fi));
    streaks += streak * (0.5 - fi * 0.15);
  }

  // Radial stretch lines
  float radialStretch = exp(-r * 1.5) * (1.0 - uProgress);
  float stretchLines = sin(angle * 30.0 + uTime * 2.0) * 0.5 + 0.5;
  stretchLines = pow(stretchLines, 4.0);
  radialStretch *= stretchLines;

  // ---- Energy rings ----
  float rings = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float ringRadius = tunnelRadius + fi * 0.15 + sin(uTime * 1.5 + fi * 1.2) * 0.05;
    float ringThickness = 0.02 + fi * 0.005;
    float ring = exp(-pow((r - ringRadius) / ringThickness, 2.0));

    // Pulsing brightness
    float pulse = sin(uTime * 3.0 - fi * 0.8) * 0.3 + 0.7;
    rings += ring * pulse * (1.0 - fi * 0.2);
  }

  // ---- Tunnel interior texture ----
  float tunnelNoise = fbm(tunnelUV * vec2(4.0, 8.0));
  float tunnelPattern = fbm(tunnelUV * vec2(2.0, 12.0) + vec2(tunnelNoise * 0.5, 0.0));

  // Interior is only visible inside the tunnel radius
  float insideTunnel = smoothstep(tunnelRadius + 0.1, tunnelRadius - 0.05, r);

  // ---- Gravitational distortion at the throat ----
  float throatGlow = exp(-pow(r - tunnelRadius, 2.0) * 50.0);

  // ---- Color composition ----

  // Base tunnel color — deep blue/violet
  vec3 tunnelColor = vec3(0.1, 0.15, 0.4) * tunnelPattern;
  tunnelColor += vec3(0.05, 0.1, 0.3) * tunnelNoise;
  tunnelColor *= insideTunnel;

  // Light streaks — white/cyan
  vec3 streakColor = vec3(0.6, 0.8, 1.0) * streaks;
  streakColor += vec3(0.4, 0.6, 1.0) * radialStretch;

  // Energy rings — bright cyan/white
  vec3 ringColor = vec3(0.3, 0.7, 1.0) * rings * 2.0;
  ringColor += vec3(1.0, 1.0, 1.0) * rings * rings * 0.5; // Hot white core

  // Throat glow — intense white/blue
  vec3 throatColor = vec3(0.5, 0.7, 1.0) * throatGlow * 3.0;
  throatColor += vec3(1.0, 1.0, 1.0) * throatGlow * throatGlow * 2.0;

  // Composite
  vec3 color = tunnelColor + streakColor + ringColor + throatColor;

  // ---- Collapse transition ----
  // As uProgress → 1, everything fades except a bright flash
  float collapseFlash = pow(uProgress, 4.0) * exp(-r * 5.0) * 3.0;
  color += vec3(1.0, 0.95, 0.9) * collapseFlash;

  // Fade outer elements with progress
  color *= mix(1.0, exp(-r * 3.0), uProgress * 0.8);

  // Alpha
  float alpha = clamp(
    insideTunnel * 0.8 + streaks + rings * 0.5 + throatGlow + collapseFlash,
    0.0, 1.0
  );

  // When fully collapsed, fade to transparent (reveal content behind)
  alpha *= mix(1.0, 0.0, smoothstep(0.8, 1.0, uProgress));

  // Tone mapping
  color = color / (color + 1.0);
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  gl_FragColor = vec4(color, alpha);
}
