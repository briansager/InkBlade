import * as THREE from 'three';
import { applyInkOutline } from '../vfx/InkStyle.js';
import {
  getTerrainHeight,
  resolveWorldCollision,
  WORLD_LANDMARKS,
} from '../world/OpenWorld.js';

export const ROAMING_SPAWNS = [
  { id: 'ashigaru_sakura_west', archetype: 'ashigaru', x: -20, z: 22 },
  { id: 'ashigaru_sakura_east', archetype: 'ashigaru', x: 24, z: 24 },
  { id: 'wolf_sakura_south', archetype: 'wolf', x: 34, z: 48 },
  { id: 'wolf_bamboo_entry_1', archetype: 'wolf', x: 54, z: 32 },
  { id: 'wolf_bamboo_entry_2', archetype: 'wolf', x: 62, z: 24 },
  { id: 'ronin_bamboo_bridge', archetype: 'ronin', x: 74, z: -22 },
  { id: 'ashigaru_bamboo_north', archetype: 'ashigaru', x: 46, z: -38 },
  { id: 'ronin_maple_gate', archetype: 'ronin', x: 4, z: -56 },
  { id: 'ashigaru_maple_west', archetype: 'ashigaru', x: -24, z: -64 },
  { id: 'ashigaru_maple_east', archetype: 'ashigaru', x: 26, z: -68 },
  { id: 'ronin_ginkgo_pass', archetype: 'ronin', x: -56, z: -4 },
  { id: 'wolf_ginkgo_slope', archetype: 'wolf', x: -72, z: -48 },
  { id: 'ashigaru_ginkgo_ridge', archetype: 'ashigaru', x: -46, z: -54 },
  { id: 'ronin_wisteria_bridge', archetype: 'ronin', x: -68, z: -4 },
  { id: 'wolf_wisteria_trail', archetype: 'wolf', x: -42, z: 48 },
  { id: 'ashigaru_wisteria_arch', archetype: 'ashigaru', x: -52, z: 66 },
];

