// ============================================
// Black Hole — Fragment Shader
// Raymarched Schwarzschild gravitational lensing
// Inspired by Gargantua (Interstellar)
// ============================================

precision highp float;

uniform float uTime;
uniform vec2 uMouse;       // Normalized device coords (-1 to 1)
uniform vec2 uResolution;
uniform float uScrollProgress;
uniform float uIntensity;  // Overall visual intensity

varying vec2 vUv;

// ---- Constants ----
#define PI 3.14159265359
#define TWO_PI 6.28318530718
#define MAX_STEPS 64
#define SCHWARZSCHILD_RADIUS 1.0
#define DISK_INNER 1.5
#define DISK_OUTER 6.0

// ---- Hash / noise primitives ----
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

// Value noise for starfield background
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f); // smoothstep
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ---- Background starfield ----
vec3 starfield(vec3 rd) {
  vec3 col = vec3(0.0);

  // Deep space background gradient
  float gradient = smoothstep(-0.5, 0.8, rd.y);
  col += mix(vec3(0.001, 0.002, 0.008), vec3(0.0, 0.0, 0.003), gradient);

  // Layer 1: dense faint stars
  for (int layer = 0; layer < 3; layer++) {
    float scale = 200.0 + float(layer) * 150.0;
    vec2 starUv = rd.xz / (rd.y + 0.001) * scale + float(layer) * 100.0;
    vec2 id = floor(starUv);
    vec2 gv = fract(starUv) - 0.5;

    float h = hash(id + float(layer) * 37.0);
    if (h > 0.92) {
      float starSize = (h - 0.92) * 12.0;
      float d = length(gv);
      float brightness = starSize * exp(-d * (15.0 + float(layer) * 5.0));

      // Color temperature variation
      float temp = hash(id * 1.73 + float(layer));
      vec3 starColor;
      if (temp < 0.3) {
        starColor = vec3(0.7, 0.8, 1.0);  // Blue-white hot stars
      } else if (temp < 0.6) {
        starColor = vec3(1.0, 0.95, 0.8); // Yellow main sequence
      } else if (temp < 0.85) {
        starColor = vec3(1.0, 0.8, 0.6);  // Orange
      } else {
        starColor = vec3(1.0, 0.4, 0.2);  // Red giants
      }

      // Subtle twinkling
      float twinkle = sin(uTime * (2.0 + h * 4.0) + h * 100.0) * 0.3 + 0.7;
      col += starColor * brightness * twinkle * 0.6;
    }
  }

  return col;
}

// ---- Accretion disk color ----
vec3 diskColor(vec3 p, float r) {
  // Radial temperature profile: hot inner, cool outer
  float t = smoothstep(DISK_INNER, DISK_OUTER, r);
  vec3 hotColor = vec3(1.0, 0.95, 0.8);  // White-hot core
  vec3 midColor = vec3(1.0, 0.5, 0.1);   // Orange mid
  vec3 coolColor = vec3(0.6, 0.1, 0.02); // Deep red edge

  vec3 baseColor = mix(hotColor, midColor, smoothstep(0.0, 0.5, t));
  baseColor = mix(baseColor, coolColor, smoothstep(0.4, 1.0, t));

  // Angle for Doppler shift
  float angle = atan(p.z, p.x) + uTime * 0.3;

  // FBM turbulence in the disk
  float turb = 0.0;
  float amp = 0.5;
  float freq = 3.0;
  for (int i = 0; i < 4; i++) {
    turb += amp * noise(vec2(angle * freq + uTime * 0.5, r * freq * 0.5));
    freq *= 2.0;
    amp *= 0.5;
  }
  turb = turb * 0.5 + 0.5;

  // Doppler boosting (approaching side brighter and bluer)
  float doppler = sin(angle) * 0.4;
  vec3 dopplerShift = vec3(
    1.0 - doppler * 0.3,
    1.0,
    1.0 + doppler * 0.5
  );

  // Emission brightness with radial falloff
  float emission = exp(-2.0 * t) * (0.5 + turb * 0.5);

  return baseColor * dopplerShift * emission * 3.0;
}

