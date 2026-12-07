import {
  WORLD_SIZE,
  WORLD_BOUND,
  BIOME_LAKES,
  CLIMBABLE_PLATEAUS,
  BRIDGES,
  SEAL_ALTAR_POS,
  getRiverCenterZ,
} from '../world/OpenWorld.js';
import { REGIONAL_BOSS_IDS } from '../combat/BossRoster.js';

const FAST_TRAVEL_NODES = [
  { id: 'shrine', name: 'Sakura Sanctuary Shrine', x: 0, z: 32, alwaysOpen: true },
  {
    id: 'sealAltar',
    name: 'Ancient Ink Seal Altar',
    x: SEAL_ALTAR_POS.x,
    z: SEAL_ALTAR_POS.z + 5.5,
    alwaysOpen: true,
  },
  { id: 'bossArena', name: 'Crimson Maple Ruins', x: 0, z: -132, bossId: 'kurogane' },
  { id: 'bambooGrove', name: 'Emerald Bamboo Sea', x: 124, z: 28, bossId: 'vermilion' },
  { id: 'mountainSummit', name: 'Golden Ginkgo Summit', x: -128, z: -32, bossId: 'zenko' },
  { id: 'shadowGorge', name: 'Indigo Wisteria Gorge', x: -94, z: 74, bossId: 'kageyama' },
];

const BESTIARY_ENTRIES = [
  {
    id: 'kurogane',
    category: 'BOSS',
    seal: '黒鉄',
    name: 'KUROGANE, THE RAIN-FORGED',
    region: 'Crimson Maple Ruins (North)',
    lore: 'Once guardian of the northern courtyard, his oversized odachi drinks endless rain and crimson ash.',
    tactics:
      'Blue Flash: Spinning Brutal Dash (Ghoststep with RMB tap). Red Flash: Overhead Killer Cleave (Perfect Dodge with Space).',
  },
  {
    id: 'vermilion',
    category: 'BOSS',
    seal: '紅蓮',
    name: 'LADY VERMILION, LOTUS SPEARMAN',
    region: 'Emerald Bamboo Sea (East)',
    lore: 'Mistress of the sunlit jade bamboo wind who dances out of reach before skewering foes from mid-range.',
    tactics:
      'Blue Flash: Piercing Lotus Thrust (Ghoststep behind her). Red Flash: Leaping Crimson Dive (Perfect Dodge to punish).',
  },
  {
    id: 'zenko',
    category: 'BOSS',
    seal: '禅剛',
    name: 'MASTER ZENKŌ, MOUNTAIN HERMIT',
    region: 'Golden Ginkgo Summit (West Peak)',
    lore: 'An unyielding ascetic whose iron bo-staff splits alpine stone beneath swirling golden ginkgo leaves.',
    tactics:
      'Blue Flash: Twin Staff Whirl (Ghoststep for heavy posture break). Red Flash: Seismic Ground Slam (Perfect Dodge the shockwave).',
  },
  {
    id: 'kageyama',
    category: 'BOSS',
    seal: '影山',
    name: 'KAGEYAMA, MIRAGE ASSASSIN',
    region: 'Indigo Wisteria Gorge (South-West)',
    lore: 'A phantom blade of the twilight gorge who blinks laterally in ink smoke with twin shadow sickles.',
    tactics:
      'Blue Flash: Cross-Sickle Ambush (Ghoststep immediately). Red Flash: Mirage Hook Rend (Perfect Dodge on the crimson glint).',
  },
  {
    id: 'sovereign',
    category: 'FINAL BOSS',
    seal: '墨帝',
    name: 'SOVEREIGN OF THE UNWRITTEN SCROLL',
    region: 'Ancient Ink Seal Altar (Break all 4 Regional Seals)',
    lore: 'The immortal ink-emperor sealed beyond the four corners of the realm, wielding a celestial Brush-Glaive across 3 phases.',
    tactics:
      'Phase 1-3: Ghoststep his Blue Flash Calligraphy Dash; Perfect Dodge his Red Flash Imperial Cleave & Phase 3 Cataclysm chains.',
  },
  {
    id: 'ashigaru',
    category: 'ROAMING',
    seal: '足軽',
    name: 'INK ASHIGARU SWORDSMAN',
    region: 'Roads & Sakura Outskirts',
    lore: 'Restless ink-forged patrolmen marching the pilgrimage roads between shrine and ruins.',
    tactics: 'Deflect their 2-hit katana combos and Ghoststep their telegraphed Blue Flash lunge.',
  },
  {
    id: 'wolf',
    category: 'ROAMING',
    seal: '影狼',
    name: 'SHADOW INK WOLF',
    region: 'Bamboo Sea & Gorge Trails',
    lore: 'Fast quadruped beasts woven from spilled ink with crimson slit eyes that circle and flank in packs.',
    tactics: 'Watch for their Blue Flash flanking pounce; fast Twin Blades or Sickles stagger them rapidly.',
  },
  {
    id: 'ronin',
    category: 'ROAMING',
    seal: '浪人',
    name: 'BAMBOO RONIN GUARDIAN',
    region: 'Bridges & Emerald Bamboo Sea',
    lore: 'Armored wide-hat elites stationed at key crossings with sweeping odachi cleaves.',
    tactics: 'Evade their Red Flash heavy sweep with a Perfect Dodge, then counter-strike while staggered.',
  },
  {
    id: 'naginata',
    category: 'ROAMING',
    seal: '薙刀',
    name: 'CRIMSON NAGINATA SENTINEL',
    region: 'Crimson Maple Ruins',
    lore: 'Tall lacquered temple sentinels guarding the scarlet maple approaches with long crescent polearms.',
    tactics:
      'Ghoststep their long-reach Blue Flash thrust (RMB tap) and close inside their sweeping polearm arc.',
  },
  {
    id: 'kunai',
    category: 'ROAMING',
    seal: '苦無',
    name: 'WISTERIA KUNAI ASSASSIN',
    region: 'Indigo Wisteria Gorge',
    lore: 'Agile hooded shinobi who vault backward in violet smoke while hurling glowing ink-kunai daggers.',
    tactics:
      'Tap RMB right before impact to deflect glowing kunai back into them for massive posture damage, or Shadow-Blink (C) behind them.',
  },
  {
    id: 'brute',
    category: 'ROAMING',
    seal: '金棒',
    name: 'GINKGO STONE-FIST BRUTE',
    region: 'Golden Ginkgo & Pine Summit',
    lore: 'Hulking armored mountain guardians wielding heavy studded iron kanabo clubs that fracture stone.',
    tactics:
      'Respect their hyper-armor and Perfect Dodge (Space) their Red Flash ground-slam shockwave before punishing their recovery.',
  },
];

