import {
  WORLD_SIZE,
  WORLD_LANDMARKS,
  BRIDGES,
  getRiverCenterZ,
} from '../world/OpenWorld.js';

export class Minimap {
  constructor() {
    this.wrap = document.getElementById('minimap-wrap');
    this.canvas = document.getElementById('minimap-canvas');
    this.zoneLabel = document.getElementById('minimap-zone');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
  }

  setVisible(visible) {
    if (this.wrap) {
      this.wrap.classList.toggle('hud-hidden', !visible);
    }
  }

  _worldToMap(wx, wz, size) {
    const scale = size / (WORLD_SIZE * 0.85);
    return {
      x: size * 0.5 + wx * scale,
      y: size * 0.5 + wz * scale,
    };
  }

  _getCurrentZoneName(px, pz) {
    const dBoss = Math.hypot(px - WORLD_LANDMARKS.bossArena.x, pz - WORLD_LANDMARKS.bossArena.z);
    if (dBoss < 22) return 'MISTY COURTYARD RUINS';

    const dShrine = Math.hypot(px - WORLD_LANDMARKS.shrine.x, pz - WORLD_LANDMARKS.shrine.z);
    if (dShrine < 16) return 'WAYFARER SHRINE';

    const dMtn = Math.hypot(
      px - WORLD_LANDMARKS.mountainSummit.x,
      pz - WORLD_LANDMARKS.mountainSummit.z
    );
    if (dMtn < 22) return 'SHAN SHUI OVERLOOK';

    const dBamboo = Math.hypot(
      px - WORLD_LANDMARKS.bambooGrove.x,
      pz - WORLD_LANDMARKS.bambooGrove.z
    );
    if (dBamboo < 24) return 'AUTUMN BAMBOO CROSSING';

    if (Math.abs(pz - getRiverCenterZ(px)) < 11) return 'INK-SPAN RIVER';
    return 'SUMI-E VALLEY';
  }

  update(playerPos, playerYaw, bossPos, bossDead) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;

    ctx.clearRect(0, 0, size, size);

    // Circular rice-paper map base
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#e7e1d4';
    ctx.fillRect(0, 0, size, size);

    // Draw winding sumi-e river
    ctx.strokeStyle = 'rgba(54, 78, 94, 0.72)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    for (let wx = -120; wx <= 120; wx += 8) {
      const pt = this._worldToMap(wx, getRiverCenterZ(wx), size);
      if (wx === -120) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Draw arched wooden bridges
    ctx.strokeStyle = '#9c2228';
    ctx.lineWidth = 4;
    BRIDGES.forEach((b) => {
      const p1 = this._worldToMap(b.x, b.zCenter - b.halfLength, size);
      const p2 = this._worldToMap(b.x, b.zCenter + b.halfLength, size);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });

    // Draw Wayfarer Shrine (gold dot)
    const shrinePt = this._worldToMap(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z, size);
    ctx.fillStyle = '#c48f28';
    ctx.beginPath();
    ctx.arc(shrinePt.x, shrinePt.y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Draw Mountain Overlook (ink triangle)
    const mtnPt = this._worldToMap(
      WORLD_LANDMARKS.mountainSummit.x,
      WORLD_LANDMARKS.mountainSummit.z,
      size
    );
    ctx.fillStyle = '#242832';
    ctx.beginPath();
    ctx.moveTo(mtnPt.x, mtnPt.y - 5);
    ctx.lineTo(mtnPt.x - 4.5, mtnPt.y + 4);
    ctx.lineTo(mtnPt.x + 4.5, mtnPt.y + 4);
    ctx.closePath();
    ctx.fill();

    // Draw Misty Courtyard Boss Arena ring & Kurogane marker
    const bossArenaPt = this._worldToMap(
      WORLD_LANDMARKS.bossArena.x,
      WORLD_LANDMARKS.bossArena.z,
      size
    );
    ctx.strokeStyle = 'rgba(18, 20, 26, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(bossArenaPt.x, bossArenaPt.y, 8, 0, Math.PI * 2);
    ctx.stroke();

    if (!bossDead && bossPos) {
      const bp = this._worldToMap(bossPos.x, bossPos.z, size);
      ctx.fillStyle = '#d9222a';
      ctx.save();
      ctx.translate(bp.x, bp.y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3.5, -3.5, 7, 7);
      ctx.restore();
    }

    // Draw Player position & facing arrow
    const pp = this._worldToMap(playerPos.x, playerPos.z, size);
    ctx.save();
    ctx.translate(pp.x, pp.y);
    // In canvas 2D, +Y is south (+Z in Three.js), +X is east (+X in Three.js)
    // Fighter facingYaw = 0 faces +Z (down), PI faces -Z (up)
    ctx.rotate(-playerYaw + Math.PI);
    ctx.fillStyle = '#0c0e14';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(-4, 4.5);
    ctx.lineTo(0, 2.2);
    ctx.lineTo(4, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();

    // Crisp outer ink border + North compass pip
    ctx.strokeStyle = '#14171e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#c9262e';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', half, 12);

    if (this.zoneLabel) {
      this.zoneLabel.textContent = this._getCurrentZoneName(playerPos.x, playerPos.z);
    }
  }
}
