import * as THREE from 'three';

const PALETTES = {
  player: {
    robe: 0x222733,
    robeDark: 0x161a24,
    rimColor: 0x8ec2ff,
    accent: 0xc92a32,
    accentEmissive: 0x4a0c10,
    trim: 0xd6c7aa,
    hat: 0x3b352e,
    blade: 0xe6edf5,
    guard: 0xa62a30,
    odachiGuard: 0xdba84c,
    iframeGlow: 0xe8424a,
    staggerColor: 0xff424a,
    scale: 1.0,
    bladeLength: 1.18,
    maxHp: 100,
    maxPosture: 100,
  },
  boss: {
    robe: 0x1c202b,
    robeDark: 0x12151e,
    rimColor: 0xf0c26c,
    accent: 0xdfb152,
    accentEmissive: 0x4d370e,
    trim: 0xa3874c,
    hat: 0x26231f,
    blade: 0xe2e8f0,
    guard: 0xdfb152,
    iframeGlow: 0xf2c568,
    staggerColor: 0xffc04f,
    scale: 1.14,
    bladeLength: 1.5,
    maxHp: 280,
    maxPosture: 130,
  },
};

function applyFresnelRim(material, rimHex, strength = 0.55) {
  const rimColor = new THREE.Color(rimHex);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRimColor = { value: rimColor };
    shader.uniforms.uRimStrength = { value: strength };
    shader.fragmentShader =
      `uniform vec3 uRimColor;\nuniform float uRimStrength;\n` +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        vec3 rimViewDir = normalize(vViewPosition);
        float rimFactor = pow(1.0 - clamp(abs(dot(normalize(normal), rimViewDir)), 0.0, 1.0), 2.4);
        gl_FragColor.rgb += uRimColor * rimFactor * uRimStrength;
        #include <dithering_fragment>
        `
      );
  };
}

function shortestAngleDiff(current, target) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export class Fighter {
  constructor({ role = 'player', position = new THREE.Vector3() } = {}) {
    this.role = role;
    this.palette = PALETTES[role] || PALETTES.player;

    this.root = new THREE.Group();
    this.root.position.copy(position);
    this.root.scale.setScalar(this.palette.scale);
    this.spawnPosition = position.clone();

    // Weapon state (Player toggles between 'twinBlades' and 'odachi')
    this.weaponType = role === 'player' ? 'twinBlades' : 'bossBlade';

    // Combat stats (HP & Sha-Chi Posture)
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
    this._buildRig();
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

  _buildBladeMesh({ length, width = 0.052, hiltLength = 0.3, guardColor, robeDarkMat }) {
    const group = new THREE.Group();

    const hilt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.025, hiltLength, 8),
      robeDarkMat
    );
    hilt.position.y = -hiltLength * 0.25;
    group.add(hilt);

    const guardMat = new THREE.MeshStandardMaterial({
      color: guardColor,
      roughness: 0.32,
      metalness: 0.78,
    });
    const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.024, 10), guardMat);
    tsuba.position.y = hiltLength * 0.28;
    group.add(tsuba);

    const bladeStart = hiltLength * 0.28 + 0.02;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.022, length, width), this.bladeMat);
    blade.position.y = bladeStart + length * 0.5;
    blade.castShadow = true;
    group.add(blade);

    const tip = new THREE.Mesh(new THREE.ConeGeometry(width * 0.55, 0.16, 4), this.bladeMat);
    tip.position.y = bladeStart + length + 0.08;
    group.add(tip);

    const baseAnchor = new THREE.Object3D();
    baseAnchor.position.set(0, bladeStart + 0.04, 0);
    group.add(baseAnchor);

    const tipAnchor = new THREE.Object3D();
    tipAnchor.position.set(0, bladeStart + length + 0.14, 0);
    group.add(tipAnchor);

    return { group, baseAnchor, tipAnchor };
  }

  _buildRig() {
    const p = this.palette;

    const robeMat = new THREE.MeshStandardMaterial({
      color: p.robe,
      roughness: 0.65,
      metalness: 0.16,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applyFresnelRim(robeMat, p.rimColor, 0.58);

    const robeDarkMat = new THREE.MeshStandardMaterial({
      color: p.robeDark,
      roughness: 0.72,
      metalness: 0.14,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    applyFresnelRim(robeDarkMat, p.rimColor, 0.48);

    const accentMat = new THREE.MeshStandardMaterial({
      color: p.accent,
      roughness: 0.45,
      metalness: 0.35,
      emissive: p.accentEmissive,
      emissiveIntensity: 0.35,
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0x262428,
      roughness: 0.78,
      metalness: 0.08,
    });

    this.bladeMat = new THREE.MeshStandardMaterial({
      color: p.blade,
      roughness: 0.16,
      metalness: 0.92,
      emissive: 0x1a222d,
      emissiveIntensity: 0.18,
    });

    this._iframeMaterials.push(robeMat, robeDarkMat);

    // Body pivot
    this.body = new THREE.Group();
    this.root.add(this.body);

    // Pelvis
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 0.96;
    this.body.add(this.pelvis);

    const pelvisMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.26), robeDarkMat);
    pelvisMesh.castShadow = true;
    this.pelvis.add(pelvisMesh);

    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.16, 10), accentMat);
    sash.position.y = 0.08;
    sash.castShadow = true;
    this.pelvis.add(sash);

    // Torso
    this.torso = new THREE.Group();
    this.torso.position.y = 0.12;
    this.pelvis.add(this.torso);

    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.21, 0.56, 8), robeMat);
    chest.position.y = 0.28;
    chest.scale.set(1.08, 1, 0.78);
    chest.castShadow = true;
    chest.receiveShadow = true;
    this.torso.add(chest);

    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.24), accentMat);
    lapel.position.set(0.02, 0.28, 0.11);
    lapel.rotation.z = -0.22;
    this.torso.add(lapel);

    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.29, 0.14, 8), robeDarkMat);
    mantle.position.y = 0.52;
    mantle.scale.set(1.18, 1, 0.82);
    mantle.castShadow = true;
    this.torso.add(mantle);

    if (this.role === 'boss') {
      const pauldronGeo = new THREE.BoxGeometry(0.24, 0.12, 0.28);
      const leftPauldron = new THREE.Mesh(pauldronGeo, accentMat);
      leftPauldron.position.set(-0.36, 0.54, 0);
      leftPauldron.rotation.z = 0.3;
      const rightPauldron = new THREE.Mesh(pauldronGeo, accentMat);
      rightPauldron.position.set(0.36, 0.54, 0);
      rightPauldron.rotation.z = -0.3;
      this.torso.add(leftPauldron, rightPauldron);
    }

    // Cloak panels
    this.cloakPanels = [];
    const backCloakPivot = new THREE.Group();
    backCloakPivot.position.set(0, 0.48, -0.17);
    const backCloak = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.96, 0.04), robeDarkMat);
    backCloak.position.y = -0.48;
    backCloak.castShadow = true;
    backCloakPivot.add(backCloak);

    const cloakHem = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.11, 0.045), accentMat);
    cloakHem.position.y = -0.92;
    backCloakPivot.add(cloakHem);
    this.torso.add(backCloakPivot);
    this.cloakPanels.push(backCloakPivot);

    [-1, 1].forEach((side) => {
      const sidePivot = new THREE.Group();
      sidePivot.position.set(side * 0.23, 0.02, -0.02);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.58, 0.34), robeMat);
      tail.position.y = -0.29;
      tail.castShadow = true;
      sidePivot.add(tail);
      this.pelvis.add(sidePivot);
      this.cloakPanels.push(sidePivot);
    });

    // Head
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 0.62;
    this.torso.add(this.headGroup);

    const headMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 2), skinMat);
    headMesh.position.y = 0.14;
    headMesh.scale.set(0.92, 1.08, 0.96);
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    this.ribbons = [];
    if (this.role === 'player') {
      const hatMat = new THREE.MeshStandardMaterial({
        color: p.hat,
        roughness: 0.82,
        metalness: 0.08,
      });
      const hat = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.22, 16), hatMat);
      hat.position.y = 0.26;
      hat.castShadow = true;
      this.headGroup.add(hat);

      const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.02, 8, 16), accentMat);
      hatBand.rotation.x = Math.PI / 2;
      hatBand.position.y = 0.22;
      this.headGroup.add(hatBand);
    } else {
      const headband = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.06, 12), accentMat);
      headband.position.y = 0.19;
      this.headGroup.add(headband);

      const crownCrest = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 4), accentMat);
      crownCrest.position.set(0, 0.28, 0.13);
      crownCrest.rotation.x = 0.28;
      this.headGroup.add(crownCrest);

      const eyeGlowMat = new THREE.MeshBasicMaterial({ color: 0xffc864 });
      const eyeSlit = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.04), eyeGlowMat);
      eyeSlit.position.set(0, 0.15, 0.135);
      this.headGroup.add(eyeSlit);

      [-0.06, 0.06].forEach((offsetX) => {
        const ribPivot = new THREE.Group();
        ribPivot.position.set(offsetX, 0.19, -0.15);
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.68, 0.015), accentMat);
        rib.position.y = -0.34;
        ribPivot.add(rib);
        this.headGroup.add(ribPivot);
        this.ribbons.push(ribPivot);
      });
    }

    // Arms
    this.leftArm = this._createArm(-1, robeMat, robeDarkMat);
    this.rightArm = this._createArm(1, robeMat, robeDarkMat);
    this.torso.add(this.leftArm.shoulder, this.rightArm.shoulder);

    // Weapon Mounts
    this.weapon = new THREE.Group();
    this.weapon.position.set(0, -0.34, 0.05);
    this.weapon.rotation.x = Math.PI * 0.44;
    this.rightArm.forearm.add(this.weapon);

    this.offhandWeapon = new THREE.Group();
    this.offhandWeapon.position.set(0, -0.34, 0.05);
    this.offhandWeapon.rotation.x = Math.PI * 0.44;
    this.leftArm.forearm.add(this.offhandWeapon);

    if (this.role === 'player') {
      // 1. Twin Ink Blades (Right + Left short blades)
      this.twinRight = this._buildBladeMesh({
        length: 0.86,
        width: 0.044,
        hiltLength: 0.24,
        guardColor: p.guard,
        robeDarkMat,
      });
      this.weapon.add(this.twinRight.group);

      this.twinLeft = this._buildBladeMesh({
        length: 0.82,
        width: 0.042,
        hiltLength: 0.24,
        guardColor: p.guard,
        robeDarkMat,
      });
      this.offhandWeapon.add(this.twinLeft.group);

      // 2. Heavy Odachi (Long two-handed greatsword)
      this.odachi = this._buildBladeMesh({
        length: 1.72,
        width: 0.068,
        hiltLength: 0.44,
        guardColor: p.odachiGuard,
        robeDarkMat,
      });
      this.odachi.group.visible = false;
      this.weapon.add(this.odachi.group);

      this.setWeapon('twinBlades');
    } else {
      // Boss Imperial Nodachi
      this.bossBlade = this._buildBladeMesh({
        length: p.bladeLength,
        width: 0.058,
        hiltLength: 0.36,
        guardColor: p.guard,
        robeDarkMat,
      });
      this.weapon.add(this.bossBlade.group);
      this.bladeBaseAnchor = this.bossBlade.baseAnchor;
      this.bladeTipAnchor = this.bossBlade.tipAnchor;
      this.offhandBaseAnchor = null;
      this.offhandTipAnchor = null;
    }

    // Legs
    this.leftLeg = this._createLeg(-1, robeDarkMat, robeMat);
    this.rightLeg = this._createLeg(1, robeDarkMat, robeMat);
    this.pelvis.add(this.leftLeg.hip, this.rightLeg.hip);

    // Status ground ring (dodge i-frames & stagger indicator)
    const ringGeo = new THREE.RingGeometry(0.55, 0.82, 32);
    this._statusRingMat = new THREE.MeshBasicMaterial({
      color: p.iframeGlow,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this._statusRing = new THREE.Mesh(ringGeo, this._statusRingMat);
    this._statusRing.rotation.x = -Math.PI / 2;
    this._statusRing.position.y = 0.06;
    this.root.add(this._statusRing);

    // Floating execution reticle diamond (shown when staggered)
    const crestGeo = new THREE.OctahedronGeometry(0.18, 0);
    this._staggerCrestMat = new THREE.MeshBasicMaterial({
      color: 0xff3b3f,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this._staggerCrest = new THREE.Mesh(crestGeo, this._staggerCrestMat);
    this._staggerCrest.position.set(0, 1.35, 0.25);
    this._staggerCrest.visible = false;
    this.root.add(this._staggerCrest);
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

  _createArm(side, upperMat, lowerMat) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.33, 0.48, 0);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.068, 0.34, 8), upperMat);
    upperArm.position.y = -0.17;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const forearm = new THREE.Group();
    forearm.position.y = -0.34;
    const foreMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.05, 0.32, 8), lowerMat);
    foreMesh.position.y = -0.16;
    foreMesh.castShadow = true;
    forearm.add(foreMesh);
    shoulder.add(forearm);

    return { shoulder, forearm };
  }

  _createLeg(side, thighMat, shinMat) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.14, -0.06, 0);

    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.088, 0.44, 8), thighMat);
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    hip.add(thigh);

    const shin = new THREE.Group();
    shin.position.y = -0.44;
    const shinMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.055, 0.44, 8), shinMat);
    shinMesh.position.y = -0.22;
    shinMesh.castShadow = true;
    shin.add(shinMesh);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.22), thighMat);
    foot.position.set(0, -0.44, 0.05);
    foot.castShadow = true;
    shin.add(foot);

    hip.add(shin);
    return { hip, shin };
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
        this.dodgeCooldown = 0.16;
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
    }

    this.root.rotation.y = this.facingYaw;

    const sinY = Math.sin(this.facingYaw);
    const cosY = Math.cos(this.facingYaw);
    this.localMoveZ = this.velocity.x * sinY + this.velocity.z * cosY;
    this.localMoveX = this.velocity.x * cosY - this.velocity.z * sinY;

    this._updateAnimation(dt, sprint);
    this._updateStatusVisuals();
  }

  _updateAnimation(dt, sprint) {
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const moveFactor = Math.min(1, speed / this.walkSpeed);
    const sprintFactor = sprint && !this.isGuarding && speed > this.walkSpeed * 0.85 ? 1 : 0;
    const breath = Math.sin(this.animTime * 2.4);
    const breathSlow = Math.sin(this.animTime * 1.2);
    const lerpT = 1 - Math.exp(-16 * dt);

    // Reset blade glint & offhand rotation (Phase 2 Boss keeps smoldering gold-crimson blade aura)
    if (this.role === 'boss' && this.phase >= 2) {
      const auraPulse = 0.55 + 0.35 * Math.sin(this.animTime * 6.5);
      this.bladeMat.emissive.setHex(0xff5e24);
      this.bladeMat.emissiveIntensity = auraPulse;
    } else {
      this.bladeMat.emissive.setHex(0x1a222d);
      this.bladeMat.emissiveIntensity = 0.18;
    }
    this.offhandWeapon.rotation.set(Math.PI * 0.44, 0, 0);

    if (this.isTransitioning) {
      const p = 1 - this.transitionTimer / Math.max(0.01, this.transitionDuration);
      if (p < 0.48) {
        // Kneel and gather crimson-gold ink energy
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, -0.36, lerpT);
        this.torso.rotation.set(0.45, 0, 0);
        this.rightArm.shoulder.rotation.set(-0.6, 0, -0.35);
        this.leftArm.shoulder.rotation.set(-0.6, 0, 0.35);
      } else {
        // Erupt skyward in Phase 2 awakening!
        this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, 0.06, lerpT);
        this.torso.rotation.set(-0.22, 0, 0);
        this.rightArm.shoulder.rotation.set(-2.65, 0, -0.35);
        this.rightArm.forearm.rotation.set(-0.2, 0, 0);
        this.leftArm.shoulder.rotation.set(-1.9, 0, 0.55);
        this.bladeMat.emissive.setHex(0xff5a24);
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

    // Locomotion + Guard / Weapon Stance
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

    const legAmp = 0.52 + sprintFactor * 0.25;
    this.leftLeg.hip.rotation.x = stride * legAmp;
    this.leftLeg.shin.rotation.x = Math.max(0, -stride) * 0.65 + (this.isGuarding ? 0.24 : 0.08);
    this.rightLeg.hip.rotation.x = oppStride * legAmp;
    this.rightLeg.shin.rotation.x = Math.max(0, -oppStride) * 0.65 + (this.isGuarding ? 0.24 : 0.08);

    if (this.isGuarding) {
      this.rightArm.shoulder.rotation.set(-1.05, 0.35, 0.55);
      this.rightArm.forearm.rotation.set(-0.95, 0, 0.4);
      this.weapon.rotation.set(Math.PI * 0.18, 0, 0.62);

      this.leftArm.shoulder.rotation.set(-0.95, -0.3, -0.35);
      this.leftArm.forearm.rotation.set(-1.1, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.22, 0, -0.58);
    } else if (this.weaponType === 'odachi') {
      // Heavy two-handed Odachi shoulder/low-guard carry
      this.rightArm.shoulder.rotation.set(-0.62 + oppStride * 0.2 + breath * 0.03, 0.22, -0.12);
      this.rightArm.forearm.rotation.set(-0.78 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.32, 0, 0.16);

      this.leftArm.shoulder.rotation.set(-0.68 + stride * 0.18, -0.45, 0.32);
      this.leftArm.forearm.rotation.set(-0.92, 0, 0);
    } else {
      // Agile Twin Blades / Boss stance
      this.rightArm.shoulder.rotation.set(-0.35 + oppStride * 0.28 + breath * 0.03, 0, -0.2);
      this.rightArm.forearm.rotation.set(-0.52 + breath * 0.03, 0, 0);
      this.weapon.rotation.set(Math.PI * 0.44, 0, 0);

      this.leftArm.shoulder.rotation.set(-0.32 + stride * 0.32 - breath * 0.03, 0, 0.24);
      this.leftArm.forearm.rotation.set(-0.62, 0, 0);
      this.offhandWeapon.rotation.set(Math.PI * 0.46, 0, 0);
    }

    const wind = 0.18 + Math.sin(this.animTime * 3.1) * 0.06 + speed * 0.045;
    this.cloakPanels[0].rotation.x = wind;
    if (this.cloakPanels[1]) {
      this.cloakPanels[1].rotation.z = -0.06 - moveFactor * 0.08;
      this.cloakPanels[1].rotation.x = stride * 0.18;
    }
    if (this.cloakPanels[2]) {
      this.cloakPanels[2].rotation.z = 0.06 + moveFactor * 0.08;
      this.cloakPanels[2].rotation.x = oppStride * 0.18;
    }
    for (let i = 0; i < this.ribbons.length; i++) {
      this.ribbons[i].rotation.x = 0.35 + Math.sin(this.animTime * 4.5 + i) * 0.14 + speed * 0.05;
      this.ribbons[i].rotation.z = Math.cos(this.animTime * 3.2 + i * 1.4) * 0.12;
    }
  }

  _animateAttackPose(atk) {
    let swing = 0;
    if (atk.phase === 'windup') {
      const p = atk.timer / Math.max(0.01, atk.windup);
      swing = -0.5 * Math.sin(p * Math.PI * 0.5);

      // Blue Flash / Red Flash / Standard blade windup glint
      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x38b6ff);
        this.bladeMat.emissiveIntensity = 1.1 + p * 1.4;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff222c);
        this.bladeMat.emissiveIntensity = 1.2 + p * 1.5;
      } else {
        const glintColor = this.role === 'boss' ? 0xffc857 : 0xe8484f;
        this.bladeMat.emissive.setHex(glintColor);
        this.bladeMat.emissiveIntensity = 0.35 + p * 0.85;
      }
    } else if (atk.phase === 'active') {
      const p = (atk.timer - atk.windup) / Math.max(0.01, atk.activeEnd - atk.windup);
      swing = THREE.MathUtils.lerp(-0.5, 1.0, Math.min(1, p * 1.15));
      if (atk.flashType === 'blue') {
        this.bladeMat.emissive.setHex(0x38b6ff);
        this.bladeMat.emissiveIntensity = 1.5;
      } else if (atk.flashType === 'red') {
        this.bladeMat.emissive.setHex(0xff222c);
        this.bladeMat.emissiveIntensity = 1.6;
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
      // Simultaneous X-slash with both Twin Blades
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
      // Crisp fluid draw-slash during mid-combo weapon swap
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

    this.cloakPanels[0].rotation.x = 0.55;
  }

  _updateStatusVisuals() {
    if (this.hitFlashTimer > 0) {
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0xd93036);
        mat.emissiveIntensity = 0.9;
      }
    } else if (this.attack && this.attack.phase === 'windup' && this.attack.flashType === 'blue') {
      const pulse = 0.6 + 0.4 * Math.sin(this.animTime * 28);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0x38b6ff);
        mat.emissiveIntensity = 0.35 * pulse;
      }
      this._statusRingMat.color.setHex(0x38b6ff);
      this._statusRingMat.opacity = 0.65 * pulse;
      this._statusRing.scale.setScalar(1.35 + pulse * 0.2);
      this._staggerCrest.visible = false;
      return;
    } else if (this.attack && this.attack.phase === 'windup' && this.attack.flashType === 'red') {
      const pulse = 0.6 + 0.4 * Math.sin(this.animTime * 24);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(0xff222c);
        mat.emissiveIntensity = 0.4 * pulse;
      }
      this._statusRingMat.color.setHex(0xff222c);
      this._statusRingMat.opacity = 0.72 * pulse;
      this._statusRing.scale.setScalar(1.4 + pulse * 0.25);
      this._staggerCrest.visible = false;
      return;
    } else if (this.isInvulnerable && this.isDodging) {
      const p = this.dodgeTimer / this.dodgeDuration;
      const pulse = Math.sin(p * Math.PI);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(this.palette.iframeGlow);
        mat.emissiveIntensity = 0.45 + pulse * 0.65;
      }
      this._statusRingMat.color.setHex(this.palette.iframeGlow);
      this._statusRingMat.opacity = pulse * 0.72;
      this._statusRing.scale.setScalar(0.85 + p * 0.75);
      this._staggerCrest.visible = false;
      return;
    } else if (this.isStaggered) {
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 10);
      for (const mat of this._iframeMaterials) {
        mat.emissive.setHex(this.palette.staggerColor);
        mat.emissiveIntensity = 0.25 + pulse * 0.4;
      }
      this._statusRingMat.color.setHex(this.palette.staggerColor);
      this._statusRingMat.opacity = 0.45 + pulse * 0.4;
      this._statusRing.scale.setScalar(1.25 + pulse * 0.25);

      this._staggerCrest.visible = true;
      this._staggerCrest.rotation.y = this.animTime * 3.5;
      this._staggerCrest.position.y = 1.35 + Math.sin(this.animTime * 6) * 0.08;
      this._staggerCrestMat.opacity = 0.65 + pulse * 0.35;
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
