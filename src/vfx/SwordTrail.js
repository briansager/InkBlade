import * as THREE from 'three';

/**
 * InkBlade — Razor Slash Arcs
 * ---------------------------
 * Shadow-Fight-2-style crescent sword trails:
 *  • Catmull-Rom subdivided ribbon (fast combos stay perfectly round, never polygonal)
 *  • Crescent width taper: the inner edge races toward the blade tip as the arc ages,
 *    leaving a razor-thin moon-sliver tail
 *  • White-hot luminous core line hugging the cutting edge, crimson/gold edge glow,
 *    semi-opaque sumi-e ink body
 *  • Dry-brush streak breakup + ink-droplet spatter dispersion at the tail
 *  • Optional flicked ink-droplet particles spun off the blade tip on fast swings
 *
 * Public API is backwards compatible: constructor(scene, { edgeColor, maxSamples, lifetime }),
 * addSample(base, tip), clear(), update(dt, { emitting, baseWorld, tipWorld, intensity }),
 * material.uniforms.{ uCoreColor, uEdgeColor, uIntensity }.
 */

const TRAIL_VERT = /* glsl */ `
attribute float aAge;
attribute float aSide;
attribute float aU;
attribute float aSpeed;

varying float vAge;
varying float vSide;
varying float vU;
varying float vSpeed;

void main() {
  vAge = aAge;
  vSide = aSide;
  vU = aU;
  vSpeed = aSpeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const TRAIL_FRAG = /* glsl */ `
uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;
uniform vec3 uGlintColor;
uniform float uIntensity;
uniform float uTime;

varying float vAge;
varying float vSide;
varying float vU;
varying float vSpeed;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  // vAge: 0 = newest (blade), 1 = oldest tail | vSide: 0 = inner (hilt-side) edge, 1 = cutting edge
  float age = clamp(vAge, 0.0, 1.0);
  float side = clamp(vSide, 0.0, 1.0);
  float speedBoost = 0.72 + 0.28 * clamp(vSpeed, 0.0, 1.0);

  // Life fade: crisp front, evaporating tail
  float life = pow(1.0 - age, 1.15) * (1.0 - smoothstep(0.9, 1.0, age));

  // Brushed inner feather + razor anti-aliased outer edge
  float innerFeather = smoothstep(0.0, 0.3 + age * 0.3, side);
  float outerEdge = 1.0 - smoothstep(0.988, 1.0, side);

  // Luminous zones
  float edgeGlow = smoothstep(0.4, 0.92, side);
  float core = smoothstep(0.84, 0.972, side);
  float head = 1.0 - smoothstep(0.0, 0.16, age);

  // Ink-droplet dispersion: dry-brush streaks + spatter breakup increasing toward the tail
  float breakup = smoothstep(0.22, 0.95, age);
  float streak = vnoise(vec2(vU * 2.3, side * 17.0));
  float spatter = vnoise(vec2(vU * 7.5 + 13.0, side * 9.0 + age * 3.0));
  float n = streak * 0.62 + spatter * 0.38;
  float threshold = breakup * 0.78;
  float dissolve = smoothstep(threshold - 0.06, threshold + 0.1, n);
  dissolve = mix(1.0, dissolve, breakup);

  vec3 col = mix(uCoreColor, uEdgeColor, edgeGlow);
  float glint = clamp(core * (0.78 + head * 0.22) * (1.0 - age * 0.72), 0.0, 1.0);
  col = mix(col, uGlintColor, glint);
  // HDR flash on the leading edge of fast strikes
  col += uGlintColor * head * core * 0.4 * speedBoost * uIntensity;

  float body = 0.4 + 0.6 * edgeGlow;
  float alpha = body * life * innerFeather * outerEdge * dissolve * speedBoost * uIntensity;
  // Keep the razor core line readable even as the tail breaks apart
  alpha = max(alpha, core * life * outerEdge * uIntensity * 0.92 * (1.0 - breakup * 0.55) * mix(1.0, dissolve, 0.5));
  if (alpha < 0.015) discard;

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`;

const DROP_VERT = /* glsl */ `
attribute float aLife;
attribute float aSize;
attribute float aTint;
uniform float uPixelScale;
varying float vLife;
varying float vTint;

