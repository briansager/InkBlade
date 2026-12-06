varying float vAlpha;

void main() {
  // Shape point sprite into a thin, slightly slanted raindrop streak
  vec2 uv = gl_PointCoord - 0.5;

  // Rotate slightly to match wind slant
  float angle = -0.10;
  float c = cos(angle);
  float s = sin(angle);
  vec2 r = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c);

  // Thin vertical needle
  float widthMask = smoothstep(0.075, 0.0, abs(r.x));
  float lengthMask = smoothstep(0.5, 0.05, abs(r.y));
  float streak = widthMask * lengthMask;

  if (streak < 0.02) discard;

  vec3 rainColor = vec3(0.76, 0.84, 0.94);
  gl_FragColor = vec4(rainColor, streak * vAlpha);
}
