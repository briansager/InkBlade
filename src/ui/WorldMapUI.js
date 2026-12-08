import {
  WORLD_SIZE,
  WORLD_BOUND,
  WORLD_LANDMARKS,
  WORLD_ROADS,
  BROKEN_HUT_POS,
  SPAWN_TERRACE_POS,
  VILLAGES,
  FACTION_STRONGHOLDS,
  BIOME_LAKES,
  CLIMBABLE_PLATEAUS,
  BRIDGES,
  SEAL_ALTAR_POS,
  getRiverCenterZ,
} from '../world/OpenWorld.js';
import { BOSS_ROSTER, REGIONAL_BOSS_IDS, ALL_BOSS_IDS } from '../combat/BossRoster.js';
import { MOB_ARCHETYPES, MOB_ARCHETYPE_IDS } from '../entities/MobCatalog.js';

const FAST_TRAVEL_NODES = [
  {
    id: 'bambooHut',
    name: 'Ruined Bamboo Hut (Start)',
    x: SPAWN_TERRACE_POS.x,
    z: SPAWN_TERRACE_POS.z,
    alwaysOpen: true,
  },
  {
    id: 'blossomTown',
    name: 'Blossom-Creek Market Town',
    x: VILLAGES[0].fastTravelPos.x,
    z: VILLAGES[0].fastTravelPos.z,
    alwaysOpen: true,
    isVillage: true,
  },
  {
    id: 'shrine',
    name: 'Sakura Sanctuary Shrine',
    x: WORLD_LANDMARKS.shrine.x,
    z: WORLD_LANDMARKS.shrine.z + 12,
    alwaysOpen: true,
  },
  {
    id: 'cloudMistOutpost',
    name: 'Cloud-Mist Ridge Outpost',
    x: VILLAGES[1].fastTravelPos.x,
    z: VILLAGES[1].fastTravelPos.z,
    alwaysOpen: true,
    isVillage: true,
  },
  {
    id: 'sealAltar',
    name: 'Ancient Ink Seal Altar',
    x: SEAL_ALTAR_POS.x,
    z: SEAL_ALTAR_POS.z + 8.0,
    alwaysOpen: true,
  },
  { id: 'bossArena', name: 'Crimson Maple Ruins', x: WORLD_LANDMARKS.bossArena.x, z: WORLD_LANDMARKS.bossArena.z + 30, bossId: 'kurogane' },
  { id: 'bambooGrove', name: 'Emerald Bamboo Sea', x: WORLD_LANDMARKS.bambooGrove.x - 30, z: WORLD_LANDMARKS.bambooGrove.z, bossId: 'vermilion' },
  { id: 'mountainSummit', name: 'Golden Ginkgo Summit', x: WORLD_LANDMARKS.mountainSummit.x + 30, z: WORLD_LANDMARKS.mountainSummit.z, bossId: 'zenko' },
  { id: 'shadowGorge', name: 'Indigo Wisteria Gorge', x: WORLD_LANDMARKS.shadowGorge.x + 34, z: WORLD_LANDMARKS.shadowGorge.z - 14, bossId: 'kageyama' },
  { id: 'skyPavilion', name: 'Orthodox Sky Citadel Gate', x: FACTION_STRONGHOLDS[1].gatePos.x, z: FACTION_STRONGHOLDS[1].gatePos.z + 4, bossId: 'sword-saint', isStronghold: true },
  { id: 'crimsonRavine', name: 'Unorthodox Crimson Fortress Gate', x: FACTION_STRONGHOLDS[2].gatePos.x, z: FACTION_STRONGHOLDS[2].gatePos.z - 4, bossId: 'blood-warlord', isStronghold: true },
  { id: 'lotusPavilion', name: 'Moonlit Lotus Pavilion', x: WORLD_LANDMARKS.lotusPavilion.x, z: WORLD_LANDMARKS.lotusPavilion.z - 34, bossId: 'phantom-courtesan' },
  { id: 'dragonCataract', name: 'Jade Dragon Cataract', x: WORLD_LANDMARKS.dragonCataract.x, z: WORLD_LANDMARKS.dragonCataract.z + 36, bossId: 'jade-dragon' },
  { id: 'demonAltar', name: 'Heavenly Demon Castle Gate', x: FACTION_STRONGHOLDS[0].gatePos.x, z: FACTION_STRONGHOLDS[0].gatePos.z + 4, bossId: 'heavenly-demon', isStronghold: true },
];

