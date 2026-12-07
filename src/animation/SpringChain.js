import * as THREE from 'three';

/**
 * InkBlade — Damped Spring-Chain Cloth Kinematics
 * -----------------------------------------------
 * Verlet-integrated follow-the-leader chain used for headband ribbons, obi tails, scarves,
 * capes, boss mantles and hair tails.
 *
 * The chain is simulated in WORLD space, so it automatically reacts to every motion of the
 * rig it is mounted on: sharp directional turns, jumps, rolls, flips and spinning finishers
 * whip the ribbons with real inertia. A per-segment "shape-matching" spring pulls each link
 * toward its stylised rest direction (expressed in the anchor's parent frame) so cloth keeps
 * its heroic silhouette instead of hanging limp.
 *
 * Each simulated link drives one nested pivot (pivots[i + 1] must be a child of pivots[i],
 * mesh hanging along local -Y).
 */

const DOWN = new THREE.Vector3(0, -1, 0);
const AXIS_Y = new THREE.Vector3(0, 1, 0);

const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _anchor = new THREE.Vector3();
const _qParent = new THREE.Quaternion();
const _qAcc = new THREE.Quaternion();
const _qInv = new THREE.Quaternion();
const _qLocal = new THREE.Quaternion();
const _qTwist = new THREE.Quaternion();
const _vel = new THREE.Vector3();
const _target = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _seg = new THREE.Vector3();
const _closest = new THREE.Vector3();

function isVisibleInHierarchy(obj) {
  let o = obj;
  while (o) {
    if (!o.visible) return false;
    o = o.parent;
  }
  return true;
}

export class SpringChain {
  /**
   * @param {object} opts
   * @param {THREE.Object3D[]} opts.pivots nested segment pivots (first is mounted on the rig)
   * @param {number} opts.segmentLength local (unscaled) length of each segment
   * @param {THREE.Vector3} [opts.restDir] stylised rest direction in the first pivot's parent frame
   * @param {number} [opts.curl] how much later segments bend toward gravity (0..1 per segment)
   * @param {number} [opts.stiffness] rest-shape spring at the root (0..1 per 60Hz step)
   * @param {number} [opts.tipStiffness] rest-shape spring at the tip (lower = whippier)
   * @param {number} [opts.damping] velocity retention per 60Hz step (0..1)
   * @param {number} [opts.gravity] world gravity (m/s²)
   * @param {number} [opts.flutter] turbulent flutter acceleration
   * @param {number} [opts.flutterFreq] flutter frequency
   * @param {number} [opts.twist] max ribbon twist (radians) along the chain
   * @param {{a:THREE.Vector3,b:THREE.Vector3,r:number}|null} [opts.collider] body capsule (world)
   * @param {THREE.Object3D|null} [opts.visibilityRoot] skip simulation when hidden
   */
  constructor({
    pivots,
    segmentLength,
    restDir = new THREE.Vector3(0, -0.6, -0.8),
    curl = 0.22,
    stiffness = 0.1,
    tipStiffness = 0.025,
    damping = 0.94,
    gravity = 9.8,
    flutter = 1.6,
    flutterFreq = 8.5,
    twist = 0.3,
    collider = null,
    visibilityRoot = null,
    seed = Math.random() * 10,
  }) {
    this.pivots = pivots || [];
    this.count = this.pivots.length;
    this.segmentLength = segmentLength;
    this.curl = curl;
    this.stiffness = stiffness;
    this.tipStiffness = tipStiffness;
    this.damping = damping;
    this.gravity = gravity;
    this.flutter = flutter;
    this.flutterFreq = flutterFreq;
    this.twist = twist;
    this.collider = collider;
    this.visibilityRoot = visibilityRoot;
    this.seed = seed;

    this.restDir = restDir.clone().normalize();
    this.restDirs = [];
    for (let i = 0; i < this.count; i++) {
      const d = this.restDir.clone().lerp(DOWN, Math.min(0.92, i * curl)).normalize();
      this.restDirs.push(d);
    }
    this._restWorld = this.restDirs.map(() => new THREE.Vector3());

    this.points = [];
    this.prev = [];
    for (let i = 0; i <= this.count; i++) {
      this.points.push(new THREE.Vector3());
      this.prev.push(new THREE.Vector3());
    }
    this.prevAnchor = new THREE.Vector3();
    this.impulse = new THREE.Vector3();
    this.liftBoost = 0;
    this.time = seed;
    this.initialized = false;
  }

  /** Adds a world-space acceleration kick (decays quickly). */
  addImpulse(vec, scale = 1) {
    this.impulse.addScaledVector(vec, scale);
  }

  reset() {
    this.initialized = false;
  }

  _snapToRest(anchor, L) {
    this.points[0].copy(anchor);
    this.prev[0].copy(anchor);
    for (let i = 1; i <= this.count; i++) {
      this.points[i].copy(this.points[i - 1]).addScaledVector(this._restWorld[i - 1], L);
      this.prev[i].copy(this.points[i]);
    }
    this.prevAnchor.copy(anchor);
    this.initialized = true;
  }

