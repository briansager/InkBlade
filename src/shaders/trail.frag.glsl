uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;
uniform float uIntensity;

varying float vAge;
varying float vSide;

void main() {
  // vAge: 0.0 at newest blade edge, 1.0 at oldest faded tail
  // vSide: 0.0 at blade base, 1.0 at blade tip

  // Tapered brush-bristle tail thinning as vAge approaches 1.0
  float tailTaper = smoothstep(1.0, 0.28, vAge + (1.0 - vSide) * 0.25);
  float lifeFade = pow(clamp(1.0 - vAge, 0.0, 1.0), 1.35) * tailTaper;

  // Multi-layered sumi-e dry-brush bristle streaks along the swing tail
  float fineBristles = sin(vSide * 64.0 + vAge * 16.0) * 0.5 + 0.5;
  float coarseBristles = sin(vSide * 24.0 - vAge * 10.0) * 0.5 + 0.5;
  float bristleMask = mix(1.0, smoothstep(0.18, 0.72, fineBristles * 0.6 + coarseBristles * 0.4), smoothstep(0.25, 0.88, vAge));

  float widthFade = smoothstep(0.0, 0.22, vSide);

  // Opaque wet-ink core transitioning into crisp luminous edge & razor-white tip glint
  float edgeGlow = smoothstep(0.52, 0.9, vSide);
  float razorTip = smoothstep(0.88, 0.99, vSide) * (1.0 - vAge * 0.75);
  vec3 color = mix(uCoreColor, uEdgeColor, edgeGlow);
  color = mix(color, vec3(1.0, 0.98, 0.92), razorTip * 0.55);

  float alpha = lifeFade * widthFade * bristleMask * uIntensity * 0.98;
  if (alpha < 0.02) discard;

  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.98));
}