// Dynamically build the 60-entry Chronicle Bestiary (10 Bosses + 50 Unique Mob Variations)
const BESTIARY_ENTRIES = [
  ...BOSS_ROSTER.map((b) => ({
    id: b.id,
    family: 'boss',
    category: b.isFinalBoss ? 'FINAL BOSS' : b.isMythicalBoss ? 'MYTHICAL BOSS' : 'BOSS',
    seal: b.seal,
    name: b.name,
    region: b.landmarkName,
    lore: b.lore || '',
    tactics: b.tactics || '',
  })),
  ...MOB_ARCHETYPE_IDS.map((id) => {
    const m = MOB_ARCHETYPES[id];
    const cat =
      m.family === 'mythical'
        ? `MYTHICAL · TIER ${m.tier}`
        : m.family === 'beast'
          ? `BEAST · TIER ${m.tier}`
          : `HUMAN · TIER ${m.tier}`;
    return {
      id: m.id,
      family: m.family,
      category: cat,
      seal: m.seal,
      name: m.name,
      region: m.region,
      lore: m.lore,
      tactics: m.tactics,
    };
  }),
];

const MIN_ZOOM = 1.0;
const MAX_ZOOM = 8.0;
const DEFAULT_ZOOM = 2.0;

export class WorldMapUI {
  constructor({ onFastTravel, onClose, onOpenFactions = null }) {
    this.onFastTravel = onFastTravel;
    this.onClose = onClose;
    this.onOpenFactions = onOpenFactions;

    this.overlay = document.getElementById('worldmap-overlay');
    this.canvas = document.getElementById('worldmap-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.closeBtn = document.getElementById('wm-close-btn');
    this.tabMapBtn = document.getElementById('wm-tab-map');
    this.tabBestiaryBtn = document.getElementById('wm-tab-bestiary');
    this.factionsBtn = document.getElementById('wm-factions-btn');
    this.mapPane = document.getElementById('wm-pane-map');
    this.bestiaryPane = document.getElementById('wm-pane-bestiary');
    this.statsEl = document.getElementById('wm-stats-bar');
    this.fastTravelListEl = document.getElementById('wm-ft-list');
    this.bestiaryFilterEl = document.getElementById('wm-bestiary-filters');
    this.bestiaryGridEl = document.getElementById('wm-bestiary-grid');
    this.bestiaryFilter = 'all';
    this.dissolveEl = document.getElementById('ink-dissolve-overlay');
    this.centerBtn = document.getElementById('wm-center-btn');
    this.zoomOutBtn = document.getElementById('wm-zoom-out-btn');
    this.zoomInBtn = document.getElementById('wm-zoom-in-btn');
    this.zoomLabel = document.getElementById('wm-zoom-label');

    this.isOpen = false;
    this.activeTab = 'map';
    this._lastState = null;

    // Interactive player-centered pan & zoom viewport state
    this.viewX = 0;
    this.viewZ = 32;
    this.zoom = DEFAULT_ZOOM;
    this._dragging = false;
    this._dragMoved = false;
    this._lastDragX = 0;
    this._lastDragY = 0;

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.tabMapBtn) {
      this.tabMapBtn.addEventListener('click', () => this._switchTab('map'));
    }
    if (this.tabBestiaryBtn) {
      this.tabBestiaryBtn.addEventListener('click', () => this._switchTab('bestiary'));
    }
    if (this.factionsBtn) {
      this.factionsBtn.addEventListener('click', () => {
        if (this.onOpenFactions) this.onOpenFactions();
      });
    }
    if (this.centerBtn) {
      this.centerBtn.addEventListener('click', () => this.centerOnPlayer());
    }
    if (this.zoomOutBtn) {
      this.zoomOutBtn.addEventListener('click', () => this._adjustZoom(-0.25));
    }
    if (this.zoomInBtn) {
      this.zoomInBtn.addEventListener('click', () => this._adjustZoom(0.25));
    }
    if (this.bestiaryFilterEl) {
      this.bestiaryFilterEl.querySelectorAll('[data-bestiary-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.bestiaryFilter = btn.getAttribute('data-bestiary-filter') || 'all';
          this.bestiaryFilterEl.querySelectorAll('[data-bestiary-filter]').forEach((b) => {
            b.classList.toggle('active', b === btn);
          });
          if (this._lastState) this._renderBestiary(this._lastState);
        });
      });
    }
    if (this.canvas) {
      this._bindMapInteractions();
    }
  }

  _bindMapInteractions() {
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this._dragging = true;
      this._dragMoved = false;
      this._lastDragX = e.clientX;
      this._lastDragY = e.clientY;
      this.canvas.classList.add('dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!this._dragging || !this.isOpen || !this.canvas) return;
      const dx = e.clientX - this._lastDragX;
      const dy = e.clientY - this._lastDragY;
      if (Math.hypot(dx, dy) > 2) {
        this._dragMoved = true;
      }
      this._lastDragX = e.clientX;
      this._lastDragY = e.clientY;

      const rect = this.canvas.getBoundingClientRect();
      const canvasScaleX = this.canvas.width / Math.max(1, rect.width);
      const canvasScaleY = this.canvas.height / Math.max(1, rect.height);
      const worldPerPx = 1 / this._getPixelsPerMeter(this.canvas.width);

      this.viewX = Math.max(
        -WORLD_BOUND,
        Math.min(WORLD_BOUND, this.viewX - dx * canvasScaleX * worldPerPx)
      );
      this.viewZ = Math.max(
        -WORLD_BOUND,
        Math.min(WORLD_BOUND, this.viewZ - dy * canvasScaleY * worldPerPx)
      );

      if (this._lastState && this.activeTab === 'map') {
        this._drawMap(this._lastState);
      }
    });

    const stopDrag = () => {
      if (!this._dragging) return;
      this._dragging = false;
      if (this.canvas) this.canvas.classList.remove('dragging');
    };
    window.addEventListener('mouseup', stopDrag);
    this.canvas.addEventListener('mouseleave', () => {
      if (!this._dragging) return;
      this._dragging = false;
      this.canvas.classList.remove('dragging');
    });

    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.isOpen) return;
        e.preventDefault();
        const step = e.deltaY < 0 ? 0.18 : -0.18;
        this._adjustZoom(step);
      },
      { passive: false }
    );

    this.canvas.addEventListener('click', (e) => {
      if (this._dragMoved) {
        this._dragMoved = false;
        return;
      }
      this._handleCanvasClick(e);
    });
  }

  _getPixelsPerMeter(size) {
    return (size / (WORLD_SIZE * 0.92)) * this.zoom;
  }

  _adjustZoom(delta) {
    this.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round((this.zoom + delta) * 100) / 100));
    this._syncZoomLabel();
    if (this._lastState && this.activeTab === 'map') {
      this._drawMap(this._lastState);
    }
  }

  _syncZoomLabel() {
    if (this.zoomLabel) {
      this.zoomLabel.textContent = `${this.zoom.toFixed(1)}x`;
    }
  }

  centerOnPlayer() {
    if (this._lastState && this._lastState.playerPos) {
      this.viewX = this._lastState.playerPos.x;
      this.viewZ = this._lastState.playerPos.z;
    } else {
      this.viewX = 0;
      this.viewZ = 32;
    }
    this.zoom = Math.max(this.zoom, DEFAULT_ZOOM);
    this._syncZoomLabel();
    if (this._lastState && this.activeTab === 'map') {
      this._drawMap(this._lastState);
    }
  }

  _switchTab(tab) {
    this.activeTab = tab;
    if (this.tabMapBtn) this.tabMapBtn.classList.toggle('active', tab === 'map');
    if (this.tabBestiaryBtn) this.tabBestiaryBtn.classList.toggle('active', tab === 'bestiary');
    if (this.mapPane) this.mapPane.classList.toggle('hidden', tab !== 'map');
    if (this.bestiaryPane) this.bestiaryPane.classList.toggle('hidden', tab !== 'bestiary');
    if (this._lastState) {
      if (tab === 'map') this._drawMap(this._lastState);
      else this._renderBestiary(this._lastState);
    }
  }

  open(state) {
    this.isOpen = true;
    this._lastState = state;
    // Automatically center on player's live world position whenever opened!
    this.zoom = DEFAULT_ZOOM;
    if (state && state.playerPos) {
      this.viewX = state.playerPos.x;
      this.viewZ = state.playerPos.z;
    } else {
      this.viewX = 0;
      this.viewZ = 32;
    }
    this._syncZoomLabel();
    this._renderHeaderStats(state);
    this._renderFastTravelList(state);
    this._switchTab(this.activeTab);
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this._dragging = false;
    if (this.canvas) this.canvas.classList.remove('dragging');
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this.onClose) this.onClose();
  }

  triggerDissolve(onMidpoint) {
    if (!this.dissolveEl) {
      if (onMidpoint) onMidpoint();
      return;
    }
    this.dissolveEl.classList.add('active');
    setTimeout(() => {
      if (onMidpoint) onMidpoint();
      setTimeout(() => {
        this.dissolveEl.classList.remove('active');
      }, 240);
    }, 240);
  }

  _worldToCanvas(wx, wz, size) {
    const scale = this._getPixelsPerMeter(size);
    return {
      x: size * 0.5 + (wx - this.viewX) * scale,
      y: size * 0.5 + (wz - this.viewZ) * scale,
      scale,
    };
  }

  _renderHeaderStats(state) {
    if (!this.statsEl) return;
    const regionalSlain = REGIONAL_BOSS_IDS.filter((id) => state.slainBossIds.has(id)).length;
    const totalSlain =
      ALL_BOSS_IDS.filter((id) => state.slainBossIds.has(id)).length +
      (state.sovereignDefeated && !state.slainBossIds.has('sovereign') ? 1 : 0);
    const sealStatus = state.sovereignDefeated
      ? 'SOVEREIGN VANQUISHED'
      : regionalSlain >= 4
        ? 'SEAL BROKEN · SUMMON READY'
        : `SEALED (${regionalSlain}/4)`;
    const cycleLabel = state.ngPlusCycle > 0 ? `NG+${state.ngPlusCycle}` : 'NG';
    const chestsOpened = state.inventory ? state.inventory.state.openedChests.length : 0;

    this.statsEl.innerHTML = `
      <div class="res-pill">BOSSES SLAIN <span>${Math.min(10, totalSlain)}/10</span></div>
      <div class="res-pill gold">FINAL SEAL <span>${sealStatus}</span></div>
      <div class="res-pill">CHESTS <span>${chestsOpened}/7</span></div>
      <div class="res-pill crimson">CYCLE <span>${cycleLabel}</span></div>
    `;
  }

  _renderFastTravelList(state) {
    if (!this.fastTravelListEl) return;
    this.fastTravelListEl.innerHTML = '';
    const inBossFight = Boolean(state.inBossCombat);

    FAST_TRAVEL_NODES.forEach((node) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wm-ft-btn';
      btn.disabled = inBossFight;
      btn.innerHTML = `
        <span class="wm-ft-name">${node.name}</span>
        <span class="wm-ft-tag">${inBossFight ? 'IN COMBAT' : 'FAST TRAVEL'}</span>
      `;
      btn.addEventListener('click', () => {
        if (inBossFight || !this.onFastTravel) return;
        this.close();
        this.triggerDissolve(() => this.onFastTravel(node));
      });
      this.fastTravelListEl.appendChild(btn);
    });
  }

  _handleCanvasClick(e) {
    if (!this._lastState || this._lastState.inBossCombat || !this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
    const cy = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
    const size = this.canvas.width;

    for (const node of FAST_TRAVEL_NODES) {
      const pt = this._worldToCanvas(node.x, node.z, size);
      if (Math.hypot(cx - pt.x, cy - pt.y) <= 20) {
        this.close();
        if (this.onFastTravel) {
          this.triggerDissolve(() => this.onFastTravel(node));
        }
        return;
      }
    }
  }

  _drawMap(state) {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const size = this.canvas.width;
    const scale = this._getPixelsPerMeter(size);

    ctx.save();
    ctx.fillStyle = '#ece5d6';
    ctx.fillRect(0, 0, size, size);

    // 1. 5 Color-Coded Biome Watercolor Washes
    const drawMapBiome = (wx, wz, rMeters, rgba) => {
      const pt = this._worldToCanvas(wx, wz, size);
      const rad = rMeters * scale;
      const g = ctx.createRadialGradient(pt.x, pt.y, 6, pt.x, pt.y, rad);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
      ctx.fill();
    };
    drawMapBiome(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z, 1100, 'rgba(130, 198, 116, 0.36)');
    drawMapBiome(BROKEN_HUT_POS.x, BROKEN_HUT_POS.z, 520, 'rgba(60, 174, 88, 0.42)');
    drawMapBiome(WORLD_LANDMARKS.bambooGrove.x, WORLD_LANDMARKS.bambooGrove.z, 1850, 'rgba(54, 174, 92, 0.36)');
    drawMapBiome(WORLD_LANDMARKS.bossArena.x, WORLD_LANDMARKS.bossArena.z, 1950, 'rgba(224, 84, 58, 0.3)');
    drawMapBiome(WORLD_LANDMARKS.mountainSummit.x, WORLD_LANDMARKS.mountainSummit.z, 1800, 'rgba(228, 190, 56, 0.34)');
    drawMapBiome(WORLD_LANDMARKS.shadowGorge.x, WORLD_LANDMARKS.shadowGorge.z, 1650, 'rgba(128, 102, 224, 0.32)');

    // 2. World-Anchored Cartography Grid (10000x10000 realm — pans & zooms smoothly 1x-8x!)
    ctx.strokeStyle = 'rgba(24, 28, 36, 0.08)';
    ctx.lineWidth = 1;
    for (let g = -4800; g <= 4800; g += 600) {
      const px = this._worldToCanvas(g, 0, size).x;
      const py = this._worldToCanvas(0, g, size).y;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, size);
      ctx.moveTo(0, py);
      ctx.lineTo(size, py);
      ctx.stroke();
    }

    // 3. Realm Perimeter Border
    const tl = this._worldToCanvas(-WORLD_BOUND, -WORLD_BOUND, size);
    ctx.strokeStyle = 'rgba(24, 28, 36, 0.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.strokeRect(tl.x, tl.y, WORLD_BOUND * 2 * scale, WORLD_BOUND * 2 * scale);
    ctx.setLineDash([]);

    // 4. High-Contrast Bright Sandy Forkroads & Highways across 10000x10000
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    WORLD_ROADS.forEach((road) => {
      ctx.beginPath();
      road.points.forEach(([rx, rz], idx) => {
        const pt = this._worldToCanvas(rx, rz, size);
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.strokeStyle = 'rgba(144, 114, 72, 0.85)';
      ctx.lineWidth = Math.max(4.4, road.width * 1.4 * scale);
      ctx.stroke();
      ctx.strokeStyle = '#e6d2aa';
      ctx.lineWidth = Math.max(2.6, road.width * 0.9 * scale);
      ctx.stroke();
    });

    // Broken Bamboo Hut Origin Marker
    const hutPt = this._worldToCanvas(BROKEN_HUT_POS.x, BROKEN_HUT_POS.z, size);
    ctx.fillStyle = '#2e8c52';
    ctx.strokeStyle = '#181a22';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hutPt.x, hutPt.y, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 4.5. Stepped Climbable Cliff Plateaus
    ctx.fillStyle = 'rgba(92, 84, 72, 0.24)';
    ctx.strokeStyle = 'rgba(54, 50, 46, 0.5)';
    ctx.lineWidth = 1.6;
    CLIMBABLE_PLATEAUS.forEach((p) => {
      const pt = this._worldToCanvas(p.x, p.z, size);
      const pr = p.radius * scale;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // 5. Winding Jade River & 3 Scenic Reflection Lakes across 640x640 map
    ctx.fillStyle = 'rgba(42, 128, 148, 0.82)';
    BIOME_LAKES.forEach((lk) => {
      const lp = this._worldToCanvas(lk.x, lk.z, size);
      const lr = lk.radius * scale;
      ctx.beginPath();
      ctx.arc(lp.x, lp.y, lr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 252, 240, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    ctx.strokeStyle = 'rgba(42, 118, 138, 0.82)';
    ctx.lineWidth = Math.max(10, 18.4 * scale);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let wx = -4960; wx <= 4960; wx += 80) {
      const pt = this._worldToCanvas(wx, getRiverCenterZ(wx), size);
      if (wx === -4960) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.stroke();

    // 6. Arched Bridges
    ctx.strokeStyle = '#a6242a';
    ctx.lineWidth = Math.max(5, 6.2 * scale);
    BRIDGES.forEach((b) => {
      const p1 = this._worldToCanvas(b.x, b.zCenter - b.halfLength, size);
      const p2 = this._worldToCanvas(b.x, b.zCenter + b.halfLength, size);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });

    // 7. Unopened Treasure Chests
    (state.chests || []).forEach((c) => {
      if (c.opened) return;
      const pt = this._worldToCanvas(c.def.x, c.def.z, size);
      ctx.fillStyle = '#e0a528';
      ctx.fillRect(pt.x - 4.5, pt.y - 4.5, 9, 9);
      ctx.strokeStyle = '#14171e';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(pt.x - 4.5, pt.y - 4.5, 9, 9);
    });

    // 8. All 32 Roaming Enemies (color-coded by biome archetype)
    (state.roamingEnemies || []).forEach((e) => {
      if (e.isDead) return;
      const pt = this._worldToCanvas(e.position.x, e.position.z, size);
      const isElite = e.archetype === 'brute' || e.archetype === 'ronin' || e.archetype === 'naginata';
      ctx.fillStyle = (e.cfg && e.cfg.mapDotColor) || '#1d222c';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, isElite ? 4.4 : 3.4, 0, Math.PI * 2);
      ctx.fill();
      if (e.archetype === 'kunai' || e.archetype === 'brute') {
        ctx.strokeStyle = e.archetype === 'kunai' ? '#c89eff' : '#ffd25a';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    });

    // 8.4. M23: Three Colossal 3-Tiered Faction Citadel Rectangular Footprints (240m x 320m)
    FACTION_STRONGHOLDS.forEach((s) => {
      const sp = this._worldToCanvas(s.x, s.z, size);
      const sw = (s.halfW || 120) * 2 * scale;
      const sd = (s.halfD || 160) * 2 * scale;
      ctx.fillStyle = s.fillColor;
      ctx.strokeStyle = s.mapColor;
      ctx.lineWidth = 2.4;
      ctx.fillRect(sp.x - sw * 0.5, sp.y - sd * 0.5, sw, sd);
      ctx.strokeRect(sp.x - sw * 0.5, sp.y - sd * 0.5, sw, sd);

      // Castle battlement emblem at stronghold center
      ctx.fillStyle = s.mapColor;
      ctx.strokeStyle = '#12141a';
      ctx.lineWidth = 1.6;
      ctx.fillRect(sp.x - 8, sp.y - 6, 16, 12);
      ctx.strokeRect(sp.x - 8, sp.y - 6, 16, 12);
    });

    // 8.5. Monumental Rectangular Murim Safe-Zone Villages (184m x 156m!)
    VILLAGES.forEach((v) => {
      const vp = this._worldToCanvas(v.x, v.z, size);
      const vw = (v.halfW || 92) * 2 * scale;
      const vd = (v.halfD || 78) * 2 * scale;
      ctx.fillStyle = 'rgba(230, 165, 58, 0.24)';
      ctx.strokeStyle = '#e59d2c';
      ctx.lineWidth = 1.6;
      ctx.fillRect(vp.x - vw * 0.5, vp.y - vd * 0.5, vw, vd);
      ctx.strokeRect(vp.x - vw * 0.5, vp.y - vd * 0.5, vw, vd);
      ctx.fillStyle = '#e59d2c';
      ctx.strokeStyle = '#14171e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(vp.x, vp.y - 8);
      ctx.lineTo(vp.x + 8, vp.y - 1);
      ctx.lineTo(vp.x + 6, vp.y + 7);
      ctx.lineTo(vp.x - 6, vp.y + 7);
      ctx.lineTo(vp.x - 8, vp.y - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // 8.7. M25 Active Dynamic World Event Pulsing Beacon
    if (state.activeEvent && state.activeEvent.pos) {
      const ep = this._worldToCanvas(state.activeEvent.pos.x, state.activeEvent.pos.z, size);
      ctx.fillStyle = 'rgba(245, 72, 58, 0.25)';
      ctx.strokeStyle = '#ff3842';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8c84a';
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = 'bold 11px Cinzel, serif';
      ctx.fillStyle = '#8e141a';
      ctx.textAlign = 'center';
      ctx.fillText(`★ ${state.activeEvent.title.toUpperCase()}`, ep.x, ep.y - 19);
    }

    // 9. Fast-Travel Shrine & Landmark Nodes
    FAST_TRAVEL_NODES.forEach((n) => {
      const pt = this._worldToCanvas(n.x, n.z, size);
      ctx.fillStyle = n.id === 'sealAltar' ? '#d9262e' : '#c89228';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#14171e';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#14171e';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.name.toUpperCase(), pt.x, pt.y + 18);
    });

    // 10. Boss Markers
    (state.bosses || []).forEach((b) => {
      if (b.bossId === 'sovereign' && REGIONAL_BOSS_IDS.some((id) => !state.slainBossIds.has(id))) {
        return;
      }
      const pt = this._worldToCanvas(b.bossConfig.arenaCenter.x, b.bossConfig.arenaCenter.z, size);
      ctx.strokeStyle = b.isDead ? 'rgba(40,44,52,0.35)' : '#c82028';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(12, (b.bossConfig.arenaRadius || 16) * scale * 0.7), 0, Math.PI * 2);
      ctx.stroke();

      if (!b.isDead) {
        ctx.fillStyle = '#c82028';
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4.5, -4.5, 9, 9);
        ctx.restore();
      }
    });

    // 11. Player Position & Facing Arrow with Gold Halo
    if (state.playerPos) {
      const pp = this._worldToCanvas(state.playerPos.x, state.playerPos.z, size);
      ctx.strokeStyle = 'rgba(214, 156, 40, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, 13, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(pp.x, pp.y);
      ctx.rotate(-(state.playerYaw || 0) + Math.PI);
      ctx.fillStyle = '#0c0e14';
      ctx.strokeStyle = '#faf6ee';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -10.5);
      ctx.lineTo(-6.8, 7.2);
      ctx.lineTo(0, 3.6);
      ctx.lineTo(6.8, 7.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 12. Subtle Compass Rose & Player Coordinate Stamp (fixed in screen corners)
    ctx.fillStyle = 'rgba(14, 17, 24, 0.8)';
    ctx.fillRect(10, size - 28, 126, 20);
    ctx.fillStyle = '#f4ead6';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'left';
    const px = state.playerPos ? Math.round(state.playerPos.x) : 0;
    const pz = state.playerPos ? Math.round(state.playerPos.z) : 32;
    ctx.fillText(`POS: ${px}, ${pz}`, 18, size - 15);

    ctx.fillStyle = '#c9262e';
    ctx.font = 'bold 14px serif';
    ctx.textAlign = 'center';
    ctx.fillText('北', size - 22, 24);

    ctx.restore();
  }

  _renderBestiary(state) {
    if (!this.bestiaryGridEl) return;
    const kills = state.killCounts || {};
    this.bestiaryGridEl.innerHTML = '';

    const filtered = BESTIARY_ENTRIES.filter((entry) => {
      if (this.bestiaryFilter === 'all') return true;
      return entry.family === this.bestiaryFilter;
    });

    filtered.forEach((entry) => {
      const count = kills[entry.id] || 0;
      const card = document.createElement('div');
      card.className = `bestiary-card${entry.category === 'FINAL BOSS' || entry.category === 'MYTHICAL BOSS' ? ' final' : ''}`;
      card.innerHTML = `
        <div class="bestiary-head">
          <span class="talisman-seal">${entry.seal}</span>
          <div class="bestiary-titles">
            <div class="bestiary-name">${entry.name}</div>
            <div class="bestiary-meta">${entry.category} &middot; ${entry.region}</div>
          </div>
          <span class="bestiary-kills">SLAIN: ${count}</span>
        </div>
        <div class="bestiary-lore">${entry.lore}</div>
        <div class="bestiary-tactics"><b>COUNTER TACTICS:</b> ${entry.tactics}</div>
      `;
      this.bestiaryGridEl.appendChild(card);
    });
  }
}
