import * as THREE from 'three';

const BOSS_DECKS = {
  kurogane: {
    p1: ['bossNormal2_1', 'bossBlueBrutal1', 'bossNormal3_1', 'bossRedKiller'],
    p2: ['bossP2Relentless1', 'bossP2Feint', 'bossNormal3_1', 'bossBlueBrutal1'],
    gapCloser: 'bossDashSlash',
    engageRange: 3.65,
  },
  vermilion: {
    p1: ['vermilionThrust1', 'vermilionBlue1', 'vermilionThrust1', 'vermilionRedDive'],
    p2: ['vermilionP2Feint', 'vermilionBlue1', 'vermilionRedDive', 'vermilionThrust1'],
    gapCloser: 'vermilionRedDive',
    engageRange: 4.3,
  },
  zenko: {
    p1: ['zenkoSweep1', 'zenkoBlue1', 'zenkoSweep1', 'zenkoRedSlam'],
    p2: ['zenkoP2Slam1', 'zenkoBlue1', 'zenkoSweep1', 'zenkoRedSlam'],
    gapCloser: 'zenkoRedSlam',
    engageRange: 3.85,
  },
  kageyama: {
    p1: ['kageSlash1', 'kageBlueCross', 'kageSlash1', 'kageRedHook'],
    p2: ['kageP2Flank1', 'kageRedHook', 'kageBlueCross', 'kageSlash1'],
    gapCloser: 'kageBlueCross',
    engageRange: 3.55,
  },
  sovereign: {
    p1: ['sovGlaive1', 'sovBlueDash', 'sovGlaive1', 'sovRedCleave'],
    p2: ['sovP2Feint', 'sovP2WaveSlam', 'sovBlueDash', 'sovGlaive1'],
    p3: ['sovP3Cataclysm1', 'sovP2WaveSlam', 'sovP3ChainRed', 'sovP2Feint'],
    gapCloser: 'sovBlueDash',
    engageRange: 4.35,
  },
  // === M17: 5 New Boss AI Decks ===
  'sword-saint': {
    p1: ['vermilionThrust1', 'sovBlueDash', 'bossNormal3_1', 'sovP2WaveSlam'],
    p2: ['sovP2WaveSlam', 'vermilionThrust1', 'sovBlueDash', 'bossP2Feint'],
    gapCloser: 'sovBlueDash',
    engageRange: 4.6,
  },
  'blood-warlord': {
    p1: ['bossNormal2_1', 'bossRedKiller', 'zenkoRedSlam', 'bossBlueBrutal1'],
    p2: ['bossP2Relentless1', 'zenkoP2Slam1', 'bossRedKiller', 'bossBlueBrutal1'],
    gapCloser: 'bossDashSlash',
    engageRange: 4.0,
  },
  'phantom-courtesan': {
    p1: ['kageSlash1', 'vermilionBlue1', 'sovP2WaveSlam', 'vermilionRedDive'],
    p2: ['kageP2Flank1', 'sovP2WaveSlam', 'vermilionRedDive', 'kageBlueCross'],
    gapCloser: 'vermilionRedDive',
    engageRange: 4.2,
  },
  'jade-dragon': {
    p1: ['zenkoSweep1', 'sovP2WaveSlam', 'zenkoBlue1', 'zenkoRedSlam'],
    p2: ['zenkoP2Slam1', 'sovP2WaveSlam', 'sovP3Cataclysm1', 'zenkoRedSlam'],
    gapCloser: 'sovBlueDash',
    engageRange: 5.0,
  },
  'heavenly-demon': {
    p1: ['sovGlaive1', 'sovP2WaveSlam', 'sovBlueDash', 'sovRedCleave'],
    p2: ['sovP3Cataclysm1', 'sovP2WaveSlam', 'zenkoP2Slam1', 'sovP3ChainRed'],
    gapCloser: 'sovBlueDash',
    engageRange: 4.6,
  },
};

export class BossAI {
  constructor({ boss, player, onStartAttack, onMirageDash = null }) {
    this.boss = boss;
    this.player = player;
    this.onStartAttack = onStartAttack;
    this.onMirageDash = onMirageDash;

    this.state = 'stalk';
    this.attackCooldown = 1.35;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 1.8;
    this.retreatTimer = 0;
    this.deckIndex = 0;

    this._diff = new THREE.Vector3();
    this._moveDir = new THREE.Vector3();
  }