const ARCHETYPE_CONFIG = {
  ashigaru: {
    name: 'INK ASHIGARU',
    maxHp: 95,
    maxPosture: 68,
    moveSpeed: 4.1,
    radius: 0.56,
    aggroRadius: 12.5,
    leashRadius: 25,
    xpReward: 42,
    inkReward: 48,
    barHeight: 2.35,
  },
  wolf: {
    name: 'SHADOW INK WOLF',
    maxHp: 72,
    maxPosture: 48,
    moveSpeed: 5.5,
    radius: 0.55,
    aggroRadius: 13.5,
    leashRadius: 27,
    xpReward: 38,
    inkReward: 42,
    barHeight: 1.55,
  },
  ronin: {
    name: 'BAMBOO RONIN GUARDIAN',
    maxHp: 155,
    maxPosture: 105,
    moveSpeed: 3.45,
    radius: 0.66,
    aggroRadius: 12.0,
    leashRadius: 24,
    xpReward: 75,
    inkReward: 85,
    barHeight: 2.65,
  },
};

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class RoamingEnemy {
  constructor(spawnDef) {
    this.id = spawnDef.id;
    this.archetype = spawnDef.archetype;
    this.cfg = ARCHETYPE_CONFIG[spawnDef.archetype] || ARCHETYPE_CONFIG.ashigaru;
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

    this.aiState = 'patrol'; // 'patrol' | 'chase' | 'attack' | 'leash'
    this.patrolAngle = Math.random() * Math.PI * 2;
    this.aiCooldown = 0.4 + Math.random() * 0.5;
    this.comboFollowup = false;
    this.animTime = Math.random() * 10;

    this.root = new THREE.Group();
    this.root.position.copy(this.position);

    this._buildVisual();
    this._buildWorldBar();
  }

  _buildVisual() {
    this.inkMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e13,
      roughness: 0.72,
      metalness: 0.08,
    });
    this.accentMat = new THREE.MeshBasicMaterial({
      color: this.archetype === 'ronin' ? 0xdba33b : 0xd9262e,
    });
    this.bladeMat = new THREE.MeshStandardMaterial({
      color: 0x161a24,
      roughness: 0.35,
      metalness: 0.75,
    });

    this.bodyGroup = new THREE.Group();
    this.root.add(this.bodyGroup);

    if (this.archetype === 'wolf') {
      // Quadruped Shadow Ink Wolf
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.72, 6, 10), this.inkMat);
      torso.rotation.x = Math.PI * 0.5;
      torso.position.set(0, 0.56, 0);
      torso.castShadow = true;
      this.bodyGroup.add(torso);

      const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.52, 6), this.inkMat);
      head.rotation.x = Math.PI * 0.48;
      head.position.set(0, 0.72, 0.58);
      this.bodyGroup.add(head);

      // Glowing crimson wolf eyes
      const eyeGeo = new THREE.BoxGeometry(0.06, 0.035, 0.04);
      const eyeL = new THREE.Mesh(eyeGeo, this.accentMat);
      eyeL.position.set(-0.08, 0.78, 0.64);
      const eyeR = new THREE.Mesh(eyeGeo, this.accentMat);
      eyeR.position.set(0.08, 0.78, 0.64);
      this.bodyGroup.add(eyeL, eyeR);

      // Ears & tail
      const earGeo = new THREE.ConeGeometry(0.055, 0.18, 4);
      const earL = new THREE.Mesh(earGeo, this.inkMat);
      earL.position.set(-0.1, 0.92, 0.46);
      const earR = new THREE.Mesh(earGeo, this.inkMat);
      earR.position.set(0.1, 0.92, 0.46);
      this.bodyGroup.add(earL, earR);

      this.tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.55, 5), this.inkMat);
      this.tail.rotation.x = -Math.PI * 0.32;
      this.tail.position.set(0, 0.68, -0.62);
      this.bodyGroup.add(this.tail);

      this.legs = [];
      const legGeo = new THREE.CylinderGeometry(0.065, 0.045, 0.52, 6);
      const legOffsets = [
        [-0.18, 0.26, 0.32],
        [0.18, 0.26, 0.32],
        [-0.18, 0.26, -0.32],
        [0.18, 0.26, -0.32],
      ];
      legOffsets.forEach(([x, y, z]) => {
        const leg = new THREE.Mesh(legGeo, this.inkMat);
        leg.position.set(x, y, z);
        this.bodyGroup.add(leg);
        this.legs.push(leg);
      });
    } else {
      // Humanoid Ink Ashigaru or Bamboo Ronin Guardian
      const isRonin = this.archetype === 'ronin';
      const scale = isRonin ? 1.14 : 0.96;
      this.bodyGroup.scale.setScalar(scale);

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.74, 8), this.inkMat);
      torso.position.set(0, 1.12, 0);
      torso.castShadow = true;
      this.bodyGroup.add(torso);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), this.inkMat);
      head.position.set(0, 1.66, 0);
      this.bodyGroup.add(head);

      // Hat (iron jingasa for Ashigaru, wide straw kasa + shoulder plates for Ronin)
      const hat = new THREE.Mesh(
        new THREE.ConeGeometry(isRonin ? 0.48 : 0.34, isRonin ? 0.22 : 0.18, 12),
        this.inkMat
      );
      hat.position.set(0, 1.82, 0);
      this.bodyGroup.add(hat);

      const hatTrim = new THREE.Mesh(
        new THREE.TorusGeometry(isRonin ? 0.46 : 0.32, 0.018, 6, 16),
        this.accentMat
      );
      hatTrim.rotation.x = Math.PI * 0.5;
      hatTrim.position.set(0, 1.72, 0);
      this.bodyGroup.add(hatTrim);

      if (isRonin) {
        const pauldronGeo = new THREE.BoxGeometry(0.24, 0.14, 0.24);
        const pL = new THREE.Mesh(pauldronGeo, this.accentMat);
        pL.position.set(-0.32, 1.4, 0);
        const pR = new THREE.Mesh(pauldronGeo, this.accentMat);
        pR.position.set(0.32, 1.4, 0);
        this.bodyGroup.add(pL, pR);
      }

      // Eyes
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.04), this.accentMat);
      eye.position.set(0, 1.66, 0.14);
      this.bodyGroup.add(eye);

      // Legs
      this.legs = [];
      const legGeo = new THREE.CylinderGeometry(0.08, 0.055, 0.76, 6);
      [-0.14, 0.14].forEach((lx) => {
        const leg = new THREE.Mesh(legGeo, this.inkMat);
        leg.position.set(lx, 0.38, 0);
        this.bodyGroup.add(leg);
        this.legs.push(leg);
      });

      // Weapon arm + blade
      this.weaponPivot = new THREE.Group();
      this.weaponPivot.position.set(0.26, 1.32, 0.08);
      this.bodyGroup.add(this.weaponPivot);

      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.52, 6), this.inkMat);
      arm.position.set(0, -0.22, 0.12);
      arm.rotation.x = -0.5;
      this.weaponPivot.add(arm);

      const bladeLen = isRonin ? 1.55 : 1.1;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045, bladeLen, 0.08), this.bladeMat);
      blade.position.set(0, -0.36, 0.42 + bladeLen * 0.32);
      blade.rotation.x = Math.PI * 0.42;
      this.weaponPivot.add(blade);
    }

    // Flash tell orb (blue / red flash ring above weapon)
    this.flashRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.045, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0x0099ff, transparent: true, opacity: 0 })
    );
    this.flashRing.position.set(0, this.archetype === 'wolf' ? 0.9 : 1.55, 0.55);
    this.bodyGroup.add(this.flashRing);

    applyInkOutline(this.bodyGroup, { thickness: 0.025 });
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

    // Subtle ink backing
    ctx.fillStyle = 'rgba(10, 12, 18, 0.82)';
    ctx.fillRect(6, 4, w - 12, h - 8);
    ctx.strokeStyle = isLocked ? '#f0c46c' : 'rgba(226, 214, 192, 0.35)';
    ctx.lineWidth = isLocked ? 2 : 1;
    ctx.strokeRect(6, 4, w - 12, h - 8);

    // HP bar
    const hpRatio = Math.max(0, this.hp / this.maxHp);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(12, 10, w - 24, 9);
    ctx.fillStyle = this.isStaggered ? '#ffd778' : '#d9262e';
    ctx.fillRect(12, 10, (w - 24) * hpRatio, 9);

    // Posture bar
    const posRatio = Math.max(0, this.posture / this.maxPosture);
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

  takeDamage(hpLoss, postureLoss = 0, knockbackDir = null, knockbackForce = 4.2) {
    if (this.isDead) return false;
    const safeHp = Number.isFinite(hpLoss) ? Math.max(0, hpLoss) : 0;
    const safePos = Number.isFinite(postureLoss) ? Math.max(0, postureLoss) : 0;
    if (!Number.isFinite(this.hp)) this.hp = this.maxHp;
    if (!Number.isFinite(this.posture)) this.posture = this.maxPosture;

    this.hp = Math.max(0, this.hp - safeHp);
    this.posture = Math.max(0, this.posture - safePos);
    this.hitFlashTimer = 0.16;
    this.hurtTimer = 0.22;
    this.aiState = 'chase';

    if (knockbackDir) {
      this.knockbackVel.set(knockbackDir.x * knockbackForce, 0, knockbackDir.z * knockbackForce);
    }

    if (this.hp <= 0) {
      this.isDead = true;
      this.attack = null;
      this.root.visible = false;
      this.barSprite.visible = false;
      return true; // killed
    }

    if (this.posture <= 0 && !this.isStaggered) {
      this.isStaggered = true;
      this.staggerTimer = 2.6;
      this.attack = null;
    }
    this.barSprite.visible = true;
    this._redrawBar(false);
    return false;
  }

  _startAttack(type) {
    if (this.archetype === 'wolf') {
      this.attack = {
        type: 'wolf_pounce',
        phase: 'windup',
        timer: 0,
        windup: 0.34,
        active: 0.18,
        recovery: 0.38,
        damage: 14,
        postureDamage: 16,
        range: 2.35,
        arc: Math.PI * 0.65,
        lungeSpeed: 6.5,
        flashType: type === 'blue' ? 'blue' : null,
        hasHit: false,
        isHeavy: type === 'blue',
      };
    } else if (this.archetype === 'ronin') {
      const isRed = type === 'red';
      this.attack = {
        type: isRed ? 'ronin_red_sweep' : 'ronin_cleave',
        phase: 'windup',
        timer: 0,
        windup: isRed ? 0.58 : 0.44,
        active: 0.2,
        recovery: 0.48,
        damage: isRed ? 28 : 20,
        postureDamage: isRed ? 34 : 24,
        range: 2.95,
        arc: Math.PI * 0.8,
        lungeSpeed: isRed ? 4.4 : 3.2,
        flashType: isRed ? 'red' : null,
        hasHit: false,
        isHeavy: true,
      };
    } else {
      const isBlue = type === 'blue';
      this.attack = {
        type: isBlue ? 'ashigaru_blue_lunge' : 'ashigaru_slash',
        phase: 'windup',
        timer: 0,
        windup: isBlue ? 0.44 : 0.3,
        active: 0.16,
        recovery: 0.36,
        damage: isBlue ? 20 : 13,
        postureDamage: isBlue ? 24 : 15,
        range: 2.45,
        arc: Math.PI * 0.72,
        lungeSpeed: isBlue ? 5.6 : 2.8,
        flashType: isBlue ? 'blue' : null,
        hasHit: false,
        isHeavy: isBlue,
      };
    }
  }

  update(dt, player, isLockedTarget = false) {
    if (this.isDead) return;

    this.animTime += dt;
    if (this.hitFlashTimer > 0) this.hitFlashTimer = Math.max(0, this.hitFlashTimer - dt);
    if (this.hurtTimer > 0) this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    if (this.aiCooldown > 0) this.aiCooldown = Math.max(0, this.aiCooldown - dt);

    if (this.isStaggered) {
      this.staggerTimer -= dt;
      if (this.staggerTimer <= 0) {
        this.isStaggered = false;
        this.posture = this.maxPosture;
      }
    } else if (!this.attack && this.posture < this.maxPosture) {
      this.posture = Math.min(this.maxPosture, this.posture + 7 * dt);
    }

    // Distance checks
    const distToPlayer = Math.hypot(
      player.position.x - this.position.x,
      player.position.z - this.position.z
    );
    const distFromSpawn = Math.hypot(
      this.position.x - this.spawnPos.x,
      this.position.z - this.spawnPos.z
    );
    const playerInShrineSafe =
      Math.hypot(
        player.position.x - WORLD_LANDMARKS.shrine.x,
        player.position.z - WORLD_LANDMARKS.shrine.z
      ) < 15.0;

    // State transitions
    if (this.aiState === 'leash') {
      if (distFromSpawn < 1.8) {
        this.aiState = 'patrol';
        this.hp = this.maxHp;
        this.posture = this.maxPosture;
      }
    } else if (distFromSpawn > this.cfg.leashRadius || playerInShrineSafe) {
      this.aiState = 'leash';
      this.attack = null;
    } else if (distToPlayer <= this.cfg.aggroRadius && !player.isDead) {
      this.aiState = 'chase';
    } else if (distToPlayer > this.cfg.aggroRadius + 5) {
      this.aiState = 'patrol';
    }

    let moving = false;

    if (!this.isStaggered && this.hurtTimer <= 0) {
      if (this.attack) {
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
            this.attack = null;
            this.aiCooldown = this.archetype === 'wolf' ? 0.65 : 0.85 + Math.random() * 0.45;
          }
        }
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

        const preferredRange = this.archetype === 'ronin' ? 2.4 : 1.95;
        if (distToPlayer > preferredRange) {
          // Wolf flanks slightly sideways while closing in
          const flank = this.archetype === 'wolf' ? Math.sin(this.animTime * 2.6) * 0.42 : 0;
          const moveYaw = this.facingYaw + flank;
          this.position.x += Math.sin(moveYaw) * this.cfg.moveSpeed * dt;
          this.position.z += Math.cos(moveYaw) * this.cfg.moveSpeed * dt;
          moving = true;
        } else if (this.aiCooldown <= 0) {
          const r = Math.random();
          if (this.archetype === 'ronin' && r < 0.34) {
            this._startAttack('red');
          } else if (this.archetype === 'ashigaru' && r < 0.36) {
            this._startAttack('blue');
          } else if (this.archetype === 'wolf' && r < 0.28) {
            this._startAttack('blue');
          } else {
            this._startAttack('normal');
          }
        }
      } else {
        // Gentle patrol circle around spawnPos
        this.patrolAngle += dt * 0.45;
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

    // Apply damped knockback impulse + player separation so hits feel physical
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

    resolveWorldCollision(this.position, this.radius);
    this.root.position.copy(this.position);
    this.root.rotation.y = this.facingYaw;

    // Procedural animation
    const walkFreq = this.archetype === 'wolf' ? 11 : 7.5;
    const swing = moving ? Math.sin(this.animTime * walkFreq) * 0.55 : 0;
    if (this.legs) {
      this.legs.forEach((leg, i) => {
        leg.rotation.x = i % 2 === 0 ? swing : -swing;
      });
    }
    if (this.tail) {
      this.tail.rotation.z = Math.sin(this.animTime * 6) * 0.25;
    }
    if (this.weaponPivot) {
      if (this.attack) {
        if (this.attack.phase === 'windup') {
          this.weaponPivot.rotation.x = -1.25;
          this.weaponPivot.rotation.y = -0.5;
        } else if (this.attack.phase === 'active') {
          this.weaponPivot.rotation.x = 1.05;
          this.weaponPivot.rotation.y = 0.65;
        } else {
          this.weaponPivot.rotation.x *= 0.85;
          this.weaponPivot.rotation.y *= 0.85;
        }
      } else {
        this.weaponPivot.rotation.x = Math.sin(this.animTime * 2.5) * 0.08;
        this.weaponPivot.rotation.y = 0;
      }
    }

    // Hit flash + hitstun recoil pitch + stagger tilt
    this.inkMat.emissive.setHex(
      this.hitFlashTimer > 0 ? 0xb82428 : this.isStaggered ? 0x3b2a08 : 0x000000
    );
    this.bodyGroup.rotation.x = this.hurtTimer > 0 ? -0.26 : this.isStaggered ? 0.24 : 0;

    // Flash tell ring
    if (this.attack && this.attack.phase === 'windup' && this.attack.flashType) {
      this.flashRing.material.color.setHex(
        this.attack.flashType === 'red' ? 0xff242c : 0x24a4ff
      );
      this.flashRing.material.opacity = 0.85;
      const s = 0.85 + Math.sin(this.animTime * 26) * 0.22;
      this.flashRing.scale.setScalar(s);
    } else {
      this.flashRing.material.opacity = 0;
    }

    // Show compact floating world-space HP/posture bar when damaged or targeted
    const shouldShowBar =
      (this.hp < this.maxHp || isLockedTarget || this.aiState === 'chase') &&
      distToPlayer < 24;
    this.barSprite.visible = shouldShowBar;
    if (shouldShowBar) {
      this._redrawBar(isLockedTarget);
    }
  }
}
