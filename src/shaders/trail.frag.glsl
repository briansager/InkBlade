uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;
uniform float uIntensity;

varying float vAge;
varying float vSide;

void main() {
  // vAge: 0.0 at newest blade edge, 1.0 at oldest faded tail
  // vSide: 0.0 at blade base, 1.0 at blade tip

  float lifeFade = pow(clamp(1.0 - vAge, 0.0, 1.0), 1.55);

  // Subtle sumi-e ink brush streak texture along the blade length
  float brushNoise = 0.85 + 0.15 * sin(vSide * 26.0 + vAge * 14.0) * cos(vAge * 19.0);

  // Fade softly near hilt (vSide ~ 0) and keep crisp bright edge near tip (vSide ~ 1)
  float widthFade = smoothstep(0.0, 0.28, vSide);

  // Glowing crimson/gold outer blade edge + dark ink-black core
  float edgeGlow = smoothstep(0.58, 0.96, vSide);
  float leadingTip = smoothstep(0.28, 0.0, vAge) * 0.55;

  vec3 color = mix(uCoreColor, uEdgeColor * (1.25 + leadingTip), edgeGlow);
  // Subtle hot white-accent glint right at the sharpest tip edge
  float sharpEdge = smoothstep(0.90, 1.0, vSide) * (1.0 - vAge * 0.7);
  color += uEdgeColor * sharpEdge * 0.65;

  float alpha = lifeFade * widthFade * brushNoise * uIntensity;
  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.92));
}
