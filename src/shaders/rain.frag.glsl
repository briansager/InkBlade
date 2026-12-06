varying float vAlpha;

void main() {
  // Shape point sprite into a delicate slanted sumi-e ink-rain stroke
  vec2 uv = gl_PointCoord - 0.5;

  float angle = -0.12;
  float c = cos(angle);
  float s = sin(angle);
  vec2 r = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);

  float widthMask = smoothstep(0.068, 0.0, abs(r.x));
  float lengthMask = smoothstep(0.5, 0.05, abs(r.y));
  float streak = widthMask * lengthMask;

  if (streak < 0.02) discard;

  // Dark sumi-e ink-wash raindrop readable against bright rice-paper sky
  vec3 inkRainColor = vec3(0.12, 0.14, 0.18);
  gl_FragColor = vec4(inkRainColor, streak * vAlpha * 0.72);
}
