/**
 * InkBlade — Weapon Stance, Guard & Sprint Pose Tables
 * ----------------------------------------------------
 * Distinct combat ready postures and guard stances for all 8 weapons + Barehanded
 * (plus boss weapon aliases: spear, staff, sickles).
 *
 * Joint tuple convention:
 *   rs = rightArm.shoulder [x, y, z]
 *   rf = rightArm.forearm  [x, y, z]
 *   w  = weapon            [x, y, z]
 *   ls = leftArm.shoulder  [x, y, z]
 *   lf = leftArm.forearm   [x, y, z]
 *   ow = offhandWeapon     [x, y, z]
 */

import { clamp01, lerp } from './AnimationCurves.js';

export const ARM_KEYS = ['rs', 'rf', 'w', 'ls', 'lf', 'ow'];

export const DEFAULT_ARM_POSE = {
  rs: [-0.4, 0.16, -0.32],
  rf: [-0.75, 0, 0],
  w: [Math.PI * 0.44, 0, 0],
  ls: [-0.45, -0.18, 0.34],
  lf: [-0.78, 0, 0],
  ow: [Math.PI * 0.44, 0, 0],
};

export function mix3(out, a, b, t) {
  out[0] = a[0] + (b[0] - a[0]) * t;
  out[1] = a[1] + (b[1] - a[1]) * t;
  out[2] = a[2] + (b[2] - a[2]) * t;
  return out;
}

export function createPoseScratch() {
  return {
    rs: [0, 0, 0],
    rf: [0, 0, 0],
    w: [0, 0, 0],
    ls: [0, 0, 0],
    lf: [0, 0, 0],
    ow: [0, 0, 0],
  };
}

/**
 * Converts a spin strike's normalised chest value into a smooth 0 → 2π body rotation
 * with subtle anticipation wind-back before the spin unleashes.
 */
export function spinAngle(c, rest = 0.3) {
  if (c <= rest) {
    // Wind-back counter-turn before exploding into the 360° spin
    const wind = (rest - c) / Math.max(0.05, rest);
    return -0.32 * clamp01(wind);
  }
  const t = clamp01((c - rest) / Math.max(0.05, 1.0 - rest));
  return lerp(-0.32, Math.PI * 2, t);
}

