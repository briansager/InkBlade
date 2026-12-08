import * as THREE from 'three';
import { BossAI } from './BossAI.js';
import { resolveWorldCollision } from '../world/OpenWorld.js';
import { WEAPON_CATALOG } from '../progression/Inventory.js';
import { getMartialManual } from '../progression/MartialManuals.js';

const DEFLECT_WINDOW = 0.21;
const GHOSTSTEP_WINDOW = 0.26;
const PERFECT_DODGE_WINDOW = 0.28;

const ATTACKS = {
  // === PLAYER: TWIN INK BLADES (Fast 4-hit combo + agile heavy) ===
  twin1: {
    name: 'twin1',
    style: 'slashRightToLeft',
    windup: 0.1,
    activeEnd: 0.2,
    duration: 0.36,
    hpDamage: 11,
    postureDamage: 15,
    range: 2.55,
    lungeSpeed: 6.2,
    hitstop: 0.04,
    trauma: 0.18,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  twin2: {
    name: 'twin2',
    style: 'slashLeftToRight',
    windup: 0.09,
    activeEnd: 0.19,
    duration: 0.35,
    hpDamage: 12,
    postureDamage: 16,
    range: 2.6,
    lungeSpeed: 6.5,
    hitstop: 0.04,
    trauma: 0.2,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  twin3: {
    name: 'twin3',
    style: 'twinCross',
    windup: 0.11,
    activeEnd: 0.23,
    duration: 0.4,
    hpDamage: 16,
    postureDamage: 22,
    range: 2.7,
    lungeSpeed: 7.0,
    hitstop: 0.05,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  twin4: {
    name: 'twin4',
    style: 'spinFinisher',
    windup: 0.14,
    activeEnd: 0.29,
    duration: 0.5,
    hpDamage: 22,
    postureDamage: 28,
    range: 2.85,
    lungeSpeed: 8.0,
    hitstop: 0.065,
    trauma: 0.36,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  twinHeavy: {
    name: 'twinHeavy',
    style: 'twinCross',
    windup: 0.22,
    activeEnd: 0.35,
    duration: 0.58,
    hpDamage: 22,
    postureDamage: 38,
    range: 2.9,
    lungeSpeed: 8.2,
    hitstop: 0.075,
    trauma: 0.4,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },

  // === PLAYER: HEAVY ODACHI (Wide arcs, massive posture damage) ===
  odachi1: {
    name: 'odachi1',
    style: 'slashRightToLeft',
    windup: 0.2,
    activeEnd: 0.34,
    duration: 0.58,
    hpDamage: 22,
    postureDamage: 32,
    range: 3.35,
    lungeSpeed: 5.8,
    hitstop: 0.055,
    trauma: 0.32,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  odachi2: {
    name: 'odachi2',
    style: 'slashLeftToRight',
    windup: 0.19,
    activeEnd: 0.33,
    duration: 0.58,
    hpDamage: 25,
    postureDamage: 36,
    range: 3.4,
    lungeSpeed: 6.2,
    hitstop: 0.06,
    trauma: 0.36,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  odachi3: {
    name: 'odachi3',
    style: 'heavyCleave',
    windup: 0.26,
    activeEnd: 0.41,
    duration: 0.72,
    hpDamage: 32,
    postureDamage: 46,
    range: 3.55,
    lungeSpeed: 7.4,
    hitstop: 0.085,
    trauma: 0.5,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },
  odachiHeavy: {
    name: 'odachiHeavy',
    style: 'heavyCleave',
    windup: 0.34,
    activeEnd: 0.48,
    duration: 0.78,
    hpDamage: 36,
    postureDamage: 62,
    range: 3.65,
    lungeSpeed: 8.0,
    hitstop: 0.095,
    trauma: 0.56,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },

  // === PLAYER: CRIMSON LOTUS SPEAR (Long-reach thrusts & wide sweeps) ===
  spear1: {
    name: 'spear1',
    style: 'execution',
    windup: 0.13,
    activeEnd: 0.25,
    duration: 0.44,
    hpDamage: 18,
    postureDamage: 24,
    range: 3.95,
    lungeSpeed: 7.0,
    hitstop: 0.045,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  spear2: {
    name: 'spear2',
    style: 'slashLeftToRight',
    windup: 0.14,
    activeEnd: 0.27,
    duration: 0.46,
    hpDamage: 20,
    postureDamage: 28,
    range: 4.05,
    lungeSpeed: 6.4,
    hitstop: 0.05,
    trauma: 0.28,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  spear3: {
    name: 'spear3',
    style: 'spinFinisher',
    windup: 0.17,
    activeEnd: 0.32,
    duration: 0.56,
    hpDamage: 27,
    postureDamage: 38,
    range: 4.2,
    lungeSpeed: 8.4,
    hitstop: 0.07,
    trauma: 0.4,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  spearHeavy: {
    name: 'spearHeavy',
    style: 'execution',
    windup: 0.26,
    activeEnd: 0.4,
    duration: 0.68,
    hpDamage: 33,
    postureDamage: 52,
    range: 4.45,
    lungeSpeed: 10.5,
    hitstop: 0.085,
    trauma: 0.5,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },

  // === PLAYER: MOUNTAIN IRON STAFF (Heavy blunt + radial shockwave finisher) ===
  staff1: {
    name: 'staff1',
    style: 'slashRightToLeft',
    windup: 0.17,
    activeEnd: 0.31,
    duration: 0.52,
    hpDamage: 20,
    postureDamage: 34,
    range: 3.45,
    lungeSpeed: 5.6,
    hitstop: 0.055,
    trauma: 0.3,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  staff2: {
    name: 'staff2',
    style: 'slashLeftToRight',
    windup: 0.16,
    activeEnd: 0.3,
    duration: 0.52,
    hpDamage: 22,
    postureDamage: 38,
    range: 3.55,
    lungeSpeed: 6.0,
    hitstop: 0.06,
    trauma: 0.34,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  staff3: {
    name: 'staff3',
    style: 'heavyCleave',
    windup: 0.24,
    activeEnd: 0.4,
    duration: 0.68,
    hpDamage: 30,
    postureDamage: 54,
    range: 4.15,
    lungeSpeed: 7.0,
    hitstop: 0.09,
    trauma: 0.52,
    isHeavy: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },
  staffHeavy: {
    name: 'staffHeavy',
    style: 'heavyCleave',
    windup: 0.3,
    activeEnd: 0.45,
    duration: 0.74,
    hpDamage: 34,
    postureDamage: 66,
    range: 4.35,
    lungeSpeed: 7.4,
    hitstop: 0.1,
    trauma: 0.6,
    isHeavy: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },

  // === PLAYER: SHADOW TWIN SICKLES (Ultra-fast flanking 4-hit dual flurry) ===
  sickle1: {
    name: 'sickle1',
    style: 'slashRightToLeft',
    windup: 0.08,
    activeEnd: 0.17,
    duration: 0.31,
    hpDamage: 12,
    postureDamage: 17,
    range: 2.65,
    lungeSpeed: 6.8,
    hitstop: 0.035,
    trauma: 0.18,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  sickle2: {
    name: 'sickle2',
    style: 'slashLeftToRight',
    windup: 0.08,
    activeEnd: 0.17,
    duration: 0.31,
    hpDamage: 13,
    postureDamage: 18,
    range: 2.7,
    lungeSpeed: 7.2,
    hitstop: 0.035,
    trauma: 0.2,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  sickle3: {
    name: 'sickle3',
    style: 'twinCross',
    windup: 0.09,
    activeEnd: 0.2,
    duration: 0.36,
    hpDamage: 17,
    postureDamage: 24,
    range: 2.85,
    lungeSpeed: 7.8,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  sickle4: {
    name: 'sickle4',
    style: 'spinFinisher',
    windup: 0.12,
    activeEnd: 0.25,
    duration: 0.45,
    hpDamage: 24,
    postureDamage: 32,
    range: 3.0,
    lungeSpeed: 8.8,
    hitstop: 0.06,
    trauma: 0.36,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  sickleHeavy: {
    name: 'sickleHeavy',
    style: 'twinCross',
    windup: 0.19,
    activeEnd: 0.32,
    duration: 0.54,
    hpDamage: 25,
    postureDamage: 42,
    range: 3.1,
    lungeSpeed: 9.0,
    hitstop: 0.07,
    trauma: 0.42,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },

  // === PLAYER: SWITCH-STRIKE, EXPANDED 4TH FINISHERS, SPRINT/DODGE/PLUNGE & SPIN HEAVY ===
  odachi4: {
    name: 'odachi4',
    style: 'heavyCleave',
    windup: 0.24,
    activeEnd: 0.4,
    duration: 0.68,
    hpDamage: 36,
    postureDamage: 56,
    range: 4.0,
    lungeSpeed: 9.2,
    hitstop: 0.07,
    trauma: 0.5,
    isHeavy: true,
    isExecution: false,
    flashType: null,
  },
  spear4: {
    name: 'spear4',
    style: 'spinFinisher',
    windup: 0.16,
    activeEnd: 0.3,
    duration: 0.56,
    hpDamage: 30,
    postureDamage: 42,
    range: 4.4,
    lungeSpeed: 9.5,
    hitstop: 0.065,
    trauma: 0.42,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  staff4: {
    name: 'staff4',
    style: 'spinFinisher',
    windup: 0.18,
    activeEnd: 0.34,
    duration: 0.62,
    hpDamage: 32,
    postureDamage: 58,
    range: 4.1,
    lungeSpeed: 8.4,
    hitstop: 0.075,
    trauma: 0.48,
    isHeavy: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },
  heavySpin: {
    name: 'heavySpin',
    style: 'heavySpin',
    windup: 0.22,
    activeEnd: 0.38,
    duration: 0.66,
    hpDamage: 34,
    postureDamage: 62,
    range: 4.1,
    lungeSpeed: 8.6,
    hitstop: 0.075,
    trauma: 0.52,
    isHeavy: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },

  // === M14: BAREHANDED MARTIAL ARTS (Crisp Readable Punches, Palms, Shoulder Ram, Tornado Kick & Qi Palm Blast) ===
  bare1: {
    name: 'bare1',
    style: 'bareJab',
    windup: 0.11,
    activeEnd: 0.26,
    duration: 0.42,
    hpDamage: 12,
    postureDamage: 17,
    range: 2.55,
    lungeSpeed: 3.4,
    hitstop: 0.03,
    trauma: 0.16,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  bare2: {
    name: 'bare2',
    style: 'barePalm',
    windup: 0.11,
    activeEnd: 0.27,
    duration: 0.44,
    hpDamage: 15,
    postureDamage: 22,
    range: 2.65,
    lungeSpeed: 3.8,
    hitstop: 0.035,
    trauma: 0.2,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  bare3: {
    name: 'bare3',
    style: 'bareShoulderCheck',
    windup: 0.14,
    activeEnd: 0.3,
    duration: 0.48,
    hpDamage: 21,
    postureDamage: 36,
    range: 2.85,
    lungeSpeed: 5.2,
    hitstop: 0.055,
    trauma: 0.32,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  bare4: {
    name: 'bare4',
    style: 'bareUppercut',
    windup: 0.14,
    activeEnd: 0.32,
    duration: 0.54,
    hpDamage: 26,
    postureDamage: 40,
    range: 2.95,
    lungeSpeed: 4.5,
    hitstop: 0.065,
    trauma: 0.38,
    isHeavy: false,
    isKick: false,
    isExecution: false,
    flashType: null,
  },
  bareHeavy: {
    name: 'bareHeavy',
    style: 'bareQiPalm',
    windup: 0.26,
    activeEnd: 0.46,
    duration: 0.72,
    hpDamage: 30,
    postureDamage: 54,
    range: 4.3,
    lungeSpeed: 4.4,
    hitstop: 0.075,
    trauma: 0.48,
    isHeavy: true,
    isExecution: false,
    qiPalmWave: true,
    flashType: null,
  },
  bareSprint: {
    name: 'bareSprint',
    style: 'bareFlyingKick',
    windup: 0.1,
    activeEnd: 0.28,
    duration: 0.48,
    hpDamage: 23,
    postureDamage: 34,
    range: 3.2,
    lungeSpeed: 11.4,
    hitstop: 0.055,
    trauma: 0.34,
    isHeavy: false,
    isKick: true,
    isExecution: false,
    flashType: null,
  },
  bareFlyingKick: {
    name: 'bareFlyingKick',
    style: 'bareFlyingKick',
    windup: 0.1,
    activeEnd: 0.28,
    duration: 0.48,
    hpDamage: 24,
    postureDamage: 36,
    range: 3.25,
    lungeSpeed: 11.6,
    hitstop: 0.058,
    trauma: 0.36,
    isHeavy: false,
    isKick: true,
    isExecution: false,
    flashType: null,
  },

  // === M16: INTEGRATED 4-STAGE MARTIAL ARTS KICK CHAIN (Usable Barehanded OR Woven Mid-Weapon Combo!) ===
  kick1: {
    name: 'kick1',
    style: 'kickLowSweep',
    windup: 0.09,
    activeEnd: 0.22,
    duration: 0.38,
    hpDamage: 14,
    postureDamage: 34, // High posture-break Low Shin Sweep!
    range: 2.75,
    lungeSpeed: 6.4,
    hitstop: 0.042,
    trauma: 0.24,
    isHeavy: false,
    isKick: true,
    isExecution: false,
    flashType: null,
  },
  kick2: {
    name: 'kick2',
    style: 'kickSnap',
    windup: 0.08,
    activeEnd: 0.19,
    duration: 0.34,
    hpDamage: 18,
    postureDamage: 26,
    range: 2.95,
    lungeSpeed: 7.4,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isKick: true,
    isExecution: false,
    flashType: null,
  },
  kick3: {
    name: 'kick3',
    style: 'kickRoundhouse',
    windup: 0.11,
    activeEnd: 0.23,
    duration: 0.42,
    hpDamage: 23,
    postureDamage: 34,
    range: 3.05,
    lungeSpeed: 8.2,
    hitstop: 0.055,
    trauma: 0.34,
    isHeavy: false,
    isKick: true,
    isExecution: false,
    flashType: null,
  },
  kick4: {
    name: 'kick4',
    style: 'kickAxeDrop',
    windup: 0.16,
    activeEnd: 0.32,
    duration: 0.56,
    hpDamage: 30,
    postureDamage: 48,
    range: 3.3,
    lungeSpeed: 8.8,
    hitstop: 0.075,
    trauma: 0.46,
    isHeavy: true,
    isKick: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },

  // === M14: IRON-RIBBED FOLDING FAN (Tessen — Razor Wind Arcs & Boomerang Fan Toss) ===
  fan1: {
    name: 'fan1',
    style: 'slashRightToLeft',
    windup: 0.09,
    activeEnd: 0.19,
    duration: 0.34,
    hpDamage: 14,
    postureDamage: 18,
    range: 2.8,
    lungeSpeed: 6.8,
    hitstop: 0.032,
    trauma: 0.18,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  fan2: {
    name: 'fan2',
    style: 'slashLeftToRight',
    windup: 0.09,
    activeEnd: 0.19,
    duration: 0.34,
    hpDamage: 16,
    postureDamage: 20,
    range: 2.85,
    lungeSpeed: 7.0,
    hitstop: 0.035,
    trauma: 0.2,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  fan3: {
    name: 'fan3',
    style: 'twinCross',
    windup: 0.11,
    activeEnd: 0.23,
    duration: 0.4,
    hpDamage: 20,
    postureDamage: 26,
    range: 3.05,
    lungeSpeed: 7.6,
    hitstop: 0.048,
    trauma: 0.28,
    isHeavy: false,
    isExecution: false,
    windWaveOnActive: true,
    flashType: null,
  },
  fan4: {
    name: 'fan4',
    style: 'spinFinisher',
    windup: 0.13,
    activeEnd: 0.28,
    duration: 0.48,
    hpDamage: 26,
    postureDamage: 34,
    range: 3.25,
    lungeSpeed: 8.4,
    hitstop: 0.06,
    trauma: 0.36,
    isHeavy: false,
    isExecution: false,
    windWaveOnActive: true,
    flashType: null,
  },
  fanHeavy: {
    name: 'fanHeavy',
    style: 'spinFinisher',
    windup: 0.22,
    activeEnd: 0.36,
    duration: 0.6,
    hpDamage: 26,
    postureDamage: 42,
    range: 3.4,
    lungeSpeed: 6.4,
    hitstop: 0.065,
    trauma: 0.4,
    isHeavy: true,
    isExecution: false,
    boomerangFan: true,
    flashType: null,
  },

  // === M14: XUAN IRON GREATSWORD (Colossal Zhanmadao — High Hyper-Armor & Ground-Cracking Slam) ===
  great1: {
    name: 'great1',
    style: 'slashRightToLeft',
    windup: 0.24,
    activeEnd: 0.4,
    duration: 0.66,
    hpDamage: 28,
    postureDamage: 42,
    range: 3.9,
    lungeSpeed: 6.0,
    hitstop: 0.065,
    trauma: 0.4,
    isHeavy: false,
    isExecution: false,
    hasHyperArmor: true,
    flashType: null,
  },
  great2: {
    name: 'great2',
    style: 'slashLeftToRight',
    windup: 0.23,
    activeEnd: 0.39,
    duration: 0.65,
    hpDamage: 32,
    postureDamage: 46,
    range: 3.95,
    lungeSpeed: 6.4,
    hitstop: 0.07,
    trauma: 0.44,
    isHeavy: false,
    isExecution: false,
    hasHyperArmor: true,
    flashType: null,
  },
  great3: {
    name: 'great3',
    style: 'heavySpin',
    windup: 0.26,
    activeEnd: 0.44,
    duration: 0.72,
    hpDamage: 38,
    postureDamage: 56,
    range: 4.15,
    lungeSpeed: 7.4,
    hitstop: 0.08,
    trauma: 0.52,
    isHeavy: true,
    isExecution: false,
    hasHyperArmor: true,
    flashType: null,
  },
  great4: {
    name: 'great4',
    style: 'heavyCleave',
    windup: 0.3,
    activeEnd: 0.48,
    duration: 0.8,
    hpDamage: 46,
    postureDamage: 68,
    range: 4.3,
    lungeSpeed: 8.2,
    hitstop: 0.095,
    trauma: 0.62,
    isHeavy: true,
    isExecution: false,
    hasHyperArmor: true,
    shockwaveOnActive: true,
    flashType: null,
  },
  greatHeavy: {
    name: 'greatHeavy',
    style: 'heavyCleave',
    windup: 0.38,
    activeEnd: 0.56,
    duration: 0.9,
    hpDamage: 52,
    postureDamage: 82,
    range: 4.5,
    lungeSpeed: 8.6,
    hitstop: 0.105,
    trauma: 0.7,
    isHeavy: true,
    isExecution: false,
    hasHyperArmor: true,
    shockwaveOnActive: true,
    flashType: null,
  },

  // === M14: BLADED STEEL UMBRELLA (Jianghu Parasol — Razor Rapier Thrusts & Petal Whirlwind Heavy) ===
  umb1: {
    name: 'umb1',
    style: 'umbrellaThrust',
    windup: 0.11,
    activeEnd: 0.22,
    duration: 0.38,
    hpDamage: 17,
    postureDamage: 22,
    range: 3.25,
    lungeSpeed: 7.6,
    hitstop: 0.038,
    trauma: 0.22,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  umb2: {
    name: 'umb2',
    style: 'slashLeftToRight',
    windup: 0.12,
    activeEnd: 0.24,
    duration: 0.4,
    hpDamage: 19,
    postureDamage: 25,
    range: 3.15,
    lungeSpeed: 6.8,
    hitstop: 0.042,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  umb3: {
    name: 'umb3',
    style: 'umbrellaThrust',
    windup: 0.12,
    activeEnd: 0.24,
    duration: 0.42,
    hpDamage: 23,
    postureDamage: 32,
    range: 3.4,
    lungeSpeed: 8.4,
    hitstop: 0.052,
    trauma: 0.3,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  umb4: {
    name: 'umb4',
    style: 'umbrellaWhirlwind',
    windup: 0.15,
    activeEnd: 0.32,
    duration: 0.56,
    hpDamage: 28,
    postureDamage: 40,
    range: 3.55,
    lungeSpeed: 7.8,
    hitstop: 0.065,
    trauma: 0.4,
    isHeavy: false,
    isExecution: false,
    petalWhirlwind: true,
    flashType: null,
  },
  umbHeavy: {
    name: 'umbHeavy',
    style: 'umbrellaWhirlwind',
    windup: 0.24,
    activeEnd: 0.44,
    duration: 0.72,
    hpDamage: 35,
    postureDamage: 56,
    range: 4.0,
    lungeSpeed: 8.0,
    hitstop: 0.075,
    trauma: 0.5,
    isHeavy: true,
    isExecution: false,
    petalWhirlwind: true,
    flashType: null,
  },
  sprintSlash: {
    name: 'sprintSlash',
    style: 'sprintSlash',
    windup: 0.11,
    activeEnd: 0.25,
    duration: 0.46,
    hpDamage: 22,
    postureDamage: 28,
    range: 3.55,
    lungeSpeed: 13.5,
    hitstop: 0.045,
    trauma: 0.3,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  dodgeCounter: {
    name: 'dodgeCounter',
    style: 'dodgeCounter',
    windup: 0.08,
    activeEnd: 0.2,
    duration: 0.4,
    hpDamage: 26,
    postureDamage: 36,
    range: 3.6,
    lungeSpeed: 12.2,
    hitstop: 0.055,
    trauma: 0.36,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  aerialPlunge: {
    name: 'aerialPlunge',
    style: 'aerialPlunge',
    windup: 0.1,
    activeEnd: 0.48,
    duration: 0.72,
    hpDamage: 38,
    postureDamage: 64,
    range: 4.4,
    lungeSpeed: 5.5,
    hitstop: 0.085,
    trauma: 0.58,
    isHeavy: true,
    isExecution: false,
    shockwaveOnActive: true,
    flashType: null,
  },
  switchStrike: {
    name: 'switchStrike',
    style: 'switchStrike',
    windup: 0.09,
    activeEnd: 0.21,
    duration: 0.4,
    hpDamage: 18,
    postureDamage: 28,
    range: 3.15,
    lungeSpeed: 8.6,
    hitstop: 0.06,
    trauma: 0.34,
    isHeavy: false,
    isExecution: false,
    flashType: null,
  },
  execution: {
    name: 'execution',
    style: 'execution',
    windup: 0.18,
    activeEnd: 0.36,
    duration: 0.68,
    hpDamage: 78,
    postureDamage: 0,
    range: 3.7,
    lungeSpeed: 9.5,
    hitstop: 0.13,
    trauma: 0.78,
    isHeavy: true,
    isExecution: true,
    flashType: null,
  },

  // === BOSS: PHASE 1 & SHARED MOVES ===
  bossDashSlash: {
    name: 'bossDashSlash',
    style: 'slashRightToLeft',
    windup: 0.42,
    activeEnd: 0.58,
    duration: 0.94,
    hpDamage: 18,
    postureDamage: 24,
    range: 3.5,
    lungeSpeed: 13.8,
    hitstop: 0.055,
    trauma: 0.34,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  bossNormal2_1: {
    name: 'bossNormal2_1',
    style: 'slashRightToLeft',
    windup: 0.42,
    activeEnd: 0.54,
    duration: 0.7,
    hpDamage: 14,
    postureDamage: 20,
    range: 3.15,
    lungeSpeed: 5.8,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossNormal2_2',
  },
  bossNormal2_2: {
    name: 'bossNormal2_2',
    style: 'slashLeftToRight',
    windup: 0.32,
    activeEnd: 0.45,
    duration: 0.86,
    hpDamage: 18,
    postureDamage: 26,
    range: 3.25,
    lungeSpeed: 6.6,
    hitstop: 0.055,
    trauma: 0.34,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  bossNormal3_1: {
    name: 'bossNormal3_1',
    style: 'slashRightToLeft',
    windup: 0.38,
    activeEnd: 0.5,
    duration: 0.64,
    hpDamage: 12,
    postureDamage: 18,
    range: 3.1,
    lungeSpeed: 5.6,
    hitstop: 0.04,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossNormal3_2',
  },
  bossNormal3_2: {
    name: 'bossNormal3_2',
    style: 'slashLeftToRight',
    windup: 0.26,
    activeEnd: 0.38,
    duration: 0.54,
    hpDamage: 14,
    postureDamage: 20,
    range: 3.15,
    lungeSpeed: 6.2,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossNormal3_3',
  },
  bossNormal3_3: {
    name: 'bossNormal3_3',
    style: 'heavyCleave',
    windup: 0.36,
    activeEnd: 0.5,
    duration: 0.92,
    hpDamage: 22,
    postureDamage: 32,
    range: 3.35,
    lungeSpeed: 7.4,
    hitstop: 0.08,
    trauma: 0.44,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },

  // === BOSS: BLUE FLASH & RED FLASH ===
  bossBlueBrutal1: {
    name: 'bossBlueBrutal1',
    style: 'blueBrutal',
    windup: 0.54,
    activeEnd: 0.7,
    duration: 0.84,
    hpDamage: 20,
    postureDamage: 34,
    range: 3.55,
    lungeSpeed: 10.2,
    hitstop: 0.06,
    trauma: 0.38,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: 'bossBlueBrutal2',
  },
  bossBlueBrutal2: {
    name: 'bossBlueBrutal2',
    style: 'blueBrutal',
    windup: 0.22,
    activeEnd: 0.36,
    duration: 0.84,
    hpDamage: 22,
    postureDamage: 36,
    range: 3.55,
    lungeSpeed: 8.8,
    hitstop: 0.075,
    trauma: 0.44,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },
  bossRedKiller: {
    name: 'bossRedKiller',
    style: 'redKiller',
    windup: 0.62,
    activeEnd: 0.78,
    duration: 1.18,
    hpDamage: 36,
    postureDamage: 65,
    range: 3.75,
    lungeSpeed: 8.6,
    hitstop: 0.1,
    trauma: 0.62,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    nextAttack: null,
  },

  // === BOSS PHASE 2: 4-HIT RELENTLESS COMBO ENDING IN BLUE FLASH ===
  bossP2Relentless1: {
    name: 'bossP2Relentless1',
    style: 'slashRightToLeft',
    windup: 0.32,
    activeEnd: 0.42,
    duration: 0.52,
    hpDamage: 12,
    postureDamage: 18,
    range: 3.15,
    lungeSpeed: 6.4,
    hitstop: 0.035,
    trauma: 0.22,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossP2Relentless2',
  },
  bossP2Relentless2: {
    name: 'bossP2Relentless2',
    style: 'slashLeftToRight',
    windup: 0.22,
    activeEnd: 0.32,
    duration: 0.42,
    hpDamage: 13,
    postureDamage: 20,
    range: 3.2,
    lungeSpeed: 6.8,
    hitstop: 0.035,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossP2Relentless3',
  },
  bossP2Relentless3: {
    name: 'bossP2Relentless3',
    style: 'slashRightToLeft',
    windup: 0.22,
    activeEnd: 0.33,
    duration: 0.46,
    hpDamage: 15,
    postureDamage: 22,
    range: 3.25,
    lungeSpeed: 7.2,
    hitstop: 0.04,
    trauma: 0.28,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossP2BlueFinisher',
  },
  bossP2BlueFinisher: {
    name: 'bossP2BlueFinisher',
    style: 'blueBrutal',
    windup: 0.48,
    activeEnd: 0.64,
    duration: 0.92,
    hpDamage: 24,
    postureDamage: 40,
    range: 3.65,
    lungeSpeed: 10.8,
    hitstop: 0.08,
    trauma: 0.48,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },

  // === SOVEREIGN OF THE UNWRITTEN SCROLL (3-PHASE FINAL BOSS) ===
  sovGlaive1: {
    name: 'sovGlaive1',
    style: 'slashRightToLeft',
    windup: 0.38,
    activeEnd: 0.52,
    duration: 0.68,
    hpDamage: 18,
    postureDamage: 26,
    range: 4.1,
    lungeSpeed: 7.4,
    hitstop: 0.05,
    trauma: 0.32,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'sovGlaive2',
  },
  sovGlaive2: {
    name: 'sovGlaive2',
    style: 'slashLeftToRight',
    windup: 0.28,
    activeEnd: 0.42,
    duration: 0.82,
    hpDamage: 22,
    postureDamage: 32,
    range: 4.25,
    lungeSpeed: 8.2,
    hitstop: 0.065,
    trauma: 0.4,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  sovBlueDash: {
    name: 'sovBlueDash',
    style: 'blueBrutal',
    windup: 0.48,
    activeEnd: 0.64,
    duration: 0.92,
    hpDamage: 26,
    postureDamage: 42,
    range: 4.5,
    lungeSpeed: 13.5,
    hitstop: 0.08,
    trauma: 0.48,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },
  sovRedCleave: {
    name: 'sovRedCleave',
    style: 'redKiller',
    windup: 0.6,
    activeEnd: 0.78,
    duration: 1.15,
    hpDamage: 38,
    postureDamage: 68,
    range: 4.5,
    lungeSpeed: 9.8,
    hitstop: 0.1,
    trauma: 0.64,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    shockwaveOnActive: true,
    nextAttack: null,
  },
  sovP2Feint: {
    name: 'sovP2Feint',
    style: 'slashLeftToRight',
    windup: 0.24,
    activeEnd: 0.26,
    duration: 0.3,
    hpDamage: 0,
    postureDamage: 0,
    range: 0,
    lungeSpeed: 5.5,
    hitstop: 0,
    trauma: 0,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'sovBlueDash',
  },
  sovP2WaveSlam: {
    name: 'sovP2WaveSlam',
    style: 'heavyCleave',
    windup: 0.46,
    activeEnd: 0.62,
    duration: 0.98,
    hpDamage: 28,
    postureDamage: 46,
    range: 4.8,
    lungeSpeed: 7.2,
    hitstop: 0.09,
    trauma: 0.56,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    shockwaveOnActive: true,
    nextAttack: null,
  },
  sovP3Cataclysm1: {
    name: 'sovP3Cataclysm1',
    style: 'slashRightToLeft',
    windup: 0.28,
    activeEnd: 0.38,
    duration: 0.46,
    hpDamage: 16,
    postureDamage: 22,
    range: 4.15,
    lungeSpeed: 8.4,
    hitstop: 0.04,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'sovP3Cataclysm2',
  },
  sovP3Cataclysm2: {
    name: 'sovP3Cataclysm2',
    style: 'slashLeftToRight',
    windup: 0.2,
    activeEnd: 0.3,
    duration: 0.4,
    hpDamage: 18,
    postureDamage: 24,
    range: 4.2,
    lungeSpeed: 8.8,
    hitstop: 0.04,
    trauma: 0.28,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'sovP3Cataclysm3',
  },
  sovP3Cataclysm3: {
    name: 'sovP3Cataclysm3',
    style: 'heavyCleave',
    windup: 0.28,
    activeEnd: 0.4,
    duration: 0.5,
    hpDamage: 22,
    postureDamage: 32,
    range: 4.4,
    lungeSpeed: 9.2,
    hitstop: 0.055,
    trauma: 0.38,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    shockwaveOnActive: true,
    nextAttack: 'sovBlueDash',
  },
  sovP3ChainRed: {
    name: 'sovP3ChainRed',
    style: 'redKiller',
    windup: 0.56,
    activeEnd: 0.72,
    duration: 0.88,
    hpDamage: 36,
    postureDamage: 64,
    range: 4.5,
    lungeSpeed: 10.4,
    hitstop: 0.09,
    trauma: 0.6,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    shockwaveOnActive: true,
    nextAttack: 'sovBlueDash',
  },

  // === BOSS PHASE 2: FEINT-INTO-RED-FLASH KILLER STRIKE ===
  bossP2Feint: {
    name: 'bossP2Feint',
    style: 'slashLeftToRight',
    windup: 0.26,
    activeEnd: 0.28,
    duration: 0.32,
    hpDamage: 0,
    postureDamage: 0,
    range: 0,
    lungeSpeed: 4.5,
    hitstop: 0,
    trauma: 0,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'bossRedKiller',
  },

  // === LADY VERMILION (LOTUS SPEARMAN) ===
  vermilionThrust1: {
    name: 'vermilionThrust1',
    style: 'execution',
    windup: 0.34,
    activeEnd: 0.46,
    duration: 0.64,
    hpDamage: 14,
    postureDamage: 20,
    range: 4.1,
    lungeSpeed: 7.4,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'vermilionThrust2',
  },
  vermilionThrust2: {
    name: 'vermilionThrust2',
    style: 'slashLeftToRight',
    windup: 0.28,
    activeEnd: 0.4,
    duration: 0.74,
    hpDamage: 16,
    postureDamage: 24,
    range: 4.15,
    lungeSpeed: 6.8,
    hitstop: 0.05,
    trauma: 0.3,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  vermilionBlue1: {
    name: 'vermilionBlue1',
    style: 'blueBrutal',
    windup: 0.48,
    activeEnd: 0.62,
    duration: 0.74,
    hpDamage: 18,
    postureDamage: 30,
    range: 4.35,
    lungeSpeed: 10.6,
    hitstop: 0.055,
    trauma: 0.35,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: 'vermilionBlue2',
  },
  vermilionBlue2: {
    name: 'vermilionBlue2',
    style: 'execution',
    windup: 0.2,
    activeEnd: 0.34,
    duration: 0.78,
    hpDamage: 20,
    postureDamage: 34,
    range: 4.45,
    lungeSpeed: 11.4,
    hitstop: 0.07,
    trauma: 0.42,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },
  vermilionRedDive: {
    name: 'vermilionRedDive',
    style: 'redKiller',
    windup: 0.58,
    activeEnd: 0.74,
    duration: 1.12,
    hpDamage: 34,
    postureDamage: 62,
    range: 4.65,
    lungeSpeed: 13.2,
    hitstop: 0.095,
    trauma: 0.58,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    nextAttack: null,
  },
  vermilionP2Feint: {
    name: 'vermilionP2Feint',
    style: 'slashRightToLeft',
    windup: 0.22,
    activeEnd: 0.24,
    duration: 0.28,
    hpDamage: 0,
    postureDamage: 0,
    range: 0,
    lungeSpeed: 5.5,
    hitstop: 0,
    trauma: 0,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'vermilionBlue1',
  },

  // === MASTER ZENKŌ (MOUNTAIN HERMIT — IRON BO STAFF) ===
  zenkoSweep1: {
    name: 'zenkoSweep1',
    style: 'slashRightToLeft',
    windup: 0.44,
    activeEnd: 0.58,
    duration: 0.8,
    hpDamage: 18,
    postureDamage: 28,
    range: 3.7,
    lungeSpeed: 5.2,
    hitstop: 0.055,
    trauma: 0.34,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'zenkoSweep2',
  },
  zenkoSweep2: {
    name: 'zenkoSweep2',
    style: 'slashLeftToRight',
    windup: 0.36,
    activeEnd: 0.5,
    duration: 0.9,
    hpDamage: 20,
    postureDamage: 32,
    range: 3.75,
    lungeSpeed: 5.6,
    hitstop: 0.065,
    trauma: 0.38,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  zenkoBlue1: {
    name: 'zenkoBlue1',
    style: 'slashRightToLeft',
    windup: 0.32,
    activeEnd: 0.42,
    duration: 0.52,
    hpDamage: 12,
    postureDamage: 20,
    range: 3.6,
    lungeSpeed: 5.8,
    hitstop: 0.04,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'zenkoBlue2',
  },
  zenkoBlue2: {
    name: 'zenkoBlue2',
    style: 'blueBrutal',
    windup: 0.46,
    activeEnd: 0.62,
    duration: 0.92,
    hpDamage: 24,
    postureDamage: 40,
    range: 3.85,
    lungeSpeed: 8.6,
    hitstop: 0.075,
    trauma: 0.46,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },
  zenkoRedSlam: {
    name: 'zenkoRedSlam',
    style: 'redKiller',
    windup: 0.68,
    activeEnd: 0.84,
    duration: 1.28,
    hpDamage: 40,
    postureDamage: 72,
    range: 4.35,
    lungeSpeed: 6.2,
    hitstop: 0.11,
    trauma: 0.68,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    shockwaveOnActive: true,
    nextAttack: null,
  },
  zenkoP2Slam1: {
    name: 'zenkoP2Slam1',
    style: 'heavyCleave',
    windup: 0.46,
    activeEnd: 0.6,
    duration: 0.82,
    hpDamage: 24,
    postureDamage: 38,
    range: 4.1,
    lungeSpeed: 5.8,
    hitstop: 0.08,
    trauma: 0.5,
    isHeavy: true,
    isExecution: false,
    flashType: null,
    shockwaveOnActive: true,
    nextAttack: 'zenkoRedSlam',
  },

  // === KAGEYAMA (MIRAGE ASSASSIN — DUAL SHADOW SICKLES) ===
  kageSlash1: {
    name: 'kageSlash1',
    style: 'twinCross',
    windup: 0.3,
    activeEnd: 0.42,
    duration: 0.56,
    hpDamage: 13,
    postureDamage: 18,
    range: 3.15,
    lungeSpeed: 7.4,
    hitstop: 0.04,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'kageSlash2',
  },
  kageSlash2: {
    name: 'kageSlash2',
    style: 'slashLeftToRight',
    windup: 0.24,
    activeEnd: 0.36,
    duration: 0.64,
    hpDamage: 15,
    postureDamage: 22,
    range: 3.2,
    lungeSpeed: 7.8,
    hitstop: 0.045,
    trauma: 0.28,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: null,
  },
  kageBlueCross: {
    name: 'kageBlueCross',
    style: 'blueBrutal',
    windup: 0.46,
    activeEnd: 0.62,
    duration: 0.88,
    hpDamage: 22,
    postureDamage: 36,
    range: 3.7,
    lungeSpeed: 12.2,
    hitstop: 0.07,
    trauma: 0.42,
    isHeavy: true,
    isExecution: false,
    flashType: 'blue',
    nextAttack: null,
  },
  kageRedHook: {
    name: 'kageRedHook',
    style: 'redKiller',
    windup: 0.6,
    activeEnd: 0.76,
    duration: 1.14,
    hpDamage: 35,
    postureDamage: 62,
    range: 3.85,
    lungeSpeed: 9.4,
    hitstop: 0.095,
    trauma: 0.58,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    nextAttack: null,
  },
  kageP2Flank1: {
    name: 'kageP2Flank1',
    style: 'twinCross',
    windup: 0.24,
    activeEnd: 0.34,
    duration: 0.44,
    hpDamage: 13,
    postureDamage: 20,
    range: 3.25,
    lungeSpeed: 8.6,
    hitstop: 0.035,
    trauma: 0.24,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'kageP2Flank2',
  },
  kageP2Flank2: {
    name: 'kageP2Flank2',
    style: 'slashRightToLeft',
    windup: 0.2,
    activeEnd: 0.3,
    duration: 0.42,
    hpDamage: 14,
    postureDamage: 22,
    range: 3.3,
    lungeSpeed: 8.8,
    hitstop: 0.035,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    flashType: null,
    nextAttack: 'kageBlueCross',
  },
};

export class CombatSystem {
  constructor({
    player,
    boss,
    inventory = null,
    progression = null,
    audio,
    impactVfx,
    camera,
    onCallout = null,
    onDamageNumber = null,
    onWeaponChange = null,
    onSwitchStrike = null,
    onPhase2 = null,
    onPhase3 = null,
    onDuelEnd = null,
    onBossDefeated = null,
  }) {
    this.player = player;
    this.boss = boss;
    this.inventory = inventory;
    this.progression = progression;
    this.audio = audio;
    this.impactVfx = impactVfx;
    this.camera = camera;
    this.onCallout = onCallout;
    this.onDamageNumber = onDamageNumber;
    this.onWeaponChange = onWeaponChange;
    this.onSwitchStrike = onSwitchStrike;
    this.onPhase2 = onPhase2;
    this.onPhase3 = onPhase3;
    this.onDuelEnd = onDuelEnd;
    this.onBossDefeated = onBossDefeated;
    this.isOpenWorld = true;

    this.hitstopTimer = 0;
    this.slowMoTimer = 0;
    this.slowMoScale = 1.0;
    // M23: Secret Martial Arts Ultimate ([R]) Cooldown & Multi-Wave Queue
    this.ultimateCooldown = 0;
    this.ultimateMaxCooldown = 9.0;
    this._ultimateWaves = [];

    this.playerComboStep = 0;
    this.comboResetTimer = 0;
    this.duelEnded = false;
    this._phase2BurstDone = false;
    this.currentSoftTarget = null;

    this.stats = this._createEmptyStats();

    this.bossAI = new BossAI({
      boss: this.boss,
      player: this.player,
      onStartAttack: (fighter, key) => this._startAttack(fighter, key),
      onMirageDash: (b, dir) => {
        // Kageyama lateral shadow blink-dash with ink-decoy afterimages
        const startPos = b.position.clone();
        const rightX = Math.cos(b.facingYaw) * dir;
        const rightZ = -Math.sin(b.facingYaw) * dir;
        const endPos = startPos.clone().add(new THREE.Vector3(rightX * 3.2, 0, rightZ * 3.2));
        resolveWorldCollision(endPos, b.radius);
        this.impactVfx.spawnAfterimages(startPos, endPos, b.facingYaw, 3);
        b.position.copy(endPos);
        this.audio.playWhoosh(false);
      },
      onBossEvade: (b, style, dir) => {
        // M21: Acrobatic Boss Backflip / Sidestep against Player Heavy Windups!
        const startPos = b.position.clone();
        const fwdX = Math.sin(b.facingYaw);
        const fwdZ = Math.cos(b.facingYaw);
        let evadeDir;
        if (style === 'backflip') {
          evadeDir = new THREE.Vector3(-fwdX, 0, -fwdZ);
        } else {
          evadeDir = new THREE.Vector3(Math.cos(b.facingYaw) * dir, 0, -Math.sin(b.facingYaw) * dir);
        }
        b.startDodge(evadeDir, { isSprinting: false });
        this.impactVfx.spawnAfterimages(
          startPos,
          startPos.clone().addScaledVector(evadeDir, 2.2),
          b.facingYaw,
          2
        );
        this.audio.playWhoosh(false);
        this._emitCallout(style === 'backflip' ? 'BOSS BACKFLIP EVADE' : 'BOSS SIDESTEP', 'blue');
      },
    });

    this._tempDiff = new THREE.Vector3();
    this._tempHitPos = new THREE.Vector3();
    this.kunaiProjectiles = [];
    this._initKunaiPool();
    this.fanBoomerang = null;
    this._initFanBoomerang();
    this.isPassiveDummy = false;
    this.onCombatEvent = null;
  }

  _emitEvent(name, detail = null) {
    if (this.onCombatEvent) this.onCombatEvent(name, detail);
  }

  _initFanBoomerang() {
    const parentScene = this.impactVfx && this.impactVfx.scene;
    if (!parentScene) return;
    const grp = new THREE.Group();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.72, 16, 1, 0, Math.PI * 1.15),
      new THREE.MeshBasicMaterial({
        color: 0x52d4f0,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI * 0.5;
    const edge = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.032, 6, 20),
      new THREE.MeshBasicMaterial({ color: 0xf4f8ff, transparent: true, opacity: 0.92 })
    );
    edge.rotation.x = Math.PI * 0.5;
    grp.add(ring, edge);
    grp.visible = false;
    parentScene.add(grp);

    this.fanBoomerang = {
      active: false,
      root: grp,
      pos: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      age: 0,
      maxOut: 0.46,
      totalDur: 0.96,
      hitOut: new Set(),
      hitBack: new Set(),
    };
  }

  _launchFanBoomerang(attacker) {
    const fb = this.fanBoomerang;
    if (!fb) return;
    fb.active = true;
    fb.age = 0;
    fb.hitOut.clear();
    fb.hitBack.clear();
    const fwdX = Math.sin(attacker.facingYaw);
    const fwdZ = Math.cos(attacker.facingYaw);
    fb.dir.set(fwdX, 0, fwdZ).normalize();
    fb.pos.set(attacker.position.x + fwdX * 1.1, attacker.position.y + 1.25, attacker.position.z + fwdZ * 1.1);
    fb.root.position.copy(fb.pos);
    fb.root.visible = true;
  }

  _updateFanBoomerang(dt, roamingEnemies = [], onRoamingKilled = null) {
    const fb = this.fanBoomerang;
    if (!fb || !fb.active) return;
    fb.age += dt;
    if (fb.age >= fb.totalDur) {
      fb.active = false;
      fb.root.visible = false;
      return;
    }

    const p = this.player;
    const returning = fb.age >= fb.maxOut;
    if (!returning) {
      const t = fb.age / fb.maxOut;
      const spd = 24 * (1 - t * 0.65);
      fb.pos.addScaledVector(fb.dir, spd * dt);
    } else {
      const toP = new THREE.Vector3(
        p.position.x - fb.pos.x,
        p.position.y + 1.25 - fb.pos.y,
        p.position.z - fb.pos.z
      );
      const distP = toP.length();
      if (distP < 1.1) {
        fb.active = false;
        fb.root.visible = false;
        return;
      }
      toP.divideScalar(Math.max(0.01, distP));
      fb.pos.addScaledVector(toP, 26 * dt);
    }

    fb.root.position.copy(fb.pos);
    fb.root.rotation.y += dt * 24;

    const hitSet = returning ? fb.hitBack : fb.hitOut;
    const dmgMult =
      (this.inventory ? this.inventory.getDamageMultiplier('ironFan') : 1.0) *
      (this.progression ? this.progression.getComputedModifiers().atkMult : 1.0);
    const dmg = Math.max(1, Math.round(18 * (Number.isFinite(dmgMult) ? dmgMult : 1)));

    const tryHitTarget = (t, key, isRoaming) => {
      if (!t || t.isDead || hitSet.has(key) || (t.root && !t.root.visible)) return;
      if (Math.hypot(t.position.x - fb.pos.x, t.position.z - fb.pos.z) <= (t.radius || 0.6) + 1.15) {
        hitSet.add(key);
        const dir = fb.dir.clone().multiplyScalar(returning ? -1 : 1);
        if (isRoaming) {
          const killed = t.takeDamage(dmg, 24, dir, 4.5);
          if (killed && onRoamingKilled) onRoamingKilled(t);
        } else if (!t.isTransitioning) {
          t.hp = Math.max(0, t.hp - dmg);
          t.posture = Math.max(0, t.posture - 24);
          t.hitFlashTimer = 0.14;
          if (t.hp <= 0) this._triggerDeath(t);
          else if (t.posture <= 0 && !t.isStaggered) this._triggerPostureBreak(t);
          else if (t === this.boss) this._checkPhase2Trigger();
        }
        if (this.onDamageNumber) {
          this.onDamageNumber(dmg, t.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 'normal');
        }
        this.impactVfx.spawnInkHit(fb.pos.clone(), dir, false);
        this.audio.playSlashHit(false, 'ironFan');
      }
    };

    if (this.boss) tryHitTarget(this.boss, 'boss', false);
    for (let i = 0; i < roamingEnemies.length; i++) {
      tryHitTarget(roamingEnemies[i], roamingEnemies[i].id, true);
    }
  }

  _initKunaiPool() {
    const parentScene = this.impactVfx && this.impactVfx.scene;
    if (!parentScene) return;
    const coneGeo = new THREE.ConeGeometry(0.09, 0.56, 5);
    coneGeo.rotateX(Math.PI * 0.5);
    const haloGeo = new THREE.TorusGeometry(0.16, 0.025, 6, 12);

    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xb67aff });
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xe2c4ff,
        transparent: true,
        opacity: 0.85,
      });
      const root = new THREE.Group();
      const tip = new THREE.Mesh(coneGeo, mat);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.z = -0.18;
      root.add(tip, halo);
      root.visible = false;
      parentScene.add(root);

      this.kunaiProjectiles.push({
        active: false,
        root,
        mat,
        haloMat,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        damage: 15,
        postureDamage: 16,
        owner: null,
        reflected: false,
        age: 0,
        maxAge: 2.0,
      });
    }
  }

  _spawnKunaiProjectile(owner, cfg) {
    for (let i = 0; i < this.kunaiProjectiles.length; i++) {
      const k = this.kunaiProjectiles[i];
      if (!k.active) {
        k.active = true;
        k.owner = owner;
        k.reflected = false;
        k.age = 0;
        k.maxAge = 2.1;
        k.damage = cfg.damage || 15;
        k.postureDamage = cfg.postureDamage || 16;
        k.pos.copy(cfg.origin);
        k.vel.copy(cfg.dir).normalize().multiplyScalar(cfg.speed || 19.5);
        k.mat.color.setHex(0xb67aff);
        k.haloMat.color.setHex(0xe2c4ff);
        k.root.position.copy(k.pos);
        k.root.lookAt(k.pos.clone().add(k.vel));
        k.root.visible = true;
        return;
      }
    }
  }

  _clearKunaiProjectiles() {
    for (let i = 0; i < this.kunaiProjectiles.length; i++) {
      this.kunaiProjectiles[i].active = false;
      this.kunaiProjectiles[i].root.visible = false;
    }
  }

  _updateKunaiProjectiles(dt, roamingEnemies, onRoamingKilled) {
    const p = this.player;
    const graceBonus = this._getGraceWindowBonus();
    const lotusBonus = this._hasTalisman('crimsonLotusCrest') ? 0.045 : 0;

    for (let i = 0; i < this.kunaiProjectiles.length; i++) {
      const k = this.kunaiProjectiles[i];
      if (!k.active) continue;

      k.age += dt;
      if (k.age >= k.maxAge) {
        k.active = false;
        k.root.visible = false;
        continue;
      }

      k.pos.addScaledVector(k.vel, dt);
      k.root.position.copy(k.pos);
      k.root.lookAt(k.pos.clone().add(k.vel));
      k.root.rotation.z += dt * 16;

      if (!k.reflected) {
        // Enemy Kunai approaching player
        const dx = p.position.x - k.pos.x;
        const dz = p.position.z - k.pos.z;
        const playerCenterY = p.position.y + (p.airHeight || 0) + 1.1;
        if (Math.hypot(dx, dz) <= 1.05 && Math.abs(playerCenterY - k.pos.y) <= 1.35) {
          const isDodgingInvuln =
            p.isInvulnerable || (p.isDodging && p.dodgeTimer < p.iframeDuration + lotusBonus);
          if (isDodgingInvuln) continue;

          if (p.isGuarding) {
            if (p.guardHoldTime <= DEFLECT_WINDOW + graceBonus) {
              // DEFLECTED BACK AT THE ASSASSIN!
              k.reflected = true;
              k.age = 0;
              k.maxAge = 1.6;
              k.mat.color.setHex(0xffd25a);
              k.haloMat.color.setHex(0xff5226);
              if (k.owner && !k.owner.isDead) {
                const aim = new THREE.Vector3(
                  k.owner.position.x - k.pos.x,
                  k.owner.position.y + 1.2 - k.pos.y,
                  k.owner.position.z - k.pos.z
                ).normalize();
                k.vel.copy(aim).multiplyScalar(28.0);
              } else {
                k.vel.negate().normalize().multiplyScalar(28.0);
              }
              this.stats.deflects += 1;
              p.deflectAnimTimer = 0.22;
              this.audio.playDeflect();
              this.impactVfx.spawnSparks(k.pos, k.vel, true, 0xffd76e);
              this.triggerHitstop(0.045);
              this._emitCallout('KUNAI DEFLECTED', 'gold');
              continue;
            }
            // Standard block destroys kunai cleanly
            k.active = false;
            k.root.visible = false;
            const stoneMit = this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
            p.posture = Math.max(0, p.posture - Math.round(k.postureDamage * 0.6 * stoneMit));
            this.impactVfx.spawnSparks(k.pos, k.vel.clone().negate(), false);
            this.audio.playBlock();
            continue;
          }

          // Direct Kunai hit on player
          k.active = false;
          k.root.visible = false;
          const stoneMit = this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
          const dmg = Math.max(1, Math.round(k.damage * stoneMit));
          p.hp = Math.max(0, p.hp - dmg);
          p.posture = Math.max(0, p.posture - Math.round(k.postureDamage * 0.65 * stoneMit));
          p.hitFlashTimer = 0.14;
          p.hitstunTimer = 0.12;
          this.impactVfx.spawnInkHit(k.pos, k.vel.clone().normalize(), false);
          this.audio.playSlashHit(false);
          this.camera.addTrauma(0.22);
          if (p.hp <= 0) {
            this._triggerDeath(p);
          }
        }
      } else {
        // Reflected player-deflected Kunai striking back at roaming enemies!
        for (let j = 0; j < roamingEnemies.length; j++) {
          const target = roamingEnemies[j];
          if (!target || target.isDead) continue;
          const dx = target.position.x - k.pos.x;
          const dz = target.position.z - k.pos.z;
          if (Math.hypot(dx, dz) <= (target.radius || 0.6) + 0.65) {
            k.active = false;
            k.root.visible = false;
            const hitDir = k.vel.clone().setY(0.2).normalize();
            const counterDmg = 52;
            const counterPos = 68;
            const killed = target.takeDamage(counterDmg, counterPos, hitDir, 6.4);
            this.impactVfx.spawnInkHit(k.pos, hitDir, true);
            this.impactVfx.spawnSparks(k.pos, hitDir, true, 0xffd76e);
            this.audio.playSlashHit(true);
            this.triggerHitstop(0.055);
            if (this.onDamageNumber) {
              this.onDamageNumber(
                counterDmg,
                target.position.clone().add(new THREE.Vector3(0, 1.45, 0)),
                'heavy'
              );
            }
            if (killed && onRoamingKilled) {
              this.impactVfx.spawnPostureBreak(
                target.position.clone().add(new THREE.Vector3(0, 0.9, 0)),
                0xd9262e
              );
              onRoamingKilled(target);
            }
            break;
          }
        }
      }
    }
  }

  _createEmptyStats() {
    return {
      duelTime: 0,
      deflects: 0,
      ghoststeps: 0,
      perfectDodges: 0,
      switchStrikes: 0,
      executions: 0,
      damageTaken: 0,
    };
  }

  setActiveBoss(bossFighter) {
    if (this.boss === bossFighter) return;
    this.boss = bossFighter;
    this._phase2BurstDone = bossFighter ? bossFighter.phase >= 2 : false;
    this.bossAI.setBoss(bossFighter);
  }

  reset() {
    this.hitstopTimer = 0;
    this.slowMoTimer = 0;
    this.slowMoScale = 1.0;
    // M23: Secret Martial Arts Ultimate ([R]) Cooldown & Multi-Wave Queue
    this.ultimateCooldown = 0;
    this.ultimateMaxCooldown = 9.0;
    this._ultimateWaves = [];
    this.playerComboStep = 0;
    this.comboResetTimer = 0;
    this.duelEnded = false;
    this._phase2BurstDone = false;
    this.currentSoftTarget = null;
    this._clearKunaiProjectiles();
    if (this.fanBoomerang) {
      this.fanBoomerang.active = false;
      this.fanBoomerang.root.visible = false;
    }
    this.stats = this._createEmptyStats();
    this.bossAI.reset();
    if (this.onWeaponChange) {
      this.onWeaponChange(this.player.weaponType);
    }
  }

  triggerHitstop(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    this.hitstopTimer = Math.min(0.15, Math.max(this.hitstopTimer, seconds));
  }

  triggerSlowMo(scale, realSeconds) {
    this.slowMoScale = scale;
    this.slowMoTimer = Math.max(this.slowMoTimer, realSeconds);
  }

  tickTimeScale(realDt) {
    if (this.slowMoTimer > 0) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - realDt);
      if (this.slowMoTimer <= 0) {
        this.slowMoScale = 1.0;
      }
      return this.slowMoScale;
    }
    return 1.0;
  }

  _emitCallout(text, tone = 'neutral') {
    if (this.onCallout) {
      this.onCallout(text, tone);
    }
  }

  _pushPlayerBackSafely(radius = 5.4, impulse = 14.5) {
    const diff = new THREE.Vector3().subVectors(this.player.position, this.boss.position).setY(0);
    const dist = diff.length();
    if (dist < radius) {
      const pushDir = dist > 0.01 ? diff.divideScalar(dist) : new THREE.Vector3(0, 0, 1);
      this.player.attack = null;
      this.player.velocity.addScaledVector(pushDir, impulse);
      this.player.position.addScaledVector(pushDir, Math.max(0, radius - dist) * 0.72);
    }
  }

  _checkPhase2Trigger() {
    const b = this.boss;
    if (b.isDead || b.isTransitioning) return;

    const isSovereign = b.bossId === 'sovereign';
    const wantP3 = isSovereign && b.phase === 2 && b.hp <= b.maxHp * 0.3;
    const wantP2 =
      b.phase === 1 &&
      (isSovereign ? b.hp <= b.maxHp * 0.65 : b.hp <= b.maxHp * 0.5 || this.stats.executions >= 1);

    if (!wantP2 && !wantP3) return;

    b.phase = wantP3 ? 3 : 2;
    b.isTransitioning = true;
    b.transitionTimer = b.transitionDuration;
    b.isStaggered = false;
    b.staggerTimer = 0;
    b.attack = null;
    b.hitstunTimer = 0;
    b.posture = b.maxPosture;
    this._phase2BurstDone = false;

    this._pushPlayerBackSafely(5.4, 13.5);
    this.impactVfx.spawnPostureBreak(
      b.getCenterWorld(new THREE.Vector3()),
      wantP3 ? 0xff2b38 : 0xdba33b
    );
    this.audio.playPostureBreak();
    this.camera.addTrauma(wantP3 ? 0.72 : 0.55);
  }

  /**
   * Advances Boss Phase 2 transition animation and erupts with a second safe shockwave.
   */
  updatePhaseTransition(dt) {
    const b = this.boss;
    if (!b.isTransitioning) return;

    b.transitionTimer -= dt;
    const elapsed = b.transitionDuration - b.transitionTimer;

    if (!this._phase2BurstDone && elapsed >= 0.72) {
      this._phase2BurstDone = true;

      // Second eruption shockwave (safe knockback, zero damage)
      this._pushPlayerBackSafely(5.6, 15.0);
      this.impactVfx.spawnPostureBreak(b.getCenterWorld(new THREE.Vector3()), 0xff4a24);
      this.audio.playPhaseTransition();
      this.camera.addTrauma(0.78);

      if (b.phase >= 3 && this.onPhase3) {
        this.onPhase3(b);
      } else if (this.onPhase2) {
        this.onPhase2(b);
      }
    }

    if (b.transitionTimer <= 0) {
      b.isTransitioning = false;
      b.transitionTimer = 0;
      // Immediately enter active counter/defensive pressure the frame transition ends
      this.bossAI.attackCooldown = 0.22;
    }
  }

  _startAttack(fighter, attackKey) {
    const def = ATTACKS[attackKey];
    if (!def) return false;

    fighter.isGuarding = false;
    fighter.attack = {
      ...def,
      timer: 0,
      phase: 'windup',
      hasHit: false,
      whooshPlayed: false,
      tellTriggered: false,
    };

    if (def.flashType === 'blue' && !fighter.attack.tellTriggered) {
      fighter.attack.tellTriggered = true;
      const bladePos = fighter.getBladeTipWorld(new THREE.Vector3());
      this.impactVfx.spawnBlueFlashTell(bladePos);
      this.audio.playBlueFlash();
    } else if (def.flashType === 'red' && !fighter.attack.tellTriggered) {
      fighter.attack.tellTriggered = true;
      this.impactVfx.spawnRedFlashTell(fighter.position, fighter.facingYaw, def.windup);
      this.audio.playRedFlash();
    }

    return true;
  }

  _getBaseWeaponRange(weaponType) {
    if (weaponType === 'greatsword') return 4.1;
    if (weaponType === 'lotusSpear') return 4.1;
    if (weaponType === 'ironStaff') return 3.6;
    if (weaponType === 'odachi') return 3.5;
    if (weaponType === 'steelUmbrella') return 3.35;
    if (weaponType === 'ironFan') return 3.05;
    if (weaponType === 'shadowSickles') return 2.9;
    if (weaponType === 'barehanded') return 2.8;
    return 3.0;
  }

  /**
   * Smart Soft-Lock Auto-Aim: scores all alive targets within weaponRange + 3.5m
   * by proximity and alignment with WASD input (or camera forward if standing still).
   */
  findBestSoftTarget(targets, moveWorldDir = null, camForward = null, maxRange = 6.8) {
    if (!targets || targets.length === 0) return null;
    const p = this.player;

    let aimX = Math.sin(p.facingYaw);
    let aimZ = Math.cos(p.facingYaw);
    if (moveWorldDir && moveWorldDir.lengthSq() > 0.01) {
      const len = Math.hypot(moveWorldDir.x, moveWorldDir.z);
      if (len > 0.001) {
        aimX = moveWorldDir.x / len;
        aimZ = moveWorldDir.z / len;
      }
    } else if (camForward && camForward.lengthSq() > 0.01) {
      const len = Math.hypot(camForward.x, camForward.z);
      if (len > 0.001) {
        aimX = camForward.x / len;
        aimZ = camForward.z / len;
      }
    }

    let best = null;
    let bestScore = -Infinity;

    for (let i = 0; i < targets.length; i++) {
      const t = targets[i];
      if (!t || t.isDead || (t.root && !t.root.visible)) continue;
      const dx = t.position.x - p.position.x;
      const dz = t.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > maxRange) continue;

      const dot = dist > 0.01 ? (dx * aimX + dz * aimZ) / dist : 1.0;
      if (dist > 2.4 && dot < -0.25) continue;

      const proximityScore = 1.0 - dist / maxRange;
      const alignScore = (dot + 1.0) * 0.5;
      const bossBias = t.isBoss ? 0.12 : 0;
      const staggerBias = t.isStaggered ? 0.25 : 0;
      const score = proximityScore * 1.15 + alignScore * 0.95 + bossBias + staggerBias;

      if (score > bestScore) {
        bestScore = score;
        best = t;
      }
    }
    return best;
  }

  updateSoftTargetPreview(targets, moveWorldDir = null, camForward = null) {
    const range = this._getBaseWeaponRange(this.player.weaponType) + 3.5;
    this.currentSoftTarget = this.findBestSoftTarget(targets, moveWorldDir, camForward, range);
    return this.currentSoftTarget;
  }

  handlePlayerInput(input, dt, { targets = [], moveWorldDir = null, camForward = null } = {}) {
    const p = this.player;
    const b = this.boss;

    if (!this.duelEnded) {
      this.stats.duelTime += dt;
    }

    if (p.isDead || p.isStaggered || p.hitstunTimer > 0 || p.healTimer > 0) {
      p.isGuarding = false;
      p.softLockTarget = null;
      return;
    }

    if (this.comboResetTimer > 0) {
      this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
      if (this.comboResetTimer === 0) {
        this.playerComboStep = 0;
        this.kickComboStep = 0;
      }
    }

    const softRange = this._getBaseWeaponRange(p.weaponType) + 3.5;
    const snapToBestTarget = () => {
      const target = this.findBestSoftTarget(targets, moveWorldDir, camForward, softRange);
      p.softLockTarget = target;
      if (target) {
        p.faceTarget(target.position, 1, 100);
      } else if (moveWorldDir && moveWorldDir.lengthSq() > 0.01) {
        p.facingYaw = Math.atan2(moveWorldDir.x, moveWorldDir.z);
      }
      return target;
    };

    // Instant [0] Barehanded Martial Arts Toggle (sheathes/hides weapons for +22% Qinggong speed!)
    if (input.consumeBarehandedToggle()) {
      const newWeapon = this.inventory
        ? this.inventory.toggleBarehanded()
        : p.weaponType === 'barehanded'
          ? 'twinBlades'
          : 'barehanded';
      const upgLvl = this.inventory ? this.inventory.getUpgradeLevel(newWeapon) : 0;
      p.setWeapon(newWeapon, upgLvl);
      this.audio.playWeaponSwitch(newWeapon);
      if (this.onWeaponChange) this.onWeaponChange(newWeapon);
      if (newWeapon === 'barehanded') {
        p.triggerQiPulse(0.85, 0xf5cf64);
        this._emitCallout('BAREHANDED · +22% QINGGONG SPEED', 'gold');
        this._emitEvent('barehanded');
      } else {
        this._emitCallout('WEAPON DRAWN', 'neutral');
      }
      this._emitEvent('weaponSwitch', newWeapon);
    }

    // Weapon Switch / Mid-Combo Switch-Strike (cycles Slot I -> Slot II -> Barehanded)
    if (input.consumeWeaponSwitch()) {
      const midCombo = Boolean(
        p.attack &&
          !p.attack.isExecution &&
          (p.attack.phase === 'active' || p.attack.phase === 'recovery')
      );

      const newWeapon = this.inventory
        ? this.inventory.toggleActiveSlot()
        : p.weaponType === 'twinBlades'
          ? 'odachi'
          : 'twinBlades';
      const upgLvl = this.inventory ? this.inventory.getUpgradeLevel(newWeapon) : 0;
      p.setWeapon(newWeapon, upgLvl);

      this.audio.playWeaponSwitch(newWeapon);
      if (this.onWeaponChange) {
        this.onWeaponChange(newWeapon);
      }
      this._emitEvent('weaponSwitch', newWeapon);
      if (newWeapon === 'barehanded') {
        p.triggerQiPulse(0.75, 0xf5cf64);
        this._emitEvent('barehanded');
      }

      if (midCombo) {
        const classRec = p.classModifiers ? p.classModifiers.recoveryMult : 1.0;
        const sickleBonus = newWeapon === 'shadowSickles' ? 1.25 : 1.0;
        p.posture = Math.min(
          p.maxPosture,
          p.posture + p.maxPosture * 0.25 * classRec * sickleBonus
        );
        this.stats.switchStrikes += 1;
        this.playerComboStep = 1;
        this.comboResetTimer = 0.95;
        snapToBestTarget();
        this._startAttack(p, 'switchStrike');
        if (this.onSwitchStrike) this.onSwitchStrike();
        this._emitCallout('SWITCH-STRIKE', 'gold');
        return;
      }
    }

    // Crisp Animation Cancel: RMB Block / Deflect cleanly cancels out of attack recovery frames!
    if (
      input.isGuarding() &&
      !p.isDodging &&
      p.attack &&
      !p.attack.isExecution &&
      p.attack.phase === 'recovery'
    ) {
      p.attack = null;
      p.softLockTarget = null;
      p.isGuarding = true;
      p.guardHoldTime = input.guardHoldTime;
      return;
    }

    if (!p.isDodging && !p.attack) {
      p.isGuarding = input.isGuarding();
      p.guardHoldTime = input.guardHoldTime;
    } else {
      p.isGuarding = false;
    }

    const canStartNew = !p.isDodging && !p.attack;
    const canChainCombo =
      p.attack &&
      !p.attack.isExecution &&
      p.attack.phase === 'recovery' &&
      p.attack.timer >= p.attack.activeEnd + 0.02;

    if (!canStartNew && !canChainCombo) return;

    const wantsKick = input.consumeKick();
    const wantsLight = !wantsKick && input.consumeLightAttack();
    const wantsHeavy = !wantsKick && !wantsLight && input.consumeHeavyAttack();

    if (!wantsKick && !wantsLight && !wantsHeavy) return;

    const distToBoss = b && !b.isDead ? p.position.distanceTo(b.position) : Infinity;
    if (b && b.isStaggered && !b.isDead && !b.isTransitioning && distToBoss <= 4.0) {
      p.softLockTarget = b;
      p.faceTarget(b.position, 1, 100);
      this._startAttack(p, 'execution');
      this.playerComboStep = 0;
      this.camera.triggerExecutionZoom(0.75);
      this._emitCallout('EXECUTION', 'crimson');
      return;
    }

    const weaponPrefixMap = {
      barehanded: { prefix: 'bare', steps: 4, heavy: 'bareHeavy' },
      twinBlades: { prefix: 'twin', steps: 4, heavy: 'twinHeavy' },
      odachi: { prefix: 'odachi', steps: 4, heavy: 'odachiHeavy' },
      ironFan: { prefix: 'fan', steps: 4, heavy: 'fanHeavy' },
      greatsword: { prefix: 'great', steps: 4, heavy: 'greatHeavy' },
      steelUmbrella: { prefix: 'umb', steps: 4, heavy: 'umbHeavy' },
      lotusSpear: { prefix: 'spear', steps: 4, heavy: 'spearHeavy' },
      ironStaff: { prefix: 'staff', steps: 4, heavy: 'staffHeavy' },
      shadowSickles: { prefix: 'sickle', steps: 4, heavy: 'sickleHeavy' },
    };
    const wInfo = weaponPrefixMap[p.weaponType] || weaponPrefixMap.twinBlades;

    // Smart Soft-Lock Auto-Aim & Melee Magnetism step-in (never touches camera!)
    snapToBestTarget();

    // 1. Aerial Plunge Attack (LMB or Heavy while airborne!)
    if (p.isAirborne) {
      this.playerComboStep = 0;
      this.comboResetTimer = 0;
      p.verticalVel = Math.min(p.verticalVel, -14);
      this._startAttack(p, 'aerialPlunge');
      this._emitCallout('AERIAL PLUNGE', 'gold');
      this._emitEvent('attack');
      return;
    }

    if (wantsKick) {
      this._emitEvent('attack');
      // M16: Weapon-to-Kick Chain Finisher when woven directly after a Light weapon or punch strike!
      if (this.playerComboStep >= 1 && (!this.kickComboStep || this.kickComboStep === 0)) {
        const finisherKey = this.playerComboStep >= 2 ? 'kick4' : 'kick3';
        this.kickComboStep = finisherKey === 'kick4' ? 4 : 3;
        this.playerComboStep = 0;
        this.comboResetTimer = 1.0;
        this._startAttack(p, finisherKey);
        p.triggerQiPulse(0.55, 0xf2c95c);
        this._emitCallout(
          finisherKey === 'kick4' ? 'AXE HEEL FINISHER' : 'ROUNDHOUSE CHAIN',
          'gold'
        );
        return;
      }
      // Standalone 4-Stage Martial Arts Kick Chain: Low Sweep -> Snap -> Roundhouse -> Leaping Axe Drop!
      const nextKick = ((this.kickComboStep || 0) % 4) + 1;
      this.kickComboStep = nextKick;
      this.playerComboStep = 0;
      this.comboResetTimer = 1.0;
      this._startAttack(p, `kick${nextKick}`);
      if (nextKick === 1) this._emitCallout('LOW SHIN SWEEP', 'gold');
      else if (nextKick === 4) {
        p.triggerQiPulse(0.6, 0xe84838);
        this._emitCallout('LEAPING AXE DROP', 'crimson');
      }
      return;
    }

    if (wantsLight) {
      this.kickComboStep = 0;
      this._emitEvent('attack');
      // 2. Instant Dodge-Counter (LMB right after Dodge / Slide / Shadow-Blink / Ghoststep)
      if (p.dodgeCounterTimer > 0 && this.playerComboStep === 0 && p.weaponType !== 'barehanded') {
        p.dodgeCounterTimer = 0;
        this.playerComboStep = 1;
        this.comboResetTimer = 0.95;
        this._startAttack(p, 'dodgeCounter');
        this._emitCallout('IAI COUNTER', 'gold');
        return;
      }

      // 3. Sprint-Attack (LMB while sprinting fast — Shoulder-Check Ram in Barehanded Mode, Sprint Slash with Weapons)
      const moveSpeed = Math.hypot(p.velocity.x, p.velocity.z);
      if (input.isSprinting() && moveSpeed > p.walkSpeed * 1.12 && this.playerComboStep === 0) {
        this.playerComboStep = 1;
        this.comboResetTimer = 0.95;
        if (p.weaponType === 'barehanded') {
          this._startAttack(p, 'bare3');
          this._emitCallout('BAJI SHOULDER RAM', 'gold');
        } else {
          this._startAttack(p, 'sprintSlash');
        }
        return;
      }

      // 4. Full 4-Hit Weapon / Barehanded Combo Chain (strictly non-kick punches/slashes!)
      const nextStep = (this.playerComboStep % wInfo.steps) + 1;
      this.playerComboStep = nextStep;
      this.comboResetTimer = 0.95;
      this._startAttack(p, `${wInfo.prefix}${nextStep}`);
    } else if (wantsHeavy) {
      this.kickComboStep = 0;
      this._emitEvent('attack');
      // 5. Dedicated signature Heavy for Barehanded/Fan/Umbrella/Greatsword or mid-combo Spin!
      const alwaysSignatureHeavy =
        p.weaponType === 'barehanded' ||
        p.weaponType === 'ironFan' ||
        p.weaponType === 'steelUmbrella' ||
        p.weaponType === 'greatsword';
      const useSpinHeavy = !alwaysSignatureHeavy && this.playerComboStep >= 1;
      this.playerComboStep = 0;
      this.comboResetTimer = 0;
      this._startAttack(p, useSpinHeavy ? 'heavySpin' : wInfo.heavy);
      if (p.weaponType === 'barehanded') {
        this._emitCallout('EIGHT-TRIGRAM QI PALM', 'gold');
      } else if (p.weaponType === 'ironFan') {
        this._emitCallout('TEMPEST FAN TOSS', 'blue');
      } else if (p.weaponType === 'steelUmbrella') {
        this._emitCallout('PETAL WHIRLWIND', 'crimson');
      }
    }
  }

  updateBossAI(dt) {
    if (this.isPassiveDummy) return null;
    return this.bossAI.update(dt);
  }

  updateAttacks(dt, roamingEnemies = [], onRoamingKilled = null) {
    this.updatePhaseTransition(dt);
    this._tickFighterAttack(this.player, this.boss, dt);
    this._tickFighterAttack(this.boss, this.player, dt);
    this._updateFanBoomerang(dt, roamingEnemies, onRoamingKilled);
  }

  _hasSkill(id) {
    return Boolean(this.progression && this.progression.hasSkill(id));
  }

  _hasTalisman(id) {
    return Boolean(this.inventory && this.inventory.hasTalisman(id));
  }

  useHealingGourd() {
    const p = this.player;
    if (
      !this.inventory ||
      p.isDead ||
      p.isStaggered ||
      p.hitstunTimer > 0 ||
      p.isDodging ||
      p.attack ||
      p.healTimer > 0
    ) {
      return false;
    }
    if (p.hp >= p.maxHp) {
      this._emitCallout('HEALTH FULL', 'neutral');
      return false;
    }
    if (!this.inventory.consumeGourdCharge()) {
      this._emitCallout('GOURD EMPTY · REST AT SHRINE', 'crimson');
      return false;
    }

    p.isGuarding = false;
    p.healTimer = 0.55;
    const pm = this.progression ? this.progression.getComputedModifiers() : null;
    const gourdMult = pm && pm.gourdHealMult ? pm.gourdHealMult : 1.0;
    const healRatio = Math.min(0.72, 0.38 * gourdMult);
    const healAmount = Math.round(p.maxHp * healRatio);
    p.hp = Math.min(p.maxHp, p.hp + healAmount);

    this.audio.playGourdSip();
    this.impactVfx.spawnHealSwirl(p.position);
    this._emitCallout(`INK GOURD · +${healAmount} HP`, 'gold');
    return true;
  }

  _getGraceWindowBonus() {
    let bonus = 0;
    if (this.progression) {
      const pm = this.progression.getComputedModifiers();
      bonus += pm.agilityGraceSec + pm.reflexBonusSec;
    }
    if (this._hasTalisman('crimsonLotusCrest')) {
      bonus += 0.045;
    }
    if (this._hasTalisman('ninePetalMirror')) {
      bonus += 0.07;
    }
    return bonus;
  }

  _firePlayerSlashWave(attacker, defender, bonusDmg, bonusPosture, colorHex = 0xd9262e) {
    this.impactVfx.spawnSlashWave(attacker.position, attacker.facingYaw, colorHex);
    if (!defender || defender.isDead || defender.isTransitioning) return;

    const diff = new THREE.Vector3().subVectors(defender.position, attacker.position).setY(0);
    const dist = diff.length();
    if (dist > 8.8) return;
    const fwdX = Math.sin(attacker.facingYaw);
    const fwdZ = Math.cos(attacker.facingYaw);
    const dot = dist > 0.01 ? (fwdX * diff.x + fwdZ * diff.z) / dist : 1;
    if (dot < 0.55) return;

    const pm = this.progression ? this.progression.getComputedModifiers() : null;
    const spiMult = pm ? pm.spiAtkMult || 1 : 1;
    let waveMult = 1.0;
    if (attacker.role === 'player' && this._hasTalisman('azureDragonScale')) {
      waveMult *= 1.2;
    }
    if (attacker.role === 'player' && colorHex === 0xf2c95c && this._hasTalisman('heavenlyDemonSeal')) {
      waveMult *= 1.25;
    }
    const dmg = Math.round(bonusDmg * spiMult * waveMult);
    defender.hp = Math.max(0, defender.hp - dmg);
    defender.posture = Math.max(0, defender.posture - bonusPosture);
    defender.hitFlashTimer = 0.12;
    this.impactVfx.spawnInkHit(defender.getCenterWorld(new THREE.Vector3()), diff.normalize(), true);

    if (defender.isBoss && attacker.role === 'player' && this.bossAI) {
      this.bossAI.notifyBossStruck(attacker.attack);
    }

    if (defender.hp <= 0) {
      this._triggerDeath(defender);
    } else if (defender.posture <= 0 && !defender.isStaggered) {
      this._triggerPostureBreak(defender);
    } else if (defender.role === 'boss') {
      this._checkPhase2Trigger();
    }
  }

  _tickFighterAttack(attacker, defender, dt) {
    const atk = attacker.attack;
    if (!atk) return;

    // Branch I - Keen Edge (+12%), Crimson Lotus Crest (+15% counter speed), & Sky-Sword Jade Pendant (+18% tempo)
    let speedMult = 1.0;
    if (attacker.role === 'player') {
      if (!atk.isHeavy && !atk.isExecution && this._hasSkill('blade_keen')) {
        speedMult *= 1.12;
      }
      if (attacker.counterSpeedTimer > 0 && this._hasTalisman('crimsonLotusCrest')) {
        speedMult *= 1.15;
      }
      if (this._hasTalisman('skySwordPendant')) {
        speedMult *= 1.18;
      }
      if (attacker.pillBuffs && attacker.pillBuffs.xuesha > 0) {
        speedMult *= 1.15;
      }
      // M19: Functional Agility attack-speed scaling (+1.8% per point) & weapon speed feel
      if (this.progression) {
        const pm = this.progression.getComputedModifiers();
        speedMult *= pm.attackSpeedMult || 1.0;
      }
    }
    atk.timer += dt * speedMult;

    if (atk.timer < atk.windup) {
      atk.phase = 'windup';
    } else if (atk.timer < atk.activeEnd) {
      atk.phase = 'active';
      if (!atk.whooshPlayed) {
        atk.whooshPlayed = true;
        this.audio.playWhoosh(atk.isHeavy, attacker.weaponType);

        // M14: Barehanded Eight-Trigram Qi Palm Blast
        if (atk.qiPalmWave && attacker.role === 'player') {
          attacker.triggerQiPulse(0.9, 0xf5cf64);
          this.impactVfx.spawnQiPalmBurst(attacker.position, attacker.facingYaw);
          this._firePlayerSlashWave(attacker, defender, 18, 28, 0xf2c95c);
          this.camera.addTrauma(0.38);
        }
        // M14: Iron-Ribbed Folding Fan wind-razor gust & Boomerang Fan-Toss!
        if (atk.windWaveOnActive && attacker.role === 'player') {
          this._firePlayerSlashWave(attacker, defender, 12, 14, 0x52c8e8);
        }
        if (atk.boomerangFan && attacker.role === 'player') {
          this._launchFanBoomerang(attacker);
        }
        // M14: Bladed Steel Umbrella Crimson Petal Whirlwind!
        if (atk.petalWhirlwind && attacker.role === 'player') {
          this.impactVfx.spawnPetalWhirlwind(attacker.position);
          this.camera.addTrauma(0.36);
        }

        if (
          atk.shockwaveOnActive ||
          (attacker.role === 'player' && atk.isHeavy && !atk.isExecution && this._hasTalisman('stoneHermitBead'))
        ) {
          this.impactVfx.spawnPostureBreak(
            attacker.position.clone().setY(attacker.position.y + 0.25),
            attacker.weaponType === 'greatsword'
              ? 0xe85a28
              : this._hasTalisman('stoneHermitBead')
                ? 0xdba33b
                : 0x181c24
          );
          if (attacker.weaponType === 'greatsword') {
            this.audio.playPostureBreak();
          }
          this.camera.addTrauma(0.46);
        }
        // Branch I - Flowing Switch & Sovereign Severance crescent waves
        if (attacker.role === 'player' && atk.name === 'switchStrike' && this._hasSkill('blade_switch')) {
          this._firePlayerSlashWave(attacker, defender, 16, 16, 0xe6323a);
        } else if (attacker.role === 'player' && atk.isHeavy && !atk.isExecution && this._hasSkill('blade_severance')) {
          this._firePlayerSlashWave(attacker, defender, 24, 22, 0xf0b238);
        }
      }
      if (!atk.hasHit && atk.range > 0) {
        this._checkHit(attacker, defender, atk);
      }
    } else if (atk.timer < atk.duration) {
      atk.phase = 'recovery';
    } else {
      const next = atk.nextAttack;
      attacker.attack = null;
      if (next && !attacker.isStaggered && !attacker.isDead && !attacker.isTransitioning && !defender.isDead) {
        this._startAttack(attacker, next);
      }
    }
  }

  _triggerGhoststep(attacker, defender, atk) {
    atk.hasHit = true;
    attacker.attack = null;

    const startPos = defender.position.clone();
    const bossFwdX = Math.sin(attacker.facingYaw);
    const bossFwdZ = Math.cos(attacker.facingYaw);
    const behindPos = new THREE.Vector3(
      attacker.position.x - bossFwdX * 2.15,
      0,
      attacker.position.z - bossFwdZ * 2.15
    );

    resolveWorldCollision(behindPos, defender.radius);

    this.impactVfx.spawnAfterimages(startPos, behindPos, defender.facingYaw, 4);

    defender.position.copy(behindPos);
    defender.facingYaw = Math.atan2(
      attacker.position.x - defender.position.x,
      attacker.position.z - defender.position.z
    );
    defender.posture = Math.min(defender.maxPosture, defender.posture + 18);

    // Heavy posture damage + expose Boss (scaled by Shadow Ronin + Twin Ink Blades + Rain-Forged Seal)
    const deflectMult = defender.classModifiers ? defender.classModifiers.deflectPostureMult : 1.0;
    const twinBonus = defender.weaponType === 'twinBlades' ? 1.2 : 1.0;
    const sealBonus = this._hasTalisman('rainForgedSeal') ? 1.25 : 1.0;
    attacker.posture = Math.max(
      0,
      attacker.posture - Math.round(48 * deflectMult * twinBonus * sealBonus)
    );
    attacker.postureRegenDelay = 2.6;
    attacker.hitstunTimer = 0.95;

    if (this._hasTalisman('crimsonLotusCrest')) {
      defender.counterSpeedTimer = 2.6;
    }

    // Branch II Skill Effects on Ghoststep
    if (this.progression) this.progression.addXp(25);
    if (this._hasSkill('ghost_mirage')) {
      attacker.hp = Math.max(1, attacker.hp - 26);
      attacker.posture = Math.max(0, attacker.posture - 24);
      this.impactVfx.spawnPostureBreak(startPos.clone().setY(1.0), 0x2ea2ff);
    }
    if (this._hasSkill('ghost_siphon')) {
      defender.hp = Math.min(defender.maxHp, defender.hp + Math.round(defender.maxHp * 0.08));
      if (this.inventory) {
        this.inventory.state.spiritInk += 25;
        this.inventory.save();
      }
    }
    if (this._hasSkill('ghost_execution')) {
      defender.phantomCritTimer = 2.4;
    }

    this.stats.ghoststeps += 1;
    this.triggerHitstop(0.075);
    this.triggerSlowMo(0.22, 0.45);
    this.audio.playGhoststep();
    this.camera.addTrauma(0.55);
    this.camera.triggerFovPunch(-3.0, 0.24);
    this._emitCallout('GHOSTSTEP', 'blue');
    this._emitEvent('ghoststep');

    if (attacker.posture <= 0) {
      this._triggerPostureBreak(attacker);
    }
  }

  _checkHit(attacker, defender, atk) {
    // 100% immune during death or Boss Phase 2 Awakening transition
    if (defender.isDead || defender.isTransitioning) return;

    this._tempDiff.subVectors(defender.position, attacker.position).setY(0);
    const dist = this._tempDiff.length();
    // M21: Account for towering boss hitbox radius so player hits always connect smoothly!
    const effectiveRange =
      atk.range +
      (defender.isBoss && defender.palette && defender.palette.scale > 1.3
        ? (defender.palette.scale - 1.22) * 0.85
        : 0) +
      (attacker.isBoss && attacker.palette && attacker.palette.scale > 1.3
        ? (attacker.palette.scale - 1.22) * 0.65
        : 0);
    if (dist > effectiveRange) return;

    const fwdX = Math.sin(attacker.facingYaw);
    const fwdZ = Math.cos(attacker.facingYaw);
    const dirX = dist > 0.001 ? this._tempDiff.x / dist : fwdX;
    const dirZ = dist > 0.001 ? this._tempDiff.z / dist : fwdZ;
    const dot = fwdX * dirX + fwdZ * dirZ;
    if (dot < 0.2) return;

    atk.hasHit = true;

    this._tempHitPos.lerpVectors(
      attacker.getBladeTipWorld(new THREE.Vector3()),
      defender.getCenterWorld(new THREE.Vector3()),
      0.55
    );
    const strikeDir = new THREE.Vector3(dirX, 0.25, dirZ).normalize();

    // 1. Dodge Invulnerability & Red Flash Perfect Dodge (Crimson Lotus Crest extends i-frames +45ms)
    const lotusIframeBonus =
      defender.role === 'player' && this._hasTalisman('crimsonLotusCrest') ? 0.045 : 0;
    const isDodgingInvuln =
      defender.isInvulnerable ||
      (defender.isDodging && defender.dodgeTimer < defender.iframeDuration + lotusIframeBonus);
    if (isDodgingInvuln && !atk.isExecution) {
      const pdWindow = PERFECT_DODGE_WINDOW + (defender.role === 'player' ? this._getGraceWindowBonus() : 0);
      if (defender.role === 'player' && atk.flashType === 'red' && defender.dodgeTimer <= pdWindow) {
        const recoverMult = defender.classModifiers ? defender.classModifiers.recoveryMult : 1.0;
        const sickleBonus = defender.weaponType === 'shadowSickles' ? 1.25 : 1.0;
        defender.posture = Math.min(
          defender.maxPosture,
          defender.posture + defender.maxPosture * 0.35 * recoverMult * sickleBonus
        );
        if (this._hasTalisman('crimsonLotusCrest')) {
          defender.counterSpeedTimer = 2.6;
        }
        this.stats.perfectDodges += 1;
        if (this.progression) this.progression.addXp(20);
        if (this._hasSkill('ghost_mirage') && !attacker.isDead) {
          attacker.hp = Math.max(1, attacker.hp - 26);
          attacker.posture = Math.max(0, attacker.posture - 24);
          this.impactVfx.spawnPostureBreak(defender.position.clone().setY(1.0), 0x2ea2ff);
        }
        if (this._hasSkill('ghost_siphon')) {
          defender.hp = Math.min(defender.maxHp, defender.hp + Math.round(defender.maxHp * 0.08));
          if (this.inventory) {
            this.inventory.state.spiritInk += 25;
            this.inventory.save();
          }
        }
        if (this._hasSkill('ghost_execution')) {
          defender.phantomCritTimer = 2.4;
        }
        this.triggerSlowMo(0.3, 0.35);
        this.impactVfx.spawnPerfectDodgeBurst(defender.position);
        this.audio.playPerfectDodge();
        this.camera.addTrauma(0.35);
        this._emitCallout('PERFECT DODGE', 'gold');
      } else if (defender.role === 'player') {
        this._emitCallout('EVADE', 'neutral');
      }
      return;
    }

    // 2. Guard / Deflect / Ghoststep / Red Flash Guard Shatter
    if (defender.isGuarding && !atk.isExecution) {
      const graceBonus = defender.role === 'player' ? this._getGraceWindowBonus() : 0;
      if (atk.flashType === 'red') {
        const heavyDmg = Math.round(atk.hpDamage * 0.85);
        defender.hp = Math.max(0, defender.hp - heavyDmg);
        if (defender.role === 'player') this.stats.damageTaken += heavyDmg;
        defender.hitFlashTimer = 0.18;
        defender.velocity.addScaledVector(strikeDir, 6.2);

        this.impactVfx.spawnInkHit(this._tempHitPos, strikeDir, true);
        this.audio.playSlashHit(true);
        this._triggerPostureBreak(defender);
        this._emitCallout('GUARD SHATTERED', 'crimson');
        if (defender.hp <= 0) {
          this._triggerDeath(defender);
        }
        return;
      }

      if (
        defender.role === 'player' &&
        atk.flashType === 'blue' &&
        defender.guardHoldTime <= GHOSTSTEP_WINDOW + graceBonus
      ) {
        this._triggerGhoststep(attacker, defender, atk);
        return;
      }

      // M21: Heavy Attacks & Martial Kicks shatter active Boss Guard!
      if (defender.isBoss && (atk.isHeavy || atk.isKick)) {
        defender.isGuarding = false;
        if (this.bossAI) this.bossAI.guardTimer = 0;
        defender.posture = Math.max(0, defender.posture - Math.round(atk.postureDamage * 1.15));
        defender.hitstunTimer = 0.42;
        this.impactVfx.spawnSparks(this._tempHitPos, strikeDir, true, 0xff8a30);
        this.audio.playSlashHit(true);
        this.triggerHitstop(0.065);
        this._emitCallout('GUARD CRUSHED!', 'gold');
        if (defender.posture <= 0) {
          this._triggerPostureBreak(defender);
        }
        return;
      }

      const isDeflect = defender.guardHoldTime <= DEFLECT_WINDOW + graceBonus;
      if (isDeflect) {
        if (defender.role === 'player') {
          this.stats.deflects += 1;
          if (this.progression) this.progression.addXp(8);
          if (this._hasSkill('ghost_siphon')) {
            defender.hp = Math.min(defender.maxHp, defender.hp + Math.round(defender.maxHp * 0.08));
            if (this.inventory) {
              this.inventory.state.spiritInk += 25;
              this.inventory.save();
            }
          }
        }
        defender.deflectAnimTimer = 0.22;
        const deflectMult = defender.classModifiers ? defender.classModifiers.deflectPostureMult : 1.0;
        const reboundMult = defender.role === 'player' && this._hasSkill('iron_rebound') ? 1.4 : 1.0;
        const sealMult =
          defender.role === 'player' && this._hasTalisman('rainForgedSeal') ? 1.25 : 1.0;
        defender.posture = Math.min(defender.maxPosture, defender.posture + 10);
        attacker.posture = Math.max(
          0,
          attacker.posture - Math.round((atk.isHeavy ? 42 : 30) * deflectMult * reboundMult * sealMult)
        );
        attacker.postureRegenDelay = 2.2;

        this.impactVfx.spawnSparks(this._tempHitPos, strikeDir.clone().negate(), true);
        if (defender.role === 'player' && this._hasTalisman('rainForgedSeal')) {
          this.impactVfx.spawnSparks(this._tempHitPos, new THREE.Vector3(0, 1, 0), true, 0xffd24d);
        }
        this.audio.playDeflect();
        this.triggerHitstop(0.075);
        this.camera.addTrauma(0.46);
        this.camera.addDirectionalRecoil(strikeDir.clone().negate(), 0.22);
        if (defender.isBoss) {
          attacker.velocity.addScaledVector(strikeDir.clone().negate(), 5.5);
          if (this.bossAI) this.bossAI.notifyBossDeflectSuccess();
          this._emitCallout('BOSS DEFLECT! USE HEAVY / KICK', 'crimson');
        } else {
          this._emitCallout('DEFLECT', 'gold');
        }
        if (defender.role === 'player') this._emitEvent('deflect');

        if (attacker.posture <= 0) {
          this._triggerPostureBreak(attacker);
        }
        return;
      }

      const stoneMit =
        defender.role === 'player' && this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
      const armorPosDef =
        defender.role === 'player' && defender.armorModifiers
          ? 1 / Math.max(1, defender.armorModifiers.postureDefMult || 1)
          : 1.0;
      const chipHp = Math.max(1, Math.round(atk.hpDamage * 0.15 * stoneMit));
      const guardPostureMult =
        (defender.role === 'player' && this._hasSkill('iron_stance') ? 0.75 : 1.0) *
        stoneMit *
        armorPosDef;
      defender.hp = Math.max(0, defender.hp - chipHp);
      if (defender.role === 'player') this.stats.damageTaken += chipHp;
      defender.posture = Math.max(
        0,
        defender.posture - atk.postureDamage * 0.85 * guardPostureMult
      );
      defender.postureRegenDelay = 1.8;

      this.impactVfx.spawnSparks(this._tempHitPos, strikeDir, false);
      this.audio.playBlock();
      this.triggerHitstop(0.045);
      this.camera.addTrauma(0.22);

      if (defender.posture <= 0) {
        this._triggerPostureBreak(defender);
      } else if (defender.hp <= 0) {
        this._triggerDeath(defender);
      }
      return;
    }

    // 3. Clean Flesh Hit / Execution Strike (scaled by Weapon Upgrades + Might + Skill Tree)
    const atkDmgMult =
      attacker.role === 'player' && this.inventory
        ? this.inventory.getDamageMultiplier(attacker.weaponType)
        : 1.0;
    const atkPosMult =
      attacker.role === 'player' && this.inventory
        ? this.inventory.getPostureMultiplier(attacker.weaponType)
        : 1.0;
    const pmAtk =
      attacker.role === 'player' && this.progression
        ? this.progression.getComputedModifiers()
        : null;
    const isHeavyStrWeapon = ['greatsword', 'odachi', 'ironStaff', 'lotusSpear'].includes(
      attacker.weaponType
    );
    const isAgiWeapon =
      atk.isKick ||
      ['barehanded', 'twinBlades', 'ironFan', 'shadowSickles', 'steelUmbrella'].includes(
        attacker.weaponType
      );
    let mightAtkMult = 1.0;
    if (pmAtk) {
      if (atk.isExecution || atk.qiPalmWave) {
        mightAtkMult = pmAtk.spiAtkMult || 1.0;
      } else if (atk.isHeavy || isHeavyStrWeapon) {
        mightAtkMult = pmAtk.strAtkMult || 1.0;
      } else if (isAgiWeapon) {
        mightAtkMult = pmAtk.agiAtkMult || 1.0;
      } else {
        mightAtkMult = pmAtk.atkMult || 1.0;
      }
    }
    const mightPosMult = pmAtk ? pmAtk.postureBreakMult || 1.0 : 1.0;

    let skillDmgMult = 1.0;
    let skillPosMult = 1.0;
    let isPhantomCrit = false;

    if (attacker.role === 'player') {
      // M19: Natural weapon Crit chance (scaled by weapon profile + Agility!)
      const wDef = WEAPON_CATALOG[attacker.weaponType];
      const critChance = (wDef ? wDef.critChance || 0.1 : 0.1) + (pmAtk ? (pmAtk.agilityGraceSec || 0) * 1.5 : 0);
      if (!atk.isExecution && attacker.phantomCritTimer <= 0 && Math.random() < critChance) {
        isPhantomCrit = true;
        skillDmgMult *= 1.38 * (pmAtk ? 1 + ((pmAtk.agiAtkMult || 1) - 1) * 0.5 : 1);
      }
      if (!atk.isHeavy && !atk.isExecution && this._hasSkill('blade_keen')) {
        skillDmgMult *= 1.12;
      }
      if (atk.name === 'switchStrike' && this._hasSkill('blade_switch')) {
        skillDmgMult *= 1.35;
      }
      if (atk.isExecution && this._hasSkill('iron_earthshatter')) {
        skillDmgMult *= 1.3;
      }
      if (atk.isExecution && this._hasTalisman('mirageVeilFang')) {
        skillDmgMult *= 1.2;
      }
      if (atk.isHeavy && !atk.isExecution && this._hasTalisman('stoneHermitBead')) {
        skillPosMult *= 1.22;
      }
      const isFinisher =
        atk.isHeavy ||
        ['twin4', 'odachi3', 'spear3', 'staff3', 'sickle4'].includes(atk.name);
      if (isFinisher && !atk.isExecution && this._hasSkill('blade_finisher')) {
        skillPosMult *= 1.35;
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + Math.round(attacker.maxHp * 0.1));
      }
      if (attacker.phantomCritTimer > 0 && !atk.isExecution) {
        attacker.phantomCritTimer = 0;
        skillDmgMult *= this._hasTalisman('mirageVeilFang') ? 1.92 : 1.6;
        isPhantomCrit = true;
      }
      // M16: Heavenly Demon Armor Qi & Crit Damage Multiplier
      const qiCritMult = attacker.armorModifiers ? attacker.armorModifiers.qiCritMult || 1 : 1;
      if (
        qiCritMult > 1 &&
        (isPhantomCrit || atk.isExecution || atk.isKick || atk.qiPalmWave || attacker.weaponType === 'barehanded')
      ) {
        skillDmgMult *= qiCritMult;
      }
      // M17: 5 New Boss Talismans
      if (this._hasTalisman('skySwordPendant') && (atk.name === 'switchStrike' || (!atk.isHeavy && !atk.isExecution))) {
        skillDmgMult *= 1.18;
      }
      if (this._hasTalisman('bloodCleaverFang') && attacker.hp <= attacker.maxHp * 0.5) {
        skillDmgMult *= 1.2;
      }
      if (this._hasTalisman('ninePetalMirror') && atk.isKick) {
        skillDmgMult *= 1.25;
      }
      if (
        this._hasTalisman('azureDragonScale') &&
        (atk.qiPalmWave || atk.windWaveOnActive || atk.petalWhirlwind || atk.boomerangFan)
      ) {
        skillDmgMult *= 1.2;
      }
      if (
        this._hasTalisman('heavenlyDemonSeal') &&
        (isPhantomCrit || atk.isExecution || atk.qiPalmWave)
      ) {
        skillDmgMult *= 1.25;
      }
      // M18: Crimson Fury Pill (Xue-Sha Dan) +35% attack & kick damage
      if (attacker.pillBuffs && attacker.pillBuffs.xuesha > 0) {
        skillDmgMult *= 1.35;
      }
    }

    const bossNgDmgMult = attacker.role === 'boss' ? attacker.ngDamageMult || 1.0 : 1.0;
    const armorPoiseMit =
      defender.role === 'player' && defender.armorModifiers && defender.armorModifiers.poiseBonus
        ? Math.max(0.75, 1 - defender.armorModifiers.poiseBonus * 0.5)
        : 1.0;
    const cuitiPillMit =
      defender.role === 'player' && defender.pillBuffs && defender.pillBuffs.cuiti > 0 ? 0.7 : 1.0;
    const defenderMit =
      (defender.role === 'player' && this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0) *
      armorPoiseMit *
      cuitiPillMit;
    const rawDmg = atk.hpDamage * atkDmgMult * mightAtkMult * skillDmgMult * bossNgDmgMult * defenderMit;
    const finalHpDmg = Number.isFinite(rawDmg) ? Math.max(1, Math.round(rawDmg)) : Math.max(1, Math.round(atk.hpDamage || 10));
    if (!Number.isFinite(defender.hp)) defender.hp = defender.maxHp;
    defender.hp = Math.max(0, defender.hp - finalHpDmg);
    if (attacker.role === 'player' && this.onDamageNumber) {
      const dmgStyle = isPhantomCrit || atk.isExecution
        ? 'crit'
        : atk.isHeavy || atk.name === 'switchStrike'
          ? 'heavy'
          : 'normal';
      this.onDamageNumber(finalHpDmg, defender.getCenterWorld(new THREE.Vector3()), dmgStyle);
    }
    if (defender.role === 'player') this.stats.damageTaken += finalHpDmg;
    defender.hitFlashTimer = 0.12;
    defender.postureRegenDelay = 2.1;

    if (isPhantomCrit) {
      this._emitCallout(
        this._hasTalisman('mirageVeilFang') ? 'PHANTOM CRIT · 1.9×' : 'PHANTOM CRIT · 1.6×',
        'blue'
      );
    }

    if (atk.isExecution) {
      this.stats.executions += 1;
      if (attacker.role === 'player' && attacker.triggerQiPulse) {
        attacker.triggerQiPulse(1.1, 0xffd25a);
      }
      if (attacker.role === 'player' && this._hasTalisman('bloodCleaverFang')) {
        const drainHp = Math.round(attacker.maxHp * 0.2);
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + drainHp);
        this.impactVfx.spawnHealSwirl(attacker.position);
        this._emitCallout(`BLOOD-CLEAVER · +${drainHp} HP`, 'crimson');
      }
      defender.isStaggered = false;
      defender.staggerTimer = 0;
      defender.posture = defender.maxPosture;
      defender.hitstunTimer = 0.45;
      defender.velocity.addScaledVector(strikeDir, 6.5);

      this.impactVfx.spawnPostureBreak(this._tempHitPos, 0xe83238);
      this.audio.playExecution();
      this.triggerHitstop(0.11);
      this.camera.addTrauma(0.8);
      this.camera.addDirectionalRecoil(strikeDir, 0.34);
      this.camera.triggerFovPunch(-3.5, 0.28);
    } else {
      const heavyMult =
        attacker.role === 'player' &&
        (atk.isHeavy || attacker.weaponType === 'odachi' || attacker.weaponType === 'ironStaff') &&
        attacker.classModifiers
          ? attacker.classModifiers.heavyStaggerMult
          : 1.0;
      const postureMit =
        defender.role === 'player' && this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
      defender.posture = Math.max(
        0,
        defender.posture -
          Math.round(
            atk.postureDamage * heavyMult * atkPosMult * mightPosMult * skillPosMult * postureMit
          )
      );

      // Branch III - Mountain Resilience & Xuan Iron Greatsword Hyper-Armor Poise
      const greatswordPoise =
        defender.role === 'player' &&
        defender.attack &&
        defender.attack.hasHyperArmor &&
        !atk.flashType;
      const cuitiPoise =
        defender.role === 'player' &&
        defender.pillBuffs &&
        defender.pillBuffs.cuiti > 0 &&
        atk.flashType !== 'red';
      const playerHasPoise =
        greatswordPoise ||
        cuitiPoise ||
        (defender.role === 'player' &&
          this._hasSkill('iron_resilience') &&
          defender.attack &&
          defender.attack.isHeavy &&
          defender.attack.phase === 'windup' &&
          !atk.isHeavy &&
          !atk.flashType);

      const hasHyperArmor =
        playerHasPoise ||
        (defender.role === 'boss' &&
          defender.attack &&
          (defender.attack.isHeavy || defender.attack.flashType !== null));

      if (!hasHyperArmor && !defender.isStaggered) {
        defender.hitstunTimer = atk.isHeavy ? 0.28 : 0.16;
        if (defender.role === 'player') {
          defender.attack = null;
        }
      }

      defender.velocity.addScaledVector(strikeDir, atk.isHeavy ? 4.5 : 2.6);

      this.impactVfx.spawnInkHit(this._tempHitPos, strikeDir, atk.isHeavy);
      this.audio.playSlashHit(atk.isHeavy, attacker.weaponType);
      const hitstopSec =
        atk.isHeavy || atk.name === 'switchStrike' ? 0.065 : 0.03;
      this.triggerHitstop(hitstopSec);
      this.camera.addTrauma(atk.trauma);
      this.camera.addDirectionalRecoil(strikeDir, atk.isHeavy ? 0.28 : 0.14);
      if (atk.isHeavy) {
        this.camera.triggerFovPunch(-3.0, 0.22);
      }

      if (defender.posture <= 0 && !defender.isStaggered && defender.hp > 0) {
        this._triggerPostureBreak(defender);
      }
    }

    if (defender.isBoss && attacker.role === 'player' && this.bossAI) {
      this.bossAI.notifyBossStruck(attacker.attack);
    }

    if (defender.hp <= 0) {
      this._triggerDeath(defender);
    } else if (defender.role === 'boss') {
      this._checkPhase2Trigger();
    }
  }

  _triggerPostureBreak(fighter) {
    fighter.posture = 0;
    fighter.isStaggered = true;
    fighter.staggerTimer = fighter.staggerDuration;
    fighter.attack = null;
    fighter.isGuarding = false;
    fighter.hitstunTimer = 0;

    const pos = fighter.getCenterWorld(new THREE.Vector3());

    // Branch III - Earthshatter Counter: breaking a boss's posture unleashes a golden shockwave
    if (fighter.role === 'boss' && this._hasSkill('iron_earthshatter')) {
      fighter.hp = Math.max(1, fighter.hp - 24);
      this.impactVfx.spawnPostureBreak(pos, 0xffd24d);
    }

    this.impactVfx.spawnPostureBreak(
      pos,
      fighter.role === 'boss' ? 0xffb845 : 0xe83238
    );
    this.audio.playPostureBreak();
    this.triggerHitstop(0.11);
    this.camera.addTrauma(0.72);
    this.camera.triggerFovPunch(-3.0, 0.25);

    this._emitCallout(
      fighter.role === 'boss' ? 'POSTURE BROKEN — EXECUTE' : 'GUARD BROKEN',
      fighter.role === 'boss' ? 'gold' : 'crimson'
    );
  }

  /**
   * M12: Resolves melee, Deflect, Ghoststep, and Perfect Dodge combat between Player and Roaming Enemies.
   */
  updateRoamingCombat(roamingEnemies, onRoamingKilled = null, dt = 1 / 60) {
    const p = this.player;
    if (p.isDead || !roamingEnemies || roamingEnemies.length === 0) return;

    this._updateKunaiProjectiles(dt, roamingEnemies, onRoamingKilled);

    const pAtk = p.attack;
    const pActive = Boolean(pAtk && pAtk.phase === 'active' && !pAtk._roamingHitSet);
    if (pAtk && pAtk.phase === 'active' && !pAtk._roamingHitSet) {
      pAtk._roamingHitSet = new Set();
    }

    const pDmgMult =
      (this.inventory ? this.inventory.getDamageMultiplier(p.weaponType) : 1.0) *
      (this.progression ? this.progression.getComputedModifiers().atkMult : 1.0);
    const pPosMult =
      (this.inventory ? this.inventory.getPostureMultiplier(p.weaponType) : 1.0) *
      (this.progression ? this.progression.getComputedModifiers().postureBreakMult : 1.0);

    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (e.isDead) continue;

      // Consume special roaming enemy events (Kunai throw, Smoke-Step backflip, Brute ground-slam shockwave)
      if (e.pendingSmokeStep) {
        this.impactVfx.spawnFootstepDust(e.pendingSmokeStep, true);
        this.audio.playWhoosh(false, 'shadowSickles');
        e.pendingSmokeStep = null;
      }
      if (e.pendingProjectile) {
        this._spawnKunaiProjectile(e, e.pendingProjectile);
        this.audio.playWhoosh(false, 'shadowSickles');
        e.pendingProjectile = null;
      }
      if (e.pendingShockwave) {
        const sw = e.pendingShockwave;
        this.impactVfx.spawnPostureBreak(
          new THREE.Vector3(sw.pos.x, sw.pos.y + 0.18, sw.pos.z),
          0xe84828
        );
        this.audio.playPostureBreak();
        this.camera.addTrauma(0.45);
        e.pendingShockwave = null;
      }

      const dx = e.position.x - p.position.x;
      const dz = e.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);

      // 1. Player hitting Roaming Enemy
      if (pAtk && pAtk.phase === 'active' && pAtk._roamingHitSet && !pAtk._roamingHitSet.has(e.id)) {
        if (dist <= pAtk.range + e.radius + 0.35) {
          const fwdX = Math.sin(p.facingYaw);
          const fwdZ = Math.cos(p.facingYaw);
          const dot = dist > 0.01 ? (fwdX * dx + fwdZ * dz) / dist : 1;
          if (dist < 1.35 || dot > -0.05) {
            pAtk._roamingHitSet.add(e.id);
            const safeDmgMult = Number.isFinite(pDmgMult) ? pDmgMult : 1.0;
            const safePosMult = Number.isFinite(pPosMult) ? pPosMult : 1.0;
            let talismanMult = 1.0;
            if (this._hasTalisman('skySwordPendant') && (pAtk.name === 'switchStrike' || !pAtk.isHeavy)) {
              talismanMult *= 1.18;
            }
            if (this._hasTalisman('bloodCleaverFang') && p.hp <= p.maxHp * 0.5) {
              talismanMult *= 1.2;
            }
            if (this._hasTalisman('ninePetalMirror') && pAtk.isKick) {
              talismanMult *= 1.25;
            }
            if (
              this._hasTalisman('azureDragonScale') &&
              (pAtk.qiPalmWave || pAtk.windWaveOnActive || pAtk.petalWhirlwind || pAtk.boomerangFan)
            ) {
              talismanMult *= 1.2;
            }
            if (p.pillBuffs && p.pillBuffs.xuesha > 0) {
              talismanMult *= 1.35;
            }
            let dmg = Math.max(1, Math.round((pAtk.hpDamage || 14) * safeDmgMult * talismanMult));
            let didPhantomCrit = false;
            if (p.phantomCritTimer > 0) {
              p.phantomCritTimer = 0;
              didPhantomCrit = true;
              dmg = Math.round(dmg * (this._hasTalisman('mirageVeilFang') ? 1.92 : 1.6));
              this._emitCallout('PHANTOM CRIT', 'blue');
            }
            if (this._hasTalisman('heavenlyDemonSeal') && (didPhantomCrit || pAtk.qiPalmWave)) {
              dmg = Math.round(dmg * 1.25);
            }
            const posDmg = Math.max(
              1,
              Math.round((pAtk.postureDamage || 18) * safePosMult * (e.isStaggered ? 1.5 : 1.0))
            );
            const hitDir = new THREE.Vector3(dx, 0.25, dz).normalize();
            const dealtDmg = e.isStaggered ? Math.round(dmg * 1.45) : dmg;
            const killed = e.takeDamage(
              dealtDmg,
              posDmg,
              hitDir,
              pAtk.isHeavy ? 6.5 : 4.2,
              { isHeavy: Boolean(pAtk.isHeavy), isKick: Boolean(pAtk.isKick) }
            );
            if (e.lastHitWasBlocked) {
              this.impactVfx.spawnSparks(
                e.position.clone().add(new THREE.Vector3(0, 1.15, 0)),
                hitDir.clone().negate(),
                false
              );
              this.audio.playBlock();
              this._emitCallout('BLOCKED · USE HEAVY OR KICK', 'neutral');
            } else {
              if (this.onDamageNumber) {
                const dmgStyle = pAtk.isHeavy || pAtk.name === 'switchStrike' ? 'heavy' : 'normal';
                this.onDamageNumber(
                  dealtDmg,
                  e.position.clone().add(new THREE.Vector3(0, 1.35, 0)),
                  dmgStyle
                );
              }
              this.impactVfx.spawnInkHit(
                e.position.clone().add(new THREE.Vector3(0, 1.0, 0)),
                hitDir,
                pAtk.isHeavy
              );
              this.audio.playSlashHit(pAtk.isHeavy, p.weaponType);
            }
            this.triggerHitstop(pAtk.isHeavy || pAtk.name === 'switchStrike' ? 0.065 : 0.03);
            this.camera.addTrauma(pAtk.trauma * 0.65);
            this.camera.addDirectionalRecoil(hitDir, pAtk.isHeavy ? 0.22 : 0.12);

            if (killed && onRoamingKilled) {
              this.impactVfx.spawnPostureBreak(e.position.clone().add(new THREE.Vector3(0, 0.9, 0)), 0xd9262e);
              onRoamingKilled(e);
            }
          }
        }
      }

      // 2. Roaming Enemy hitting Player
      const eAtk = e.attack;
      if (!e.isDead && eAtk && eAtk.phase === 'active' && !eAtk.hasHit) {
        if (dist <= eAtk.range) {
          const eFwdX = Math.sin(e.facingYaw);
          const eFwdZ = Math.cos(e.facingYaw);
          const toPX = -dx;
          const toPZ = -dz;
          const dot = dist > 0.01 ? (eFwdX * toPX + eFwdZ * toPZ) / dist : 1;
          if (eAtk.isShockwaveSlam || dot > 0.25) {
            eAtk.hasHit = true;
            const hitPos = p.getCenterWorld(new THREE.Vector3());
            const strikeDir = new THREE.Vector3(toPX, 0.2, toPZ).normalize();
            const graceBonus = this._getGraceWindowBonus();
            const lotusBonus = this._hasTalisman('crimsonLotusCrest') ? 0.045 : 0;
            const isDodgingInvuln =
              p.isInvulnerable || (p.isDodging && p.dodgeTimer < p.iframeDuration + lotusBonus);

            if (isDodgingInvuln) {
              if (eAtk.flashType === 'red' && p.dodgeTimer <= PERFECT_DODGE_WINDOW + graceBonus) {
                this.stats.perfectDodges += 1;
                if (this.progression) this.progression.addXp(16);
                if (this._hasTalisman('crimsonLotusCrest')) p.counterSpeedTimer = 2.6;
                if (this._hasSkill('ghost_execution')) p.phantomCritTimer = 2.4;
                this.triggerSlowMo(0.35, 0.28);
                this.impactVfx.spawnPerfectDodgeBurst(p.position);
                this.audio.playPerfectDodge();
                this._emitCallout('PERFECT DODGE', 'gold');
              } else {
                this._emitCallout('EVADE', 'neutral');
              }
              continue;
            }

            if (p.isGuarding && eAtk.flashType !== 'red') {
              if (eAtk.flashType === 'blue' && p.guardHoldTime <= GHOSTSTEP_WINDOW + graceBonus) {
                // Ghoststep behind roaming enemy!
                const startPos = p.position.clone();
                const behindPos = new THREE.Vector3(
                  e.position.x - eFwdX * 1.9,
                  0,
                  e.position.z - eFwdZ * 1.9
                );
                resolveWorldCollision(behindPos, p.radius);
                this.impactVfx.spawnAfterimages(startPos, behindPos, p.facingYaw, 3);
                p.position.copy(behindPos);
                p.facingYaw = Math.atan2(e.position.x - p.position.x, e.position.z - p.position.z);
                e.takeDamage(12, 55);
                e.attack = null;
                this.stats.ghoststeps += 1;
                if (this.progression) this.progression.addXp(20);
                if (this._hasTalisman('crimsonLotusCrest')) p.counterSpeedTimer = 2.6;
                if (this._hasSkill('ghost_execution')) p.phantomCritTimer = 2.4;
                this.audio.playGhoststep();
                this.triggerSlowMo(0.28, 0.3);
                this._emitCallout('GHOSTSTEP', 'blue');
                continue;
              }

              if (p.guardHoldTime <= DEFLECT_WINDOW + graceBonus) {
                this.stats.deflects += 1;
                p.deflectAnimTimer = 0.22;
                const sealMult = this._hasTalisman('rainForgedSeal') ? 1.25 : 1.0;
                e.takeDamage(0, Math.round(32 * sealMult));
                this.impactVfx.spawnSparks(hitPos, strikeDir.clone().negate(), true);
                this.audio.playDeflect();
                this.triggerHitstop(0.06);
                this._emitCallout('DEFLECT', 'gold');
                continue;
              }

              // Standard guard block
              const stoneMit = this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
              p.hp = Math.max(1, p.hp - Math.round(eAtk.damage * 0.15 * stoneMit));
              p.posture = Math.max(0, p.posture - Math.round(eAtk.postureDamage * 0.8 * stoneMit));
              this.impactVfx.spawnSparks(hitPos, strikeDir, false);
              this.audio.playBlock();
              continue;
            }

            // Direct hit on player
            const stoneMit = this._hasTalisman('stoneHermitBead') ? 0.85 : 1.0;
            const cuitiMit = p.pillBuffs && p.pillBuffs.cuiti > 0 ? 0.7 : 1.0;
            const dmg = Math.round(eAtk.damage * (e.ngDamageMult || 1.0) * stoneMit * cuitiMit);
            p.hp = Math.max(0, p.hp - dmg);
            p.posture = Math.max(0, p.posture - Math.round(eAtk.postureDamage * 0.65 * stoneMit * cuitiMit));
            p.hitFlashTimer = 0.14;
            if (!(p.pillBuffs && p.pillBuffs.cuiti > 0 && eAtk.flashType !== 'red')) {
              p.hitstunTimer = 0.16;
            }
            p.healTimer = 0;
            p.velocity.addScaledVector(strikeDir, 3.4);
            this.impactVfx.spawnInkHit(hitPos, strikeDir, eAtk.isHeavy);
            this.audio.playSlashHit(eAtk.isHeavy);
            this.camera.addTrauma(0.32);

            if (p.hp <= 0) {
              this._triggerDeath(p);
            }
          }
        }
      }
    }
    return pActive;
  }

  /**
   * M23: Ticks Secret Martial Art Ultimate ([R]) cooldown and fires queued multi-wave strikes
   * (e.g. Crimson Lotus Cyclone 3-hit vortex, Ten-Thousand-Sword Sky Rain 4-wave barrage, Nine-Nether detonation).
   */
  updateUltimateSystem(dt, bosses = [], roamingEnemies = [], onRoamingKilled = null) {
    if (this.ultimateCooldown > 0) {
      this.ultimateCooldown = Math.max(0, this.ultimateCooldown - dt);
    }
    if (!this._ultimateWaves || this._ultimateWaves.length === 0) return;

    for (let i = this._ultimateWaves.length - 1; i >= 0; i--) {
      const w = this._ultimateWaves[i];
      w.delay -= dt;
      if (w.delay <= 0) {
        this._executeUltimatePulse(w.manual, w.waveIdx, w.totalWaves, bosses, roamingEnemies, onRoamingKilled);
        this._ultimateWaves.splice(i, 1);
      }
    }
  }

  /**
   * M23: Triggers the currently equipped Secret Martial Art Ultimate ([R] Key) — Tiers I through V!
   */
  triggerSecretMartialArt(bosses = [], roamingEnemies = [], onRoamingKilled = null) {
    const p = this.player;
    if (!p || p.isDead || p.isStaggered || p.healTimer > 0) return false;
    if (this.ultimateCooldown > 0.05) {
      this._emitCallout(`ULTIMATE COOLING · ${this.ultimateCooldown.toFixed(1)}s`, 'neutral');
      return true;
    }

    const manual = this.inventory ? this.inventory.getEquippedManual() : getMartialManual('galeBladeCrescent');
    this.ultimateCooldown = manual.cooldown;
    this.ultimateMaxCooldown = manual.cooldown;

    // Dramatic martial pose & Qi flare on player
    p.isGuarding = false;
    p.triggerQiPulse(1.25, manual.colorHex);
    const animKey =
      manual.id === 'crimsonLotusCyclone'
        ? 'heavySpin'
        : manual.id === 'eightTrigramCrusher' || manual.id === 'nineNetherAnnihilation'
          ? 'bareHeavy'
          : 'odachiHeavy';
    this._startAttack(p, animKey);
    if (p.attack) p.attack.hasHit = true; // Damage is delivered cleanly by the Secret Art pulse waves

    // Tier V Nine-Nether pulls surrounding enemies inward before the catastrophic detonation!
    if (manual.id === 'nineNetherAnnihilation') {
      const pullTargets = [...bosses, ...roamingEnemies];
      for (let i = 0; i < pullTargets.length; i++) {
        const t = pullTargets[i];
        if (!t || t.isDead || (t.root && !t.root.visible)) continue;
        const dx = p.position.x - t.position.x;
        const dz = p.position.z - t.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 2.8 && dist <= manual.range + 2.5) {
          const pullStrength = t.isBoss ? 5.5 : 10.5;
          const v = t.velocity || t.knockbackVel;
          if (v) {
            v.x += (dx / dist) * pullStrength;
            v.z += (dz / dist) * pullStrength;
          }
        }
      }
    }

    // Fire immediate Wave 0 + queue remaining multi-hit waves for Cyclone / Sky Rain / Annihilation!
    const totalWaves = Math.max(1, manual.hits || 1);
    this._executeUltimatePulse(manual, 0, totalWaves, bosses, roamingEnemies, onRoamingKilled);
    const waveInterval = manual.id === 'nineNetherAnnihilation' ? 0.34 : 0.19;
    for (let w = 1; w < totalWaves; w++) {
      this._ultimateWaves.push({
        manual,
        waveIdx: w,
        totalWaves,
        delay: w * waveInterval,
      });
    }

    this._emitCallout(`${manual.seal} · ${manual.shortName}`, manual.tier >= 4 ? 'crimson' : 'gold');
    return true;
  }

  _executeUltimatePulse(manual, waveIdx, totalWaves, bosses, roamingEnemies, onRoamingKilled) {
    const p = this.player;
    if (!p || p.isDead) return;

    const origin = p.position.clone().add(new THREE.Vector3(0, 1.05, 0));
    const fwdX = Math.sin(p.facingYaw);
    const fwdZ = Math.cos(p.facingYaw);

    // Tier-Distinct Procedural 3D VFX & Layered Audio
    this.impactVfx.spawnPostureBreak(origin, manual.colorHex);
    if (manual.id === 'galeBladeCrescent') {
      const frontPt = p.position.clone().add(new THREE.Vector3(fwdX * 3.8, 1.15, fwdZ * 3.8));
      this.impactVfx.spawnSparks(frontPt, new THREE.Vector3(fwdX, 0.3, fwdZ), true, manual.colorHex);
      this.audio.playWhoosh(true, 'ironFan');
    } else if (manual.id === 'crimsonLotusCyclone') {
      const ang = waveIdx * 2.1;
      const ringPt = p.position.clone().add(new THREE.Vector3(Math.cos(ang) * 3.2, 1.1, Math.sin(ang) * 3.2));
      this.impactVfx.spawnSparks(ringPt, new THREE.Vector3(Math.cos(ang), 0.35, Math.sin(ang)), true, 0xff5268);
      this.audio.playWhoosh(true, 'steelUmbrella');
    } else if (manual.id === 'eightTrigramCrusher') {
      this.impactVfx.spawnPostureBreak(p.position.clone().add(new THREE.Vector3(0, 0.25, 0)), 0xffcb48);
      this.impactVfx.spawnPerfectDodgeBurst(p.position);
      this.audio.playPostureBreak();
    } else if (manual.id === 'tenThousandSwordRain') {
      for (let s = 0; s < 5; s++) {
        const a = (s / 5) * Math.PI * 2 + waveIdx * 0.7;
        const r = 2.5 + ((s * 3 + waveIdx) % 5) * 1.9;
        const strikePt = new THREE.Vector3(p.position.x + Math.cos(a) * r, p.position.y + 0.3, p.position.z + Math.sin(a) * r);
        this.impactVfx.spawnSparks(strikePt, new THREE.Vector3(0, -1, 0), true, s % 2 === 0 ? 0x52d2ff : 0xffdf70);
      }
      this.audio.playDeflect();
    } else if (manual.id === 'nineNetherAnnihilation') {
      this.impactVfx.spawnPostureBreak(origin, waveIdx === 0 ? 0xc848ff : 0xff2848);
      this.impactVfx.spawnPerfectDodgeBurst(p.position);
      this.audio.playExecution();
    }

    this.camera.addTrauma(Math.min(0.95, 0.34 + manual.tier * 0.11));
    this.camera.triggerFovPunch(-3.2 - manual.tier * 0.5, 0.26);

    // Compute 5-Tier Weapon + Progression + Pill Scaled Secret Art Damage
    const wDef = WEAPON_CATALOG[p.weaponType] || WEAPON_CATALOG.barehanded;
    const weaponTierMult = this.inventory ? this.inventory.getDamageMultiplier(p.weaponType) : 1.0;
    const pm = this.progression ? this.progression.getComputedModifiers() : null;
    const progMult = pm ? Math.max(pm.atkMult || 1.0, pm.spiAtkMult || 1.0) : 1.0;
    const pillMult = p.pillBuffs && p.pillBuffs.xuesha > 0 ? 1.35 : 1.0;
    const armorQiMult = p.armorModifiers ? p.armorModifiers.qiCritMult || 1.0 : 1.0;
    const waveDmg = Math.max(
      18,
      Math.round((wDef.baseAtk * weaponTierMult * manual.damageMult * progMult * pillMult * armorQiMult) / totalWaves)
    );
    const wavePos = Math.max(15, Math.round(manual.postureDamage / totalWaves));

    let anyHit = false;
    const hitBoss = (b) => {
      if (!b || b.isDead || !b.root.visible || b.isTransitioning) return;
      const dx = b.position.x - p.position.x;
      const dz = b.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > manual.range + (b.radius || 0.8)) return;
      if (manual.arcCos > -0.95 && dist > 1.8) {
        const dot = (dx * fwdX + dz * fwdZ) / dist;
        if (dot < manual.arcCos) return;
      }
      anyHit = true;
      const outDir = dist > 0.01 ? new THREE.Vector3(dx / dist, 0.22, dz / dist) : new THREE.Vector3(fwdX, 0.22, fwdZ);
      if (manual.tier >= 3 && b.isGuarding) b.isGuarding = false;
      const dealt = b.isStaggered ? Math.round(waveDmg * 1.35) : waveDmg;
      b.hp = Math.max(0, b.hp - dealt);
      b.posture = Math.max(0, b.posture - wavePos);
      b.hitFlashTimer = 0.16;
      b.velocity.addScaledVector(outDir, manual.knockback * 0.55);
      this.impactVfx.spawnInkHit(b.getCenterWorld(new THREE.Vector3()), outDir, true);
      if (this.onDamageNumber) {
        this.onDamageNumber(dealt, b.position.clone().add(new THREE.Vector3(0, 2.0, 0)), 'crit');
      }
      if (b.hp <= 0) {
        this._triggerDeath(b);
      } else if (b.posture <= 0 && !b.isStaggered) {
        this._triggerPostureBreak(b);
      } else if (b === this.boss) {
        this._checkPhase2Trigger();
      }
    };

    const hitRoamer = (e) => {
      if (!e || e.isDead || !e.root.visible) return;
      const dx = e.position.x - p.position.x;
      const dz = e.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > manual.range + (e.radius || 0.6)) return;
      if (manual.arcCos > -0.95 && dist > 1.8) {
        const dot = (dx * fwdX + dz * fwdZ) / dist;
        if (dot < manual.arcCos) return;
      }
      anyHit = true;
      const outDir = dist > 0.01 ? new THREE.Vector3(dx / dist, 0.25, dz / dist) : new THREE.Vector3(fwdX, 0.25, fwdZ);
      if (manual.tier >= 3) e.isGuarding = false;
      const dealt = e.isStaggered ? Math.round(waveDmg * 1.4) : waveDmg;
      const killed = e.takeDamage(dealt, wavePos, outDir, manual.knockback);
      this.impactVfx.spawnInkHit(e.position.clone().add(new THREE.Vector3(0, 1.1, 0)), outDir, true);
      if (this.onDamageNumber) {
        this.onDamageNumber(dealt, e.position.clone().add(new THREE.Vector3(0, 1.45, 0)), 'crit');
      }
      if (killed && onRoamingKilled) {
        this.impactVfx.spawnPostureBreak(e.position.clone().add(new THREE.Vector3(0, 0.9, 0)), manual.colorHex);
        onRoamingKilled(e);
      }
    };

    for (let i = 0; i < bosses.length; i++) hitBoss(bosses[i]);
    for (let i = 0; i < roamingEnemies.length; i++) hitRoamer(roamingEnemies[i]);

    if (anyHit) {
      this.audio.playSlashHit(true, p.weaponType);
      this.triggerHitstop(0.055);
    }
  }

  /**
   * Pass A: Radial Aerial Plunge landing shockwave dealing area damage + posture shock to nearby enemies.
   */
  triggerPlungeShockwave(bosses = [], roamingEnemies = [], onRoamingKilled = null) {
    const p = this.player;
    const radius = 4.6;
    const center = new THREE.Vector3(p.position.x, p.position.y + 0.22, p.position.z);

    this.impactVfx.spawnPostureBreak(center, 0xe6b347);
    this.audio.playPostureBreak();
    this.audio.playSlashHit(true);
    this.camera.addTrauma(0.55);
    this.camera.triggerFovPunch(2.4, 0.2);

    const pDmgMult =
      (this.inventory ? this.inventory.getDamageMultiplier(p.weaponType) : 1.0) *
      (this.progression ? this.progression.getComputedModifiers().atkMult : 1.0);
    const pPosMult =
      (this.inventory ? this.inventory.getPostureMultiplier(p.weaponType) : 1.0) *
      (this.progression ? this.progression.getComputedModifiers().postureBreakMult : 1.0);
    const safeDmgMult = Number.isFinite(pDmgMult) ? pDmgMult : 1.0;
    const safePosMult = Number.isFinite(pPosMult) ? pPosMult : 1.0;

    const baseDmg = Math.max(1, Math.round(32 * safeDmgMult));
    const basePos = Math.max(1, Math.round(48 * safePosMult));
    let anyHit = false;

    for (let i = 0; i < bosses.length; i++) {
      const b = bosses[i];
      if (!b || b.isDead || !b.root.visible || b.isTransitioning) continue;
      const dx = b.position.x - p.position.x;
      const dz = b.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= radius + (b.radius || 0.7)) {
        anyHit = true;
        const outDir = new THREE.Vector3(dx, 0.25, dz).normalize();
        const dealtDmg = b.isStaggered ? Math.round(baseDmg * 1.4) : baseDmg;
        b.hp = Math.max(0, b.hp - dealtDmg);
        b.posture = Math.max(0, b.posture - basePos);
        b.hitFlashTimer = 0.16;
        b.velocity.addScaledVector(outDir, 5.2);
        this.impactVfx.spawnInkHit(b.getCenterWorld(new THREE.Vector3()), outDir, true);
        if (this.onDamageNumber) {
          this.onDamageNumber(
            dealtDmg,
            b.position.clone().add(new THREE.Vector3(0, 1.8, 0)),
            'heavy'
          );
        }
        if (b.hp <= 0) {
          this._triggerDeath(b);
        } else if (b.posture <= 0 && !b.isStaggered) {
          this._triggerPostureBreak(b);
        } else if (b === this.boss) {
          this._checkPhase2Trigger();
        }
      }
    }

    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (!e || e.isDead || !e.root.visible) continue;
      const dx = e.position.x - p.position.x;
      const dz = e.position.z - p.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= radius + (e.radius || 0.6)) {
        anyHit = true;
        const outDir = new THREE.Vector3(dx, 0.3, dz).normalize();
        const dealtDmg = e.isStaggered ? Math.round(baseDmg * 1.45) : baseDmg;
        const killed = e.takeDamage(dealtDmg, basePos, outDir, 7.2);
        this.impactVfx.spawnInkHit(
          e.position.clone().add(new THREE.Vector3(0, 1.0, 0)),
          outDir,
          true
        );
        if (this.onDamageNumber) {
          this.onDamageNumber(
            dealtDmg,
            e.position.clone().add(new THREE.Vector3(0, 1.35, 0)),
            'heavy'
          );
        }
        if (killed && onRoamingKilled) {
          this.impactVfx.spawnPostureBreak(
            e.position.clone().add(new THREE.Vector3(0, 0.9, 0)),
            0xd9262e
          );
          onRoamingKilled(e);
        }
      }
    }

    if (anyHit) {
      this.triggerHitstop(0.065);
      this._emitCallout('PLUNGE SHOCKWAVE', 'gold');
    }
  }

  _triggerDeath(fighter) {
    if (fighter.isDead) return;

    fighter.hp = 0;
    fighter.isDead = true;
    fighter.isStaggered = false;
    fighter.attack = null;
    fighter.isGuarding = false;

    const isVictory = fighter.role === 'boss';
    if (isVictory) {
      this.triggerSlowMo(0.18, this.isOpenWorld ? 0.9 : 1.2);
      this.audio.playExecution();
      this.camera.addTrauma(0.85);

      if (this.isOpenWorld && this.onBossDefeated) {
        // Open World: allow seamless continued exploration toward remaining bosses!
        this.onBossDefeated(fighter, { ...this.stats });
        return;
      }
    }

    if (this.duelEnded) return;
    this.duelEnded = true;
    if (this.onDuelEnd) {
      this.onDuelEnd(isVictory ? 'victory' : 'defeat', { ...this.stats });
    }
  }
}
