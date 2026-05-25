// ============================================
// Gravity Distortion — Vertex Shader
// Pass-through for screen-space post-process
// ============================================

varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
