import * as THREE from 'three';
import { applyInkOutline } from '../vfx/InkStyle.js';
import { loadOptionalRig } from './ModelLoader.js';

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

const PALETTES = {
  player: {
    ink: 0x08090d,
    inkSecondary: 0x13161e,
    accent: 0xd9262e,
    eyeGlow: 0xff3b42,
    blade: 0x181c24,
    guard: 0xd9262e,
    odachiGuard: 0xdba33b,
    iframeGlow: 0xe62e36,
    staggerColor: 0xe62e36,
    scale: 1.0,
    shoulderHalfWidth: 0.23,
    bladeLength: 1.18,
    maxHp: 100,
    maxPosture: 100,
  },
  boss: {
    ink: 0x07080c,
    inkSecondary: 0x11131b,
    accent: 0xdba33b,
    eyeGlow: 0xffc445,
    blade: 0x151820,
    guard: 0xdba33b,
    iframeGlow: 0xe6b24c,
    staggerColor: 0xd99b26,
    scale: 1.18,
    shoulderHalfWidth: 0.29,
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

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function applySubtleInkRim(material, rimHex = 0x7a8ca6, strength = 0.26) {
  const rimColor = new THREE.Color(rimHex);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uInkRimColor = { value: rimColor };
    shader.uniforms.uInkRimStrength = { value: strength };
    shader.fragmentShader =
      `uniform vec3 uInkRimColor;\nuniform float uInkRimStrength;\n` +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        vec3 inkViewDir = normalize(vViewPosition);
        float inkRim = pow(1.0 - clamp(abs(dot(normalize(normal), inkViewDir)), 0.0, 1.0), 2.8);
        gl_FragColor.rgb += uInkRimColor * inkRim * uInkRimStrength;
        #include <dithering_fragment>
        `
      );
  };
}

// === Shared Sculpted Shadow-Fight-2 Anatomical LatheGeometries ===
function makeLathe(points, segments = 12) {
  const pts = points.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

const ANATOMY_GEO = {
  // Grounded athletic pelvis / hip block (origin at center)
  pelvis: makeLathe([
    [0.08, -0.09],
    [0.145, -0.02],
    [0.135, 0.06],
    [0.105, 0.11],
  ]),
  // Narrow athletic waist / lower abdomen (origin at base y=0)
  lowerSpine: makeLathe([
    [0.102, 0.0],
    [0.092, 0.09],
    [0.108, 0.2],
    [0.128, 0.26],
  ]),
  // Broad V-tapered upper chest / ribcage / lats (origin at base y=0)
  upperChest: makeLathe([
    [0.122, 0.0],
    [0.165, 0.14],
    [0.195, 0.28],
    [0.175, 0.35],
    [0.085, 0.4],
  ]),
  // Sculpted bicep/tricep upper arm (origin at shoulder y=0, extends down to -0.34)
  upperArm: makeLathe([
    [0.044, -0.34],
    [0.052, -0.26],
    [0.068, -0.15],
    [0.072, -0.06],
    [0.058, 0.0],
  ]),
  // Sculpted brachioradialis forearm taper (origin at elbow y=0, extends down to -0.32)
  forearm: makeLathe([
    [0.032, -0.32],
    [0.042, -0.2],
    [0.056, -0.08],
    [0.048, 0.0],
  ]),
  // Athletic quad/hamstring thigh taper (origin at hip y=0, extends down to -0.45)
  thigh: makeLathe([
    [0.056, -0.45],
    [0.072, -0.32],
    [0.096, -0.16],
    [0.092, -0.04],
    [0.076, 0.0],
  ]),
  // Sculpted gastrocnemius calf / shin taper (origin at knee y=0, extends down to -0.45)
  shin: makeLathe([
    [0.036, -0.45],
    [0.044, -0.34],
    [0.072, -0.18],
    [0.064, -0.06],
    [0.054, 0.0],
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
    this.palette = bossConfig
      ? {
          ...basePalette,
          accent: bossConfig.accent,
          eyeGlow: bossConfig.eyeGlow,
          guard: bossConfig.accent,
          staggerColor: bossConfig.accent,
          scale: bossConfig.scale,
          shoulderHalfWidth: bossConfig.shoulderHalfWidth,
          maxHp: bossConfig.maxHp,
          maxPosture: bossConfig.maxPosture,
        }
      : basePalette;

    this.root = new THREE.Group();
    this.root.position.copy(position);
    this.root.scale.setScalar(this.palette.scale);
    this.spawnPosition = position.clone();

    // Weapon state
    this.weaponType =
      role === 'player'
        ? 'twinBlades'
        : bossConfig
          ? bossConfig.weaponArchetype
          : 'odachi';
    this.weaponUpgradeLevel = 0;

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

    // Dodge roll, Sprint-Slide, Cloud-Vault Jump & Shadow-Blink mobility state
    this.isDodging = false;
    this.isSliding = false;
    this.dodgeTimer = 0;
    this.dodgeDuration = 0.44;
    this.iframeDuration = 0.34;
    this.dodgeCooldown = 0;
    this.dodgeSpeed = 13.0;
    this.dodgeDir = new THREE.Vector3(0, 0, 1);
    this.dodgeCounterTimer = 0;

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

    this._iframeMaterials = [];
    this.scarfSegments = [];
    this.sashTails = [];
    this.cloakPanels = [];
    this.ribbons = [];
    this.headgearGroups = {};
    this.mantleGroups = {};
    this.externalRig = null;

    this._buildRig();
    this._tryAttachExternalRig();
  }

  _tryAttachExternalRig() {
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
  }

  _buildBladeMesh({ length, width = 0.056, hiltLength = 0.3, guardColor, inkMat }) {
    const group = new THREE.Group();

    // Wrapped tsuka hilt + diamond-wrap accents + kashira pommel
    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, hiltLength, 8),
      inkMat
    );
    hilt.position.y = -hiltLength * 0.25;
    group.add(hilt);

    const guardMat = new THREE.MeshStandardMaterial({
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

    return { group, baseAnchor, tipAnchor };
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

    return { group, baseAnchor, tipAnchor };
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

    return { group, baseAnchor, tipAnchor };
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

  _buildRig() {
    const p = this.palette;

    // Solid pitch-black sumi-e ink with subtle Fresnel muscle-contour sheen
    const inkMat = new THREE.MeshStandardMaterial({
      color: p.ink,
      roughness: 0.85,
      metalness: 0.08,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applySubtleInkRim(inkMat, 0x8aa0ba, 0.26);

    const inkDarkMat = new THREE.MeshStandardMaterial({
      color: p.inkSecondary,
      roughness: 0.88,
      metalness: 0.06,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applySubtleInkRim(inkDarkMat, 0x7b90ab, 0.2);

    const accentMat = new THREE.MeshStandardMaterial({
      color: p.accent,
      roughness: 0.48,
      metalness: 0.18,
      emissive: p.accent,
      emissiveIntensity: 0.16,
    });
    this.accentMat = accentMat;

    this.bladeMat = new THREE.MeshStandardMaterial({
      color: p.blade,
      roughness: 0.25,
      metalness: 0.72,
      emissive: 0x0c0e14,
      emissiveIntensity: 0.12,
    });

    this._iframeMaterials.push(inkMat, inkDarkMat);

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

    // Obi waist sash + twin trailing waist-sash tails
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.162, 0.11, 12), accentMat);
    sash.position.y = 0.04;
    sash.scale.set(1.12, 1, 0.86);
    sash.castShadow = true;
    this.pelvis.add(sash);

    [-0.12, 0.12].forEach((ox, idx) => {
      const tailPivot = new THREE.Group();
      tailPivot.position.set(ox, 0.02, -0.11);
      const tailMesh = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.46, 0.018), accentMat);
      tailMesh.position.y = -0.23;
      tailPivot.add(tailMesh);
      this.pelvis.add(tailPivot);
      this.sashTails.push({ pivot: tailPivot, side: idx === 0 ? -1 : 1 });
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

    const chestMesh = new THREE.Mesh(ANATOMY_GEO.upperChest, inkMat);
    const chestWidth = this.role === 'boss' ? 1.3 : 1.18;
    chestMesh.scale.set(chestWidth, 1.0, 0.82);
    chestMesh.castShadow = true;
    this.upperChest.add(chestMesh);

    // V-tapered haori lapel collar trim on chest front
    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.34, 0.025), accentMat);
      lapel.position.set(side * 0.075, 0.21, 0.115);
      lapel.rotation.z = side * 0.28;
      this.upperChest.add(lapel);
    });

    // Sculpted deltoid shoulder pauldrons (sode armor plates)
    [-1, 1].forEach((side) => {
      const delt = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), inkMat);
      delt.scale.set(1.18, 0.95, 0.98);
      delt.position.set(side * p.shoulderHalfWidth, 0.31, 0);
      delt.castShadow = true;
      this.upperChest.add(delt);

      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.17), inkDarkMat);
      pauldron.position.set(side * (p.shoulderHalfWidth + 0.04), 0.27, 0);
      pauldron.rotation.z = -side * 0.26;
      pauldron.castShadow = true;
      this.upperChest.add(pauldron);
    });

    // 4. Neck & Head (independent counter-tilt & target tracking)
    this.neck = new THREE.Group();
    this.neck.position.y = 0.38;
    this.upperChest.add(this.neck);

    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.064, 0.12, 8), inkMat);
    neckMesh.position.y = 0.05;
    this.neck.add(neckMesh);

    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 0.09;
    this.neck.add(this.headGroup);

    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), inkMat);
    headMesh.scale.set(0.92, 1.06, 0.98);
    headMesh.position.y = 0.14;
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    const eyeMat = new THREE.MeshBasicMaterial({ color: p.eyeGlow });
    this.eyeMat = eyeMat;
    const eyeSlit = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.025, 0.04), eyeMat);
    eyeSlit.position.set(0, 0.15, 0.145);
    eyeSlit.userData.skipInkOutline = true;
    this.headGroup.add(eyeSlit);

    // === HEADGEAR & FLOWING CLOTH ===
    if (this.role === 'player') {
      // 1. Conical Straw Hat
      const strawHatGroup = new THREE.Group();
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.22, 18), inkMat);
      hat.position.y = 0.29;
      hat.castShadow = true;
      const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.016, 8, 24), accentMat);
      hatRim.rotation.x = Math.PI / 2;
      hatRim.position.y = 0.19;
      const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 8, 16), accentMat);
      hatBand.rotation.x = Math.PI / 2;
      hatBand.position.y = 0.25;
      strawHatGroup.add(hat, hatRim, hatBand);
      this.headGroup.add(strawHatGroup);
      this.headgearGroups.strawHat = strawHatGroup;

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

      // Mantle 1: Multi-segment Flowing Scarf (mounted on upperChest)
      const scarfGroup = new THREE.Group();
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.036, 8, 14), accentMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.36;
      scarfGroup.add(collar);

      let parentNode = scarfGroup;
      for (let s = 0; s < 4; s++) {
        const segPivot = new THREE.Group();
        if (s === 0) segPivot.position.set(0.03, 0.34, -0.14);
        else segPivot.position.set(0, -0.25, 0);
        const width = 0.12 - s * 0.018;
        const segMesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.27, 0.022), accentMat);
        segMesh.position.y = -0.135;
        segMesh.castShadow = true;
        segPivot.add(segMesh);
        parentNode.add(segPivot);
        this.scarfSegments.push(segPivot);
        parentNode = segPivot;
      }
      this.upperChest.add(scarfGroup);
      this.mantleGroups.scarf = scarfGroup;

      // Mantle 2: Twin Shoulder Ribbons
      const ribbonsGroup = new THREE.Group();
      [-0.19, 0.19].forEach((ox) => {
        const rp = new THREE.Group();
        rp.position.set(ox, 0.34, -0.11);
        const rm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.88, 0.018), accentMat);
        rm.position.y = -0.44;
        rm.castShadow = true;
        rp.add(rm);
        ribbonsGroup.add(rp);
        this.ribbons.push(rp);
      });
      ribbonsGroup.visible = false;
      this.upperChest.add(ribbonsGroup);
      this.mantleGroups.ribbons = ribbonsGroup;

      // Mantle 3: Tattered Ronin Cape
      const capeGroup = new THREE.Group();
      [-0.17, 0, 0.17].forEach((ox, idx) => {
        const cp = new THREE.Group();
        cp.position.set(ox, 0.33, -0.14);
        const len = idx === 1 ? 0.98 : 0.84;
        const w = idx === 1 ? 0.19 : 0.13;
        const cm = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.022), inkDarkMat);
        cm.position.y = -len * 0.5;
        cm.castShadow = true;
        cp.add(cm);
        if (idx === 1) {
          const hem = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.08, 0.026), accentMat);
          hem.position.y = -len + 0.04;
          cp.add(hem);
        }
        capeGroup.add(cp);
        this.cloakPanels.push(cp);
      });
      capeGroup.visible = false;
      this.upperChest.add(capeGroup);
      this.mantleGroups.cape = capeGroup;
    } else if (this.bossId === 'vermilion') {
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.022, 8, 16), accentMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.21;
      this.headGroup.add(crown);

      [-0.08, 0.08].forEach((ox) => {
        const rp = new THREE.Group();
        rp.position.set(ox, 0.21, -0.15);
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.98, 0.016), accentMat);
        r.position.y = -0.49;
        r.castShadow = true;
        rp.add(r);
        this.headGroup.add(rp);
        this.ribbons.push(rp);
      });

      [-0.14, 0.14].forEach((ox) => {
        const sp = new THREE.Group();
        sp.position.set(ox, 0.04, -0.11);
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.02), accentMat);
        s.position.y = -0.36;
        sp.add(s);
        this.pelvis.add(sp);
        this.cloakPanels.push(sp);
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

      const backStrip = new THREE.Group();
      backStrip.position.set(0, 0.3, -0.14);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.05, 0.025), inkDarkMat);
      strip.position.y = -0.52;
      backStrip.add(strip);
      this.upperChest.add(backStrip);
      this.cloakPanels.push(backStrip);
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
        const mp = new THREE.Group();
        mp.position.set(ox, 0.34, -0.16);
        const len = idx === 1 || idx === 2 ? 1.25 : 1.02;
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(0.085, len, 0.02),
          idx % 2 === 0 ? inkDarkMat : accentMat
        );
        m.position.y = -len * 0.5;
        mp.add(m);
        this.upperChest.add(mp);
        this.cloakPanels.push(mp);
      });
    } else if (this.bossId === 'kageyama') {
      const cowl = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.44, 10), inkDarkMat);
      cowl.position.set(0, 0.24, -0.04);
      cowl.rotation.x = -0.22;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 8, 16), accentMat);
      trim.position.set(0, 0.14, 0.08);
      this.headGroup.add(cowl, trim);

      [-0.08, 0.08].forEach((ox) => {
        const sp = new THREE.Group();
        sp.position.set(ox, 0.34, -0.14);
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.92, 0.02), accentMat);
        s.position.y = -0.46;
        s.castShadow = true;
        sp.add(s);
        this.upperChest.add(sp);
        this.ribbons.push(sp);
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

      [-0.06, 0.06].forEach((offsetX) => {
        const ribPivot = new THREE.Group();
        ribPivot.position.set(offsetX, 0.19, -0.15);
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.85, 0.016), accentMat);
        rib.position.y = -0.425;
        rib.castShadow = true;
        ribPivot.add(rib);
        this.headGroup.add(ribPivot);
        this.ribbons.push(ribPivot);
      });

      [-0.2, 0, 0.2].forEach((offsetX, idx) => {
        const capePivot = new THREE.Group();
        capePivot.position.set(offsetX, 0.33, -0.15);
        const len = idx === 1 ? 1.08 : 0.92;
        const w = idx === 1 ? 0.21 : 0.14;
        const strip = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.024), inkDarkMat);
        strip.position.y = -len * 0.5;
        strip.castShadow = true;
        capePivot.add(strip);
        if (idx === 1) {
          const hem = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.09, 0.028), accentMat);
          hem.position.y = -len + 0.045;
          capePivot.add(hem);
        }
        this.upperChest.add(capePivot);
        this.cloakPanels.push(capePivot);
      });
    }

    // 5. Sculpted Arms (mounted on upperChest shoulders)
    this.leftArm = this._createArm(-1, p.shoulderHalfWidth, inkMat);
    this.rightArm = this._createArm(1, p.shoulderHalfWidth, inkMat);
    this.upperChest.add(this.leftArm.shoulder, this.rightArm.shoulder);

    // Weapon Mounts on articulated hands
    this.weapon = new THREE.Group();
    this.weapon.position.set(0, -0.04, 0.03);
    this.weapon.rotation.x = Math.PI * 0.44;
    this.rightArm.hand.add(this.weapon);

    this.offhandWeapon = new THREE.Group();
    this.offhandWeapon.position.set(0, -0.04, 0.03);
    this.offhandWeapon.rotation.x = Math.PI * 0.44;
    this.leftArm.hand.add(this.offhandWeapon);

    if (this.role === 'player') {
      this.twinRight = this._buildBladeMesh({
        length: 0.9,
        width: 0.046,
        hiltLength: 0.24,
        guardColor: p.guard,
        inkMat,
      });
      this.weapon.add(this.twinRight.group);

      this.twinLeft = this._buildBladeMesh({
        length: 0.86,
        width: 0.044,
        hiltLength: 0.24,
        guardColor: p.guard,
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

      this.setWeapon('twinBlades', 0);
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
  }

  _createArm(side, shoulderHalfWidth, inkMat) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * shoulderHalfWidth, 0.31, 0);

    const upperArm = new THREE.Mesh(ANATOMY_GEO.upperArm, inkMat);
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const forearm = new THREE.Group();
    forearm.position.y = -0.34;

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), inkMat);
    forearm.add(elbow);

    const foreMesh = new THREE.Mesh(ANATOMY_GEO.forearm, inkMat);
    foreMesh.castShadow = true;
    forearm.add(foreMesh);

    // Forearm bracer (kote) cuff accent
    const bracer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.046, 0.14, 8),
      this.accentMat || inkMat
    );
    bracer.position.y = -0.18;
    forearm.add(bracer);

    // Articulated wrist & gripping hand
    const hand = new THREE.Group();
    hand.position.y = -0.32;
    const fist = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.088, 0.072), inkMat);
    fist.position.y = -0.025;
    fist.castShadow = true;
    hand.add(fist);
    forearm.add(hand);

    shoulder.add(forearm);
    return { shoulder, forearm, hand };
  }

  _createLeg(side, inkMat) {
    const hip = new THREE.Group();
    // Strict martial-arts hip separation (±0.155) preventing inward thigh clipping
    hip.position.set(side * 0.155, -0.04, 0);

    const thigh = new THREE.Mesh(ANATOMY_GEO.thigh, inkMat);
    thigh.castShadow = true;
    hip.add(thigh);

    // Flared pleated hakama trouser sleeve draping upper thigh naturally
    const hakama = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.145, 0.44, 8),
      inkMat
    );
    hakama.scale.set(1.05, 1.0, 1.15);
    hakama.position.y = -0.22;
    hakama.castShadow = true;
    hip.add(hakama);

    const shin = new THREE.Group();
    shin.position.y = -0.45;

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), inkMat);
    shin.add(knee);

    const shinMesh = new THREE.Mesh(ANATOMY_GEO.shin, inkMat);
    shinMesh.castShadow = true;
    shin.add(shinMesh);

    // Tapered kyahan shin-wrap bands
    const wrapMat = this.accentMat || inkMat;
    [-0.14, -0.28].forEach((wy) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.01, 6, 12), wrapMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = wy;
      shin.add(band);
    });

    // Articulated ankle & grounded tabi martial-arts boot
    const foot = new THREE.Group();
    foot.position.y = -0.45;
    const footMesh = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.06, 0.24), inkMat);
    footMesh.position.set(0, -0.015, 0.062);
    footMesh.castShadow = true;
    foot.add(footMesh);
    shin.add(foot);

    hip.add(shin);
    return { hip, shin, foot };
  }

  applyCustomization({
    classId = 'shadowRonin',
    headgear = 'strawHat',
    mantle = 'scarf',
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

    const col = ACCENT_COLORS[accent] || ACCENT_COLORS.crimson;
    this.accentColorHex = col.hex;
    if (this.accentMat) {
      this.accentMat.color.setHex(col.hex);
      this.accentMat.emissive.setHex(col.hex);
    }
    if (this.eyeMat) {
      this.eyeMat.color.setHex(col.eye);
    }
  }

  applyProgression(progressionSystem, preserveRatio = true) {
    if (this.role !== 'player' || !progressionSystem) return;
    this.progModifiers = progressionSystem.getComputedModifiers();
    this._recalculateDerivedStats(!preserveRatio);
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
    const bonusHp = Number.isFinite(pm.bonusHp) ? pm.bonusHp : 0;
    const bonusPosture = Number.isFinite(pm.bonusPosture) ? pm.bonusPosture : 0;
    const bonusRegen = Number.isFinite(pm.bonusPostureRegen) ? pm.bonusPostureRegen : 0;
    const speedMult = Number.isFinite(pm.speedMult) ? pm.speedMult : 1;

    this.maxHp = Math.max(100, Math.round(this.palette.maxHp * (cls.hpMult || 1)) + bonusHp);
    this.maxPosture = Math.max(60, Math.round(this.palette.maxPosture * (cls.postureMult || 1)) + bonusPosture);
    this.postureRegenRate = 14 + bonusRegen;
    this.walkSpeed = 5.3 * (cls.speedMult || 1) * speedMult;
    this.sprintSpeed = 8.8 * (cls.speedMult || 1) * speedMult;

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
    this.offhandBaseAnchor = null;
    this.offhandTipAnchor = null;

    if (this.weaponType === 'odachi') {
      this.odachi.group.visible = true;
      this.bladeBaseAnchor = this.odachi.baseAnchor;
      this.bladeTipAnchor = this.odachi.tipAnchor;
    } else if (this.weaponType === 'lotusSpear') {
      this.playerSpear.group.visible = true;
      this.bladeBaseAnchor = this.playerSpear.baseAnchor;
      this.bladeTipAnchor = this.playerSpear.tipAnchor;
    } else if (this.weaponType === 'ironStaff') {
      this.playerStaff.group.visible = true;
      this.bladeBaseAnchor = this.playerStaff.baseAnchor;
      this.bladeTipAnchor = this.playerStaff.tipAnchor;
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

    return this.weaponType;
  }

  toggleWeapon() {
    return this.setWeapon(this.weaponType === 'twinBlades' ? 'odachi' : 'twinBlades');
  }

  get position() {
    return this.root.position;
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
    this.verticalVel = this.jumpsUsed === 1 ? 10.6 : 9.8;
    if (this.airHeight < 0.05) this.airHeight = 0.06;
    return this.jumpsUsed;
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

    return { startPos, endPos: this.root.position.clone() };
  }

  getBladeBaseWorld(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return this.bladeBaseAnchor.getWorldPosition(target);
  }

  getBladeTipWorld(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true);
    return this.bladeTipAnchor.getWorldPosition(target);
  }

  hasOffhandBlade() {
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

    if (worldDirection && worldDirection.lengthSq() > 0.001) {
      this.dodgeDir.copy(worldDirection).setY(0).normalize();
    } else {
      this.dodgeDir.set(Math.sin(this.facingYaw), 0, Math.cos(this.facingYaw)).normalize();
    }

    this.facingYaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z);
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
        this.dodgeCounterTimer = 0.65;
        const clsCd = this.classModifiers ? this.classModifiers.dodgeCdMult : 1.0;
        const agiCd = this.progModifiers ? this.progModifiers.dodgeCdMult : 1.0;
        this.dodgeCooldown = 0.16 * clsCd * agiCd;
      }
    } else if (this.attack) {
      const atk = this.attack;
      let lunge = 0;

      // Smart Soft-Lock Magnetism Step-In (rotates toward target & stops cleanly at ideal strike distance)
      const st = this.role === 'player' ? this.softLockTarget : null;
      if (st && !st.isDead && (atk.phase === 'windup' || atk.phase === 'active')) {
        const dx = st.position.x - this.root.position.x;
        const dz = st.position.z - this.root.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.05) {
          const desiredYaw = Math.atan2(dx, dz);
          const diff = shortestAngleDiff(this.facingYaw, desiredYaw);
          this.facingYaw += diff * (1 - Math.exp(-18 * dt));
        }

        const targetRadius = st.radius || 0.6;
        const idealDist = this.radius + targetRadius + (atk.isHeavy ? 0.95 : 0.78);
        if (dist > idealDist) {
          const baseLunge =
            atk.phase === 'windup' && atk.timer > atk.windup * 0.35
              ? Math.max(atk.lungeSpeed * 0.85, 8.2)
              : atk.phase === 'active'
                ? Math.max(atk.lungeSpeed * 1.15, 9.4)
                : 0;
          // Clamp step so player never overshoots or clips through the target
          const maxStepSpeed = Math.max(0, (dist - idealDist) / Math.max(dt, 0.016));
          lunge = Math.min(baseLunge, maxStepSpeed);
        }
      } else {
        if (atk.phase === 'windup' && atk.timer > atk.windup * 0.55) {
          lunge = atk.lungeSpeed * 0.55;
        } else if (atk.phase === 'active') {
          lunge = atk.lungeSpeed;
        }
      }

      const fwdX = Math.sin(this.facingYaw);
      const fwdZ = Math.cos(this.facingYaw);
      this.velocity.set(fwdX * lunge, 0, fwdZ * lunge);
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
      this.body.position.y = 0.22 + Math.sin(this.animTime * 3.2) * 0.1;
    }

    this._updateAnimation(dt, sprint);
    this._updateFlowingCloth();
    this._updateExternalRig(dt);
    this._updateStatusVisuals();
  }

  _updateFlowingCloth() {
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const dodgeBoost = this.isDodging ? 0.65 : 0;
    const twistWhip = THREE.MathUtils.clamp(this._yawVel * 0.08 + this.upperChest.rotation.y * 0.35, -0.55, 0.55);

    for (let i = 0; i < this.scarfSegments.length; i++) {
      const seg = this.scarfSegments[i];
      const wave = Math.sin(this.animTime * 6.5 - i * 0.85) * (0.14 + i * 0.05);
      const sideWave = Math.cos(this.animTime * 4.5 - i * 0.7) * 0.12;
      const lift = (i === 0 ? 0.44 : 0.15) + speed * 0.08 + dodgeBoost * 0.38;
      seg.rotation.x = Math.min(1.4, lift + wave);
      seg.rotation.z = sideWave - this.localMoveX * 0.045 - twistWhip * (0.5 + i * 0.2);
    }

    for (let i = 0; i < this.cloakPanels.length; i++) {
      const strip = this.cloakPanels[i];
      strip.rotation.x = 0.24 + Math.sin(this.animTime * 3.8 + i * 1.1) * 0.1 + speed * 0.058;
      strip.rotation.z = (i - 1) * 0.12 + Math.cos(this.animTime * 2.9 + i) * 0.06 - twistWhip * 0.4;
    }

    for (let i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].rotation.x = 0.52 + Math.sin(this.animTime * 5.8 + i * 1.4) * 0.18 + speed * 0.065;
      this.ribbons[i].rotation.z = Math.cos(this.animTime * 3.8 + i * 1.7) * 0.16 - twistWhip * 0.55;
    }

    // Dynamic waist-sash tails reacting to movement, jumps & slash twist
    const airDrag = this.isAirborne ? THREE.MathUtils.clamp(-this.verticalVel * 0.06, -0.4, 0.7) : 0;
    for (let i = 0; i < this.sashTails.length; i++) {
      const st = this.sashTails[i];
      st.pivot.rotation.x =
        0.22 + speed * 0.08 + airDrag + Math.sin(this.animTime * 6.0 + i * 1.5) * 0.14;
      st.pivot.rotation.z =
        st.side * 0.12 - twistWhip * 0.65 + Math.cos(this.animTime * 4.2 + i) * 0.08;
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

  _updateAnimation(dt, sprint) {
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const moveFactor = Math.min(1, speed / this.walkSpeed);
    const sprintFactor = sprint && !this.isGuarding && speed > this.walkSpeed * 0.85 ? 1 : 0;
    const breath = Math.sin(this.animTime * 2.6);
    const lerpT = 1 - Math.exp(-16 * dt);

    // Weapon aura / glint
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

    this.offhandWeapon.rotation.set(Math.PI * 0.44, 0, 0);
    this.rightArm.hand.rotation.set(0, 0, 0);
    this.leftArm.hand.rotation.set(0, 0, 0);

    // 1. Boss Phase 2 Transition
    if (this.isTransitioning) {
      const p = 1 - this.transitionTimer / Math.max(0.01, this.transitionDuration);
      this.pelvis.rotation.set(0, 0, 0);
      if (p < 0.48) {
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.34, lerpT);
        this.lowerSpine.rotation.set(0.32, 0, 0);
        this.upperChest.rotation.set(0.28, 0, 0);
        this.neck.rotation.set(0.25, 0, 0);
        this.rightArm.shoulder.rotation.set(-0.6, 0, -0.4);
        this.leftArm.shoulder.rotation.set(-0.6, 0, 0.4);
      } else {
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, 0.08, lerpT);
        this.lowerSpine.rotation.set(-0.14, 0, 0);
        this.upperChest.rotation.set(-0.22, 0, 0);
        this.neck.rotation.set(-0.2, 0, 0);
        this.rightArm.shoulder.rotation.set(-2.7, 0, -0.35);
        this.rightArm.forearm.rotation.set(-0.2, 0, 0);
        this.leftArm.shoulder.rotation.set(-1.95, 0, 0.55);
        this.bladeMat.emissive.setHex(0xff4a20);
        this.bladeMat.emissiveIntensity = 2.0;
      }
      return;
    }

    // 2. Dead Pose
    if (this.isDead) {
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.78, lerpT);
      this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 1.38, lerpT);
      this.upperChest.rotation.set(0.2, 0, 0);
      return;
    }

    // 3. Staggered Kneel Pose
    if (this.isStaggered) {
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.36, lerpT);
      this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 0.1, lerpT);
      this.pelvis.position.y = 0.94;
      this.pelvis.rotation.set(0, 0.12, 0);
      this.lowerSpine.rotation.set(0.24, 0, 0);
      this.upperChest.rotation.set(0.28 + breath * 0.04, 0.08, 0);
      this.neck.rotation.set(0.35, -0.1, 0);
      this.leftLeg.hip.rotation.set(-1.18, 0, 0);
      this.leftLeg.shin.rotation.x = 1.65;
      this.leftLeg.foot.rotation.x = -0.35;
      this.rightLeg.hip.rotation.set(0.45, 0, 0);
      this.rightLeg.shin.rotation.x = 1.28;
      this.rightLeg.foot.rotation.x = 0.45;
      this.rightArm.shoulder.rotation.set(0.28, 0, -0.35);
      this.rightArm.forearm.rotation.set(-0.2, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.4, 0, 0.25);
      this.leftArm.forearm.rotation.set(-0.7, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.44, 0, 0);
      return;
    }

    // 4. Agile Martial-Arts Sprint-Slide OR Evade Roll
    if (this.isDodging) {
      const p = Math.min(1, this.dodgeTimer / this.dodgeDuration);
      if (this.isSliding) {
        // Low-profile athletic shinobi Sprint-Slide with extended front leg & trailing back leg
        this.body.position.y = -0.36;
        this.body.rotation.x = -0.48;
        this.pelvis.rotation.set(0, -0.18, 0);
        this.lowerSpine.rotation.set(-0.22, 0.12, 0);
        this.upperChest.rotation.set(-0.18, 0.18, 0);
        this.leftLeg.hip.rotation.set(-1.18, 0, -0.14);
        this.leftLeg.shin.rotation.x = 0.25;
        this.rightLeg.hip.rotation.set(0.32, 0, 0.22);
        this.rightLeg.shin.rotation.x = 1.48;
        this.rightArm.shoulder.rotation.set(0.52, 0, -0.45);
        this.leftArm.shoulder.rotation.set(-0.75, 0, 0.35);
      } else {
        this.body.position.y = Math.sin(p * Math.PI) * 0.18;
        this.body.rotation.x = p * Math.PI * 2;
        this.pelvis.rotation.set(0, 0, 0);
        this.lowerSpine.rotation.set(0.3, 0, 0);
        this.upperChest.rotation.set(0.35, 0, 0);
        this.leftLeg.hip.rotation.set(-0.95, 0, -0.12);
        this.leftLeg.shin.rotation.x = 1.45;
        this.rightLeg.hip.rotation.set(-0.72, 0, 0.12);
        this.rightLeg.shin.rotation.x = 1.35;
        this.leftArm.shoulder.rotation.set(-0.85, 0, 0.22);
        this.rightArm.shoulder.rotation.set(-0.65, 0, -0.22);
      }
      return;
    }

    this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 0, lerpT);
    this.body.rotation.y = THREE.MathUtils.lerp(this.body.rotation.y, 0, lerpT);
    const targetBodyY = this.airHeight > 0 ? this.airHeight : 0;
    this.body.position.y = this.airHeight > 0 ? targetBodyY : THREE.MathUtils.lerp(this.body.position.y, 0, lerpT);

    // 4.5. Cloud-Vault Airborne Pose (when jumping without attacking)
    if (this.isAirborne && !this.attack) {
      const rising = this.verticalVel > 0;
      this.pelvis.position.y = 0.9;
      this.pelvis.rotation.set(rising ? 0.12 : 0.22, -0.14, 0);
      this.lowerSpine.rotation.set(0.14, 0.08, 0);
      this.upperChest.rotation.set(0.18, 0.1, 0);
      this.neck.rotation.set(-0.18, 0, 0);
      // Athletic martial jump tuck with strict outward hip separation
      this.leftLeg.hip.rotation.set(-0.92, 0, -0.18);
      this.leftLeg.shin.rotation.x = 1.38;
      this.rightLeg.hip.rotation.set(-0.34, 0, 0.18);
      this.rightLeg.shin.rotation.x = 0.72;
      this.rightArm.shoulder.rotation.set(-0.65, 0.1, -0.58);
      this.rightArm.forearm.rotation.set(-0.6, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.55, -0.1, 0.58);
      this.leftArm.forearm.rotation.set(-0.65, 0, 0);
      return;
    }

    // 5. Kinetic Hitstun Recoil (head snaps back, chest caves inward, arms flare)
    if (this.hitstunTimer > 0) {
      this.pelvis.rotation.set(-0.08, 0.15, 0);
      this.lowerSpine.rotation.set(-0.18, 0.1, -0.08);
      this.upperChest.rotation.set(-0.26, 0.16, -0.12);
      this.neck.rotation.set(-0.42, -0.15, 0);
      this.rightArm.shoulder.rotation.set(-0.18, 0, -0.65);
      this.leftArm.shoulder.rotation.set(-0.22, 0, 0.65);
      return;
    }

    // 6. Active 3-Phase Kinetic-Chain Attack Swing
    if (this.attack) {
      this._animateAttackPose(this.attack);
      return;
    }

    // 7. Crisp Deflect Parry Snap
    if (this.deflectAnimTimer > 0) {
      const dp = this.deflectAnimTimer / 0.22;
      this.pelvis.rotation.set(0, -0.45, 0);
      this.lowerSpine.rotation.set(0.08, 0.22, 0);
      this.upperChest.rotation.set(0.1, 0.35 + dp * 0.35, 0);
      this.neck.rotation.set(0, -0.45, 0);
      this.rightArm.shoulder.rotation.set(-1.35, 0.75 + dp * 0.45, 0.45);
      this.rightArm.forearm.rotation.set(-0.55, 0, 0.25);
      this.weapon.rotation.set(Math.PI * 0.28, 0, 0.45);
      this.leftArm.shoulder.rotation.set(-0.85, -0.35, -0.3);
      return;
    }

    // 8. Fluid Martial-Arts Locomotion & Low Grounded Ready Stance (STRICT OUTWARD KNEE ALIGNMENT!)
    if (speed > 0.18) {
      this.gaitPhase += dt * (6.6 + speed * 1.22);
      const stepSign = Math.sin(this.gaitPhase) >= 0 ? 1 : -1;
      if (stepSign !== this._prevStepSign && this._prevStepSign !== 0 && !this.isAirborne) {
        this._footstepPending = true;
      }
      this._prevStepSign = stepSign;
    }

    const stride = Math.sin(this.gaitPhase) * moveFactor;
    const oppStride = Math.sin(this.gaitPhase + Math.PI) * moveFactor;
    const kneeLiftL = Math.max(0, Math.cos(this.gaitPhase)) * moveFactor;
    const kneeLiftR = Math.max(0, -Math.cos(this.gaitPhase)) * moveFactor;
    const bounce = Math.abs(Math.cos(this.gaitPhase)) * (0.055 + sprintFactor * 0.032) * moveFactor;

    // Low martial-arts ready stance when idle/guarding, weapon-distinct posture heights
    const stanceBlend = 1 - Math.min(1, moveFactor * 1.3);
    const weaponCrouchOffset =
      this.weaponType === 'shadowSickles'
        ? -0.065
        : this.weaponType === 'twinBlades'
          ? -0.04
          : this.weaponType === 'odachi'
            ? -0.02
            : 0;
    const basePelvisY = Math.max(
      0.82,
      (this.isGuarding ? 0.85 : 0.90 + moveFactor * 0.03) + weaponCrouchOffset * stanceBlend
    );
    this.pelvis.position.y = basePelvisY + breath * 0.015 + bounce;

    // Athletic forward lean (~21 deg when sprinting) & corner turning roll
    const weaponLeanBonus =
      this.weaponType === 'shadowSickles'
        ? 0.2 * stanceBlend
        : this.weaponType === 'twinBlades'
          ? 0.12 * stanceBlend
          : 0;
    const forwardLean =
      0.08 +
      weaponLeanBonus +
      sprintFactor * 0.28 +
      (this.localMoveZ / this.sprintSpeed) * (0.14 + sprintFactor * 0.12);
    const sideBank =
      -(this.localMoveX / this.sprintSpeed) * 0.18 -
      THREE.MathUtils.clamp(this._yawVel * 0.04, -0.22, 0.22);

    // Decoupled Pelvis: keep pelvis yaw subtle (±0.22 max) so legs never scissor
    const stanceHipYaw = this.isGuarding ? -0.18 : -0.22 * stanceBlend;
    this.pelvis.rotation.y = THREE.MathUtils.lerp(this.pelvis.rotation.y, stanceHipYaw, lerpT);
    this.pelvis.rotation.x = THREE.MathUtils.lerp(this.pelvis.rotation.x, 0.05 * stanceBlend, lerpT);
    this.pelvis.rotation.z = THREE.MathUtils.lerp(this.pelvis.rotation.z, sideBank * 0.45, lerpT);

    // Lower spine & upper chest counter-rotate to square shoulders toward target
    const chestCounterYaw = -stanceHipYaw * 0.7 - stride * (0.16 + sprintFactor * 0.14);
    this.lowerSpine.rotation.x = THREE.MathUtils.lerp(this.lowerSpine.rotation.x, forwardLean * 0.48, lerpT);
    this.lowerSpine.rotation.y = THREE.MathUtils.lerp(this.lowerSpine.rotation.y, chestCounterYaw * 0.45, lerpT);
    this.lowerSpine.rotation.z = THREE.MathUtils.lerp(this.lowerSpine.rotation.z, sideBank * 0.55, lerpT);

    this.upperChest.rotation.x = THREE.MathUtils.lerp(
      this.upperChest.rotation.x,
      forwardLean * 0.56 + breath * 0.025,
      lerpT
    );
    this.upperChest.rotation.y = THREE.MathUtils.lerp(this.upperChest.rotation.y, chestCounterYaw * 0.55, lerpT);
    this.upperChest.rotation.z = THREE.MathUtils.lerp(this.upperChest.rotation.z, sideBank * 0.35, lerpT);

    const totalTorsoYaw = this.pelvis.rotation.y + this.lowerSpine.rotation.y + this.upperChest.rotation.y;
    this.neck.rotation.y = THREE.MathUtils.lerp(this.neck.rotation.y, -totalTorsoYaw * 0.85, lerpT);
    this.neck.rotation.x = THREE.MathUtils.lerp(this.neck.rotation.x, -forwardLean * 0.65, lerpT);

    // FIXED OUTWARD HIP ALIGNMENT: leftLeg.z NEGATIVE (outward -X), rightLeg.z POSITIVE (outward +X)!
    const legAmp = 0.62 + sprintFactor * 0.38;
    const outwardSpread = 0.07 + (this.isGuarding ? 0.14 : 0.11 * stanceBlend);
    this.leftLeg.hip.rotation.x = -0.28 * stanceBlend + stride * legAmp;
    this.leftLeg.hip.rotation.y = 0;
    this.leftLeg.hip.rotation.z = -outwardSpread;
    this.leftLeg.shin.rotation.x =
      0.38 * stanceBlend + Math.max(0, -stride) * (0.68 + sprintFactor * 0.42) + kneeLiftL * (0.34 + sprintFactor * 0.32);
    this.leftLeg.foot.rotation.x = -0.08 * stanceBlend + Math.max(0, stride) * 0.25;
    this.leftLeg.foot.rotation.y = -0.14 * stanceBlend;

    this.rightLeg.hip.rotation.x = 0.26 * stanceBlend + oppStride * legAmp;
    this.rightLeg.hip.rotation.y = 0;
    this.rightLeg.hip.rotation.z = outwardSpread;
    this.rightLeg.shin.rotation.x =
      0.32 * stanceBlend + Math.max(0, -oppStride) * (0.68 + sprintFactor * 0.42) + kneeLiftR * (0.34 + sprintFactor * 0.32);
    this.rightLeg.foot.rotation.x = 0.16 * stanceBlend + Math.max(0, oppStride) * 0.25;
    this.rightLeg.foot.rotation.y = 0.14 * stanceBlend;

    // Shinobi / Samurai Sprint Arms: weapon trailed cleanly low-behind when sprinting fast!
    if (sprintFactor > 0.5 && !this.isGuarding) {
      this.rightArm.shoulder.rotation.set(0.58 + oppStride * 0.32, -0.12, -0.28);
      this.rightArm.forearm.rotation.set(-0.42, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.62, 0, 0.12);

      this.leftArm.shoulder.rotation.set(
        this.hasOffhandBlade() ? 0.52 + stride * 0.32 : -0.45 + stride * 0.65,
        0.1,
        0.28
      );
      this.leftArm.forearm.rotation.set(this.hasOffhandBlade() ? -0.45 : -0.95, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.62, 0, -0.12);
      return;
    }

    // Weapon-specific Guard & Ready Stances
    if (this.isGuarding) {
      this.rightArm.shoulder.rotation.set(-1.12, 0.42, 0.58);
      this.rightArm.forearm.rotation.set(-0.98, 0, 0.42);
      this.weapon.rotation.set(Math.PI * 0.18, 0, 0.62);

      this.leftArm.shoulder.rotation.set(-0.98, -0.35, -0.35);
      this.leftArm.forearm.rotation.set(-1.12, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.22, 0, -0.58);
    } else if (this.weaponType === 'odachi') {
      // Heavy Odachi: Two-handed over-shoulder / low-drag guard
      this.rightArm.shoulder.rotation.set(-1.05 + oppStride * 0.18 + breath * 0.03, 0.36, -0.26);
      this.rightArm.forearm.rotation.set(-0.98 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.22, 0, 0.24);

      this.leftArm.shoulder.rotation.set(-0.88 + stride * 0.14, -0.62, 0.42);
      this.leftArm.forearm.rotation.set(-1.04, 0, 0);
    } else if (this.weaponType === 'lotusSpear' || this.weaponType === 'spear') {
      // Crimson Lotus Spear: Long forward-extended one-handed guard with rear counter-balance arm
      this.rightArm.shoulder.rotation.set(-0.62 + oppStride * 0.18, 0.16, -0.18);
      this.rightArm.forearm.rotation.set(-0.48 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.49, 0, 0.06);

      this.leftArm.shoulder.rotation.set(0.42 + stride * 0.16, -0.35, 0.46);
      this.leftArm.forearm.rotation.set(-0.28, 0, 0);
    } else if (this.weaponType === 'ironStaff' || this.weaponType === 'staff') {
      // Mountain Iron Staff: Wide-grip martial arts center guard
      this.rightArm.shoulder.rotation.set(-0.72 + oppStride * 0.16, 0.34, -0.38);
      this.rightArm.forearm.rotation.set(-0.95 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.24, 0, 0.44);

      this.leftArm.shoulder.rotation.set(-0.98 + stride * 0.16, -0.52, 0.44);
      this.leftArm.forearm.rotation.set(-0.92, 0, 0);
    } else if (this.weaponType === 'shadowSickles' || this.weaponType === 'sickles') {
      // Shadow Twin Sickles: Predatory forward-leaning assassin crouch with hooked blades
      this.rightArm.shoulder.rotation.set(-0.78 + oppStride * 0.36 + breath * 0.04, 0.28, -0.42);
      this.rightArm.forearm.rotation.set(-1.08 + breath * 0.03, 0, 0.22);
      this.weapon.rotation.set(Math.PI * 0.54, 0, -0.25);

      this.leftArm.shoulder.rotation.set(-0.68 + stride * 0.38 - breath * 0.04, -0.28, 0.45);
      this.leftArm.forearm.rotation.set(-1.12, 0, -0.22);
      this.offhandWeapon.rotation.set(Math.PI * 0.56, 0, 0.25);
    } else {
      // Twin Ink Blades: Low crouched reverse-grip agile stance
      this.rightArm.shoulder.rotation.set(-0.34 + oppStride * 0.32 + breath * 0.03, 0.16, -0.34);
      this.rightArm.forearm.rotation.set(-0.72 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.62, 0, 0.18);

      this.leftArm.shoulder.rotation.set(-0.46 + stride * 0.34 - breath * 0.03, -0.18, 0.36);
      this.leftArm.forearm.rotation.set(-0.78, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.6, 0, -0.18);
    }
  }

  /**
   * 3-Phase Shadow-Fight-2 Kinetic Chain:
   * Windup Coil (back-leg weight + wrist lag) -> Explosive Cubic-Out Snap (hip leads chest leads arm)
   * -> Follow-Through & Grounded Recovery.
   */
  _animateAttackPose(atk) {
    let hipT = 0;
    let chestT = 0;
    let armT = 0;
    let wristLag = 0;
    let lungeDepth = 0;

    if (atk.phase === 'windup') {
      const p = atk.timer / Math.max(0.01, atk.windup);
      const coil = Math.sin(p * Math.PI * 0.5);
      hipT = -0.35 * coil;
      chestT = -0.5 * coil;
      armT = -0.62 * coil;
      wristLag = -0.38 * coil;
      lungeDepth = -0.22 * coil; // Weight shifts onto back leg!

      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x0099ff);
        this.bladeMat.emissiveIntensity = 1.4 + p * 1.6;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff1a24);
        this.bladeMat.emissiveIntensity = 1.5 + p * 1.7;
      } else {
        const glintColor = this.role === 'boss' ? 0xe6a82e : 0xe62e36;
        this.bladeMat.emissive.setHex(glintColor);
        this.bladeMat.emissiveIntensity = 0.55 + p * 0.9;
      }
    } else if (atk.phase === 'active') {
      const p = (atk.timer - atk.windup) / Math.max(0.01, atk.activeEnd - atk.windup);
      // Hip snaps first, chest follows a split-second later, arm whips through last!
      hipT = THREE.MathUtils.lerp(-0.35, 1.0, easeOutCubic(Math.min(1, p * 1.4)));
      chestT = THREE.MathUtils.lerp(-0.5, 1.08, easeOutCubic(Math.min(1, p * 1.18)));
      armT = THREE.MathUtils.lerp(-0.62, 1.12, easeOutCubic(Math.min(1, p * 1.05)));
      wristLag = THREE.MathUtils.lerp(-0.32, 0.24, easeOutCubic(p));
      lungeDepth = easeOutCubic(p);

      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x0099ff);
        this.bladeMat.emissiveIntensity = 1.8;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff1a24);
        this.bladeMat.emissiveIntensity = 1.9;
      }
    } else {
      // Follow-through absorb & settle
      const p = (atk.timer - atk.activeEnd) / Math.max(0.01, atk.duration - atk.activeEnd);
      const settle = easeOutCubic(p);
      hipT = THREE.MathUtils.lerp(1.0, 0.35, settle);
      chestT = THREE.MathUtils.lerp(1.08, 0.32, settle);
      armT = THREE.MathUtils.lerp(1.12, 0.3, settle);
      wristLag = THREE.MathUtils.lerp(0.24, 0, settle);
      lungeDepth = THREE.MathUtils.lerp(1.0, 0.25, settle);
    }

    const nHip = (hipT + 0.5) / 1.5;
    const nChest = (chestT + 0.6) / 1.7;
    const nArm = (armT + 0.65) / 1.8;

    // AUTHENTIC MARTIAL-ARTS FOOTWORK (ZERO CROSSED LEGS!):
    // Wide Shiko-dachi / Kiba-dachi horse stance on heavy cleaves & spins;
    // Zenkutsu-dachi front lunge stance on cuts, thrusts, sprint-slashes & dodge-counters!
    const isWideStance =
      atk.style === 'heavyCleave' ||
      atk.style === 'redKiller' ||
      atk.style === 'heavySpin' ||
      atk.style === 'twinCross';

    if (atk.style === 'aerialPlunge') {
      // Diving downward ink-slam pose
      this.pelvis.position.y = 0.88;
      this.pelvis.rotation.set(0.32, 0, 0);
      this.lowerSpine.rotation.set(0.28, 0, 0);
      this.upperChest.rotation.set(0.36, 0, 0);
      this.neck.rotation.set(-0.28, 0, 0);
      this.leftLeg.hip.rotation.set(-0.85, 0, -0.22);
      this.leftLeg.shin.rotation.x = 1.25;
      this.rightLeg.hip.rotation.set(0.18, 0, 0.22);
      this.rightLeg.shin.rotation.x = 0.82;
      this.rightArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.85, -0.35, nArm), 0.1, -0.12);
      this.rightArm.forearm.rotation.set(-0.22, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0);
      this.leftArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.6, -0.35, nArm), -0.12, 0.14);
      this.leftArm.forearm.rotation.set(-0.25, 0, 0);
      return;
    }

    if (isWideStance) {
      // Shiko-dachi / Kiba-dachi: wide planted horse stance (leftLeg.z = -0.24, rightLeg.z = +0.24)
      this.pelvis.position.y = Math.max(0.79, 0.86 - Math.max(0, lungeDepth) * 0.07);
      this.leftLeg.hip.rotation.set(-0.36 - Math.max(0, lungeDepth) * 0.16, 0, -0.24);
      this.leftLeg.shin.rotation.x = 0.62 + Math.max(0, lungeDepth) * 0.22;
      this.leftLeg.foot.rotation.set(-0.18, -0.22, 0);
      this.rightLeg.hip.rotation.set(-0.32 - Math.max(0, lungeDepth) * 0.14, 0, 0.24);
      this.rightLeg.shin.rotation.x = 0.58 + Math.max(0, lungeDepth) * 0.2;
      this.rightLeg.foot.rotation.set(-0.18, 0.22, 0);
    } else {
      // Zenkutsu-dachi (Front Lunge Stance): front knee bent forward-outward, back leg planted straight behind!
      this.pelvis.position.y = Math.max(0.79, 0.87 - Math.max(0, lungeDepth) * 0.08);
      this.leftLeg.hip.rotation.set(-0.34 - Math.max(0, lungeDepth) * 0.44, 0, -0.15);
      this.leftLeg.shin.rotation.x = 0.48 + Math.max(0, lungeDepth) * 0.52;
      this.leftLeg.foot.rotation.set(-0.14, -0.1, 0);
      this.rightLeg.hip.rotation.set(0.28 + Math.max(0, lungeDepth) * 0.38, 0, 0.15);
      this.rightLeg.shin.rotation.x = 0.16 + Math.max(0, -lungeDepth) * 0.35;
      this.rightLeg.foot.rotation.set(0.22 + Math.max(0, lungeDepth) * 0.22, 0.12, 0);
    }

    if (atk.style === 'slashRightToLeft' || atk.style === 'dodgeCounter') {
      // Decoupled pelvis (±0.22) + dramatic upper-spine whip!
      this.pelvis.rotation.set(0.08, THREE.MathUtils.lerp(-0.22, 0.22, nHip), 0);
      this.lowerSpine.rotation.set(0.12, THREE.MathUtils.lerp(-0.38, 0.46, nChest), 0);
      this.upperChest.rotation.set(0.18, THREE.MathUtils.lerp(-0.52, 0.64, nChest), 0);
      this.neck.rotation.set(-0.14, -(this.pelvis.rotation.y + this.upperChest.rotation.y) * 0.72, 0);

      this.rightArm.shoulder.rotation.set(-1.38, THREE.MathUtils.lerp(-1.2, 1.36, nArm), -0.55);
      this.rightArm.forearm.rotation.set(-0.22, 0, 0);
      this.rightArm.hand.rotation.y = wristLag;
      this.weapon.rotation.set(Math.PI * 0.48, 0, -0.35);

      this.leftArm.shoulder.rotation.set(THREE.MathUtils.lerp(-0.5, 0.45, nArm), -0.35, 0.55);
      this.leftArm.forearm.rotation.set(-0.55, 0, 0);
    } else if (atk.style === 'slashLeftToRight' || atk.style === 'sprintSlash') {
      this.pelvis.rotation.set(0.1, THREE.MathUtils.lerp(0.22, -0.22, nHip), 0);
      this.lowerSpine.rotation.set(0.16, THREE.MathUtils.lerp(0.38, -0.44, nChest), 0);
      this.upperChest.rotation.set(
        atk.style === 'sprintSlash' ? 0.34 : 0.16,
        THREE.MathUtils.lerp(0.48, -0.6, nChest),
        0
      );
      this.neck.rotation.set(-0.16, -(this.pelvis.rotation.y + this.upperChest.rotation.y) * 0.72, 0);

      this.rightArm.shoulder.rotation.set(-1.26, THREE.MathUtils.lerp(1.28, -1.18, nArm), 0.35);
      this.rightArm.forearm.rotation.set(-0.24, 0, 0);
      this.rightArm.hand.rotation.y = -wristLag;
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.45);

      this.leftArm.shoulder.rotation.set(-1.2, THREE.MathUtils.lerp(-0.95, 1.15, nArm), 0.45);
      this.leftArm.forearm.rotation.set(-0.25, 0, 0);
    } else if (atk.style === 'twinCross') {
      this.pelvis.rotation.set(0.14, 0, 0);
      this.lowerSpine.rotation.set(0.16, 0, 0);
      this.upperChest.rotation.set(0.22, 0, 0);
      this.neck.rotation.set(-0.22, 0, 0);

      this.rightArm.shoulder.rotation.set(-1.38, THREE.MathUtils.lerp(0.95, -1.15, nArm), -0.35);
      this.rightArm.forearm.rotation.set(-0.18, 0, 0);
      this.leftArm.shoulder.rotation.set(-1.38, THREE.MathUtils.lerp(-0.95, 1.15, nArm), 0.35);
      this.leftArm.forearm.rotation.set(-0.18, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.25);
      this.offhandWeapon.rotation.set(Math.PI * 0.48, 0, -0.25);
    } else if (atk.style === 'spinFinisher' || atk.style === 'heavySpin' || atk.style === 'blueBrutal') {
      this.body.rotation.y = Math.max(0, nChest) * Math.PI * 2;
      this.pelvis.rotation.set(0.12, 0.14, 0);
      this.lowerSpine.rotation.set(0.16, 0.18, 0);
      this.upperChest.rotation.set(0.22, 0.32, 0);
      this.neck.rotation.set(-0.15, -0.25, 0);

      this.rightArm.shoulder.rotation.set(-1.45, 0.4, -0.98);
      this.rightArm.forearm.rotation.set(-0.15, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.35, -0.4, 0.98);
      this.leftArm.forearm.rotation.set(-0.15, 0, 0);
    } else if (atk.style === 'heavyCleave' || atk.style === 'redKiller') {
      this.pelvis.rotation.set(THREE.MathUtils.lerp(-0.12, 0.2, nHip), 0, 0);
      this.lowerSpine.rotation.set(THREE.MathUtils.lerp(-0.18, 0.28, nChest), 0, 0);
      this.upperChest.rotation.set(THREE.MathUtils.lerp(-0.24, 0.38, nChest), 0.12, 0);
      this.neck.rotation.set(THREE.MathUtils.lerp(0.18, -0.26, nChest), 0, 0);

      this.rightArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.95, -0.25, nArm), 0.1, -0.15);
      this.rightArm.forearm.rotation.set(THREE.MathUtils.lerp(-0.55, -0.12, nArm), 0, 0);
      this.rightArm.hand.rotation.x = wristLag;
      this.weapon.rotation.set(Math.PI * 0.46, 0, 0);
      this.leftArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.65, -0.28, nArm), -0.2, 0.15);
      this.leftArm.forearm.rotation.set(-0.35, 0, 0);
    } else if (atk.style === 'switchStrike') {
      this.pelvis.rotation.set(0.1, THREE.MathUtils.lerp(-0.22, 0.22, nHip), 0);
      this.lowerSpine.rotation.set(0.14, THREE.MathUtils.lerp(-0.4, 0.5, nChest), 0);
      this.upperChest.rotation.set(0.18, THREE.MathUtils.lerp(-0.5, 0.62, nChest), 0);
      this.rightArm.shoulder.rotation.set(-1.42, THREE.MathUtils.lerp(-1.25, 1.4, nArm), -0.4);
      this.rightArm.forearm.rotation.set(-0.18, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.1, THREE.MathUtils.lerp(0.8, -0.8, nArm), 0.5);
    } else if (atk.style === 'execution') {
      this.pelvis.rotation.set(0.16, THREE.MathUtils.lerp(-0.2, 0.2, nHip), 0);
      this.lowerSpine.rotation.set(0.18, THREE.MathUtils.lerp(-0.3, 0.38, nChest), 0);
      this.upperChest.rotation.set(0.24, THREE.MathUtils.lerp(-0.4, 0.52, nChest), 0);
      this.neck.rotation.set(-0.22, -(this.pelvis.rotation.y + this.upperChest.rotation.y) * 0.7, 0);
      this.rightArm.shoulder.rotation.set(-1.52, THREE.MathUtils.lerp(-0.35, 0.85, nArm), -0.25);
      this.rightArm.forearm.rotation.set(THREE.MathUtils.lerp(-1.1, -0.06, nArm), 0, 0);
      this.weapon.rotation.set(Math.PI * 0.52, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.65, -0.35, 0.58);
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
