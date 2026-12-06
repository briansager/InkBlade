import * as THREE from 'three';

const DEFLECT_WINDOW = 0.2;

const ATTACKS = {
  light1: {
    name: 'light1',
    style: 'slashRightToLeft',
    windup: 0.13,
    activeEnd: 0.25,
    duration: 0.44,
    hpDamage: 14,
    postureDamage: 18,
    range: 2.65,
    lungeSpeed: 5.6,
    hitstop: 0.045,
    trauma: 0.22,
    isHeavy: false,
    isExecution: false,
  },
  light2: {
    name: 'light2',
    style: 'slashLeftToRight',
    windup: 0.12,
    activeEnd: 0.24,
    duration: 0.44,
    hpDamage: 16,
    postureDamage: 20,
    range: 2.75,
    lungeSpeed: 6.2,
    hitstop: 0.045,
    trauma: 0.25,
    isHeavy: false,
    isExecution: false,
  },
  light3: {
    name: 'light3',
    style: 'spinFinisher',
    windup: 0.18,
    activeEnd: 0.34,
    duration: 0.58,
    hpDamage: 24,
    postureDamage: 30,
    range: 2.95,
    lungeSpeed: 7.4,
    hitstop: 0.065,
    trauma: 0.38,
    isHeavy: false,
    isExecution: false,
  },
  heavy: {
    name: 'heavy',
    style: 'heavyCleave',
    windup: 0.3,
    activeEnd: 0.44,
    duration: 0.72,
    hpDamage: 28,
    postureDamage: 48,
    range: 3.05,
    lungeSpeed: 7.8,
    hitstop: 0.085,
    trauma: 0.48,
    isHeavy: true,
    isExecution: false,
  },
  execution: {
    name: 'execution',
    style: 'execution',
    windup: 0.18,
    activeEnd: 0.36,
    duration: 0.68,
    hpDamage: 72,
    postureDamage: 0,
    range: 3.6,
    lungeSpeed: 9.5,
    hitstop: 0.13,
    trauma: 0.78,
    isHeavy: true,
    isExecution: true,
  },
  bossSingle: {
    name: 'bossSingle',
    style: 'slashRightToLeft',
    windup: 0.48,
    activeEnd: 0.62,
    duration: 1.04,
    hpDamage: 18,
    postureDamage: 24,
    range: 3.15,
    lungeSpeed: 6.0,
    hitstop: 0.055,
    trauma: 0.32,
    isHeavy: false,
    isExecution: false,
    nextAttack: null,
  },
  bossCombo1: {
    name: 'bossCombo1',
    style: 'slashRightToLeft',
    windup: 0.44,
    activeEnd: 0.56,
    duration: 0.76,
    hpDamage: 14,
    postureDamage: 20,
    range: 3.05,
    lungeSpeed: 5.8,
    hitstop: 0.045,
    trauma: 0.26,
    isHeavy: false,
    isExecution: false,
    nextAttack: 'bossCombo2',
  },
  bossCombo2: {
    name: 'bossCombo2',
    style: 'heavyCleave',
    windup: 0.38,
    activeEnd: 0.52,
    duration: 0.98,
    hpDamage: 22,
    postureDamage: 34,
    range: 3.25,
    lungeSpeed: 7.2,
    hitstop: 0.085,
    trauma: 0.44,
    isHeavy: true,
    isExecution: false,
    nextAttack: null,
  },
};

export class CombatSystem {
  constructor({ player, boss, audio, impactVfx, camera, onCallout = null }) {
    this.player = player;
    this.boss = boss;
    this.audio = audio;
    this.impactVfx = impactVfx;
    this.camera = camera;
    this.onCallout = onCallout;

    // Hitstop freeze-frame timer
    this.hitstopTimer = 0;

    // Player combo chaining state
    this.playerComboStep = 0;
    this.comboResetTimer = 0;

    // Boss sparring test loop state
    this.bossCooldown = 1.6;
    this.bossPatternToggle = false;
    this.bossStrafeDir = 1;
    this.bossStrafeSwitch = 2.4;
    this._bossMoveDir = new THREE.Vector3();

    this._tempDiff = new THREE.Vector3();
    this._tempHitPos = new THREE.Vector3();
  }

  reset() {
    this.hitstopTimer = 0;
    this.playerComboStep = 0;
    this.comboResetTimer = 0;
    this.bossCooldown = 1.4;
    this.bossPatternToggle = false;
  }