  update(dt) {
    if (!this.count || dt <= 0) return;
    const root = this.pivots[0];
    const parent = root.parent;
    if (!parent) return;
    if (this.visibilityRoot && !isVisibleInHierarchy(this.visibilityRoot)) {
      this.initialized = false;
      return;
    }

    parent.matrixWorld.decompose(_pos, _qParent, _scale);
    _anchor.copy(root.position).applyMatrix4(parent.matrixWorld);
    const L = this.segmentLength * Math.abs(_scale.x || 1);

    for (let i = 0; i < this.count; i++) {
      this._restWorld[i].copy(this.restDirs[i]).applyQuaternion(_qParent);
    }

    const teleportDist = L * this.count * 3 + 1.5;
    if (!this.initialized || _anchor.distanceToSquared(this.prevAnchor) > teleportDist * teleportDist) {
      this._snapToRest(_anchor, L);
    }

    const clampedDt = Math.min(dt, 1 / 20);
    const steps = Math.min(5, Math.max(1, Math.ceil(clampedDt / (1 / 120))));
    const h = clampedDt / steps;
    const h2 = h * h;
    const stepScale = h * 60;
    const dampF = Math.pow(this.damping, stepScale);
    const anchorSpeed = this.prevAnchor.distanceTo(_anchor) / clampedDt;
    const flutterAmp = this.flutter * (0.35 + Math.min(3.5, anchorSpeed * 0.4));
    const freq = this.flutterFreq;
    const lift = this.liftBoost;

    for (let s = 0; s < steps; s++) {
      this.time += h;
      const a = (s + 1) / steps;
      this.points[0].lerpVectors(this.prevAnchor, _anchor, a);

      for (let i = 1; i <= this.count; i++) {
        const P = this.points[i];
        const Q = this.prev[i];
        _vel.subVectors(P, Q).multiplyScalar(dampF);
        Q.copy(P);
        const tipW = i / this.count;
        const ph = this.time * freq + i * 1.27 + this.seed;
        P.add(_vel);
        P.x += (Math.sin(ph) * flutterAmp * tipW + this.impulse.x) * h2;
        P.y += (-this.gravity * (1 - lift) + Math.sin(ph * 1.31) * flutterAmp * 0.35 * tipW + this.impulse.y) * h2;
        P.z += (Math.cos(ph * 0.83 + this.seed) * flutterAmp * tipW + this.impulse.z) * h2;
      }

      for (let i = 1; i <= this.count; i++) {
        const P = this.points[i];
        const parentP = this.points[i - 1];

        // Shape-matching rest spring (stiff root, whippy tip)
        const f = this.count > 1 ? (i - 1) / (this.count - 1) : 0;
        const k = this.stiffness + (this.tipStiffness - this.stiffness) * f;
        const kk = 1 - Math.pow(1 - Math.min(0.95, k), stepScale);
        _target.copy(parentP).addScaledVector(this._restWorld[i - 1], L);
        P.lerp(_target, kk);

        // Body capsule collision (cloth never clips through torso)
        const col = this.collider;
        if (col && col.r > 0) {
          _seg.subVectors(col.b, col.a);
          const segLenSq = _seg.lengthSq();
          let t = segLenSq > 1e-8 ? _dir.subVectors(P, col.a).dot(_seg) / segLenSq : 0;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          _closest.copy(col.a).addScaledVector(_seg, t);
          _dir.subVectors(P, _closest);
          const dSq = _dir.lengthSq();
          if (dSq < col.r * col.r && dSq > 1e-10) {
            P.copy(_closest).addScaledVector(_dir, col.r / Math.sqrt(dSq));
          }
        }

        // Inextensible follow-the-leader length constraint
        _dir.subVectors(P, parentP);
        const len = _dir.length();
        if (len > 1e-6) P.copy(parentP).addScaledVector(_dir, L / len);
        else P.copy(parentP).addScaledVector(this._restWorld[i - 1], L);
      }
    }

    this.prevAnchor.copy(_anchor);
    this.impulse.multiplyScalar(Math.exp(-14 * clampedDt));
    this.liftBoost *= Math.exp(-6 * clampedDt);

    // Drive nested pivots from simulated joint directions
    _qAcc.copy(_qParent);
    for (let i = 0; i < this.count; i++) {
      _dir.subVectors(this.points[i + 1], this.points[i]);
      const len = _dir.length();
      if (len < 1e-6) _dir.copy(this._restWorld[i]);
      else _dir.multiplyScalar(1 / len);

      _qInv.copy(_qAcc).invert();
      _dir.applyQuaternion(_qInv);
      _qLocal.setFromUnitVectors(DOWN, _dir);

      if (this.twist !== 0) {
        const tw =
          this.twist *
          ((i + 1) / this.count) *
          Math.sin(this.time * this.flutterFreq * 0.55 + i * 0.9 + this.seed) *
          Math.min(1, 0.35 + anchorSpeed * 0.2);
        _qTwist.setFromAxisAngle(AXIS_Y, tw);
        _qLocal.multiply(_qTwist);
      }

      this.pivots[i].quaternion.copy(_qLocal);
      _qAcc.multiply(_qLocal);
    }
  }
}