const MIN_ZOOM = 1.0;
const MAX_ZOOM = 2.8;
const DEFAULT_ZOOM = 1.35;

export class WorldMapUI {
  constructor({ onFastTravel, onClose }) {
    this.onFastTravel = onFastTravel;
    this.onClose = onClose;

    this.overlay = document.getElementById('worldmap-overlay');
    this.canvas = document.getElementById('worldmap-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.closeBtn = document.getElementById('wm-close-btn');
    this.tabMapBtn = document.getElementById('wm-tab-map');
    this.tabBestiaryBtn = document.getElementById('wm-tab-bestiary');
    this.mapPane = document.getElementById('wm-pane-map');
    this.bestiaryPane = document.getElementById('wm-pane-bestiary');
    this.statsEl = document.getElementById('wm-stats-bar');
    this.fastTravelListEl = document.getElementById('wm-ft-list');
    this.bestiaryGridEl = document.getElementById('wm-bestiary-grid');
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
    if (this.centerBtn) {
      this.centerBtn.addEventListener('click', () => this.centerOnPlayer());
    }
    if (this.zoomOutBtn) {
      this.zoomOutBtn.addEventListener('click', () => this._adjustZoom(-0.25));
    }
    if (this.zoomInBtn) {
      this.zoomInBtn.addEventListener('click', () => this._adjustZoom(0.25));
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
    const sealStatus = state.sovereignDefeated
      ? 'SOVEREIGN VANQUISHED'
      : regionalSlain >= 4
        ? 'SEAL BROKEN · SUMMON READY'
        : `SEALED (${regionalSlain}/4)`;
    const cycleLabel = state.ngPlusCycle > 0 ? `NG+${state.ngPlusCycle}` : 'NG';
    const chestsOpened = state.inventory ? state.inventory.state.openedChests.length : 0;

    this.statsEl.innerHTML = `
      <div class="res-pill">BOSSES SLAIN <span>${regionalSlain}/4</span></div>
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
    drawMapBiome(0, 32, 98, 'rgba(255, 148, 196, 0.38)');
    drawMapBiome(152, 28, 142, 'rgba(54, 174, 96, 0.36)');
    drawMapBiome(0, -162, 144, 'rgba(224, 68, 48, 0.34)');
    drawMapBiome(-156, -42, 138, 'rgba(238, 192, 52, 0.38)');
    drawMapBiome(-124, 92, 136, 'rgba(136, 94, 228, 0.35)');

    // 2. World-Anchored Cartography Grid (640x640 realm — pans & zooms smoothly)
    ctx.strokeStyle = 'rgba(24, 28, 36, 0.08)';
    ctx.lineWidth = 1;
    for (let g = -300; g <= 300; g += 50) {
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

    // 4. Pilgrimage Roads
    ctx.strokeStyle = 'rgba(104, 96, 86, 0.42)';
    ctx.lineWidth = Math.max(3, 4.8 * scale);
    ctx.lineCap = 'round';
    const drawRoad = (x1, z1, x2, z2) => {
      const p1 = this._worldToCanvas(x1, z1, size);
      const p2 = this._worldToCanvas(x2, z2, size);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    };
    drawRoad(0, 44, 0, -162);
    drawRoad(0, 28, 152, 28);
    drawRoad(0, 42, -124, 92);
    drawRoad(-4, -36, -156, -42);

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
    for (let wx = -316; wx <= 316; wx += 8) {
      const pt = this._worldToCanvas(wx, getRiverCenterZ(wx), size);
      if (wx === -316) ctx.moveTo(pt.x, pt.y);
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

    BESTIARY_ENTRIES.forEach((entry) => {
      const count = kills[entry.id] || 0;
      const card = document.createElement('div');
      card.className = `bestiary-card${entry.category === 'FINAL BOSS' ? ' final' : ''}`;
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
