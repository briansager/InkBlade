import * as THREE from 'three';

/**
 * Spacing-aware reactive Boss AI state machine (Phase 1 & Phase 2).
 * Phase 1: Stalk/Strafe, Dash-Slash, 2-hit & 3-hit combos, Blue Flash, Red Flash.
 * Phase 2 ("Ashen Blade"): Faster recovery, 4-hit relentless combo ending in Blue Flash,
 * and Feint-into-Red-Flash killer strike.
 */
export class BossAI {
  constructor({ boss, player, onStartAttack }) {
    this.boss = boss;
    this.player = player;
    this.onStartAttack = onStartAttack;

    this.state = 'stalk';
    this.attackCooldown = 1.45;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 2.0;
    this.retreatTimer = 0;

    this.phase1Deck = ['normal2', 'blueFlash', 'normal3', 'redFlash'];
    this.phase2Deck = ['p2RelentlessBlue', 'p2FeintRed', 'normal3', 'blueFlash'];
    this.deckIndex = 0;

    this._diff = new THREE.Vector3();
    this._moveDir = new THREE.Vector3();
  }

  reset() {
    this.state = 'stalk';
    this.attackCooldown = 1.35;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 2.0;
    this.retreatTimer = 0;
    this.deckIndex = 0;
  }

  _pickNextMeleePattern() {
    const isP2 = this.boss.phase >= 2;
    const deck = isP2 ? this.phase2Deck : this.phase1Deck;
    const pick = deck[this.deckIndex % deck.length];
    this.deckIndex += 1;

    if (pick === 'normal2') return 'bossNormal2_1';
    if (pick === 'normal3') return 'bossNormal3_1';
    if (pick === 'blueFlash') return 'bossBlueBrutal1';
    if (pick === 'redFlash') return 'bossRedKiller';
    if (pick === 'p2RelentlessBlue') return 'bossP2Relentless1';
    if (pick === 'p2FeintRed') return 'bossP2Feint';
    return 'bossRedKiller';
  }

  update(dt) {
    const b = this.boss;
    const p = this.player;

    if (b.isDead || b.isStaggered || b.isTransitioning || b.hitstunTimer > 0 || b.attack || p.isDead) {
      return null;
    }

    const isP2 = b.phase >= 2;
    this._diff.subVectors(p.position, b.position).setY(0);
    const dist = this._diff.length();

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.strafeSwitchTimer -= dt;
    if (this.strafeSwitchTimer <= 0) {
      this.strafeDir *= -1;
      this.strafeSwitchTimer = (isP2 ? 1.1 : 1.6) + Math.random() * 1.1;
    }

    if (this.retreatTimer > 0) {
      this.retreatTimer -= dt;
      if (dist < 4.0 && dist > 0.01) {
        this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(0.75);
        return this._moveDir;
      }
    }

    // 1. Gap-closer Dash-Slash if player backs far away
    if (this.attackCooldown <= 0 && dist > 5.2) {
      this.onStartAttack(b, 'bossDashSlash');
      this.attackCooldown = (isP2 ? 0.95 : 1.4) + Math.random() * 0.45;
      return null;
    }

    // 2. Close/Mid-range attack initiation
    if (this.attackCooldown <= 0 && dist <= 3.65) {
      const pattern = this._pickNextMeleePattern();
      this.onStartAttack(b, pattern);
      this.attackCooldown = (isP2 ? 0.95 : 1.55) + Math.random() * (isP2 ? 0.45 : 0.6);
      if (!isP2 && Math.random() < 0.35) {
        this.retreatTimer = 0.5;
      }
      return null;
    }

    // 3. Movement / Stalking / Strafe
    if (dist > 3.6) {
      this.state = 'approach';
      this._moveDir.copy(this._diff).normalize().multiplyScalar(isP2 ? 1.15 : 1.0);
      return this._moveDir;
    }

    this.state = 'stalk';
    const nx = dist > 0.01 ? this._diff.x / dist : 0;
    const nz = dist > 0.01 ? this._diff.z / dist : 1;
    const radialAdjust = dist < 2.2 ? -0.45 : dist > 3.1 ? 0.45 : 0;

    this._moveDir.set(
      -nz * this.strafeDir * (isP2 ? 0.9 : 0.72) + nx * radialAdjust,
      0,
      nx * this.strafeDir * (isP2 ? 0.9 : 0.72) + nz * radialAdjust
    );

    if (this._moveDir.lengthSq() > 0.001) {
      this._moveDir.normalize().multiplyScalar(isP2 ? 0.9 : 0.75);
      return this._moveDir;
    }

    return null;
  }
}
