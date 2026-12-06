import * as THREE from 'three';

/**
 * Spacing-aware reactive Boss AI state machine:
 * - Stalking / Strafe at mid-range
 * - Gap-closing dash-slash if player backs off
 * - 2-hit & 3-hit normal steel combos (blockable/deflectable)
 * - Blue Flash Brutal Move (Ghoststep counterable)
 * - Red Flash Killer Move (unblockable, Perfect Dodge counterable)
 */
export class BossAI {
  constructor({ boss, player, onStartAttack }) {
    this.boss = boss;
    this.player = player;
    this.onStartAttack = onStartAttack;

    this.state = 'stalk'; // 'stalk' | 'approach' | 'retreat'
    this.attackCooldown = 1.45;
    this.strafeDir = 1;
    this.strafeSwitchTimer = 2.0;
    this.retreatTimer = 0;

    // Structured deck so player reliably sees Normal, Blue Flash, and Red Flash tells
    this.moveDeck = ['normal2', 'blueFlash', 'normal3', 'redFlash'];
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
    const pick = this.moveDeck[this.deckIndex % this.moveDeck.length];
    this.deckIndex += 1;

    if (pick === 'normal2') return 'bossNormal2_1';
    if (pick === 'normal3') return 'bossNormal3_1';
    if (pick === 'blueFlash') return 'bossBlueBrutal1';
    return 'bossRedKiller';
  }

  update(dt) {
    const b = this.boss;
    const p = this.player;

    if (b.isDead || b.isStaggered || b.hitstunTimer > 0 || b.attack || p.isDead) {
      return null;
    }

    this._diff.subVectors(p.position, b.position).setY(0);
    const dist = this._diff.length();

    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.strafeSwitchTimer -= dt;
    if (this.strafeSwitchTimer <= 0) {
      this.strafeDir *= -1;
      this.strafeSwitchTimer = 1.6 + Math.random() * 1.4;
    }

    // Brief tactical spacing step after combos
    if (this.retreatTimer > 0) {
      this.retreatTimer -= dt;
      if (dist < 4.0 && dist > 0.01) {
        this._moveDir.copy(this._diff).normalize().negate().multiplyScalar(0.7);
        return this._moveDir;
      }
    }

    // 1. Gap-closer Dash-Slash if player backs far away
    if (this.attackCooldown <= 0 && dist > 5.4) {
      this.onStartAttack(b, 'bossDashSlash');
      this.attackCooldown = 1.4 + Math.random() * 0.5;
      return null;
    }

    // 2. Close/Mid-range attack initiation
    if (this.attackCooldown <= 0 && dist <= 3.55) {
      const pattern = this._pickNextMeleePattern();
      this.onStartAttack(b, pattern);
      this.attackCooldown = 1.55 + Math.random() * 0.65;
      if (Math.random() < 0.35) {
        this.retreatTimer = 0.55;
      }
      return null;
    }

    // 3. Movement / Stalking / Strafe
    if (dist > 3.55) {
      this.state = 'approach';
      this._moveDir.copy(this._diff).normalize();
      return this._moveDir;
    }

    // Mid-range stalking circle around the player
    this.state = 'stalk';
    const nx = dist > 0.01 ? this._diff.x / dist : 0;
    const nz = dist > 0.01 ? this._diff.z / dist : 1;

    // Combine lateral strafe with subtle distance maintenance (~2.8m ideal)
    const radialAdjust = dist < 2.2 ? -0.45 : dist > 3.1 ? 0.45 : 0;
    this._moveDir.set(
      -nz * this.strafeDir * 0.72 + nx * radialAdjust,
      0,
      nx * this.strafeDir * 0.72 + nz * radialAdjust
    );

    if (this._moveDir.lengthSq() > 0.001) {
      this._moveDir.normalize().multiplyScalar(0.75);
      return this._moveDir;
    }

    return null;
  }
}