void main() {
  vLife = aLife;
  vTint = aTint;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float size = aLife > 0.0 ? aSize * (0.45 + 0.55 * aLife) : 0.0;
  gl_PointSize = size * uPixelScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const DROP_FRAG = /* glsl */ `
uniform vec3 uCoreColor;
uniform vec3 uEdgeColor;
uniform vec3 uGlintColor;
uniform float uIntensity;
varying float vLife;
varying float vTint;

void main() {
  if (vLife <= 0.0) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c) * 2.0;
  if (r > 1.0) discard;
  // Wet ink droplet: dark core, luminous rim, glint highlight
  float rim = smoothstep(0.45, 0.95, r);
  vec3 col = mix(uCoreColor, uEdgeColor, rim * (0.55 + 0.45 * vTint));
  float hi = 1.0 - smoothstep(0.0, 0.28, length(c + vec2(0.16, 0.16)) * 2.0);
  col = mix(col, uGlintColor, hi * 0.65 * vTint);
  float alpha = (1.0 - smoothstep(0.82, 1.0, r)) * pow(vLife, 0.7) * uIntensity;
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(col, alpha);
}
`;

export const TRAIL_STYLES = {
  crimson: { edge: 0xe63238, core: 0x06070a, glint: 0xfff2ea },
  gold: { edge: 0xf2b444, core: 0x0b0806, glint: 0xfff7de },
  white: { edge: 0xdfe8ff, core: 0x0a0c12, glint: 0xffffff },
  cobalt: { edge: 0x3b9bff, core: 0x05070c, glint: 0xeef6ff },
  jade: { edge: 0x2fd18a, core: 0x050a08, glint: 0xeefff6 },
  violet: { edge: 0xa865ff, core: 0x08060c, glint: 0xf6eeff },
};

const _b = new THREE.Vector3();
const _t = new THREE.Vector3();
const _tipVel = new THREE.Vector3();
const _out = new THREE.Vector3();

function catmull(p0, p1, p2, p3, t, out) {
  const t2 = t * t;
  const t3 = t2 * t;
  out.x =
    0.5 *
    (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  out.y =
    0.5 *
    (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
  out.z =
    0.5 *
    (2 * p1.z + (-p0.z + p2.z) * t + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * t2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * t3);
  return out;
}

export class SwordTrail {
  constructor(
    scene,
    {
      edgeColor = 0xe63238,
      coreColor = 0x06070a,
      glintColor = 0xfff2ea,
      maxSamples = 28,
      lifetime = 0.22,
      subdivisions = 4,
      taper = 0.9,
      droplets = true,
      maxDroplets = 56,
    } = {}
  ) {
    this.scene = scene;
    this.maxSamples = Math.max(3, maxSamples);
    this.lifetime = lifetime;
    this.subdivisions = Math.max(1, Math.floor(subdivisions));
    this.taper = taper;
    this.samples = [];
    this._pool = [];
    this._serial = 0;
    this._time = 0;

    this.maxPoints = (this.maxSamples - 1) * this.subdivisions + 1;
    const maxVerts = this.maxPoints * 2;
    this.positions = new Float32Array(maxVerts * 3);
    this.ages = new Float32Array(maxVerts);
    this.sides = new Float32Array(maxVerts);
    this.us = new Float32Array(maxVerts);
    this.speeds = new Float32Array(maxVerts);

    const indices = [];
    for (let i = 0; i < this.maxPoints - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    this.geometry = new THREE.BufferGeometry();
    const mk = (arr, size) => {
      const attr = new THREE.BufferAttribute(arr, size);
      attr.setUsage(THREE.DynamicDrawUsage);
      return attr;
    };
    this.geometry.setAttribute('position', mk(this.positions, 3));
    this.geometry.setAttribute('aAge', mk(this.ages, 1));
    this.geometry.setAttribute('aSide', mk(this.sides, 1));
    this.geometry.setAttribute('aU', mk(this.us, 1));
    this.geometry.setAttribute('aSpeed', mk(this.speeds, 1));
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);

    this.material = new THREE.ShaderMaterial({
      vertexShader: TRAIL_VERT,
      fragmentShader: TRAIL_FRAG,
      uniforms: {
        uCoreColor: { value: new THREE.Color(coreColor) },
        uEdgeColor: { value: new THREE.Color(edgeColor) },
        uGlintColor: { value: new THREE.Color(glintColor) },
        uIntensity: { value: 1.0 },
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.scene.add(this.mesh);

    // Tip speed tracking (drives brightness + droplet flicks)
    this._lastTip = new THREE.Vector3();
    this._hasLastTip = false;
    this._tipSpeed = 0;
    this._tipVel = new THREE.Vector3();

    // Flicked ink droplets
    this.dropletsEnabled = Boolean(droplets);
    this.maxDroplets = Math.max(0, maxDroplets);
    this._dropAccum = 0;
    this._dropCursor = 0;
    if (this.dropletsEnabled && this.maxDroplets > 0) {
      this._dropPos = new Float32Array(this.maxDroplets * 3);
      this._dropLife = new Float32Array(this.maxDroplets);
      this._dropSize = new Float32Array(this.maxDroplets);
      this._dropTint = new Float32Array(this.maxDroplets);
      this._dropVel = new Float32Array(this.maxDroplets * 3);
      this._dropMaxLife = new Float32Array(this.maxDroplets);

      this.dropGeometry = new THREE.BufferGeometry();
      this.dropGeometry.setAttribute('position', mk(this._dropPos, 3));
      this.dropGeometry.setAttribute('aLife', mk(this._dropLife, 1));
      this.dropGeometry.setAttribute('aSize', mk(this._dropSize, 1));
      this.dropGeometry.setAttribute('aTint', mk(this._dropTint, 1));

      this.dropMaterial = new THREE.ShaderMaterial({
        vertexShader: DROP_VERT,
        fragmentShader: DROP_FRAG,
        uniforms: {
          uCoreColor: this.material.uniforms.uCoreColor,
          uEdgeColor: this.material.uniforms.uEdgeColor,
          uGlintColor: this.material.uniforms.uGlintColor,
          uIntensity: this.material.uniforms.uIntensity,
          uPixelScale: { value: 540 },
        },
        transparent: true,
        depthWrite: false,
      });

      this.dropPoints = new THREE.Points(this.dropGeometry, this.dropMaterial);
      this.dropPoints.frustumCulled = false;
      this.dropPoints.renderOrder = 6;
      this.scene.add(this.dropPoints);
    }
  }

  /** Recolour the arc (edge glow, ink body, white-hot core). */
  setColors(edgeColor, coreColor = null, glintColor = null) {
    if (edgeColor !== null && edgeColor !== undefined) this.material.uniforms.uEdgeColor.value.set(edgeColor);
    if (coreColor !== null && coreColor !== undefined) this.material.uniforms.uCoreColor.value.set(coreColor);
    if (glintColor !== null && glintColor !== undefined) this.material.uniforms.uGlintColor.value.set(glintColor);
  }

  /** Apply a named preset: 'crimson' | 'gold' | 'white' | 'cobalt' | 'jade' | 'violet'. */
  setStyle(name) {
    const s = TRAIL_STYLES[name];
    if (s) this.setColors(s.edge, s.core, s.glint);
  }

  addSample(baseWorld, tipWorld) {
    const s = this._pool.pop() || {
      base: new THREE.Vector3(),
      tip: new THREE.Vector3(),
      age: 0,
      id: 0,
      speed: 0,
    };
    s.base.copy(baseWorld);
    s.tip.copy(tipWorld);
    s.age = 0;
    s.id = this._serial++;
    s.speed = Math.min(1, this._tipSpeed / 18);
    this.samples.unshift(s);

    if (this.samples.length > this.maxSamples) {
      this._pool.push(this.samples.pop());
    }
  }

  clear() {
    while (this.samples.length) this._pool.push(this.samples.pop());
    this.geometry.setDrawRange(0, 0);
    this._hasLastTip = false;
    this._tipSpeed = 0;
  }

  _spawnDroplets(dt, baseWorld, tipWorld, intensity) {
    if (!this.dropPoints) return;
    const rate = Math.max(0, (this._tipSpeed - 7) * 2.4) * Math.min(1.5, intensity);
    this._dropAccum += rate * dt;
    let spawn = Math.min(6, Math.floor(this._dropAccum));
    this._dropAccum -= spawn;

    while (spawn-- > 0) {
      const i = this._dropCursor;
      this._dropCursor = (this._dropCursor + 1) % this.maxDroplets;
      const along = 0.72 + Math.random() * 0.28;
      _out.lerpVectors(baseWorld, tipWorld, along);
      this._dropPos[i * 3] = _out.x;
      this._dropPos[i * 3 + 1] = _out.y;
      this._dropPos[i * 3 + 2] = _out.z;

      // Flick: fraction of tip velocity + outward along the blade + random scatter
      _b.subVectors(tipWorld, baseWorld);
      const bl = _b.length() || 1;
      _b.multiplyScalar(1 / bl);
      const outward = 0.8 + Math.random() * 1.6;
      this._dropVel[i * 3] = this._tipVel.x * 0.16 + _b.x * outward + (Math.random() - 0.5) * 1.4;
      this._dropVel[i * 3 + 1] = this._tipVel.y * 0.16 + _b.y * outward + Math.random() * 1.1 + 0.3;
      this._dropVel[i * 3 + 2] = this._tipVel.z * 0.16 + _b.z * outward + (Math.random() - 0.5) * 1.4;

      const life = 0.28 + Math.random() * 0.32;
      this._dropMaxLife[i] = life;
      this._dropLife[i] = 1;
      this._dropSize[i] = 0.022 + Math.random() * 0.042;
      this._dropTint[i] = Math.random();
    }
  }

  _updateDroplets(dt) {
    if (!this.dropPoints) return;
    const drag = Math.exp(-2.4 * dt);
    let any = false;
    for (let i = 0; i < this.maxDroplets; i++) {
      if (this._dropLife[i] <= 0) continue;
      any = true;
      const i3 = i * 3;
      this._dropVel[i3] *= drag;
      this._dropVel[i3 + 1] = this._dropVel[i3 + 1] * drag - 9.0 * dt;
      this._dropVel[i3 + 2] *= drag;
      this._dropPos[i3] += this._dropVel[i3] * dt;
      this._dropPos[i3 + 1] += this._dropVel[i3 + 1] * dt;
      this._dropPos[i3 + 2] += this._dropVel[i3 + 2] * dt;
      this._dropLife[i] = Math.max(0, this._dropLife[i] - dt / Math.max(0.05, this._dropMaxLife[i]));
    }
    if (any || this._dropsDirty) {
      this.dropGeometry.attributes.position.needsUpdate = true;
      this.dropGeometry.attributes.aLife.needsUpdate = true;
      this.dropGeometry.attributes.aSize.needsUpdate = true;
      this.dropGeometry.attributes.aTint.needsUpdate = true;
    }
    this._dropsDirty = any;
  }

  update(dt, { emitting = false, baseWorld = null, tipWorld = null, intensity = 1.0 } = {}) {
    this._time += dt;
    this.material.uniforms.uIntensity.value = intensity;
    this.material.uniforms.uTime.value = this._time;

    // Track blade-tip velocity
    if (emitting && tipWorld) {
      if (this._hasLastTip && dt > 0) {
        _tipVel.subVectors(tipWorld, this._lastTip).multiplyScalar(1 / dt);
        this._tipVel.lerp(_tipVel, 0.6);
        this._tipSpeed = this._tipSpeed + (this._tipVel.length() - this._tipSpeed) * 0.6;
      }
      this._lastTip.copy(tipWorld);
      this._hasLastTip = true;
    } else {
      this._hasLastTip = false;
      this._tipSpeed *= Math.exp(-10 * dt);
    }

    for (let i = this.samples.length - 1; i >= 0; i--) {
      this.samples[i].age += dt;
      if (this.samples[i].age >= this.lifetime) {
        this._pool.push(this.samples[i]);
        this.samples.splice(i, 1);
      }
    }

    if (emitting && baseWorld && tipWorld) {
      this.addSample(baseWorld, tipWorld);
      if (this.dropletsEnabled) this._spawnDroplets(dt, baseWorld, tipWorld, intensity);
    }
    this._updateDroplets(dt);

    const count = this.samples.length;
    if (count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }

    const sub = this.subdivisions;
    const invLife = 1 / Math.max(0.001, this.lifetime);
    let vi = 0;
    for (let i = 0; i < count - 1; i++) {
      const s0 = this.samples[Math.max(0, i - 1)];
      const s1 = this.samples[i];
      const s2 = this.samples[i + 1];
      const s3 = this.samples[Math.min(count - 1, i + 2)];
      const steps = i === count - 2 ? sub + 1 : sub;

      for (let k = 0; k < steps; k++) {
        if (vi >= this.maxPoints) break;
        const t = k / sub;
        catmull(s0.base, s1.base, s2.base, s3.base, t, _b);
        catmull(s0.tip, s1.tip, s2.tip, s3.tip, t, _t);

        const age = Math.min(1, (s1.age + (s2.age - s1.age) * t) * invLife);
        const id = s1.id + (s2.id - s1.id) * t;
        const speed = s1.speed + (s2.speed - s1.speed) * t;

        // Razor crescent taper: inner edge climbs toward the cutting edge with age
        const taper = Math.min(0.95, Math.pow(age, 0.85) * this.taper);
        _b.lerp(_t, taper);

        const v0 = vi * 2;
        const v1 = v0 + 1;
        this.positions[v0 * 3] = _b.x;
        this.positions[v0 * 3 + 1] = _b.y;
        this.positions[v0 * 3 + 2] = _b.z;
        this.positions[v1 * 3] = _t.x;
        this.positions[v1 * 3 + 1] = _t.y;
        this.positions[v1 * 3 + 2] = _t.z;

        this.ages[v0] = age;
        this.ages[v1] = age;
        this.sides[v0] = 0.0;
        this.sides[v1] = 1.0;
        this.us[v0] = id * 0.35;
        this.us[v1] = id * 0.35;
        this.speeds[v0] = speed;
        this.speeds[v1] = speed;
        vi++;
      }
    }

    const attrs = this.geometry.attributes;
    attrs.position.needsUpdate = true;
    attrs.aAge.needsUpdate = true;
    attrs.aSide.needsUpdate = true;
    attrs.aU.needsUpdate = true;
    attrs.aSpeed.needsUpdate = true;
    this.geometry.setDrawRange(0, Math.max(0, vi - 1) * 6);
  }

  dispose() {
    this.scene.remove(this.mesh);
    this.geometry.dispose();
    this.material.dispose();
    if (this.dropPoints) {
      this.scene.remove(this.dropPoints);
      this.dropGeometry.dispose();
      this.dropMaterial.dispose();
    }
  }
}
