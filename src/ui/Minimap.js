import {
  WORLD_SIZE,
  WORLD_LANDMARKS,
  BRIDGES,
  getRiverCenterZ,
  getBiomeAt,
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
    if (dBoss < 28) return 'CRIMSON MAPLE RUINS';

    const dShrine = Math.hypot(px - WORLD_LANDMARKS.shrine.x, pz - WORLD_LANDMARKS.shrine.z);
    if (dShrine < 22) return 'SAKURA SANCTUARY';

    const dMtn = Math.hypot(
      px - WORLD_LANDMARKS.mountainSummit.x,
      pz - WORLD_LANDMARKS.mountainSummit.z
    );
    if (dMtn < 30) return 'GOLDEN GINKGO SUMMIT';

    const dBamboo = Math.hypot(
      px - WORLD_LANDMARKS.bambooGrove.x,
      pz - WORLD_LANDMARKS.bambooGrove.z
    );
    if (dBamboo < 32) return 'EMERALD BAMBOO SEA';

    const dGorge = Math.hypot(
      px - WORLD_LANDMARKS.shadowGorge.x,
      pz - WORLD_LANDMARKS.shadowGorge.z
    );
    if (dGorge < 30) return 'INDIGO WISTERIA GORGE';

    if (Math.abs(pz - getRiverCenterZ(px)) < 12) return 'INK-SPAN RIVER';

    const b = getBiomeAt(px, pz);
    if (b === 'bamboo') return 'EMERALD BAMBOO SEA';
    if (b === 'maple') return 'CRIMSON MAPLE VALE';
    if (b === 'ginkgo') return 'GOLDEN GINKGO PASS';
    if (b === 'wisteria') return 'INDIGO WISTERIA GORGE';
    return 'SAKURA SANCTUARY';
  }

  update(playerPos, playerYaw, bosses = [], chests = [], roamingEnemies = []) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#ebe4d6';
    ctx.fillRect(0, 0, size, size);

    // Subtle color-coded 5-biome watercolor washes on the minimap
    const drawBiomeWash = (wx, wz, r, rgba) => {
      const pt = this._worldToMap(wx, wz, size);
      const rad = (r / (WORLD_SIZE * 0.85)) * size;
      const g = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, rad);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
      ctx.fill();
    };
    drawBiomeWash(0, 32, 65, 'rgba(255, 160, 200, 0.32)');
    drawBiomeWash(92, 22, 85, 'rgba(58, 172, 96, 0.32)');
    drawBiomeWash(0, -96, 85, 'rgba(222, 68, 54, 0.30)');
    drawBiomeWash(-96, -24, 80, 'rgba(235, 190, 56, 0.34)');
    drawBiomeWash(-78, 56, 78, 'rgba(136, 98, 224, 0.32)');

    // Winding river across the 420x420 realm
    ctx.strokeStyle = 'rgba(42, 118, 136, 0.78)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    for (let wx = -200; wx <= 200; wx += 10) {
      const pt = this._worldToMap(wx, getRiverCenterZ(wx), size);
      if (wx === -200) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // Arched wooden bridges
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

    // Central Wayfarer Shrine (gold dot)
    const shrinePt = this._worldToMap(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z, size);
    ctx.fillStyle = '#c48f28';
    ctx.beginPath();
    ctx.arc(shrinePt.x, shrinePt.y, 4, 0, Math.PI * 2);
    ctx.fill();

    // Unopened Treasure Chests (small antique-gold squares)
    for (let i = 0; i < chests.length; i++) {
      const c = chests[i];
      if (c.opened) continue;
      const cp = this._worldToMap(c.def.x, c.def.z, size);
      ctx.fillStyle = '#e0a528';
      ctx.fillRect(cp.x - 2.5, cp.y - 2.5, 5, 5);
      ctx.strokeStyle = '#14171e';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(cp.x - 2.5, cp.y - 2.5, 5, 5);
    }

    // Subtle dark-ink dots for active Roaming Enemies
    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (e.isDead) continue;
      const ep = this._worldToMap(e.position.x, e.position.z, size);
      ctx.fillStyle = e.archetype === 'ronin' ? '#3a1c1e' : '#1b202b';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, e.archetype === 'ronin' ? 2.6 : 2.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // All 4 Regional Boss Markers (crimson diamond when alive, faded X when slain)
    for (let i = 0; i < bosses.length; i++) {
      const b = bosses[i];
      const bp = this._worldToMap(b.position.x, b.position.z, size);

      ctx.strokeStyle = b.isDead ? 'rgba(40, 44, 52, 0.25)' : 'rgba(18, 20, 26, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, 7, 0, Math.PI * 2);
      ctx.stroke();

      if (b.isDead) {
        ctx.strokeStyle = 'rgba(80, 84, 92, 0.75)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bp.x - 3, bp.y - 3);
        ctx.lineTo(bp.x + 3, bp.y + 3);
        ctx.moveTo(bp.x + 3, bp.y - 3);
        ctx.lineTo(bp.x - 3, bp.y + 3);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#d9222a';
        ctx.save();
        ctx.translate(bp.x, bp.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-3.5, -3.5, 7, 7);
        ctx.restore();
      }
    }

    // Player arrow
    const pp = this._worldToMap(playerPos.x, playerPos.z, size);
    ctx.save();
    ctx.translate(pp.x, pp.y);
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

    // Hand-brushed circular Enso ink ring + 4 cardinal kanji (北 南 東 西)
    ctx.strokeStyle = '#14171e';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(half, half, half - 3, 0.18, Math.PI * 1.94);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 23, 30, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(half, half, half - 6, 0.35, Math.PI * 1.78);
    ctx.stroke();

    ctx.font = 'bold 10px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#c9262e';
    ctx.fillText('北', half, 12);
    ctx.fillStyle = '#181c24';
    ctx.fillText('南', half, size - 12);
    ctx.fillText('東', size - 12, half);
    ctx.fillText('西', 12, half);

    if (this.zoneLabel) {
      this.zoneLabel.textContent = this._getCurrentZoneName(playerPos.x, playerPos.z);
    }
  }
}