  setBoss(boss) {
    this.boss = boss;
    this.reset();
  }

  reset() {
    this.state = 'stalk';
    this.attackCooldown = 1.25;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 1.8;
    this.retreatTimer = 0;
    this.deckIndex = 0;
  }

  _getDeckConfig() {
    const id = this.boss && this.boss.bossId ? this.boss.bossId : 'kurogane';
    return BOSS_DECKS[id] || BOSS_DECKS.kurogane;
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

    if (!b || b.isDead || b.isStaggered || b.isTransitioning || b.hitstunTimer > 0 || b.attack || p.isDead) {
      return null;
    }

    const isP2 = b.phase >= 2;
    const cfg = this._getDeckConfig();
    this._diff.subVectors(p.position, b.position).setY(0);
    const dist = this._diff.length();

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.strafeSwitchTimer -= dt;
    if (this.strafeSwitchTimer <= 0) {
      this.strafeDir *= -1;
      this.strafeSwitchTimer = (isP2 ? 1.0 : 1.5) + Math.random() * 1.0;

      // Kageyama & Lady Yuehua lateral mirage blink-dash with ink/petal decoys
      if (
        (b.bossId === 'kageyama' || b.bossId === 'phantom-courtesan' || b.bossId === 'sword-saint') &&
        dist < 5.8 &&
        dist > 1.8 &&
        this.onMirageDash
      ) {
        this.onMirageDash(b, this.strafeDir);
      }
    }

    // Agile backstep hop for Lady Vermilion
    if (this.retreatTimer > 0) {
      this.retreatTimer -= dt;
      if (dist < 4.8 && dist > 0.01) {
        const backSpeed = b.bossId === 'vermilion' ? 1.15 : 0.75;
        this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(backSpeed);
        return this._moveDir;
      }
    }

    // 1. Gap-closer if player backs away
    if (this.attackCooldown <= 0 && dist > 5.4 && dist < 11.5) {
      this.onStartAttack(b, cfg.gapCloser);
      this.attackCooldown = (isP2 ? 0.95 : 1.35) + Math.random() * 0.4;
      return null;
    }

    // 2. Close/Mid-range signature pattern
    if (this.attackCooldown <= 0 && dist <= cfg.engageRange) {
      const pattern = this._pickNextPattern();
      this.onStartAttack(b, pattern);
      this.attackCooldown = (isP2 ? 0.9 : 1.45) + Math.random() * (isP2 ? 0.42 : 0.55);

      if (b.bossId === 'vermilion' && Math.random() < 0.55) {
        this.retreatTimer = 0.58;
      } else if (!isP2 && Math.random() < 0.3) {
        this.retreatTimer = 0.45;
      }
      return null;
    }

    // 3. Stalk / Approach
    if (dist > cfg.engageRange) {
      this.state = 'approach';
      const spd = b.bossId === 'kageyama' || b.bossId === 'vermilion' ? 1.2 : 1.05;
      this._moveDir.copy(this._diff).normalize().multiplyScalar(isP2 ? spd * 1.1 : spd);
      return this._moveDir;
    }

    this.state = 'stalk';
    const nx = dist > 0.01 ? this._diff.x / dist : 0;
    const nz = dist > 0.01 ? this._diff.z / dist : 1;
    const idealDist = b.bossId === 'vermilion' ? 3.4 : 2.6;
    const radialAdjust = dist < idealDist - 0.5 ? -0.45 : dist > idealDist + 0.5 ? 0.45 : 0;

    this._moveDir.set(
      -nz * this.strafeDir * (isP2 ? 0.92 : 0.74) + nx * radialAdjust,
      0,
      nx * this.strafeDir * (isP2 ? 0.92 : 0.74) + nz * radialAdjust
    );

    if (this._moveDir.lengthSq() > 0.001) {
      this._moveDir.normalize().multiplyScalar(isP2 ? 0.92 : 0.76);
      return this._moveDir;
    }

    return null;
  }
}