// ---- Gravitational lensing ray integration ----
// Approximates photon geodesic in Schwarzschild metric
// using leapfrog integration of the effective potential
void traceRay(vec3 ro, vec3 rd, out vec3 color, out float alpha) {
  color = vec3(0.0);
  alpha = 0.0;

  vec3 pos = ro;
  vec3 vel = rd;
  float dt = 0.15;

  float closest = 1e10;
  vec3 diskAccum = vec3(0.0);
  float diskAlpha = 0.0;

  for (int i = 0; i < MAX_STEPS; i++) {
    float r = length(pos);
    closest = min(closest, r);

    // Event horizon check — ray captured
    if (r < SCHWARZSCHILD_RADIUS * 0.5) {
      // Subtle reddish glow at the very edge (gravitational redshift)
      float edgeFactor = smoothstep(SCHWARZSCHILD_RADIUS * 0.3, SCHWARZSCHILD_RADIUS * 0.5, r);
      color = mix(vec3(0.0), vec3(0.15, 0.02, 0.0) * uIntensity, edgeFactor);
      alpha = 1.0;
      return;
    }

    // Gravitational acceleration: d²r/dt² = -1.5 * h² / r⁵ * pos
    // Simplified Schwarzschild effective potential
    vec3 rDir = normalize(pos);
    float angularMom = length(cross(pos, vel));
    float force = -1.5 * angularMom * angularMom / (r * r * r * r * r);
    vec3 accel = pos * force;

    // Leapfrog integration (symplectic — energy-conserving)
    vel += accel * dt;
    pos += vel * dt;

    // ---- Accretion disk intersection ----
    // Disk lies in the y=0 plane
    float diskThickness = 0.08 + 0.04 * sin(uTime * 0.2);
    if (abs(pos.y) < diskThickness) {
      float diskR = length(pos.xz);
      if (diskR > DISK_INNER && diskR < DISK_OUTER) {
        float diskDensity = smoothstep(DISK_OUTER, DISK_INNER + 0.5, diskR)
                          * smoothstep(0.0, diskThickness, diskThickness - abs(pos.y));

        vec3 dCol = diskColor(pos, diskR);
        float dAlpha = diskDensity * 0.6;

        // Front-to-back compositing
        diskAccum += dCol * dAlpha * (1.0 - diskAlpha);
        diskAlpha += dAlpha * (1.0 - diskAlpha);

        if (diskAlpha > 0.95) break;
      }
    }

    // Escape radius — ray leaves the system
    if (r > 30.0) {
      vec3 bg = starfield(normalize(vel));
      color = bg * (1.0 - diskAlpha) + diskAccum;
      alpha = max(diskAlpha, 0.001);
      return;
    }
  }

  // Ray didn't escape or hit horizon — background with disk contribution
  vec3 bg = starfield(normalize(vel));
  color = bg * (1.0 - diskAlpha) + diskAccum;
  alpha = max(diskAlpha, 0.001);
}

// ---- Main ----
void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;

  // Camera setup — slight movement with mouse
  float camDist = 12.0 + uScrollProgress * 4.0;
  float camAngle = uTime * 0.05;
  vec3 camPos = vec3(
    sin(camAngle) * camDist,
    3.0 + uMouse.y * 1.5 + uScrollProgress * 2.0,
    cos(camAngle) * camDist
  );
  vec3 target = vec3(0.0, 0.0, 0.0);

  // Look-at matrix
  vec3 forward = normalize(target - camPos);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, forward);

  // Mouse-influenced ray direction
  vec2 mouseOffset = uMouse * 0.15;
  vec3 rd = normalize(
    forward +
    (uv.x + mouseOffset.x) * right * 0.5 +
    (uv.y + mouseOffset.y) * up * 0.5
  );

  vec3 color;
  float alpha;
  traceRay(camPos, rd, color, alpha);

  // ---- Post-processing ----

  // Subtle chromatic aberration
  vec2 chromaOffset = (vUv - 0.5) * 0.002 * uIntensity;
  vec3 colorR, colorB;
  float alphaR, alphaB;

  // Only apply on edges for performance
  float edgeDist = length(vUv - 0.5);
  if (edgeDist > 0.3) {
    vec2 uvR = vUv + chromaOffset;
    vec2 uvB = vUv - chromaOffset;

    // Approximate chromatic shift by tinting
    color.r *= 1.0 + chromaOffset.x * 20.0;
    color.b *= 1.0 - chromaOffset.x * 20.0;
  }

  // Vignette
  float vignette = 1.0 - edgeDist * edgeDist * 0.8;
  color *= vignette;

  // Intensity control (fades as user scrolls away from hero)
  float intensityFade = mix(1.0, 0.15, smoothstep(0.0, 0.4, uScrollProgress));
  color *= intensityFade * uIntensity;

  // Tone mapping (ACES approximation)
  color = color * (2.51 * color + 0.03) / (color * (2.43 * color + 0.59) + 0.14);

  // Gamma correction
  color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));

  gl_FragColor = vec4(color, alpha * intensityFade);
}
