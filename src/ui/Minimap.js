import {
  WORLD_BOUND,
  WORLD_LANDMARKS,
  WORLD_ROADS,
  BROKEN_HUT_POS,
  VILLAGES,
  FACTION_STRONGHOLDS,
  BIOME_LAKES,
  CLIMBABLE_PLATEAUS,
  BRIDGES,
  SEAL_ALTAR_POS,
  getRiverCenterZ,
  getBiomeAt,
} from '../world/OpenWorld.js';

const RADAR_RADIUS_METERS = 240; // Crisp 240m player-centered radar radius across the 10000x10000 world

export class Minimap {
  constructor() {
    this.wrap = document.getElementById('minimap-wrap');
    this.canvas = document.getElementById('minimap-canvas');
    this.zoneLabel = document.getElementById('minimap-zone');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.selectedWaypoint = null; // Optional { x, z, color, label }
  }

  setVisible(visible) {
    if (this.wrap) {
      this.wrap.classList.toggle('hud-hidden', !visible);
    }
  }

  setWaypoint(wp) {
    this.selectedWaypoint = wp || null;
  }

  _worldToRadar(wx, wz, playerPos, size) {
    const half = size * 0.5;
    const scale = (half - 6) / RADAR_RADIUS_METERS;
    return {
      x: half + (wx - playerPos.x) * scale,
      y: half + (wz - playerPos.z) * scale,
      scale,
    };
  }

  _getCurrentZoneName(px, pz) {
    if (Math.hypot(px - BROKEN_HUT_POS.x, pz - BROKEN_HUT_POS.z) < 34) {
      return 'RUINED BAMBOO HUT';
    }
    const dBoss = Math.hypot(px - WORLD_LANDMARKS.bossArena.x, pz - WORLD_LANDMARKS.bossArena.z);
    if (dBoss < 28) return 'CRIMSON MAPLE RUINS';

    const dShrine = Math.hypot(px - WORLD_LANDMARKS.shrine.x, pz - WORLD_LANDMARKS.shrine.z);
    if (dShrine < 22) return 'SAKURA SANCTUARY';

    for (let i = 0; i < VILLAGES.length; i++) {
      const v = VILLAGES[i];
      if (Math.abs(px - v.x) <= (v.halfW || v.safeRadius) + 6 && Math.abs(pz - v.z) <= (v.halfD || v.safeRadius) + 6) {
        return v.shortName;
      }
    }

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
    if (dGorge < 36) return 'INDIGO WISTERIA GORGE';

    for (let i = 0; i < FACTION_STRONGHOLDS.length; i++) {
      const s = FACTION_STRONGHOLDS[i];
      if (Math.hypot(px - s.x, pz - s.z) < s.radius + 4) {
        return s.shortName;
      }
    }

    if (Math.hypot(px - WORLD_LANDMARKS.skyPavilion.x, pz - WORLD_LANDMARKS.skyPavilion.z) < 34)
      return 'ORTHODOX SKY-PAVILION';
    if (Math.hypot(px - WORLD_LANDMARKS.crimsonRavine.x, pz - WORLD_LANDMARKS.crimsonRavine.z) < 34)
      return 'UNORTHODOX CRIMSON RAVINE';
    if (Math.hypot(px - WORLD_LANDMARKS.lotusPavilion.x, pz - WORLD_LANDMARKS.lotusPavilion.z) < 34)
      return 'MOONLIT LOTUS PAVILION';
    if (Math.hypot(px - WORLD_LANDMARKS.dragonCataract.x, pz - WORLD_LANDMARKS.dragonCataract.z) < 36)
      return 'JADE DRAGON CATARACT';
    if (Math.hypot(px - WORLD_LANDMARKS.demonAltar.x, pz - WORLD_LANDMARKS.demonAltar.z) < 36)
      return 'OBSIDIAN DEMON ALTAR';

    for (let i = 0; i < BIOME_LAKES.length; i++) {
      const lk = BIOME_LAKES[i];
      if (Math.hypot(px - lk.x, pz - lk.z) < lk.radius + 3) {
        return lk.name.toUpperCase();
      }
    }

    for (let i = 0; i < CLIMBABLE_PLATEAUS.length; i++) {
      const p = CLIMBABLE_PLATEAUS[i];
      if (Math.hypot(px - p.x, pz - p.z) < p.radius + 3) {
        return p.name.toUpperCase();
      }
    }

    if (Math.abs(pz - getRiverCenterZ(px)) < 12) return 'JADE RIVER GORGE';

    const b = getBiomeAt(px, pz);
    if (b === 'bamboo') return 'EMERALD BAMBOO SEA';
    if (b === 'maple') return 'CRIMSON MAPLE VALE';
    if (b === 'ginkgo') return 'GOLDEN GINKGO PASS';
    if (b === 'wisteria') return 'INDIGO WISTERIA GORGE';
    return 'SAKURA SANCTUARY';
  }

