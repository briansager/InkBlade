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
    ink: 0x090a0e,
    inkSecondary: 0x14171f,
    accent: 0xd9262e, // Vivid crimson scarf & hat trim
    eyeGlow: 0xff3b42,
    blade: 0x181c24,
    bladeEdge: 0xd9262e,
    guard: 0xd9262e,
    odachiGuard: 0xdba33b,
    iframeGlow: 0xe62e36,
    staggerColor: 0xe62e36,
    scale: 1.0,
    shoulderHalfWidth: 0.21,
    bladeLength: 1.18,
    maxHp: 100,
    maxPosture: 100,
  },
  boss: {
    ink: 0x07080c,
    inkSecondary: 0x12141c,
    accent: 0xdba33b, // Antique imperial gold headband & ribbons
    eyeGlow: 0xffc445,
    blade: 0x151820,
    bladeEdge: 0xdba33b,
    guard: 0xdba33b,
    iframeGlow: 0xe6b24c,
    staggerColor: 0xd99b26,
    scale: 1.18,
    shoulderHalfWidth: 0.28,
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

function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(10, 12, 16, 0.48)');
  g.addColorStop(0.55, 'rgba(10, 12, 16, 0.18)');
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

    // Combat stats (HP & Sha-Chi Posture)
    this.classId = 'shadowRonin';
    this.classModifiers = { ...CHARACTER_CLASSES.shadowRonin };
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
    this.heavyChargeProgress = 0;
    this.isDead = false;

    // Active attack state (populated by CombatSystem)
    this.attack = null;

    // Physics & locomotion state
    this.velocity = new THREE.Vector3();
    this.facingYaw = 0;
    this.walkSpeed = role === 'player' ? 5.3 : 4.5;
    this.sprintSpeed = role === 'player' ? 8.8 : 7.5;
    this.radius = role === 'player' ? 0.55 : 0.65;

    // Dodge roll & invulnerability state
    this.isDodging = false;
    this.dodgeTimer = 0;
    this.dodgeDuration = 0.44;
    this.iframeDuration = 0.34;
    this.dodgeCooldown = 0;
    this.dodgeSpeed = 13.0;
    this.dodgeDir = new THREE.Vector3(0, 0, 1);

    // Animation state
    this.animTime = role === 'boss' ? 1.7 : 0;
    this.gaitPhase = 0;
    this.localMoveX = 0;
    this.localMoveZ = 0;

    this._iframeMaterials = [];
    this.scarfSegments = [];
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
    this.heavyChargeProgress = 0;
    this.isDead = false;
    this.attack = null;
    this.isDodging = false;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.velocity.set(0, 0, 0);
    this.facingYaw = this.role === 'player' ? Math.PI : 0;
    if (this.role === 'player') {
      this.setWeapon('twinBlades');
    }
  }

  _buildBladeMesh({ length, width = 0.056, hiltLength = 0.3, guardColor, inkMat }) {
    const group = new THREE.Group();

    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.025, hiltLength, 8),
      inkMat
    );
    hilt.position.y = -hiltLength * 0.25;
    group.add(hilt);

    const guardMat = new THREE.MeshStandardMaterial({
      color: guardColor,
      roughness: 0.38,
      metalness: 0.45,
    });
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.026, 10), guardMat);
    tsuba.position.y = hiltLength * 0.28;
    group.add(tsuba);

    const bladeStart = hiltLength * 0.28 + 0.02;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.024, length, width), this.bladeMat);
    blade.position.y = bladeStart + length * 0.5;
    blade.castShadow = true;
    blade.userData.skipInkOutline = true;
    group.add(blade);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(width * 0.56, 0.18, 4), this.bladeMat);
    tip.position.y = bladeStart + length + 0.09;
    tip.userData.skipInkOutline = true;
    group.add(tip);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, bladeStart + 0.04, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, bladeStart + length + 0.16, 0);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  _buildSpearMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 1.95, 8), inkMat);
    shaft.position.y = 0.72;
    shaft.castShadow = true;
    group.add(shaft);

    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.24, 8), accentMat);
    tassel.position.y = 1.62;
    tassel.rotation.x = Math.PI;
    group.add(tassel);

    const spearhead = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.42, 4), this.bladeMat);
    spearhead.position.y = 1.92;
    spearhead.castShadow = true;
    spearhead.userData.skipInkOutline = true;
    group.add(spearhead);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 1.45, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 2.15, 0);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  _buildStaffMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 2.15, 8), inkMat);
    shaft.position.y = 0.65;
    shaft.castShadow = true;
    group.add(shaft);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.22, 8), accentMat);
    capTop.position.y = 1.68;
    capTop.userData.skipInkOutline = true;
    const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.22, 8), accentMat);
    capBot.position.y = -0.38;
    group.add(capTop, capBot);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.85, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 1.8, 0);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  _buildSickleMesh({ accentMat, inkMat }) {
    const group = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.52, 8), inkMat);
    handle.position.y = 0.16;
    handle.castShadow = true;
    group.add(handle);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.06, 8), accentMat);
    collar.position.y = 0.42;
    group.add(collar);

    // Curved sickle hook blade
    const hook1 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.06, 0.44), this.bladeMat);
    hook1.position.set(0, 0.44, 0.2);
    hook1.rotation.x = 0.22;
    hook1.userData.skipInkOutline = true;
    const hookTip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.22, 4), this.bladeMat);
    hookTip.position.set(0, 0.36, 0.44);
    hookTip.rotation.x = Math.PI * 0.72;
    hookTip.userData.skipInkOutline = true;
    group.add(hook1, hookTip);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, 0.38, 0.05);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, 0.38, 0.52);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  _buildRig() {
    const p = this.palette;

    // Razor-sharp pitch-black sumi-e ink material
    const inkMat = new THREE.MeshStandardMaterial({
      color: p.ink,
      roughness: 0.92,
      metalness: 0.04,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });

    const inkDarkMat = new THREE.MeshStandardMaterial({
      color: p.inkSecondary,
      roughness: 0.88,
      metalness: 0.05,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });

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

    // Soft grounded contact shadow beneath stickman feet
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 1.45),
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

    // Body pivot
    this.body = new THREE.Group();
    this.root.add(this.body);

    // Pelvis (sleek ink joint)
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 0.96;
    this.body.add(this.pelvis);

    const pelvisBall = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), inkMat);
    pelvisBall.castShadow = true;
    this.pelvis.add(pelvisBall);

    // Minimalist waist sash accent
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.12, 0.09, 10), accentMat);
    sash.position.y = 0.05;
    sash.castShadow = true;
    this.pelvis.add(sash);

    // Torso (tapered ink-brush stickman spine + expressive shoulder crossbar)
    this.torso = new THREE.Group();
    this.torso.position.y = 0.08;
    this.pelvis.add(this.torso);

    const torsoTopR = this.role === 'boss' ? 0.125 : 0.095;
    const torsoBotR = this.role === 'boss' ? 0.085 : 0.07;
    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(torsoTopR, torsoBotR, 0.6, 10),
      inkMat
    );
    spine.position.y = 0.3;
    spine.castShadow = true;
    this.torso.add(spine);

    // Expressive shoulder crossbar
    const shoulderBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.058, p.shoulderHalfWidth * 1.75, 6, 10),
      inkMat
    );
    shoulderBar.rotation.z = Math.PI / 2;
    shoulderBar.position.y = 0.56;
    shoulderBar.castShadow = true;
    this.torso.add(shoulderBar);

    // Head (clean spherical ink-brush head + minimalist glowing eye slit)
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 0.64;
    this.torso.add(this.headGroup);

    const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 14), inkMat);
    headMesh.position.y = 0.16;
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    const eyeMat = new THREE.MeshBasicMaterial({ color: p.eyeGlow });
    this.eyeMat = eyeMat;
    const eyeSlit = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.04), eyeMat);
    eyeSlit.position.set(0, 0.165, 0.155);
    eyeSlit.userData.skipInkOutline = true;
    this.headGroup.add(eyeSlit);

    if (this.role === 'player') {
      // === 4 Headgear Options ===
      // 1. Conical Straw Hat
      const strawHatGroup = new THREE.Group();
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.22, 18), inkMat);
      hat.position.y = 0.31;
      hat.castShadow = true;
      const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.016, 8, 24), accentMat);
      hatRim.rotation.x = Math.PI / 2;
      hatRim.position.y = 0.21;
      const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 8, 16), accentMat);
      hatBand.rotation.x = Math.PI / 2;
      hatBand.position.y = 0.27;
      strawHatGroup.add(hat, hatRim, hatBand);
      this.headGroup.add(strawHatGroup);
      this.headgearGroups.strawHat = strawHatGroup;

      // 2. Ronin Topknot
      const topknotGroup = new THREE.Group();
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), inkMat);
      bun.position.set(0, 0.35, -0.04);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), accentMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(0, 0.35, -0.04);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.018, 8, 16), accentMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = 0.22;
      topknotGroup.add(bun, pin, band);
      topknotGroup.visible = false;
      this.headGroup.add(topknotGroup);
      this.headgearGroups.topknot = topknotGroup;

      // 3. Oni Half-Mask
      const oniGroup = new THREE.Group();
      const mask = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.14), accentMat);
      mask.position.set(0, 0.1, 0.13);
      const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 5), accentMat);
      hornL.position.set(-0.1, 0.34, 0.08);
      hornL.rotation.set(0.25, 0, 0.32);
      const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.18, 5), accentMat);
      hornR.position.set(0.1, 0.34, 0.08);
      hornR.rotation.set(0.25, 0, -0.32);
      oniGroup.add(mask, hornL, hornR);
      oniGroup.visible = false;
      this.headGroup.add(oniGroup);
      this.headgearGroups.oniMask = oniGroup;

      // 4. Traveler Hood
      const hoodGroup = new THREE.Group();
      const cowl = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.42, 10), inkDarkMat);
      cowl.position.set(0, 0.26, -0.04);
      cowl.rotation.x = -0.22;
      const hoodTrim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.02, 8, 16), accentMat);
      hoodTrim.position.set(0, 0.16, 0.08);
      hoodGroup.add(cowl, hoodTrim);
      hoodGroup.visible = false;
      this.headGroup.add(hoodGroup);
      this.headgearGroups.hood = hoodGroup;

      // === 3 Scarf / Mantle Options ===
      // 1. Long Flowing Scarf
      const scarfGroup = new THREE.Group();
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.036, 8, 14), accentMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 0.6;
      scarfGroup.add(collar);

      let parentNode = scarfGroup;
      for (let s = 0; s < 4; s++) {
        const segPivot = new THREE.Group();
        if (s === 0) segPivot.position.set(0.03, 0.58, -0.12);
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
      this.torso.add(scarfGroup);
      this.mantleGroups.scarf = scarfGroup;

      // 2. Twin Shoulder Ribbons
      const ribbonsGroup = new THREE.Group();
      [-0.17, 0.17].forEach((ox) => {
        const rp = new THREE.Group();
        rp.position.set(ox, 0.58, -0.08);
        const rm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.88, 0.018), accentMat);
        rm.position.y = -0.44;
        rm.castShadow = true;
        rp.add(rm);
        ribbonsGroup.add(rp);
        this.ribbons.push(rp);
      });
      ribbonsGroup.visible = false;
      this.torso.add(ribbonsGroup);
      this.mantleGroups.ribbons = ribbonsGroup;

      // 3. Tattered Ronin Cape
      const capeGroup = new THREE.Group();
      [-0.16, 0, 0.16].forEach((ox, idx) => {
        const cp = new THREE.Group();
        cp.position.set(ox, 0.56, -0.11);
        const len = idx === 1 ? 0.96 : 0.82;
        const w = idx === 1 ? 0.18 : 0.12;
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
      this.torso.add(capeGroup);
      this.mantleGroups.cape = capeGroup;
    } else if (this.bossId === 'vermilion') {
      // Lady Vermilion: Twin vermilion-gold hair ribbons + flowing waist sash
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 16), accentMat);
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.23;
      this.headGroup.add(crown);

      [-0.08, 0.08].forEach((ox) => {
        const rp = new THREE.Group();
        rp.position.set(ox, 0.23, -0.15);
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.98, 0.016), accentMat);
        r.position.y = -0.49;
        r.castShadow = true;
        rp.add(r);
        this.headGroup.add(rp);
        this.ribbons.push(rp);
      });

      // Flowing twin waist sash tails
      [-0.14, 0.14].forEach((ox) => {
        const sp = new THREE.Group();
        sp.position.set(ox, 0.04, -0.1);
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.02), accentMat);
        s.position.y = -0.36;
        sp.add(s);
        this.pelvis.add(sp);
        this.cloakPanels.push(sp);
      });
    } else if (this.bossId === 'zenko') {
      // Master Zenkō: Conical sage hat + floating prayer-bead necklace
      const sageHat = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.26, 18), inkMat);
      sageHat.position.y = 0.32;
      sageHat.castShadow = true;
      const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.02, 8, 24), accentMat);
      hatTrim.rotation.x = Math.PI / 2;
      hatTrim.position.y = 0.2;
      this.headGroup.add(sageHat, hatTrim);

      // Prayer-bead necklace (10 beads around collar)
      const beadGeo = new THREE.SphereGeometry(0.046, 8, 8);
      for (let b = 0; b < 10; b++) {
        const ba = (b / 10) * Math.PI * 2;
        const bead = new THREE.Mesh(beadGeo, b % 2 === 0 ? accentMat : inkDarkMat);
        bead.position.set(Math.cos(ba) * 0.22, 0.56, Math.sin(ba) * 0.16);
        this.torso.add(bead);
      }

      // Single stoic hermit back robe strip
      const backStrip = new THREE.Group();
      backStrip.position.set(0, 0.52, -0.12);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.05, 0.025), inkDarkMat);
      strip.position.y = -0.52;
      backStrip.add(strip);
      this.torso.add(backStrip);
      this.cloakPanels.push(backStrip);
    } else if (this.bossId === 'kageyama') {
      // Kageyama: Lithe hooded assassin + twin tattered cobalt scarf tails
      const cowl = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.44, 10), inkDarkMat);
      cowl.position.set(0, 0.26, -0.04);
      cowl.rotation.x = -0.22;
      const trim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 8, 16), accentMat);
      trim.position.set(0, 0.16, 0.08);
      this.headGroup.add(cowl, trim);

      [-0.08, 0.08].forEach((ox) => {
        const sp = new THREE.Group();
        sp.position.set(ox, 0.56, -0.12);
        const s = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.92, 0.02), accentMat);
        s.position.y = -0.46;
        s.castShadow = true;
        sp.add(s);
        this.torso.add(sp);
        this.ribbons.push(sp);
      });
    } else {
      // Kurogane (default): Antique-gold headband + twin whipping ribbons + tattered ink cape
      const headband = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.024, 8, 18), accentMat);
      headband.rotation.x = Math.PI / 2;
      headband.position.y = 0.21;
      this.headGroup.add(headband);

      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 4), accentMat);
      crest.position.set(0, 0.3, 0.14);
      crest.rotation.x = 0.28;
      this.headGroup.add(crest);

      [-0.06, 0.06].forEach((offsetX) => {
        const ribPivot = new THREE.Group();
        ribPivot.position.set(offsetX, 0.21, -0.16);
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.85, 0.016), accentMat);
        rib.position.y = -0.425;
        rib.castShadow = true;
        ribPivot.add(rib);
        this.headGroup.add(ribPivot);
        this.ribbons.push(ribPivot);
      });

      // Tattered flowing ink cloak/cape strips (3 dynamic strips)
      [-0.2, 0, 0.2].forEach((offsetX, idx) => {
        const capePivot = new THREE.Group();
        capePivot.position.set(offsetX, 0.56, -0.12);
        const len = idx === 1 ? 1.08 : 0.92;
        const w = idx === 1 ? 0.2 : 0.14;
        const strip = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.024), inkDarkMat);
        strip.position.y = -len * 0.5;
        strip.castShadow = true;
        capePivot.add(strip);

        if (idx === 1) {
          const hem = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.09, 0.028), accentMat);
          hem.position.y = -len + 0.045;
          capePivot.add(hem);
        }

        this.torso.add(capePivot);
        this.cloakPanels.push(capePivot);
      });
    }

    // Tapered Ink-Brush Arms
    this.leftArm = this._createArm(-1, p.shoulderHalfWidth, inkMat);
    this.rightArm = this._createArm(1, p.shoulderHalfWidth, inkMat);
    this.torso.add(this.leftArm.shoulder, this.rightArm.shoulder);

    // Weapon Mounts
    this.weapon = new THREE.Group();
    this.weapon.position.set(0, -0.34, 0.04);
    this.weapon.rotation.x = Math.PI * 0.44;
    this.rightArm.forearm.add(this.weapon);

    this.offhandWeapon = new THREE.Group();
    this.offhandWeapon.position.set(0, -0.34, 0.04);
    this.offhandWeapon.rotation.x = Math.PI * 0.44;
    this.leftArm.forearm.add(this.offhandWeapon);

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

      this.setWeapon('twinBlades');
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

    // Tapered Ink-Brush Legs
    this.leftLeg = this._createLeg(-1, inkMat);
    this.rightLeg = this._createLeg(1, inkMat);
    this.pelvis.add(this.leftLeg.hip, this.rightLeg.hip);

    // Status ground ring (NormalBlending so it reads crisply on bright rice-paper!)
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

    // Floating execution reticle diamond (shown when staggered)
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

    // Subtle crisp ink outline for SUMI-E INK mode
    applyInkOutline(this.body, { thickness: 0.012 });
  }

  _createArm(side, shoulderHalfWidth, inkMat) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * shoulderHalfWidth, 0.55, 0);

    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), inkMat);
    shoulder.add(joint);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.34, 8), inkMat);
    upperArm.position.y = -0.17;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const forearm = new THREE.Group();
    forearm.position.y = -0.34;

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 8), inkMat);
    forearm.add(elbow);

    const foreMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.036, 0.33, 8), inkMat);
    foreMesh.position.y = -0.165;
    foreMesh.castShadow = true;
    forearm.add(foreMesh);
    shoulder.add(forearm);

    return { shoulder, forearm };
  }

  _createLeg(side, inkMat) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.115, -0.04, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.05, 0.45, 8), inkMat);
    thigh.position.y = -0.225;
    thigh.castShadow = true;
    hip.add(thigh);

    const shin = new THREE.Group();
    shin.position.y = -0.45;

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), inkMat);
    shin.add(knee);

    const shinMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.036, 0.46, 8), inkMat);
    shinMesh.position.y = -0.23;
    shinMesh.castShadow = true;
    shin.add(shinMesh);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.2), inkMat);
    foot.position.set(0, -0.45, 0.05);
    foot.castShadow = true;
    shin.add(foot);

    hip.add(shin);
    return { hip, shin };
  }

  /**
   * Applies Character Class stats + visual stickman customization (Headgear, Mantle, Accent Color).
   */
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

    this.maxHp = Math.round(this.palette.maxHp * cls.hpMult);
    this.hp = this.maxHp;
    this.maxPosture = Math.round(this.palette.maxPosture * cls.postureMult);
    this.posture = this.maxPosture;
    this.walkSpeed = 5.3 * cls.speedMult;
    this.sprintSpeed = 8.8 * cls.speedMult;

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

  setWeapon(weaponKey) {
    if (this.role !== 'player') return this.weaponType;

    this.weaponType = weaponKey === 'odachi' ? 'odachi' : 'twinBlades';
    const isTwin = this.weaponType === 'twinBlades';

    this.twinRight.group.visible = isTwin;
    this.twinLeft.group.visible = isTwin;
    this.odachi.group.visible = !isTwin;

    if (isTwin) {
      this.bladeBaseAnchor = this.twinRight.baseAnchor;
      this.bladeTipAnchor = this.twinRight.tipAnchor;
      this.offhandBaseAnchor = this.twinLeft.baseAnchor;
      this.offhandTipAnchor = this.twinLeft.tipAnchor;
    } else {
      this.bladeBaseAnchor = this.odachi.baseAnchor;
      this.bladeTipAnchor = this.odachi.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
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
      (this.isDodging && this.dodgeTimer < this.iframeDuration) ||
      (this.attack && this.attack.isExecution)
    );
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

  startDodge(worldDirection) {
    if (this.isDodging || this.dodgeCooldown > 0 || this.isStaggered || this.hitstunTimer > 0 || this.isDead) {
      return false;
    }

    if (this.attack && this.attack.phase !== 'recovery') {
      return false;
    }

    this.attack = null;
    this.isGuarding = false;
    this.isDodging = true;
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
    if (this.hitstunTimer > 0) this.hitstunTimer = Math.max(0, this.hitstunTimer - dt);
    if (this.hitFlashTimer > 0) this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);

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
      const speedCurve = Math.sin(progress * Math.PI) * 0.7 + (1 - progress) * 0.65;
      this.velocity.copy(this.dodgeDir).multiplyScalar(this.dodgeSpeed * speedCurve);
      this.root.position.addScaledVector(this.velocity, dt);

      if (this.dodgeTimer >= this.dodgeDuration) {
        this.isDodging = false;
        this.dodgeCooldown = 0.16 * (this.classModifiers ? this.classModifiers.dodgeCdMult : 1.0);
      }
    } else if (this.attack) {
      const atk = this.attack;
      let lunge = 0;
      if (atk.phase === 'windup' && atk.timer > atk.windup * 0.55) {
        lunge = atk.lungeSpeed * 0.55;
      } else if (atk.phase === 'active') {
        lunge = atk.lungeSpeed;
      }
      const fwdX = Math.sin(this.facingYaw);
      const fwdZ = Math.cos(this.facingYaw);
      this.velocity.set(fwdX * lunge, 0, fwdZ * lunge);
      this.root.position.addScaledVector(this.velocity, dt);
    } else {
      const targetVel = new THREE.Vector3();
      if (moveWorldDir && moveWorldDir.lengthSq() > 0.001) {
        const speed = this.isGuarding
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
      // Smoothly face movement direction during free exploration!
      const moveYaw = Math.atan2(moveWorldDir.x, moveWorldDir.z);
      const diff = shortestAngleDiff(this.facingYaw, moveYaw);
      this.facingYaw += diff * (1 - Math.exp(-10 * dt));
    }

    this.root.rotation.y = this.facingYaw;

    const sinY = Math.sin(this.facingYaw);
    const cosY = Math.cos(this.facingYaw);
    this.localMoveZ = this.velocity.x * sinY + this.velocity.z * cosY;
    this.localMoveX = this.velocity.x * cosY - this.velocity.z * sinY;

    this._updateAnimation(dt, sprint);
    this._updateFlowingCloth(dt);
    this._updateExternalRig(dt);
    this._updateStatusVisuals();
  }

  _updateFlowingCloth() {
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const dodgeBoost = this.isDodging ? 0.65 : 0;

    // Multi-segment Player crimson scarf whipping behind motion & wind
    for (let i = 0; i < this.scarfSegments.length; i++) {
      const seg = this.scarfSegments[i];
      const wave = Math.sin(this.animTime * 6.2 - i * 0.85) * (0.14 + i * 0.05);
      const sideWave = Math.cos(this.animTime * 4.4 - i * 0.7) * 0.12;
      const lift = (i === 0 ? 0.42 : 0.14) + speed * 0.075 + dodgeBoost * 0.35;
      seg.rotation.x = Math.min(1.35, lift + wave);
      seg.rotation.z = sideWave - this.localMoveX * 0.04;
    }

    // Boss tattered ink cape strips
    for (let i = 0; i < this.cloakPanels.length; i++) {
      const strip = this.cloakPanels[i];
      strip.rotation.x =
        0.24 + Math.sin(this.animTime * 3.8 + i * 1.1) * 0.1 + speed * 0.055;
      strip.rotation.z = (i - 1) * 0.12 + Math.cos(this.animTime * 2.9 + i) * 0.06;
    }

    // Boss antique-gold headband ribbons
    for (let i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].rotation.x =
        0.52 + Math.sin(this.animTime * 5.6 + i * 1.4) * 0.18 + speed * 0.06;
      this.ribbons[i].rotation.z = Math.cos(this.animTime * 3.8 + i * 1.7) * 0.16;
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
    const breath = Math.sin(this.animTime * 2.4);
    const breathSlow = Math.sin(this.animTime * 1.2);
    const lerpT = 1 - Math.exp(-16 * dt);

    if (this.role === 'boss' && this.phase >= 2) {
      const auraPulse = 0.65 + 0.35 * Math.sin(this.animTime * 6.5);
      this.bladeMat.emissive.setHex(0xe8421e);
      this.bladeMat.emissiveIntensity = auraPulse;
    } else if (this.role === 'player' && this.heavyChargeProgress > 0.2) {
      // Crisp blade charge glint while holding Right-Click / RB toward 200ms Heavy threshold
      this.bladeMat.emissive.setHex(0xffc247);
      this.bladeMat.emissiveIntensity = 0.65 + this.heavyChargeProgress * 1.45;
    } else {
      this.bladeMat.emissive.setHex(0x0c0e14);
      this.bladeMat.emissiveIntensity = 0.12;
    }
    this.offhandWeapon.rotation.set(Math.PI * 0.44, 0, 0);

    if (this.isTransitioning) {
      const p = 1 - this.transitionTimer / Math.max(0.01, this.transitionDuration);
      if (p < 0.48) {
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.36, lerpT);
        this.torso.rotation.set(0.45, 0, 0);
        this.rightArm.shoulder.rotation.set(-0.6, 0, -0.35);
        this.leftArm.shoulder.rotation.set(-0.6, 0, 0.35);
      } else {
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, 0.06, lerpT);
        this.torso.rotation.set(-0.22, 0, 0);
        this.rightArm.shoulder.rotation.set(-2.65, 0, -0.35);
        this.rightArm.forearm.rotation.set(-0.2, 0, 0);
        this.leftArm.shoulder.rotation.set(-1.9, 0, 0.55);
        this.bladeMat.emissive.setHex(0xff4a20);
        this.bladeMat.emissiveIntensity = 2.0;
      }
      return;
    }

    if (this.isDead) {
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.78, lerpT);
      this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 1.38, lerpT);
      this.torso.rotation.set(0.2, 0, 0);
      return;
    }

    if (this.isStaggered) {
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.38, lerpT);
      this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 0.12, lerpT);
      this.pelvis.position.y = 0.96;
      this.torso.rotation.set(0.42 + breath * 0.04, 0.1, 0);
      this.headGroup.rotation.set(0.32, 0, 0);
      this.leftLeg.hip.rotation.x = -1.15;
      this.leftLeg.shin.rotation.x = 1.65;
      this.rightLeg.hip.rotation.x = 0.45;
      this.rightLeg.shin.rotation.x = 1.25;
      this.rightArm.shoulder.rotation.set(0.25, 0, -0.35);
      this.rightArm.forearm.rotation.set(-0.2, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.4, 0, 0.25);
      this.leftArm.forearm.rotation.set(-0.7, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.44, 0, 0);
      return;
    }

    if (this.isDodging) {
      const p = Math.min(1, this.dodgeTimer / this.dodgeDuration);
      this.body.position.y = Math.sin(p * Math.PI) * 0.16;
      this.body.rotation.x = p * Math.PI * 2;
      this.torso.rotation.set(0.45, 0, 0);
      this.leftLeg.hip.rotation.x = -0.9;
      this.leftLeg.shin.rotation.x = 1.4;
      this.rightLeg.hip.rotation.x = -0.7;
      this.rightLeg.shin.rotation.x = 1.3;
      this.leftArm.shoulder.rotation.set(-0.8, 0, 0.2);
      this.rightArm.shoulder.rotation.set(-0.6, 0, -0.2);
      return;
    }

    this.body.rotation.x = THREE.MathUtils.lerp(this.body.rotation.x, 0, lerpT);
    this.body.rotation.y = THREE.MathUtils.lerp(this.body.rotation.y, 0, lerpT);
    this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, 0, lerpT);

    if (this.hitstunTimer > 0) {
      this.torso.rotation.set(-0.35, 0.22, -0.14);
      this.rightArm.shoulder.rotation.set(-0.2, 0, -0.45);
      this.leftArm.shoulder.rotation.set(-0.3, 0, 0.45);
      return;
    }

    if (this.attack) {
      this._animateAttackPose(this.attack);
      return;
    }

    if (speed > 0.15) {
      this.gaitPhase += dt * (6.2 + speed * 1.15);
    }

    const stride = Math.sin(this.gaitPhase) * moveFactor;
    const oppStride = Math.sin(this.gaitPhase + Math.PI) * moveFactor;
    const bounce = Math.abs(Math.cos(this.gaitPhase)) * 0.055 * moveFactor;

    this.pelvis.position.y = (this.isGuarding ? 0.9 : 0.96) + breath * 0.014 + bounce;

    const forwardLean =
      0.06 + (this.localMoveZ / this.sprintSpeed) * (0.18 + sprintFactor * 0.16);
    const sideLean = -(this.localMoveX / this.sprintSpeed) * 0.14;
    this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, forwardLean + breath * 0.02, lerpT);
    this.torso.rotation.z = THREE.MathUtils.lerp(this.torso.rotation.z, sideLean, lerpT);
    this.torso.rotation.y = THREE.MathUtils.lerp(
      this.torso.rotation.y,
      this.isGuarding ? 0.22 : -0.18 + breathSlow * 0.04,
      lerpT
    );

    this.headGroup.rotation.y = -this.torso.rotation.y * 0.85;
    this.headGroup.rotation.x = -forwardLean * 0.45;

    const legAmp = 0.56 + sprintFactor * 0.26;
    this.leftLeg.hip.rotation.x = stride * legAmp;
    this.leftLeg.shin.rotation.x = Math.max(0, -stride) * 0.7 + (this.isGuarding ? 0.24 : 0.08);
    this.rightLeg.hip.rotation.x = oppStride * legAmp;
    this.rightLeg.shin.rotation.x = Math.max(0, -oppStride) * 0.7 + (this.isGuarding ? 0.24 : 0.08);

    if (this.isGuarding) {
      this.rightArm.shoulder.rotation.set(-1.05, 0.35, 0.55);
      this.rightArm.forearm.rotation.set(-0.95, 0, 0.4);
      this.weapon.rotation.set(Math.PI * 0.18, 0, 0.62);

      this.leftArm.shoulder.rotation.set(-0.95, -0.3, -0.35);
      this.leftArm.forearm.rotation.set(-1.1, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.22, 0, -0.58);
    } else if (this.weaponType === 'odachi') {
      this.rightArm.shoulder.rotation.set(-0.62 + oppStride * 0.2 + breath * 0.03, 0.22, -0.12);
      this.rightArm.forearm.rotation.set(-0.78 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.32, 0, 0.16);

      this.leftArm.shoulder.rotation.set(-0.68 + stride * 0.18, -0.45, 0.32);
      this.leftArm.forearm.rotation.set(-0.92, 0, 0);
    } else {
      this.rightArm.shoulder.rotation.set(-0.35 + oppStride * 0.28 + breath * 0.03, 0, -0.22);
      this.rightArm.forearm.rotation.set(-0.52 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.44, 0, 0);

      this.leftArm.shoulder.rotation.set(-0.32 + stride * 0.32 - breath * 0.03, 0, 0.24);
      this.leftArm.forearm.rotation.set(-0.62, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.46, 0, 0);
    }
  }

  _animateAttackPose(atk) {
    let swing = 0;
    if (atk.phase === 'windup') {
      const p = atk.timer / Math.max(0.01, atk.windup);
      swing = -0.5 * Math.sin(p * Math.PI * 0.5);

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
      swing = THREE.MathUtils.lerp(-0.5, 1.0, Math.min(1, p * 1.15));
      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x0099ff);
        this.bladeMat.emissiveIntensity = 1.8;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff1a24);
        this.bladeMat.emissiveIntensity = 1.9;
      }
    } else {
      const p = (atk.timer - atk.activeEnd) / Math.max(0.01, atk.duration - atk.activeEnd);
      swing = THREE.MathUtils.lerp(1.0, 0.35, p);
    }

    const t = (swing + 0.5) / 1.5;

    this.pelvis.position.y = 0.9;
    this.leftLeg.hip.rotation.x = -0.35;
    this.leftLeg.shin.rotation.x = 0.42;
    this.rightLeg.hip.rotation.x = 0.32;
    this.rightLeg.shin.rotation.x = 0.22;

    if (atk.style === 'slashRightToLeft') {
      this.torso.rotation.set(0.22, THREE.MathUtils.lerp(-0.85, 0.95, t), 0);
      this.rightArm.shoulder.rotation.set(-1.35, THREE.MathUtils.lerp(-1.1, 1.25, t), -0.55);
      this.rightArm.forearm.rotation.set(-0.25, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, -0.35);
      this.leftArm.shoulder.rotation.set(-0.4, 0, 0.5);
    } else if (atk.style === 'slashLeftToRight') {
      this.torso.rotation.set(0.22, THREE.MathUtils.lerp(0.9, -0.85, t), 0);
      this.rightArm.shoulder.rotation.set(-1.25, THREE.MathUtils.lerp(1.2, -1.05, t), 0.35);
      this.rightArm.forearm.rotation.set(-0.25, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.45);
      this.leftArm.shoulder.rotation.set(-1.2, THREE.MathUtils.lerp(-0.9, 1.1, t), 0.45);
      this.leftArm.forearm.rotation.set(-0.25, 0, 0);
    } else if (atk.style === 'twinCross') {
      this.torso.rotation.set(0.32, 0, 0);
      this.rightArm.shoulder.rotation.set(-1.35, THREE.MathUtils.lerp(0.9, -1.1, t), -0.35);
      this.rightArm.forearm.rotation.set(-0.2, 0, 0);
      this.leftArm.shoulder.rotation.set(-1.35, THREE.MathUtils.lerp(-0.9, 1.1, t), 0.35);
      this.leftArm.forearm.rotation.set(-0.2, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.48, 0, 0.25);
      this.offhandWeapon.rotation.set(Math.PI * 0.48, 0, -0.25);
    } else if (atk.style === 'spinFinisher' || atk.style === 'blueBrutal') {
      this.body.rotation.y = Math.max(0, t) * Math.PI * 2;
      this.torso.rotation.set(0.34, 0.3, 0);
      this.rightArm.shoulder.rotation.set(-1.45, 0.4, -0.95);
      this.rightArm.forearm.rotation.set(-0.15, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.35, -0.4, 0.95);
      this.leftArm.forearm.rotation.set(-0.15, 0, 0);
    } else if (atk.style === 'heavyCleave' || atk.style === 'redKiller') {
      this.torso.rotation.set(THREE.MathUtils.lerp(-0.34, 0.52, t), 0.12, 0);
      this.rightArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.85, -0.32, t), 0.1, -0.15);
      this.rightArm.forearm.rotation.set(THREE.MathUtils.lerp(-0.55, -0.15, t), 0, 0);
      this.weapon.rotation.set(Math.PI * 0.46, 0, 0);
      this.leftArm.shoulder.rotation.set(THREE.MathUtils.lerp(-2.55, -0.32, t), -0.2, 0.15);
    } else if (atk.style === 'switchStrike') {
      this.torso.rotation.set(0.28, THREE.MathUtils.lerp(-1.05, 1.05, t), 0);
      this.rightArm.shoulder.rotation.set(-1.4, THREE.MathUtils.lerp(-1.2, 1.35, t), -0.4);
      this.rightArm.forearm.rotation.set(-0.18, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.5, 0, -0.2);
      this.leftArm.shoulder.rotation.set(-1.1, THREE.MathUtils.lerp(0.8, -0.8, t), 0.5);
    } else if (atk.style === 'execution') {
      this.torso.rotation.set(0.38, THREE.MathUtils.lerp(-0.6, 0.9, t), 0);
      this.rightArm.shoulder.rotation.set(-1.48, THREE.MathUtils.lerp(-0.4, 1.35, t), -0.3);
      this.rightArm.forearm.rotation.set(-0.1, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.52, 0, 0);
      this.leftArm.shoulder.rotation.set(-0.7, 0, 0.6);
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
