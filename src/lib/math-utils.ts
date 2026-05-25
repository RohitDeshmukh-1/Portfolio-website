/**
 * Physics and math utility functions for the cosmic portfolio.
 */

// Lerp (linear interpolation)
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

// Clamp value between min and max
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

// Map a value from one range to another
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

// Smooth damp (spring-like interpolation)
export function smoothDamp(
  current: number,
  target: number,
  velocity: { value: number },
  smoothTime: number,
  deltaTime: number
): number {
  const omega = 2 / smoothTime;
  const x = omega * deltaTime;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (velocity.value + omega * change) * deltaTime;
  velocity.value = (velocity.value - omega * temp) * exp;
  return target + (change + temp) * exp;
}

// Gravitational force calculation (simplified)
export function gravitationalForce(
  mass: number,
  distance: number,
  G: number = 6.674
): number {
  if (distance < 0.01) return 0;
  return (G * mass) / (distance * distance);
}

// Convert screen coordinates to normalized device coordinates
export function screenToNDC(
  x: number,
  y: number,
  width: number,
  height: number
): { x: number; y: number } {
  return {
    x: (x / width) * 2 - 1,
    y: -(y / height) * 2 + 1,
  };
}

// Easing functions
export const easing = {
  easeInOutCubic: (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,

  easeOutExpo: (t: number): number =>
    t === 1 ? 1 : 1 - Math.pow(2, -10 * t),

  easeInOutQuart: (t: number): number =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2,

  easeOutElastic: (t: number): number => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
};

// Random number in range
export function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// Distance between two 2D points
export function distance2D(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

// Normalize angle to 0-2PI
export function normalizeAngle(angle: number): number {
  return ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
}