// ===========================================================================
// Weapon-Specific Ready Stances (Idle / Combat Ready)
// ===========================================================================
export const READY_POSES = {
  // 1. Twin Ink Blades: Low crouched reverse-grip agile shinobi stance
  twinBlades: {
    height: 0.875,
    width: 0.2,
    lz: 0.24,
    rz: -0.22,
    hipYaw: -0.24,
    lean: 0.14,
    swing: 0.34,
    rs: [-0.34, 0.16, -0.34],
    rf: [-0.74, 0, 0],
    w: [Math.PI * 0.62, 0, 0.18],
    ls: [-0.46, -0.18, 0.36],
    lf: [-0.8, 0, 0],
    ow: [Math.PI * 0.6, 0, -0.18],
  },

  // 2. Heavy Odachi: Grounded Chudan/Jodan two-handed samurai poise
  odachi: {
    height: 0.885,
    width: 0.21,
    lz: 0.22,
    rz: -0.24,
    hipYaw: -0.26,
    lean: 0.08,
    swing: 0.18,
    rs: [-1.05, 0.36, -0.26],
    rf: [-0.98, 0, 0],
    w: [Math.PI * 0.22, 0, 0.24],
    ls: [-0.88, -0.62, 0.42],
    lf: [-1.04, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 3. Crimson Lotus Spear: Long forward-extended dragon-spear guard with rear balance arm
  lotusSpear: {
    height: 0.895,
    width: 0.22,
    lz: 0.26,
    rz: -0.26,
    hipYaw: -0.34,
    lean: 0.1,
    swing: 0.16,
    rs: [-0.62, 0.16, -0.18],
    rf: [-0.48, 0, 0],
    w: [Math.PI * 0.49, 0, 0.06],
    ls: [0.42, -0.35, 0.46],
    lf: [-0.28, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 4. Mountain Iron Staff: Wide-grip Shaolin/Wushu center-line guard
  ironStaff: {
    height: 0.885,
    width: 0.22,
    lz: 0.22,
    rz: -0.22,
    hipYaw: -0.26,
    lean: 0.09,
    swing: 0.16,
    rs: [-0.72, 0.34, -0.38],
    rf: [-0.95, 0, 0],
    w: [Math.PI * 0.24, 0, 0.44],
    ls: [-0.98, -0.52, 0.44],
    lf: [-0.92, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 5. Shadow Twin Sickles: Low predatory mantis/assassin crouch
  shadowSickles: {
    height: 0.845,
    width: 0.22,
    lz: 0.27,
    rz: -0.24,
    hipYaw: -0.28,
    lean: 0.22,
    swing: 0.36,
    rs: [-0.78, 0.28, -0.42],
    rf: [-1.08, 0, 0.22],
    w: [Math.PI * 0.54, 0, -0.25],
    ls: [-0.68, -0.28, 0.45],
    lf: [-1.12, 0, -0.22],
    ow: [Math.PI * 0.56, 0, 0.25],
  },

  // 6. Iron-Ribbed Folding Fan: Graceful Wuxia scholar-warrior poise (left hand behind back)
  ironFan: {
    height: 0.91,
    width: 0.18,
    lz: 0.2,
    rz: -0.2,
    hipYaw: -0.32,
    lean: 0.04,
    swing: 0.22,
    rs: [-0.92, 0.32, -0.22],
    rf: [-1.12, 0, 0.24],
    w: [Math.PI * 0.26, 0.25, 0.28],
    ls: [0.34, -0.36, 0.34],
    lf: [-0.88, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 7. Colossal Greatsword (Zhanmadao): Massive blackened-steel slab resting heroically over right shoulder
  greatsword: {
    height: 0.88,
    width: 0.23,
    lz: 0.2,
    rz: -0.26,
    hipYaw: -0.28,
    lean: 0.06,
    swing: 0.14,
    rs: [-1.82, 0.24, -0.36],
    rf: [-1.08, 0, 0.15],
    w: [-Math.PI * 0.26, 0, 0.18],
    ls: [-0.42, -0.28, 0.34],
    lf: [-0.58, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 8. Bladed Steel Umbrella: Sleek Jianghu parasol poised diagonally ready to thrust or open
  steelUmbrella: {
    height: 0.905,
    width: 0.19,
    lz: 0.22,
    rz: -0.2,
    hipYaw: -0.28,
    lean: 0.05,
    swing: 0.2,
    rs: [-0.84, 0.24, -0.28],
    rf: [-0.88, 0, 0.12],
    w: [Math.PI * 0.32, 0, 0.22],
    ls: [-0.45, -0.26, 0.38],
    lf: [-0.75, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },

  // 9. Barehanded Murim Martial Arts: Shadow Fight 2 / Wing Chun high-lead fist stance
  barehanded: {
    height: 0.885,
    width: 0.2,
    lz: 0.24,
    rz: -0.22,
    hipYaw: -0.3,
    lean: 0.1,
    swing: 0.42,
    rs: [-0.68, 0.22, -0.28],
    rf: [-1.38, 0, 0.16],
    w: [Math.PI * 0.44, 0, 0],
    ls: [-1.05, -0.22, 0.24],
    lf: [-1.15, 0, -0.14],
    ow: [Math.PI * 0.44, 0, 0],
  },
};

// Boss weapon aliases
READY_POSES.spear = READY_POSES.lotusSpear;
READY_POSES.staff = READY_POSES.ironStaff;
READY_POSES.sickles = READY_POSES.shadowSickles;
READY_POSES.swordSaint = READY_POSES.odachi;
READY_POSES.cleavers = READY_POSES.twinBlades;
READY_POSES.parasolFan = READY_POSES.steelUmbrella;
READY_POSES.dragon = READY_POSES.barehanded;
READY_POSES.demonSabre = READY_POSES.greatsword;

// ===========================================================================
// Weapon-Specific Guard Postures
// ===========================================================================
export const GUARD_POSES = {
  default: {
    rs: [-1.12, 0.42, 0.58],
    rf: [-0.98, 0, 0.42],
    w: [Math.PI * 0.18, 0, 0.62],
    ls: [-0.98, -0.35, -0.35],
    lf: [-1.12, 0, 0],
    ow: [Math.PI * 0.22, 0, -0.58],
  },
  steelUmbrella: {
    // Open spinning steel parasol held forward as an iron shield
    rs: [-1.38, 0.12, -0.06],
    rf: [-0.24, 0, 0],
    w: [Math.PI * 0.5, 0, 0],
    ls: [-1.05, -0.45, 0.35],
    lf: [-0.85, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },
  barehanded: {
    // High cross-forearm Wing Chun / Shadow Fight 2 defensive guard
    rs: [-1.24, 0.32, 0.42],
    rf: [-1.42, 0, 0.36],
    w: [Math.PI * 0.44, 0, 0],
    ls: [-1.12, -0.34, -0.34],
    lf: [-1.32, 0, -0.25],
    ow: [Math.PI * 0.44, 0, 0],
  },
  greatsword: {
    // Massive broad blade braced diagonally across torso
    rs: [-1.02, 0.48, 0.44],
    rf: [-0.86, 0, 0.36],
    w: [Math.PI * 0.16, 0, 0.58],
    ls: [-1.12, -0.52, -0.18],
    lf: [-1.05, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },
  ironFan: {
    // Open iron-ribbed fan angled crisply across face/throat
    rs: [-1.26, 0.46, 0.42],
    rf: [-1.18, 0, 0.34],
    w: [Math.PI * 0.22, 0.3, 0.42],
    ls: [-0.72, -0.32, 0.28],
    lf: [-1.15, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },
  lotusSpear: {
    // Shaft braced diagonally across chest
    rs: [-0.95, 0.38, 0.36],
    rf: [-0.82, 0, 0.24],
    w: [Math.PI * 0.28, 0, 0.52],
    ls: [-1.05, -0.44, -0.12],
    lf: [-0.92, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },
  ironStaff: {
    // Centered Shaolin two-hand horizontal brace
    rs: [-1.04, 0.42, 0.42],
    rf: [-0.94, 0, 0.28],
    w: [Math.PI * 0.22, 0, 0.56],
    ls: [-1.08, -0.46, -0.18],
    lf: [-0.96, 0, 0],
    ow: [Math.PI * 0.44, 0, 0],
  },
};
GUARD_POSES.spear = GUARD_POSES.lotusSpear;
GUARD_POSES.staff = GUARD_POSES.ironStaff;
GUARD_POSES.swordSaint = GUARD_POSES.default;
GUARD_POSES.cleavers = GUARD_POSES.default;
GUARD_POSES.parasolFan = GUARD_POSES.steelUmbrella;
GUARD_POSES.dragon = GUARD_POSES.barehanded;
GUARD_POSES.demonSabre = GUARD_POSES.greatsword;

// ===========================================================================
// Shinobi / Samurai Sprint Arm Poses
// ===========================================================================
export const SPRINT_POSE = {
  swing: 0.42,
  rs: [0.58, -0.12, -0.28],
  rf: [-0.42, 0, 0],
  w: [Math.PI * 0.62, 0, 0.12],
  ls: [-0.45, 0.1, 0.28],
  lf: [-0.95, 0, 0],
  ow: [Math.PI * 0.62, 0, -0.12],
};

export const SPRINT_POSE_DUAL = {
  swing: 0.34,
  rs: [0.58, -0.12, -0.28],
  rf: [-0.42, 0, 0],
  w: [Math.PI * 0.62, 0, 0.12],
  ls: [0.52, 0.1, 0.28],
  lf: [-0.45, 0, 0],
  ow: [Math.PI * 0.62, 0, -0.12],
};

export const SPRINT_POSE_BARE = {
  swing: 0.85,
  rs: [-0.28, 0.08, -0.22],
  rf: [-1.35, 0, 0],
  w: [Math.PI * 0.44, 0, 0],
  ls: [-0.28, -0.08, 0.22],
  lf: [-1.35, 0, 0],
  ow: [Math.PI * 0.44, 0, 0],
};

export function getReadyPose(weaponType) {
  return READY_POSES[weaponType] || READY_POSES.twinBlades;
}

export function getGuardPose(weaponType) {
  return GUARD_POSES[weaponType] || GUARD_POSES.default;
}

// ===========================================================================
// Attack Style & Weight Classification Sets
// ===========================================================================
export const HEAVY_STYLES = new Set([
  'heavyCleave',
  'redKiller',
  'heavySpin',
  'blueBrutal',
  'bareQiPalm',
  'bareShoulderCheck',
  'kickAxeDrop',
  'umbrellaWhirlwind',
  'execution',
]);

export const SPIN_STYLES = new Set([
  'spinFinisher',
  'heavySpin',
  'blueBrutal',
  'bareTornado',
  'kickLowSweep',
  'umbrellaWhirlwind',
]);

export const THRUST_STYLES = new Set([
  'umbrellaThrust',
  'bareJab',
  'barePalm',
  'bareShoulderCheck',
  'kickSnap',
  'execution',
]);

export const WIDE_STANCE_STYLES = new Set([
  'heavyCleave',
  'redKiller',
  'heavySpin',
  'blueBrutal',
  'twinCross',
  'bareQiPalm',
  'bareShoulderCheck',
]);

export const KNOWN_STYLES = new Set([
  'aerialPlunge',
  'bareJab',
  'barePalm',
  'bareShoulderCheck',
  'bareRoundhouse',
  'bareTornado',
  'bareQiPalm',
  'bareFlyingKick',
  'kickLowSweep',
  'kickSnap',
  'kickRoundhouse',
  'kickAxeDrop',
  'umbrellaThrust',
  'umbrellaWhirlwind',
  'slashRightToLeft',
  'dodgeCounter',
  'slashLeftToRight',
  'sprintSlash',
  'twinCross',
  'spinFinisher',
  'heavySpin',
  'blueBrutal',
  'heavyCleave',
  'redKiller',
  'switchStrike',
  'execution',
]);

export const MEDIUM_WEAPONS = new Set(['odachi', 'lotusSpear', 'spear', 'ironStaff', 'staff']);
export const THRUST_WEAPONS = new Set(['lotusSpear', 'spear', 'steelUmbrella']);