  update(playerPos, playerYaw, bosses = [], chests = [], roamingEnemies = [], activeEvent = null) {
    if (!this.ctx || !this.canvas || !playerPos) return;
    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;
    const scale = (half - 6) / RADAR_RADIUS_METERS;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 3, 0, Math.PI * 2);
    ctx.clip();

    // Base rice-paper parchment backdrop
    ctx.fillStyle = '#ebe4d6';
    ctx.fillRect(0, 0, size, size);

    // 1. Scrolling 5-Biome watercolor washes centered around playerPos
    const drawBiomeWash = (wx, wz, rMeters, rgba) => {
      const pt = this._worldToRadar(wx, wz, playerPos, size);
      const rad = rMeters * scale;
      if (pt.x + rad < 0 || pt.x - rad > size || pt.y + rad < 0 || pt.y - rad > size) return;
      const g = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, rad);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
      ctx.fill();
    };
    drawBiomeWash(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z, 920, 'rgba(130, 200, 118, 0.34)');
    drawBiomeWash(BROKEN_HUT_POS.x, BROKEN_HUT_POS.z, 380, 'rgba(64, 174, 88, 0.4)');
    drawBiomeWash(WORLD_LANDMARKS.bambooGrove.x, WORLD_LANDMARKS.bambooGrove.z, 1550, 'rgba(58, 172, 92, 0.34)');
    drawBiomeWash(WORLD_LANDMARKS.bossArena.x, WORLD_LANDMARKS.bossArena.z, 1650, 'rgba(222, 88, 64, 0.3)');
    drawBiomeWash(WORLD_LANDMARKS.mountainSummit.x, WORLD_LANDMARKS.mountainSummit.z, 1550, 'rgba(225, 190, 62, 0.34)');
    drawBiomeWash(WORLD_LANDMARKS.shadowGorge.x, WORLD_LANDMARKS.shadowGorge.z, 1350, 'rgba(126, 108, 214, 0.3)');

    // 2. Subtle world-anchored grid lines (scroll smoothly as the player moves!)
    ctx.strokeStyle = 'rgba(20, 24, 34, 0.075)';
    ctx.lineWidth = 1;
    const gridStep = 40;
    const minGX = Math.floor((playerPos.x - RADAR_RADIUS_METERS - gridStep) / gridStep) * gridStep;
    const maxGX = Math.ceil((playerPos.x + RADAR_RADIUS_METERS + gridStep) / gridStep) * gridStep;
    for (let gx = minGX; gx <= maxGX; gx += gridStep) {
      const xPx = half + (gx - playerPos.x) * scale;
      ctx.beginPath();
      ctx.moveTo(xPx, 0);
      ctx.lineTo(xPx, size);
      ctx.stroke();
    }
    const minGZ = Math.floor((playerPos.z - RADAR_RADIUS_METERS - gridStep) / gridStep) * gridStep;
    const maxGZ = Math.ceil((playerPos.z + RADAR_RADIUS_METERS + gridStep) / gridStep) * gridStep;
    for (let gz = minGZ; gz <= maxGZ; gz += gridStep) {
      const yPx = half + (gz - playerPos.z) * scale;
      ctx.beginPath();
      ctx.moveTo(0, yPx);
      ctx.lineTo(size, yPx);
      ctx.stroke();
    }

    // 3. High-Contrast Bright Sandy Forkroads & Highways across 10000x10000
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    WORLD_ROADS.forEach((road) => {
      ctx.beginPath();
      road.points.forEach(([rx, rz], idx) => {
        const pt = this._worldToRadar(rx, rz, playerPos, size);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = 'rgba(148, 118, 76, 0.85)';
      ctx.lineWidth = Math.max(4.0, (road.width * 1.45) * scale);
      ctx.stroke();
      ctx.strokeStyle = '#e4cfa8';
      ctx.lineWidth = Math.max(2.4, (road.width * 0.95) * scale);
      ctx.stroke();
    });

    // 3.5. Stepped Climbable Cliff Plateaus
    ctx.fillStyle = 'rgba(92, 84, 74, 0.24)';
    ctx.strokeStyle = 'rgba(56, 52, 48, 0.45)';
    ctx.lineWidth = 1.2;
    CLIMBABLE_PLATEAUS.forEach((p) => {
      const pp = this._worldToRadar(p.x, p.z, playerPos, size);
      const pr = p.radius * scale;
      if (pp.x + pr < 0 || pp.x - pr > size || pp.y + pr < 0 || pp.y - pr > size) return;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // 4. World Boundary Outline (shows cleanly when approaching edges)
    const bTL = this._worldToRadar(-WORLD_BOUND, -WORLD_BOUND, playerPos, size);
    const bSize = WORLD_BOUND * 2 * scale;
    ctx.strokeStyle = 'rgba(30, 34, 44, 0.28)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(bTL.x, bTL.y, bSize, bSize);
    ctx.setLineDash([]);

    // 5. Winding Ink-Span River & 3 Scenic Reflection Lakes
    ctx.fillStyle = 'rgba(42, 128, 148, 0.82)';
    BIOME_LAKES.forEach((lk) => {
      const lp = this._worldToRadar(lk.x, lk.z, playerPos, size);
      const lr = lk.radius * scale;
      if (lp.x + lr < 0 || lp.x - lr > size || lp.y + lr < 0 || lp.y - lr > size) return;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, lr, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = 'rgba(42, 122, 142, 0.86)';
    ctx.lineWidth = Math.max(6, 18.4 * scale);
    ctx.lineCap = 'round';
    ctx.beginPath();
    const minRX = Math.max(-4960, Math.floor(playerPos.x - RADAR_RADIUS_METERS - 24));
    const maxRX = Math.min(4960, Math.ceil(playerPos.x + RADAR_RADIUS_METERS + 24));
    let startedRiver = false;
    for (let wx = minRX; wx <= maxRX; wx += 6) {
      const pt = this._worldToRadar(wx, getRiverCenterZ(wx), playerPos, size);
      if (!startedRiver) {
        ctx.moveTo(pt.x, pt.y);
        startedRiver = true;
      } else {
        ctx.lineTo(pt.x, pt.y);
      }
    }
    ctx.stroke();

    // 6. Arched Wooden Bridges
    ctx.strokeStyle = '#a8222a';
    ctx.lineWidth = Math.max(4, 6.4 * scale);
    BRIDGES.forEach((b) => {
      const p1 = this._worldToRadar(b.x, b.zCenter - b.halfLength, playerPos, size);
      const p2 = this._worldToRadar(b.x, b.zCenter + b.halfLength, playerPos, size);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });

    // 7. Central Wayfarer Shrine, Murim Villages, Faction Strongholds & Ancient Ink Seal Altar
    FACTION_STRONGHOLDS.forEach((s) => {
      const sp = this._worldToRadar(s.x, s.z, playerPos, size);
      const sr = s.radius * scale;
      if (sp.x + sr < 0 || sp.x - sr > size || sp.y + sr < 0 || sp.y - sr > size) return;
      ctx.fillStyle = s.fillColor;
      ctx.strokeStyle = s.mapColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const gp = this._worldToRadar(s.gatePos.x, s.gatePos.z, playerPos, size);
      ctx.fillStyle = s.mapColor;
      ctx.fillRect(gp.x - 3.5, gp.y - 3.5, 7, 7);
    });

    VILLAGES.forEach((v) => {
      const vp = this._worldToRadar(v.x, v.z, playerPos, size);
      const rw = Math.max(10, (v.halfW || 56) * 2 * scale);
      const rd = Math.max(8, (v.halfD || 48) * 2 * scale);
      ctx.fillStyle = 'rgba(222, 198, 152, 0.82)';
      ctx.strokeStyle = '#6c4d28';
      ctx.lineWidth = 1.6;
      ctx.fillRect(vp.x - rw * 0.5, vp.y - rd * 0.5, rw, rd);
      ctx.strokeRect(vp.x - rw * 0.5, vp.y - rd * 0.5, rw, rd);
    });

    const shrinePt = this._worldToRadar(
      WORLD_LANDMARKS.shrine.x,
      WORLD_LANDMARKS.shrine.z,
      playerPos,
      size
    );
    ctx.fillStyle = '#c48f28';
    ctx.beginPath();
    ctx.arc(shrinePt.x, shrinePt.y, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#14171e';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const altarPt = this._worldToRadar(SEAL_ALTAR_POS.x, SEAL_ALTAR_POS.z, playerPos, size);
    ctx.fillStyle = '#d9262e';
    ctx.beginPath();
    ctx.arc(altarPt.x, altarPt.y, 3.6, 0, Math.PI * 2);
    ctx.fill();

    // 8. Unopened Treasure Chests
    for (let i = 0; i < chests.length; i++) {
      const c = chests[i];
      if (c.opened) continue;
      const cp = this._worldToRadar(c.def.x, c.def.z, playerPos, size);
      if (Math.hypot(cp.x - half, cp.y - half) > half + 8) continue;
      ctx.fillStyle = '#e6aa28';
      ctx.fillRect(cp.x - 3, cp.y - 3, 6, 6);
      ctx.strokeStyle = '#14171e';
      ctx.lineWidth = 1;
      ctx.strokeRect(cp.x - 3, cp.y - 3, 6, 6);
    }

    // 9. Active Roaming Enemies (color-coded by biome archetype)
    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (e.isDead) continue;
      const ep = this._worldToRadar(e.position.x, e.position.z, playerPos, size);
      if (Math.hypot(ep.x - half, ep.y - half) > half + 6) continue;

      const isElite = e.archetype === 'brute' || e.archetype === 'ronin' || e.archetype === 'naginata';
      ctx.fillStyle = (e.cfg && e.cfg.mapDotColor) || '#1b202b';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, isElite ? 3.2 : 2.5, 0, Math.PI * 2);
      ctx.fill();
      if (e.archetype === 'kunai' || e.archetype === 'brute') {
        ctx.strokeStyle = e.archetype === 'kunai' ? '#c89eff' : '#ffd25a';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    // 10. Boss Arena Rings & Boss Markers + Nearest Off-Radar Directional Waypoint Chevron
    let nearestOffRadar = null;
    let bestOffDist = Infinity;

    for (let i = 0; i < bosses.length; i++) {
      const b = bosses[i];
      if (!b || !b.bossConfig) continue;
      if (b.bossId === 'sovereign' && !b.root.visible) continue;

      const bx = b.isDead ? b.bossConfig.arenaCenter.x : b.position.x;
      const bz = b.isDead ? b.bossConfig.arenaCenter.z : b.position.z;
      const dist = Math.hypot(bx - playerPos.x, bz - playerPos.z);

      if (!b.isDead && dist > RADAR_RADIUS_METERS * 0.88 && dist < bestOffDist) {
        bestOffDist = dist;
        nearestOffRadar = { x: bx, z: bz, color: '#d9222a' };
      }

      const bp = this._worldToRadar(bx, bz, playerPos, size);
      if (Math.hypot(bp.x - half, bp.y - half) > half + 18) continue;

      ctx.strokeStyle = b.isDead ? 'rgba(40, 44, 52, 0.25)' : 'rgba(18, 20, 26, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, Math.max(7.5, (b.bossConfig.arenaRadius || 16) * scale * 0.65), 0, Math.PI * 2);
      ctx.stroke();

      if (b.isDead) {
        ctx.strokeStyle = 'rgba(80, 84, 92, 0.78)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bp.x - 3.5, bp.y - 3.5);
        ctx.lineTo(bp.x + 3.5, bp.y + 3.5);
        ctx.moveTo(bp.x + 3.5, bp.y - 3.5);
        ctx.lineTo(bp.x - 3.5, bp.y + 3.5);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#d9222a';
        ctx.save();
        ctx.translate(bp.x, bp.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4, -4, 8, 8);
        ctx.restore();
      }
    }

    // Selected landmark waypoint takes priority if off-radar
    let chevronTarget = nearestOffRadar;
    if (this.selectedWaypoint) {
      const wDist = Math.hypot(
        this.selectedWaypoint.x - playerPos.x,
        this.selectedWaypoint.z - playerPos.z
      );
      if (wDist > RADAR_RADIUS_METERS * 0.82) {
        chevronTarget = {
          x: this.selectedWaypoint.x,
          z: this.selectedWaypoint.z,
          color: this.selectedWaypoint.color || '#d69c28',
        };
      }
    }

    // 10.5. M25 Dynamic World Event Pulsing Beacon
    if (activeEvent && activeEvent.pos) {
      const ep = this._worldToRadar(activeEvent.pos.x, activeEvent.pos.z, playerPos, size);
      const pulse = 5.5 + Math.sin(performance.now() * 0.008) * 2.2;
      ctx.strokeStyle = '#ff3842';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f8c84a';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, 3.8, 0, Math.PI * 2);
      ctx.fill();
      if (!chevronTarget) {
        chevronTarget = { x: activeEvent.pos.x, z: activeEvent.pos.z, color: '#ff4b3a' };
      }
    }

    // Draw Edge-Clamped Directional Waypoint Chevron on the radar perimeter
    if (chevronTarget) {
      const ang = Math.atan2(chevronTarget.z - playerPos.z, chevronTarget.x - playerPos.x);
      const clampR = half - 14;
      const cx = half + Math.cos(ang) * clampR;
      const cy = half + Math.sin(ang) * clampR;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      ctx.fillStyle = chevronTarget.color;
      ctx.strokeStyle = '#faf5ea';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(6.5, 0);
      ctx.lineTo(-4.5, -5.0);
      ctx.lineTo(-2.0, 0);
      ctx.lineTo(-4.5, 5.0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 11. Subtle radar range ring at 48m around dead-center player
    ctx.strokeStyle = 'rgba(20, 24, 34, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(half, half, 48 * scale, 0, Math.PI * 2);
    ctx.stroke();

    // 12. Player Arrow FIXED DEAD-CENTER (half, half) at all times!
    ctx.save();
    ctx.translate(half, half);
    ctx.rotate(-playerYaw + Math.PI);
    ctx.fillStyle = '#0b0d13';
    ctx.strokeStyle = '#faf6ee';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -7.2);
    ctx.lineTo(-4.8, 5.2);
    ctx.lineTo(0, 2.5);
    ctx.lineTo(4.8, 5.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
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
