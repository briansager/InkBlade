import * as THREE from 'three';
import { applyInkOutline } from '../vfx/InkStyle.js';
import { getPbrTextureSet } from '../vfx/PBRTextures.js';
import { loadOptionalRig, hasBundledModel } from './ModelLoader.js';
import { ARMOR_SETS, computeArmorModifiers } from '../progression/ArmorCatalog.js';
import {
  STRIKE_PROFILES,
  Spring1D,
  bell,
  clamp,
  clamp01,
  damp,
  dodgeRollCurve,
  easeInOutCubic,
  easeInOutSine,
  easeOutBack,
  easeOutCubic,
  gaitLeg,
  layeredNoise,
  lerp,
  smootherstep,
  smoothstep,
  snapEase,
  strikeCurve,
  strikeTimeline,
} from '../animation/AnimationCurves.js';
import { SpringChain } from '../animation/SpringChain.js';
import {
  ARM_KEYS,
  DEFAULT_ARM_POSE,
  HEAVY_STYLES,
  KNOWN_STYLES,
  MEDIUM_WEAPONS,
  SPIN_STYLES,
  SPRINT_POSE,
  SPRINT_POSE_BARE,
  SPRINT_POSE_DUAL,
  THRUST_STYLES,
  THRUST_WEAPONS,
  WIDE_STANCE_STYLES,
  createPoseScratch,
  getGuardPose,
  getReadyPose,
  mix3,
  spinAngle,
} from '../animation/StancePoses.js';

// Shared leg-IK dimensions & scratch objects (zero per-frame allocations)
const LEG_HIP_X = 0.155;
const LEG_HIP_Y = -0.04;
const LEG_THIGH = 0.45;
const LEG_SHIN = 0.45;
const LEG_ANKLE_Y = 0.045;
const JAW_REST_PITCH = 0.0;

const _blendQ = new THREE.Quaternion();
const _blendV = new THREE.Vector3();
const _ikHip = new THREE.Vector3();
const _ikD = new THREE.Vector3();
const _ikQ = new THREE.Quaternion();
const _ikQ2 = new THREE.Quaternion();
const _ikE = new THREE.Euler(0, 0, 0, 'XYZ');
const _tmpV = new THREE.Vector3();
const _clothKick = new THREE.Vector3();

export const CHARACTER_CLASSES = {
  shadowRonin: {
    name: 'Shadow Ronin',
    hpMult: 1.0,
    postureMult: 1.0,
    speedMult: 1.0,
    dodgeCdMult: 1.0,
    deflectPostureMult: 1.25,
    heavyStaggerMult: 1.0,
    recoveryMult: 1.0,
  },
  ironJuggernaut: {
    name: 'Iron Juggernaut',
    hpMult: 1.35,
    postureMult: 1.35,
    speedMult: 0.94,
    dodgeCdMult: 1.05,
    deflectPostureMult: 1.0,
    heavyStaggerMult: 1.2,
    recoveryMult: 1.0,
  },
  windDancer: {
    name: 'Wind Dancer',
    hpMult: 0.95,
    postureMult: 1.0,
    speedMult: 1.2,
    dodgeCdMult: 0.7,
    deflectPostureMult: 1.0,
    heavyStaggerMult: 1.0,
    recoveryMult: 1.3,
  },
};

export const ACCENT_COLORS = {
  crimson: { hex: 0xd9262e, eye: 0xff3b42 },
  gold: { hex: 0xdba33b, eye: 0xffc84a },
  cobalt: { hex: 0x1e88ff, eye: 0x52b6ff },
  jade: { hex: 0x1fb874, eye: 0x45e89e },
  violet: { hex: 0x9b4dff, eye: 0xc285ff },
};

export const ROBE_COLORS = {
  indigo: { primary: 0x223352, secondary: 0x162238 },
  obsidian: { primary: 0x1e212a, secondary: 0x12141b },
  ivory: { primary: 0xd6d2c6, secondary: 0x969186 },
  emerald: { primary: 0x195848, secondary: 0x103830 },
  crimson: { primary: 0x7a1e24, secondary: 0x481216 },
  violet: { primary: 0x3b225c, secondary: 0x221338 },
};

const BOSS_COLOR_PALETTES = {
  kurogane: { ink: 0x1c212c, inkSecondary: 0x121620, metal: 0xc99638 },
  vermilion: { ink: 0x6e1828, inkSecondary: 0x3b101a, metal: 0xe6a84c },
  zenko: { ink: 0x453826, inkSecondary: 0x262018, metal: 0xd4ad4e },
  kageyama: { ink: 0x1d234a, inkSecondary: 0x121530, metal: 0x5c8aff },
  sovereign: { ink: 0x28163a, inkSecondary: 0x170d24, metal: 0xffc845 },
  'sword-saint': { ink: 0xe4ecf4, inkSecondary: 0xbfd0e2, metal: 0xe8c45a },
  'blood-warlord': { ink: 0x8c1e1a, inkSecondary: 0x4c3024, metal: 0xc68b3e },
  'phantom-courtesan': { ink: 0x762458, inkSecondary: 0x421434, metal: 0xf0a6c8 },
  'jade-dragon': { ink: 0x146e5a, inkSecondary: 0x0d453b, metal: 0xe8c84e },
  'heavenly-demon': { ink: 0x130d20, inkSecondary: 0x0a0612, metal: 0xf2c242 },
};

const PALETTES = {
  player: {
    ink: 0x223352, // Colorful Initiate Indigo-Navy martial linen (updated dynamically by Armor!)
    inkSecondary: 0x162238,
    accent: 0xd93836,
    eyeGlow: 0xff4c52,
    blade: 0x2c3442,
    guard: 0xd9262e,
    odachiGuard: 0xdba33b,
    iframeGlow: 0xe62e36,
    staggerColor: 0xe62e36,
    scale: 1.22, // Heroic Shadow Fight 2 commanding screen presence
    shoulderHalfWidth: 0.255,
    bladeLength: 1.18,
    maxHp: 220,
    maxPosture: 120,
  },
  boss: {
    ink: 0x1e222e,
    inkSecondary: 0x131620,
    accent: 0xdba33b,
    eyeGlow: 0xffc445,
    blade: 0x28303e,
    guard: 0xdba33b,
    iframeGlow: 0xe6b24c,
    staggerColor: 0xd99b26,
    scale: 1.42,
    shoulderHalfWidth: 0.31,
    bladeLength: 1.68,
    maxHp: 280,
    maxPosture: 130,
  },
};

