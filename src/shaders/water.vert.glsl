uniform float uTime;

varying vec2 vUv;
varying vec3 vWorldPos;
varying float vFogDepth;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Gentle flowing river surface wave
  float wave = sin(pos.x * 0.45 + uTime * 2.1) * 0.05 + cos(pos.z * 0.6 - uTime * 1.6) * 0.04;
  pos.y += wave;

  vec4 worldPos = modelMatrix * vec4(pos, 1.0);
  vWorldPos = worldPos.xyz;

  vec4 mvPos = viewMatrix * worldPos;
  vFogDepth = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
