uniform vec3 uColor;
uniform vec3 uFogColor;
uniform float uFogDensity;

varying float vFogDepth;

void main() {
  // Match Three.js FogExp2 so ink outlines melt naturally into distant mist
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  vec3 finalColor = mix(uColor, uFogColor, clamp(fogFactor, 0.0, 1.0));
  gl_FragColor = vec4(finalColor, 1.0);
}