function shortestAngleDiff(current, target) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function applySubtleInkRim(material, rimHex = 0x9eb8da, strength = 0.36) {
  const rimColor = new THREE.Color(rimHex);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uInkRimColor = { value: rimColor };
    shader.uniforms.uInkRimStrength = { value: strength };
    shader.fragmentShader =
      `uniform vec3 uInkRimColor;\nuniform float uInkRimStrength;\n` +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        vec3 inkN = normalize(normal);
        vec3 inkViewDir = normalize(vViewPosition);
        float ndv = clamp(abs(dot(inkN, inkViewDir)), 0.0, 1.0);
        // Crisp Shadow Fight 2 / Sekiro dual-band moonlight Fresnel rim
        float broadRim = pow(1.0 - ndv, 2.35);
        float crispRim = smoothstep(0.54, 0.92, 1.0 - ndv);
        float topKey = 0.72 + 0.38 * clamp(inkN.y * 0.5 + 0.5, 0.0, 1.0);
        float rimFinal = (broadRim * 0.58 + crispRim * 0.62) * topKey;
        gl_FragColor.rgb += uInkRimColor * rimFinal * uInkRimStrength;
        #include <dithering_fragment>
        `
      );
  };
}

// === Shared Sculpted Shadow-Fight-2 & Sekiro Anatomical LatheGeometries ===
function makeLathe(points, segments = 14) {
  const pts = points.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

const ANATOMY_GEO = {
  // Grounded athletic pelvis / iliac hip block (origin at center)
  pelvis: makeLathe([
    [0.084, -0.095],
    [0.158, -0.025],
    [0.148, 0.052],
    [0.104, 0.11],
  ]),
  // Narrow cinched athletic waist flaring into obliques & lower ribcage (origin at base y=0)
  lowerSpine: makeLathe([
    [0.102, 0.0],
    [0.086, 0.085],
    [0.108, 0.18],
    [0.142, 0.26],
  ]),
  // Commanding Shadow Fight 2 V-tapered upper chest, lats & trapezius shelf
  upperChest: makeLathe([
    [0.132, 0.0],
    [0.182, 0.12],
    [0.232, 0.275],
    [0.205, 0.355],
    [0.086, 0.415],
  ]),
  // Sculpted deltoid-to-bicep/tricep upper arm taper (origin at shoulder y=0, extends down to -0.34)
  upperArm: makeLathe([
    [0.044, -0.34],
    [0.056, -0.265],
    [0.084, -0.155],
    [0.088, -0.055],
    [0.068, 0.0],
  ]),
  // Layered haori / kimono half-sleeve drape over upper arm
  sleeveDrape: makeLathe([
    [0.114, -0.26],
    [0.106, -0.17],
    [0.098, -0.07],
    [0.082, 0.01],
  ], 10),
  // Pronounced brachioradialis forearm tapering sharply to slender martial wrist (0 to -0.32)
  forearm: makeLathe([
    [0.032, -0.32],
    [0.044, -0.21],
    [0.068, -0.085],
    [0.054, 0.0],
  ]),
  // Muscular quad/hamstring thigh sweep tapering cleanly into knee (0 to -0.45)
  thigh: makeLathe([
    [0.058, -0.45],
    [0.082, -0.32],
    [0.114, -0.16],
    [0.106, -0.045],
    [0.084, 0.0],
  ]),
  // Layered pleated hakama trouser shell flaring mid-thigh and cinching cleanly above knee
  hakamaShell: makeLathe([
    [0.082, -0.43],
    [0.148, -0.31],
    [0.152, -0.17],
    [0.126, -0.04],
    [0.102, 0.0],
  ], 10),
  // Sculpted gastrocnemius calf flaring high and tapering tightly to ankle (0 to -0.45)
  shin: makeLathe([
    [0.036, -0.45],
    [0.044, -0.34],
    [0.086, -0.17],
    [0.074, -0.055],
    [0.058, 0.0],
  ]),
};

function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(10, 12, 16, 0.5)');
  g.addColorStop(0.55, 'rgba(10, 12, 16, 0.2)');
  g.addColorStop(1, 'rgba(10, 12, 16, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const sharedContactShadowTex = createContactShadowTexture();

export class Fighter {
  constructor({ role = 'player', position = new THREE.Vector3(), bossConfig = null } = {}) {
    this.role = role;
    this.isBoss = role === 'boss';
    this.isPlayer = role === 'player';
    this.bossConfig = bossConfig;
    this.bossId = bossConfig ? bossConfig.id : role === 'boss' ? 'kurogane' : null;
    const basePalette = PALETTES[role] || PALETTES.player;
    const bossColors = bossConfig ? BOSS_COLOR_PALETTES[bossConfig.id] || {} : {};
    this.palette = bossConfig
      ? {
          ...basePalette,
          ...bossColors,
          accent: bossConfig.accent,
          eyeGlow: bossConfig.eyeGlow,
          guard: bossConfig.accent,
          staggerColor: bossConfig.accent,
          // M21: Explicit towering boss scale (1.38x–1.56x human grandmasters, 2.08x–2.15x mythical/sovereign!)
          scale: bossConfig.scale || 1.44,
          shoulderHalfWidth: (bossConfig.shoulderHalfWidth || 0.28) * 1.06,
          maxHp: bossConfig.maxHp,
          maxPosture: bossConfig.maxPosture,
        }
      : basePalette;

    this.root = new THREE.Group();
    this.root.position.copy(position);
    this.root.scale.setScalar(this.palette.scale);
    this.spawnPosition = position.clone();

    // Weapon state (M16: Player defaults to Barehanded Martial Arts!)
    this.weaponType =
      role === 'player'
        ? 'barehanded'
        : bossConfig
          ? bossConfig.weaponArchetype
          : 'odachi';
    this.weaponUpgradeLevel = 0;
    this.equippedArmor = {
      head: 'initiate',
      chest: 'initiate',
      bracers: 'initiate',
      greaves: 'initiate',
    };
    this.armorModifiers = computeArmorModifiers(this.equippedArmor);
    this._rollScratch = {};

    // Combat stats (HP & Sha-Chi Posture)
    this.classId = 'shadowRonin';
    this.classModifiers = { ...CHARACTER_CLASSES.shadowRonin };
    this.progModifiers = {
      bonusHp: 0,
      bonusPosture: 0,
      bonusPostureRegen: 0,
      atkMult: 1,
      postureBreakMult: 1,
      dodgeCdMult: 1,
      speedMult: 1,
      agilityGraceSec: 0,
      reflexBonusSec: 0,
    };
    this.phantomCritTimer = 0;
    this.healTimer = 0;
    this.counterSpeedTimer = 0;
    this.ngDamageMult = 1.0;
    this.accentColorHex = this.palette.accent;
    this.maxHp = this.palette.maxHp;
    this.hp = this.maxHp;
    this.maxPosture = this.palette.maxPosture;
    this.posture = this.maxPosture;
    this.postureRegenDelay = 0;
    this.postureRegenRate = role === 'player' ? 14 : 11;

    // Combat state machine properties
    this.phase = 1;
    this.isTransitioning = false;
    this.transitionTimer = 0;
    this.transitionDuration = 1.6;
    this.isStaggered = false;
    this.staggerTimer = 0;
    this.staggerDuration = 2.5;
    this.isGuarding = false;
    this.guardHoldTime = 0;
    this.hitstunTimer = 0;
    this.hitFlashTimer = 0;
    this.deflectAnimTimer = 0;
    this.heavyChargeProgress = 0;
    this.isDead = false;

    this.attack = null;
    this.softLockTarget = null;

    // Physics & locomotion state
    this.velocity = new THREE.Vector3();
    this.facingYaw = 0;
    this._prevYaw = 0;
    this._yawVel = 0;
    this.walkSpeed = role === 'player' ? 5.3 : 4.5;
    this.sprintSpeed = role === 'player' ? 8.8 : 7.5;
    this.radius = role === 'player' ? 0.55 : 0.65;

    // Dodge roll, Somersault, Handspring, Sidestep, Sprint-Slide, Cloud-Vault & Shadow-Blink
    this.isDodging = false;
    this.isSliding = false;
    this.dodgeKind = 'roll'; // 'roll' | 'backflip' | 'sidestep' | 'slide'
    this.dodgeSideSign = 1;
    this.dodgeTimer = 0;
    this.dodgeDuration = 0.46;
    this.iframeDuration = 0.35;
    this.dodgeCooldown = 0;
    this.dodgeSpeed = 13.0;
    this.dodgeDir = new THREE.Vector3(0, 0, 1);
    this.dodgeCounterTimer = 0;
    this.justFinishedRoll = false;

    // Face animation, Qi meridian pulse & Cultivation gathering animation state
    this._blinkTimer = 2.4 + Math.random() * 2.2;
    this._blinkActive = 0;
    this.qiPulseTimer = 0;
    this.qiPulseMax = 1.0;
    this.qiGatherTimer = 0;
    this.headbandRibbons = [];
    this.meridianMeshes = [];
    this.fanOpenAmount = 0.14;
    this.umbrellaOpenAmount = 0.15;
    this.umbrellaSpinAngle = 0;

    // Cloud-Vault Leap & Double Jump vertical kinematics
    this.airHeight = 0;
    this.verticalVel = 0;
    this.jumpsUsed = 0;
    this.maxJumps = 2;
    this.justLanded = false;
    this.landedPlunge = false;

    // Shadow-Blink Step (2.5s cooldown)
    this.blinkCooldown = 0;
    this.blinkMaxCooldown = 2.5;
    this.blinkIframeTimer = 0;

    // Animation & footstep sync state
    this.animTime = role === 'boss' ? 1.7 : 0;
    this.gaitPhase = 0;
    this._prevStepSign = 0;
    this._footstepPending = false;
    this.localMoveX = 0;
    this.localMoveZ = 0;

    // Choreographed animation, IK, pose-blending & facial micro-animation state
    this._idleSeed = role === 'boss' ? 2.3 : Math.random() * 6.28;
    this._gaitCycle = 0;
    this._gaitL = { sweep: 0, lift: 0, stance: 1, stanceT: 0, swingT: 0 };
    this._gaitR = { sweep: 0, lift: 0, stance: 1, stanceT: 0, swingT: 0 };
    this._prevStanceL = 1;
    this._prevStanceR = 1;
    this._moveBlend = 0;
    this._sprintBlend = 0;
    this._guardBlend = 0;
    this._moveDirX = 0;
    this._moveDirZ = 1;
    this._prevLocalZ = 0;
    this._accelLean = 0;
    this._frontStepLift = 0;
    this._poseTmp = createPoseScratch();
    this._timeline = {};
    this._strikeSide = 1;
    this._poseStateKey = '';
    this._poseBlendRate = 16;
    this._poseBlendTimer = 0;
    this._poseInit = false;
    this._poseJoints = [];
    this._posePrevQ = [];
    this._posePrevBodyPos = new THREE.Vector3();
    this._posePrevPelvisPos = new THREE.Vector3();

    // Combat event & facial spring state
    this._prevHp = this.hp;
    this._prevPosture = this.posture;
    this._impactTimer = 0;
    this._impactStrength = 0;
    this._impactSide = 1;
    this._postureStrain = 0;
    this._comboCount = 0;
    this._comboHeat = 0;
    this._sinceAttack = 10;
    this._lastAttackRef = null;
    this._atkStartPos = position.clone();
    this._hitStartPos = position.clone();
    this._flipTimer = 0;
    this._prevJumps = 0;
    this._wasAirborne = false;
    this._fallSpeed = 0;
    this._landTimer = 0;
    this._landImpact = 0;
    this._gazeYaw = 0;
    this._gazePitch = 0;
    this._saccadeTimer = 1.2 + Math.random() * 1.8;
    this._saccadeX = 0;
    this._saccadeY = 0;
    this._headPitchSpring = new Spring1D(220, 18, 0);
    this._headRollSpring = new Spring1D(200, 16, 0);
    this._jawSpring = new Spring1D(260, 20, 0);

    this._iframeMaterials = [];
    this.scarfSegments = [];
    this.sashTails = [];
    this.cloakPanels = [];
    this.ribbons = [];
    this.clothChains = [];
    this._bodyCollider = { a: new THREE.Vector3(), b: new THREE.Vector3(), r: 0.2 };
    this.headgearGroups = {};
    this.mantleGroups = {};
    this.externalRig = null;

    this._buildRig();
    this._tryAttachExternalRig();
  }

  _tryAttachExternalRig() {
    if (!hasBundledModel(this.role)) return;
    loadOptionalRig(this.role, 1.82).then((rig) => {
      if (!rig) return;
      this.externalRig = rig;
      this.body.visible = false;
      this.root.add(rig.model);

      if (rig.rightHandBone) {
        this.weapon.position.set(0, 0, 0);
        this.weapon.rotation.set(Math.PI * 0.5, 0, 0);
        rig.rightHandBone.add(this.weapon);
      }
    });
  }

  applyNgPlusScaling(cycle = 0) {
    if (this.role !== 'boss' || !this.bossConfig) return;
    const num = Number(cycle);
    const c = Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
    this.ngDamageMult = 1 + c * 0.25;
    const baseHp = Number.isFinite(this.bossConfig.maxHp) ? this.bossConfig.maxHp : 260;
    const basePos = Number.isFinite(this.bossConfig.maxPosture) ? this.bossConfig.maxPosture : 120;
    this.maxHp = Math.max(100, Math.round(baseHp * (1 + c * 0.4)));
    this.maxPosture = Math.max(60, Math.round(basePos * (1 + c * 0.3)));
    if (!this.isDead) {
      this.hp = this.maxHp;
      this.posture = this.maxPosture;
    }
  }

  reset() {
    this.root.position.copy(this.spawnPosition);
    this.hp = this.maxHp;
    this.posture = this.maxPosture;
    this.postureRegenDelay = 0;
    this.phase = 1;
    this.isTransitioning = false;
    this.transitionTimer = 0;
    this.isStaggered = false;
    this.staggerTimer = 0;
    this.isGuarding = false;
    this.guardHoldTime = 0;
    this.hitstunTimer = 0;
    this.hitFlashTimer = 0;
    this.deflectAnimTimer = 0;
    this.isDead = false;
    this.attack = null;
    this.softLockTarget = null;
    this.isDodging = false;
    this.isSliding = false;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.dodgeCounterTimer = 0;
    this.airHeight = 0;
    this.verticalVel = 0;
    this.jumpsUsed = 0;
    this.blinkCooldown = 0;
    this.blinkIframeTimer = 0;
    this.healTimer = 0;
    this.counterSpeedTimer = 0;
    this.velocity.set(0, 0, 0);
    this.facingYaw = this.role === 'player' ? Math.PI : 0;
    this._prevYaw = this.facingYaw;
    this._yawVel = 0;

    this._prevHp = this.hp;
    this._prevPosture = this.posture;
    this._impactTimer = 0;
    this._impactStrength = 0;
    this._postureStrain = 0;
    this._comboCount = 0;
    this._comboHeat = 0;
    this._sinceAttack = 10;
    this._lastAttackRef = null;
    this._atkStartPos.copy(this.spawnPosition);
    this._hitStartPos.copy(this.spawnPosition);
    this._flipTimer = 0;
    this._prevJumps = 0;
    this._wasAirborne = false;
    this._fallSpeed = 0;
    this._landTimer = 0;
    this._moveBlend = 0;
    this._sprintBlend = 0;
    this._guardBlend = 0;
    this._accelLean = 0;
    this._prevLocalZ = 0;
    this._poseInit = false;
    this._poseStateKey = '';
    this._poseBlendTimer = 0;
    this._headPitchSpring.reset(0);
    this._headRollSpring.reset(0);
    this._jawSpring.reset(0);
    for (let i = 0; i < this.clothChains.length; i++) {
      this.clothChains[i].reset();
    }
  }

  /**
   * Builds a multi-segment articulated cloth/ribbon strip and registers a world-space
   * damped SpringChain so turns, jumps, rolls and spinning finishers whip the cloth crisply.
   */
  _buildClothChain(
    parent,
    {
      pos = [0, 0, 0],
      segCount = 3,
      segLen = 0.16,
      widthStart = 0.055,
      widthEnd = 0.032,
      thickness = 0.014,
      mat,
      trimMat = null,
      restDir = new THREE.Vector3(0, -0.78, -0.62),
      curl = 0.24,
      stiffness = 0.1,
      tipStiffness = 0.022,
      damping = 0.93,
      gravity = 9.8,
      flutter = 1.8,
      flutterFreq = 8.5,
      twist = 0.28,
      visibilityRoot = null,
      seed = Math.random() * 12,
    }
  ) {
    const pivots = [];
    let cur = parent;
    for (let i = 0; i < segCount; i++) {
      const f = segCount > 1 ? i / (segCount - 1) : 0;
      const w = lerp(widthStart, widthEnd, f);
      const pv = new THREE.Group();
      if (i === 0) pv.position.set(pos[0], pos[1], pos[2]);
      else pv.position.set(0, -segLen, 0);

      const segMesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, segLen * 1.06, thickness),
        mat
      );
      segMesh.position.y = -segLen * 0.5;
      segMesh.castShadow = true;
      pv.add(segMesh);

      if (trimMat && i === segCount - 1) {
        const hem = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.008, Math.min(0.08, segLen * 0.34), thickness + 0.005),
          trimMat
        );
        hem.position.y = -segLen + Math.min(0.04, segLen * 0.17);
        pv.add(hem);
      }

      cur.add(pv);
      pivots.push(pv);
      cur = pv;
    }

    const chain = new SpringChain({
      pivots,
      segmentLength: segLen,
      restDir,
      curl,
      stiffness,
      tipStiffness,
      damping,
      gravity,
      flutter,
      flutterFreq,
      twist,
      collider: this._bodyCollider,
      visibilityRoot,
      seed,
    });
    this.clothChains.push(chain);
    return { root: pivots[0], pivots, chain };
  }

  _kickCloth(vec, scale = 1) {
    for (let i = 0; i < this.clothChains.length; i++) {
      this.clothChains[i].addImpulse(vec, scale);
    }
  }

  _buildBladeMesh({ length, width = 0.056, hiltLength = 0.3, guardColor, guardMat: customGuardMat = null, inkMat }) {
    const group = new THREE.Group();

    // Wrapped tsuka hilt + diamond-wrap accents + kashira pommel
    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, hiltLength, 8),
      inkMat
    );
    hilt.position.y = -hiltLength * 0.25;
    group.add(hilt);

    const guardMat =
      customGuardMat ||
      new THREE.MeshStandardMaterial({
        color: guardColor,
        roughness: 0.36,
        metalness: 0.55,
      });
    const pommel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.04, 8), guardMat);
    pommel.position.y = -hiltLength * 0.72;
    group.add(pommel);

    for (let w = 0; w < 3; w++) {
      const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 6, 10), guardMat);
      wrap.rotation.x = Math.PI * 0.5;
      wrap.position.y = -hiltLength * 0.55 + w * (hiltLength * 0.24);
      group.add(wrap);
    }

    // Ornate octagonal tsuba crossguard + habaki blade collar
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.024, 8), guardMat);
    tsuba.position.y = hiltLength * 0.28;
    group.add(tsuba);

    const habaki = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.06, width * 1.12), guardMat);
    habaki.position.y = hiltLength * 0.28 + 0.04;
    group.add(habaki);

    // Subtle 2-segment curved katana/odachi blade + razor kissaki tip
    const bladeStart = hiltLength * 0.28 + 0.05;
    const seg1Len = length * 0.52;
    const seg2Len = length * 0.48;

    const seg1 = new THREE.Mesh(new THREE.BoxGeometry(0.022, seg1Len, width), this.bladeMat);
    seg1.position.set(0, bladeStart + seg1Len * 0.5, 0);
    seg1.castShadow = true;
    seg1.userData.skipInkOutline = true;
    group.add(seg1);

    const seg2 = new THREE.Mesh(new THREE.BoxGeometry(0.02, seg2Len, width * 0.88), this.bladeMat);
    seg2.position.set(0, bladeStart + seg1Len + seg2Len * 0.48, -0.022);
    seg2.rotation.x = -0.065;
    seg2.castShadow = true;
    seg2.userData.skipInkOutline = true;
    group.add(seg2);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(width * 0.48, 0.2, 4), this.bladeMat);
    tip.position.set(0, bladeStart + length + 0.07, -0.052);
    tip.rotation.x = -0.1;
    tip.userData.skipInkOutline = true;
    group.add(tip);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, bladeStart + 0.04, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, bladeStart + length + 0.16, -0.055);
    group.add(tipAnchor);

    const secondaryGrip = new THREE.Object3D();
    secondaryGrip.position.set(0, -hiltLength * 0.56, 0);
    group.add(secondaryGrip);

    return { group, baseAnchor, tipAnchor, secondaryGrip };
  }

  _buildSpearMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 2.02, 8), inkMat);
    shaft.position.y = 0.72;
    shaft.castShadow = true;
    group.add(shaft);

    const ironMat = new THREE.MeshStandardMaterial({ color: 0xb8b2a6, roughness: 0.35, metalness: 0.72 });
    const buttCap = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 6), ironMat);
    buttCap.position.y = -0.34;
    buttCap.rotation.x = Math.PI;
    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.14, 8), ironMat);
    ferrule.position.y = 1.72;
    group.add(buttCap, ferrule);

    // Layered crimson lotus tassel
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.28, 8), accentMat);
    tassel.position.y = 1.56;
    tassel.rotation.x = Math.PI;
    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.012, 6, 12), accentMat);
    collarRing.rotation.x = Math.PI * 0.5;
    collarRing.position.y = 1.7;
    group.add(tassel, collarRing);

    const spearhead = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.48, 4), this.bladeMat);
    spearhead.position.y = 2.0;
    spearhead.castShadow = true;
    spearhead.userData.skipInkOutline = true;
    group.add(spearhead);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 1.48, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 2.24, 0);
    group.add(tipAnchor);

    const secondaryGrip = new THREE.Object3D();
    secondaryGrip.position.set(0, -0.24, 0);
    group.add(secondaryGrip);

    return { group, baseAnchor, tipAnchor, secondaryGrip };
  }

  _buildStaffMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 2.18, 8), inkMat);
    shaft.position.y = 0.65;
    shaft.castShadow = true;
    group.add(shaft);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.24, 8), accentMat);
    capTop.position.y = 1.68;
    capTop.userData.skipInkOutline = true;
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.24, 8), accentMat);
    capBot.position.y = -0.38;
    group.add(capTop, capBot);

    // Iron grip bands & monk meditation rings near staff head
    for (let r = 0; r < 3; r++) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.008, 6, 12), accentMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = 0.15 + r * 0.45;
      group.add(band);
    }
    const ringLoop = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 6, 14), accentMat);
    ringLoop.position.set(0, 1.84, 0);
    group.add(ringLoop);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.85, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 1.88, 0);
    group.add(tipAnchor);

    const secondaryGrip = new THREE.Object3D();
    secondaryGrip.position.set(0, -0.26, 0);
    group.add(secondaryGrip);

    return { group, baseAnchor, tipAnchor, secondaryGrip };
  }

  _buildSickleMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.54, 8), inkMat);
    handle.position.y = 0.16;
    handle.castShadow = true;
    group.add(handle);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.07, 8), accentMat);
    collar.position.y = 0.43;
    group.add(collar);

    // Curved crescent shadow sickle blade
    const hook1 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.062, 0.44), this.bladeMat);
    hook1.position.set(0, 0.45, 0.2);
    hook1.rotation.x = 0.24;
    hook1.userData.skipInkOutline = true;
    const hookTip = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.24, 4), this.bladeMat);
    hookTip.position.set(0, 0.36, 0.45);
    hookTip.rotation.x = Math.PI * 0.74;
    hookTip.userData.skipInkOutline = true;
    group.add(hook1, hookTip);

    // Dangling chain links off the sickle pommel
    const chainMat = new THREE.MeshStandardMaterial({ color: 0x7c8698, roughness: 0.4, metalness: 0.78 });
    for (let c = 0; c < 3; c++) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.006, 6, 10), chainMat);
      link.position.y = -0.14 - c * 0.045;
      link.rotation.y = c % 2 === 0 ? 0 : Math.PI * 0.5;
      group.add(link);
    }

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.38, 0.05);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 0.38, 0.54);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  /**
   * M14: Iron-Ribbed Folding Fan (Tessen) — 7 articulated metallic-silk ribs that snap open on swings!
   */
  _buildFanMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xbac4d4,
      roughness: 0.28,
      metalness: 0.84,
    });
    const silkMat = new THREE.MeshStandardMaterial({
      color: 0x16222c,
      roughness: 0.52,
      metalness: 0.2,
      side: THREE.DoubleSide,
    });

    // Pivot rivet base in warrior's hand
    const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.045, 10), accentMat);
    rivet.rotation.z = Math.PI * 0.5;
    group.add(rivet);

    const ribs = [];
    const ribCount = 7;
    for (let i = 0; i < ribCount; i++) {
      const ribPivot = new THREE.Group();
      const frac = i / (ribCount - 1) - 0.5; // -0.5 .. +0.5
      // Metallic iron rib spine
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.56, 0.022), metalMat);
      rib.position.y = 0.28;
      rib.castShadow = true;
      rib.userData.skipInkOutline = true;
      ribPivot.add(rib);

      // Metallic-silk leaf panel bridging adjacent ribs
      if (i < ribCount - 1) {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.34, 0.135), silkMat);
        panel.position.set(0, 0.39, 0.062);
        panel.userData.skipInkOutline = true;
        ribPivot.add(panel);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.042, 0.14), accentMat);
        trim.position.set(0, 0.55, 0.065);
        trim.userData.skipInkOutline = true;
        ribPivot.add(trim);
      }

      // Razor iron fan tip serration
      const tipBlade = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.09, 4), metalMat);
      tipBlade.position.y = 0.6;
      tipBlade.userData.skipInkOutline = true;
      ribPivot.add(tipBlade);

      group.add(ribPivot);
      ribs.push({ pivot: ribPivot, frac });
    }

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.22, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 0.68, 0);
    group.add(tipAnchor);

    return { group, ribs, baseAnchor, tipAnchor };
  }

  /**
   * M14: Murim Colossal Greatsword (Xuan Iron Zhanmadao) — massive blackened-steel slab with ring pommel & tassel!
   */
  _buildGreatswordMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x161922,
      roughness: 0.3,
      metalness: 0.85,
      emissive: 0x100806,
      emissiveIntensity: 0.14,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdba33b,
      roughness: 0.35,
      metalness: 0.72,
    });

    // Long two-handed wrapped hilt + iron ring pommel + crimson cloth tassel
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.52, 8), inkMat);
    hilt.position.y = -0.14;
    group.add(hilt);

    const ringPommel = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.014, 7, 14), goldMat);
    ringPommel.position.y = -0.45;
    group.add(ringPommel);

    const pommelTassel = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 6), accentMat);
    pommelTassel.rotation.x = Math.PI;
    pommelTassel.position.y = -0.62;
    group.add(pommelTassel);

    // Massive forged crossguard
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.09, 0.34), goldMat);
    guard.position.y = 0.14;
    group.add(guard);

    // Colossal broad blackened-steel slab + beveled crimson/gold fuller
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.046, 1.56, 0.22), steelMat);
    slab.position.set(0, 0.96, 0);
    slab.castShadow = true;
    slab.userData.skipInkOutline = true;
    group.add(slab);

    const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.052, 1.18, 0.042), goldMat);
    fuller.position.set(0, 0.92, -0.025);
    fuller.userData.skipInkOutline = true;
    group.add(fuller);

    const edgeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.54, 0.045), accentMat);
    edgeStrip.position.set(0, 0.96, 0.115);
    edgeStrip.userData.skipInkOutline = true;
    group.add(edgeStrip);

    // Chiseled heavy cleaver tip
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 4), steelMat);
    tip.position.set(0, 1.9, 0);
    tip.scale.set(0.32, 1, 1.12);
    tip.userData.skipInkOutline = true;
    group.add(tip);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.25, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 2.08, 0);
    group.add(tipAnchor);

    const secondaryGrip = new THREE.Object3D();
    secondaryGrip.position.set(0, -0.3, 0);
    group.add(secondaryGrip);

    return { group, baseAnchor, tipAnchor, secondaryGrip };
  }

  /**
   * M14: Bladed Steel Umbrella (Jianghu Parasol) — opens into a spinning defensive shield on Block/Deflect
   * and snaps closed into a razor-tipped rapier on thrust combos!
   */
  _buildUmbrellaMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xaab4c6,
      roughness: 0.26,
      metalness: 0.85,
    });
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x9c1822,
      roughness: 0.48,
      metalness: 0.22,
      side: THREE.DoubleSide,
    });

    // Lacquered iron handle shaft & razor ferrule tip
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 1.48, 8), inkMat);
    shaft.position.y = 0.52;
    shaft.castShadow = true;
    group.add(shaft);

    const handleHook = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.014, 6, 12, Math.PI), accentMat);
    handleHook.position.set(0, -0.22, -0.04);
    handleHook.rotation.z = Math.PI;
    group.add(handleHook);

    // Razor steel umbrella spear point at top
    const spearTip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.34, 4), metalMat);
    spearTip.position.y = 1.42;
    spearTip.userData.skipInkOutline = true;
    group.add(spearTip);

    // Articulated spinning canopy assembly (scales smoothly open/closed!)
    const canopyGroup = new THREE.Group();
    canopyGroup.position.y = 1.24;

    const dome = new THREE.Mesh(new THREE.ConeGeometry(0.74, 0.32, 8, 1, true), canopyMat);
    dome.position.y = -0.16;
    dome.castShadow = true;
    dome.userData.skipInkOutline = true;
    canopyGroup.add(dome);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.016, 6, 16), metalMat);
    rim.rotation.x = Math.PI * 0.5;
    rim.position.y = -0.31;
    rim.userData.skipInkOutline = true;
    canopyGroup.add(rim);

    // 8 steel umbrella ribs with bladed edge tips
    for (let r = 0; r < 8; r++) {
      const ang = (r / 8) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.018, 0.78), metalMat);
      rib.position.set(Math.sin(ang) * 0.36, -0.17, Math.cos(ang) * 0.36);
      rib.rotation.y = ang;
      rib.rotation.x = 0.42;
      rib.userData.skipInkOutline = true;
      canopyGroup.add(rib);
    }

    group.add(canopyGroup);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.72, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 1.58, 0);
    group.add(tipAnchor);

    return { group, canopyGroup, baseAnchor, tipAnchor };
  }

  _buildRig() {
    const p = this.palette;
    const fabricPbr = getPbrTextureSet('fabric', 3, 3);
    const leatherPbr = getPbrTextureSet('leather', 2, 2);
    const steelPbr = getPbrTextureSet('steel', 1, 3);
    const fabricScale = new THREE.Vector2(0.55, 0.55);
    const leatherScale = new THREE.Vector2(0.7, 0.7);
    const steelScale = new THREE.Vector2(0.65, 0.65);

    // Gritty Wuxia PBR martial-arts woven linen, lacquered leather & forged-steel materials
    const inkMat = new THREE.MeshStandardMaterial({
      color: p.ink,
      roughness: 0.78,
      metalness: 0.12,
      normalMap: fabricPbr.normalMap,
      normalScale: fabricScale,
      roughnessMap: fabricPbr.roughnessMap,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applySubtleInkRim(inkMat, 0xb6ccf0, 0.34);
    this.inkMat = inkMat;

    const inkDarkMat = new THREE.MeshStandardMaterial({
      color: p.inkSecondary,
      roughness: 0.82,
      metalness: 0.1,
      normalMap: fabricPbr.normalMap,
      normalScale: fabricScale,
      roughnessMap: fabricPbr.roughnessMap,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applySubtleInkRim(inkDarkMat, 0x9ab4da, 0.3);
    this.inkDarkMat = inkDarkMat;

    // Dedicated per-slot armor materials (updated live in applyArmorLoadout!)
    this.headArmorMat = new THREE.MeshStandardMaterial({
      color: p.ink,
      roughness: 0.6,
      metalness: 0.24,
      normalMap: leatherPbr.normalMap,
      normalScale: leatherScale,
      roughnessMap: leatherPbr.roughnessMap,
    });
    applySubtleInkRim(this.headArmorMat, 0xc8daf4, 0.3);

    this.chestArmorMat = new THREE.MeshStandardMaterial({
      color: p.ink,
      roughness: 0.66,
      metalness: 0.22,
      normalMap: fabricPbr.normalMap,
      normalScale: fabricScale,
      roughnessMap: fabricPbr.roughnessMap,
    });
    applySubtleInkRim(this.chestArmorMat, 0xc8daf4, 0.32);

    this.chestMetalMat = new THREE.MeshStandardMaterial({
      color: p.metal || 0x8a99b0,
      roughness: 0.28,
      metalness: 0.82,
      normalMap: steelPbr.normalMap,
      normalScale: steelScale,
      roughnessMap: steelPbr.roughnessMap,
    });

    this.bracerArmorMat = new THREE.MeshStandardMaterial({
      color: p.inkSecondary,
      roughness: 0.42,
      metalness: 0.52,
      normalMap: leatherPbr.normalMap,
      normalScale: leatherScale,
      roughnessMap: leatherPbr.roughnessMap,
    });

    this.greaveArmorMat = new THREE.MeshStandardMaterial({
      color: p.inkSecondary,
      roughness: 0.44,
      metalness: 0.5,
      normalMap: leatherPbr.normalMap,
      normalScale: leatherScale,
      roughnessMap: leatherPbr.roughnessMap,
    });

    this.armorTrimMat = new THREE.MeshStandardMaterial({
      color: p.accent,
      roughness: 0.36,
      metalness: 0.48,
      emissive: p.accent,
      emissiveIntensity: 0.16,
    });

    // Luminous Gold/Jade Qi Meridian material (pulses brightly during Qi absorption & finishers!)
    this.meridianMat = new THREE.MeshBasicMaterial({
      color: this.role === 'player' ? 0xf2c95c : p.accent,
      transparent: true,
      opacity: this.role === 'player' ? 0.34 : 0.24,
      depthWrite: false,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: p.accent,
      roughness: 0.44,
      metalness: 0.24,
      emissive: p.accent,
      emissiveIntensity: 0.2,
    });
    this.accentMat = accentMat;

    this.bladeMat = new THREE.MeshStandardMaterial({
      color: p.blade,
      roughness: 0.24,
      metalness: 0.86,
      normalMap: steelPbr.normalMap,
      normalScale: steelScale,
      roughnessMap: steelPbr.roughnessMap,
      emissive: 0x0c0e14,
      emissiveIntensity: 0.12,
    });

    this._iframeMaterials.push(
      inkMat,
      inkDarkMat,
      this.chestArmorMat,
      this.headArmorMat,
      this.bracerArmorMat,
      this.greaveArmorMat
    );

    // Soft grounded contact shadow
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 1.55),
      new THREE.MeshBasicMaterial({
        map: sharedContactShadowTex,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.02;
    shadowDisc.userData.skipInkOutline = true;
    this.root.add(shadowDisc);

    // === MULTI-JOINT SKELETON: root -> body -> pelvis -> lowerSpine -> upperChest -> neck -> headGroup ===
    this.body = new THREE.Group();
    this.root.add(this.body);

    // 1. Pelvis (hip block)
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 0.94;
    this.body.add(this.pelvis);

    const pelvisMesh = new THREE.Mesh(ANATOMY_GEO.pelvis, inkMat);
    pelvisMesh.scale.set(1.15, 1.0, 0.85);
    pelvisMesh.castShadow = true;
    this.pelvis.add(pelvisMesh);

    // Obi waist sash + back knot + layered haori skirt tassets + spring-chain obi tails
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.166, 0.125, 14), accentMat);
    sash.position.y = 0.042;
    sash.scale.set(1.12, 1, 0.86);
    sash.castShadow = true;
    this.pelvis.add(sash);

    const obiCord = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.014, 8, 18), inkDarkMat);
    obiCord.rotation.x = Math.PI * 0.5;
    obiCord.scale.set(1.12, 0.86, 1);
    obiCord.position.y = 0.045;
    this.pelvis.add(obiCord);

    const obiKnot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.085, 0.06), accentMat);
    obiKnot.position.set(0, 0.045, -0.142);
    obiKnot.castShadow = true;
    this.pelvis.add(obiKnot);

    // Subtle side haori/kusazuri hip flaps framing the V-taper without obstructing leg motion
    [-1, 1].forEach((side) => {
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.22, 0.17), inkDarkMat);
      flap.position.set(side * 0.195, -0.06, 0);
      flap.rotation.z = side * 0.16;
      flap.castShadow = true;
      this.pelvis.add(flap);
    });

    [-0.085, 0.085].forEach((ox, idx) => {
      const side = idx === 0 ? -1 : 1;
      const built = this._buildClothChain(this.pelvis, {
        pos: [ox, 0.025, -0.145],
        segCount: 3,
        segLen: 0.175,
        widthStart: 0.068,
        widthEnd: 0.038,
        thickness: 0.016,
        mat: accentMat,
        restDir: new THREE.Vector3(side * 0.2, -0.82, -0.52),
        curl: 0.24,
        stiffness: 0.11,
        tipStiffness: 0.025,
        damping: 0.93,
        flutter: 1.7,
        flutterFreq: 7.4,
        twist: 0.3,
        seed: 1.7 + idx * 3.1,
      });
      this.sashTails.push({ pivot: built.root, side });
    });

    // 2. Lower Spine (athletic waist / abdomen)
    this.lowerSpine = new THREE.Group();
    this.lowerSpine.position.y = 0.09;
    this.pelvis.add(this.lowerSpine);

    const abdomenMesh = new THREE.Mesh(ANATOMY_GEO.lowerSpine, inkMat);
    abdomenMesh.scale.set(1.12, 1.0, 0.82);
    abdomenMesh.castShadow = true;
    this.lowerSpine.add(abdomenMesh);

    // 3. Upper Chest (broad V-tapered haori jacket ribcage + folded kimono lapels)
    this.upperChest = new THREE.Group();
    this.upperChest.position.y = 0.24;
    this.lowerSpine.add(this.upperChest);
    this.torso = this.upperChest;

    const chestMesh = new THREE.Mesh(ANATOMY_GEO.upperChest, this.chestArmorMat);
    const chestWidth = this.role === 'boss' ? 1.32 : 1.22;
    chestMesh.scale.set(chestWidth, 1.0, 0.82);
    chestMesh.castShadow = true;
    this.upperChest.add(chestMesh);

    // M16: Layered Murim Armor Breastplate / Lamellar Cuirass overlay (toggled by Chest Armor set!)
    this.chestCuirassGroup = new THREE.Group();
    const cuirassFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.26, 0.06),
      this.chestMetalMat
    );
    cuirassFront.position.set(0, 0.21, 0.145);
    cuirassFront.castShadow = true;
    const cuirassBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.26, 0.05),
      this.chestMetalMat
    );
    cuirassBack.position.set(0, 0.21, -0.14);
    const chestCrest = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.058, 0),
      this.armorTrimMat
    );
    chestCrest.scale.set(1.2, 1.2, 0.45);
    chestCrest.position.set(0, 0.23, 0.182);
    this.chestCuirassGroup.add(cuirassFront, cuirassBack, chestCrest);
    this.chestCuirassGroup.visible = this.role === 'boss';
    this.upperChest.add(this.chestCuirassGroup);

    // V-tapered haori lapel collar trim & folded kimono eri neckline
    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.35, 0.026), accentMat);
      lapel.position.set(side * 0.078, 0.21, 0.12);
      lapel.rotation.z = side * 0.3;
      this.upperChest.add(lapel);
    });
    const eriCollar = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.024, 8, 16), inkDarkMat);
    eriCollar.rotation.x = Math.PI * 0.44;
    eriCollar.position.set(0, 0.385, -0.01);
    this.upperChest.add(eriCollar);

    // Glowing Qi Meridian Veins (dantian core + dual collarbone & chest energy lines)
    const dantianOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 0), this.meridianMat);
    dantianOrb.position.set(0, 0.12, 0.135);
    dantianOrb.userData.skipInkOutline = true;
    this.lowerSpine.add(dantianOrb);
    this.meridianMeshes.push(dantianOrb);

    const spineVein = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.32, 0.016), this.meridianMat);
    spineVein.position.set(0, 0.2, 0.16);
    spineVein.userData.skipInkOutline = true;
    this.upperChest.add(spineVein);
    this.meridianMeshes.push(spineVein);

    [-1, 1].forEach((side) => {
      const clavVein = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.014, 0.014), this.meridianMat);
      clavVein.position.set(side * 0.11, 0.31, 0.145);
      clavVein.rotation.z = -side * 0.18;
      clavVein.userData.skipInkOutline = true;
      this.upperChest.add(clavVein);
      this.meridianMeshes.push(clavVein);
    });

    // Sculpted deltoid shoulder pauldrons (layered sode armor plates with metallic armor trim)
    this.pauldronPlates = [];
    [-1, 1].forEach((side) => {
      const delt = new THREE.Mesh(new THREE.SphereGeometry(0.108, 12, 10), this.chestArmorMat);
      delt.scale.set(1.25, 0.96, 1.02);
      delt.position.set(side * p.shoulderHalfWidth, 0.31, 0);
      delt.castShadow = true;
      this.upperChest.add(delt);

      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.165, 0.182), this.chestMetalMat);
      pauldron.position.set(side * (p.shoulderHalfWidth + 0.045), 0.275, 0);
      pauldron.rotation.z = -side * 0.28;
      pauldron.castShadow = true;
      this.upperChest.add(pauldron);

      const pauldronTrim = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.026, 0.188), this.armorTrimMat);
      pauldronTrim.position.set(side * (p.shoulderHalfWidth + 0.064), 0.21, 0);
      pauldronTrim.rotation.z = -side * 0.28;
      this.upperChest.add(pauldronTrim);
      this.pauldronPlates.push(pauldron, pauldronTrim);
    });

    // 4. Neck & Sculpted Stylized Martial-Arts Head (hinged jaw, brow ridge, expressive eyes, spring headband ribbons)
    this.neck = new THREE.Group();
    this.neck.position.y = 0.38;
    this.upperChest.add(this.neck);

    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.068, 0.125, 10), inkMat);
    neckMesh.position.y = 0.05;
    this.neck.add(neckMesh);

    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 0.09;
    this.neck.add(this.headGroup);

    // Cranium + defined chiseled articulated jaw / chin pivot + brow ridge
    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.158, 16, 14), inkMat);
    headMesh.scale.set(0.91, 1.06, 0.98);
    headMesh.position.y = 0.155;
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    this.jaw = new THREE.Group();
    this.jaw.position.set(0, 0.098, 0.015);
    const jawMesh = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.104, 0.136), inkMat);
    jawMesh.position.set(0, -0.028, 0.036);
    jawMesh.rotation.x = 0.16;
    const chinMesh = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.052, 0.068), inkMat);
    chinMesh.position.set(0, -0.052, 0.082);
    chinMesh.rotation.x = 0.24;
    this.jaw.add(jawMesh, chinMesh);
    this.headGroup.add(this.jaw);

    const browRidge = new THREE.Mesh(new THREE.BoxGeometry(0.192, 0.032, 0.068), inkDarkMat);
    browRidge.position.set(0, 0.186, 0.132);
    this.headGroup.add(browRidge);

    // Expressive separate left/right glowing eyes + angled brow lids for blinking/narrowing/widening!
    const eyeMat = new THREE.MeshBasicMaterial({ color: p.eyeGlow });
    this.eyeMat = eyeMat;
    const singleEyeGeo = new THREE.BoxGeometry(0.056, 0.026, 0.035);
    this.eyeLeft = new THREE.Mesh(singleEyeGeo, eyeMat);
    this.eyeLeft.position.set(-0.048, 0.152, 0.146);
    this.eyeLeft.rotation.z = -0.1;
    this.eyeLeft.userData.skipInkOutline = true;

    this.eyeRight = new THREE.Mesh(singleEyeGeo, eyeMat);
    this.eyeRight.position.set(0.048, 0.152, 0.146);
    this.eyeRight.rotation.z = 0.1;
    this.eyeRight.userData.skipInkOutline = true;

    this.browLeft = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.018, 0.044), inkMat);
    this.browLeft.position.set(-0.048, 0.175, 0.152);
    this.browRight = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.018, 0.044), inkMat);
    this.browRight.position.set(0.048, 0.175, 0.152);
    this.headGroup.add(this.eyeLeft, this.eyeRight, this.browLeft, this.browRight);

    // Twin spring-chain trailing martial-arts headband ribbons attached to back of head
    [-0.045, 0.045].forEach((rx, idx) => {
      const side = idx === 0 ? -1 : 1;
      const built = this._buildClothChain(this.headGroup, {
        pos: [rx, 0.19, -0.145],
        segCount: 3,
        segLen: 0.165,
        widthStart: 0.036,
        widthEnd: 0.02,
        thickness: 0.011,
        mat: accentMat,
        restDir: new THREE.Vector3(side * 0.24, -0.58, -0.78),
        curl: 0.2,
        stiffness: 0.085,
        tipStiffness: 0.016,
        damping: 0.93,
        flutter: 2.3,
        flutterFreq: 9.4,
        twist: 0.36,
        seed: 0.9 + idx * 2.7,
      });
      this.headbandRibbons.push({ pivot: built.root, side });
    });

    // === HEADGEAR & FLOWING CLOTH ===
    if (this.role === 'player') {
      // 1. Conical Straw Hat (tinted live by equipped Head Armor!)
      const strawHatGroup = new THREE.Group();
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.22, 18), this.headArmorMat);
      hat.position.y = 0.29;
      hat.castShadow = true;
      const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.016, 8, 24), this.armorTrimMat);
      hatRim.rotation.x = Math.PI / 2;
      hatRim.position.y = 0.19;
      const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 8, 16), this.armorTrimMat);
      hatBand.rotation.x = Math.PI / 2;
      hatBand.position.y = 0.25;
      strawHatGroup.add(hat, hatRim, hatBand);
      this.headGroup.add(strawHatGroup);
      this.headgearGroups.strawHat = strawHatGroup;

      // M16: Armored Forehead Diadem / Martial Crest (shown on non-starter Headgear armor sets!)
      this.headArmorCrest = new THREE.Group();
      const diadem = new THREE.Mesh(
        new THREE.TorusGeometry(0.162, 0.018, 8, 18),
        this.armorTrimMat
      );
      diadem.rotation.x = Math.PI * 0.5;
      diadem.position.y = 0.198;
      const crestGem = new THREE.Mesh(
        new THREE.ConeGeometry(0.042, 0.14, 4),
        this.armorTrimMat
      );
      crestGem.position.set(0, 0.265, 0.145);
      crestGem.rotation.x = 0.26;
      this.headArmorCrest.add(diadem, crestGem);
      this.headArmorCrest.visible = false;
      this.headGroup.add(this.headArmorCrest);

      // 2. Ronin Topknot
      const topknotGroup = new THREE.Group();
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), inkMat);
      bun.position.set(0, 0.33, -0.04);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), accentMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0, 0.33, -0.04);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.018, 8, 16), accentMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.2;
      topknotGroup.add(bun, pin, band);
      topknotGroup.visible = false;
      this.headGroup.add(topknotGroup);
      this.headgearGroups.topknot = topknotGroup;

      // 3. Oni Half-Mask
      const oniGroup = new THREE.Group();
      const mask = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.14), accentMat);
      mask.position.set(0, 0.08, 0.12);
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 5), accentMat);
      hornL.position.set(-0.1, 0.32, 0.07);
      hornL.rotation.set(0.25, 0, 0.32);
      const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 5), accentMat);
      hornR.position.set(0.1, 0.32, 0.07);
      hornR.rotation.set(0.25, 0, -0.32);
      oniGroup.add(mask, hornL, hornR);
      oniGroup.visible = false;
      this.headGroup.add(oniGroup);
      this.headgearGroups.oniMask = oniGroup;

      // 4. Traveler Hood
      const hoodGroup = new THREE.Group();
      const cowl = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.42, 10), inkDarkMat);
      cowl.position.set(0, 0.24, -0.04);
      cowl.rotation.x = -0.22;
      const hoodTrim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 8, 16), accentMat);
      hoodTrim.position.set(0, 0.14, 0.08);
      hoodGroup.add(cowl, hoodTrim);
      hoodGroup.visible = false;
      this.headGroup.add(hoodGroup);
      this.headgearGroups.hood = hoodGroup;

      // Mantle 1: Multi-segment Flowing Scarf (SpringChain mounted on upperChest)
      const scarfGroup = new THREE.Group();
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.036, 8, 14), accentMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.36;
      scarfGroup.add(collar);

      const builtScarf = this._buildClothChain(scarfGroup, {
        pos: [0.03, 0.34, -0.14],
        segCount: 4,
        segLen: 0.25,
        widthStart: 0.12,
        widthEnd: 0.06,
        thickness: 0.022,
        mat: accentMat,
        restDir: new THREE.Vector3(0.1, -0.66, -0.74),
        curl: 0.22,
        stiffness: 0.09,
        tipStiffness: 0.018,
        damping: 0.935,
        flutter: 2.1,
        flutterFreq: 8.6,
        twist: 0.34,
        visibilityRoot: scarfGroup,
        seed: 2.4,
      });
      this.scarfSegments.push(...builtScarf.pivots);
      this.upperChest.add(scarfGroup);
      this.mantleGroups.scarf = scarfGroup;

      // Mantle 2: Twin Shoulder Ribbons (4-segment SpringChain)
      const ribbonsGroup = new THREE.Group();
      [-0.19, 0.19].forEach((ox, idx) => {
        const side = idx === 0 ? -1 : 1;
        const built = this._buildClothChain(ribbonsGroup, {
          pos: [ox, 0.34, -0.11],
          segCount: 4,
          segLen: 0.225,
          widthStart: 0.058,
          widthEnd: 0.032,
          thickness: 0.016,
          mat: accentMat,
          restDir: new THREE.Vector3(side * 0.22, -0.68, -0.7),
          curl: 0.22,
          stiffness: 0.085,
          tipStiffness: 0.016,
          damping: 0.935,
          flutter: 2.2,
          flutterFreq: 8.8,
          twist: 0.36,
          visibilityRoot: ribbonsGroup,
          seed: 4.1 + idx * 2.3,
        });
        this.ribbons.push(built.root);
      });
      ribbonsGroup.visible = false;
      this.upperChest.add(ribbonsGroup);
      this.mantleGroups.ribbons = ribbonsGroup;

      // Mantle 3: Tattered Ronin Cape (3 articulated 3-segment SpringChain panels)
      const capeGroup = new THREE.Group();
      [-0.17, 0, 0.17].forEach((ox, idx) => {
        const len = idx === 1 ? 0.98 : 0.84;
        const w = idx === 1 ? 0.19 : 0.13;
        const built = this._buildClothChain(capeGroup, {
          pos: [ox, 0.33, -0.145],
          segCount: 3,
          segLen: len / 3,
          widthStart: w,
          widthEnd: w * 1.12,
          thickness: 0.022,
          mat: inkDarkMat,
          trimMat: idx === 1 ? accentMat : null,
          restDir: new THREE.Vector3((idx - 1) * 0.14, -0.86, -0.48),
          curl: 0.25,
          stiffness: 0.12,
          tipStiffness: 0.028,
          damping: 0.925,
          flutter: 1.5,
          flutterFreq: 6.4,
          twist: 0.16,
          visibilityRoot: capeGroup,
          seed: 5.5 + idx * 1.9,
        });
        this.cloakPanels.push(built.root);
      });
      capeGroup.visible = false;
      this.upperChest.add(capeGroup);
      this.mantleGroups.cape = capeGroup;
    } else if (this.bossId === 'vermilion') {
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 8, 16), accentMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.21;
      this.headGroup.add(crown);

      [-0.08, 0.08].forEach((ox, idx) => {
        const side = idx === 0 ? -1 : 1;
        const built = this._buildClothChain(this.headGroup, {
          pos: [ox, 0.21, -0.15],
          segCount: 4,
          segLen: 0.245,
          widthStart: 0.054,
          widthEnd: 0.026,
          thickness: 0.015,
          mat: accentMat,
          restDir: new THREE.Vector3(side * 0.24, -0.62, -0.74),
          curl: 0.2,
          stiffness: 0.08,
          tipStiffness: 0.016,
          damping: 0.935,
          flutter: 2.3,
          flutterFreq: 9.0,
          twist: 0.36,
          seed: 3.1 + idx * 2.5,
        });
        this.ribbons.push(built.root);
      });

      [-0.14, 0.14].forEach((ox, idx) => {
        const side = idx === 0 ? -1 : 1;
        const built = this._buildClothChain(this.pelvis, {
          pos: [ox, 0.04, -0.115],
          segCount: 3,
          segLen: 0.24,
          widthStart: 0.082,
          widthEnd: 0.052,
          thickness: 0.02,
          mat: accentMat,
          restDir: new THREE.Vector3(side * 0.18, -0.84, -0.5),
          curl: 0.24,
          stiffness: 0.11,
          tipStiffness: 0.025,
          damping: 0.93,
          flutter: 1.7,
          flutterFreq: 7.2,
          twist: 0.26,
          seed: 6.2 + idx * 1.8,
        });
        this.cloakPanels.push(built.root);
      });
    } else if (this.bossId === 'zenko') {
      const sageHat = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.26, 18), inkMat);
      sageHat.position.y = 0.3;
      sageHat.castShadow = true;
      const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.02, 8, 24), accentMat);
      hatTrim.rotation.x = Math.PI / 2;
      hatTrim.position.y = 0.18;
      this.headGroup.add(sageHat, hatTrim);

      const beadGeo = new THREE.SphereGeometry(0.046, 8, 8);
      for (let b = 0; b < 10; b++) {
        const ba = (b / 10) * Math.PI * 2;
        const bead = new THREE.Mesh(beadGeo, b % 2 === 0 ? accentMat : inkDarkMat);
        bead.position.set(Math.cos(ba) * 0.22, 0.33, Math.sin(ba) * 0.16);
        this.upperChest.add(bead);
      }

      const built = this._buildClothChain(this.upperChest, {
        pos: [0, 0.3, -0.145],
        segCount: 3,
        segLen: 0.35,
        widthStart: 0.26,
        widthEnd: 0.29,
        thickness: 0.025,
        mat: inkDarkMat,
        trimMat: accentMat,
        restDir: new THREE.Vector3(0, -0.88, -0.45),
        curl: 0.26,
        stiffness: 0.13,
        tipStiffness: 0.032,
        damping: 0.92,
        flutter: 1.3,
        flutterFreq: 5.8,
        twist: 0.14,
        seed: 7.4,
      });
      this.cloakPanels.push(built.root);
    } else if (this.bossId === 'sovereign') {
      // Sovereign of the Unwritten Scroll: Imperial Calligraphy Crown + Floating Halo + Multi-Ribbon Mantle
      const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 8, 20), accentMat);
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.y = 0.22;
      this.headGroup.add(crownRing);

      const imperialCrest = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 4), accentMat);
      imperialCrest.position.set(0, 0.38, 0.04);
      this.headGroup.add(imperialCrest);

      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 8, 28), accentMat);
      halo.position.set(0, 0.42, -0.22);
      halo.userData.skipInkOutline = true;
      this.upperChest.add(halo);
      this.sovereignHalo = halo;

      [-0.2, -0.07, 0.07, 0.2].forEach((ox, idx) => {
        const len = idx === 1 || idx === 2 ? 1.25 : 1.02;
        const built = this._buildClothChain(this.upperChest, {
          pos: [ox, 0.34, -0.16],
          segCount: 4,
          segLen: len / 4,
          widthStart: 0.088,
          widthEnd: 0.062,
          thickness: 0.02,
          mat: idx % 2 === 0 ? inkDarkMat : accentMat,
          restDir: new THREE.Vector3((idx - 1.5) * 0.14, -0.78, -0.6),
          curl: 0.22,
          stiffness: 0.09,
          tipStiffness: 0.02,
          damping: 0.94,
          gravity: 7.5,
          flutter: 2.2,
          flutterFreq: 7.8,
          twist: 0.28,
          seed: 1.3 + idx * 2.1,
        });
        this.cloakPanels.push(built.root);
      });
    } else if (this.bossId === 'kageyama') {
      const cowl = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.44, 10), inkDarkMat);
      cowl.position.set(0, 0.24, -0.04);
      cowl.rotation.x = -0.22;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 8, 16), accentMat);
      trim.position.set(0, 0.14, 0.08);
      this.headGroup.add(cowl, trim);

      [-0.08, 0.08].forEach((ox, idx) => {
        const side = idx === 0 ? -1 : 1;
        const built = this._buildClothChain(this.upperChest, {
          pos: [ox, 0.34, -0.14],
          segCount: 4,
          segLen: 0.23,
          widthStart: 0.075,
          widthEnd: 0.038,
          thickness: 0.018,
          mat: accentMat,
          restDir: new THREE.Vector3(side * 0.2, -0.66, -0.72),
          curl: 0.22,
          stiffness: 0.085,
          tipStiffness: 0.018,
          damping: 0.935,
          flutter: 2.2,
          flutterFreq: 8.8,
          twist: 0.34,
          seed: 4.6 + idx * 2.4,
        });
        this.ribbons.push(built.root);
      });
    } else if (this.bossId === 'sword-saint') {
      // M17: Sword Saint Qingfeng — Orthodox Jade Topknot Crown + 4 Orbiting Floating Sword-Qi Spirit Blades!
      const topknot = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), inkDarkMat);
      topknot.position.set(0, 0.33, -0.02);
      const jadeCrown = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 8, 16), this.chestMetalMat);
      jadeCrown.rotation.x = Math.PI * 0.5;
      jadeCrown.position.set(0, 0.31, -0.02);
      const hairpin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), accentMat);
      hairpin.rotation.z = Math.PI * 0.5;
      hairpin.position.set(0, 0.33, -0.02);
      this.headGroup.add(topknot, jadeCrown, hairpin);

      this.orbitingSwords = new THREE.Group();
      this.orbitingSwords.position.set(0, 0.28, -0.26);
      const qiBladeMat = new THREE.MeshBasicMaterial({
        color: 0x70e4ff,
        transparent: true,
        opacity: 0.9,
      });
      for (let s = 0; s < 4; s++) {
        const sw = new THREE.Group();
        const ang = (s / 4) * Math.PI * 2;
        sw.position.set(Math.cos(ang) * 0.72, Math.sin(ang) * 0.48, -0.1);
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.72, 0.068), qiBladeMat);
        const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 6), this.chestMetalMat);
        hilt.position.y = -0.42;
        blade.userData.skipInkOutline = true;
        sw.add(blade, hilt);
        this.orbitingSwords.add(sw);
      }
      this.upperChest.add(this.orbitingSwords);
    } else if (this.bossId === 'blood-warlord') {
      // M17: Scarlet Cleaver Baoshan — Horned Iron Outlaw Kabuto & Jagged Crimson War-Mantle
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.24, 8), inkDarkMat);
      helm.position.set(0, 0.3, 0);
      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.28, 5), accentMat);
        horn.position.set(side * 0.17, 0.34, 0.06);
        horn.rotation.set(0.24, 0, -side * 0.45);
        this.headGroup.add(horn);
      });
      this.headGroup.add(helm);
      const built = this._buildClothChain(this.upperChest, {
        pos: [0, 0.32, -0.16],
        segCount: 3,
        segLen: 0.34,
        widthStart: 0.34,
        widthEnd: 0.42,
        thickness: 0.028,
        mat: accentMat,
        trimMat: inkDarkMat,
        restDir: new THREE.Vector3(0, -0.86, -0.5),
        seed: 9.1,
      });
      this.cloakPanels.push(built.root);
    } else if (this.bossId === 'phantom-courtesan') {
      // M17: Lady Yuehua — Ornate Nine-Petal Floral Hairpin Crown & Trailing Silk Lotus Ribbons
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), inkDarkMat);
      bun.position.set(0, 0.32, -0.04);
      this.headGroup.add(bun);
      for (let fl = 0; fl < 5; fl++) {
        const a = (fl / 5) * Math.PI - Math.PI * 0.5;
        const petal = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), accentMat);
        petal.position.set(Math.sin(a) * 0.16, 0.34 + Math.cos(a) * 0.06, 0.04);
        this.headGroup.add(petal);
      }
      [-0.14, 0.14].forEach((ox, idx) => {
        const built = this._buildClothChain(this.upperChest, {
          pos: [ox, 0.34, -0.12],
          segCount: 4,
          segLen: 0.27,
          widthStart: 0.085,
          widthEnd: 0.042,
          thickness: 0.014,
          mat: accentMat,
          restDir: new THREE.Vector3((idx === 0 ? -1 : 1) * 0.28, -0.62, -0.74),
          flutter: 2.6,
          seed: 7.3 + idx * 2.2,
        });
        this.ribbons.push(built.root);
      });
    } else if (this.bossId === 'jade-dragon') {
      // M17: Tianlong, Azure Jade Dragon Sovereign — Horned Spirit-Dragon Snout, Glowing Whiskers, Antlers & Undulating Tail!
      const snout = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.44), inkMat);
      snout.position.set(0, 0.14, 0.24);
      snout.castShadow = true;
      const jawRidge = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.36), this.chestMetalMat);
      jawRidge.position.set(0, 0.05, 0.22);
      this.headGroup.add(snout, jawRidge);

      // Sweeping golden dragon antlers & luminous whiskers
      [-1, 1].forEach((side) => {
        const antler = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.52, 6), this.chestMetalMat);
        antler.position.set(side * 0.14, 0.44, -0.06);
        antler.rotation.set(-0.42, 0, -side * 0.35);
        const tine = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.24, 5), this.chestMetalMat);
        tine.position.set(side * 0.24, 0.5, -0.04);
        tine.rotation.z = -side * 0.85;
        const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.52, 6), accentMat);
        whisker.position.set(side * 0.18, 0.12, 0.34);
        whisker.rotation.set(0.3, 0, -side * 1.15);
        this.headGroup.add(antler, tine, whisker);
      });

      // Dorsal emerald-gold spine ridge plates
      for (let d = 0; d < 4; d++) {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 4), this.chestMetalMat);
        fin.position.set(0, 0.36 - d * 0.11, -0.18);
        fin.rotation.x = -0.85;
        this.upperChest.add(fin);
      }

      // 6-segment sinuous undulating Azure Dragon Tail
      this.dragonTailSegments = [];
      let tailParent = this.pelvis;
      for (let t = 0; t < 6; t++) {
        const segPivot = new THREE.Group();
        segPivot.position.set(0, t === 0 ? -0.02 : 0, t === 0 ? -0.18 : -0.34);
        const rad = Math.max(0.05, 0.17 - t * 0.022);
        const segMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(rad * 0.85, rad, 0.38, 8),
          t % 2 === 0 ? inkMat : this.chestMetalMat
        );
        segMesh.rotation.x = Math.PI * 0.5;
        segMesh.position.z = -0.18;
        segMesh.castShadow = true;
        segPivot.add(segMesh);
        if (t === 5) {
          const tailFan = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 5), accentMat);
          tailFan.rotation.x = -Math.PI * 0.5;
          tailFan.position.z = -0.38;
          segPivot.add(tailFan);
        }
        tailParent.add(segPivot);
        this.dragonTailSegments.push(segPivot);
        tailParent = segPivot;
      }
    } else if (this.bossId === 'heavenly-demon') {
      // M17: Mo Tianxuan — Blazing Obsidian-Violet Sovereign Crown, Spiked Halo & Crimson Demon Mantle
      const demonCrown = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 8, 20), accentMat);
      demonCrown.rotation.x = Math.PI * 0.5;
      demonCrown.position.y = 0.22;
      this.headGroup.add(demonCrown);
      [-1, 0, 1].forEach((s) => {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, s === 0 ? 0.38 : 0.26, 4), accentMat);
        spike.position.set(s * 0.14, s === 0 ? 0.4 : 0.34, 0.08);
        spike.rotation.z = -s * 0.35;
        this.headGroup.add(spike);
      });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.032, 8, 28), accentMat);
      halo.position.set(0, 0.42, -0.24);
      halo.userData.skipInkOutline = true;
      this.upperChest.add(halo);
      this.sovereignHalo = halo;
      [-0.22, 0, 0.22].forEach((ox, idx) => {
        const built = this._buildClothChain(this.upperChest, {
          pos: [ox, 0.34, -0.16],
          segCount: 4,
          segLen: 0.3,
          widthStart: 0.15,
          widthEnd: 0.11,
          thickness: 0.022,
          mat: idx === 1 ? accentMat : inkDarkMat,
          restDir: new THREE.Vector3((idx - 1) * 0.16, -0.82, -0.55),
          seed: 3.8 + idx * 2.0,
        });
        this.cloakPanels.push(built.root);
      });
    } else {
      // Kurogane: Antique-gold headband + twin whipping ribbons + tattered ink cape
      const headband = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.024, 8, 18), accentMat);
      headband.rotation.x = Math.PI / 2;
      headband.position.y = 0.19;
      this.headGroup.add(headband);

      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 4), accentMat);
      crest.position.set(0, 0.28, 0.13);
      crest.rotation.x = 0.28;
      this.headGroup.add(crest);

      [-0.06, 0.06].forEach((offsetX, idx) => {
        const side = idx === 0 ? -1 : 1;
        const built = this._buildClothChain(this.headGroup, {
          pos: [offsetX, 0.19, -0.15],
          segCount: 4,
          segLen: 0.215,
          widthStart: 0.05,
          widthEnd: 0.024,
          thickness: 0.015,
          mat: accentMat,
          restDir: new THREE.Vector3(side * 0.22, -0.62, -0.76),
          curl: 0.2,
          stiffness: 0.085,
          tipStiffness: 0.016,
          damping: 0.935,
          flutter: 2.3,
          flutterFreq: 9.2,
          twist: 0.36,
          seed: 2.2 + idx * 2.9,
        });
        this.ribbons.push(built.root);
      });

      [-0.2, 0, 0.2].forEach((offsetX, idx) => {
        const len = idx === 1 ? 1.08 : 0.92;
        const w = idx === 1 ? 0.21 : 0.14;
        const built = this._buildClothChain(this.upperChest, {
          pos: [offsetX, 0.33, -0.155],
          segCount: 3,
          segLen: len / 3,
          widthStart: w,
          widthEnd: w * 1.14,
          thickness: 0.024,
          mat: inkDarkMat,
          trimMat: idx === 1 ? accentMat : null,
          restDir: new THREE.Vector3((idx - 1) * 0.15, -0.86, -0.48),
          curl: 0.25,
          stiffness: 0.12,
          tipStiffness: 0.028,
          damping: 0.925,
          flutter: 1.6,
          flutterFreq: 6.2,
          twist: 0.16,
          seed: 8.1 + idx * 1.7,
        });
        this.cloakPanels.push(built.root);
      });
    }

    // 5. Sculpted Arms (mounted on upperChest shoulders)
    this.leftArm = this._createArm(-1, p.shoulderHalfWidth, inkMat);
    this.rightArm = this._createArm(1, p.shoulderHalfWidth, inkMat);
    this.upperChest.add(this.leftArm.shoulder, this.rightArm.shoulder);

    // M19: Recalibrated Palm-Socket Weapon Mounts (hilt centered cleanly inside the closed fist!)
    this.weapon = new THREE.Group();
    this.weapon.position.set(0, -0.024, 0.008);
    this.weapon.rotation.x = Math.PI * 0.38;
    this.rightArm.hand.add(this.weapon);

    this.offhandWeapon = new THREE.Group();
    this.offhandWeapon.position.set(0, -0.024, 0.008);
    this.offhandWeapon.rotation.x = Math.PI * 0.38;
    this.leftArm.hand.add(this.offhandWeapon);
    this.secondaryGripAnchor = null;

    if (this.role === 'player') {
      this.twinRight = this._buildBladeMesh({
        length: 0.9,
        width: 0.046,
        hiltLength: 0.24,
        guardColor: p.guard,
        guardMat: accentMat,
        inkMat,
      });
      this.weapon.add(this.twinRight.group);

      this.twinLeft = this._buildBladeMesh({
        length: 0.86,
        width: 0.044,
        hiltLength: 0.24,
        guardColor: p.guard,
        guardMat: accentMat,
        inkMat,
      });
      this.offhandWeapon.add(this.twinLeft.group);

      this.odachi = this._buildBladeMesh({
        length: 1.78,
        width: 0.072,
        hiltLength: 0.44,
        guardColor: p.odachiGuard,
        inkMat,
      });
      this.odachi.group.visible = false;
      this.weapon.add(this.odachi.group);

      this.playerSpear = this._buildSpearMesh({ accentMat, inkMat });
      this.playerSpear.group.visible = false;
      this.weapon.add(this.playerSpear.group);

      this.playerStaff = this._buildStaffMesh({ accentMat, inkMat });
      this.playerStaff.group.visible = false;
      this.weapon.add(this.playerStaff.group);

      this.playerSickleR = this._buildSickleMesh({ accentMat, inkMat });
      this.playerSickleR.group.visible = false;
      this.weapon.add(this.playerSickleR.group);

      this.playerSickleL = this._buildSickleMesh({ accentMat, inkMat });
      this.playerSickleL.group.visible = false;
      this.offhandWeapon.add(this.playerSickleL.group);

      // M14: 3 Classic Murim Weapons (Iron-Ribbed Folding Fan, Colossal Greatsword, Bladed Steel Umbrella)
      this.playerFan = this._buildFanMesh({ accentMat, inkMat });
      this.playerFan.group.visible = false;
      this.weapon.add(this.playerFan.group);

      this.playerGreatsword = this._buildGreatswordMesh({ accentMat, inkMat });
      this.playerGreatsword.group.visible = false;
      this.weapon.add(this.playerGreatsword.group);

      this.playerUmbrella = this._buildUmbrellaMesh({ accentMat, inkMat });
      this.playerUmbrella.group.visible = false;
      this.weapon.add(this.playerUmbrella.group);

      // Barehanded Qi trail anchors right on warrior's knuckles/palms
      this.bareHandBaseR = new THREE.Object3D();
      this.bareHandTipR = new THREE.Object3D();
      this.bareHandTipR.position.set(0, -0.22, 0.24);
      this.rightArm.hand.add(this.bareHandBaseR, this.bareHandTipR);

      this.bareHandBaseL = new THREE.Object3D();
      this.bareHandTipL = new THREE.Object3D();
      this.bareHandTipL.position.set(0, -0.22, 0.24);
      this.leftArm.hand.add(this.bareHandBaseL, this.bareHandTipL);

      this.setWeapon('barehanded', 0);
    } else if (this.weaponType === 'swordSaint') {
      this.bossWeapon = this._buildBladeMesh({
        length: 1.56,
        width: 0.052,
        hiltLength: 0.34,
        guardColor: 0xe8c45a,
        inkMat: this.chestMetalMat,
      });
      this.weapon.add(this.bossWeapon.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    } else if (this.weaponType === 'cleavers') {
      this.bossWeapon = this._buildGreatswordMesh({ accentMat, inkMat: inkDarkMat });
      this.bossWeapon.group.scale.set(0.82, 0.78, 0.85);
      this.bossOffhand = this._buildGreatswordMesh({ accentMat, inkMat: inkDarkMat });
      this.bossOffhand.group.scale.set(0.78, 0.74, 0.82);
      this.weapon.add(this.bossWeapon.group);
      this.offhandWeapon.add(this.bossOffhand.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = this.bossOffhand.baseAnchor;
      this.offhandTipAnchor = this.bossOffhand.tipAnchor;
    } else if (this.weaponType === 'parasolFan') {
      this.bossWeapon = this._buildUmbrellaMesh({ accentMat, inkMat });
      this.bossOffhand = this._buildFanMesh({ accentMat, inkMat });
      this.weapon.add(this.bossWeapon.group);
      this.offhandWeapon.add(this.bossOffhand.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = this.bossOffhand.baseAnchor;
      this.offhandTipAnchor = this.bossOffhand.tipAnchor;
    } else if (this.weaponType === 'dragon') {
      // Clawed emerald-gold dragon forelimb energy claws
      const clawR = new THREE.Group();
      const clawL = new THREE.Group();
      for (let c = -1; c <= 1; c++) {
        const talonR = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.44, 4), this.chestMetalMat);
        talonR.position.set(c * 0.065, 0.22, 0);
        clawR.add(talonR);
        const talonL = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.44, 4), this.chestMetalMat);
        talonL.position.set(c * 0.065, 0.22, 0);
        clawL.add(talonL);
      }
      this.weapon.add(clawR);
      this.offhandWeapon.add(clawL);
      this.bladeBaseAnchor = new THREE.Object3D();
      this.bladeTipAnchor = new THREE.Object3D();
      this.bladeTipAnchor.position.set(0, 0.52, 0);
      clawR.add(this.bladeBaseAnchor, this.bladeTipAnchor);
      this.offhandBaseAnchor = new THREE.Object3D();
      this.offhandTipAnchor = new THREE.Object3D();
      this.offhandTipAnchor.position.set(0, 0.52, 0);
      clawL.add(this.offhandBaseAnchor, this.offhandTipAnchor);
    } else if (this.weaponType === 'demonSabre') {
      this.bossWeapon = this._buildGreatswordMesh({ accentMat, inkMat: inkDarkMat });
      this.weapon.add(this.bossWeapon.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    } else if (this.weaponType === 'spear') {
      this.bossWeapon = this._buildSpearMesh({ accentMat, inkMat });
      this.weapon.add(this.bossWeapon.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    } else if (this.weaponType === 'staff') {
      this.bossWeapon = this._buildStaffMesh({ accentMat, inkMat });
      this.weapon.add(this.bossWeapon.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    } else if (this.weaponType === 'sickles') {
      this.bossWeapon = this._buildSickleMesh({ accentMat, inkMat });
      this.bossOffhand = this._buildSickleMesh({ accentMat, inkMat });
      this.weapon.add(this.bossWeapon.group);
      this.offhandWeapon.add(this.bossOffhand.group);
      this.bladeBaseAnchor = this.bossWeapon.baseAnchor;
      this.bladeTipAnchor = this.bossWeapon.tipAnchor;
      this.offhandBaseAnchor = this.bossOffhand.baseAnchor;
      this.offhandTipAnchor = this.bossOffhand.tipAnchor;
    } else {
      this.bossBlade = this._buildBladeMesh({
        length: p.bladeLength,
        width: 0.074,
        hiltLength: 0.42,
        guardColor: p.guard,
        inkMat,
      });
      this.weapon.add(this.bossBlade.group);
      this.bladeBaseAnchor = this.bossBlade.baseAnchor;
      this.bladeTipAnchor = this.bossBlade.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    }

    // 6. Sculpted Legs with articulated ankle/foot pivots
    this.leftLeg = this._createLeg(-1, inkMat);
    this.rightLeg = this._createLeg(1, inkMat);
    this.pelvis.add(this.leftLeg.hip, this.rightLeg.hip);

    // Status ground ring
    const ringGeo = new THREE.RingGeometry(0.56, 0.84, 32);
    this._statusRingMat = new THREE.MeshBasicMaterial({
      color: p.iframeGlow,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this._statusRing = new THREE.Mesh(ringGeo, this._statusRingMat);
    this._statusRing.rotation.x = -Math.PI / 2;
    this._statusRing.position.y = 0.06;
    this.root.add(this._statusRing);

    // Floating execution reticle diamond
    const crestGeo = new THREE.OctahedronGeometry(0.2, 0);
    this._staggerCrestMat = new THREE.MeshBasicMaterial({
      color: 0xe6242c,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this._staggerCrest = new THREE.Mesh(crestGeo, this._staggerCrestMat);
    this._staggerCrest.position.set(0, 1.4, 0.25);
    this._staggerCrest.visible = false;
    this.root.add(this._staggerCrest);

    applyInkOutline(this.body, { thickness: 0.011 });
    this._collectPoseJoints();
  }

  _createArm(side, shoulderHalfWidth, inkMat) {
    const clothMat = this.inkDarkMat || inkMat;
    const shoulder = new THREE.Group();
    shoulder.position.set(side * shoulderHalfWidth, 0.31, 0);

    const upperArm = new THREE.Mesh(ANATOMY_GEO.upperArm, inkMat);
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    // Layered kimono / haori half-sleeve drape + crisp cuff trim over upper arm
    const sleeve = new THREE.Mesh(ANATOMY_GEO.sleeveDrape, clothMat);
    sleeve.scale.set(1.04, 1.0, 1.12);
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    const sleeveRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.114, 0.01, 6, 12),
      this.accentMat || inkMat
    );
    sleeveRim.rotation.x = Math.PI * 0.5;
    sleeveRim.scale.set(1.04, 1.12, 1);
    sleeveRim.position.y = -0.255;
    shoulder.add(sleeveRim);

    const forearm = new THREE.Group();
    forearm.position.y = -0.34;

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), inkMat);
    forearm.add(elbow);

    const foreMesh = new THREE.Mesh(ANATOMY_GEO.forearm, inkMat);
    foreMesh.castShadow = true;
    forearm.add(foreMesh);

    // Sculpted forearm bracer (kote) cuff + twin strap rings + subtle glowing Qi meridian line
    const bracer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.064, 0.048, 0.17, 10),
      this.bracerArmorMat || clothMat
    );
    bracer.position.y = -0.19;
    forearm.add(bracer);

    [-0.125, -0.255].forEach((by, idx) => {
      const strap = new THREE.Mesh(
        new THREE.TorusGeometry(idx === 0 ? 0.065 : 0.05, 0.009, 6, 12),
        this.armorTrimMat || this.accentMat || inkMat
      );
      strap.rotation.x = Math.PI * 0.5;
      strap.position.y = by;
      forearm.add(strap);
    });

    if (this.meridianMat) {
      const armVein = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.22, 0.014), this.meridianMat);
      armVein.position.set(side * 0.052, -0.14, 0.042);
      armVein.userData.skipInkOutline = true;
      shoulder.add(armVein);
      this.meridianMeshes.push(armVein);

      const foreVein = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.2, 0.012), this.meridianMat);
      foreVein.position.set(side * 0.036, -0.15, 0.038);
      foreVein.userData.skipInkOutline = true;
      forearm.add(foreVein);
      this.meridianMeshes.push(foreVein);
    }

    // Articulated wrist & gripping hand
    const hand = new THREE.Group();
    hand.position.y = -0.32;
    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.086, 0.072), inkMat);
    fist.position.y = -0.024;
    fist.castShadow = true;
    hand.add(fist);
    forearm.add(hand);

    shoulder.add(forearm);
    return { shoulder, forearm, hand };
  }

  _createLeg(side, inkMat) {
    const clothMat = this.inkDarkMat || inkMat;
    const hip = new THREE.Group();
    // Strict martial-arts hip separation (±0.155) preventing inward thigh clipping
    hip.position.set(side * LEG_HIP_X, LEG_HIP_Y, 0);

    const thigh = new THREE.Mesh(ANATOMY_GEO.thigh, inkMat);
    thigh.castShadow = true;
    hip.add(thigh);

    // Layered pleated hakama trouser shell + front/back vertical pleat folds & knee cinch
    const hakama = new THREE.Mesh(ANATOMY_GEO.hakamaShell, inkMat);
    hakama.scale.set(1.04, 1.0, 1.16);
    hakama.castShadow = true;
    hip.add(hakama);

    [-1, 1].forEach((fb) => {
      const pleat = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.36, 0.036), clothMat);
      pleat.position.set(side * 0.015, -0.21, fb * 0.145);
      pleat.rotation.x = fb * -0.07;
      pleat.castShadow = true;
      hip.add(pleat);
    });

    const kneeTie = new THREE.Mesh(
      new THREE.TorusGeometry(0.086, 0.011, 6, 12),
      this.accentMat || inkMat
    );
    kneeTie.rotation.x = Math.PI * 0.5;
    kneeTie.position.y = -0.41;
    hip.add(kneeTie);

    const shin = new THREE.Group();
    shin.position.y = -LEG_THIGH;

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), inkMat);
    shin.add(knee);

    const shinMesh = new THREE.Mesh(ANATOMY_GEO.shin, inkMat);
    shinMesh.castShadow = true;
    shin.add(shinMesh);

    // Tapered kyahan shin-wrap greaves & armored knee guard (updated live by Greaves armor!)
    const greaveGuard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.05, 0.28, 10),
      this.greaveArmorMat || clothMat
    );
    greaveGuard.position.set(0, -0.24, 0.012);
    shin.add(greaveGuard);

    const wrapMat = this.armorTrimMat || this.accentMat || inkMat;
    [
      { wy: -0.14, r: 0.082 },
      { wy: -0.26, r: 0.064 },
      { wy: -0.37, r: 0.048 },
    ].forEach(({ wy, r }) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0095, 6, 12), wrapMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = wy;
      shin.add(band);
    });

    // Articulated ankle & grounded tabi martial-arts boot (sole sits flush at y = -LEG_ANKLE_Y)
    const foot = new THREE.Group();
    foot.position.y = -LEG_SHIN;
    const footMesh = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.056, 0.235), this.greaveArmorMat || inkMat);
    footMesh.position.set(0, -0.017, 0.058);
    footMesh.castShadow = true;
    const soleRim = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.014, 0.242), this.armorTrimMat || clothMat);
    soleRim.position.set(0, -0.038, 0.06);
    foot.add(footMesh, soleRim);
    shin.add(foot);

    // M16: Kicking Boot Ribbon Trail Anchors (on right leg for golden/crimson kick arcs!)
    if (side > 0) {
      this.kickBaseAnchor = new THREE.Object3D();
      this.kickBaseAnchor.position.set(0, -0.22, 0.04);
      shin.add(this.kickBaseAnchor);

      this.kickTipAnchor = new THREE.Object3D();
      this.kickTipAnchor.position.set(0, -0.02, 0.22);
      foot.add(this.kickTipAnchor);
    }

    hip.add(shin);
    return { hip, shin, foot };
  }

  applyCustomization({
    classId = 'shadowRonin',
    headgear = 'strawHat',
    mantle = 'scarf',
    robe = 'indigo',
    accent = 'crimson',
  } = {}) {
    if (this.role !== 'player') return;

    const cls = CHARACTER_CLASSES[classId] || CHARACTER_CLASSES.shadowRonin;
    this.classId = classId;
    this.classModifiers = { ...cls };
    this._recalculateDerivedStats(true);

    for (const [key, grp] of Object.entries(this.headgearGroups)) {
      grp.visible = key === headgear;
    }
    for (const [key, grp] of Object.entries(this.mantleGroups)) {
      grp.visible = key === mantle;
    }

    const robeCol = ROBE_COLORS[robe] || ROBE_COLORS.indigo;
    const col = ACCENT_COLORS[accent] || ACCENT_COLORS.crimson;
    this.customRobeId = robe;
    this.customAccentId = accent;
    this.accentColorHex = col.hex;
    this.eyeColorHex = col.eye;
    this.palette.accent = col.hex;
    this.palette.eyeGlow = col.eye;
    this.palette.iframeGlow = col.hex;

    // Update ALL reactive accent materials (headband ribbons, scarf, shoulder ribbons, cape trim, guards, obi/hat trim)
    if (this.accentMat) {
      this.accentMat.color.setHex(col.hex);
      this.accentMat.emissive.setHex(col.hex);
    }
    if (this.armorTrimMat) {
      this.armorTrimMat.color.setHex(col.hex);
      this.armorTrimMat.emissive.setHex(col.hex);
    }
    if (this.eyeMat) {
      this.eyeMat.color.setHex(col.eye);
    }
    if (this.meridianMat && this.qiPulseTimer <= 0) {
      this.meridianMat.color.setHex(col.eye);
    }
    if (this._statusRingMat) {
      this._statusRingMat.color.setHex(col.hex);
    }

    const eq = this.equippedArmor || { head: 'initiate', chest: 'initiate', bracers: 'initiate', greaves: 'initiate' };
    if (eq.chest === 'initiate') {
      if (this.inkMat) this.inkMat.color.setHex(robeCol.primary);
      if (this.inkDarkMat) this.inkDarkMat.color.setHex(robeCol.secondary);
      if (this.chestArmorMat) this.chestArmorMat.color.setHex(robeCol.primary);
    }
    if (eq.head === 'initiate' && this.headArmorMat) {
      this.headArmorMat.color.setHex(robeCol.primary);
    }
    if (eq.greaves === 'initiate' && this.greaveArmorMat) {
      this.greaveArmorMat.color.setHex(robeCol.primary);
    }
  }

  applyProgression(progressionSystem, preserveRatio = true) {
    if (this.role !== 'player' || !progressionSystem) return;
    this.progModifiers = progressionSystem.getComputedModifiers();
    this._recalculateDerivedStats(!preserveRatio);
  }

  /**
   * M16: Real-time 4-piece Armor Equipment visuals & stat modifiers!
   */
  applyArmorLoadout(equippedArmor = null, armorMods = null) {
    if (this.role !== 'player') return;
    const eq = equippedArmor || this.equippedArmor;
    this.equippedArmor = {
      head: eq.head || 'initiate',
      chest: eq.chest || 'initiate',
      bracers: eq.bracers || 'initiate',
      greaves: eq.greaves || 'initiate',
    };
    this.armorModifiers = armorMods || computeArmorModifiers(this.equippedArmor);

    const headSet = ARMOR_SETS[this.equippedArmor.head] || ARMOR_SETS.initiate;
    const chestSet = ARMOR_SETS[this.equippedArmor.chest] || ARMOR_SETS.initiate;
    const bracerSet = ARMOR_SETS[this.equippedArmor.bracers] || ARMOR_SETS.initiate;
    const greaveSet = ARMOR_SETS[this.equippedArmor.greaves] || ARMOR_SETS.initiate;

    const customRobe = ROBE_COLORS[this.customRobeId] || ROBE_COLORS.indigo;
    const customAccentHex = this.accentColorHex || 0xd9262e;
    const customEyeHex = this.eyeColorHex || customAccentHex;

    const chestPrimary = this.equippedArmor.chest === 'initiate' ? customRobe.primary : chestSet.palette.primary;
    const chestSecondary = this.equippedArmor.chest === 'initiate' ? customRobe.secondary : chestSet.palette.secondary;
    const headPrimary = this.equippedArmor.head === 'initiate' ? customRobe.primary : headSet.palette.primary;
    const greavePrimary = this.equippedArmor.greaves === 'initiate' ? customRobe.primary : greaveSet.palette.primary;
    const trimHex = this.equippedArmor.chest === 'initiate' ? customAccentHex : chestSet.palette.trim;
    const meridianHex = this.equippedArmor.chest === 'initiate' ? customEyeHex : chestSet.palette.meridian;

    if (this.inkMat) {
      this.inkMat.color.setHex(chestPrimary);
      this.inkMat.roughness = chestSet.palette.roughness;
      this.inkMat.metalness = chestSet.palette.metalness * 0.7;
    }
    if (this.inkDarkMat) {
      this.inkDarkMat.color.setHex(chestSecondary);
    }
    if (this.headArmorMat) {
      this.headArmorMat.color.setHex(headPrimary);
      this.headArmorMat.roughness = headSet.palette.roughness;
      this.headArmorMat.metalness = headSet.palette.metalness;
    }
    if (this.headArmorCrest) {
      this.headArmorCrest.visible = this.equippedArmor.head !== 'initiate';
    }
    if (this.chestArmorMat) {
      this.chestArmorMat.color.setHex(chestPrimary);
      this.chestArmorMat.roughness = chestSet.palette.roughness;
      this.chestArmorMat.metalness = chestSet.palette.metalness;
    }
    if (this.chestMetalMat) {
      this.chestMetalMat.color.setHex(chestSet.palette.metal);
      this.chestMetalMat.roughness = Math.max(0.22, chestSet.palette.roughness - 0.16);
      this.chestMetalMat.metalness = Math.min(0.85, chestSet.palette.metalness + 0.28);
    }
    if (this.chestCuirassGroup) {
      const style = chestSet.palette.armorStyle;
      this.chestCuirassGroup.visible =
        style === 'lamellar' || style === 'brigandine' || style === 'demon';
    }
    if (this.bracerArmorMat) {
      this.bracerArmorMat.color.setHex(bracerSet.palette.metal);
      this.bracerArmorMat.roughness = bracerSet.palette.roughness;
      this.bracerArmorMat.metalness = Math.min(0.82, bracerSet.palette.metalness + 0.22);
    }
    if (this.greaveArmorMat) {
      this.greaveArmorMat.color.setHex(greavePrimary);
      this.greaveArmorMat.roughness = greaveSet.palette.roughness;
      this.greaveArmorMat.metalness = Math.min(0.75, greaveSet.palette.metalness + 0.14);
    }
    if (this.armorTrimMat) {
      this.armorTrimMat.color.setHex(trimHex);
      this.armorTrimMat.emissive.setHex(trimHex);
      this.armorTrimMat.emissiveIntensity = chestSet.id === 'heavenlyDemon' ? 0.55 : 0.22;
    }
    this._armorMeridianHex = meridianHex;
    if (this.meridianMat && this.qiPulseTimer <= 0) {
      this.meridianMat.color.setHex(meridianHex);
    }

    this._recalculateDerivedStats(false);
  }

  /**
   * M17: Passive Boss Talisman stat modifiers (Azure Dragon Scale +20% max Sha-Chi posture,
   * Nine-Petal Mirror Charm +25% dodge/roll invulnerability window).
   */
  applyTalismanModifiers(inventory = null) {
    if (this.role !== 'player') return;
    const hasDragonScale = Boolean(inventory && inventory.hasTalisman('azureDragonScale'));
    const hasNinePetal = Boolean(inventory && inventory.hasTalisman('ninePetalMirror'));
    this.marrowBonusHp = inventory ? Math.max(0, Number(inventory.state.marrowBonusHp) || 0) : 0;
    this.talismanModifiers = {
      postureMult: hasDragonScale ? 1.2 : 1.0,
      iframeMult: hasNinePetal ? 1.25 : 1.0,
    };
    this.iframeDuration = 0.35 * this.talismanModifiers.iframeMult;
    this._recalculateDerivedStats(false);
  }

  _recalculateDerivedStats(refillFull = false) {
    if (this.role !== 'player') return;
    const hpRatio =
      Number.isFinite(this.hp) && Number.isFinite(this.maxHp) && this.maxHp > 0
        ? this.hp / this.maxHp
        : 1;
    const posRatio =
      Number.isFinite(this.posture) && Number.isFinite(this.maxPosture) && this.maxPosture > 0
        ? this.posture / this.maxPosture
        : 1;

    const cls = this.classModifiers || CHARACTER_CLASSES.shadowRonin;
    const pm = this.progModifiers || {};
    const am = this.armorModifiers || {};
    const tm = this.talismanModifiers || {};
    const pillSpd = this.pillBuffs && this.pillBuffs.qingfeng > 0 ? 1.3 : 1.0;
    const bonusHp = (Number.isFinite(pm.bonusHp) ? pm.bonusHp : 0) + (this.marrowBonusHp || 0);
    const bonusPosture = Number.isFinite(pm.bonusPosture) ? pm.bonusPosture : 0;
    const bonusRegen = Number.isFinite(pm.bonusPostureRegen) ? pm.bonusPostureRegen : 0;
    const speedMult = (Number.isFinite(pm.speedMult) ? pm.speedMult : 1) * (am.speedMult || 1) * pillSpd;

    const bareSpeedBonus = this.weaponType === 'barehanded' ? 1.22 : 1.0;
    this.maxHp = Math.max(
      100,
      Math.round((this.palette.maxHp * (cls.hpMult || 1) + bonusHp) * (am.hpMult || 1))
    );
    this.maxPosture = Math.max(
      60,
      Math.round(
        (this.palette.maxPosture * (cls.postureMult || 1) + bonusPosture) *
          (am.postureMult || 1) *
          (tm.postureMult || 1)
      )
    );
    this.postureRegenRate = 16 * (pm.postureRegenMult || 1) + bonusRegen;
    this.iframeDuration = 0.35 * (tm.iframeMult || 1) * (pm.iframeMult || 1);
    this.walkSpeed = 5.3 * (cls.speedMult || 1) * speedMult * bareSpeedBonus;
    this.sprintSpeed = 8.8 * (cls.speedMult || 1) * speedMult * bareSpeedBonus;
    this.dodgeSpeed = 13.0 * (am.speedMult || 1);

    if (refillFull) {
      this.hp = this.maxHp;
      this.posture = this.maxPosture;
    } else {
      this.hp = Math.min(this.maxHp, Math.max(1, Math.round(this.maxHp * hpRatio)));
      this.posture = Math.min(this.maxPosture, Math.round(this.maxPosture * posRatio));
    }
  }

  setWeapon(weaponKey, upgradeLevel = this.weaponUpgradeLevel) {
    if (this.role !== 'player') return this.weaponType;

    this.weaponType = weaponKey || 'twinBlades';
    this.weaponUpgradeLevel = upgradeLevel || 0;

    this.twinRight.group.visible = false;
    this.twinLeft.group.visible = false;
    this.odachi.group.visible = false;
    this.playerSpear.group.visible = false;
    this.playerStaff.group.visible = false;
    this.playerSickleR.group.visible = false;
    this.playerSickleL.group.visible = false;
    if (this.playerFan) this.playerFan.group.visible = false;
    if (this.playerGreatsword) this.playerGreatsword.group.visible = false;
    if (this.playerUmbrella) this.playerUmbrella.group.visible = false;
    this.offhandBaseAnchor = null;
    this.offhandTipAnchor = null;
    this.secondaryGripAnchor = null;

    if (this.weaponType === 'barehanded') {
      this.bladeBaseAnchor = this.bareHandBaseR;
      this.bladeTipAnchor = this.bareHandTipR;
      this.offhandBaseAnchor = this.bareHandBaseL;
      this.offhandTipAnchor = this.bareHandTipL;
    } else if (this.weaponType === 'odachi') {
      this.odachi.group.visible = true;
      this.bladeBaseAnchor = this.odachi.baseAnchor;
      this.bladeTipAnchor = this.odachi.tipAnchor;
      this.secondaryGripAnchor = this.odachi.secondaryGrip || null;
    } else if (this.weaponType === 'ironFan' && this.playerFan) {
      this.playerFan.group.visible = true;
      this.bladeBaseAnchor = this.playerFan.baseAnchor;
      this.bladeTipAnchor = this.playerFan.tipAnchor;
    } else if (this.weaponType === 'greatsword' && this.playerGreatsword) {
      this.playerGreatsword.group.visible = true;
      this.bladeBaseAnchor = this.playerGreatsword.baseAnchor;
      this.bladeTipAnchor = this.playerGreatsword.tipAnchor;
      this.secondaryGripAnchor = this.playerGreatsword.secondaryGrip || null;
    } else if (this.weaponType === 'steelUmbrella' && this.playerUmbrella) {
      this.playerUmbrella.group.visible = true;
      this.bladeBaseAnchor = this.playerUmbrella.baseAnchor;
      this.bladeTipAnchor = this.playerUmbrella.tipAnchor;
    } else if (this.weaponType === 'lotusSpear') {
      this.playerSpear.group.visible = true;
      this.bladeBaseAnchor = this.playerSpear.baseAnchor;
      this.bladeTipAnchor = this.playerSpear.tipAnchor;
      this.secondaryGripAnchor = this.playerSpear.secondaryGrip || null;
    } else if (this.weaponType === 'ironStaff') {
      this.playerStaff.group.visible = true;
      this.bladeBaseAnchor = this.playerStaff.baseAnchor;
      this.bladeTipAnchor = this.playerStaff.tipAnchor;
      this.secondaryGripAnchor = this.playerStaff.secondaryGrip || null;
    } else if (this.weaponType === 'shadowSickles') {
      this.playerSickleR.group.visible = true;
      this.playerSickleL.group.visible = true;
      this.bladeBaseAnchor = this.playerSickleR.baseAnchor;
      this.bladeTipAnchor = this.playerSickleR.tipAnchor;
      this.offhandBaseAnchor = this.playerSickleL.baseAnchor;
      this.offhandTipAnchor = this.playerSickleL.tipAnchor;
    } else {
      this.weaponType = 'twinBlades';
      this.twinRight.group.visible = true;
      this.twinLeft.group.visible = true;
      this.bladeBaseAnchor = this.twinRight.baseAnchor;
      this.bladeTipAnchor = this.twinRight.tipAnchor;
      this.offhandBaseAnchor = this.twinLeft.baseAnchor;
      this.offhandTipAnchor = this.twinLeft.tipAnchor;
    }

    // Recompute walk/sprint speeds cleanly (applies +22% Barehanded Qinggong speed immediately!)
    this._recalculateDerivedStats(false);
    return this.weaponType;
  }

  toggleWeapon() {
    return this.setWeapon(this.weaponType === 'twinBlades' ? 'odachi' : 'twinBlades');
  }

  get position() {
    return this.root.position;
  }

  get isAttacking() {
    return Boolean(this.attack);
  }

  get attackProgress() {
    if (!this.attack) return 0;
    return clamp01((this.attack.timer || 0) / Math.max(0.01, this.attack.duration || 0.4));
  }

  /**
   * Starts a martial attack directly on the Fighter (used by CombatSystem & standalone rig verification).
   */
  startAttack(defOrStyle) {
    if (this.isDead || this.isStaggered) return false;
    const def =
      typeof defOrStyle === 'string'
        ? {
            name: defOrStyle,
            style: defOrStyle,
            windup: 0.12,
            activeEnd: 0.28,
            duration: 0.45,
            lungeSpeed: 3.6,
            isHeavy: defOrStyle.toLowerCase().includes('heavy') || defOrStyle === 'bareQiPalm',
          }
        : defOrStyle;
    if (!def) return false;
    this.isGuarding = false;
    this.attack = {
      ...def,
      timer: 0,
      phase: 'windup',
      hasHit: false,
      whooshPlayed: false,
      tellTriggered: false,
    };
    return true;
  }

  get isInvulnerable() {
    return (
      this.isTransitioning ||
      this.blinkIframeTimer > 0 ||
      (this.isDodging && this.dodgeTimer < this.iframeDuration) ||
      (this.attack && this.attack.isExecution)
    );
  }

  get isAirborne() {
    return this.airHeight > 0.04 || this.verticalVel > 0.1;
  }

  consumeFootstepEvent() {
    if (this._footstepPending) {
      this._footstepPending = false;
      return true;
    }
    return false;
  }

  /**
   * Cloud-Vault Leap & mid-air Cloud-Step Double Jump.
   * Returns 1 (ground leap), 2 (mid-air double jump), or 0 (unavailable).
   */
  startJump() {
    if (this.isDead || this.isStaggered || this.hitstunTimer > 0 || this.isTransitioning) {
      return 0;
    }
    if (this.attack && this.attack.phase !== 'recovery') return 0;
    if (this.jumpsUsed >= this.maxJumps) return 0;

    this.attack = null;
    this.isGuarding = false;
    this.isDodging = false;
    this.isSliding = false;

    this.jumpsUsed += 1;
    // Barehanded Murim Qinggong grants higher athletic leaps!
    const isBare = this.weaponType === 'barehanded';
    this.verticalVel = this.jumpsUsed === 1 ? (isBare ? 12.2 : 10.6) : isBare ? 11.2 : 9.8;
    if (this.airHeight < 0.05) this.airHeight = 0.06;
    _clothKick.set(-Math.sin(this.facingYaw) * 18, -26, -Math.cos(this.facingYaw) * 18);
    this._kickCloth(_clothKick, 1);
    return this.jumpsUsed;
  }

  /**
   * M14: Pulses the warrior's luminous Qi Meridian Veins (gold or jade surge).
   */
  triggerQiPulse(duration = 0.95, colorHex = 0xf5cf64) {
    this.qiPulseTimer = Math.max(this.qiPulseTimer, duration);
    this.qiPulseMax = Math.max(0.25, duration);
    if (this.meridianMat && colorHex) {
      this.meridianMat.color.setHex(colorHex);
    }
  }

  /**
   * M14: Fluid Cultivation Qi-Gathering hand-draw stance overlay (never locks player movement!).
   */
  triggerQiGather(duration = 0.65, colorHex = 0x52e8a8) {
    this.qiGatherTimer = Math.max(this.qiGatherTimer, duration);
    this.triggerQiPulse(duration + 0.45, colorHex);
  }

  /**
   * Shadow-Blink Step (2.5s cooldown): warps ~7m forward or directly behind soft-locked enemy's flank.
   */
  performShadowBlink(moveDir, softTarget = null) {
    if (
      this.blinkCooldown > 0 ||
      this.isDead ||
      this.isStaggered ||
      this.hitstunTimer > 0
    ) {
      return null;
    }

    const startPos = this.root.position.clone();
    const endPos = startPos.clone();

    if (softTarget && !softTarget.isDead) {
      const targetFwdX = Math.sin(softTarget.facingYaw || 0);
      const targetFwdZ = Math.cos(softTarget.facingYaw || 0);
      endPos.set(
        softTarget.position.x - targetFwdX * 2.15,
        startPos.y,
        softTarget.position.z - targetFwdZ * 2.15
      );
      this.facingYaw = Math.atan2(
        softTarget.position.x - endPos.x,
        softTarget.position.z - endPos.z
      );
    } else {
      let dx = Math.sin(this.facingYaw);
      let dz = Math.cos(this.facingYaw);
      if (moveDir && moveDir.lengthSq() > 0.01) {
        const len = Math.hypot(moveDir.x, moveDir.z);
        if (len > 0.001) {
          dx = moveDir.x / len;
          dz = moveDir.z / len;
        }
      }
      endPos.x += dx * 7.2;
      endPos.z += dz * 7.2;
      this.facingYaw = Math.atan2(dx, dz);
    }

    this.attack = null;
    this.isGuarding = false;
    this.isDodging = false;
    this.isSliding = false;
    this.blinkCooldown = this.blinkMaxCooldown;
    this.blinkIframeTimer = 0.24;
    this.dodgeCounterTimer = 0.75;
    this.root.position.copy(endPos);
    for (let i = 0; i < this.clothChains.length; i++) {
      this.clothChains[i].reset();
    }
    _clothKick.set(-Math.sin(this.facingYaw) * 42, 8, -Math.cos(this.facingYaw) * 42);
    this._kickCloth(_clothKick, 1);

    return { startPos, endPos: this.root.position.clone() };
  }

  getBladeBaseWorld(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    if (this.attack && this.attack.isKick && this.kickBaseAnchor) {
      return this.kickBaseAnchor.getWorldPosition(target);
    }
    return this.bladeBaseAnchor.getWorldPosition(target);
  }

  getBladeTipWorld(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    if (this.attack && this.attack.isKick && this.kickTipAnchor) {
      return this.kickTipAnchor.getWorldPosition(target);
    }
    return this.bladeTipAnchor.getWorldPosition(target);
  }

  hasOffhandBlade() {
    if (this.attack && this.attack.isKick) return false;
    return Boolean(this.offhandBaseAnchor && this.offhandTipAnchor);
  }

  getOffhandBladeBaseWorld(target = new THREE.Vector3()) {
    if (!this.offhandBaseAnchor) return target.copy(this.root.position);
    this.root.updateMatrixWorld(true);
    return this.offhandBaseAnchor.getWorldPosition(target);
  }

  getOffhandBladeTipWorld(target = new THREE.Vector3()) {
    if (!this.offhandTipAnchor) return target.copy(this.root.position);
    this.root.updateMatrixWorld(true);
    return this.offhandTipAnchor.getWorldPosition(target);
  }

  getCenterWorld(target = new THREE.Vector3()) {
    return target.set(this.root.position.x, 1.2 * this.palette.scale, this.root.position.z);
  }

  startDodge(worldDirection, { isSprinting = false } = {}) {
    if (
      this.isDodging ||
      this.dodgeCooldown > 0 ||
      this.isStaggered ||
      this.hitstunTimer > 0 ||
      this.isDead ||
      this.isAirborne
    ) {
      return false;
    }
    // Allow crisp Dodge cancels out of attack recovery (and very end of active swing)
    if (
      this.attack &&
      this.attack.phase !== 'recovery' &&
      !(this.attack.phase === 'active' && this.attack.timer >= this.attack.activeEnd - 0.04)
    ) {
      return false;
    }

    this.attack = null;
    this.softLockTarget = null;
    this.isGuarding = false;
    this.isDodging = true;
    this.isSliding = Boolean(isSprinting);
    this.dodgeTimer = 0;

    const curFwdX = Math.sin(this.facingYaw);
    const curFwdZ = Math.cos(this.facingYaw);
    const curRightX = curFwdZ;
    const curRightZ = -curFwdX;

    if (worldDirection && worldDirection.lengthSq() > 0.001) {
      this.dodgeDir.copy(worldDirection).setY(0).normalize();
    } else {
      this.dodgeDir.set(curFwdX, 0, curFwdZ).normalize();
    }

    const relFwd = this.dodgeDir.x * curFwdX + this.dodgeDir.z * curFwdZ;
    const relRight = this.dodgeDir.x * curRightX + this.dodgeDir.z * curRightZ;

    if (this.isSliding) {
      this.dodgeKind = 'slide';
      this.facingYaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z);
    } else if (relFwd < -0.45) {
      this.dodgeKind = 'backflip';
      // Keep warrior facing forward toward threat while vaulting backward!
    } else if (Math.abs(relFwd) <= 0.42 && Math.abs(relRight) > 0.35) {
      this.dodgeKind = 'sidestep';
      this.dodgeSideSign = relRight >= 0 ? 1 : -1;
    } else {
      this.dodgeKind = 'roll';
      this.facingYaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z);
    }
    _clothKick.set(-this.dodgeDir.x * 36, 12, -this.dodgeDir.z * 36);
    this._kickCloth(_clothKick, 1);
    return true;
  }

  faceTarget(targetPos, dt, turnRate = 11) {
    if (this.isDodging || this.isStaggered || this.isDead) return;
    if (this.attack && this.attack.phase !== 'windup') return;

    const dx = targetPos.x - this.root.position.x;
    const dz = targetPos.z - this.root.position.z;
    if (dx * dx + dz * dz < 0.0001) return;

    const desiredYaw = Math.atan2(dx, dz);
    const diff = shortestAngleDiff(this.facingYaw, desiredYaw);
    const t = 1 - Math.exp(-turnRate * dt);
    this.facingYaw += diff * t;
  }

  update(dt, { moveWorldDir = null, sprint = false, lockTarget = null } = {}) {
    this.animTime += dt;

    if (this.dodgeCooldown > 0) this.dodgeCooldown = Math.max(0, this.dodgeCooldown - dt);
    if (this.dodgeCounterTimer > 0) this.dodgeCounterTimer = Math.max(0, this.dodgeCounterTimer - dt);
    if (this.blinkCooldown > 0) this.blinkCooldown = Math.max(0, this.blinkCooldown - dt);
    if (this.blinkIframeTimer > 0) this.blinkIframeTimer = Math.max(0, this.blinkIframeTimer - dt);
    if (this.hitstunTimer > 0) this.hitstunTimer = Math.max(0, this.hitstunTimer - dt);
    if (this.hitFlashTimer > 0) this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
    if (this.deflectAnimTimer > 0) this.deflectAnimTimer = Math.max(0, this.deflectAnimTimer - dt);
    if (this.phantomCritTimer > 0) this.phantomCritTimer = Math.max(0, this.phantomCritTimer - dt);
    if (this.healTimer > 0) this.healTimer = Math.max(0, this.healTimer - dt);
    if (this.counterSpeedTimer > 0) this.counterSpeedTimer = Math.max(0, this.counterSpeedTimer - dt);
    if (this.qiPulseTimer > 0) this.qiPulseTimer = Math.max(0, this.qiPulseTimer - dt);
    if (this.qiGatherTimer > 0) this.qiGatherTimer = Math.max(0, this.qiGatherTimer - dt);
    this.justFinishedRoll = false;

    // Cloud-Vault Leap & Aerial Plunge vertical kinematics
    this.justLanded = false;
    this.landedPlunge = false;
    if (this.airHeight > 0 || this.verticalVel > 0) {
      const gravity = this.attack && this.attack.style === 'aerialPlunge' ? -46 : -26;
      this.verticalVel += gravity * dt;
      this.airHeight += this.verticalVel * dt;
      if (this.airHeight <= 0) {
        this.airHeight = 0;
        this.verticalVel = 0;
        this.jumpsUsed = 0;
        this.justLanded = true;
        if (this.attack && this.attack.style === 'aerialPlunge') {
          this.landedPlunge = true;
        }
      }
    }

    if (this.isStaggered) {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) {
        this.isStaggered = false;
        this.posture = this.maxPosture * 0.6;
      }
    } else if (!this.isDead) {
      if (this.postureRegenDelay > 0) {
        this.postureRegenDelay = Math.max(0, this.postureRegenDelay - dt);
      } else if (!this.isGuarding && !this.attack && this.posture < this.maxPosture) {
        this.posture = Math.min(this.maxPosture, this.posture + this.postureRegenRate * dt);
      }
    }

    if (this.isDead || this.isStaggered || this.isTransitioning) {
      this.velocity.lerp(new THREE.Vector3(), 1 - Math.exp(-12 * dt));
      this.root.position.addScaledVector(this.velocity, dt);
    } else if (this.hitstunTimer > 0) {
      this.velocity.lerp(new THREE.Vector3(), 1 - Math.exp(-10 * dt));
      this.root.position.addScaledVector(this.velocity, dt);
    } else if (this.isDodging) {
      this.dodgeTimer += dt;
      const progress = Math.min(1, this.dodgeTimer / this.dodgeDuration);
      const speedCurve = this.isSliding
        ? 1.18 * (1 - progress * 0.45)
        : Math.sin(progress * Math.PI) * 0.7 + (1 - progress) * 0.65;
      this.velocity.copy(this.dodgeDir).multiplyScalar(this.dodgeSpeed * speedCurve);
      this.root.position.addScaledVector(this.velocity, dt);

      if (this.dodgeTimer >= this.dodgeDuration) {
        this.isDodging = false;
        this.isSliding = false;
        this.justFinishedRoll = true;
        this.dodgeCounterTimer = 0.65;
        const clsCd = this.classModifiers ? this.classModifiers.dodgeCdMult : 1.0;
        const agiCd = this.progModifiers ? this.progModifiers.dodgeCdMult : 1.0;
        this.dodgeCooldown = 0.16 * clsCd * agiCd;
      }
    } else if (this.attack) {
      const atk = this.attack;
      let targetStepSpeed = 0;

      // Grounded Martial Step-In: smooth damped forward step that halts cleanly at melee distance
      // in front of a soft-locked target, or a controlled short martial step in open air (zero erratic sliding!)
      const st = this.role === 'player' ? this.softLockTarget : null;
      if (st && !st.isDead && (atk.phase === 'windup' || atk.phase === 'active')) {
        const dx = st.position.x - this.root.position.x;
        const dz = st.position.z - this.root.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.05) {
          const desiredYaw = Math.atan2(dx, dz);
          const diff = shortestAngleDiff(this.facingYaw, desiredYaw);
          this.facingYaw += diff * (1 - Math.exp(-16 * dt));
        }

        const targetRadius = st.radius || 0.6;
        const idealDist = this.radius + targetRadius + (atk.isHeavy ? 0.92 : 0.72);
        if (dist > idealDist) {
          const strikeSpan = Math.max(0.05, (atk.activeEnd || 0.25) - (atk.windup || 0.1));
          const activeT =
            atk.phase === 'active'
              ? clamp01(((atk.timer || 0) - (atk.windup || 0.1)) / strikeSpan)
              : 0;
          const desiredSpeed =
            atk.phase === 'windup' && atk.timer > atk.windup * 0.55
              ? Math.min(atk.lungeSpeed * 0.45, 3.2)
              : atk.phase === 'active'
                ? Math.min(atk.lungeSpeed * 0.85, 5.8) * (0.35 + 0.65 * Math.sin(activeT * Math.PI))
                : 0;
          // Stop cleanly right at ideal melee distance so player never slides past or clips into the enemy
          const maxStepSpeed = Math.max(0, (dist - idealDist) / Math.max(dt, 0.02));
          targetStepSpeed = Math.min(desiredSpeed, maxStepSpeed);
        }
      } else if (atk.phase === 'active') {
        const strikeSpan = Math.max(0.05, (atk.activeEnd || 0.25) - (atk.windup || 0.1));
        const activeT = clamp01(((atk.timer || 0) - (atk.windup || 0.1)) / strikeSpan);
        // Subtle grounded forward footwork step in open air (never lunges wildly across the terrain!)
        targetStepSpeed = Math.min((atk.lungeSpeed || 3.5) * 0.34, 2.4) * Math.sin(activeT * Math.PI);
      }

      const fwdX = Math.sin(this.facingYaw);
      const fwdZ = Math.cos(this.facingYaw);
      const stepBlend = 1 - Math.exp(-18 * dt);
      this.velocity.x = lerp(this.velocity.x, fwdX * targetStepSpeed, stepBlend);
      this.velocity.y = 0;
      this.velocity.z = lerp(this.velocity.z, fwdZ * targetStepSpeed, stepBlend);
      this.root.position.addScaledVector(this.velocity, dt);
    } else {
      const targetVel = new THREE.Vector3();
      if (moveWorldDir && moveWorldDir.lengthSq() > 0.001) {
        const speed =
          this.healTimer > 0
            ? this.walkSpeed * 0.42
            : this.isGuarding
              ? this.walkSpeed * 0.45
              : sprint
                ? this.sprintSpeed
                : this.walkSpeed;
        targetVel.copy(moveWorldDir).setY(0).normalize().multiplyScalar(speed);
      }

      const accel = targetVel.lengthSq() > 0.01 ? 14 : 16;
      const blend = 1 - Math.exp(-accel * dt);
      this.velocity.lerp(targetVel, blend);
      this.root.position.addScaledVector(this.velocity, dt);
    }

    if (lockTarget) {
      this.faceTarget(lockTarget, dt, this.role === 'player' ? 12 : 7.5);
    } else if (!this.isDodging && !this.attack && moveWorldDir && moveWorldDir.lengthSq() > 0.01) {
      const moveYaw = Math.atan2(moveWorldDir.x, moveWorldDir.z);
      const diff = shortestAngleDiff(this.facingYaw, moveYaw);
      this.facingYaw += diff * (1 - Math.exp(-10 * dt));
    }

    const yawDiff = shortestAngleDiff(this._prevYaw, this.facingYaw);
    this._yawVel = THREE.MathUtils.lerp(this._yawVel, yawDiff / Math.max(0.001, dt), 0.35);
    this._prevYaw = this.facingYaw;

    this.root.rotation.y = this.facingYaw;

    const sinY = Math.sin(this.facingYaw);
    const cosY = Math.cos(this.facingYaw);
    this.localMoveZ = this.velocity.x * sinY + this.velocity.z * cosY;
    this.localMoveX = this.velocity.x * cosY - this.velocity.z * sinY;

    if (this.sovereignHalo) {
      this.sovereignHalo.rotation.z = this.animTime * (this.phase >= 3 ? 2.4 : 0.9);
    }

    this._trackCombatEvents(dt);
    this._updateAnimation(dt, sprint);
    this._applyPoseBlend(dt);
    this._solveTwoHandedOffhandIK();
    this._updateFaceAndMeridians(dt, lockTarget);
    this._updateArticulatedWeapons(dt);
    this._updateFlowingCloth(dt);
    this._updateExternalRig(dt);
    this._updateStatusVisuals();
  }

  // ===========================================================================
  // Combat event tracking — feeds facial micro-animation, head/jaw recoil, combo
  // focus, landing absorb and attack footwork.
  // ===========================================================================
  _trackCombatEvents(dt) {
    // 1. Impact (HP loss) → head snap, jaw recoil, flinch blink
    const hpDrop = this._prevHp - this.hp;
    if (hpDrop > 0.01 && !this.isDead) {
      const s = clamp(hpDrop / Math.max(1, this.maxHp * 0.1), 0.35, 1.2);
      this._impactTimer = 0.32;
      this._impactStrength = s;
      this._impactSide =
        this.localMoveX > 0.3 ? 1 : this.localMoveX < -0.3 ? -1 : Math.random() < 0.5 ? -1 : 1;
      this._headPitchSpring.impulse(-7.5 * s);
      this._headRollSpring.impulse(this._impactSide * 5.5 * s);
      this._jawSpring.impulse(7 * s);
      this._blinkActive = 0.09;
      this._hitStartPos.copy(this.root.position);
    }
    this._prevHp = this.hp;
    if (this._impactTimer > 0) this._impactTimer = Math.max(0, this._impactTimer - dt);

    // 2. Posture damage (blocked hits, deflect pressure) → brow strain + small head jolt
    const posDrop = this._prevPosture - this.posture;
    if (posDrop > 0.25 && !this.isStaggered) {
      this._postureStrain = Math.min(1, this._postureStrain + posDrop / 22);
      this._headPitchSpring.impulse(-2.4 * Math.min(1, posDrop / 15));
      this._jawSpring.impulse(-1.5);
    }
    this._prevPosture = this.posture;
    this._postureStrain = Math.max(0, this._postureStrain - dt * 0.85);

    // 3. Combo-chain focus
    if (this.attack) {
      if (this.attack !== this._lastAttackRef) {
        this._comboCount = this._sinceAttack < 0.7 ? this._comboCount + 1 : 1;
        this._lastAttackRef = this.attack;
        this._atkStartPos.copy(this.root.position);
        this._comboHeat = Math.min(1, this._comboHeat + 0.3);
      }
      this._sinceAttack = 0;
    } else {
      this._sinceAttack += dt;
      if (this._sinceAttack > 0.7) this._comboCount = 0;
      this._lastAttackRef = null;
    }
    this._comboHeat = Math.max(0, this._comboHeat - dt * (this.attack ? 0.12 : 0.65));

    // 4. Aerial: double-jump flip trigger, landing absorb
    if (this.jumpsUsed === 2 && this._prevJumps < 2 && this.verticalVel > 0) {
      this._flipTimer = 0.5;
    }
    this._prevJumps = this.jumpsUsed;
    if (this._flipTimer > 0) this._flipTimer = Math.max(0, this._flipTimer - dt);

    const airborne = this.isAirborne;
    if (airborne) this._fallSpeed = Math.max(this._fallSpeed, -this.verticalVel);
    if (this.justLanded || (this._wasAirborne && !airborne)) {
      this._landTimer = 0.32;
      this._landImpact = clamp(this._fallSpeed / 13, 0.35, 1);
      this._fallSpeed = 0;
    }
    this._wasAirborne = airborne;
    if (this._landTimer > 0) this._landTimer = Math.max(0, this._landTimer - dt);
  }

  // ===========================================================================
  // Inertial pose blending: every state change cross-fades through a damped slerp,
  // eliminating snaps between idle ↔ run ↔ attack ↔ dodge ↔ recovery.
  // ===========================================================================
  _collectPoseJoints() {
    this._poseJoints = [
      this.body,
      this.pelvis,
      this.lowerSpine,
      this.upperChest,
      this.neck,
      this.leftArm.shoulder,
      this.leftArm.forearm,
      this.leftArm.hand,
      this.rightArm.shoulder,
      this.rightArm.forearm,
      this.rightArm.hand,
      this.leftLeg.hip,
      this.leftLeg.shin,
      this.leftLeg.foot,
      this.rightLeg.hip,
      this.rightLeg.shin,
      this.rightLeg.foot,
      this.weapon,
      this.offhandWeapon,
    ];
    this._posePrevQ = this._poseJoints.map((j) => j.quaternion.clone());
    this._posePrevBodyPos = this.body.position.clone();
    this._posePrevPelvisPos = this.pelvis.position.clone();
    this._poseInit = false;
  }

  _setPoseState(key) {
    if (key === this._poseStateKey) return;
    const prev = this._poseStateKey || '';
    let rate = 16;
    if (key.startsWith('atk')) rate = prev.startsWith('atk') ? 54 : 62;
    else if (key.startsWith('dodge')) rate = 30;
    else if (key === 'hit') rate = 40;
    else if (key === 'deflect') rate = 42;
    else if (key === 'air') rate = prev.startsWith('dodge') ? 14 : 20;
    else if (key === 'stagger') rate = 13;
    else if (key === 'dead') rate = 9;
    else if (key === 'trans') rate = 10;
    else if (key === 'loco') {
      if (prev.startsWith('atk')) rate = 18;
      else if (prev.startsWith('dodge')) rate = 15;
      else if (prev === 'air') rate = 18;
      else if (prev === 'stagger') rate = 8;
      else rate = 15;
    }
    this._poseStateKey = key;
    this._poseBlendRate = rate;
    this._poseBlendTimer = key.startsWith('atk') ? 0.045 : 3.2 / rate;
  }

  _applyPoseBlend(dt) {
    const joints = this._poseJoints;
    if (!joints || !joints.length) return;
    if (!this._poseInit) {
      for (let i = 0; i < joints.length; i++) this._posePrevQ[i].copy(joints[i].quaternion);
      this._posePrevBodyPos.copy(this.body.position);
      this._posePrevPelvisPos.copy(this.pelvis.position);
      this._poseInit = true;
      return;
    }

    if (this._poseBlendTimer <= 0) {
      for (let i = 0; i < joints.length; i++) this._posePrevQ[i].copy(joints[i].quaternion);
      this._posePrevBodyPos.copy(this.body.position);
      this._posePrevPelvisPos.copy(this.pelvis.position);
      return;
    }

    this._poseBlendTimer -= dt;
    const a = 1 - Math.exp(-this._poseBlendRate * dt);
    const skipBodySlerp =
      this.isDodging && (this.dodgeKind === 'roll' || this.dodgeKind === 'backflip');
    for (let i = 0; i < joints.length; i++) {
      const j = joints[i];
      if (skipBodySlerp && j === this.body) {
        this._posePrevQ[i].copy(j.quaternion);
        continue;
      }
      _blendQ.copy(j.quaternion);
      j.quaternion.slerpQuaternions(this._posePrevQ[i], _blendQ, a);
      this._posePrevQ[i].copy(j.quaternion);
    }
    _blendV.copy(this.pelvis.position);
    this.pelvis.position.lerpVectors(this._posePrevPelvisPos, _blendV, a);
    this._posePrevPelvisPos.copy(this.pelvis.position);

    if (this.airHeight > 0.02 || skipBodySlerp) {
      this._posePrevBodyPos.copy(this.body.position);
    } else {
      _blendV.copy(this.body.position);
      this.body.position.lerpVectors(this._posePrevBodyPos, _blendV, a);
      this._posePrevBodyPos.copy(this.body.position);
    }
  }

  // ===========================================================================
  // Analytic 2-bone leg IK (planted feet, outward knees, flat soles)
  // Targets are ankle positions in the body frame (ground plane y = 0).
  // ===========================================================================
  _solveLegIK(leg, side, tx, ty, tz, toeOut = 0.12, footPitch = 0) {
    const pel = this.pelvis;
    _ikHip.set(side * LEG_HIP_X, LEG_HIP_Y, 0).applyQuaternion(pel.quaternion).add(pel.position);
    _ikQ.copy(pel.quaternion).invert();
    _ikD.set(tx, ty, tz).sub(_ikHip).applyQuaternion(_ikQ);

    const lx = _ikD.x;
    const dy = Math.min(-0.05, _ikD.y);
    const lz = _ikD.z;
    const reach = LEG_THIGH + LEG_SHIN - 0.004;
    const D = clamp(Math.hypot(lx, dy, lz), 0.22, reach);
    const cosK = (LEG_THIGH * LEG_THIGH + LEG_SHIN * LEG_SHIN - D * D) / (2 * LEG_THIGH * LEG_SHIN);
    const knee = Math.PI - Math.acos(clamp(cosK, -1, 1));
    const A = LEG_THIGH + LEG_SHIN * Math.cos(knee);
    const B = LEG_SHIN * Math.sin(knee);

    // Toe-out yaw rotates the knee plane outward → knees track over toes (no knee-pinching)
    const t = side * toeOut;
    const ct = Math.cos(t);
    const st = Math.sin(t);
    const sinZ = clamp((lx + B * st) / Math.max(1e-4, A * ct), -0.9, 0.9);
    const spread = Math.asin(sinZ);
    const y0 = -A * Math.cos(spread);
    const z0 = -A * sinZ * st - B * ct;
    let hip = Math.atan2(lz, dy) - Math.atan2(z0, y0);
    hip = Math.atan2(Math.sin(hip), Math.cos(hip));

    leg.hip.rotation.set(hip, t, spread);
    leg.shin.rotation.set(knee, 0, 0);

    // Planted sole stays flat on the ground (cancel pelvis/hip/shin orientation)
    _ikQ2.copy(pel.quaternion).multiply(leg.hip.quaternion).multiply(leg.shin.quaternion).invert();
    _ikE.set(footPitch, t * 0.6, 0);
    _ikQ.setFromEuler(_ikE);
    leg.foot.quaternion.copy(_ikQ2.multiply(_ikQ));
    return knee;
  }

  /**
   * M19: Analytic 2-Bone Left-Arm IK for true Two-Handed Weapon Grips
   * (Odachi, Xuan Iron Greatsword, Crimson Lotus Spear & Mountain Iron Staff).
   * Dynamically locks the left fist onto the weapon's secondaryGrip shaft/pommel anchor!
   */
  _solveTwoHandedOffhandIK() {
    const grip = this.secondaryGripAnchor;
    if (!grip || this.isDead || this.isStaggered || this.isDodging || this.isTransitioning) return;
    if (this.attack && (this.attack.isKick || this.attack.style === 'spinFinisher')) return;
    // Allow relaxed one-hand shoulder rest when sprinting fast with Greatsword
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    if (this.weaponType === 'greatsword' && !this.attack && !this.isGuarding && speed > 5.8) return;

    this.root.updateMatrixWorld(true);
    const targetWorld = new THREE.Vector3();
    grip.getWorldPosition(targetWorld);
    const targetChest = this.upperChest.worldToLocal(targetWorld.clone());
    const shPos = this.leftArm.shoulder.position;
    const toTarget = targetChest.sub(shPos);

    const L1 = 0.34;
    const L2 = 0.345;
    const D = clamp(toTarget.length(), 0.14, L1 + L2 - 0.008);
    if (D < 0.05) return;

    const u = toTarget.clone().divideScalar(Math.max(0.001, toTarget.length()));
    const pole = new THREE.Vector3(-0.62, -0.52, -0.26);
    const pPerp = pole.sub(u.clone().multiplyScalar(pole.dot(u)));
    if (pPerp.lengthSq() < 0.0001) pPerp.set(-1, 0, 0);
    pPerp.normalize();

    const cosAlpha = clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1);
    const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));
    const dUpper = u
      .clone()
      .multiplyScalar(cosAlpha)
      .addScaledVector(pPerp, sinAlpha)
      .normalize();

    const cosElbow = clamp((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2), -1, 1);
    const elbowBend = Math.PI - Math.acos(cosElbow);

    // Local -Y = dUpper -> +Y = -dUpper; local +Z points along forearm bend toward target u
    const yAxis = dUpper.clone().negate();
    const zAxis = u.clone().sub(dUpper.clone().multiplyScalar(u.dot(dUpper)));
    if (zAxis.lengthSq() < 0.0001) zAxis.set(0, 0, 1);
    zAxis.normalize();
    const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
    zAxis.crossVectors(xAxis, yAxis).normalize();

    const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
    this.leftArm.shoulder.quaternion.setFromRotationMatrix(basis);
    this.leftArm.forearm.rotation.set(-elbowBend, 0, 0);
    this.leftArm.hand.rotation.set(0.18, 0.1, 0);
  }

  /** Rotates the whole body around a horizontal pivot height (rolls/flips spin around the body's centre). */
  _setBodyPivot(rx, ry, rz, pivotY, liftY = 0) {
    this.body.rotation.set(rx, ry, rz);
    _tmpV.set(0, pivotY, 0).applyQuaternion(this.body.quaternion);
    this.body.position.set(-_tmpV.x, pivotY - _tmpV.y + liftY, -_tmpV.z);
  }

  /** Neck counter-rotation so the gaze stays locked on the opponent (Sekiro focus). */
  _focusNeck(yawK = 0.8, pitchK = 0.55) {
    const yaw = this.pelvis.rotation.y + this.lowerSpine.rotation.y + this.upperChest.rotation.y;
    const pitch = this.pelvis.rotation.x + this.lowerSpine.rotation.x + this.upperChest.rotation.x;
    const roll = this.lowerSpine.rotation.z + this.upperChest.rotation.z + this.pelvis.rotation.z * 0.5;
    this.neck.rotation.set(-pitch * pitchK, -yaw * yawK, -roll * 0.6);
  }

  _baseBodyY() {
    const hover = this.sovereignHalo ? 0.22 + Math.sin(this.animTime * 3.2) * 0.1 : 0;
    return (this.airHeight > 0 ? this.airHeight : 0) + hover;
  }

  _setFeetFK(pitchL = 0, pitchR = 0) {
    this.leftLeg.foot.rotation.set(pitchL, 0, 0);
    this.rightLeg.foot.rotation.set(pitchR, 0, 0);
  }

  /**
   * Expressive face: asymmetric combo squint, heavy-charge / posture-strain brow furrow,
   * impact flinch → wide-eyed recoil, kiai jaw snap, spring head recoil & saccadic gaze tracking
   * + Glowing Qi Meridian Vein pulse along torso & arms.
   */
  _updateFaceAndMeridians(dt, lockTarget = null) {
    // 1. Blinking (occasional double-blink)
    this._blinkTimer -= dt;
    if (this._blinkTimer <= 0) {
      this._blinkActive = 0.11;
      this._blinkTimer = Math.random() < 0.18 ? 0.22 : 2.6 + Math.random() * 2.4;
    }
    if (this._blinkActive > 0) this._blinkActive = Math.max(0, this._blinkActive - dt);

    const atk = this.attack;
    const tl = this._timeline;
    const charge = clamp01(this.heavyChargeProgress || 0);
    const heavyAtk = Boolean(atk && (atk.isHeavy || HEAVY_STYLES.has(atk.style)));
    const hurt = this._impactTimer > 0 || this.hitstunTimer > 0;

    if (this.eyeLeft && this.eyeRight && this.browLeft && this.browRight) {
      let eyeL = 1.0;
      let eyeR = 1.0;
      let browTilt = 0.08;
      let browDrop = 0;
      let browIn = 0;
      let slant = 0;

      // Combo-chain focus: asymmetric narrowing, dominant eye follows the striking side
      const focus = clamp01(this._comboHeat + (atk ? 0.35 : 0));
      if (focus > 0.01) {
        const dom = this._strikeSide || (this._comboCount % 2 ? 1 : -1);
        const narrow = 0.26 + 0.22 * focus;
        eyeL = 1 - narrow - (dom < 0 ? 0.16 : 0.02) * focus;
        eyeR = 1 - narrow - (dom > 0 ? 0.16 : 0.02) * focus;
        browTilt = 0.08 + 0.16 * focus;
        browDrop = -0.006 * focus;
        slant = 0.08 * focus;
      }

      // Strain: heavy charge, heavy swings, guarding, deflects, posture damage → sharp furrow
      const strain = Math.max(
        charge,
        heavyAtk ? (tl && tl.phase === 'windup' ? 0.95 : 0.7) : 0,
        this._postureStrain,
        this.isGuarding ? 0.38 : 0,
        this.deflectAnimTimer > 0 ? 0.65 : 0
      );
      if (strain > 0.01) {
        const tremor = charge > 0.6 ? Math.sin(this.animTime * 57) * 0.04 * charge : 0;
        eyeL = Math.min(eyeL, 1 - 0.56 * strain + tremor);
        eyeR = Math.min(eyeR, 1 - 0.5 * strain - tremor);
        browTilt = Math.max(browTilt, 0.1 + 0.36 * strain);
        browDrop = Math.min(browDrop, -0.017 * strain);
        browIn = 0.009 * strain;
        slant = Math.max(slant, 0.14 * strain);
      }

      if (hurt) {
        // Flinch squeeze for the first instant, then wide-eyed shock with pained (inner-raised) brows
        const k = this._impactTimer / 0.32;
        if (k > 0.72) {
          eyeL = 0.18;
          eyeR = 0.26;
          browTilt = 0.3;
          browDrop = -0.014;
        } else {
          eyeL = 1.42;
          eyeR = 1.32;
          browTilt = -0.2;
          browDrop = 0.012;
          browIn = 0.004;
          slant = -0.04;
        }
      }
      if (this.isStaggered) {
        eyeL = 0.5 + Math.sin(this.animTime * 2.1) * 0.06;
        eyeR = 0.42;
        browTilt = -0.16;
        browDrop = 0.006;
        slant = -0.05;
      }
      if (this.isDead) {
        eyeL = 0.06;
        eyeR = 0.06;
        browTilt = -0.05;
      }
      if (this._blinkActive > 0 && !hurt && !this.isDead) {
        eyeL = 0.08;
        eyeR = 0.08;
      }

      const eyeRate = 1 - Math.exp(-28 * dt);
      this.eyeLeft.scale.y = lerp(this.eyeLeft.scale.y, eyeL, eyeRate);
      this.eyeRight.scale.y = lerp(this.eyeRight.scale.y, eyeR, eyeRate);
      this.eyeLeft.rotation.z = lerp(this.eyeLeft.rotation.z, -0.1 - slant, eyeRate);
      this.eyeRight.rotation.z = lerp(this.eyeRight.rotation.z, 0.1 + slant, eyeRate);
      this.browLeft.rotation.z = lerp(this.browLeft.rotation.z, -browTilt, eyeRate);
      this.browRight.rotation.z = lerp(this.browRight.rotation.z, browTilt, eyeRate);
      this.browLeft.position.y = lerp(this.browLeft.position.y, 0.175 + browDrop, eyeRate);
      this.browRight.position.y = lerp(this.browRight.position.y, 0.175 + browDrop, eyeRate);
      this.browLeft.position.x = lerp(this.browLeft.position.x, -0.048 + browIn, eyeRate);
      this.browRight.position.x = lerp(this.browRight.position.x, 0.048 - browIn, eyeRate);
    }

    // 2. Jaw: kiai snap on heavy impacts, clench while charging, slack when hurt / staggered / dead
    if (this.jaw) {
      let jawTarget = 0;
      if (this.isDead) jawTarget = 0.22;
      else if (this.isStaggered) jawTarget = 0.12;
      else if (atk && tl && tl.impact > 0.05) jawTarget = (heavyAtk ? 0.2 : 0.07) * tl.impact;
      else if (charge > 0.2 || this.isGuarding) jawTarget = -0.035;
      this.jaw.rotation.x = JAW_REST_PITCH + this._jawSpring.update(jawTarget, dt);
    }

    // 3. Gaze tracking: eyes lead, head follows on a damped spring; idle saccades when no target
    if (this.headGroup) {
      let desiredYaw = 0;
      let hasTarget = false;
      const trackPos =
        lockTarget || (this.softLockTarget && !this.softLockTarget.isDead ? this.softLockTarget.position : null);
      if (trackPos && !this.isDodging && !this.isDead) {
        const dx = trackPos.x - this.root.position.x;
        const dz = trackPos.z - this.root.position.z;
        if (dx * dx + dz * dz > 0.05) {
          const targetYaw = Math.atan2(dx, dz);
          const torsoYaw =
            this.body.rotation.y +
            this.pelvis.rotation.y +
            this.lowerSpine.rotation.y +
            this.upperChest.rotation.y +
            this.neck.rotation.y;
          desiredYaw = clamp(shortestAngleDiff(this.facingYaw + torsoYaw, targetYaw), -0.6, 0.6);
          hasTarget = true;
        }
      }

      this._saccadeTimer -= dt;
      if (this._saccadeTimer <= 0) {
        const idle = !hasTarget && !this.attack && Math.hypot(this.velocity.x, this.velocity.z) < 0.5;
        this._saccadeX = idle ? (Math.random() - 0.5) * 0.36 : (Math.random() - 0.5) * 0.06;
        this._saccadeY = idle ? (Math.random() - 0.5) * 0.12 : 0;
        this._saccadeTimer = 0.9 + Math.random() * 2.2;
      }
      desiredYaw += this._saccadeX * (hasTarget ? 0.3 : 1);

      this._gazeYaw = damp(this._gazeYaw, desiredYaw, hasTarget ? 9 : 4.5, dt);
      const lead = clamp(desiredYaw - this._gazeYaw, -0.35, 0.35);
      if (this.eyeLeft && this.eyeRight) {
        const ex = lead * 0.022;
        const ey = this._saccadeY * 0.02;
        this.eyeLeft.position.x = -0.048 + ex;
        this.eyeRight.position.x = 0.048 + ex;
        this.eyeLeft.position.y = 0.152 + ey;
        this.eyeRight.position.y = 0.152 + ey;
      }

      const basePitch =
        this.hitstunTimer > 0 ? -0.12 : this.qiGatherTimer > 0 ? 0.12 : charge > 0.2 ? 0.08 * charge : 0;
      this._gazePitch = damp(this._gazePitch, basePitch + this._saccadeY * 0.4, 10, dt);
      const recoilPitch = this._headPitchSpring.update(0, dt);
      const idleTilt = this.isStaggered ? 0.12 : 0;
      const recoilRoll = this._headRollSpring.update(idleTilt, dt);

      this.headGroup.rotation.y = this._gazeYaw;
      this.headGroup.rotation.x = this._gazePitch + recoilPitch;
      this.headGroup.rotation.z = recoilRoll;
    }

    // 4. Glowing Qi Meridian Veins (subtle ambient hum -> bright gold/jade surge during Qi absorption/finishers!)
    if (this.meridianMat) {
      const baseBreath = 0.2 + 0.08 * Math.sin(this.animTime * 3.4);
      const isBare = this.weaponType === 'barehanded';
      const combatBoost =
        (this.attack && (this.attack.isHeavy || this.attack.isExecution) ? 0.48 : 0) +
        (isBare ? 0.16 : 0) +
        this.heavyChargeProgress * 0.4;
      const pulseRatio = this.qiPulseTimer > 0 ? this.qiPulseTimer / Math.max(0.1, this.qiPulseMax) : 0;
      this.meridianMat.opacity = Math.min(1.0, baseBreath + combatBoost + pulseRatio * 0.78);
      if (this.qiPulseTimer <= 0 && this.role === 'player') {
        this.meridianMat.color.setHex(this._armorMeridianHex || (isBare ? 0xf5d469 : 0xe8b94a));
      }
    }
  }

  /**
   * M14: Articulated Iron-Ribbed Folding Fan (snaps open on swings!) & Bladed Steel Umbrella
   * (opens & spins as a defensive shield on Block/Deflect and Whirlwind Heavy, closes for razor thrusts!).
   */
  _updateArticulatedWeapons(dt) {
    const rate = 1 - Math.exp(-18 * dt);

    if (this.playerFan && this.weaponType === 'ironFan') {
      const wantOpen =
        Boolean(this.attack) ||
        this.isGuarding ||
        this.deflectAnimTimer > 0 ||
        this.heavyChargeProgress > 0.1;
      this.fanOpenAmount = THREE.MathUtils.lerp(this.fanOpenAmount, wantOpen ? 1.0 : 0.14, rate);
      const spreadAngle = 0.2 + this.fanOpenAmount * 1.45;
      for (let i = 0; i < this.playerFan.ribs.length; i++) {
        const r = this.playerFan.ribs[i];
        r.pivot.rotation.x = r.frac * spreadAngle;
      }
    }

    if (this.playerUmbrella && this.weaponType === 'steelUmbrella') {
      const isWhirlwind = Boolean(
        this.attack && (this.attack.style === 'umbrellaWhirlwind' || this.attack.isHeavy)
      );
      const isShielding = this.isGuarding || this.deflectAnimTimer > 0;
      const wantOpen = isShielding || isWhirlwind || (!this.attack && this.heavyChargeProgress > 0.15);
      const targetOpen = wantOpen ? 1.0 : this.attack ? 0.14 : 0.32;
      this.umbrellaOpenAmount = THREE.MathUtils.lerp(this.umbrellaOpenAmount, targetOpen, rate);

      const cg = this.playerUmbrella.canopyGroup;
      const radScale = 0.16 + this.umbrellaOpenAmount * 0.86;
      const hScale = 1.35 - this.umbrellaOpenAmount * 0.35;
      cg.scale.set(radScale, hScale, radScale);

      if (isShielding || isWhirlwind) {
        this.umbrellaSpinAngle += dt * (isWhirlwind ? 18.0 : 10.5);
        cg.rotation.y = this.umbrellaSpinAngle;
      }
    }
  }

  /**
   * Damped spring-chain secondary motion for every ribbon, obi tail, scarf, cape, boss mantle,
   * sleeve drape and hair tail. Chains simulate in world space so turns, jumps, rolls and
   * spinning finishers whip the cloth with real inertia.
   */
  _updateFlowingCloth(dt = 1 / 60) {
    if (!this.clothChains.length) return;
    this.root.updateMatrixWorld(true);

    const col = this._bodyCollider;
    this.pelvis.getWorldPosition(col.a);
    this.neck.getWorldPosition(col.b);
    col.r = 0.17 * (this.palette.scale || 1);

    // Heroic anime float while descending from a leap, plus outward spin lift on finishers
    const floatLift = this.isAirborne && this.verticalVel < 0 ? 0.35 : 0;
    const spinLift =
      this.attack && SPIN_STYLES.has(this.attack.style) && this.attack.phase === 'active' ? 0.42 : 0;
    const lift = Math.max(floatLift, spinLift);
    for (let i = 0; i < this.clothChains.length; i++) {
      const ch = this.clothChains[i];
      if (lift > ch.liftBoost) ch.liftBoost = lift;
      ch.update(dt);
    }

    // M17: Animate Sword Saint Qingfeng's orbiting Sword-Qi blades & Jade Dragon's sinuous tail!
    if (this.orbitingSwords) {
      this.orbitingSwords.rotation.z += dt * (this.phase >= 2 ? 2.4 : 1.15);
    }
    if (this.dragonTailSegments && this.dragonTailSegments.length) {
      const freq = this.attack ? 9.5 : 3.8;
      const amp = this.attack ? 0.34 : 0.2;
      for (let i = 0; i < this.dragonTailSegments.length; i++) {
        this.dragonTailSegments[i].rotation.y = Math.sin(this.animTime * freq - i * 0.72) * amp;
        this.dragonTailSegments[i].rotation.x = 0.08 + Math.cos(this.animTime * freq * 0.6 - i * 0.5) * 0.06;
      }
    }
  }

  _updateExternalRig(dt) {
    if (!this.externalRig) return;
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    let state = 'idle';
    if (this.isDead) state = 'death';
    else if (this.isStaggered) state = 'stagger';
    else if (this.hitstunTimer > 0) state = 'hitstun';
    else if (this.isDodging) state = 'dodge';
    else if (this.attack) state = this.attack.isHeavy ? 'heavy' : 'light';
    else if (this.isGuarding) state = 'guard';
    else if (speed > 0.35) state = 'move';

    this.externalRig.playState(state);
    this.externalRig.update(dt);
  }

  _updateBladeGlow() {
    if (this.role === 'boss' && this.phase >= 2) {
      const auraPulse = 0.65 + 0.35 * Math.sin(this.animTime * 6.5);
      this.bladeMat.emissive.setHex(0xe8421e);
      this.bladeMat.emissiveIntensity = auraPulse;
    } else if (this.role === 'player' && this.heavyChargeProgress > 0.2) {
      this.bladeMat.emissive.setHex(0xffc247);
      this.bladeMat.emissiveIntensity = 0.65 + this.heavyChargeProgress * 1.45;
    } else if (this.role === 'player' && this.weaponUpgradeLevel >= 5) {
      const pulse = 0.65 + 0.25 * Math.sin(this.animTime * 5.2);
      this.bladeMat.emissive.setHex(0xf0b238);
      this.bladeMat.emissiveIntensity = pulse;
    } else if (this.role === 'player' && this.weaponUpgradeLevel >= 3) {
      this.bladeMat.emissive.setHex(0xc93a2b);
      this.bladeMat.emissiveIntensity = 0.38;
    } else {
      this.bladeMat.emissive.setHex(0x0c0e14);
      this.bladeMat.emissiveIntensity = 0.12;
    }
  }

  _updateAnimation(dt, sprint) {
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const breath = Math.sin(this.animTime * 2.6);

    this._updateBladeGlow();

    // Per-frame accessory defaults (M19: natural palm-aligned grip & subtle wrist pitch!)
    this.weapon.rotation.set(Math.PI * 0.38, 0, 0);
    this.offhandWeapon.rotation.set(Math.PI * 0.38, 0, 0);
    this.rightArm.hand.rotation.set(0.14, 0, 0);
    this.leftArm.hand.rotation.set(0.14, 0, 0);
    this.pelvis.position.x = 0;
    this.pelvis.position.z = 0;

    // 1. Boss Phase Transition (kneel → rise with blade raised to the heavens)
    if (this.isTransitioning) {
      this._setPoseState('trans');
      const p = 1 - this.transitionTimer / Math.max(0.01, this.transitionDuration);
      this.body.rotation.set(0, 0, 0);
      this.pelvis.rotation.set(0, 0, 0);
      this._setFeetFK(0, 0);
      if (p < 0.48) {
        this.body.position.set(0, -0.34, 0);
        this.lowerSpine.rotation.set(0.32, 0, 0);
        this.upperChest.rotation.set(0.28 + breath * 0.03, 0, 0);
        this.neck.rotation.set(0.25, 0, 0);
        this.leftLeg.hip.rotation.set(-1.18, 0, -0.1);
        this.leftLeg.shin.rotation.set(1.65, 0, 0);
        this.rightLeg.hip.rotation.set(0.45, 0, 0.1);
        this.rightLeg.shin.rotation.set(1.28, 0, 0);
        this._setFeetFK(-0.35, 0.45);
        this.rightArm.shoulder.rotation.set(-0.6, 0, -0.4);
        this.rightArm.forearm.rotation.set(-0.4, 0, 0);
        this.leftArm.shoulder.rotation.set(-0.6, 0, 0.4);
        this.leftArm.forearm.rotation.set(-0.4, 0, 0);
      } else {
        this.body.position.set(0, 0.08, 0);
        this.lowerSpine.rotation.set(-0.14, 0, 0);
        this.upperChest.rotation.set(-0.22, 0, 0);
        this.neck.rotation.set(-0.2, 0, 0);
        this.leftLeg.hip.rotation.set(-0.3, -0.1, -0.2);
        this.leftLeg.shin.rotation.set(0.35, 0, 0);
        this.rightLeg.hip.rotation.set(0.25, 0.1, 0.2);
        this.rightLeg.shin.rotation.set(0.25, 0, 0);
        this.rightArm.shoulder.rotation.set(-2.7, 0, -0.35);
        this.rightArm.forearm.rotation.set(-0.2, 0, 0);
        this.leftArm.shoulder.rotation.set(-1.95, 0, 0.55);
        this.leftArm.forearm.rotation.set(-0.4, 0, 0);
        this.bladeMat.emissive.setHex(0xff4a20);
        this.bladeMat.emissiveIntensity = 2.0;
      }
      return;
    }

    // 2. Dead Pose (collapsing forward, limbs slack)
    if (this.isDead) {
      this._setPoseState('dead');
      this.body.position.set(0, -0.78, 0);
      this.body.rotation.set(1.38, 0, 0);
      this.pelvis.rotation.set(0, 0, 0);
      this.lowerSpine.rotation.set(0.1, 0, 0);
      this.upperChest.rotation.set(0.2, 0, 0);
      this.neck.rotation.set(0.3, 0.4, 0);
      this.leftLeg.hip.rotation.set(0.1, 0, -0.12);
      this.leftLeg.shin.rotation.set(0.5, 0, 0);
      this.rightLeg.hip.rotation.set(-0.15, 0, 0.14);
      this.rightLeg.shin.rotation.set(0.3, 0, 0);
      this._setFeetFK(0.4, 0.4);
      this.rightArm.shoulder.rotation.set(-0.3, 0, -0.5);
      this.rightArm.forearm.rotation.set(-0.3, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.2, 0, 0.6);
      this.leftArm.forearm.rotation.set(-0.5, 0, 0);
      return;
    }

    // 3. Staggered Kneel Pose (posture broken — heaving breath, head hung)
    if (this.isStaggered) {
      this._setPoseState('stagger');
      const heave = Math.sin(this.animTime * 3.4);
      this.body.position.set(0, -0.36, 0);
      this.body.rotation.set(0.1, 0, 0);
      this.pelvis.position.y = 0.94;
      this.pelvis.rotation.set(0, 0.12, 0);
      this.lowerSpine.rotation.set(0.24 + heave * 0.02, 0, 0);
      this.upperChest.rotation.set(0.28 + heave * 0.05, 0.08, 0);
      this.neck.rotation.set(0.35 - heave * 0.03, -0.1, 0);
      this.leftLeg.hip.rotation.set(-1.18, -0.08, -0.08);
      this.leftLeg.shin.rotation.set(1.65, 0, 0);
      this.rightLeg.hip.rotation.set(0.45, 0.08, 0.1);
      this.rightLeg.shin.rotation.set(1.28, 0, 0);
      this._setFeetFK(-0.35, 0.45);
      this.rightArm.shoulder.rotation.set(0.28 + heave * 0.03, 0, -0.35);
      this.rightArm.forearm.rotation.set(-0.2, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.4 - heave * 0.03, 0, 0.25);
      this.leftArm.forearm.rotation.set(-0.7, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.44, 0, 0);
      return;
    }

    // 4. Acrobatics: Dodge-Roll, Backflip, Sidestep & Sprint-Slide
    if (this.isDodging) {
      this._setPoseState('dodge:' + (this.isSliding ? 'slide' : this.dodgeKind));
      this._animateDodge();
      return;
    }

    // Grounded/airborne body frame defaults
    this.body.rotation.set(0, 0, 0);
    this.body.position.set(0, this._baseBodyY(), 0);

    // 4.5. Cloud-Vault Airborne Pose (when jumping without attacking)
    if (this.isAirborne && !this.attack) {
      this._setPoseState('air');
      this._animateAirborne();
      return;
    }

    // 5. Kinetic Hitstun Recoil
    if (this.hitstunTimer > 0) {
      this._setPoseState('hit');
      this._animateHitstun();
      return;
    }

    // 6. Martial Attack Choreography (anticipation → strike → follow-through → settle)
    if (this.attack) {
      this._setPoseState('atk:' + (this.attack.style || 'generic') + ':' + this._comboCount);
      this._animateAttackPose(this.attack, dt);
      return;
    }

    // 7. Crisp Deflect Parry Snap
    if (this.deflectAnimTimer > 0) {
      this._setPoseState('deflect');
      this._animateDeflect();
      return;
    }

    // 8. Idle / Guard / Walk / Sprint locomotion
    this._setPoseState('loco');
    this._animateLocomotion(dt, speed, sprint, breath);
  }

  _animateDodge() {
    const p = Math.min(1, this.dodgeTimer / this.dodgeDuration);
    const L = lerp;

    if (this.dodgeKind === 'slide' || this.isSliding) {
      // Low-profile shinobi Sprint-Slide: lead heel skids forward, rear knee folded, trailing palm skims the ground
      const enter = easeOutCubic(p / 0.18);
      const exit = smoothstep(0.76, 1.0, p);
      const hold = enter * (1 - exit);
      const popUp = bell((p - 0.76) / 0.24);
      this.body.rotation.set(-0.46 * hold + popUp * 0.1, 0, 0);
      this.body.position.set(0, -0.34 * hold, 0);
      this.pelvis.position.y = L(0.9, 0.86, hold);
      this.pelvis.rotation.set(0, -0.18 * hold, 0);
      this.lowerSpine.rotation.set(L(0.1, -0.2, hold), 0.12 * hold, 0);
      this.upperChest.rotation.set(L(0.12, -0.1, hold) + popUp * 0.2, 0.18 * hold, 0);
      this.neck.rotation.set(0.62 * hold, -0.25 * hold, 0);
      this.leftLeg.hip.rotation.set(L(-0.35, -1.2, hold), 0, -0.14);
      this.leftLeg.shin.rotation.set(L(0.5, 0.18, hold), 0, 0);
      this.rightLeg.hip.rotation.set(L(0.2, 0.34, hold), 0.1, 0.22);
      this.rightLeg.shin.rotation.set(L(0.5, 1.58, hold), 0, 0);
      this._setFeetFK(-0.28 * hold, 0.45 * hold);
      this.rightArm.shoulder.rotation.set(L(-0.4, 0.52, hold), 0, -0.45);
      this.rightArm.forearm.rotation.set(-0.45, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.6, 0, 0.12);
      this.leftArm.shoulder.rotation.set(L(-0.5, 0.65, hold), 0.1, L(0.3, 0.62, hold));
      this.leftArm.forearm.rotation.set(-0.18, 0, 0);
      return;
    }

    if (this.dodgeKind === 'backflip') {
      // M16: Clean backward handspring / evade vault around center of mass (zero limb twist or floor clip)
      const air = clamp01((p - 0.08) / 0.7);
      const theta = -Math.PI * 2 * easeInOutCubic(air);
      const settle = smoothstep(0.78, 1.0, p);
      const tuck = bell(air) * (1 - settle);
      const liftY = Math.sin(air * Math.PI) * 0.56;

      this._setBodyPivot(theta, 0, 0, 0.92, liftY);
      this.pelvis.position.set(0, L(0.88, 0.84, settle), 0);
      this.pelvis.rotation.set(0.18 * tuck, 0, 0);
      this.lowerSpine.rotation.set(0.28 * tuck + 0.1 * settle, 0, 0);
      this.upperChest.rotation.set(0.32 * tuck + 0.14 * settle, 0, 0);
      this.neck.rotation.set(0.24 * tuck - 0.12 * settle, 0, 0);

      // Symmetrically separated legs landing cleanly into low martial guard
      this.leftLeg.hip.rotation.set(L(-0.28, -1.25, tuck), -0.08, -0.18);
      this.leftLeg.shin.rotation.set(L(0.42, 1.82, tuck), 0, 0);
      this.rightLeg.hip.rotation.set(L(0.16, -1.18, tuck), 0.08, 0.18);
      this.rightLeg.shin.rotation.set(L(0.38, 1.78, tuck), 0, 0);
      this._setFeetFK(0.22 * tuck, 0.22 * tuck);

      // Braced overhead reach at launch -> compact guard on landing
      const armPitch = L(-0.55, -2.15, Math.sin(air * Math.PI));
      this.leftArm.shoulder.rotation.set(armPitch, -0.14, 0.34);
      this.rightArm.shoulder.rotation.set(armPitch, 0.14, -0.34);
      this.leftArm.forearm.rotation.set(L(-0.78, -0.55, tuck), 0, 0);
      this.rightArm.forearm.rotation.set(L(-0.78, -0.55, tuck), 0, 0);
      return;
    }

    if (this.dodgeKind === 'sidestep') {
      // M16: Crisp low lateral weave step with grounded analytic Leg IK & zero torso flipping
      const side = this.dodgeSideSign || 1;
      const weave = bell(p);
      const settle = smoothstep(0.76, 1.0, p);
      const lean = weave * (1 - settle * 0.65);

      this.body.rotation.set(0.12 * lean, 0, -side * 0.22 * lean);
      this.body.position.set(0, 0, 0);
      this.pelvis.position.set(side * 0.06 * lean, 0.84 - 0.06 * lean + 0.04 * settle, 0);
      this.pelvis.rotation.set(0.1, -side * 0.16 * lean, side * 0.06 * lean);
      this.lowerSpine.rotation.set(0.14, side * 0.14 * lean, -side * 0.08 * lean);
      this.upperChest.rotation.set(0.16, side * 0.18 * lean, -side * 0.08 * lean);
      this.neck.rotation.set(-0.14, -side * 0.22 * lean, side * 0.16 * lean);

      // Grounded planted footwork via analytic Leg IK (lead steps out cleanly, trail pushes & gathers)
      const leadLift = bell(clamp01(p / 0.55)) * 0.1;
      const trailLift = bell(clamp01((p - 0.4) / 0.55)) * 0.08;
      if (side > 0) {
        this._solveLegIK(this.rightLeg, 1, 0.22 + 0.22 * lean, LEG_ANKLE_Y + leadLift, 0.12, 0.22);
        this._solveLegIK(this.leftLeg, -1, -0.2 - 0.08 * lean, LEG_ANKLE_Y + trailLift, -0.14, 0.16);
      } else {
        this._solveLegIK(this.leftLeg, -1, -0.22 - 0.22 * lean, LEG_ANKLE_Y + leadLift, 0.12, 0.22);
        this._solveLegIK(this.rightLeg, 1, 0.2 + 0.08 * lean, LEG_ANKLE_Y + trailLift, -0.14, 0.16);
      }
      this.rightArm.shoulder.rotation.set(-0.66, 0.2, -0.44 - 0.1 * lean);
      this.rightArm.forearm.rotation.set(-0.92, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.72, -0.2, 0.44 + 0.1 * lean);
      this.leftArm.forearm.rotation.set(-0.96, 0, 0);
      return;
    }

    // M19: Grounded Forward Shoulder Roll — drops center of mass low (0.92 -> 0.42m)
    // so the curled back stays tangent to terrainHeight + 0.04m with zero midair floating!
    const rc = dodgeRollCurve(p, this._rollScratch);
    const tuck = rc.tuck;
    const settle = rc.settle;
    const hipY = rc.hipOffsetY !== undefined ? rc.hipOffsetY : L(0.92, 0.42, tuck);

    this._setBodyPivot(rc.pitch, 0, 0, hipY, 0.04 * tuck);
    this.pelvis.position.set(0, L(hipY, 0.85, settle), 0);
    this.pelvis.rotation.set(0.28 * tuck, 0, 0);
    this.lowerSpine.rotation.set(0.46 * tuck + 0.14 * settle, 0, 0);
    this.upperChest.rotation.set(0.52 * tuck + 0.16 * settle, 0, 0);
    // Chin tucked tightly to chest during roll, springing eyes forward into low crouch on exit
    this.neck.rotation.set(0.66 * tuck - 0.12 * settle, 0, 0);

    // Symmetrical tucked knees to chest (outward ±0.16 hip separation so legs NEVER clip or cross!)
    this.leftLeg.hip.rotation.set(L(-0.34, -1.56, tuck), -0.06, -0.16);
    this.leftLeg.shin.rotation.set(L(0.48, 2.18, tuck), 0, 0);
    this.rightLeg.hip.rotation.set(L(0.2, -1.5, tuck), 0.06, 0.16);
    this.rightLeg.shin.rotation.set(L(0.42, 2.12, tuck), 0, 0);
    this._setFeetFK(0.28 * tuck, 0.28 * tuck);

    // Elbows pulled cleanly inward protecting shoulders -> smooth uncoil into martial guard over final 22%
    this.rightArm.shoulder.rotation.set(L(-0.56, -1.22, tuck), L(0.2, 0.46, tuck), L(-0.34, -0.12, tuck));
    this.rightArm.forearm.rotation.set(L(-0.82, -1.38, tuck), 0, 0);
    this.leftArm.shoulder.rotation.set(L(-0.62, -1.22, tuck), L(-0.2, -0.46, tuck), L(0.34, 0.12, tuck));
    this.leftArm.forearm.rotation.set(L(-0.84, -1.38, tuck), 0, 0);
  }

  _animateAirborne() {
    const rising = this.verticalVel > 0;
    const fall = rising ? 0 : clamp01(-this.verticalVel / 10);
    const L = lerp;

    // Cloud-Step double jump: tucked forward somersault
    let tuck = 0;
    if (this._flipTimer > 0) {
      const ft = 1 - this._flipTimer / 0.5;
      tuck = bell(ft);
      this._setBodyPivot(Math.PI * 2 * easeInOutCubic(ft), 0, 0, 0.95, this._baseBodyY());
    }

    this.pelvis.position.y = 0.9;
    this.pelvis.rotation.set(L(0.12, 0.2, fall) + 0.25 * tuck, -0.14 * (1 - fall), 0);
    this.lowerSpine.rotation.set(0.14 + 0.3 * tuck, 0.08, 0);
    this.upperChest.rotation.set(0.18 + 0.35 * tuck - 0.08 * fall, 0.1 * (1 - fall), 0);
    this.neck.rotation.set(-0.18 + 0.2 * tuck, 0, 0);

    // Rising: athletic tuck; falling: legs reach down to receive the landing; flip: full tuck
    const lHip = L(L(-0.92, -0.42, fall), -1.45, tuck);
    const lKnee = L(L(1.38, 0.6, fall), 2.05, tuck);
    const rHip = L(L(-0.34, -0.12, fall), -1.3, tuck);
    const rKnee = L(L(0.72, 0.42, fall), 1.95, tuck);
    this.leftLeg.hip.rotation.set(lHip, -0.08, -0.18);
    this.leftLeg.shin.rotation.set(lKnee, 0, 0);
    this.rightLeg.hip.rotation.set(rHip, 0.08, 0.18);
    this.rightLeg.shin.rotation.set(rKnee, 0, 0);
    this._setFeetFK(0.35 - 0.25 * fall, 0.3 - 0.2 * fall);

    // Arms: rising guard → spread for balance on descent → hug knees in flip
    this.rightArm.shoulder.rotation.set(L(L(-0.65, -0.45, fall), -1.2, tuck), 0.1, L(L(-0.58, -0.95, fall), 0.3, tuck));
    this.rightArm.forearm.rotation.set(L(L(-0.6, -0.35, fall), -1.3, tuck), 0, 0);
    this.leftArm.shoulder.rotation.set(L(L(-0.55, -0.4, fall), -1.1, tuck), -0.1, L(L(0.58, 0.95, fall), -0.3, tuck));
    this.leftArm.forearm.rotation.set(L(L(-0.65, -0.35, fall), -1.25, tuck), 0, 0);
  }

  _animateHitstun() {
    const k = this._impactTimer > 0 ? this._impactTimer / 0.32 : 0;
    const s = Math.min(1.2, (this._impactStrength || 0.6) + 0.25);
    const amt = (0.45 + 0.55 * easeOutCubic(k)) * s;
    const side = this._impactSide || 1;

    this.pelvis.rotation.set(-0.08 * amt, 0.12 * side * amt, 0);
    this.lowerSpine.rotation.set(-0.18 * amt, 0.1 * side * amt, -0.08 * side * amt);
    this.upperChest.rotation.set(-0.28 * amt, 0.16 * side * amt, -0.12 * side * amt);
    this.neck.rotation.set(-0.28 * amt, -0.15 * side * amt, 0.08 * side * amt);
    this.rightArm.shoulder.rotation.set(-0.2 - 0.18 * amt, 0, -0.65 * amt);
    this.rightArm.forearm.rotation.set(-0.55, 0, 0);
    this.leftArm.shoulder.rotation.set(-0.24 - 0.18 * amt, 0, 0.65 * amt);
    this.leftArm.forearm.rotation.set(-0.6, 0, 0);

    // Feet: front foot stays planted while knockback slides the body; rear foot takes a stagger step back
    const sc = this.palette.scale || 1;
    const fx = Math.sin(this.facingYaw);
    const fz = Math.cos(this.facingYaw);
    const back = Math.max(
      0,
      -((this.root.position.x - this._hitStartPos.x) * fx + (this.root.position.z - this._hitStartPos.z) * fz) / sc
    );
    const step = bell(1 - k);
    this.pelvis.position.y = 0.87 - 0.05 * amt;
    this.pelvis.position.z = -0.04 * amt;
    this._solveLegIK(this.leftLeg, -1, -0.17, LEG_ANKLE_Y, clamp(0.16 + back, -0.2, 0.42), 0.12);
    this._solveLegIK(this.rightLeg, 1, 0.19, LEG_ANKLE_Y + step * 0.06, -0.26 - 0.1 * (1 - k), 0.26);
  }

  _animateDeflect() {
    const t = 1 - this.deflectAnimTimer / 0.22;
    const snap = strikeCurve(t, {
      anticipationEnd: 0.05,
      antAmount: 0.05,
      strikeEnd: 0.3,
      overshoot: 0.18,
      snap: 6,
      settleTo: 0.8,
    });
    const dp = 1 - t;
    this.pelvis.rotation.set(0, -0.45 * snap, 0);
    this.lowerSpine.rotation.set(0.08, 0.22 * snap, 0);
    this.upperChest.rotation.set(0.1, 0.35 * snap + dp * 0.35, 0);
    this.neck.rotation.set(0, -0.45 * snap, 0);
    this.rightArm.shoulder.rotation.set(lerp(-0.95, -1.35, snap), 0.75 + dp * 0.45, 0.45);
    this.rightArm.forearm.rotation.set(-0.55, 0, 0.25);
    this.weapon.rotation.set(Math.PI * 0.28, 0, 0.45);
    this.leftArm.shoulder.rotation.set(-0.85, -0.35, -0.3);
    this.leftArm.forearm.rotation.set(-1.05, 0, 0);
    // Braced feet absorbing the clash
    this.pelvis.position.y = 0.86 - 0.03 * snap;
    this.pelvis.position.z = -0.03 * snap;
    this._solveLegIK(this.leftLeg, -1, -0.18, LEG_ANKLE_Y, 0.2, 0.12);
    this._solveLegIK(this.rightLeg, 1, 0.2, LEG_ANKLE_Y, -0.3, 0.3);
  }

  /**
   * Hip-driven locomotion: planted-foot gait (stance sweep matches ground speed → zero sliding),
   * analytic leg IK with outward knee tracking, counter-rotating shoulders, banking into turns,
   * acceleration lean, landing absorb, idle weight-shift sway & weapon-specific ready/guard postures.
   */
  _animateLocomotion(dt, speed, sprint, breath) {
    const sc = this.palette.scale || 1;
    const R = getReadyPose(this.weaponType);
    const G = getGuardPose(this.weaponType);
    const isBare = this.weaponType === 'barehanded';
    const S = isBare ? SPRINT_POSE_BARE : this.hasOffhandBlade() ? SPRINT_POSE_DUAL : SPRINT_POSE;
    const t = this.animTime;

    // Smoothed blend weights
    this._moveBlend = damp(this._moveBlend, smoothstep(0.1, 1.3, speed), 10, dt);
    const wantSprint = sprint && !this.isGuarding && speed > this.walkSpeed * 0.85 ? 1 : 0;
    this._sprintBlend = damp(this._sprintBlend, wantSprint, 6, dt);
    this._guardBlend = damp(this._guardBlend, this.isGuarding ? 1 : 0, 14, dt);
    const mb = this._moveBlend;
    const sb = this._sprintBlend * (1 - this._guardBlend);
    const gb = this._guardBlend;
    const idleW = 1 - mb;

    // Local movement direction (smoothed so strafes and back-pedals curve naturally)
    if (speed > 0.08) {
      this._moveDirX = damp(this._moveDirX, this.localMoveX / speed, 12, dt);
      this._moveDirZ = damp(this._moveDirZ, this.localMoveZ / speed, 12, dt);
    }
    const dl = Math.hypot(this._moveDirX, this._moveDirZ) || 1;
    const dX = this._moveDirX / dl;
    const dZ = this._moveDirZ / dl;

    // Acceleration lean (lean into launches, sit back into stops)
    const accZ = (this.localMoveZ - this._prevLocalZ) / Math.max(dt, 1e-3);
    this._prevLocalZ = this.localMoveZ;
    this._accelLean = damp(this._accelLean, clamp(accZ * 0.012, -0.14, 0.16), 8, dt);

    // Gait timing: cadence from speed; stance travel bounded by leg reach
    const runT = smoothstep(1.8, 5.6, speed);
    const cadence = clamp(0.95 + 0.095 * speed, 0.95, 1.9);
    if (speed > 0.05) {
      this._gaitCycle = (this._gaitCycle + cadence * dt) % 1;
      this.gaitPhase += cadence * dt * Math.PI * 2;
    }
    let duty = lerp(0.62, 0.36, runT) - 0.06 * sb;
    const maxTravel = lerp(0.56, 0.8, runT);
    let travel = (speed * duty) / cadence / sc;
    if (travel > maxTravel) {
      travel = maxTravel;
      duty = (travel * sc * cadence) / Math.max(0.01, speed);
    }
    const gL = gaitLeg(this._gaitCycle, duty, this._gaitL);
    const gR = gaitLeg(this._gaitCycle + 0.5, duty, this._gaitR);

    // Footstep events on heel-strike
    if (mb > 0.35 && !this.isAirborne) {
      if ((gL.stance && !this._prevStanceL) || (gR.stance && !this._prevStanceR)) {
        this._footstepPending = true;
      }
    }
    this._prevStanceL = gL.stance;
    this._prevStanceR = gR.stance;

    // Idle weight-shift sway, heavy-charge coil & landing absorb
    const sway = Math.sin(t * 1.05 + this._idleSeed) * 0.022 * idleW * (1 - gb * 0.5);
    const charge = clamp01(this.heavyChargeProgress || 0);
    let absorb = 0;
    if (this._landTimer > 0) {
      const lt = 1 - this._landTimer / 0.32;
      absorb = Math.sin(Math.PI * Math.pow(lt, 0.6)) * 0.13 * this._landImpact;
    }

    // Pelvis height: grounded ready crouch ↔ stride bob (low at mid-stance, high in flight)
    const idleH = R.height - gb * 0.035 - charge * 0.04 - breath * 0.004;
    const bob = -Math.cos(Math.PI * 4 * (this._gaitCycle - duty * 0.5)) * lerp(0.016, 0.036, runT);
    const moveH = lerp(0.925, 0.89, runT) - 0.015 * sb + bob;
    this.pelvis.position.y = lerp(idleH, moveH, mb) - absorb;
    this.pelvis.position.x = sway;

    // Pelvis yaw follows the stride; ready stance keeps hips bladed
    const strideS = (gL.sweep - gR.sweep) * 0.5 * mb;
    const dirSign = dZ >= -0.2 ? 1 : -1;
    const readyYaw = lerp(R.hipYaw, -0.18, gb) - charge * 0.12;
    this.pelvis.rotation.y = readyYaw * idleW + strideS * lerp(0.1, 0.17, runT) * dirSign;

    const forwardLean =
      0.05 +
      R.lean * idleW +
      (this.localMoveZ / this.sprintSpeed) * (0.14 + sb * 0.12) +
      sb * 0.26 +
      this._accelLean +
      absorb * 0.8 +
      charge * 0.06;
    const bank =
      -(this.localMoveX / this.sprintSpeed) * 0.16 -
      clamp(this._yawVel * Math.min(speed, 9) * 0.0045, -0.26, 0.26);
    const hipDrop = (gR.stance - gL.stance) * 0.035 * mb * (1 - runT * 0.5);
    this.pelvis.rotation.x = 0.04 * idleW + forwardLean * 0.18;
    this.pelvis.rotation.z = sway * 1.2 + hipDrop + bank * 0.25;
    this.body.rotation.z = bank * 0.5;

    // Spine: shoulders counter-rotate against the hips; chest stays squared to the target
    const chestWorldYaw = readyYaw * 0.3 * idleW - strideS * 0.09 - charge * 0.28;
    const spineYaw = chestWorldYaw - this.pelvis.rotation.y;
    this.lowerSpine.rotation.set(
      forwardLean * 0.42,
      spineYaw * 0.45,
      bank * 0.3 - this.pelvis.rotation.z * 0.55
    );
    this.upperChest.rotation.set(
      forwardLean * 0.5 + breath * 0.022 * (1 - mb * 0.6),
      spineYaw * 0.55,
      bank * 0.2 - this.pelvis.rotation.z * 0.35
    );
    this._focusNeck(0.85, 0.62);

    // Feet: planted ready stance ↔ gait targets → analytic IK
    const stanceW = R.width + gb * 0.035;
    const lzIdle = lerp(R.lz, 0.2, gb);
    const rzIdle = lerp(R.rz, -0.2, gb);
    const half = travel * 0.5;
    const lane = lerp(0.165, 0.12, runT);
    const heelKick = 0.22 * runT;
    const liftH = 0.065 + 0.16 * runT + 0.05 * sb;
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const g = i === 0 ? gL : gR;
      const leg = i === 0 ? this.leftLeg : this.rightLeg;
      const along = g.sweep * half;
      const heel = Math.sin(Math.PI * g.swingT) * (1 - g.swingT) * heelKick;
      const gx = side * lane + dX * (along - heel);
      const gz = dZ * (along - heel);
      const pushOff = g.stance ? smoothstep(0.72, 1, g.stanceT) : 0;
      const gy = LEG_ANKLE_Y + g.lift * liftH + pushOff * 0.03;
      const ix = side * stanceW;
      const iz = i === 0 ? lzIdle : rzIdle;
      let x = lerp(ix, gx, mb);
      const y = lerp(LEG_ANKLE_Y, gy, mb);
      const z = lerp(iz, gz, mb);
      x = side < 0 ? Math.min(x, -0.075) : Math.max(x, 0.075);
      const toe = lerp(i === 0 ? 0.14 : 0.3, 0.08, mb);
      const pitch = (pushOff * 0.32 - bell(g.swingT) * 0.2 * (g.stance ? 0 : 1)) * mb;
      this._solveLegIK(leg, side, x, y, z, toe, pitch);
    }

    // Arms: weapon ready ↔ guard ↔ sprint blends + counter-swing, breathing & guard micro-motion
    const P = this._poseTmp;
    for (let k = 0; k < ARM_KEYS.length; k++) {
      const key = ARM_KEYS[k];
      const r = R[key] || DEFAULT_ARM_POSE[key];
      const g = G[key] || r;
      const o = mix3(P[key], r, g, gb);
      if (sb > 0.001) mix3(o, o, S[key] || o, sb);
    }
    const swingAmp = lerp(R.swing, S.swing, sb) * (1 - gb * 0.85);
    const armSwing = strideS * swingAmp;
    const breathA = breath * 0.03 * (1 - mb);
    const nz = layeredNoise(t * 1.7, this._idleSeed + 3) * 0.02 * (0.4 + gb) * (1 - mb * 0.7);
    const tremor = charge > 0.45 ? Math.sin(t * 63) * 0.022 * charge : 0;
    if (charge > 0.05) {
      this.lowerSpine.rotation.y -= charge * 0.24;
      this.upperChest.rotation.y -= charge * 0.44;
      this.upperChest.rotation.x -= charge * 0.16;
    }
    this.rightArm.shoulder.rotation.set(
      P.rs[0] - armSwing + breathA + nz - charge * 0.92 + tremor,
      P.rs[1] - charge * 0.42,
      P.rs[2] - charge * 0.42
    );
    this.rightArm.forearm.rotation.set(P.rf[0] + breathA - charge * 0.48, P.rf[1], P.rf[2]);
    this.weapon.rotation.set(P.w[0], P.w[1], P.w[2]);
    this.leftArm.shoulder.rotation.set(
      P.ls[0] + armSwing - breathA - nz * 0.8 - charge * 0.35 + tremor,
      P.ls[1] + charge * 0.32,
      P.ls[2] + charge * 0.36
    );
    this.leftArm.forearm.rotation.set(P.lf[0] - breathA * 0.5 - charge * 0.32, P.lf[1], P.lf[2]);
    this.offhandWeapon.rotation.set(P.ow[0], P.ow[1], P.ow[2]);

    // Non-blocking Cultivation Qi-Gathering Hand-Draw Overlay (left palm draws energy into dantian!)
    if (this.qiGatherTimer > 0 && !this.isGuarding && !this.attack) {
      const qBlend = Math.sin(Math.min(1, this.qiGatherTimer / 0.65) * Math.PI) * 0.78;
      this.leftArm.shoulder.rotation.x = lerp(this.leftArm.shoulder.rotation.x, -0.82, qBlend);
      this.leftArm.shoulder.rotation.y = lerp(this.leftArm.shoulder.rotation.y, 0.52, qBlend);
      this.leftArm.forearm.rotation.x = lerp(this.leftArm.forearm.rotation.x, -1.25, qBlend);
    }
  }

  _strikeProfileFor(atk) {
    const s = atk.style;
    if (s === 'aerialPlunge') return STRIKE_PROFILES.plunge;
    if (SPIN_STYLES.has(s)) return STRIKE_PROFILES.spin;
    if (
      s === 'bareRoundhouse' ||
      s === 'bareFlyingKick' ||
      s === 'kickLowSweep' ||
      s === 'kickSnap' ||
      s === 'kickRoundhouse' ||
      s === 'kickAxeDrop'
    ) {
      return STRIKE_PROFILES.kick;
    }
    if (THRUST_STYLES.has(s)) return STRIKE_PROFILES.thrust;
    if (atk.isHeavy || HEAVY_STYLES.has(s) || this.weaponType === 'greatsword') return STRIKE_PROFILES.heavy;
    if (MEDIUM_WEAPONS.has(this.weaponType)) return STRIKE_PROFILES.medium;
    return STRIKE_PROFILES.light;
  }

  /**
   * Martial Attack Choreography:
   * ANTICIPATION (weight onto back leg, chest coils past hips, blade drags behind)
   * → EXPLOSIVE STRIKE (hip snaps first, chest whips, arm & wrist crack through last)
   * → FOLLOW-THROUGH (inertia carries past the strike line)
   * → SETTLE (grounded Zenkutsu-dachi / Kiba-dachi, back foot drags in — yori-ashi).
   */
  _animateAttackPose(atk, dt = 1 / 60) {
    const style = atk.style;
    const tl = strikeTimeline(atk, this._strikeProfileFor(atk), this._timeline);
    const h = tl.hip;
    const c = tl.chest;
    const a = tl.arm;
    const w = tl.wrist;
    const dPos = Math.max(0, tl.depth);
    const L = lerp;

    // Blade telegraph glints (unblockable red / perilous blue / standard)
    if (tl.phase === 'windup') {
      const p = tl.p;
      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x0099ff);
        this.bladeMat.emissiveIntensity = 1.4 + p * 1.6;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff1a24);
        this.bladeMat.emissiveIntensity = 1.5 + p * 1.7;
      } else {
        const glintColor = this.role === 'boss' ? 0xe6a82e : (this.accentColorHex || 0xe62e36);
        this.bladeMat.emissive.setHex(glintColor);
        this.bladeMat.emissiveIntensity = 0.55 + p * 0.9;
      }
    } else if (tl.phase === 'active') {
      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x0099ff);
        this.bladeMat.emissiveIntensity = 1.8;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff1a24);
        this.bladeMat.emissiveIntensity = 1.9;
      }
    }

    let stance = WIDE_STANCE_STYLES.has(style) ? 'kiba' : 'zenkutsu';
    let legsDone = false;
    let sink = 0;
    this._strikeSide = this._comboCount % 2 ? 1 : -1;

    if (style === 'aerialPlunge') {
      if (this.airHeight > 0.02) {
        // Diving ink-slam: blade raised overhead → body pitches into the dive
        const dive = clamp01(a);
        this.pelvis.position.y = 0.88;
        this.pelvis.rotation.set(0.32 + 0.12 * dive, 0, 0);
        this.lowerSpine.rotation.set(0.28 + 0.1 * dive, 0, 0);
        this.upperChest.rotation.set(L(0.1, 0.42, dive), 0, 0);
        this.neck.rotation.set(-0.28 - 0.12 * dive, 0, 0);
        this.leftLeg.hip.rotation.set(L(-1.1, -0.85, dive), -0.08, -0.22);
        this.leftLeg.shin.rotation.set(L(1.6, 1.25, dive), 0, 0);
        this.rightLeg.hip.rotation.set(L(-0.4, 0.18, dive), 0.08, 0.22);
        this.rightLeg.shin.rotation.set(L(1.3, 0.82, dive), 0, 0);
        this._setFeetFK(0.3, 0.35);
        this.rightArm.shoulder.rotation.set(L(-2.85, -0.35, a), 0.1, -0.12);
        this.rightArm.forearm.rotation.set(L(-0.5, -0.18, a), 0, 0);
        this.rightArm.hand.rotation.x = w * 0.6;
        this.weapon.rotation.set(Math.PI * 0.48, 0, 0);
        this.leftArm.shoulder.rotation.set(L(-2.6, -0.35, a), -0.12, 0.14);
        this.leftArm.forearm.rotation.set(L(-0.55, -0.25, a), 0, 0);
        legsDone = true;
      } else {
        // Landing shock: deep horse-stance crouch with the blade driven down, then a steady rise
        const rise = tl.phase === 'recovery' ? smootherstep(tl.p) : 0;
        this.pelvis.rotation.set(L(0.38, 0.12, rise), 0, 0);
        this.lowerSpine.rotation.set(L(0.42, 0.14, rise), 0, 0);
        this.upperChest.rotation.set(L(0.5, 0.18, rise), 0, 0);
        this._focusNeck(0.8, 0.6);
        this.rightArm.shoulder.rotation.set(L(-0.35, -0.7, rise), 0.1, -0.12);
        this.rightArm.forearm.rotation.set(-0.2, 0, 0);
        this.weapon.rotation.set(Math.PI * 0.48, 0, 0);
        this.leftArm.shoulder.rotation.set(L(-0.35, -0.6, rise), -0.12, 0.3);
        this.leftArm.forearm.rotation.set(-0.3, 0, 0);
        stance = 'kiba';
        sink = L(0.15, 0.02, rise);
      }
    } else if (style === 'bareJab') {
      // Wide-silhouette Martial Cross Punch: dramatic torso coil-and-whip + sweeping right fist extension + left hikite!
      this.pelvis.rotation.set(0.14, L(-0.46, 0.48, h), 0);
      this.lowerSpine.rotation.set(0.18, L(-0.54, 0.62, c), 0);
      this.upperChest.rotation.set(0.24, L(-0.72, 0.86, c), L(0.08, -0.1, c));
      this._focusNeck(0.75, 0.5);
      this.rightArm.shoulder.rotation.set(L(-0.55, -1.78, a), L(-0.45, 0.38, a), L(-0.78, -0.14, a));
      this.rightArm.forearm.rotation.set(L(-1.85, -0.04, a), 0, 0);
      this.rightArm.hand.rotation.y = L(-0.9, 0.2, clamp01(a));
      this.leftArm.shoulder.rotation.set(L(-1.28, 0.32, a), -0.32, L(0.32, 0.68, a));
      this.leftArm.forearm.rotation.set(L(-1.1, -1.75, a), 0, 0);
      this._strikeSide = 1;
    } else if (style === 'barePalm') {
      // Wide-silhouette Left Ridge-Hand / Cross Palm Strike: opposite-side full whip readable clearly from behind!
      this.pelvis.rotation.set(0.15, L(0.48, -0.52, h), 0);
      this.lowerSpine.rotation.set(0.18, L(0.56, -0.66, c), 0);
      this.upperChest.rotation.set(0.24, L(0.76, -0.88, c), L(-0.08, 0.1, c));
      this._focusNeck(0.75, 0.5);
      this.leftArm.shoulder.rotation.set(L(-0.58, -1.82, a), L(0.48, -0.42, a), L(0.84, 0.12, a));
      this.leftArm.forearm.rotation.set(L(-1.82, -0.05, a), 0, 0);
      this.leftArm.hand.rotation.x = L(0, -0.65, clamp01(a));
      this.rightArm.shoulder.rotation.set(L(-1.25, 0.35, a), 0.36, L(-0.34, -0.72, a));
      this.rightArm.forearm.rotation.set(L(-1.1, -1.75, a), 0, 0);
      this._strikeSide = -1;
    } else if (style === 'bareShoulderCheck') {
      // Bajiquan Tie-Shan-Kao Rising Elbow & Shoulder Ram: explosive body lunge + high driving right elbow!
      const ram = clamp01(a);
      this.pelvis.rotation.set(0.22, L(0.52, -0.86, h), 0);
      this.lowerSpine.rotation.set(0.26, L(0.54, -0.78, c), -0.18 * ram);
      this.upperChest.rotation.set(0.34, L(0.68, -0.96, c), -0.24 * ram);
      this._focusNeck(0.85, 0.6);
      this.rightArm.shoulder.rotation.set(L(0.25, -2.18, a), L(-0.35, 0.68, a), L(-0.62, -0.28, a));
      this.rightArm.forearm.rotation.set(L(-1.65, -0.88, a), 0, 0);
      this.leftArm.shoulder.rotation.set(L(-1.15, 0.58, a), -0.38, L(0.32, 0.88, a));
      this.leftArm.forearm.rotation.set(L(-1.32, -0.45, a), 0, 0);
      stance = 'kiba';
      sink = 0.11 + 0.05 * tl.impact;
      this._strikeSide = 1;
    } else if (style === 'bareUppercut') {
      // Barehanded 4th-Hit Finisher: Rising Dragon Uppercut (sky-piercing fist burst visible clearly from behind!)
      const rise = clamp01(a);
      this.pelvis.rotation.set(L(0.24, -0.14, h), L(-0.48, 0.56, h), 0);
      this.lowerSpine.rotation.set(L(0.28, -0.18, c), L(-0.56, 0.68, c), 0);
      this.upperChest.rotation.set(L(0.32, -0.26, c), L(-0.68, 0.84, c), L(0.12, -0.14, c));
      this._focusNeck(0.75, 0.5);
      this.rightArm.shoulder.rotation.set(L(0.35, -2.55, a), L(-0.35, 0.35, a), L(-0.72, -0.18, a));
      this.rightArm.forearm.rotation.set(L(-1.82, -0.32, a), 0, 0);
      this.rightArm.hand.rotation.y = L(-0.6, 0.4, rise);
      this.leftArm.shoulder.rotation.set(L(-1.1, 0.42, a), -0.35, L(0.38, 0.78, a));
      this.leftArm.forearm.rotation.set(L(-1.25, -1.65, a), 0, 0);
      this.body.position.y = this._baseBodyY() + bell(rise) * 0.12;
      sink = L(0.12, 0, rise);
      this._strikeSide = 1;
    } else if (style === 'kickLowSweep') {
      // M16 Stage 1 Kick: Low Shin Sweep (deep crouched 360° sweep skimming ankle height!)
      const ang = spinAngle(c, STRIKE_PROFILES.spin.rest);
      const sweep = clamp01(ang / (Math.PI * 2));
      const crouch = bell(sweep);
      this.body.rotation.y = ang;
      this.body.position.y = this._baseBodyY() - 0.34 * crouch;
      this.pelvis.position.y = L(0.88, 0.54, crouch);
      this.pelvis.rotation.set(0.32 * crouch, 0.25, -0.24 * crouch);
      this.lowerSpine.rotation.set(0.28 * crouch, 0.18, 0);
      this.upperChest.rotation.set(0.25 * crouch, 0.22, 0);
      this.neck.rotation.set(-0.34 * crouch, -0.22, 0);
      // Planted crouch support leg + extended sweeping right leg
      this.leftLeg.hip.rotation.set(L(-0.35, -1.45, crouch), -0.12, -0.24);
      this.leftLeg.shin.rotation.set(L(0.45, 2.1, crouch), 0, 0);
      const ext = smoothstep(0.12, 0.52, sweep) * (1 - smoothstep(0.82, 1.0, sweep));
      this.rightLeg.hip.rotation.set(L(-0.2, -0.95, ext), 0.28 * ext, L(0.18, 1.08, ext));
      this.rightLeg.shin.rotation.set(L(0.4, 0.08, ext), 0, 0);
      this._setFeetFK(0.1, 0.45 * ext);
      this.rightArm.shoulder.rotation.set(-0.55, 0.25, -0.68);
      this.rightArm.forearm.rotation.set(-0.9, 0, 0);
      this.leftArm.shoulder.rotation.set(0.35, -0.2, 0.72);
      this.leftArm.forearm.rotation.set(-0.4, 0, 0);
      legsDone = true;
      this._strikeSide = 1;
    } else if (style === 'kickSnap') {
      // M16 Stage 2 Kick: Rising Front Snap Kick (Mae-geri with analytic Leg IK support!)
      let hipX;
      let knee;
      let ext = 0;
      if (tl.phase === 'windup') {
        hipX = L(-0.25, -1.42, tl.coil);
        knee = L(0.4, 2.08, tl.coil);
      } else if (tl.phase === 'active') {
        ext = snapEase(tl.p * 1.18, 4.5);
        hipX = L(-1.42, -1.78, ext);
        knee = L(2.08, 0.04, ext);
      } else {
        const re = smoothstep(0, 0.45, tl.p);
        const down = smoothstep(0.45, 1, tl.p);
        ext = 1 - re;
        hipX = L(L(-1.78, -1.3, re), 0.16, down);
        knee = L(L(0.04, 1.82, re), 0.36, down);
      }
      const lean = Math.max(ext, tl.phase === 'windup' ? tl.coil * 0.25 : 0);
      this.pelvis.position.y = 0.92;
      this.pelvis.rotation.set(-0.22 * lean, 0.16 * lean, -0.14 * lean);
      this.lowerSpine.rotation.set(-0.18 * lean, 0.14 * lean, 0);
      this.upperChest.rotation.set(-0.12 * lean, 0.18 * lean, 0);
      this._focusNeck(0.8, 0.6);
      this.rightLeg.hip.rotation.set(hipX, 0.08 * ext, 0.14);
      this.rightLeg.shin.rotation.set(knee, 0, 0);
      this.rightLeg.foot.rotation.set(-0.32 * ext, 0, 0);
      this._solveLegIK(this.leftLeg, -1, -0.14, LEG_ANKLE_Y, -0.04, 0.22);
      this.rightArm.shoulder.rotation.set(-0.68, 0.22, -0.56);
      this.rightArm.forearm.rotation.set(-1.12, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.82, -0.22, 0.56);
      this.leftArm.forearm.rotation.set(-1.08, 0, 0);
      legsDone = true;
      this._strikeSide = 1;
    } else if (style === 'kickAxeDrop') {
      // M16 Stage 4 Kick: Leaping Axe / Tornado Heel Drop (lifts heel high overhead -> slams down!)
      const air = bell(clamp01(tl.global / 0.85));
      this.body.position.y = this._baseBodyY() + air * 0.54;
      let hipX;
      let knee;
      if (tl.phase === 'windup') {
        hipX = L(-0.4, -2.55, easeOutCubic(tl.p));
        knee = L(0.5, 0.22, easeOutCubic(tl.p));
      } else if (tl.phase === 'active') {
        const drop = snapEase(tl.p, 4.5);
        hipX = L(-2.55, -0.45, drop);
        knee = L(0.22, 0.14, drop);
      } else {
        const set = smootherstep(tl.p);
        hipX = L(-0.45, 0.16, set);
        knee = L(0.14, 0.42, set);
      }
      const slam = tl.phase === 'active' ? tl.p : 0;
      this.pelvis.position.y = 0.9;
      this.pelvis.rotation.set(L(-0.24, 0.32, slam), 0.14, -0.16 * air);
      this.lowerSpine.rotation.set(L(-0.22, 0.36, slam), 0.12, 0);
      this.upperChest.rotation.set(L(-0.18, 0.42, slam), 0.16, 0);
      this._focusNeck(0.75, 0.55);
      this.rightLeg.hip.rotation.set(hipX, 0.1, 0.16);
      this.rightLeg.shin.rotation.set(knee, 0, 0);
      this.rightLeg.foot.rotation.set(-0.4, 0, 0);
      this.leftLeg.hip.rotation.set(L(-0.3, -0.78, air), -0.08, -0.18);
      this.leftLeg.shin.rotation.set(L(0.42, 1.38, air), 0, 0);
      this.leftLeg.foot.rotation.set(0.25 * air, 0, 0);
      this.rightArm.shoulder.rotation.set(L(-1.4, 0.35, slam), 0.2, -0.72);
      this.rightArm.forearm.rotation.set(-0.82, 0, 0);
      this.leftArm.shoulder.rotation.set(L(-1.2, -0.5, slam), -0.2, 0.72);
      this.leftArm.forearm.rotation.set(-0.85, 0, 0);
      legsDone = true;
      this._strikeSide = 1;
    } else if (style === 'bareRoundhouse' || style === 'kickRoundhouse') {
      // Mawashi-geri: chamber knee → pivot on the support foot → whip the shin through → re-chamber → set down
      let hipX;
      let knee;
      let hipZ;
      let hipY = 0;
      let ext = 0;
      if (tl.phase === 'windup') {
        const ch = tl.coil;
        hipX = L(-0.3, -1.3, ch);
        knee = L(0.45, 2.1, ch);
        hipZ = L(0.15, 0.55, ch);
      } else if (tl.phase === 'active') {
        ext = snapEase(tl.p * 1.15, 4);
        hipX = L(-1.3, -1.66, ext);
        knee = L(2.1, 0.06, ext);
        hipZ = L(0.55, 0.85, ext);
        hipY = 0.25 * ext;
      } else {
        const re = smoothstep(0, 0.4, tl.p);
        const down = smoothstep(0.4, 1, tl.p);
        ext = 1 - re;
        hipX = L(L(-1.66, -1.35, re), 0.2, down);
        knee = L(L(0.06, 1.9, re), 0.35, down);
        hipZ = L(L(0.85, 0.5, re), 0.18, down);
        hipY = 0.25 * ext;
      }
      const lean = Math.max(ext, tl.phase === 'windup' ? tl.coil * 0.3 : 0);
      this.pelvis.rotation.set(-0.14 * lean, L(-0.24, 0.2, h), -0.42 * lean);
      this.lowerSpine.rotation.set(-0.12 * lean, 0.24 * lean, -0.22 * lean);
      this.upperChest.rotation.set(-0.08 * lean, 0.34 * lean, -0.2 * lean);
      this._focusNeck(0.8, 0.5);
      this.rightLeg.hip.rotation.set(hipX, hipY, hipZ);
      this.rightLeg.shin.rotation.set(knee, 0, 0);
      this.rightLeg.foot.rotation.set(0.55 * ext, 0, 0);
      this.pelvis.position.y = 0.93;
      this._solveLegIK(this.leftLeg, -1, -0.12, LEG_ANKLE_Y, 0.04, 0.35);
      this.rightArm.shoulder.rotation.set(-0.72, 0.28, -0.68 - 0.2 * lean);
      this.rightArm.forearm.rotation.set(-1.2, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.85, -0.25, 0.72 + 0.2 * lean);
      this.leftArm.forearm.rotation.set(-1.1, 0, 0);
      legsDone = true;
      this._strikeSide = 1;
    } else if (style === 'bareTornado') {
      // Leaping 360° tornado kick
      const ang = spinAngle(c, STRIKE_PROFILES.spin.rest);
      const air = clamp01(ang / (Math.PI * 2));
      this.body.rotation.y = ang;
      this.body.position.y = this._baseBodyY() + bell(air) * 0.56;
      this.pelvis.rotation.set(0.08, 0.16, -0.28 * bell(air));
      this.lowerSpine.rotation.set(0.12, 0.18, -0.16);
      this.upperChest.rotation.set(0.16, 0.24, -0.14);
      this.neck.rotation.set(-0.1, -0.3, 0.1);
      const kickExt = smoothstep(0.35, 0.75, air) * (1 - smoothstep(0.92, 1.0, air) * 0.6);
      this.leftLeg.hip.rotation.set(L(-0.4, -0.98, bell(air)), 0, -0.2);
      this.leftLeg.shin.rotation.set(L(0.5, 1.48, bell(air)), 0, 0);
      this.rightLeg.hip.rotation.set(L(-0.6, -1.55, kickExt), 0.22 * kickExt, L(0.2, 0.45, kickExt));
      this.rightLeg.shin.rotation.set(L(1.6, 0.12, kickExt), 0, 0);
      this._setFeetFK(0.3, 0.5 * kickExt);
      this.rightArm.shoulder.rotation.set(-1.1, 0.25, -0.85);
      this.rightArm.forearm.rotation.set(-0.9, 0, 0);
      this.leftArm.shoulder.rotation.set(-1.1, -0.25, 0.85);
      this.leftArm.forearm.rotation.set(-0.9, 0, 0);
      legsDone = true;
    } else if (style === 'bareQiPalm') {
      // Eight-Trigram Heavy Qi Palm: wide arms draw back behind shoulders -> twin explosive palms thrust straight out!
      const push = clamp01(a);
      this.pelvis.rotation.set(L(-0.08, 0.24, h), 0, 0);
      this.lowerSpine.rotation.set(L(-0.28, 0.32, c), 0, 0);
      this.upperChest.rotation.set(L(-0.36, 0.42, c), 0, 0);
      this._focusNeck(0.8, 0.55);
      this.rightArm.shoulder.rotation.set(L(0.42, -1.84, a), L(0.52, -0.18, push), L(-0.92, -0.16, push));
      this.rightArm.forearm.rotation.set(L(-1.82, -0.04, a), 0, 0);
      this.leftArm.shoulder.rotation.set(L(0.42, -1.84, a), L(-0.52, 0.18, push), L(0.92, 0.16, push));
      this.leftArm.forearm.rotation.set(L(-1.82, -0.04, a), 0, 0);
      this.rightArm.hand.rotation.x = -0.68 * push;
      this.leftArm.hand.rotation.x = -0.68 * push;
      stance = 'kiba';
      sink = 0.09 + 0.05 * tl.impact;
    } else if (style === 'bareFlyingKick') {
      // Flying dragon jump-kick
      const air = bell(clamp01((tl.global - 0.12) / 0.72));
      const ext = clamp01(a);
      this.body.position.y = this._baseBodyY() + air * 0.62 + 0.06 * air;
      this.pelvis.rotation.set(-0.38 * air, 0, 0);
      this.lowerSpine.rotation.set(-0.22 * air, 0, 0);
      this.upperChest.rotation.set(-0.16 * air, 0, 0);
      this.neck.rotation.set(0.32 * air, 0, 0);
      this.rightLeg.hip.rotation.set(L(-0.9, -1.62, ext), 0, 0.14);
      this.rightLeg.shin.rotation.set(L(1.7, 0.08, ext), 0, 0);
      this.leftLeg.hip.rotation.set(L(-0.3, -0.62, air), 0, -0.18);
      this.leftLeg.shin.rotation.set(L(0.6, 1.55, air), 0, 0);
      this._setFeetFK(0.4 * air, 0.5 * ext);
      this.rightArm.shoulder.rotation.set(L(-0.6, 0.55, ext), 0, -0.65);
      this.rightArm.forearm.rotation.set(-0.6, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.85, 0, 0.52);
      this.leftArm.forearm.rotation.set(-0.7, 0, 0);
      legsDone = air > 0.05;
      this._strikeSide = 1;
    } else if (style === 'umbrellaThrust' || style === 'execution' || (!KNOWN_STYLES.has(style) && THRUST_WEAPONS.has(this.weaponType))) {
      // Rapier / spear thrust & execution: hips square, chest drives, arm extends last in a straight line
      const exec = style === 'execution';
      this.pelvis.rotation.set(exec ? 0.16 : 0.12, L(-0.26, 0.2, h), 0);
      this.lowerSpine.rotation.set(exec ? 0.18 : 0.16, L(-0.36, 0.38, c), 0);
      this.upperChest.rotation.set((exec ? 0.24 : 0.2) + 0.06 * dPos, L(-0.46, 0.5, c), 0);
      this._focusNeck(0.72, 0.5);
      this.rightArm.shoulder.rotation.set(-1.54, L(-0.3, exec ? 0.85 : 0.1, a), exec ? -0.25 : -0.12);
      this.rightArm.forearm.rotation.set(L(-1.3, -0.05, a), 0, 0);
      this.weapon.rotation.set(Math.PI * (exec ? 0.52 : 0.5), 0, 0);
      this.leftArm.shoulder.rotation.set(L(-0.5, exec ? -0.65 : 0.42, a), exec ? -0.35 : -0.25, exec ? 0.58 : 0.55);
      this.leftArm.forearm.rotation.set(-0.5, 0, 0);
      this._strikeSide = 1;
    } else if (style === 'umbrellaWhirlwind') {
      // Open spinning canopy rising petal whirlwind
      const ang = spinAngle(c, STRIKE_PROFILES.spin.rest);
      const spin = clamp01(ang / (Math.PI * 2));
      this.body.rotation.y = ang;
      this.body.position.y = this._baseBodyY() + bell(spin) * 0.32;
      this.pelvis.rotation.set(0.08, 0.15, 0);
      this.lowerSpine.rotation.set(0.1, 0.2, 0);
      this.upperChest.rotation.set(0.12, 0.28, 0);
      this._focusNeck(0.4, 0.5);
      this.rightArm.shoulder.rotation.set(L(-1.4, -2.65, clamp01(a)), 0.15, -0.2);
      this.rightArm.forearm.rotation.set(-0.18, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.08, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.75, -0.3, 0.85);
      this.leftArm.forearm.rotation.set(-0.4, 0, 0);
    } else if (style === 'slashLeftToRight' || style === 'sprintSlash') {
      // Backhand cut: chest coils right, hips snap, blade sweeps across with late wrist crack
      const sprintCut = style === 'sprintSlash';
      const twoHand =
        this.weaponType === 'odachi' ||
        this.weaponType === 'greatsword' ||
        this.weaponType === 'ironStaff' ||
        this.weaponType === 'staff';
      this.pelvis.rotation.set(0.1 + 0.05 * dPos, L(0.3, -0.3, h), 0);
      this.lowerSpine.rotation.set(0.16 + 0.05 * dPos, L(0.4, -0.46, c), L(-0.04, 0.06, c));
      this.upperChest.rotation.set((sprintCut ? 0.34 : 0.16) + 0.08 * dPos, L(0.52, -0.66, c), L(-0.06, 0.08, c));
      this._focusNeck(0.8, 0.55);
      this.rightArm.shoulder.rotation.set(-1.26 + 0.1 * tl.coil, L(1.28, -1.18, a), 0.35);
      this.rightArm.forearm.rotation.set(L(-0.8, -0.16, a), 0, 0);
      this.rightArm.hand.rotation.y = -w;
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.45);
      if (twoHand) {
        this.leftArm.shoulder.rotation.set(-1.22 + 0.08 * tl.coil, L(0.65, -0.85, a), 0.18);
        this.leftArm.forearm.rotation.set(L(-0.85, -0.32, a), 0, 0);
      } else {
        this.leftArm.shoulder.rotation.set(-1.2, L(-0.95, 1.15, a), 0.45);
        this.leftArm.forearm.rotation.set(L(-0.7, -0.25, a), 0, 0);
        this.offhandWeapon.rotation.set(Math.PI * 0.5, 0, -0.3);
      }
      if (sprintCut) sink = 0.03;
      this._strikeSide = -1;
    } else if (style === 'twinCross') {
      // X-cross: both blades raised & crossed → crunch down through the horse stance
      this.pelvis.rotation.set(L(0.04, 0.16, h), 0, 0);
      this.lowerSpine.rotation.set(L(-0.06, 0.2, c), 0, 0);
      this.upperChest.rotation.set(L(-0.08, 0.34, c), 0, 0);
      this._focusNeck(0.8, 0.6);
      this.rightArm.shoulder.rotation.set(L(-1.9, -1.3, a), L(0.95, -1.15, a), -0.35);
      this.rightArm.forearm.rotation.set(L(-0.65, -0.16, a), 0, 0);
      this.leftArm.shoulder.rotation.set(L(-1.9, -1.3, a), L(-0.95, 1.15, a), 0.35);
      this.leftArm.forearm.rotation.set(L(-0.65, -0.16, a), 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.25);
      this.offhandWeapon.rotation.set(Math.PI * 0.48, 0, -0.25);
      sink = 0.04 * tl.impact;
    } else if (SPIN_STYLES.has(style)) {
      // Spinning finishers: wind back → full-body 360° pivot with blades flung wide → plant
      const ang = spinAngle(c, STRIKE_PROFILES.spin.rest);
      const spin = clamp01(ang / (Math.PI * 2));
      this.body.rotation.y = ang;
      if (style === 'spinFinisher') this.body.position.y = this._baseBodyY() + bell(spin) * 0.1;
      const wind = c < STRIKE_PROFILES.spin.rest ? (STRIKE_PROFILES.spin.rest - c) / STRIKE_PROFILES.spin.rest : 0;
      this.pelvis.rotation.set(0.12, 0.14 - 0.2 * wind, 0);
      this.lowerSpine.rotation.set(0.16, 0.18 - 0.3 * wind, 0);
      this.upperChest.rotation.set(0.22, 0.32 - 0.45 * wind, 0);
      this.neck.rotation.set(-0.15, -0.25 + 0.6 * wind, 0);
      const fling = L(0.6, 0.98, smoothstep(0.05, 0.4, spin));
      this.rightArm.shoulder.rotation.set(-1.45, 0.4, -fling);
      this.rightArm.forearm.rotation.set(L(-0.5, -0.15, spin), 0, 0);
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.35, -0.4, fling);
      this.leftArm.forearm.rotation.set(L(-0.5, -0.15, spin), 0, 0);
      sink = style === 'spinFinisher' ? 0 : 0.03 * tl.impact;
    } else if (style === 'heavyCleave' || style === 'redKiller') {
      // Overhead cleave: arch back with the blade high → crunch the whole spine down through the cut
      this.pelvis.rotation.set(L(-0.14, 0.22, h), 0, 0);
      this.lowerSpine.rotation.set(L(-0.22, 0.32, c), 0, 0);
      this.upperChest.rotation.set(L(-0.34, 0.46, c), 0.12, 0);
      this.neck.rotation.set(L(0.24, -0.34, c), 0, 0);
      this.rightArm.shoulder.rotation.set(L(-3.0, -0.22, a), 0.1, -0.15);
      this.rightArm.forearm.rotation.set(L(-0.75, -0.1, a), 0, 0);
      this.rightArm.hand.rotation.x = w;
      this.weapon.rotation.set(Math.PI * 0.46, 0, 0);
      this.leftArm.shoulder.rotation.set(L(-2.7, -0.26, a), -0.2, 0.15);
      this.leftArm.forearm.rotation.set(L(-0.6, -0.32, a), 0, 0);
      sink = 0.07 * tl.impact;
      this._strikeSide = 0;
    } else if (style === 'switchStrike') {
      // Weapon-switch flourish cut: hop-step, blade twirls in the hand mid-swing
      this.pelvis.rotation.set(0.1, L(-0.3, 0.3, h), 0);
      this.lowerSpine.rotation.set(0.14, L(-0.42, 0.52, c), 0);
      this.upperChest.rotation.set(0.18, L(-0.52, 0.66, c), 0);
      this._focusNeck(0.8, 0.55);
      this.rightArm.shoulder.rotation.set(-1.42, L(-1.25, 1.4, a), -0.4);
      this.rightArm.forearm.rotation.set(L(-0.7, -0.18, a), 0, 0);
      this.rightArm.hand.rotation.z = bell(clamp01(a)) * 0.6;
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.1, L(0.8, -0.8, a), 0.5);
      this.leftArm.forearm.rotation.set(-0.5, 0, 0);
      this.body.position.y = this._baseBodyY() + bell(tl.global * 1.4) * 0.06;
      this._strikeSide = 1;
    } else {
      // slashRightToLeft / dodgeCounter / generic: forehand cut with torso coil-and-whip
      const counter = style === 'dodgeCounter';
      const twoHand =
        this.weaponType === 'odachi' ||
        this.weaponType === 'greatsword' ||
        this.weaponType === 'ironStaff' ||
        this.weaponType === 'staff';
      const fanSnap = this.weaponType === 'ironFan' ? bell(clamp01(a)) * 0.35 : 0;
      this.pelvis.rotation.set(0.08 + 0.06 * dPos, L(-0.3, 0.3, h), 0);
      this.lowerSpine.rotation.set(0.12 + 0.05 * dPos, L(-0.4, 0.48, c), L(0.04, -0.06, c));
      this.upperChest.rotation.set(0.16 + 0.08 * dPos, L(-0.58, 0.7, c), L(0.06, -0.08, c));
      this._focusNeck(0.8, 0.55);
      this.rightArm.shoulder.rotation.set(-1.38 + 0.12 * tl.coil, L(-1.2, 1.36, a), -0.55);
      this.rightArm.forearm.rotation.set(L(-0.75, -0.14, a), 0, 0);
      this.rightArm.hand.rotation.y = w + fanSnap;
      this.weapon.rotation.set(Math.PI * 0.48, 0, -0.35);
      if (twoHand) {
        this.leftArm.shoulder.rotation.set(-1.32 + 0.1 * tl.coil, L(-0.95, 0.85, a), -0.16);
        this.leftArm.forearm.rotation.set(L(-0.85, -0.28, a), 0, 0);
      } else {
        this.leftArm.shoulder.rotation.set(L(-0.5, 0.45, a), -0.35, 0.55);
        this.leftArm.forearm.rotation.set(L(-0.9, -0.5, a), 0, 0);
        this.offhandWeapon.rotation.set(Math.PI * 0.5, 0, 0.3);
      }
      if (counter) sink = 0.04;
      this._strikeSide = 1;
    }

    if (!legsDone) this._applyAttackStance(stance, tl, dt, sink);
  }

  /**
   * Grounded martial stances solved with leg IK:
   *  • Zenkutsu-dachi – long front stance, front knee over the toes, rear leg driving; weight rocks
   *    back during anticipation and surges forward on the strike.
   *  • Kiba-dachi – wide horse stance for cleaves, spins & palm blasts; sinks on impact.
   * The rear foot stays planted in world space during the lunge, then drags in during recovery
   * (yori-ashi); the lead foot lifts into a step while the body travels — no foot sliding.
   */
  _applyAttackStance(stance, tl, dt, sink = 0) {
    const sc = this.palette.scale || 1;
    const fx = Math.sin(this.facingYaw);
    const fz = Math.cos(this.facingYaw);
    const travel = Math.max(
      0,
      ((this.root.position.x - this._atkStartPos.x) * fx + (this.root.position.z - this._atkStartPos.z) * fz) / sc
    );
    const lunge = Math.hypot(this.velocity.x, this.velocity.z);
    const stepTarget = tl.phase === 'recovery' ? 0 : clamp01((lunge - 1.2) / 5);
    this._frontStepLift = damp(this._frontStepLift, stepTarget, 20, dt);
    const dragT = tl.phase === 'recovery' ? smoothstep(0.08, 0.7, tl.p) : 0;
    const dPos = Math.max(0, tl.depth);
    const dNeg = Math.max(0, -tl.depth);
    const A = LEG_ANKLE_Y;

    if (stance === 'kiba') {
      const width = 0.29 + 0.04 * dPos;
      this.pelvis.position.y = 0.845 - 0.05 * dPos - 0.02 * dNeg - sink;
      this.pelvis.position.z = 0.02 * tl.depth;
      const backComp = Math.min(0.28, travel) * (1 - dragT);
      this._solveLegIK(this.leftLeg, -1, -width, A + this._frontStepLift * 0.07, 0.1, 0.24);
      this._solveLegIK(this.rightLeg, 1, width, A + bell(dragT) * 0.035, -0.06 - backComp, 0.24);
    } else {
      const pz = 0.05 * tl.depth;
      this.pelvis.position.y = 0.865 - 0.065 * dPos + 0.01 * dNeg - sink;
      this.pelvis.position.z = pz;
      const frontZ = Math.min(0.42, 0.27 + 0.13 * dPos - 0.05 * dNeg);
      const backZ0 = -0.3 - 0.1 * dPos;
      const backZ = Math.max(pz - 0.52, backZ0 - Math.min(0.4, travel) * (1 - dragT));
      this._solveLegIK(this.leftLeg, -1, -0.17, A + this._frontStepLift * 0.09, frontZ, 0.1);
      this._solveLegIK(this.rightLeg, 1, 0.19, A + bell(dragT) * 0.04, backZ, 0.28);
    }
  }

  _updateStatusVisuals() {
    if (this.hitFlashTimer > 0) {
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0xe02830);
        mat.emissiveIntensity = 1.0;
      }
    } else if (this.attack && this.attack.phase === 'windup' && this.attack.flashType === 'blue') {
      const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 28);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0x0088ff);
        mat.emissiveIntensity = 0.55 * pulse;
      }
      this._statusRingMat.color.setHex(0x0099ff);
      this._statusRingMat.opacity = 0.85 * pulse;
      this._statusRing.scale.setScalar(1.35 + pulse * 0.2);
      this._staggerCrest.visible = false;
      return;
    } else if (this.attack && this.attack.phase === 'windup' && this.attack.flashType === 'red') {
      const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 24);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0xff1a24);
        mat.emissiveIntensity = 0.6 * pulse;
      }
      this._statusRingMat.color.setHex(0xff1a24);
      this._statusRingMat.opacity = 0.88 * pulse;
      this._statusRing.scale.setScalar(1.4 + pulse * 0.25);
      this._staggerCrest.visible = false;
      return;
    } else if (this.isInvulnerable && this.isDodging) {
      const p = this.dodgeTimer / this.dodgeDuration;
      const pulse = Math.sin(p * Math.PI);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(this.palette.iframeGlow);
        mat.emissiveIntensity = 0.55 + pulse * 0.65;
      }
      this._statusRingMat.color.setHex(this.palette.iframeGlow);
      this._statusRingMat.opacity = pulse * 0.82;
      this._statusRing.scale.setScalar(0.85 + p * 0.75);
      this._staggerCrest.visible = false;
      return;
    } else if (this.isStaggered) {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 10);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(this.palette.staggerColor);
        mat.emissiveIntensity = 0.35 + pulse * 0.45;
      }
      this._statusRingMat.color.setHex(this.palette.staggerColor);
      this._statusRingMat.opacity = 0.6 + pulse * 0.35;
      this._statusRing.scale.setScalar(1.25 + pulse * 0.25);

      this._staggerCrest.visible = true;
      this._staggerCrest.rotation.y = this.animTime * 3.5;
      this._staggerCrest.position.y = 1.45 + Math.sin(this.animTime * 6) * 0.08;
      this._staggerCrestMat.opacity = 0.8 + pulse * 0.2;
      return;
    } else {
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    }

    this._statusRingMat.opacity = 0;
    this._staggerCrest.visible = false;
  }

  clampToArena(arenaRadius) {
    const maxR = arenaRadius - this.radius;
    const distSq = this.root.position.x ** 2 + this.root.position.z ** 2;
    if (distSq > maxR * maxR) {
      const dist = Math.sqrt(distSq);
      this.root.position.x = (this.root.position.x / dist) * maxR;
      this.root.position.z = (this.root.position.z / dist) * maxR;
    }
  }

  resolveSeparation(other) {
    const dx = this.root.position.x - other.root.position.x;
    const dz = this.root.position.z - other.root.position.z;
    const minDist = this.radius + other.radius + 0.35;
    const distSq = dx * dx + dz * dz;

    if (distSq < minDist * minDist && distSq > 0.00001) {
      const dist = Math.sqrt(distSq);
      const push = (minDist - dist) * 0.5;
      const nx = dx / dist;
      const nz = dz / dist;
      this.root.position.x += nx * push;
      this.root.position.z += nz * push;
      other.root.position.x -= nx * push;
      other.root.position.z -= nz * push;
    }
  }
}
