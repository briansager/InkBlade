/**
 * InkBlade — Martial Animation Curves
 * -----------------------------------
 * Reusable easing / timing primitives for Shadow-Fight-2 & Sekiro-style martial choreography.
 *
 * Every strike in InkBlade follows the same four-beat rhythm:
 *
 *   1. ANTICIPATION  – the body coils away from the target (weight onto back leg, blade drawn back).
 *   2. EXPLOSIVE STRIKE – a violent snap release, hip leads chest leads arm leads wrist (kinetic chain).
 *   3. FOLLOW-THROUGH – inertia carries the limbs past the strike line.
 *   4. SETTLE        – the warrior re-centres into a grounded, guarded ready pose.
 *
 * Normalised strike values use the convention:  0 = fully coiled, 1 = strike line, >1 = overshoot.
 * Pose code simply does `lerp(coiledAngle, struckAngle, value)`.
 */

const TAU = Math.PI * 2;

// ---------------------------------------------------------------------------
// Scalar helpers
// ---------------------------------------------------------------------------
export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function clamp01(t) {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function invLerp(a, b, v) {
  const d = b - a;
  return d === 0 ? 0 : clamp01((v - a) / d);
}

export function remap(v, a0, a1, b0, b1) {
  return lerp(b0, b1, invLerp(a0, a1, v));
}

export function smoothstep(e0, e1, x) {
  const t = invLerp(e0, e1, x);
  return t * t * (3 - 2 * t);
}

export function smootherstep(t) {
  const c = clamp01(t);
  return c * c * c * (c * (c * 6 - 15) + 10);
}

// ---------------------------------------------------------------------------
// Classic easings (all clamp their input to [0, 1])
// ---------------------------------------------------------------------------
export const easeInQuad = (t) => {
  const c = clamp01(t);
  return c * c;
};
export const easeOutQuad = (t) => {
  const c = clamp01(t);
  return 1 - (1 - c) * (1 - c);
};
export const easeInCubic = (t) => {
  const c = clamp01(t);
  return c * c * c;
};
export const easeOutCubic = (t) => {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
};
export const easeInOutCubic = (t) => {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
export const easeOutQuart = (t) => 1 - Math.pow(1 - clamp01(t), 4);
export const easeOutQuint = (t) => 1 - Math.pow(1 - clamp01(t), 5);
export const easeOutExpo = (t) => {
  const c = clamp01(t);
  return c >= 1 ? 1 : 1 - Math.pow(2, -10 * c);
};
export const easeInOutSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(t));

export function easeInBack(t, s = 1.70158) {
  const c = clamp01(t);
  return c * c * ((s + 1) * c - s);
}

export function easeOutBack(t, s = 1.70158) {
  const c = clamp01(t) - 1;
  return 1 + c * c * ((s + 1) * c + s);
}

/** Explosive release: 1 - (1 - t)^power. Higher power = sharper snap. */
export function snapEase(t, power = 4) {
  return 1 - Math.pow(1 - clamp01(t), power);
}

/** 0 → 1 → 0 half-sine bell. */
export function bell(t) {
  return Math.sin(Math.PI * clamp01(t));
}

export function gaussian(t, center, width) {
  const d = (t - center) / Math.max(1e-5, width);
  return Math.exp(-d * d);
}

/** Under-damped settle 0 → 1 with decaying oscillation (springy landings, recoil recovery). */
export function dampedSettle(t, freq = 1.6, decay = 6) {
  const c = Math.max(0, t);
  return 1 - Math.exp(-decay * c) * Math.cos(TAU * freq * c);
}

// ---------------------------------------------------------------------------
// Frame-rate independent damping
// ---------------------------------------------------------------------------
export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function shortestAngle(from, to) {
  let diff = ((to - from + Math.PI) % TAU) - Math.PI;
  if (diff < -Math.PI) diff += TAU;
  return diff;
}

export function dampAngle(current, target, lambda, dt) {
  return current + shortestAngle(current, target) * (1 - Math.exp(-lambda * dt));
}

/** Smooth layered pseudo-noise in roughly [-1, 1] for organic micro-motion. */
export function layeredNoise(t, seed = 0) {
  return (
    Math.sin(t * 1.13 + seed) * 0.5 +
    Math.sin(t * 2.71 + seed * 1.7) * 0.3 +
    Math.sin(t * 5.37 + seed * 2.3) * 0.2
  );
}

// ---------------------------------------------------------------------------
// Generic 4-beat strike curve over a single normalised timeline t ∈ [0, 1]
// ---------------------------------------------------------------------------
/**
 * anticipation → explosive strike → follow-through → settle, as one scalar.
 * Dips to -antAmount during anticipation, snaps to 1 + overshoot, then settles to `settleTo`.
 */
export function strikeCurve(
  t,
  {
    anticipationEnd = 0.28,
    antAmount = 0.18,
    strikeEnd = 0.46,
    overshoot = 0.12,
    snap = 5,
    settleTo = 1,
  } = {}
) {
  const c = clamp01(t);
  if (c < anticipationEnd) {
    return -antAmount * easeInOutSine(c / anticipationEnd);
  }
  if (c < strikeEnd) {
    const s = (c - anticipationEnd) / Math.max(1e-4, strikeEnd - anticipationEnd);
    return lerp(-antAmount, 1 + overshoot, snapEase(s, snap));
  }
  const r = (c - strikeEnd) / Math.max(1e-4, 1 - strikeEnd);
  return lerp(1 + overshoot, settleTo, smootherstep(r));
}

// ---------------------------------------------------------------------------
// Strike profiles (weight classes / body mechanics)
// ---------------------------------------------------------------------------
/**
 * rest       – neutral value at the very start of the wind-up (ready pose ≈ 1/3 of the way to strike)
 * coil       – [hip, chest, arm] coil targets (chest coils past hip → torso X-factor separation)
 * antic      – fraction of the wind-up spent reaching full hip coil (distal links arrive later)
 * hipLead    – how far the hips begin unwinding before release (Sekiro "hip-first" snap)
 * snap       – release power (sharper = more explosive)
 * delays     – kinetic-chain release delays for [hip, chest, arm] as fraction of the active window
 * overshoot  – peak past the strike line
 * follow     – extra inertial follow-through during recovery
 * settle     – where the limbs come to rest at the end of recovery
 * depthBack  – how far weight shifts onto the back leg during anticipation
 * tremble    – heavy-attack held-tension vibration amplitude
 */
export const STRIKE_PROFILES = {
  light: {
    rest: 0.34,
    coil: [0.12, 0.02, -0.06],
    antic: 0.6,
    hipLead: 0.16,
    snap: 5.2,
    delays: [0, 0.1, 0.2],
    overshoot: 0.08,
    follow: 0.09,
    settle: 0.62,
    depthBack: 0.5,
    tremble: 0,
  },
  medium: {
    rest: 0.34,
    coil: [0.08, -0.02, -0.1],
    antic: 0.64,
    hipLead: 0.2,
    snap: 5.6,
    delays: [0, 0.12, 0.22],
    overshoot: 0.11,
    follow: 0.13,
    settle: 0.56,
    depthBack: 0.7,
    tremble: 0.004,
  },
  heavy: {
    rest: 0.34,
    coil: [0.04, -0.08, -0.16],
    antic: 0.7,
    hipLead: 0.24,
    snap: 6.4,
    delays: [0, 0.13, 0.26],
    overshoot: 0.15,
    follow: 0.18,
    settle: 0.5,
    depthBack: 0.9,
    tremble: 0.012,
  },
  thrust: {
    rest: 0.36,
    coil: [0.14, 0.06, -0.06],
    antic: 0.55,
    hipLead: 0.12,
    snap: 6.8,
    delays: [0, 0.06, 0.12],
    overshoot: 0.06,
    follow: 0.05,
    settle: 0.66,
    depthBack: 0.62,
    tremble: 0,
  },
  spin: {
    rest: 0.3,
    coil: [0.1, 0.0, -0.05],
    antic: 0.62,
    hipLead: 0.14,
    snap: 3.4,
    delays: [0, 0.06, 0.12],
    overshoot: 0.04,
    follow: 0,
    settle: 1.0,
    depthBack: 0.5,
    tremble: 0.004,
  },
  kick: {
    rest: 0.32,
    coil: [0.12, 0.04, -0.02],
    antic: 0.58,
    hipLead: 0.2,
    snap: 4.8,
    delays: [0, 0.08, 0.16],
    overshoot: 0.1,
    follow: 0.1,
    settle: 0.42,
    depthBack: 0.4,
    tremble: 0,
  },
  plunge: {
    rest: 0.3,
    coil: [0.06, 0.0, -0.08],
    antic: 0.7,
    hipLead: 0.1,
    snap: 3.2,
    delays: [0, 0.05, 0.1],
    overshoot: 0.05,
    follow: 0.04,
    settle: 0.85,
    depthBack: 0.3,
    tremble: 0,
  },
};

// ---------------------------------------------------------------------------
// Strike timeline evaluator (drives Fighter attack poses)
// ---------------------------------------------------------------------------
function windupLink(i, p, pr) {
  // Hip reaches full coil first, chest a beat later, arm/blade last (draw-back drag).
  const reach = clamp(pr.antic + i * 0.13, 0.3, 1);
  let v = lerp(pr.rest, pr.coil[i], easeInOutSine(p / reach));
  // Hip-first release: hips start unwinding while the arm is still finishing its draw (X-factor stretch).
  if (i === 0) v += pr.hipLead * easeInQuad((p - 0.7) / 0.3);
  else if (i === 1) v += pr.hipLead * 0.35 * easeInQuad((p - 0.86) / 0.14);
  return v;
}

function activeLink(i, p, pr, startV) {
  const d = pr.delays[i] || 0;
  const lt = clamp01((p - d) / Math.max(0.05, 1 - d));
  return lerp(startV, 1 + pr.overshoot, snapEase(lt, pr.snap));
}

function recoveryLink(i, p, pr) {
  const peak = 1 + pr.overshoot;
  const delay = 0.08 * i;
  const s = smootherstep(clamp01((p - delay) / (1 - delay)));
  const base = lerp(peak, pr.settle, s);
  // Distal links carry more inertia past the strike line (whip follow-through).
  const followAmt = pr.follow * (0.55 + 0.45 * i);
  const bump = followAmt * Math.sin(Math.PI * clamp01(p / 0.42)) * (1 - p);
  return base + bump;
}

/**
 * Evaluates the 4-beat martial timeline for a Fighter attack object
 * ({ phase, timer, windup, activeEnd, duration }) into normalised kinetic-chain values.
 *
 * @returns {{phase:string,p:number,global:number,hip:number,chest:number,arm:number,
 *            wrist:number,depth:number,coil:number,impact:number,settle:number,tremble:number}}
 */
export function strikeTimeline(atk, profile = STRIKE_PROFILES.light, out = {}) {
  const pr = profile || STRIKE_PROFILES.light;
  const windup = Math.max(0.01, atk.windup || 0.01);
  const activeEnd = Math.max(windup + 0.01, atk.activeEnd || windup + 0.1);
  const duration = Math.max(activeEnd + 0.01, atk.duration || activeEnd + 0.2);
  const t = Math.max(0, atk.timer || 0);
  const phase = atk.phase || (t < windup ? 'windup' : t < activeEnd ? 'active' : 'recovery');

  out.phase = phase;
  out.global = clamp01(t / duration);
  out.tremble = 0;

  if (phase === 'windup') {
    const p = clamp01(t / windup);
    out.p = p;
    out.hip = windupLink(0, p, pr);
    out.chest = windupLink(1, p, pr);
    out.arm = windupLink(2, p, pr);
    const coil = easeInOutSine(p / pr.antic);
    out.coil = coil;
    out.wrist = -0.45 * easeInOutSine(p / Math.min(1, pr.antic + 0.26));
    out.depth = -pr.depthBack * coil;
    out.impact = 0;
    out.settle = 0;
    // Held-tension tremble once fully coiled (heavy attacks)
    if (pr.tremble > 0) {
      const hold = smoothstep(pr.antic, 1, p);
      out.tremble = Math.sin(t * 71) * pr.tremble * hold;
      out.arm += out.tremble;
    }
  } else if (phase === 'active') {
    const p = clamp01((t - windup) / (activeEnd - windup));
    out.p = p;
    out.hip = activeLink(0, p, pr, windupLink(0, 1, pr));
    out.chest = activeLink(1, p, pr, windupLink(1, 1, pr));
    out.arm = activeLink(2, p, pr, windupLink(2, 1, pr));
    out.coil = 1 - easeOutCubic(p * 1.6);
    out.wrist = lerp(-0.45, 0.3, easeOutCubic((p - 0.18) / 0.82));
    out.depth = lerp(-pr.depthBack, 1, snapEase(p * 1.35, 3));
    out.impact = smoothstep(0.45, 0.92, p);
    out.settle = 0;
  } else {
    const p = clamp01((t - activeEnd) / (duration - activeEnd));
    out.p = p;
    out.hip = recoveryLink(0, p, pr);
    out.chest = recoveryLink(1, p, pr);
    out.arm = recoveryLink(2, p, pr);
    out.coil = 0;
    out.wrist = lerp(0.3, 0, easeOutCubic(p * 1.3));
    out.depth = lerp(1, 0.3, smootherstep(p));
    out.impact = 1 - smoothstep(0, 0.38, p);
    out.settle = p;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Gait helpers (planted-foot locomotion)
// ---------------------------------------------------------------------------
/**
 * Asymmetric stance/swing foot cycle.
 * Stance (duty fraction): foot sweeps linearly from +1 (forward) to -1 (back) → constant ground speed, zero slide.
 * Swing: foot eases from -1 back to +1 while lifting.
 */
export function gaitLeg(phase01, duty = 0.5, out = {}) {
  const ph = phase01 - Math.floor(phase01);
  const d = clamp(duty, 0.12, 0.85);
  if (ph < d) {
    const s = ph / d;
    out.sweep = 1 - 2 * s;
    out.lift = 0;
    out.stance = 1;
    out.stanceT = s;
    out.swingT = 0;
  } else {
    const s = (ph - d) / (1 - d);
    out.sweep = -1 + 2 * smootherstep(s);
    out.lift = Math.sin(Math.PI * Math.pow(s, 0.8));
    out.stance = 0;
    out.stanceT = 0;
    out.swingT = s;
  }
  return out;
}

// ---------------------------------------------------------------------------
// M19: Grounded Martial-Arts Shoulder-Roll Curve (0 → 2π, low center-of-mass!)
// ---------------------------------------------------------------------------
/**
 * Evaluates a grounded forward shoulder roll over p ∈ [0, 1]:
 *   - 0.00..0.10 : drop center of mass low toward the terrain (0.92 → 0.42m)
 *   - 0.06..0.75 : tight grounded forward roll 0 → 2π with back tangent to ground + 0.04m
 *   - 0.75..1.00 : spring smoothly back up into a grounded martial crouch
 */
export function dodgeRollCurve(p, out = {}) {
  const t = clamp01(p);
  const rollStart = 0.06;
  const rollEnd = 0.75;
  const spinT = clamp01((t - rollStart) / (rollEnd - rollStart));

  out.pitch = TAU * easeInOutSine(spinT);
  const enterTuck = easeOutCubic(clamp01(t / 0.13));
  const exitSettle = smoothstep(0.75, 1.0, t);
  out.tuck = enterTuck * (1 - exitSettle);
  out.settle = exitSettle;
  // Drop hips low to the ground during roll tuck (0.92 -> 0.42m), springing back up on exit!
  out.hipOffsetY = lerp(0.92, 0.42, out.tuck);
  out.liftY = 0;
  return out;
}

// ---------------------------------------------------------------------------
// Damped spring scalar (critically/under-damped secondary motion: head recoil, jaw, sway)
// ---------------------------------------------------------------------------
export class Spring1D {
  constructor(stiffness = 140, damping = 14, value = 0) {
    this.k = stiffness;
    this.c = damping;
    this.value = value;
    this.velocity = 0;
  }

  impulse(v) {
    this.velocity += v;
    return this;
  }

  update(target, dt) {
    const steps = Math.min(6, Math.max(1, Math.ceil(dt / (1 / 120))));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const accel = (target - this.value) * this.k - this.velocity * this.c;
      this.velocity += accel * h;
      this.value += this.velocity * h;
    }
    return this.value;
  }

  reset(value = 0) {
    this.value = value;
    this.velocity = 0;
  }
}
