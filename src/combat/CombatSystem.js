import * as THREE from 'three';
import { BossAI } from './BossAI.js';
import { ARENA_RADIUS } from '../scene/Arena.js';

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

  // === PLAYER: SWITCH-STRIKE & EXECUTION ===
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

  // === BOSS: GAP-CLOSER & NORMAL STEEL COMBOS ===
  bossDashSlash: {
    name: 'bossDashSlash',
    style: 'slashRightToLeft',
    windup: 0.42,
    activeEnd: 0.58,
    duration: 0.96,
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
    duration: 0.72,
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
    duration: 0.88,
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
    windup: 0.4,
    activeEnd: 0.52,
    duration: 0.68,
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
    windup: 0.28,
    activeEnd: 0.4,
    duration: 0.56,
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
    windup: 0.38,
    activeEnd: 0.52,
    duration: 0.96,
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

  // === BOSS: BLUE FLASH — BRUTAL MOVE (Ghoststep Counterable!) ===
  bossBlueBrutal1: {
    name: 'bossBlueBrutal1',
    style: 'blueBrutal',
    windup: 0.56,
    activeEnd: 0.72,
    duration: 0.86,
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
    duration: 0.88,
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

  // === BOSS: RED FLASH — KILLER MOVE (Unblockable, Perfect Dodge Counterable!) ===
  bossRedKiller: {
    name: 'bossRedKiller',
    style: 'redKiller',
    windup: 0.64,
    activeEnd: 0.8,
    duration: 1.24,
    hpDamage: 36,
    postureDamage: 65,
    range: 3.75,
    lungeSpeed: 8.4,
    hitstop: 0.1,
    trauma: 0.62,
    isHeavy: true,
    isExecution: false,
    flashType: 'red',
    nextAttack: null,
  },
};

export class CombatSystem {
  constructor({ player, boss, audio, impactVfx, camera, onCallout = null, onWeaponChange = null }) {
    this.player = player;
    this.boss = boss;
    this.audio = audio;
    this.impactVfx = impactVfx;
    this.camera = camera;
    this.onCallout = onCallout;
    this.onWeaponChange = onWeaponChange;

    // Hitstop freeze-frame timer & Slow-Motion time dilation
    this.hitstopTimer = 0;
    this.slowMoTimer = 0;
    this.slowMoScale = 1.0;

    // Player combo state
    this.playerComboStep = 0;
    this.comboResetTimer = 0;

    // Reactive Boss AI
    this.bossAI = new BossAI({
      boss: this.boss,
      player: this.player,
      onStartAttack: (fighter, key) => this._startAttack(fighter, key),
    });

    this._tempDiff = new THREE.Vector3();
    this._tempHitPos = new THREE.Vector3();
  }

  reset() {
    this.hitstopTimer = 0;
    this.slowMoTimer = 0;
    this.slowMoScale = 1.0;
    this.playerComboStep = 0;
    this.comboResetTimer = 0;
    this.bossAI.reset();
    if (this.onWeaponChange) {
      this.onWeaponChange(this.player.weaponType);
    }
  }

  triggerHitstop(seconds) {
    this.hitstopTimer = Math.max(this.hitstopTimer, seconds);
  }

  triggerSlowMo(scale, realSeconds) {
    this.slowMoScale = scale;
    this.slowMoTimer = Math.max(this.slowMoTimer, realSeconds);
  }

  /**
   * Advances real-time slow-motion timer and returns current simulation time scale.
   */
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

    // Fire Blue/Red Flash audio & visual tells right at windup start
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

  /**
   * Processes Player combat inputs:
   * - Twin Ink Blades (4-hit) / Heavy Odachi (3-hit) Light & Heavy combos
   * - Mid-combo Weapon Switching & Switch-Strike (+25% Sha-Chi restore)
   * - Guard / Deflect / Execution Strike
   */
  handlePlayerInput(input, dt) {
    const p = this.player;
    const b = this.boss;

    if (p.isDead || p.isStaggered || p.hitstunTimer > 0) {
      p.isGuarding = false;
      return;
    }

    if (this.comboResetTimer > 0) {
      this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
      if (this.comboResetTimer === 0) {
        this.playerComboStep = 0;
      }
    }

    // Weapon Switch / Mid-Combo Switch-Strike
    if (input.consumeWeaponSwitch()) {
      const midCombo = Boolean(
        p.attack &&
          !p.attack.isExecution &&
          (p.attack.phase === 'active' || p.attack.phase === 'recovery')
      );

      const newWeapon = p.toggleWeapon();
      this.audio.playWeaponSwitch();
      if (this.onWeaponChange) {
        this.onWeaponChange(newWeapon);
      }

      if (midCombo) {
        // Switch-Strike: instant weapon swap + fluid slash + 25% Sha-Chi posture restore
        p.posture = Math.min(p.maxPosture, p.posture + p.maxPosture * 0.25);
        this.playerComboStep = 1;
        this.comboResetTimer = 0.95;
        this._startAttack(p, 'switchStrike');
        this._emitCallout('SWITCH-STRIKE', 'gold');
        return;
      }
    }

    // Guard / Deflect state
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
      p.attack.timer >= p.attack.activeEnd + 0.025;

    if (!canStartNew && !canChainCombo) return;

    const wantsLight = input.consumeLightAttack();
    const wantsHeavy = !wantsLight && input.consumeHeavyAttack();

    if (!wantsLight && !wantsHeavy) return;

    // Execution Strike on staggered Boss
    const distToBoss = p.position.distanceTo(b.position);
    if (b.isStaggered && !b.isDead && distToBoss <= 3.6) {
      p.faceTarget(b.position, 1, 100);
      this._startAttack(p, 'execution');
      this.playerComboStep = 0;
      this.camera.triggerExecutionZoom(0.75);
      this._emitCallout('EXECUTION', 'crimson');
      return;
    }

    const isTwin = p.weaponType === 'twinBlades';

    if (wantsLight) {
      const maxSteps = isTwin ? 4 : 3;
      const nextStep = (this.playerComboStep % maxSteps) + 1;
      this.playerComboStep = nextStep;
      this.comboResetTimer = 0.95;
      const prefix = isTwin ? 'twin' : 'odachi';
      this._startAttack(p, `${prefix}${nextStep}`);
    } else if (wantsHeavy) {
      this.playerComboStep = 0;
      this.comboResetTimer = 0;
      this._startAttack(p, isTwin ? 'twinHeavy' : 'odachiHeavy');
    }
  }

  updateBossAI(dt) {
    return this.bossAI.update(dt);
  }

  updateAttacks(dt) {
    this._tickFighterAttack(this.player, this.boss, dt);
    this._tickFighterAttack(this.boss, this.player, dt);
  }

  _tickFighterAttack(attacker, defender, dt) {
    const atk = attacker.attack;
    if (!atk) return;

    atk.timer += dt;

    if (atk.timer < atk.windup) {
      atk.phase = 'windup';
    } else if (atk.timer < atk.activeEnd) {
      atk.phase = 'active';
      if (!atk.whooshPlayed) {
        atk.whooshPlayed = true;
        this.audio.playWhoosh(atk.isHeavy);
      }
      if (!atk.hasHit) {
        this._checkHit(attacker, defender, atk);
      }
    } else if (atk.timer < atk.duration) {
      atk.phase = 'recovery';
    } else {
      const next = atk.nextAttack;
      attacker.attack = null;
      if (next && !attacker.isStaggered && !attacker.isDead && !defender.isDead) {
        this._startAttack(attacker, next);
      }
    }
  }

  _triggerGhoststep(attacker, defender, atk) {
    atk.hasHit = true;
    attacker.attack = null; // Interrupt brutal multi-strike!

    const startPos = defender.position.clone();

    // Dash directly behind the Boss
    const bossFwdX = Math.sin(attacker.facingYaw);
    const bossFwdZ = Math.cos(attacker.facingYaw);
    const behindPos = new THREE.Vector3(
      attacker.position.x - bossFwdX * 2.15,
      0,
      attacker.position.z - bossFwdZ * 2.15
    );

    // Clamp destination inside arena ring
    const maxR = ARENA_RADIUS - defender.radius - 0.2;
    const len = Math.hypot(behindPos.x, behindPos.z);
    if (len > maxR) {
      behindPos.x = (behindPos.x / len) * maxR;
      behindPos.z = (behindPos.z / len) * maxR;
    }

    // Spawn 4 fading ink-silhouette afterimages along dash path
    this.impactVfx.spawnAfterimages(startPos, behindPos, defender.facingYaw, 4);

    // Teleport player behind boss and snap facing toward boss's back
    defender.position.copy(behindPos);
    defender.facingYaw = Math.atan2(
      attacker.position.x - defender.position.x,
      attacker.position.z - defender.position.z
    );
    defender.posture = Math.min(defender.maxPosture, defender.posture + 18);

    // Heavy posture damage + expose Boss for counter-combo
    attacker.posture = Math.max(0, attacker.posture - 48);
    attacker.postureRegenDelay = 2.6;
    attacker.hitstunTimer = 0.95;

    // Slow-motion time dilation (0.22x for ~0.45s) + Audio + Camera punch
    this.triggerSlowMo(0.22, 0.45);
    this.audio.playGhoststep();
    this.camera.addTrauma(0.55);
    this._emitCallout('GHOSTSTEP', 'blue');

    if (attacker.posture <= 0) {
      this._triggerPostureBreak(attacker);
    }
  }

  _checkHit(attacker, defender, atk) {
    if (defender.isDead) return;

    this._tempDiff.subVectors(defender.position, attacker.position).setY(0);
    const dist = this._tempDiff.length();
    if (dist > atk.range) return;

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

    // 1. Dodge Invulnerability & Red Flash Perfect Dodge
    if (defender.isInvulnerable && !atk.isExecution) {
      if (defender.role === 'player' && atk.flashType === 'red' && defender.dodgeTimer <= PERFECT_DODGE_WINDOW) {
        // Perfect Dodge against Red Flash Killer Move!
        defender.posture = Math.min(
          defender.maxPosture,
          defender.posture + defender.maxPosture * 0.35
        );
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
      // Red Flash Killer Move is UNBLOCKABLE -> shatters guard!
      if (atk.flashType === 'red') {
        const heavyDmg = Math.round(atk.hpDamage * 0.85);
        defender.hp = Math.max(0, defender.hp - heavyDmg);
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

      // Blue Flash Brutal Move + timely Deflect -> GHOSTSTEP!
      if (
        defender.role === 'player' &&
        atk.flashType === 'blue' &&
        defender.guardHoldTime <= GHOSTSTEP_WINDOW
      ) {
        this._triggerGhoststep(attacker, defender, atk);
        return;
      }

      // Standard Deflect vs Guard
      const isDeflect = defender.guardHoldTime <= DEFLECT_WINDOW;
      if (isDeflect) {
        defender.posture = Math.min(defender.maxPosture, defender.posture + 10);
        attacker.posture = Math.max(0, attacker.posture - (atk.isHeavy ? 42 : 30));
        attacker.postureRegenDelay = 2.2;

        this.impactVfx.spawnSparks(this._tempHitPos, strikeDir.clone().negate(), true);
        this.audio.playDeflect();
        this.triggerHitstop(0.085);
        this.camera.addTrauma(0.46);
        this._emitCallout('DEFLECT', 'gold');

        if (attacker.posture <= 0) {
          this._triggerPostureBreak(attacker);
        }
        return;
      }

      // Holding Guard
      const chipHp = Math.max(1, Math.round(atk.hpDamage * 0.15));
      defender.hp = Math.max(0, defender.hp - chipHp);
      defender.posture = Math.max(0, defender.posture - atk.postureDamage * 0.85);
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

    // 3. Clean Flesh Hit / Execution Strike
    defender.hp = Math.max(0, defender.hp - atk.hpDamage);
    defender.hitFlashTimer = 0.12;
    defender.postureRegenDelay = 2.1;

    if (atk.isExecution) {
      defender.isStaggered = false;
      defender.staggerTimer = 0;
      defender.posture = defender.maxPosture;
      defender.hitstunTimer = 0.45;
      defender.velocity.addScaledVector(strikeDir, 6.5);

      this.impactVfx.spawnPostureBreak(this._tempHitPos, 0xe83238);
      this.audio.playExecution();
      this.triggerHitstop(0.13);
      this.camera.addTrauma(0.8);
    } else {
      defender.posture = Math.max(0, defender.posture - atk.postureDamage);

      const hasHyperArmor =
        defender.role === 'boss' &&
        defender.attack &&
        (defender.attack.isHeavy || defender.attack.flashType !== null);

      if (!hasHyperArmor && !defender.isStaggered) {
        defender.hitstunTimer = atk.isHeavy ? 0.28 : 0.16;
        if (defender.role === 'player') {
          defender.attack = null;
        }
      }

      defender.velocity.addScaledVector(strikeDir, atk.isHeavy ? 4.5 : 2.6);

      this.impactVfx.spawnInkHit(this._tempHitPos, strikeDir, atk.isHeavy);
      this.audio.playSlashHit(atk.isHeavy);
      this.triggerHitstop(atk.hitstop);
      this.camera.addTrauma(atk.trauma);

      if (defender.posture <= 0 && !defender.isStaggered) {
        this._triggerPostureBreak(defender);
      }
    }

    if (defender.hp <= 0) {
      this._triggerDeath(defender);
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
    this.impactVfx.spawnPostureBreak(
      pos,
      fighter.role === 'boss' ? 0xffb845 : 0xe83238
    );
    this.audio.playPostureBreak();
    this.triggerHitstop(0.13);
    this.camera.addTrauma(0.72);

    this._emitCallout(
      fighter.role === 'boss' ? 'POSTURE BROKEN — EXECUTE' : 'GUARD BROKEN',
      fighter.role === 'boss' ? 'gold' : 'crimson'
    );
  }

  _triggerDeath(fighter) {
    fighter.hp = 0;
    fighter.isDead = true;
    fighter.isStaggered = false;
    fighter.attack = null;
    fighter.isGuarding = false;

    this._emitCallout(
      fighter.role === 'boss' ? 'BOSS VANQUISHED · PRESS R' : 'DEFEATED · PRESS R',
      fighter.role === 'boss' ? 'gold' : 'crimson'
    );
  }
}
