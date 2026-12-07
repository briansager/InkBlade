import * as THREE from 'three';

const BOSS_DECKS = {
  kurogane: {
    p1: ['bossNormal2_1', 'bossBlueBrutal1', 'bossNormal3_1', 'bossRedKiller'],
    p2: ['bossP2Relentless1', 'bossP2Feint', 'bossNormal3_1', 'bossBlueBrutal1'],
    gapCloser: 'bossDashSlash',
    counterMove: 'bossNormal2_1',
    engageRange: 4.1,
    canGuard: true,
    canDeflect: true,
    evadeStyle: null,
  },
  vermilion: {
    p1: ['vermilionThrust1', 'vermilionBlue1', 'vermilionThrust1', 'vermilionRedDive'],
    p2: ['vermilionP2Feint', 'vermilionBlue1', 'vermilionRedDive', 'vermilionThrust1'],
    gapCloser: 'vermilionRedDive',
    counterMove: 'vermilionThrust1',
    engageRange: 4.6,
    canGuard: true,
    canDeflect: false,
    evadeStyle: 'backflip',
  },
  zenko: {
    p1: ['zenkoSweep1', 'zenkoBlue1', 'zenkoSweep1', 'zenkoRedSlam'],
    p2: ['zenkoP2Slam1', 'zenkoBlue1', 'zenkoSweep1', 'zenkoRedSlam'],
    gapCloser: 'zenkoRedSlam',
    counterMove: 'zenkoSweep1',
    engageRange: 4.3,
    canGuard: true,
    canDeflect: true,
    evadeStyle: null,
  },
  kageyama: {
    p1: ['kageSlash1', 'kageBlueCross', 'kageSlash1', 'kageRedHook'],
    p2: ['kageP2Flank1', 'kageRedHook', 'kageBlueCross', 'kageSlash1'],
    gapCloser: 'kageBlueCross',
    counterMove: 'kageSlash1',
    engageRange: 3.9,
    canGuard: true,
    canDeflect: true,
    evadeStyle: 'mirage',
  },
  sovereign: {
    p1: ['sovGlaive1', 'sovBlueDash', 'sovGlaive1', 'sovRedCleave'],
    p2: ['sovP2Feint', 'sovP2WaveSlam', 'sovBlueDash', 'sovGlaive1'],
    p3: ['sovP3Cataclysm1', 'sovP2WaveSlam', 'sovP3ChainRed', 'sovP2Feint'],
    gapCloser: 'sovBlueDash',
    counterMove: 'sovGlaive1',
    engageRange: 5.4,
    canGuard: true,
    canDeflect: true,
    evadeStyle: 'mirage',
  },
  // === M17/M21: 5 Murim & Mythical Boss AI Decks ===
  'sword-saint': {
    p1: ['vermilionThrust1', 'sovBlueDash', 'bossNormal3_1', 'sovP2WaveSlam'],
    p2: ['sovP2WaveSlam', 'vermilionThrust1', 'sovBlueDash', 'bossP2Feint'],
    gapCloser: 'sovBlueDash',
    counterMove: 'vermilionThrust1',
    engageRange: 4.8,
    canGuard: true,
    canDeflect: true,
    evadeStyle: 'sidestep',
  },
  'blood-warlord': {
    p1: ['bossNormal2_1', 'bossRedKiller', 'zenkoRedSlam', 'bossBlueBrutal1'],
    p2: ['bossP2Relentless1', 'zenkoP2Slam1', 'bossRedKiller', 'bossBlueBrutal1'],
    gapCloser: 'bossDashSlash',
    counterMove: 'bossNormal2_1',
    engageRange: 4.5,
    canGuard: true,
    canDeflect: false,
    evadeStyle: null,
  },
  'phantom-courtesan': {
    p1: ['kageSlash1', 'vermilionBlue1', 'sovP2WaveSlam', 'vermilionRedDive'],
    p2: ['kageP2Flank1', 'sovP2WaveSlam', 'vermilionRedDive', 'kageBlueCross'],
    gapCloser: 'vermilionRedDive',
    counterMove: 'kageSlash1',
    engageRange: 4.5,
    canGuard: true,
    canDeflect: true,
    evadeStyle: 'backflip',
  },
  'jade-dragon': {
    p1: ['zenkoSweep1', 'sovP2WaveSlam', 'zenkoBlue1', 'zenkoRedSlam'],
    p2: ['zenkoP2Slam1', 'sovP2WaveSlam', 'sovP3Cataclysm1', 'zenkoRedSlam'],
    gapCloser: 'sovBlueDash',
    counterMove: 'zenkoSweep1',
    engageRange: 6.0,
    canGuard: false,
    canDeflect: false,
    evadeStyle: 'backflip',
  },
  'heavenly-demon': {
    p1: ['sovGlaive1', 'sovP2WaveSlam', 'sovBlueDash', 'sovRedCleave'],
    p2: ['sovP3Cataclysm1', 'sovP2WaveSlam', 'zenkoP2Slam1', 'sovP3ChainRed'],
    gapCloser: 'sovBlueDash',
    counterMove: 'sovGlaive1',
    engageRange: 5.0,
    canGuard: true,
    canDeflect: true,
    evadeStyle: 'mirage',
  },
};

