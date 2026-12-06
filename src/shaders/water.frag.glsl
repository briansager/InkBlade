uniform float uTime;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  // Flowing sumi-e ink-wash water streaks along X axis
  float flow1 = sin(vWorldPos.x * 0.55 - uTime * 2.4 + sin(vWorldPos.z * 0.7) * 1.4);
  float flow2 = cos(vWorldPos.x * 1.15 - uTime * 3.2 - vWorldPos.z * 0.9);
  float ripple = smoothstep(0.55, 0.96, (flow1 * 0.5 + flow2 * 0.5) * 0.5 + 0.5);

  // Sumi-e slate-teal ink water with pale rice-paper foam streaks
  vec3 deepInkWater = vec3(0.22, 0.30, 0.36);
  vec3 paleInkWash = vec3(0.46, 0.54, 0.58);
  vec3 foamWhite = vec3(0.92, 0.90, 0.85);

  vec3 col = mix(deepInkWater, paleInkWash, flow1 * 0.5 + 0.5);
  col = mix(col, foamWhite, ripple * 0.65);

  // Match FogExp2 so distant river melts into rice-paper mist
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 0.9);
}
