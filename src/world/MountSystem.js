import * as THREE from 'three';
import {
  getTerrainHeight,
  getWaterSurfaceAt,
  getRoadInfoAt,
  resolveWorldCollision,
  WATER_LEVEL,
} from './OpenWorld.js';
import { applyInkOutline } from '../vfx/InkStyle.js';

/**
 * InkBlade — Milestone 18: Rideable Murim Mounts & Stable System
 * ----------------------------------------------------------------
 * Fully decoupled from Fighter.js! Supports 4 unlockable/purchasable mounts:
 *  1. Ferghana Ink-Steed (250 Spirit Ink) — 1.65x sprint speed
 *  2. Crimson-Mane Battle Charger (600 Spirit Ink) — 1.80x speed + gallop trample knockback
 *  3. Jade-Antler Spirit Stag (1,100 Spirit Ink) — 1.90x speed + high leap + water-skimming trot
 *  4. Obsidian Cloud-Qilin (2,000 Spirit Ink) — 2.05x speed + double-jump air-dash
 *
 * Summon/Dismiss via [G] (Gamepad D-Pad Down). Attacking while mounted unleashes
 * a Mounted Cavalry Slash / Dismount Leap Strike directly into foot combat.
 */

export const MOUNT_CATALOG = {
  ferghanaSteed: {
    id: 'ferghanaSteed',
    name: 'FERGHANA INK-STEED',
    shortName: 'INK-STEED',
    seal: '駿',
    cost: 250,
    speedMult: 2.65,
    jumpMult: 1.18,
    waterSkim: false,
    trample: false,
    airDash: false,
    bodyHex: 0x1a1e28,
    maneHex: 0xd0d8e4,
    accentHex: 0x9aa6b8,
    hoofHex: 0xc2ccd8,
    kind: 'horse',
    desc: 'Swift black-and-silver Jianghu warhorse (2.65x gallop speed + road boost) built for the 10000-li realm.',
  },
  crimsonCharger: {
    id: 'crimsonCharger',
    name: 'CRIMSON-MANE BATTLE CHARGER',
    shortName: 'BATTLE CHARGER',
    seal: '赤',
    cost: 600,
    speedMult: 3.0,
    jumpMult: 1.24,
    waterSkim: false,
    trample: true,
    airDash: false,
    bodyHex: 0x5c181e,
    maneHex: 0xe63238,
    accentHex: 0xe0a838,
    hoofHex: 0xff6230,
    kind: 'charger',
    desc: 'Armored scarlet-barded warhorse (3.0x gallop speed + road boost) whose heavy charge tramples roaming mobs.',
  },
  jadeStag: {
    id: 'jadeStag',
    name: 'JADE-ANTLER SPIRIT STAG',
    shortName: 'SPIRIT STAG',
    seal: '鹿',
    cost: 1100,
    speedMult: 3.35,
    jumpMult: 1.56,
    waterSkim: true,
    trample: false,
    airDash: false,
    bodyHex: 0x1d7a5e,
    maneHex: 0x70f5c4,
    accentHex: 0xf2ca52,
    hoofHex: 0x5ef5b8,
    kind: 'stag',
    desc: 'Luminous emerald-and-gold spirit stag (3.35x speed, high leap, skims cleanly across rivers & lakes).',
  },
  obsidianQilin: {
    id: 'obsidianQilin',
    name: 'OBSIDIAN CLOUD-QILIN',
    shortName: 'CLOUD-QILIN',
    seal: '麒',
    cost: 2000,
    speedMult: 3.8,
    jumpMult: 1.66,
    waterSkim: true,
    trample: true,
    airDash: true,
    bodyHex: 0x1e1830,
    maneHex: 0xc052ff,
    accentHex: 0xffc845,
    hoofHex: 0xd870ff,
    kind: 'qilin',
    desc: 'Legendary horned Cloud-Qilin (3.8x speed, water-skimming, trample & double-jump air-dash across vast valleys).',
  },
};

export const MOUNT_IDS = Object.keys(MOUNT_CATALOG);

export class MountSystem {
  constructor({ scene, impactVfx = null, audio = null }) {
    this.scene = scene;
    this.impactVfx = impactVfx;
    this.audio = audio;

    this.isMounted = false;
    this.activeMountId = null;
    this.mountGroup = null;
    this.legs = [];
    this.tailGroup = null;
    this.neckGroup = null;

    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.facingYaw = 0;
    this.airHeight = 0;
    this.verticalVel = 0;
    this.jumpsUsed = 0;
    this.gallopPhase = 0;
    this.trampleCooldowns = new Map();
    this._summonRingTimer = 0;
  }

