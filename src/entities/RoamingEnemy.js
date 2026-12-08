import * as THREE from 'three';
import { applyInkOutline } from '../vfx/InkStyle.js';
import {
  getTerrainHeight,
  resolveWorldCollision,
  WORLD_LANDMARKS,
  isInVillageSafeZone,
} from '../world/OpenWorld.js';
import { MOB_ARCHETYPES, MOB_ARCHETYPE_IDS, ROAMING_SPAWNS } from './MobCatalog.js';

export { MOB_ARCHETYPES, MOB_ARCHETYPE_IDS, ROAMING_SPAWNS };

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class RoamingEnemy {
  constructor(spawnDef) {
    this.id = spawnDef.id;
    this.archetype = spawnDef.archetype;
    this.cfg = MOB_ARCHETYPES[spawnDef.archetype] || MOB_ARCHETYPES.ashigaru;
    this.combatStyle = this.cfg.combatStyle || 'ashigaru';
    this.rigType = this.cfg.rig || 'humanoid';
    this.family = this.cfg.family || 'human';
    this.name = this.cfg.name;
    this.isRoaming = true;
    this.isRoamingEnemy = true;
    this.knockbackVel = new THREE.Vector3();

    const startY = getTerrainHeight(spawnDef.x, spawnDef.z);
    this.spawnPos = new THREE.Vector3(spawnDef.x, startY, spawnDef.z);
    this.position = this.spawnPos.clone();
    this.facingYaw = Math.random() * Math.PI * 2;
    this.radius = this.cfg.radius;

    this.maxHp = this.cfg.maxHp;
    this.hp = this.maxHp;
    this.maxPosture = this.cfg.maxPosture;
    this.posture = this.maxPosture;
    this.ngDamageMult = 1.0;

    this.isDead = false;
    this.isStaggered = false;
    this.staggerTimer = 0;
    this.hurtTimer = 0;
    this.hitFlashTimer = 0;
    this.attack = null;

    // Special events consumed by CombatSystem
    this.pendingProjectile = null;
    this.pendingShockwave = null;
    this.pendingSmokeStep = null;

    // Agile ranged smoke-step backflip state
    this.backflipTimer = 0;
    this.backflipCooldown = 0;
    this.backflipDir = new THREE.Vector3();

    this.aiState = 'patrol'; // 'patrol' | 'chase' | 'attack' | 'leash'
    this.patrolAngle = Math.random() * Math.PI * 2;
    this.aiCooldown = 0.25 + Math.random() * 0.25;
    this.repositionTimer = 0;
    this.comboStepsLeft = 0;
    this.comboFollowup = false;
    this.animTime = Math.random() * 10;

    this.root = new THREE.Group();
    this.root.position.copy(this.position);

    this._buildVisual();
    this._buildWorldBar();
  }

  _buildVisual() {
    this.inkMat = new THREE.MeshStandardMaterial({
      color: this.cfg.bodyHex !== undefined ? this.cfg.bodyHex : 0x243044,
      roughness: this.family === 'mythical' ? 0.42 : 0.66,
      metalness: this.rigType === 'brute' ? 0.28 : this.family === 'mythical' ? 0.22 : 0.14,
    });
    // M21: Subtle Fresnel ink-rim highlight matching player readability
    this.inkMat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `vec3 vDir = normalize(vViewPosition);
         float rim = pow(1.0 - max(dot(normalize(normal), vDir), 0.0), 3.0);
         gl_FragColor.rgb += vec3(0.26, 0.28, 0.34) * rim * 0.48;
         #include <dithering_fragment>`
      );
    };
    this.inkDarkMat = new THREE.MeshStandardMaterial({
      color: this.cfg.clothHex !== undefined ? this.cfg.clothHex : 0x161b26,
      roughness: 0.76,
      metalness: 0.14,
    });
    this.accentMat = new THREE.MeshBasicMaterial({
      color: this.cfg.accentHex !== undefined ? this.cfg.accentHex : 0xd9262e,
    });
    this.bladeMat = new THREE.MeshStandardMaterial({
      color: 0x2a3240,
      roughness: 0.28,
      metalness: 0.84,
    });
    this.metalGoldMat = new THREE.MeshStandardMaterial({
      color: 0xdca83e,
      roughness: 0.34,
      metalness: 0.72,
    });

    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    if (this.rigType === 'quadruped') {
      this._buildQuadrupedVisual();
    } else if (this.rigType === 'avian') {
      this._buildAvianVisual();
    } else if (this.rigType === 'serpent') {
      this._buildSerpentVisual();
    } else if (this.rigType === 'toad') {
      this._buildToadVisual();
    } else if (this.rigType === 'spirit') {
      this._buildSpiritVisual();
    } else if (this.rigType === 'brute') {
      this._buildBruteVisual();
    } else {
      this._buildHumanoidVisual();
    }

    // Flash tell orb (blue / red flash ring above enemy)
    this.flashRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.048, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0x0099ff, transparent: true, opacity: 0 })
    );
    this.flashRing.position.set(
      0,
      this.rigType === 'quadruped' || this.rigType === 'serpent' || this.rigType === 'toad'
        ? 0.96
        : this.rigType === 'brute'
          ? 2.15
          : 1.62,
      0.55
    );
    this.bodyGroup.add(this.flashRing);

    applyInkOutline(this.bodyGroup, { thickness: 0.022 });
  }

  _buildQuadrupedVisual() {
    // Articulated quadruped beast/mythical creature (wolves, tigers, panthers, boars, kitsune, qilin, xiezhi, hellhounds, kirin)
    this.bodyGroup.scale.setScalar(this.cfg.scale || 1.0);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 0.78, 6, 10), this.inkMat);
    torso.rotation.x = Math.PI * 0.5;
    torso.position.set(0, 0.58, 0);
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    // Colorful dorsal mane / stripe hackles
    for (let m = 0; m < 4; m++) {
      const spike = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.28, 5),
        m % 2 === 0 ? this.inkDarkMat : this.accentMat
      );
      spike.position.set(0, 0.78 - m * 0.025, 0.28 - m * 0.16);
      spike.rotation.x = -0.52;
      this.bodyGroup.add(spike);
    }

    const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.54, 6), this.inkMat);
    head.rotation.x = Math.PI * 0.48;
    head.position.set(0, 0.75, 0.6);
    head.castShadow = true;
    this.bodyGroup.add(head);

    const eyeGeo = new THREE.BoxGeometry(0.068, 0.036, 0.04);
    const eyeL = new THREE.Mesh(eyeGeo, this.accentMat);
    eyeL.position.set(-0.085, 0.81, 0.67);
    const eyeR = new THREE.Mesh(eyeGeo, this.accentMat);
    eyeR.position.set(0.085, 0.81, 0.67);
    this.bodyGroup.add(eyeL, eyeR);

    const earGeo = new THREE.ConeGeometry(0.058, 0.22, 4);
    const earL = new THREE.Mesh(earGeo, this.inkDarkMat);
    earL.position.set(-0.11, 0.96, 0.48);
    const earR = new THREE.Mesh(earGeo, this.inkDarkMat);
    earR.position.set(0.11, 0.96, 0.48);
    this.bodyGroup.add(earL, earR);

    // Optional Mythical Antlers / Horns (Qilin, Xiezhi, Hellhound, Stone Kirin)
    if (this.cfg.mythicalHorns) {
      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.42, 5), this.accentMat);
        horn.position.set(side * 0.12, 1.06, 0.5);
        horn.rotation.set(-0.35, 0, -side * 0.35);
        this.bodyGroup.add(horn);
      });
    }

    // Multi-tail fan for Kitsune Spirit Foxes or single sweeping tail
    const tailCount = this.cfg.mythicalTails || 1;
    this.tails = [];
    for (let t = 0; t < tailCount; t++) {
      const frac = tailCount > 1 ? (t / (tailCount - 1)) * 2 - 1 : 0;
      const tail = new THREE.Mesh(
        new THREE.ConeGeometry(0.095, 0.68, 5),
        t % 2 === 0 ? this.inkMat : this.accentMat
      );
      tail.rotation.x = -Math.PI * 0.34;
      tail.rotation.z = frac * 0.52;
      tail.position.set(frac * 0.18, 0.72, -0.66);
      this.bodyGroup.add(tail);
      this.tails.push(tail);
    }
    this.tail = this.tails[0];

    this.legs = [];
    const legGeo = new THREE.CylinderGeometry(0.07, 0.044, 0.56, 6);
    const legOffsets = [
      [-0.19, 0.28, 0.34],
      [0.19, 0.28, 0.34],
      [-0.19, 0.28, -0.34],
      [0.19, 0.28, -0.34],
    ];
    legOffsets.forEach(([x, y, z]) => {
      const leg = new THREE.Mesh(legGeo, this.inkDarkMat);
      leg.position.set(x, y, z);
      leg.castShadow = true;
      this.bodyGroup.add(leg);
      this.legs.push(leg);
    });
  }

  _buildAvianVisual() {
    // Winged Storm Hawk, Azure Cloud Crane, and Tengu Wind-Fan Crow Warrior
    this.bodyGroup.scale.setScalar(this.cfg.scale || 1.15);

    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.58, 6, 10), this.inkMat);
    body.position.set(0, 1.38, 0);
    body.rotation.x = 0.25;
    body.castShadow = true;
    this.bodyGroup.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), this.inkMat);
    head.position.set(0, 1.82, 0.14);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 4), this.accentMat);
    beak.rotation.x = Math.PI * 0.5;
    beak.position.set(0, 1.8, 0.34);
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 4), this.accentMat);
    crest.position.set(0, 1.98, 0.08);
    this.bodyGroup.add(head, beak, crest);

    this.wings = [];
    [-1, 1].forEach((side) => {
      const wingPivot = new THREE.Group();
      wingPivot.position.set(side * 0.2, 1.52, -0.04);
      const wingMain = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.38), this.inkDarkMat);
      wingMain.position.set(side * 0.46, 0, 0);
      wingMain.castShadow = true;
      const wingTip = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.24), this.accentMat);
      wingTip.position.set(side * 0.88, 0, -0.06);
      wingPivot.add(wingMain, wingTip);
      this.bodyGroup.add(wingPivot);
      this.wings.push({ pivot: wingPivot, side });
    });

    const tailFan = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.44), this.inkDarkMat);
    tailFan.position.set(0, 1.08, -0.34);
    tailFan.rotation.x = -0.45;
    this.bodyGroup.add(tailFan);
  }

  _buildSerpentVisual() {
    // Coiled giant Wisteria Venom Viper
    this.bodyGroup.scale.setScalar(this.cfg.scale || 1.1);
    this.serpentSegs = [];
    for (let i = 0; i < 6; i++) {
      const r = Math.max(0.08, 0.2 - i * 0.02);
      const seg = new THREE.Mesh(
        new THREE.SphereGeometry(r, 9, 8),
        i % 2 === 0 ? this.inkMat : this.inkDarkMat
      );
      seg.position.set(Math.sin(i * 0.8) * 0.18, i === 0 ? 0.96 : Math.max(0.18, 0.86 - i * 0.14), 0.36 - i * 0.24);
      seg.castShadow = true;
      this.bodyGroup.add(seg);
      this.serpentSegs.push(seg);
    }
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.42, 6), this.accentMat);
    hood.position.set(0, 0.96, 0.28);
    hood.rotation.x = 0.3;
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.04), this.accentMat);
    eyeL.position.set(-0.08, 1.02, 0.48);
    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.035, 0.04), this.accentMat);
    eyeR.position.set(0.08, 1.02, 0.48);
    this.bodyGroup.add(hood, eyeL, eyeR);
  }

  _buildToadVisual() {
    // Bulky Gorge Acid-Spit Toad, Marsh Snapping Tortoise & Riverbank Bullfrog Brute
    this.bodyGroup.scale.setScalar(this.cfg.scale || 1.15);
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), this.inkMat);
    shell.scale.set(1.15, 0.72, 1.22);
    shell.position.set(0, 0.48, 0);
    shell.castShadow = true;
    this.bodyGroup.add(shell);

    const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 16), this.accentMat);
    ridge.rotation.x = Math.PI * 0.5;
    ridge.position.set(0, 0.42, 0);
    this.bodyGroup.add(ridge);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), this.inkDarkMat);
    head.position.set(0, 0.52, 0.48);
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), this.accentMat);
    eyeL.position.set(-0.14, 0.7, 0.54);
    const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), this.accentMat);
    eyeR.position.set(0.14, 0.7, 0.54);
    this.bodyGroup.add(head, eyeL, eyeR);

    this.legs = [];
    [
      [-0.36, 0.18, 0.24],
      [0.36, 0.18, 0.24],
      [-0.38, 0.22, -0.26],
      [0.38, 0.22, -0.26],
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.34, 6), this.inkDarkMat);
      leg.position.set(lx, ly, lz);
      this.bodyGroup.add(leg);
      this.legs.push(leg);
    });
  }

  _buildSpiritVisual() {
    // Floating Luminous Wisteria Lantern Wisp-Golem & Celestial Lotus Spirit
    this.bodyGroup.scale.setScalar(this.cfg.scale || 1.15);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), this.inkMat);
    core.position.set(0, 1.48, 0);
    core.castShadow = true;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.036, 8, 22), this.accentMat);
    halo.position.set(0, 1.54, 0);
    halo.userData.skipInkOutline = true;
    this.spiritHalo = halo;
    this.bodyGroup.add(core, halo);

    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.52, 4), this.inkDarkMat);
      petal.position.set(Math.cos(a) * 0.34, 1.02, Math.sin(a) * 0.34);
      petal.rotation.x = Math.PI;
      this.bodyGroup.add(petal);
    }
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.06), this.accentMat);
    eye.position.set(0, 1.52, 0.28);
    this.bodyGroup.add(eye);
  }

  _buildBruteVisual() {
    // M21: Towering Brute Proportions (1.46x–1.58x!) with sculpted armor & muscle silhouette
    this.bodyGroup.scale.setScalar(1.46 * (this.cfg.scale || 1.0));

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.24, 0.82, 8), this.inkMat);
    torso.scale.set(1.22, 1.0, 0.9);
    torso.position.set(0, 1.24, 0);
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.38), this.inkDarkMat);
    plate.position.set(0, 1.32, 0.04);
    this.bodyGroup.add(plate);

    const obi = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 8, 16), this.accentMat);
    obi.rotation.x = Math.PI * 0.5;
    obi.position.set(0, 0.86, 0);
    this.bodyGroup.add(obi);

    [-1, 1].forEach((side) => {
      const pauldron = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), this.inkDarkMat);
      pauldron.scale.set(1.25, 0.9, 1.1);
      pauldron.position.set(side * 0.46, 1.54, 0);
      pauldron.castShadow = true;
      this.bodyGroup.add(pauldron);

      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 5), this.accentMat);
      horn.position.set(side * 0.56, 1.7, 0.04);
      horn.rotation.z = -side * 0.55;
      this.bodyGroup.add(horn);
    });

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), this.inkMat);
    head.position.set(0, 1.78, 0.04);
    this.bodyGroup.add(head);

    if (this.cfg.headVisual === 'oni') {
      [-1, 1].forEach((side) => {
        const h = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.26, 5), this.accentMat);
        h.position.set(side * 0.13, 1.98, 0.08);
        h.rotation.z = -side * 0.35;
        this.bodyGroup.add(h);
      });
    } else if (this.cfg.headVisual !== 'none') {
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 8), this.inkDarkMat);
      helm.position.set(0, 1.92, 0.02);
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.04), this.accentMat);
      crest.position.set(0, 1.98, 0.16);
      this.bodyGroup.add(helm, crest);
    }

    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.04), this.accentMat);
    eye.position.set(0, 1.78, 0.2);
    this.bodyGroup.add(eye);

    this.legs = [];
    const legGeo = new THREE.CylinderGeometry(0.13, 0.09, 0.82, 7);
    [-0.22, 0.22].forEach((lx) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, 0.82, 0);
      const leg = new THREE.Mesh(legGeo, this.inkMat);
      leg.position.y = -0.41;
      leg.castShadow = true;
      legPivot.add(leg);
      const tasset = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.36, 7), this.inkDarkMat);
      tasset.position.y = -0.18;
      legPivot.add(tasset);
      this.bodyGroup.add(legPivot);
      this.legs.push(legPivot);
    });

    const offArm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.68, 7), this.inkMat);
    offArm.position.set(-0.44, 1.15, 0.12);
    offArm.rotation.z = 0.18;
    offArm.rotation.x = -0.35;
    this.bodyGroup.add(offArm);

    this.weaponPivot = new THREE.Group();
    this.weaponPivot.position.set(0.44, 1.44, 0.08);
    this.bodyGroup.add(this.weaponPivot);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.09, 0.62, 7), this.inkMat);
    arm.position.set(0, -0.26, 0.14);
    arm.rotation.x = -0.5;
    this.weaponPivot.add(arm);

    if (this.cfg.weaponVisual !== 'fists') {
      const clubGroup = new THREE.Group();
      clubGroup.position.set(0, -0.42, 0.46);
      clubGroup.rotation.x = Math.PI * 0.42;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.52, 7), this.inkDarkMat);
      handle.position.y = -0.12;
      const barrel = new THREE.Mesh(
        this.cfg.weaponVisual === 'greatsword'
          ? new THREE.BoxGeometry(0.08, 1.42, 0.22)
          : new THREE.CylinderGeometry(0.125, 0.068, 1.28, 8),
        this.bladeMat
      );
      barrel.position.y = 0.72;
      barrel.castShadow = true;
      clubGroup.add(handle, barrel);
      this.weaponPivot.add(clubGroup);
    }
  }

  _buildHumanoidVisual() {
    // M21: Player-Height Humanoid Mobs (~1.22x base) with 75-80% Player Anatomical Fidelity!
    this.bodyGroup.scale.setScalar((this.cfg.scale || 1.0) * 1.22);

    // Sculpted V-tapered haori chest + layered obi sash + crossed lapels + shoulder pauldrons
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.17, 0.74, 9), this.inkMat);
    torso.scale.set(1.14, 1.0, 0.85);
    torso.position.set(0, 1.16, 0);
    torso.castShadow = true;
    this.bodyGroup.add(torso);

    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.24), this.inkDarkMat);
    chestPlate.position.set(0, 1.24, 0.04);
    this.bodyGroup.add(chestPlate);

    const obi = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.195, 0.13, 10), this.accentMat);
    obi.scale.set(1.12, 1, 0.88);
    obi.position.set(0, 0.83, 0);
    this.bodyGroup.add(obi);

    // Waist sash hanging ribbons
    [-0.08, 0.08].forEach((ox, idx) => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.3, 0.024), this.accentMat);
      rib.position.set(ox, 0.67, 0.16);
      rib.rotation.z = idx === 0 ? 0.1 : -0.1;
      this.bodyGroup.add(rib);
    });

    // Sculpted Shoulder Deltoid Pauldrons & Crossed Haori Lapels
    [-1, 1].forEach((side) => {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 7), this.inkDarkMat);
      pauldron.scale.set(1.22, 0.85, 1.08);
      pauldron.position.set(side * 0.31, 1.44, 0);
      pauldron.castShadow = true;
      this.bodyGroup.add(pauldron);

      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.34, 0.028), this.accentMat);
      lapel.position.set(side * 0.08, 1.25, 0.168);
      lapel.rotation.z = side * 0.26;
      this.bodyGroup.add(lapel);
    });

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.078, 0.12, 8), this.inkDarkMat);
    neck.position.set(0, 1.54, 0);
    this.bodyGroup.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8), this.inkDarkMat);
    head.position.set(0, 1.68, 0);
    this.bodyGroup.add(head);

    // Expressive eyes + fierce slanted brows
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.024, 0.036), this.accentMat);
      eye.position.set(side * 0.052, 1.68, 0.144);
      eye.userData.skipInkOutline = true;
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.015, 0.02), this.inkMat);
      brow.position.set(side * 0.052, 1.715, 0.146);
      brow.rotation.z = side * 0.22;
      this.bodyGroup.add(eye, brow);
    });

    const hv = this.cfg.headVisual || 'jingasa';
    if (hv === 'hood') {
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.38, 9), this.inkDarkMat);
      hood.position.set(0, 1.78, -0.04);
      hood.rotation.x = -0.22;
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 7, 14), this.accentMat);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(0, 1.54, 0);
      this.bodyGroup.add(hood, collar);
      this.scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.68, 0.02), this.accentMat);
      this.scarfTail.position.set(0, 1.24, -0.22);
      this.scarfTail.rotation.x = 0.32;
      this.bodyGroup.add(this.scarfTail);
    } else if (hv === 'kabuto') {
      const helm = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.3, 10), this.inkDarkMat);
      helm.position.set(0, 1.84, 0);
      const visor = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 6, 16), this.accentMat);
      visor.rotation.x = Math.PI * 0.5;
      visor.position.set(0, 1.72, 0);
      const crest = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 6, 12, Math.PI), this.metalGoldMat);
      crest.rotation.z = Math.PI;
      crest.position.set(0, 1.94, 0.12);
      this.bodyGroup.add(helm, visor, crest);
    } else if (hv === 'topknot' || hv === 'crown') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), this.inkDarkMat);
      bun.position.set(0, 1.85, -0.02);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), this.accentMat);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(0, 1.85, -0.02);
      this.bodyGroup.add(bun, pin);
      if (hv === 'crown') {
        const cr = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 6, 14), this.metalGoldMat);
        cr.rotation.x = Math.PI * 0.5;
        cr.position.set(0, 1.82, 0);
        this.bodyGroup.add(cr);
      }
    } else if (hv === 'oni') {
      const mask = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.12), this.accentMat);
      mask.position.set(0, 1.62, 0.11);
      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.2, 4), this.accentMat);
        horn.position.set(side * 0.11, 1.84, 0.08);
        horn.rotation.z = -side * 0.35;
        this.bodyGroup.add(horn);
      });
      this.bodyGroup.add(mask);
    } else {
      const isWide = hv === 'kasa';
      const hat = new THREE.Mesh(
        new THREE.ConeGeometry(isWide ? 0.5 : 0.36, isWide ? 0.22 : 0.18, 14),
        this.inkMat
      );
      hat.position.set(0, 1.83, 0);
      hat.castShadow = true;
      const hatTrim = new THREE.Mesh(
        new THREE.TorusGeometry(isWide ? 0.48 : 0.34, 0.018, 6, 18),
        this.accentMat
      );
      hatTrim.rotation.x = Math.PI * 0.5;
      hatTrim.position.set(0, 1.73, 0);
      this.bodyGroup.add(hat, hatTrim);
    }

    // Wide uncrossed martial legs with pleated hakama panels, calf greaves & boots
    this.legs = [];
    const legGeo = new THREE.CylinderGeometry(0.078, 0.056, 0.78, 7);
    [-0.155, 0.155].forEach((lx, idx) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, 0.78, 0);
      legPivot.rotation.z = idx === 0 ? -0.07 : 0.07;
      const leg = new THREE.Mesh(legGeo, this.inkDarkMat);
      leg.position.y = -0.39;
      leg.castShadow = true;
      legPivot.add(leg);

      const hakama = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.16, 0.44, 7), this.inkMat);
      hakama.position.y = -0.22;
      legPivot.add(hakama);

      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.22), this.inkDarkMat);
      boot.position.set(0, -0.74, 0.04);
      legPivot.add(boot);

      this.bodyGroup.add(legPivot);
      this.legs.push(legPivot);
    });

    const offArm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.52, 6), this.inkMat);
    offArm.position.set(-0.27, 1.14, 0.1);
    offArm.rotation.x = -0.4;
    offArm.rotation.z = 0.15;
    this.bodyGroup.add(offArm);

    this.weaponPivot = new THREE.Group();
    this.weaponPivot.position.set(0.28, 1.34, 0.08);
    this.bodyGroup.add(this.weaponPivot);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.52, 6), this.inkMat);
    arm.position.set(0, -0.22, 0.12);
    arm.rotation.x = -0.5;
    this.weaponPivot.add(arm);

    const wv = this.cfg.weaponVisual || 'katana';
    if (wv === 'naginata' || wv === 'spear' || wv === 'staff') {
      const poleGroup = new THREE.Group();
      poleGroup.position.set(0, -0.34, 0.38);
      poleGroup.rotation.x = Math.PI * 0.44;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 1.85, 7), this.inkDarkMat);
      shaft.position.y = 0.25;
      poleGroup.add(shaft);
      if (wv !== 'staff') {
        const blade = new THREE.Mesh(
          wv === 'spear' ? new THREE.ConeGeometry(0.06, 0.48, 4) : new THREE.BoxGeometry(0.032, 0.72, 0.11),
          this.bladeMat
        );
        blade.position.set(0, 1.48, 0.02);
        const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24, 6), this.accentMat);
        tassel.rotation.x = Math.PI;
        tassel.position.set(0, 1.04, -0.05);
        poleGroup.add(blade, tassel);
      } else {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.22, 7), this.metalGoldMat);
        cap.position.y = 1.12;
        poleGroup.add(cap);
      }
      this.weaponPivot.add(poleGroup);
    } else if (wv === 'umbrella') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.35, 6), this.inkDarkMat);
      shaft.position.set(0, -0.34, 0.52);
      shaft.rotation.x = Math.PI * 0.46;
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.26, 12), this.accentMat);
      canopy.position.set(0, -0.34, 1.05);
      canopy.rotation.x = Math.PI * 0.46;
      this.weaponPivot.add(shaft, canopy);
    } else if (wv === 'fan') {
      const fan = new THREE.Mesh(new THREE.CircleGeometry(0.36, 10, 0, Math.PI * 0.7), this.accentMat);
      fan.position.set(0, -0.32, 0.44);
      this.weaponPivot.add(fan);
    } else if (wv === 'kunai') {
      const kunai = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.42, 4), this.accentMat);
      kunai.position.set(0, -0.34, 0.42);
      kunai.rotation.x = Math.PI * 0.48;
      this.weaponPivot.add(kunai);
    } else if (wv !== 'fists') {
      const bladeLen = wv === 'greatsword' ? 1.72 : wv === 'odachi' ? 1.56 : 1.12;
      const bladeW = wv === 'greatsword' ? 0.16 : 0.075;
      const tsuba = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.02, 8), this.metalGoldMat);
      tsuba.position.set(0, -0.36, 0.34);
      tsuba.rotation.x = Math.PI * 0.42;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, bladeLen, bladeW), this.bladeMat);
      blade.position.set(0, -0.36, 0.4 + bladeLen * 0.32);
      blade.rotation.x = Math.PI * 0.42;
      this.weaponPivot.add(tsuba, blade);
    }
  }

  _buildWorldBar() {
    this.barCanvas = document.createElement('canvas');
    this.barCanvas.width = 160;
    this.barCanvas.height = 36;
    this.barCtx = this.barCanvas.getContext('2d');
    this.barTex = new THREE.CanvasTexture(this.barCanvas);

    const mat = new THREE.SpriteMaterial({
      map: this.barTex,
      transparent: true,
      depthTest: false,
    });
    this.barSprite = new THREE.Sprite(mat);
    this.barSprite.scale.set(1.85, 0.42, 1);
    this.barSprite.position.set(0, this.cfg.barHeight, 0);
    this.barSprite.visible = false;
    this.root.add(this.barSprite);
    this._redrawBar(false);
  }

  _redrawBar(isLocked = false) {
    const ctx = this.barCtx;
    const w = this.barCanvas.width;
    const h = this.barCanvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(10, 12, 18, 0.84)';
    ctx.fillRect(6, 4, w - 12, h - 8);
    ctx.strokeStyle = isLocked ? '#f0c46c' : 'rgba(226, 214, 192, 0.35)';
    ctx.lineWidth = isLocked ? 2 : 1;
    ctx.strokeRect(6, 4, w - 12, h - 8);

    const hpRatio = Math.max(0, this.hp / Math.max(1, this.maxHp));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(12, 10, w - 24, 9);
    ctx.fillStyle = this.isStaggered ? '#ffd778' : '#d9262e';
    ctx.fillRect(12, 10, (w - 24) * hpRatio, 9);

    const posRatio = Math.max(0, this.posture / Math.max(1, this.maxPosture));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(12, 22, w - 24, 5);
    ctx.fillStyle = '#e6b84c';
    ctx.fillRect(12, 22, (w - 24) * posRatio, 5);

    this.barTex.needsUpdate = true;
  }

  applyNgPlusScaling(cycle = 0) {
    const num = Number(cycle);
    const c = Number.isFinite(num) && num >= 0 ? Math.floor(num) : 0;
    this.ngDamageMult = 1 + c * 0.25;
    const baseHp = Number.isFinite(this.cfg.maxHp) ? this.cfg.maxHp : 95;
    const basePos = Number.isFinite(this.cfg.maxPosture) ? this.cfg.maxPosture : 60;
    this.maxHp = Math.max(40, Math.round(baseHp * (1 + c * 0.4)));
    this.maxPosture = Math.max(30, Math.round(basePos * (1 + c * 0.3)));
    if (!this.isDead) {
      this.hp = this.maxHp;
      this.posture = this.maxPosture;
    }
  }

  respawn() {
    this.isDead = false;
    this.hp = Number.isFinite(this.maxHp) && this.maxHp > 0 ? this.maxHp : this.cfg.maxHp;
    this.posture =
      Number.isFinite(this.maxPosture) && this.maxPosture > 0 ? this.maxPosture : this.cfg.maxPosture;
    this.isStaggered = false;
    this.staggerTimer = 0;
    this.hurtTimer = 0;
    this.hitFlashTimer = 0;
    this.backflipTimer = 0;
    this.backflipCooldown = 0;
    this.isGuarding = false;
    this.guardTimer = 0;
    this.lightHitsTaken = 0;
    this.evadeTimer = 0;
    this.evadeDir = new THREE.Vector3();
    this.strafeSign = (this.id.charCodeAt(this.id.length - 1) % 2 === 0) ? 1 : -1;
    this.flankSwitchTimer = 1.6 + Math.random() * 1.4;
    this.pendingProjectile = null;
    this.pendingShockwave = null;
    this.pendingSmokeStep = null;
    this.knockbackVel.set(0, 0, 0);
    this.attack = null;
    this.aiState = 'patrol';
    this.aiCooldown = 0.5;
    this.position.copy(this.spawnPos);
    this.root.position.copy(this.position);
    this.root.visible = true;
    this.barSprite.visible = false;
    this._redrawBar(false);
  }

  takeDamage(hpLoss, postureLoss = 0, knockbackDir = null, knockbackForce = 4.2, { isHeavy = false, isKick = false } = {}) {
    if (this.isDead) return false;
    let safeHp = Number.isFinite(hpLoss) ? Math.max(0, hpLoss) : 0;
    let safePos = Number.isFinite(postureLoss) ? Math.max(0, postureLoss) : 0;
    if (!Number.isFinite(this.hp)) this.hp = this.maxHp;
    if (!Number.isFinite(this.posture)) this.posture = this.maxPosture;

    // M19: Active Defense — Humanoid martial-artist mobs can block predictable light spam!
    this.lastHitWasBlocked = false;
    const canGuard = this.cfg.family === 'human' && this.combatStyle !== 'brute' && !this.isStaggered;
    if (canGuard && this.isGuarding && !isHeavy && !isKick) {
      safeHp = Math.max(1, Math.round(safeHp * 0.18));
      safePos = Math.round(safePos * 0.72);
      this.lastHitWasBlocked = true;
      this.guardTimer = Math.max(0.25, this.guardTimer - 0.2);
      // Counter-punish timing shortened after a successful guard!
      this.aiCooldown = Math.min(this.aiCooldown, 0.26);
    } else {
      if (isHeavy || isKick) {
        this.isGuarding = false;
        this.guardTimer = 0;
        this.lightHitsTaken = 0;
      } else if (canGuard) {
        this.lightHitsTaken = (this.lightHitsTaken || 0) + 1;
        if (this.lightHitsTaken >= 2) {
          this.lightHitsTaken = 0;
          this.isGuarding = true;
          this.guardTimer = 0.85;
        }
      }
    }

    this.hp = Math.max(0, this.hp - safeHp);
    this.posture = Math.max(0, this.posture - safePos);
    this.hitFlashTimer = this.lastHitWasBlocked ? 0.08 : 0.16;
    const hasHyperArmor =
      this.combatStyle === 'brute' && this.attack && (this.attack.isHeavy || this.attack.flashType === 'red');
    if (!hasHyperArmor && !this.lastHitWasBlocked) {
      this.hurtTimer = 0.2;
    }
    this.aiState = 'chase';

    if (knockbackDir) {
      const kbScale = this.combatStyle === 'brute' ? 0.42 : this.lastHitWasBlocked ? 0.35 : 1.0;
      this.knockbackVel.set(
        knockbackDir.x * knockbackForce * kbScale,
        0,
        knockbackDir.z * knockbackForce * kbScale
      );
    }

    if (this.hp <= 0) {
      this.isDead = true;
      this.attack = null;
      this.isGuarding = false;
      this.root.visible = false;
      this.barSprite.visible = false;
      return true;
    }

    if (this.posture <= 0 && !this.isStaggered) {
      this.isStaggered = true;
      this.staggerTimer = 2.6;
      this.attack = null;
      this.isGuarding = false;
    }
    this.barSprite.visible = true;
    this._redrawBar(false);
    return false;
  }

  _startAttack(type) {
    const cs = this.combatStyle;
    const tierScale = 1 + ((this.cfg.tier || 1) - 1) * 0.14;

    if (cs === 'wolf') {
      this.attack = {
        type: 'wolf_pounce',
        phase: 'windup',
        timer: 0,
        windup: 0.34,
        active: 0.18,
        recovery: 0.38,
        damage: Math.round(14 * tierScale),
        postureDamage: Math.round(16 * tierScale),
        range: 2.35,
        arc: Math.PI * 0.65,
        lungeSpeed: 6.6,
        flashType: type === 'blue' ? 'blue' : null,
        hasHit: false,
        isHeavy: type === 'blue',
      };
    } else if (cs === 'ronin') {
      const isRed = type === 'red';
      this.attack = {
        type: isRed ? 'ronin_red_sweep' : 'ronin_cleave',
        phase: 'windup',
        timer: 0,
        windup: isRed ? 0.56 : 0.44,
        active: 0.2,
        recovery: 0.48,
        damage: Math.round((isRed ? 26 : 19) * tierScale),
        postureDamage: Math.round((isRed ? 32 : 22) * tierScale),
        range: 2.95,
        arc: Math.PI * 0.8,
        lungeSpeed: isRed ? 4.4 : 3.2,
        flashType: isRed ? 'red' : null,
        hasHit: false,
        isHeavy: true,
      };
    } else if (cs === 'naginata') {
      const isBlue = type === 'blue';
      this.attack = {
        type: isBlue ? 'naginata_blue_thrust' : 'naginata_sweep',
        phase: 'windup',
        timer: 0,
        windup: isBlue ? 0.46 : 0.38,
        active: 0.2,
        recovery: 0.44,
        damage: Math.round((isBlue ? 22 : 16) * tierScale),
        postureDamage: Math.round((isBlue ? 26 : 18) * tierScale),
        range: isBlue ? 3.65 : 3.35,
        arc: isBlue ? Math.PI * 0.45 : Math.PI * 0.92,
        lungeSpeed: isBlue ? 7.2 : 3.0,
        flashType: isBlue ? 'blue' : null,
        hasHit: false,
        isHeavy: isBlue,
      };
    } else if (cs === 'kunai') {
      if (type === 'ranged') {
        this.attack = {
          type: 'kunai_throw',
          phase: 'windup',
          timer: 0,
          windup: 0.36,
          active: 0.14,
          recovery: 0.42,
          damage: Math.round(14 * tierScale),
          postureDamage: Math.round(16 * tierScale),
          range: 0,
          arc: 0,
          lungeSpeed: 0,
          flashType: null,
          isRanged: true,
          projectileFired: false,
          hasHit: true,
          isHeavy: false,
        };
      } else {
        this.attack = {
          type: 'kunai_slash',
          phase: 'windup',
          timer: 0,
          windup: 0.26,
          active: 0.15,
          recovery: 0.32,
          damage: Math.round(12 * tierScale),
          postureDamage: Math.round(14 * tierScale),
          range: 2.3,
          arc: Math.PI * 0.72,
          lungeSpeed: 4.5,
          flashType: type === 'blue' ? 'blue' : null,
          hasHit: false,
          isHeavy: false,
        };
      }
    } else if (cs === 'brute') {
      const isRed = type === 'red';
      this.attack = {
        type: isRed ? 'brute_red_slam' : 'brute_crush',
        phase: 'windup',
        timer: 0,
        windup: isRed ? 0.72 : 0.56,
        active: 0.22,
        recovery: isRed ? 0.74 : 0.56,
        damage: Math.round((isRed ? 30 : 22) * tierScale),
        postureDamage: Math.round((isRed ? 42 : 30) * tierScale),
        range: isRed ? 4.4 : 3.15,
        arc: isRed ? Math.PI * 2.0 : Math.PI * 0.85,
        lungeSpeed: isRed ? 2.6 : 2.8,
        flashType: isRed ? 'red' : null,
        isShockwaveSlam: isRed,
        shockwaveFired: false,
        hasHit: false,
        isHeavy: true,
      };
    } else {
      const isBlue = type === 'blue';
      const isSecond = type === 'second';
      this.attack = {
        type: isBlue ? 'ashigaru_blue_lunge' : isSecond ? 'ashigaru_slash2' : 'ashigaru_slash',
        phase: 'windup',
        timer: 0,
        windup: isBlue ? 0.44 : isSecond ? 0.22 : 0.3,
        active: 0.16,
        recovery: isSecond ? 0.38 : 0.3,
        damage: Math.round((isBlue ? 18 : 12) * tierScale),
        postureDamage: Math.round((isBlue ? 22 : 14) * tierScale),
        range: 2.48,
        arc: Math.PI * 0.72,
        lungeSpeed: isBlue ? 5.8 : 3.0,
        flashType: isBlue ? 'blue' : null,
        chainFollowup: !isBlue && !isSecond && Math.random() < 0.55,
        hasHit: false,
        isHeavy: isBlue,
      };
    }
  }

  _startKunaiBackflip(playerPos) {
    const dx = this.position.x - playerPos.x;
    const dz = this.position.z - playerPos.z;
    const len = Math.hypot(dx, dz) || 1;
    this.backflipDir.set(dx / len, 0, dz / len);
    this.facingYaw = Math.atan2(-dx, -dz);
    this.backflipTimer = 0.34;
    this.backflipCooldown = 3.2;
    this.attack = null;
    this.pendingSmokeStep = this.position.clone();
  }

  update(dt, player, isLockedTarget = false, packPeers = null) {
    if (this.isDead) return;

    const distToPlayer = Math.hypot(
      player.position.x - this.position.x,
      player.position.z - this.position.z
    );

    // M25: 60 FPS Distance LOD Culling — hide & suspend roamers beyond 185m, throttle mid-far idle anims
    if (!isLockedTarget && !this.attack && this.aiState !== 'chase') {
      if (distToPlayer > 185) {
        if (this.root.visible) this.root.visible = false;
        return;
      }
      if (!this.root.visible) this.root.visible = true;
      if (distToPlayer > 85) {
        this._lodFrame = ((this._lodFrame || 0) + 1) & 1;
        if (this._lodFrame === 1) return;
        dt *= 2;
      }
    } else if (!this.root.visible) {
      this.root.visible = true;
    }

    this.animTime += dt;
    if (this.hitFlashTimer > 0) this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
    if (this.hurtTimer > 0) this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    if (this.aiCooldown > 0) this.aiCooldown = Math.max(0, this.aiCooldown - dt);
    if (this.backflipCooldown > 0) this.backflipCooldown = Math.max(0, this.backflipCooldown - dt);
    if (this.guardTimer > 0) {
      this.guardTimer = Math.max(0, this.guardTimer - dt);
      if (this.guardTimer <= 0) this.isGuarding = false;
    }
    this.flankSwitchTimer = (this.flankSwitchTimer || 1.6) - dt;
    if (this.flankSwitchTimer <= 0) {
      this.flankSwitchTimer = 1.5 + Math.random() * 1.4;
      this.strafeSign = -(this.strafeSign || 1);
    }

    if (this.isStaggered) {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) {
        this.isStaggered = false;
        this.posture = this.maxPosture;
      }
    } else if (!this.attack && this.posture < this.maxPosture) {
      this.posture = Math.min(this.maxPosture, this.posture + 7 * dt);
    }

    const distFromSpawn = Math.hypot(
      this.position.x - this.spawnPos.x,
      this.position.z - this.spawnPos.z
    );
    const playerInShrineSafe =
      Math.hypot(
        player.position.x - WORLD_LANDMARKS.shrine.x,
        player.position.z - WORLD_LANDMARKS.shrine.z
      ) < 15.5 || Boolean(isInVillageSafeZone(player.position.x, player.position.z));

    if (this.aiState === 'leash') {
      if (distFromSpawn < 1.8) {
        this.aiState = 'patrol';
        this.hp = this.maxHp;
        this.posture = this.maxPosture;
      }
    } else if (distFromSpawn > this.cfg.leashRadius || playerInShrineSafe) {
      this.aiState = 'leash';
      this.attack = null;
      this.backflipTimer = 0;
    } else if (distToPlayer <= this.cfg.aggroRadius && !player.isDead) {
      this.aiState = 'chase';
    } else if (distToPlayer > this.cfg.aggroRadius + 6) {
      this.aiState = 'patrol';
    }

    let moving = false;
    const cs = this.combatStyle;

    if (!this.isStaggered && this.hurtTimer <= 0) {
      if (this.backflipTimer > 0) {
        this.backflipTimer = Math.max(0, this.backflipTimer - dt);
        this.position.x += this.backflipDir.x * 13.5 * dt;
        this.position.z += this.backflipDir.z * 13.5 * dt;
        if (this.backflipTimer <= 0) {
          this._startAttack('ranged');
        }
      } else if (this.attack) {
        const atk = this.attack;
        atk.timer += dt;
        if (atk.phase === 'windup') {
          const toPlayerYaw = Math.atan2(
            player.position.x - this.position.x,
            player.position.z - this.position.z
          );
          this.facingYaw += wrapAngle(toPlayerYaw - this.facingYaw) * Math.min(1, dt * 8);
          if (atk.timer >= atk.windup) {
            atk.phase = 'active';
            atk.timer = 0;
            if (atk.isRanged && !atk.projectileFired) {
              atk.projectileFired = true;
              const origin = new THREE.Vector3(
                this.position.x + Math.sin(this.facingYaw) * 0.65,
                this.position.y + 1.32,
                this.position.z + Math.cos(this.facingYaw) * 0.65
              );
              const dir = new THREE.Vector3(
                player.position.x - origin.x,
                (player.position.y + 1.15) - origin.y,
                player.position.z - origin.z
              ).normalize();
              this.pendingProjectile = {
                origin,
                dir,
                speed: 19.5,
                damage: Math.round(atk.damage * (this.ngDamageMult || 1)),
                postureDamage: atk.postureDamage,
              };
            } else if (atk.isShockwaveSlam && !atk.shockwaveFired) {
              atk.shockwaveFired = true;
              this.pendingShockwave = {
                pos: this.position.clone(),
                radius: atk.range,
              };
            }
          }
        } else if (atk.phase === 'active') {
          const step = atk.lungeSpeed * dt;
          this.position.x += Math.sin(this.facingYaw) * step;
          this.position.z += Math.cos(this.facingYaw) * step;
          if (atk.timer >= atk.active) {
            atk.phase = 'recovery';
            atk.timer = 0;
          }
        } else if (atk.phase === 'recovery') {
          if (atk.timer >= atk.recovery) {
            // M22: Decisive committed 2-3 hit combo chains when player remains in strike range!
            if ((atk.chainFollowup || this.comboStepsLeft > 0) && distToPlayer <= 3.55) {
              this.comboStepsLeft = Math.max(0, (this.comboStepsLeft || 0) - 1);
              this._startAttack(this.comboStepsLeft > 0 ? 'second' : Math.random() < 0.4 ? 'blue' : 'second');
            } else {
              this.attack = null;
              this.comboStepsLeft = 0;
              // Brief crisp post-combo backstep (<= 0.24s), never aimless orbiting!
              if (
                (this.cfg.family === 'human' && cs !== 'brute' && Math.random() < 0.34) ||
                (cs === 'wolf' && Math.random() < 0.28)
              ) {
                const sideYaw = this.facingYaw + Math.PI * (0.72 * (this.strafeSign || 1));
                this.evadeDir.set(Math.sin(sideYaw), 0, Math.cos(sideYaw)).normalize();
                this.evadeTimer = 0.2;
              }
              this.repositionTimer = 0;
              this.aiCooldown =
                cs === 'wolf'
                  ? 0.36 + Math.random() * 0.22
                  : cs === 'kunai'
                    ? 0.62 + Math.random() * 0.28
                    : cs === 'brute'
                      ? 0.68 + Math.random() * 0.26
                      : 0.42 + Math.random() * 0.24;
            }
          }
        }
      } else if (this.evadeTimer > 0) {
        this.evadeTimer = Math.max(0, this.evadeTimer - dt);
        this.position.x += this.evadeDir.x * 7.8 * dt;
        this.position.z += this.evadeDir.z * 7.8 * dt;
        moving = true;
      } else if (this.aiState === 'leash') {
        const yaw = Math.atan2(
          this.spawnPos.x - this.position.x,
          this.spawnPos.z - this.position.z
        );
        this.facingYaw += wrapAngle(yaw - this.facingYaw) * Math.min(1, dt * 7);
        const spd = this.cfg.moveSpeed * 1.15;
        this.position.x += Math.sin(this.facingYaw) * spd * dt;
        this.position.z += Math.cos(this.facingYaw) * spd * dt;
        moving = true;
      } else if (this.aiState === 'chase') {
        const targetYaw = Math.atan2(
          player.position.x - this.position.x,
          player.position.z - this.position.z
        );
        this.facingYaw += wrapAngle(targetYaw - this.facingYaw) * Math.min(1, dt * 9);

        // Whiff punish: if player is recovering from a swing nearby, seize the opening!
        if (
          player.attack &&
          player.attack.phase === 'recovery' &&
          distToPlayer < 4.2 &&
          this.aiCooldown > 0.22
        ) {
          this.aiCooldown = 0.16;
        }

        if (cs === 'kunai') {
          if (distToPlayer < 3.6 && this.backflipCooldown <= 0) {
            this._startKunaiBackflip(player.position);
          } else if (distToPlayer > 11.2) {
            this.position.x += Math.sin(this.facingYaw) * this.cfg.moveSpeed * dt;
            this.position.z += Math.cos(this.facingYaw) * this.cfg.moveSpeed * dt;
            moving = true;
          } else if (this.aiCooldown <= 0) {
            if (distToPlayer < 2.6) {
              this._startAttack(Math.random() < 0.35 ? 'blue' : 'normal');
            } else {
              this._startAttack('ranged');
            }
          } else {
            const strafeYaw = this.facingYaw + Math.PI * 0.5 * (this.strafeSign || 1);
            this.position.x += Math.sin(strafeYaw) * (this.cfg.moveSpeed * 0.62) * dt;
            this.position.z += Math.cos(strafeYaw) * (this.cfg.moveSpeed * 0.62) * dt;
            moving = true;
          }
        } else {
          // M22: Decisive, Aggressive Engagement — Sprint/Lunge straight into strike range, <=0.62s max reposition!
          const strikeRange =
            cs === 'naginata' ? 3.25 : cs === 'brute' ? 3.05 : cs === 'ronin' ? 2.85 : 2.55;
          const commitRange = strikeRange * 0.94;

          if (distToPlayer > commitRange) {
            // Sprint aggressively into strike distance with only a slight diagonal offset when peers are close
            const hasClosePeer =
              packPeers &&
              packPeers.some(
                (o) =>
                  o &&
                  o !== this &&
                  !o.isDead &&
                  Math.hypot(o.position.x - this.position.x, o.position.z - this.position.z) < 2.2
              );
            const diagOffset = hasClosePeer ? (this.strafeSign || 1) * 0.26 : 0;
            const moveYaw = this.facingYaw + diagOffset;
            const sprintMult = distToPlayer > strikeRange + 1.4 ? 1.24 : 1.1;
            this.position.x += Math.sin(moveYaw) * (this.cfg.moveSpeed * sprintMult) * dt;
            this.position.z += Math.cos(moveYaw) * (this.cfg.moveSpeed * sprintMult) * dt;
            moving = true;
            this.repositionTimer = 0;

            // Aggressive lunging opener if just outside melee reach & cooldown ready!
            if (this.aiCooldown <= 0 && distToPlayer <= strikeRange + 1.45) {
              this.isGuarding = false;
              this.comboStepsLeft = cs === 'brute' ? 0 : 1 + (Math.random() < 0.55 ? 1 : 0);
              this._startAttack(cs === 'brute' || cs === 'ronin' ? 'red' : 'blue');
            }
          } else if (this.aiCooldown <= 0 || this.repositionTimer >= 0.62) {
            // Committed 2-3 hit combo chains, feint-lunges, or guard-breaking heavy strikes!
            this.isGuarding = false;
            this.repositionTimer = 0;
            this.aiCooldown = 0;
            this.comboStepsLeft = cs === 'brute' ? 0 : Math.random() < 0.68 ? 2 : 1;
            const r = Math.random();
            if (cs === 'brute' && r < 0.48) this._startAttack('red');
            else if (cs === 'ronin' && r < 0.4) this._startAttack('red');
            else if (cs === 'naginata' && r < 0.44) this._startAttack('blue');
            else if (cs === 'ashigaru' && r < 0.38) this._startAttack('blue');
            else if (cs === 'wolf' && r < 0.36) this._startAttack('blue');
            else this._startAttack('normal');
          } else {
            // Strictly bounded <= 0.62s tactical micro-reposition / guard before striking!
            this.repositionTimer = (this.repositionTimer || 0) + dt;
            if (
              this.cfg.family === 'human' &&
              cs !== 'brute' &&
              !this.isGuarding &&
              player.attack &&
              distToPlayer < 3.4
            ) {
              this.isGuarding = true;
              this.guardTimer = 0.45;
            }
            const stepYaw = this.facingYaw + Math.PI * 0.38 * (this.strafeSign || 1);
            const stepSpd = this.cfg.moveSpeed * (this.isGuarding ? 0.25 : 0.48);
            this.position.x += Math.sin(stepYaw) * stepSpd * dt;
            this.position.z += Math.cos(stepYaw) * stepSpd * dt;
            moving = true;
          }
        }
      } else {
        this.patrolAngle += dt * 0.42;
        const tx = this.spawnPos.x + Math.cos(this.patrolAngle) * 3.2;
        const tz = this.spawnPos.z + Math.sin(this.patrolAngle) * 3.2;
        const dx = tx - this.position.x;
        const dz = tz - this.position.z;
        if (Math.hypot(dx, dz) > 0.35) {
          const yaw = Math.atan2(dx, dz);
          this.facingYaw += wrapAngle(yaw - this.facingYaw) * Math.min(1, dt * 4);
          this.position.x += Math.sin(this.facingYaw) * (this.cfg.moveSpeed * 0.42) * dt;
          this.position.z += Math.cos(this.facingYaw) * (this.cfg.moveSpeed * 0.42) * dt;
          moving = true;
        }
      }
    }

    if (this.knockbackVel.lengthSq() > 0.001) {
      this.position.addScaledVector(this.knockbackVel, dt);
      this.knockbackVel.multiplyScalar(Math.exp(-10 * dt));
    }

    const sepDx = this.position.x - player.position.x;
    const sepDz = this.position.z - player.position.z;
    const sepDist = Math.hypot(sepDx, sepDz);
    const minSep = this.radius + player.radius;
    if (sepDist > 0.001 && sepDist < minSep) {
      const push = (minSep - sepDist) * 0.5;
      this.position.x += (sepDx / sepDist) * push;
      this.position.z += (sepDz / sepDist) * push;
    }

    // Pack separation so multiple chasing mobs surround instead of stacking!
    if (packPeers && this.aiState === 'chase') {
      for (let i = 0; i < packPeers.length; i++) {
        const other = packPeers[i];
        if (!other || other === this || other.isDead) continue;
        const pdx = this.position.x - other.position.x;
        const pdz = this.position.z - other.position.z;
        const pDist = Math.hypot(pdx, pdz);
        const wantGap = (this.radius + other.radius) * 1.45 + 0.5;
        if (pDist > 0.001 && pDist < wantGap) {
          const push = (wantGap - pDist) * 0.35;
          this.position.x += (pdx / pDist) * push;
          this.position.z += (pdz / pDist) * push;
        }
      }
    }

    resolveWorldCollision(this.position, this.radius);
    this.root.position.copy(this.position);
    this.root.rotation.y = this.facingYaw;

    // Procedural animations across all 7 rig types
    const walkFreq = this.rigType === 'quadruped' ? 11 : this.rigType === 'brute' ? 5.6 : 7.8;
    const swing = moving ? Math.sin(this.animTime * walkFreq) * 0.52 : 0;
    if (this.legs) {
      this.legs.forEach((leg, i) => {
        leg.rotation.x = i % 2 === 0 ? swing : -swing;
      });
    }
    if (this.tails) {
      this.tails.forEach((t, idx) => {
        t.rotation.z = Math.sin(this.animTime * 6 + idx * 0.7) * 0.28;
      });
    }
    if (this.wings) {
      const flap = Math.sin(this.animTime * (moving ? 11 : 5.2)) * 0.48;
      this.wings.forEach((w) => {
        w.pivot.rotation.z = w.side * flap;
      });
    }
    if (this.serpentSegs) {
      this.serpentSegs.forEach((seg, idx) => {
        seg.position.x = Math.sin(this.animTime * (moving ? 8 : 3.5) - idx * 0.7) * 0.22;
      });
    }
    if (this.spiritHalo) {
      this.spiritHalo.rotation.z += dt * 1.8;
      this.spiritHalo.rotation.x = Math.sin(this.animTime * 2.2) * 0.28;
    }
    if (this.scarfTail) {
      this.scarfTail.rotation.x = 0.28 + (moving ? 0.35 : 0) + Math.sin(this.animTime * 7) * 0.16;
    }
    if (this.weaponPivot) {
      if (this.isGuarding && !this.attack) {
        this.weaponPivot.rotation.x = -0.92;
        this.weaponPivot.rotation.y = 0.72;
        this.weaponPivot.rotation.z = 0.55;
      } else if (this.attack) {
        if (this.attack.phase === 'windup') {
          this.weaponPivot.rotation.x = this.attack.isShockwaveSlam ? -1.85 : -1.25;
          this.weaponPivot.rotation.y = this.attack.type === 'naginata_blue_thrust' ? 0.1 : -0.5;
        } else if (this.attack.phase === 'active') {
          this.weaponPivot.rotation.x = this.attack.isShockwaveSlam ? 1.35 : 1.05;
          this.weaponPivot.rotation.y = this.attack.type === 'naginata_sweep' ? 1.15 : 0.65;
        } else {
          this.weaponPivot.rotation.x *= 0.85;
          this.weaponPivot.rotation.y *= 0.85;
        }
      } else {
        this.weaponPivot.rotation.x = Math.sin(this.animTime * 2.5) * 0.08;
        this.weaponPivot.rotation.y = 0;
      }
    }

    if (this.backflipTimer > 0) {
      const bfT = 1 - this.backflipTimer / 0.34;
      this.bodyGroup.position.y = Math.sin(bfT * Math.PI) * 1.45;
      this.bodyGroup.rotation.x = -bfT * Math.PI * 2;
    } else {
      const hover =
        this.rigType === 'avian' || this.rigType === 'spirit'
          ? Math.sin(this.animTime * 3.8) * 0.16
          : 0;
      this.bodyGroup.position.y = hover;
      this.bodyGroup.rotation.x = this.hurtTimer > 0 ? -0.24 : this.isStaggered ? 0.24 : 0;
    }

    this.inkMat.emissive.setHex(
      this.hitFlashTimer > 0 ? 0xb82428 : this.isStaggered ? 0x3b2a08 : 0x000000
    );

    if (this.attack && this.attack.phase === 'windup' && this.attack.flashType) {
      this.flashRing.material.color.setHex(
        this.attack.flashType === 'red' ? 0xff242c : 0x24a4ff
      );
      this.flashRing.material.opacity = 0.88;
      const s = 0.85 + Math.sin(this.animTime * 26) * 0.24;
      this.flashRing.scale.setScalar(s);
    } else {
      this.flashRing.material.opacity = 0;
    }

    const shouldShowBar =
      (this.hp < this.maxHp || isLockedTarget || this.aiState === 'chase') &&
      distToPlayer < 26;
    this.barSprite.visible = shouldShowBar;
    if (shouldShowBar) {
      this._redrawBar(isLockedTarget);
    }
  }
}