  triggerHitstop(seconds) {
    this.hitstopTimer = Math.max(this.hitstopTimer, seconds);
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
    };
    return true;
  }

  /**
   * Processes Player combat inputs (Light combo, Heavy posture-breaker, Guard/Deflect, Execution).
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

    // Guard / Deflect state (only when not dodging or mid-attack)
    if (!p.isDodging && !p.attack) {
      p.isGuarding = input.isGuarding();
      p.guardHoldTime = input.guardHoldTime;
    } else {
      p.isGuarding = false;
    }

    // Can start an attack if idle, OR chain during late active/recovery of a light combo
    const canStartNew = !p.isDodging && !p.attack;
    const canChainCombo =
      p.attack &&
      !p.attack.isExecution &&
      p.attack.phase === 'recovery' &&
      p.attack.timer >= p.attack.activeEnd + 0.03;

    if (!canStartNew && !canChainCombo) return;

    const wantsLight = input.consumeLightAttack();
    const wantsHeavy = !wantsLight && input.consumeHeavyAttack();

    if (!wantsLight && !wantsHeavy) return;

    // Check for Execution Strike on staggered Boss
    const distToBoss = p.position.distanceTo(b.position);
    if (b.isStaggered && !b.isDead && distToBoss <= 3.5) {
      p.faceTarget(b.position, 1, 100);
      this._startAttack(p, 'execution');
      this.playerComboStep = 0;
      this.camera.triggerExecutionZoom(0.75);
      this._emitCallout('EXECUTION', 'crimson');
      return;
    }

    if (wantsLight) {
      const nextStep = (this.playerComboStep % 3) + 1;
      this.playerComboStep = nextStep;
      this.comboResetTimer = 0.9;
      this._startAttack(p, `light${nextStep}`);
    } else if (wantsHeavy) {
      this.playerComboStep = 0;
      this.comboResetTimer = 0;
      this._startAttack(p, 'heavy');
    }
  }

  /**
   * Simple sparring / telegraph test loop for the Boss in Milestone 2.
   * Returns a normalized world movement direction (or null).
   */
  updateBossSparring(dt) {
    const b = this.boss;
    const p = this.player;

    if (b.isDead || b.isStaggered || b.hitstunTimer > 0 || b.attack || p.isDead) {
      return null;
    }

    this._tempDiff.subVectors(p.position, b.position).setY(0);
    const dist = this._tempDiff.length();

    this.bossCooldown = Math.max(0, this.bossCooldown - dt);
    this.bossStrafeSwitch -= dt;
    if (this.bossStrafeSwitch <= 0) {
      this.bossStrafeDir *= -1;
      this.bossStrafeSwitch = 2.0 + Math.random() * 1.4;
    }

    // Trigger telegraphed attack when in sparring range
    if (this.bossCooldown <= 0 && dist <= 3.15) {
      this.bossPatternToggle = !this.bossPatternToggle;
      const moveKey = this.bossPatternToggle ? 'bossSingle' : 'bossCombo1';
      this._startAttack(b, moveKey);
      this.bossCooldown = 1.75 + Math.random() * 0.7;
      return null;
    }

    // Approach or circle menacingly at combat distance
    if (dist > 2.8) {
      this._bossMoveDir.copy(this._tempDiff).normalize();
      return this._bossMoveDir;
    } else if (dist > 1.8) {
      // Slow lateral circle
      this._bossMoveDir.set(-this._tempDiff.z * this.bossStrafeDir, 0, this._tempDiff.x * this.bossStrafeDir);
      if (this._bossMoveDir.lengthSq() > 0.001) {
        this._bossMoveDir.normalize().multiplyScalar(0.55);
        return this._bossMoveDir;
      }
    }

    return null;
  }

  /**
   * Advances active attack state machines and checks blade hit detection.
   */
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
      // Attack finished; check if Boss has a chained follow-up swing
      const next = atk.nextAttack;
      attacker.attack = null;
      if (next && !attacker.isStaggered && !attacker.isDead && !defender.isDead) {
        this._startAttack(attacker, next);
      }
    }
  }

  _checkHit(attacker, defender, atk) {
    if (defender.isDead) return;

    this._tempDiff.subVectors(defender.position, attacker.position).setY(0);
    const dist = this._tempDiff.length();
    if (dist > atk.range) return;

    // Facing cone check
    const fwdX = Math.sin(attacker.facingYaw);
    const fwdZ = Math.cos(attacker.facingYaw);
    const dirX = dist > 0.001 ? this._tempDiff.x / dist : fwdX;
    const dirZ = dist > 0.001 ? this._tempDiff.z / dist : fwdZ;
    const dot = fwdX * dirX + fwdZ * dirZ;
    if (dot < 0.2) return;

    atk.hasHit = true;

    // Midpoint impact location for sparks / ink splatter
    this._tempHitPos.lerpVectors(
      attacker.getBladeTipWorld(new THREE.Vector3()),
      defender.getCenterWorld(new THREE.Vector3()),
      0.55
    );
    const strikeDir = new THREE.Vector3(dirX, 0.25, dirZ).normalize();

    // 1. Invulnerability (Dodge Roll i-frames)
    if (defender.isInvulnerable && !atk.isExecution) {
      if (defender.role === 'player') {
        this._emitCallout('EVADE', 'neutral');
      }
      return;
    }

    // 2. Guard / Deflect Check
    if (defender.isGuarding && !atk.isExecution) {
      const isDeflect = defender.guardHoldTime <= DEFLECT_WINDOW;

      if (isDeflect) {
        // Crisp Deflect: zero HP loss, posture gain for defender, heavy posture hit to attacker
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

      // Standard Guard: heavy HP mitigation at the cost of Sha-Chi posture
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

    // 3. Clean Hit / Execution Strike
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

      // Brief recoil on hit (Boss has poise during windup/active heavy swings)
      const hasHyperArmor =
        defender.role === 'boss' && defender.attack && defender.attack.isHeavy;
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