  _clearVisual() {
    if (this.mountGroup) {
      this.scene.remove(this.mountGroup);
      this.mountGroup = null;
      this.legs = [];
      this.tailGroup = null;
      this.neckGroup = null;
    }
  }

  _buildMountMesh(cfg) {
    this._clearVisual();
    const grp = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: cfg.bodyHex,
      roughness: cfg.kind === 'qilin' ? 0.38 : 0.62,
      metalness: cfg.kind === 'qilin' || cfg.kind === 'charger' ? 0.35 : 0.1,
    });
    const maneMat = new THREE.MeshStandardMaterial({
      color: cfg.maneHex,
      roughness: 0.45,
      emissive: cfg.kind === 'stag' || cfg.kind === 'qilin' ? cfg.maneHex : 0x000000,
      emissiveIntensity: cfg.kind === 'stag' || cfg.kind === 'qilin' ? 0.38 : 0,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: cfg.accentHex,
      roughness: 0.32,
      metalness: 0.72,
      emissive: cfg.kind === 'qilin' || cfg.kind === 'stag' ? cfg.accentHex : 0x000000,
      emissiveIntensity: cfg.kind === 'qilin' ? 0.35 : 0.15,
    });
    const hoofMat = new THREE.MeshBasicMaterial({ color: cfg.hoofHex });

    // Sculpted barrel torso
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.46, 1.56, 10),
      bodyMat
    );
    torso.rotation.x = Math.PI * 0.5;
    torso.position.set(0, 1.18, 0);
    torso.castShadow = true;
    grp.add(torso);

    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), bodyMat);
    chest.position.set(0, 1.2, 0.68);
    chest.castShadow = true;
    const rump = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8), bodyMat);
    rump.position.set(0, 1.2, -0.68);
    rump.castShadow = true;
    grp.add(chest, rump);

    // Saddle & stirrups
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 0.68), accentMat);
    saddle.position.set(0, 1.58, -0.05);
    const saddleTrim = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.22), maneMat);
    saddleTrim.position.set(0, 1.66, -0.32);
    grp.add(saddle, saddleTrim);

    // Armored barding plates for Battle Charger & Cloud-Qilin
    if (cfg.kind === 'charger' || cfg.kind === 'qilin') {
      const barding = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 0.76), accentMat);
      barding.position.set(0, 1.22, 0.58);
      const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.62), accentMat);
      rearPlate.position.set(0, 1.24, -0.58);
      grp.add(barding, rearPlate);
    }

    // Neck & Head Group
    const neckGrp = new THREE.Group();
    neckGrp.position.set(0, 1.38, 0.82);
    grp.add(neckGrp);
    this.neckGroup = neckGrp;

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.82, 8), bodyMat);
    neck.position.set(0, 0.34, 0.22);
    neck.rotation.x = 0.52;
    neck.castShadow = true;
    neckGrp.add(neck);

    const mane = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.22), maneMat);
    mane.position.set(0, 0.38, 0.06);
    mane.rotation.x = 0.52;
    neckGrp.add(mane);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.56), bodyMat);
    head.position.set(0, 0.68, 0.56);
    head.rotation.x = 0.22;
    head.castShadow = true;
    neckGrp.add(head);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({
      color: cfg.kind === 'qilin' ? 0xffd24d : cfg.kind === 'stag' ? 0x7effd4 : 0xffe8b0,
    });
    [-0.14, 0.14].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), eyeMat);
      eye.position.set(ex, 0.72, 0.58);
      eye.userData.skipInkOutline = true;
      neckGrp.add(eye);
    });

    // Species headgear: Ears / Luminous Antlers / Qilin Horns
    if (cfg.kind === 'stag') {
      [-1, 1].forEach((side) => {
        const mainAntler = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.04, 0.78, 6), accentMat);
        mainAntler.position.set(side * 0.18, 1.1, 0.38);
        mainAntler.rotation.z = side * -0.45;
        mainAntler.rotation.x = -0.25;
        const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 0.42, 5), accentMat);
        tine.position.set(side * 0.32, 1.24, 0.46);
        tine.rotation.z = side * 0.25;
        neckGrp.add(mainAntler, tine);
      });
    } else if (cfg.kind === 'qilin') {
      [-1, 1].forEach((side) => {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.62, 6), accentMat);
        horn.position.set(side * 0.12, 1.08, 0.38);
        horn.rotation.z = side * -0.22;
        horn.rotation.x = -0.35;
        neckGrp.add(horn);
      });
      const browCrest = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), maneMat);
      browCrest.position.set(0, 0.88, 0.62);
      browCrest.userData.skipInkOutline = true;
      neckGrp.add(browCrest);
    } else {
      [-1, 1].forEach((side) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 5), bodyMat);
        ear.position.set(side * 0.1, 0.88, 0.42);
        neckGrp.add(ear);
      });
    }

    // Flowing Tail
    const tailGrp = new THREE.Group();
    tailGrp.position.set(0, 1.28, -1.04);
    const tailMesh = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.92, 7), maneMat);
    tailMesh.position.set(0, -0.38, -0.18);
    tailMesh.rotation.x = -0.45;
    tailGrp.add(tailMesh);
    grp.add(tailGrp);
    this.tailGroup = tailGrp;

    // 4 Articulated Legs with glowing hooves
    this.legs = [];
    const legOffsets = [
      { x: -0.28, z: 0.66, phase: 0 },
      { x: 0.28, z: 0.66, phase: 0.45 },
      { x: -0.28, z: -0.66, phase: Math.PI },
      { x: 0.28, z: -0.66, phase: Math.PI + 0.45 },
    ];
    legOffsets.forEach((lo) => {
      const hip = new THREE.Group();
      hip.position.set(lo.x, 1.02, lo.z);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.54, 7), bodyMat);
      upper.position.y = -0.26;
      upper.castShadow = true;
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.064, 0.52, 7), bodyMat);
      lower.position.y = -0.74;
      lower.castShadow = true;
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.12, 7), hoofMat);
      hoof.position.y = -0.98;
      hoof.userData.skipInkOutline = true;
      hip.add(upper, lower, hoof);
      grp.add(hip);
      this.legs.push({ pivot: hip, phase: lo.phase });
    });

    applyInkOutline(grp, { thickness: 0.02 });
    this.mountGroup = grp;
    this.scene.add(grp);
  }

  getActiveConfig() {
    return this.activeMountId ? MOUNT_CATALOG[this.activeMountId] || null : null;
  }

  summon(mountId, player) {
    const cfg = MOUNT_CATALOG[mountId];
    if (!cfg || !player || player.isDead) return false;
    this.activeMountId = mountId;
    this._buildMountMesh(cfg);
    this.isMounted = true;
    this.position.copy(player.position);
    this.facingYaw = player.facingYaw;
    this.velocity.set(0, 0, 0);
    this.airHeight = 0;
    this.verticalVel = 0;
    this.jumpsUsed = 0;
    this.trampleCooldowns.clear();

    this.mountGroup.position.copy(this.position);
    this.mountGroup.rotation.y = this.facingYaw;

    if (this.impactVfx) {
      this.impactVfx.spawnPostureBreak(
        this.position.clone().add(new THREE.Vector3(0, 0.35, 0)),
        cfg.accentHex
      );
    }
    if (this.audio) {
      this.audio.playPerfectDodge();
    }
    return true;
  }

  dismount(player, { spawnVfx = true } = {}) {
    if (!this.isMounted) return;
    const cfg = this.getActiveConfig();
    this.isMounted = false;
    if (player) {
      player.position.copy(this.position);
      player.position.y = getTerrainHeight(player.position.x, player.position.z);
      player.facingYaw = this.facingYaw;
      player.body.position.y = 0;
      player.airHeight = Math.max(0, this.airHeight);
      player.verticalVel = this.verticalVel;
    }
    if (spawnVfx && this.impactVfx) {
      this.impactVfx.spawnFootstepDust(this.position, true);
      if (cfg) {
        this.impactVfx.spawnPostureBreak(
          this.position.clone().add(new THREE.Vector3(0, 0.6, 0)),
          cfg.maneHex
        );
      }
    }
    this._clearVisual();
  }

  reset(player) {
    if (this.isMounted) {
      this.dismount(player, { spawnVfx: false });
    } else {
      this._clearVisual();
    }
  }

  /**
   * Mounted Cavalry Slash / Dismount Leap Strike:
   * Launches the rider forward off the saddle into a sweeping shockwave cleave!
   */
  triggerDismountStrike(player, roamingEnemies = [], engagedBoss = null, onHitCallback = null) {
    if (!this.isMounted) return false;
    const cfg = this.getActiveConfig();
    const fwdX = Math.sin(this.facingYaw);
    const fwdZ = Math.cos(this.facingYaw);

    this.dismount(player, { spawnVfx: true });
    player.airHeight = 1.35;
    player.verticalVel = 5.4;
    player.velocity.set(fwdX * 14.5, 0, fwdZ * 14.5);

    const strikeCenter = player.position.clone().add(new THREE.Vector3(fwdX * 2.4, 0.6, fwdZ * 2.4));
    if (this.impactVfx) {
      this.impactVfx.spawnSlashWave(player.position, this.facingYaw, cfg ? cfg.accentHex : 0xffc845);
      this.impactVfx.spawnPostureBreak(strikeCenter, cfg ? cfg.maneHex : 0xe6323a);
    }
    if (this.audio) {
      this.audio.playWhoosh(true, player.weaponType);
      this.audio.playPostureBreak();
    }

    const hitRadius = 4.6;
    const baseDmg = 36;
    const basePos = 48;
    const hitDir = new THREE.Vector3(fwdX, 0.28, fwdZ).normalize();

    if (engagedBoss && !engagedBoss.isDead && !engagedBoss.isTransitioning) {
      if (Math.hypot(engagedBoss.position.x - strikeCenter.x, engagedBoss.position.z - strikeCenter.z) <= hitRadius) {
        engagedBoss.hp = Math.max(0, engagedBoss.hp - baseDmg);
        engagedBoss.posture = Math.max(0, engagedBoss.posture - basePos);
        engagedBoss.hitFlashTimer = 0.16;
        if (onHitCallback) onHitCallback(engagedBoss, baseDmg, false);
      }
    }
    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (!e || e.isDead) continue;
      if (Math.hypot(e.position.x - strikeCenter.x, e.position.z - strikeCenter.z) <= hitRadius) {
        const killed = e.takeDamage(baseDmg, basePos, hitDir, 8.2);
        if (onHitCallback) onHitCallback(e, baseDmg, true, killed);
      }
    }
    return true;
  }

  update(dt, { player, input, moveWorldDir, pillSpeedMult = 1.0, roamingEnemies = [], onTrampleHit = null }) {
    if (!this.isMounted || !this.mountGroup || !player) return;
    const cfg = this.getActiveConfig();
    if (!cfg) return;

    // Tick trample per-enemy cooldowns
    for (const [k, v] of this.trampleCooldowns.entries()) {
      if (v - dt <= 0) this.trampleCooldowns.delete(k);
      else this.trampleCooldowns.set(k, v - dt);
    }

    const sprinting = input.isSprinting();
    // M22: Fast 2.65x-3.8x mount gallop + automatic +22% stamina-free sandy highway speed boost!
    const onSandyRoad = getRoadInfoAt(this.position.x, this.position.z).onRoad;
    const roadBoost = onSandyRoad ? 1.22 : 1.0;
    const baseSpeed = (sprinting ? 9.6 : 7.4) * cfg.speedMult * pillSpeedMult * roadBoost;

    // Steering & gallop acceleration
    const targetVel = new THREE.Vector3();
    if (moveWorldDir && moveWorldDir.lengthSq() > 0.001) {
      targetVel.copy(moveWorldDir).setY(0).normalize().multiplyScalar(baseSpeed);
      const desiredYaw = Math.atan2(targetVel.x, targetVel.z);
      let diff = desiredYaw - this.facingYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.facingYaw += diff * (1 - Math.exp(-8.5 * dt));
    }
    const accel = targetVel.lengthSq() > 0.01 ? 9.5 : 11.0;
    this.velocity.lerp(targetVel, 1 - Math.exp(-accel * dt));

    // Jump & Cloud-Qilin Double-Jump Air-Dash!
    if (input.consumeJump()) {
      if (this.airHeight <= 0.05) {
        this.verticalVel = 9.4 * cfg.jumpMult;
        this.jumpsUsed = 1;
        if (this.audio) this.audio.playWhoosh(false);
        if (this.impactVfx) this.impactVfx.spawnFootstepDust(this.position, true);
      } else if (cfg.airDash && this.jumpsUsed < 2) {
        this.jumpsUsed = 2;
        this.verticalVel = 8.8 * cfg.jumpMult;
        const fwdX = Math.sin(this.facingYaw);
        const fwdZ = Math.cos(this.facingYaw);
        this.velocity.x += fwdX * 10.5;
        this.velocity.z += fwdZ * 10.5;
        if (this.audio) this.audio.playPerfectDodge();
        if (this.impactVfx) {
          this.impactVfx.spawnPostureBreak(
            this.position.clone().add(new THREE.Vector3(0, this.airHeight + 0.5, 0)),
            cfg.maneHex
          );
        }
      }
    }

    // Apply horizontal motion & collisions (Jade Stag & Qilin skim water cleanly!)
    this.position.x += this.velocity.x * dt;
    this.position.z += this.velocity.z * dt;

    const waterCheck = getWaterSurfaceAt(this.position.x, this.position.z);
    const allowWater = cfg.waterSkim || waterCheck.depth < 0.7;
    resolveWorldCollision(this.position, 0.85, { allowWater, skipGroundSnap: true });

    let floorY = getTerrainHeight(this.position.x, this.position.z);
    if (cfg.waterSkim && waterCheck.inWater) {
      floorY = Math.max(floorY, WATER_LEVEL + 0.06);
    }

    if (this.airHeight > 0 || this.verticalVel > 0) {
      this.verticalVel -= 26.0 * dt;
      this.airHeight += this.verticalVel * dt;
      if (this.airHeight <= 0) {
        this.airHeight = 0;
        this.verticalVel = 0;
        this.jumpsUsed = 0;
      }
    }
    this.position.y = floorY;

    // Crimson Charger / Cloud-Qilin Gallop Trample Knockback vs small mobs!
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    if (cfg.trample && speed > 10.5 && this.airHeight < 0.8) {
      for (let i = 0; i < roamingEnemies.length; i++) {
        const e = roamingEnemies[i];
        if (!e || e.isDead || this.trampleCooldowns.has(e.id)) continue;
        const dx = e.position.x - this.position.x;
        const dz = e.position.z - this.position.z;
        if (Math.hypot(dx, dz) <= 2.25) {
          this.trampleCooldowns.set(e.id, 0.9);
          const dir = new THREE.Vector3(dx, 0.3, dz).normalize();
          const trampleDmg = 18;
          const killed = e.takeDamage(trampleDmg, 32, dir, 9.5);
          if (this.impactVfx) this.impactVfx.spawnInkHit(e.position.clone().add(new THREE.Vector3(0, 1.0, 0)), dir, true);
          if (this.audio) this.audio.playSlashHit(true, 'ironStaff');
          if (onTrampleHit) onTrampleHit(e, trampleDmg, killed);
        }
      }
    }

    // Animate mount gallop cycle
    this.gallopPhase += dt * (speed > 0.6 ? 5.5 + speed * 0.65 : 2.2);
    const gallopAmp = Math.min(1, speed / 10);
    const bounceY = Math.abs(Math.sin(this.gallopPhase)) * 0.14 * gallopAmp;

    this.mountGroup.position.set(this.position.x, this.position.y + this.airHeight + bounceY, this.position.z);
    this.mountGroup.rotation.y = this.facingYaw;
    this.mountGroup.rotation.x = this.airHeight > 0.1 ? -Math.min(0.28, this.verticalVel * 0.025) : 0;

    for (let i = 0; i < this.legs.length; i++) {
      const leg = this.legs[i];
      leg.pivot.rotation.x = Math.sin(this.gallopPhase + leg.phase) * 0.72 * gallopAmp;
    }
    if (this.neckGroup) {
      this.neckGroup.rotation.x = Math.sin(this.gallopPhase * 1.0) * 0.14 * gallopAmp;
    }
    if (this.tailGroup) {
      this.tailGroup.rotation.x = 0.25 + gallopAmp * 0.45 + Math.sin(this.gallopPhase * 1.4) * 0.18;
    }

    // Seat the rider cleanly on the saddle without modifying Fighter.js internals!
    player.position.set(this.position.x, this.position.y + this.airHeight + 1.15 + bounceY, this.position.z);
    player.facingYaw = this.facingYaw;
    player.root.position.copy(player.position);
    player.root.rotation.y = this.facingYaw;
    player.velocity.copy(this.velocity);
    player.isGuarding = false;
    if (player.leftLeg && player.rightLeg) {
      player.leftLeg.hip.rotation.set(-0.95, 0, -0.32);
      player.leftLeg.shin.rotation.set(1.05, 0, 0);
      player.rightLeg.hip.rotation.set(-0.95, 0, 0.32);
      player.rightLeg.shin.rotation.set(1.05, 0, 0);
    }
  }
}