/**
 * M21 Tactical Boss AI:
 * - Active Blocking & Sharp Spark-Emitting Boss Deflect against predictable player light-attack spam
 * - Acrobatic Evasive Backflips, Sidesteps & Mirage Shadow-Steps against player heavy windups
 * - Dynamic Optimal-Range Circling, Whiff Punishes & Phase 1/2/3 Tempo Variation
 */
export class BossAI {
  constructor({ boss, player, onStartAttack, onMirageDash = null, onBossEvade = null }) {
    this.boss = boss;
    this.player = player;
    this.onStartAttack = onStartAttack;
    this.onMirageDash = onMirageDash;
    this.onBossEvade = onBossEvade;

    this.state = 'stalk';
    this.attackCooldown = 1.25;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 1.8;
    this.retreatTimer = 0;
    this.deckIndex = 0;

    // M21: Tactical Guard / Deflect & Evasive Reaction Timers
    this.playerLightStreak = 0;
    this.lightStreakDecay = 0;
    this.guardTimer = 0;
    this.guardCooldown = 0;
    this.evadeCooldown = 0;
    this.pendingCounterTimer = 0;

    this._diff = new THREE.Vector3();
    this._moveDir = new THREE.Vector3();
  }

  setBoss(boss) {
    this.boss = boss;
    this.reset();
  }

  reset() {
    this.state = 'stalk';
    this.attackCooldown = 1.2;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 1.8;
    this.retreatTimer = 0;
    this.deckIndex = 0;
    this.playerLightStreak = 0;
    this.lightStreakDecay = 0;
    this.guardTimer = 0;
    this.guardCooldown = 0;
    this.evadeCooldown = 0;
    this.pendingCounterTimer = 0;
    if (this.boss) {
      this.boss.isGuarding = false;
      this.boss.guardHoldTime = 0;
    }
  }

  _getDeckConfig() {
    const id = this.boss && this.boss.bossId ? this.boss.bossId : 'kurogane';
    return BOSS_DECKS[id] || BOSS_DECKS.kurogane;
  }

  /**
   * Called by CombatSystem when the player lands a hit on the Boss.
   * Tracks predictable light-attack mashing so sword/weapon bosses actively raise guard or deflect!
   */
  notifyBossStruck(atk) {
    const b = this.boss;
    if (!b || b.isDead || b.isStaggered || b.isTransitioning) return;
    const cfg = this._getDeckConfig();
    if (!cfg.canGuard) return;

    if (!atk.isHeavy && !atk.isKick && !atk.isExecution) {
      this.playerLightStreak += 1;
      this.lightStreakDecay = 2.0;
      const threshold = b.phase >= 2 ? 2 : 3;
      if (this.playerLightStreak >= threshold && this.guardCooldown <= 0 && !b.attack && !b.isDodging) {
        this.playerLightStreak = 0;
        b.isGuarding = true;
        b.guardHoldTime = 0; // Fresh guard -> sharp Boss Deflect window on the next light swing!
        b.hitstunTimer = 0;
        this.guardTimer = b.phase >= 2 ? 0.78 : 0.95;
        this.guardCooldown = b.phase >= 2 ? 2.6 : 3.6;
      }
    } else {
      // Heavy or Kick breaks up predictable light-spam rhythm
      this.playerLightStreak = 0;
    }
  }

  /**
   * Called by CombatSystem right after the Boss successfully executes a Boss Deflect!
   */
  notifyBossDeflectSuccess() {
    const b = this.boss;
    if (!b) return;
    b.isGuarding = false;
    this.guardTimer = 0;
    this.pendingCounterTimer = 0.14; // Immediate counter-slash punish!
    this.attackCooldown = 0.14;
  }

  _pickNextPattern() {
    const cfg = this._getDeckConfig();
    const list =
      this.boss.phase >= 3 && cfg.p3
        ? cfg.p3
        : this.boss.phase >= 2
          ? cfg.p2
          : cfg.p1;
    const move = list[this.deckIndex % list.length];
    this.deckIndex += 1;
    return move;
  }

  update(dt) {
    const b = this.boss;
    const p = this.player;

    if (!b || b.isDead || b.isStaggered || b.isTransitioning || p.isDead) {
      if (b) b.isGuarding = false;
      return null;
    }

    const isP2 = b.phase >= 2;
    const cfg = this._getDeckConfig();

    if (this.lightStreakDecay > 0) {
      this.lightStreakDecay = Math.max(0, this.lightStreakDecay - dt);
      if (this.lightStreakDecay === 0) this.playerLightStreak = 0;
    }
    if (this.guardCooldown > 0) this.guardCooldown = Math.max(0, this.guardCooldown - dt);
    if (this.evadeCooldown > 0) this.evadeCooldown = Math.max(0, this.evadeCooldown - dt);

    // Tick active Boss Guard / Deflect stance
    if (this.guardTimer > 0) {
      this.guardTimer = Math.max(0, this.guardTimer - dt);
      b.isGuarding = true;
      b.guardHoldTime = (b.guardHoldTime || 0) + dt;
      // Drop guard when timer finishes or if player backs off
      this._diff.subVectors(p.position, b.position).setY(0);
      const gDist = this._diff.length();
      if (this.guardTimer <= 0 || gDist > cfg.engageRange + 1.4) {
        b.isGuarding = false;
        this.guardTimer = 0;
        if (gDist <= cfg.engageRange + 0.5) {
          this.pendingCounterTimer = 0.08;
        }
      } else {
        return null; // Hold crisp defensive stance facing player
      }
    } else {
      b.isGuarding = false;
    }

    if (b.hitstunTimer > 0 || b.attack || b.isDodging) {
      return null;
    }

    this._diff.subVectors(p.position, b.position).setY(0);
    const dist = this._diff.length();

    // 0. Immediate Counter-Strike after Boss Deflect or Evasive Dodge!
    if (this.pendingCounterTimer > 0) {
      this.pendingCounterTimer = Math.max(0, this.pendingCounterTimer - dt);
      if (this.pendingCounterTimer <= 0 && dist <= cfg.engageRange + 2.2) {
        this.onStartAttack(b, dist > cfg.engageRange ? cfg.gapCloser : cfg.counterMove || this._pickNextPattern());
        this.attackCooldown = (isP2 ? 0.85 : 1.25) + Math.random() * 0.35;
        return null;
      }
    }

    // 0.5. Evasive Acrobatic Dodge / Backflip / Sidestep / Mirage Dash when Player winds up a Heavy Attack!
    const playerHeavyThreat =
      p.attack &&
      p.attack.phase === 'windup' &&
      (p.attack.isHeavy || p.attack.isKick) &&
      dist < cfg.engageRange + 1.2;

    if (playerHeavyThreat && this.evadeCooldown <= 0) {
      const style = cfg.evadeStyle || (isP2 && cfg.canGuard ? 'sidestep' : null);
      if (style && Math.random() < (isP2 ? 0.72 : 0.52)) {
        this.evadeCooldown = isP2 ? 3.0 : 4.2;
        if (style === 'mirage' && this.onMirageDash) {
          this.onMirageDash(b, this.strafeDir);
        } else if (this.onBossEvade) {
          this.onBossEvade(b, style, this.strafeDir);
        }
        this.pendingCounterTimer = 0.38; // Immediately counter-lunge after evading the heavy!
        return null;
      } else if (cfg.canGuard && this.guardCooldown <= 0 && !p.attack.isHeavy) {
        b.isGuarding = true;
        b.guardHoldTime = 0;
        this.guardTimer = 0.72;
        this.guardCooldown = 3.2;
        return null;
      }
    }

    // 0.8. Whiff Punish: if player whiffs a swing just outside reach, punish swiftly!
    if (
      p.attack &&
      p.attack.phase === 'recovery' &&
      !p.attack.hasHit &&
      dist <= cfg.engageRange + 2.6 &&
      this.attackCooldown < 0.45
    ) {
      this.onStartAttack(b, dist > cfg.engageRange ? cfg.gapCloser : this._pickNextPattern());
      this.attackCooldown = (isP2 ? 0.9 : 1.35) + Math.random() * 0.35;
      return null;
    }

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.strafeSwitchTimer -= dt;
    if (this.strafeSwitchTimer <= 0) {
      this.strafeDir *= -1;
      this.strafeSwitchTimer = (isP2 ? 0.95 : 1.45) + Math.random() * 0.95;

      // Agile Mirage / Sidestep feint repositioning
      if (
        (b.bossId === 'kageyama' || b.bossId === 'phantom-courtesan' || b.bossId === 'sword-saint') &&
        dist < 6.4 &&
        dist > 2.0 &&
        this.onMirageDash
      ) {
        this.onMirageDash(b, this.strafeDir);
      }
    }

    // Agile backstep hop after combos
    if (this.retreatTimer > 0) {
      this.retreatTimer -= dt;
      if (dist < 5.4 && dist > 0.01) {
        const backSpeed = b.bossId === 'vermilion' || b.bossId === 'phantom-courtesan' ? 1.18 : 0.78;
        this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(backSpeed);
        return this._moveDir;
      }
    }

    // 1. Gap-closer if player backs away
    if (this.attackCooldown <= 0 && dist > cfg.engageRange + 1.2 && dist < 13.0) {
      this.onStartAttack(b, cfg.gapCloser);
      this.attackCooldown = (isP2 ? 0.9 : 1.3) + Math.random() * 0.4;
      return null;
    }

    // 2. Close/Mid-range signature pattern (with varied Phase 1 / Phase 2 cadence)
    if (this.attackCooldown <= 0 && dist <= cfg.engageRange) {
      const pattern = this._pickNextPattern();
      this.onStartAttack(b, pattern);
      this.attackCooldown = (isP2 ? 0.85 : 1.38) + Math.random() * (isP2 ? 0.4 : 0.55);

      if ((b.bossId === 'vermilion' || b.bossId === 'phantom-courtesan') && Math.random() < 0.52) {
        this.retreatTimer = 0.55;
      } else if (!isP2 && Math.random() < 0.28) {
        this.retreatTimer = 0.42;
      }
      return null;
    }

    // 3. Stalk / Approach
    if (dist > cfg.engageRange) {
      this.state = 'approach';
      const spd = b.bossId === 'kageyama' || b.bossId === 'vermilion' || b.bossId === 'phantom-courtesan' ? 1.22 : 1.08;
      this._moveDir.copy(this._diff).normalize().multiplyScalar(isP2 ? spd * 1.12 : spd);
      return this._moveDir;
    }

    this.state = 'stalk';
    const nx = dist > 0.01 ? this._diff.x / dist : 0;
    const nz = dist > 0.01 ? this._diff.z / dist : 1;
    const idealDist = Math.max(2.9, cfg.engageRange * 0.78);
    const radialAdjust = dist < idealDist - 0.55 ? -0.48 : dist > idealDist + 0.55 ? 0.48 : 0;

    this._moveDir.set(
      -nz * this.strafeDir * (isP2 ? 0.95 : 0.76) + nx * radialAdjust,
      0,
      nx * this.strafeDir * (isP2 ? 0.95 : 0.76) + nz * radialAdjust
    );

    if (this._moveDir.lengthSq() > 0.001) {
      this._moveDir.normalize().multiplyScalar(isP2 ? 0.94 : 0.78);
      return this._moveDir;
    }

    return null;
  }
}
