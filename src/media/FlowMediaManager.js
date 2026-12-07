import * as THREE from 'three';
import { getBiomeAt, isInVillageSafeZone, getFactionStrongholdAt } from '../world/OpenWorld.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || './';
const INTRO_VIDEO_URL = `${BASE}media/boss-intro.mp4`;

// Compile-time directory snapshot from vite.config.js (zero 404 probes for missing optional files!)
const DISCOVERED =
  typeof __INKBLADE_MEDIA_FILES__ !== 'undefined' && __INKBLADE_MEDIA_FILES__
    ? __INKBLADE_MEDIA_FILES__
    : {
        root: ['mountain-theme.mp3'],
        scenic: ['bamboo-theme.mp3'],
        battle: ['battle-theme-1.mp3'],
        bosses: ['boss-theme.mp3', 'boss-theme-2.mp3', 'boss-theme-3.mp3'],
      };

const FRIENDLY_TITLES = {
  'bamboo-theme.mp3': 'Ink & Bamboo Sanctuary',
  'mountain-theme.mp3': 'Mountain Trail Ostinato',
  'scenic-0.mp3': 'Flurry of Falling Blossoms',
  'scenic-1.mp3': 'Mist Over Jade Bamboo',
  'scenic-2.mp3': 'Wind Through Ginkgo Ridges',
  'scenic-3.mp3': 'Moonlight on Indigo Gorge',
  'scenic-4.mp3': 'Drifting Crimson Maple',
  'scenic-5.mp3': 'Wayfarer’s Dawn Pilgrimage',
  'scenic-6.mp3': 'Still Waters of Sakura Lake',
  'scenic-7.mp3': 'Lanterns of Blossom Creek',
  'scenic-8.mp3': 'White-Jade Pavilion (Orthodox Sky Citadel)',
  'scenic-9.mp3': 'Black-Iron Ravine (Unorthodox Stronghold)',
  'scenic-10.mp3': 'Nine-Nether Citadel (Heavenly Demon Castle)',
  'battle-theme-1.mp3': 'Bachi & Steel',
  'battle-0.mp3': 'Spray & Steel on the Crossing',
  'battle-1.mp3': 'Bachi & Steel',
  'battle-2.mp3': 'Blood-Qi Onslaught',
  'battle-3': 'Tempest of Twin Blades',
  'battle-3.mp3': 'Tempest of Twin Blades',
  'battle-4.mp3': 'Clash in the Bamboo Sea',
  'battle-5.mp3': 'Iron Drums of the Ravine',
  'battle-6.mp3': 'Shadow Step Ambush',
  'battle-7.mp3': 'Whirlwind of Eight Trigrams',
  'battle-8.mp3': 'Clash at the White-Jade Pavilion',
  'battle-9.mp3': 'Crimson Brawl of Black-Iron Ravine',
  'battle-10.mp3': 'Siege of the Nine-Nether Citadel',
  'boss-theme.mp3': 'Blade of the Iron Peak (Kurogane)',
  'boss-theme-2.mp3': 'Iron Titan March (Master Zenkō)',
  'boss-theme-3.mp3': 'Eclipse of the Sovereign (Final Boss)',
  'kurogane.mp3': 'Kurogane — Rain-Forged Blade',
  'vermilion.mp3': 'Lady Vermilion — Crimson Lotus',
  'zenko.mp3': 'Master Zenkō — Stone Hermit Peak',
  'kageyama.mp3': 'Kageyama — Phantom Shadow Gorge',
  'sovereign.mp3': 'Sovereign of the Unwritten Scroll',
  'sword-saint.mp3': 'Sword Saint Qingfeng — Sky Pavilion',
  'blood-warlord.mp3': 'Scarlet Cleaver Baoshan — Crimson Ravine',
  'phantom-courtesan.mp3': 'Lady Yuehua — Nine-Petal Mirage',
  'jade-dragon.mp3': 'Tianlong — Azure Jade Dragon',
  'heavenly-demon.mp3': 'Mo Tianxuan — Heavenly Demon Eclipse',
};

/**
 * M19: Pure-JS Binary ID3v2 (TIT2 / TT2) + ID3v1 Embedded MP3 Title Parser.
 * Extracts the real embedded Song Title directly from MP3 file bytes (zero external libs!).
 */
function decodeId3Text(bytes, encoding) {
  try {
    if (encoding === 1) {
      // UTF-16 with BOM
      if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
        return new TextDecoder('utf-16be').decode(bytes.subarray(2));
      }
      if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
        return new TextDecoder('utf-16le').decode(bytes.subarray(2));
      }
      return new TextDecoder('utf-16le').decode(bytes);
    }
    if (encoding === 2) {
      return new TextDecoder('utf-16be').decode(bytes);
    }
    if (encoding === 3) {
      return new TextDecoder('utf-8').decode(bytes);
    }
    // ISO-8859-1
    let out = '';
    for (let i = 0; i < bytes.length; i++) {
      if (bytes[i] === 0) break;
      out += String.fromCharCode(bytes[i]);
    }
    return out;
  } catch {
    return '';
  }
}

function parseMp3EmbeddedTitle(buffer) {
  if (!buffer || buffer.byteLength < 10) return null;
  const view = new Uint8Array(buffer);

  // 1. Check ID3v2 Header ('ID3')
  if (view[0] === 0x49 && view[1] === 0x44 && view[2] === 0x33) {
    const version = view[3];
    const flags = view[5];
    const tagSize =
      ((view[6] & 0x7f) << 21) |
      ((view[7] & 0x7f) << 14) |
      ((view[8] & 0x7f) << 7) |
      (view[9] & 0x7f);
    let offset = 10;
    // Skip optional extended header
    if ((flags & 0x40) !== 0 && offset + 4 <= view.length) {
      const extSize =
        version === 4
          ? ((view[offset] & 0x7f) << 21) |
            ((view[offset + 1] & 0x7f) << 14) |
            ((view[offset + 2] & 0x7f) << 7) |
            (view[offset + 3] & 0x7f)
          : (view[offset] << 24) |
            (view[offset + 1] << 16) |
            (view[offset + 2] << 8) |
            view[offset + 3];
      offset += extSize + (version === 3 ? 4 : 0);
    }

    const limit = Math.min(view.length, 10 + tagSize);
    while (offset + (version === 2 ? 6 : 10) <= limit) {
      if (view[offset] === 0) break;
      if (version === 2) {
        const frameId = String.fromCharCode(view[offset], view[offset + 1], view[offset + 2]);
        const size = (view[offset + 3] << 16) | (view[offset + 4] << 8) | view[offset + 5];
        offset += 6;
        if (size <= 0 || offset + size > limit) break;
        if (frameId === 'TT2') {
          const text = decodeId3Text(view.subarray(offset + 1, offset + size), view[offset])
            .replace(/\0/g, '')
            .trim();
          if (text) return text;
        }
        offset += size;
      } else {
        const frameId = String.fromCharCode(
          view[offset],
          view[offset + 1],
          view[offset + 2],
          view[offset + 3]
        );
        const size =
          version === 4
            ? ((view[offset + 4] & 0x7f) << 21) |
              ((view[offset + 5] & 0x7f) << 14) |
              ((view[offset + 6] & 0x7f) << 7) |
              (view[offset + 7] & 0x7f)
            : (view[offset + 4] << 24) |
              (view[offset + 5] << 16) |
              (view[offset + 6] << 8) |
              view[offset + 7];
        offset += 10;
        if (size <= 0 || offset + size > limit) break;
        if (frameId === 'TIT2') {
          const text = decodeId3Text(view.subarray(offset + 1, offset + size), view[offset])
            .replace(/\0/g, '')
            .trim();
          if (text) return text;
        }
        offset += size;
      }
    }
  }

  // 2. Fallback: Check trailing ID3v1 ('TAG' in last 128 bytes)
  if (view.length >= 128) {
    const start = view.length - 128;
    if (view[start] === 0x54 && view[start + 1] === 0x41 && view[start + 2] === 0x47) {
      const title = decodeId3Text(view.subarray(start + 3, start + 33), 0)
        .replace(/\0/g, '')
        .trim();
      if (title) return title;
    }
  }

  return null;
}

function formatTrackTitle(filename, groupLabel) {
  const lower = String(filename || '').toLowerCase();
  if (FRIENDLY_TITLES[filename]) return FRIENDLY_TITLES[filename];
  if (FRIENDLY_TITLES[lower]) return FRIENDLY_TITLES[lower];
  // Never show raw generic filenames like "scenic-0" or "battle-10"
  if (/^scenic[-_]\d+\.mp3$/i.test(filename)) return 'Wandering Ink & Bamboo';
  if (/^battle[-_]\d+\.mp3$/i.test(filename)) return 'Steel & Ink Skirmish';
  const stem = filename.replace(/\.mp3$/i, '').replace(/[-_]+/g, ' ');
  const titled = stem.replace(/\b\w/g, (ch) => ch.toUpperCase());
  return `${titled} (${groupLabel})`;
}

function buildSoundtrackRegistry() {
  const catalog = {};
  const scenicIds = [];
  const battleIds = [];
  const bossIds = [];

  const register = (id, relPath, category, filename, context) => {
    catalog[id] = {
      id,
      file: filename,
      relPath,
      url: `${BASE}media/${relPath}`,
      category,
      title: formatTrackTitle(filename, category),
      context,
    };
  };

  // 1. Scenic Pool: public/media/scenic/*.mp3 + graceful fallback to root mountain-theme.mp3 / bamboo-theme.mp3
  const scenicFiles = Array.isArray(DISCOVERED.scenic) ? DISCOVERED.scenic : [];
  const rootFiles = Array.isArray(DISCOVERED.root) ? DISCOVERED.root : [];
  scenicFiles.forEach((f) => {
    const id = `scenic:${f}`;
    register(id, `scenic/${f}`, 'Scenic', f, 'Scenic Exploration');
    scenicIds.push(id);
  });
  // Include root scenic fallbacks if not duplicated inside scenic/
  ['bamboo-theme.mp3', 'mountain-theme.mp3'].forEach((rf) => {
    if (rootFiles.includes(rf) && !scenicFiles.includes(rf)) {
      const id = `scenic:${rf}`;
      register(id, rf, 'Scenic', rf, 'Scenic Exploration');
      scenicIds.push(id);
    }
  });
  if (scenicIds.length === 0) {
    register('scenic:bamboo-theme.mp3', 'scenic/bamboo-theme.mp3', 'Scenic', 'bamboo-theme.mp3', 'Scenic');
    scenicIds.push('scenic:bamboo-theme.mp3');
  }

  // 2. Battle Pool: public/media/battle/*.mp3 + graceful fallback to root battle-theme-1.mp3
  const battleFiles = Array.isArray(DISCOVERED.battle) ? DISCOVERED.battle : [];
  battleFiles.forEach((f) => {
    const id = `battle:${f}`;
    register(id, `battle/${f}`, 'Battle', f, 'Roaming Skirmish');
    battleIds.push(id);
  });
  if (battleIds.length === 0 && rootFiles.includes('battle-theme-1.mp3')) {
    const id = 'battle:battle-theme-1.mp3';
    register(id, 'battle-theme-1.mp3', 'Battle', 'battle-theme-1.mp3', 'Roaming Skirmish');
    battleIds.push(id);
  }
  if (battleIds.length === 0) {
    battleIds.push(scenicIds[0]);
  }

  // 3. Boss Pool: public/media/bosses/*.mp3 + graceful fallback to root boss-theme*.mp3
  const bossFiles = Array.isArray(DISCOVERED.bosses) ? DISCOVERED.bosses : [];
  bossFiles.forEach((f) => {
    const id = `boss:${f}`;
    register(id, `bosses/${f}`, 'Boss', f, 'Boss Encounter');
    bossIds.push(id);
  });
  ['boss-theme.mp3', 'boss-theme-2.mp3', 'boss-theme-3.mp3'].forEach((bf) => {
    if (rootFiles.includes(bf) && !bossFiles.includes(bf)) {
      const id = `boss:${bf}`;
      register(id, bf, 'Boss', bf, 'Boss Encounter');
      bossIds.push(id);
    }
  });

  // Resolve per-boss dedicated themes (bosses/<bossId>.mp3 -> graceful fallback to existing boss/battle tracks!)
  const findBossTrack = (dedicatedFile, fallbackFiles) => {
    if (catalog[`boss:${dedicatedFile}`]) return `boss:${dedicatedFile}`;
    for (const fb of fallbackFiles) {
      if (catalog[`boss:${fb}`]) return `boss:${fb}`;
      if (catalog[`battle:${fb}`]) return `battle:${fb}`;
    }
    return bossIds[0] || battleIds[0] || scenicIds[0];
  };

  const bossTrackMap = {
    kurogane: findBossTrack('kurogane.mp3', ['boss-theme.mp3']),
    vermilion: findBossTrack('vermilion.mp3', ['battle-theme-1.mp3', 'boss-theme.mp3']),
    zenko: findBossTrack('zenko.mp3', ['boss-theme-2.mp3', 'boss-theme.mp3']),
    kageyama: findBossTrack('kageyama.mp3', ['battle-theme-1.mp3', 'boss-theme-2.mp3']),
    sovereign: findBossTrack('sovereign.mp3', ['boss-theme-3.mp3', 'boss-theme.mp3']),
    'sword-saint': findBossTrack('sword-saint.mp3', ['boss-theme.mp3', 'boss-theme-3.mp3']),
    'blood-warlord': findBossTrack('blood-warlord.mp3', ['boss-theme-2.mp3', 'boss-theme.mp3']),
    'phantom-courtesan': findBossTrack('phantom-courtesan.mp3', ['battle-theme-1.mp3', 'boss-theme-3.mp3']),
    'jade-dragon': findBossTrack('jade-dragon.mp3', ['boss-theme-3.mp3', 'boss-theme-2.mp3']),
    'heavenly-demon': findBossTrack('heavenly-demon.mp3', ['boss-theme-3.mp3', 'boss-theme.mp3']),
  };

  // Legacy short-key aliases so previously saved pinnedTrack values keep working seamlessly
  const legacyAliases = {
    bamboo: scenicIds.find((id) => id.includes('bamboo')) || scenicIds[0],
    mountain: scenicIds.find((id) => id.includes('mountain')) || scenicIds[scenicIds.length - 1],
    battle: battleIds[0],
    bossKurogane: bossTrackMap.kurogane,
    bossZenko: bossTrackMap.zenko,
    bossSovereign: bossTrackMap.sovereign,
  };

  return { catalog, scenicIds, battleIds, bossIds, bossTrackMap, legacyAliases };
}

const REGISTRY = buildSoundtrackRegistry();

export const SOUNDTRACK_CATALOG = REGISTRY.catalog;
export const SOUNDTRACK_IDS = Object.keys(SOUNDTRACK_CATALOG);

export class FlowMediaManager {
  constructor({ audioEngine, onTrackChange = null }) {
    this.audioEngine = audioEngine;
    this.onTrackChange = onTrackChange;
    this.onCatalogUpdated = null;
    this._id3Probed = new Set();

    this.hasIntroVideo = false;
    this.muted = false;
    this.phase = 1;
    this.musicMix = 0.55;

    // Dual-deck crossfade state (~1.2s smooth ramp)
    this._decks = [this._createDeck(0), this._createDeck(1)];
    this._activeDeckIdx = 0;
    this._crossfadeDuration = 1.2;
    this._crossfadeTimer = 0;
    this._fadeFromStartVol = 0;

    this.currentTrackId = null;
    this.pinnedTrackId = 'auto'; // 'auto' or any SOUNDTRACK_CATALOG key
    this._skirmishHoldTimer = 0;
    this._audioUnlocked = false;
    this._pendingTrackId = REGISTRY.scenicIds[0];

    // Non-repeating rotation indices & biome tracker
    this._activeScenicId = REGISTRY.scenicIds[0];
    this._activeBattleId = REGISTRY.battleIds[0];
    this._lastBiome = 'sakura';
    this._inSkirmish = false;

    // Intro state
    this.isIntroActive = false;
    this.isProceduralIntro = false;
    this.introTimer = 0;
    this.introDuration = 3.6;
    this._onIntroComplete = null;

    // DOM elements
    this.videoOverlay = document.getElementById('intro-video-overlay');
    this.videoEl = document.getElementById('intro-video');
    this.titleOverlay = document.getElementById('intro-title-overlay');
    this.skipBtn = document.getElementById('intro-skip-btn');

    this._onSkipKey = this._onSkipKey.bind(this);
    this._onSkipClick = () => this.skipIntro();
    this._onVideoEnded = () => this._finishIntro();
    this._onFirstGesture = this._onFirstGesture.bind(this);

    window.addEventListener('pointerdown', this._onFirstGesture, { passive: true });
    window.addEventListener('keydown', this._onFirstGesture, { passive: true });

    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', this._onSkipClick);
    }
    if (this.videoEl) {
      this.videoEl.addEventListener('ended', this._onVideoEnded);
    }
  }

  _createDeck(deckIdx) {
    const el = new Audio();
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;
    // Non-repeating Scenic / Battle auto-advance when a track finishes!
    el.addEventListener('ended', () => {
      if (this._activeDeckIdx !== deckIdx || this.pinnedTrackId !== 'auto') return;
      const meta = SOUNDTRACK_CATALOG[this.currentTrackId];
      if (!meta) return;
      if (meta.category === 'Scenic' && REGISTRY.scenicIds.length >= 2) {
        this._advanceScenicTrack();
        this.requestTrack(this._activeScenicId, { force: true });
      } else if (meta.category === 'Battle' && REGISTRY.battleIds.length >= 2) {
        this._advanceBattleTrack();
        this.requestTrack(this._activeBattleId, { force: true });
      }
    });
    return el;
  }

  _pickNonRepeating(pool, currentId) {
    if (!pool || pool.length === 0) return currentId;
    if (pool.length === 1) return pool[0];
    const candidates = pool.filter((id) => id !== currentId);
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx] || pool[0];
  }

  _advanceScenicTrack() {
    this._activeScenicId = this._pickNonRepeating(REGISTRY.scenicIds, this._activeScenicId);
    return this._activeScenicId;
  }

  _advanceBattleTrack() {
    this._activeBattleId = this._pickNonRepeating(REGISTRY.battleIds, this._activeBattleId);
    return this._activeBattleId;
  }

  getJukeboxGroups() {
    return [
      {
        label: 'SCENIC EXPLORATION (scenic/)',
        tracks: REGISTRY.scenicIds.map((id) => SOUNDTRACK_CATALOG[id]).filter(Boolean),
      },
      {
        label: 'SKIRMISH BATTLE (battle/)',
        tracks: REGISTRY.battleIds.map((id) => SOUNDTRACK_CATALOG[id]).filter(Boolean),
      },
      {
        label: 'BOSS THEMES (bosses/)',
        tracks: REGISTRY.bossIds.map((id) => SOUNDTRACK_CATALOG[id]).filter(Boolean),
      },
    ];
  }

  _onFirstGesture() {
    this._audioUnlocked = true;
    window.removeEventListener('pointerdown', this._onFirstGesture);
    window.removeEventListener('keydown', this._onFirstGesture);

    const activeDeck = this._decks[this._activeDeckIdx];
    if (this._pendingTrackId && (!this.currentTrackId || activeDeck.paused)) {
      this.requestTrack(this._pendingTrackId, { force: true });
    }
  }

  async _probeEmbeddedId3Title(trackId) {
    const meta = SOUNDTRACK_CATALOG[trackId];
    if (!meta || this._id3Probed.has(trackId)) return;
    this._id3Probed.add(trackId);
    try {
      // Request initial 64KB header bytes first for fast ID3v2 TIT2 extraction
      const res = await fetch(meta.url, { headers: { Range: 'bytes=0-65535' } });
      if (!res.ok) return;
      const buf = await res.arrayBuffer();
      const embedded = parseMp3EmbeddedTitle(buf);
      if (embedded && embedded.length >= 2) {
        meta.title = embedded;
        if (this.currentTrackId === trackId || this._pendingTrackId === trackId) {
          this._emitTrackChange();
        }
        if (this.onCatalogUpdated) {
          this.onCatalogUpdated(this.getJukeboxGroups());
        }
      }
    } catch {
      // Silently keep curated fallback title if Range/fetch fails
    }
  }

  async init() {
    // Queue initial Scenic sanctuary theme immediately (zero unnecessary 404 probes)
    this.hasIntroVideo = false;
    this.requestTrack(this._activeScenicId);
    // Lazily read real embedded ID3 titles for all discovered MP3 tracks so HUD & Jukebox show real titles!
    SOUNDTRACK_IDS.forEach((id) => {
      this._probeEmbeddedId3Title(id);
    });
  }

  _getTargetVolume() {
    if (this.muted) return 0;
    const phaseBoost = this.phase >= 2 ? 1.1 : 0.92;
    return Math.max(0, Math.min(1, this.musicMix * phaseBoost));
  }

  _emitTrackChange() {
    if (!this.onTrackChange) return;
    const id = this.currentTrackId || this._pendingTrackId || REGISTRY.scenicIds[0];
    const meta = SOUNDTRACK_CATALOG[id] || SOUNDTRACK_CATALOG[REGISTRY.scenicIds[0]];
    if (!meta) return;
    this.onTrackChange({
      trackId: meta.id,
      title: meta.title,
      category: meta.category,
      context: meta.context,
      pinnedTrackId: this.pinnedTrackId,
      isAuto: this.pinnedTrackId === 'auto',
    });
  }

  setPinnedTrack(trackIdOrAuto) {
    let resolved = trackIdOrAuto;
    if (resolved !== 'auto' && !SOUNDTRACK_CATALOG[resolved]) {
      resolved = REGISTRY.legacyAliases[resolved] || 'auto';
    }
    this.pinnedTrackId = resolved;
    if (this.pinnedTrackId !== 'auto') {
      this.requestTrack(this.pinnedTrackId);
    }
    this._emitTrackChange();
  }

  requestTrack(trackId, { force = false } = {}) {
    const resolvedId = SOUNDTRACK_CATALOG[trackId]
      ? trackId
      : REGISTRY.legacyAliases[trackId] || REGISTRY.scenicIds[0];
    const meta = SOUNDTRACK_CATALOG[resolvedId];
    if (!meta) return;
    this._pendingTrackId = resolvedId;

    const currentDeck = this._decks[this._activeDeckIdx];
    if (!force && this.currentTrackId === resolvedId && !currentDeck.paused) {
      return;
    }

    if (this.audioEngine && this.audioEngine.stopProceduralMusic) {
      this.audioEngine.stopProceduralMusic();
    }

    const prevDeck = this._decks[this._activeDeckIdx];
    const nextIdx = this._activeDeckIdx === 0 ? 1 : 0;
    const nextDeck = this._decks[nextIdx];

    // Non-looping on Auto Scenic/Battle pools with >= 2 tracks so tracks rotate naturally on completion!
    const shouldLoop =
      this.pinnedTrackId !== 'auto' ||
      meta.category === 'Boss' ||
      (meta.category === 'Scenic' && REGISTRY.scenicIds.length < 2) ||
      (meta.category === 'Battle' && REGISTRY.battleIds.length < 2);

    try {
      nextDeck.pause();
      nextDeck.src = meta.url;
      nextDeck.loop = shouldLoop;
      nextDeck.muted = this.muted;
      nextDeck.playbackRate = this.phase >= 2 && meta.category === 'Boss' ? 1.03 : 1.0;
      nextDeck.volume = prevDeck.paused ? this._getTargetVolume() : 0.001;

      const p = nextDeck.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Will resume cleanly on first user gesture
        });
      }

      this._fadeFromStartVol = prevDeck.paused ? 0 : prevDeck.volume;
      this._activeDeckIdx = nextIdx;
      this._crossfadeTimer = prevDeck.paused ? 0 : this._crossfadeDuration;
      this.currentTrackId = resolvedId;
      this._probeEmbeddedId3Title(resolvedId);
      this._emitTrackChange();
    } catch {
      // Never allow audio buffering errors to interrupt gameplay
    }
  }

  /**
   * Context-aware dynamic track selection + non-repeating biome/skirmish rotation + 1.2s crossfade.
   */
  update(dt, { appMode = 'title', engagedBoss = null, isRoamingAggro = false, playerPos = null } = {}) {
    // 1. Tick dual-deck crossfade ramp
    if (this._crossfadeTimer > 0) {
      this._crossfadeTimer = Math.max(0, this._crossfadeTimer - dt);
      const t = 1 - this._crossfadeTimer / this._crossfadeDuration;
      const eased = t * t * (3 - 2 * t);
      const inDeck = this._decks[this._activeDeckIdx];
      const outDeck = this._decks[this._activeDeckIdx === 0 ? 1 : 0];
      const targetVol = this._getTargetVolume();

      try {
        inDeck.volume = Math.max(0, Math.min(1, targetVol * eased));
        outDeck.volume = Math.max(0, Math.min(1, this._fadeFromStartVol * (1 - eased)));
        if (this._crossfadeTimer <= 0) {
          outDeck.pause();
          outDeck.volume = 0;
          inDeck.volume = targetVol;
        }
      } catch {
        // Ignore transient media errors
      }
    }

    // 2. Manual jukebox pin overrides auto routing
    if (this.pinnedTrackId !== 'auto') {
      if (this.currentTrackId !== this.pinnedTrackId) {
        this.requestTrack(this.pinnedTrackId);
      }
      return;
    }

    // 3. Roaming skirmish 2.5s hold timer + fresh Battle track rotation on each new skirmish
    if (isRoamingAggro) {
      if (!this._inSkirmish && this._skirmishHoldTimer <= 0) {
        this._advanceBattleTrack();
      }
      this._inSkirmish = true;
      this._skirmishHoldTimer = 2.5;
    } else if (this._skirmishHoldTimer > 0) {
      this._skirmishHoldTimer = Math.max(0, this._skirmishHoldTimer - dt);
      if (this._skirmishHoldTimer <= 0) {
        this._inSkirmish = false;
      }
    }

    // 4. Biome change -> advance to a non-repeating Scenic track!
    if (playerPos && appMode === 'playing') {
      const biome = getBiomeAt(playerPos.x, playerPos.z);
      if (biome !== this._lastBiome) {
        this._lastBiome = biome;
        if (REGISTRY.scenicIds.length >= 2) {
          this._advanceScenicTrack();
        }
      }
    }

    // 5. Priority-based dynamic track routing (Boss > Stronghold/Battle Skirmish > Village/Stronghold Scenic > Scenic Rotation)
    let desiredTrack = this._activeScenicId;
    const inVillage =
      playerPos && appMode === 'playing' ? isInVillageSafeZone(playerPos.x, playerPos.z) : null;
    const inStronghold =
      playerPos && appMode === 'playing' ? getFactionStrongholdAt(playerPos.x, playerPos.z) : null;
    if (appMode === 'title' || appMode === 'creator' || appMode === 'intro') {
      desiredTrack = REGISTRY.scenicIds[0];
    } else if (engagedBoss && !engagedBoss.isDead) {
      desiredTrack = REGISTRY.bossTrackMap[engagedBoss.bossId] || REGISTRY.bossTrackMap.kurogane;
    } else if (this._skirmishHoldTimer > 0) {
      const shBattleKey = inStronghold ? `battle:${inStronghold.battleTrack}` : null;
      desiredTrack =
        shBattleKey && SOUNDTRACK_CATALOG[shBattleKey] ? shBattleKey : this._activeBattleId;
    } else if (inStronghold && SOUNDTRACK_CATALOG[`scenic:${inStronghold.scenicTrack}`]) {
      desiredTrack = `scenic:${inStronghold.scenicTrack}`;
    } else if (inVillage && SOUNDTRACK_CATALOG['scenic:scenic-7.mp3']) {
      desiredTrack = 'scenic:scenic-7.mp3';
    } else {
      desiredTrack = this._activeScenicId;
    }

    if (desiredTrack !== this.currentTrackId) {
      this.requestTrack(desiredTrack);
    }
  }

  startIntro(onComplete) {
    this._onIntroComplete = onComplete;
    this.isIntroActive = true;
    this.introTimer = 0;

    window.addEventListener('keydown', this._onSkipKey);
    if (this.skipBtn) this.skipBtn.classList.remove('hidden');

    if (this.hasIntroVideo && this.videoEl && this.videoOverlay) {
      this.isProceduralIntro = false;
      this.videoEl.src = INTRO_VIDEO_URL;
      this.videoEl.currentTime = 0;
      this.videoEl.muted = true;
      this.videoOverlay.classList.remove('hidden');

      const playPromise = this.videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.videoOverlay.classList.add('hidden');
          this._startProceduralIntro();
        });
      }
    } else {
      this._startProceduralIntro();
    }
  }

  _startProceduralIntro() {
    this.isProceduralIntro = true;
    this.introTimer = 0;
    if (this.titleOverlay) {
      this.titleOverlay.classList.remove('hidden');
      this.titleOverlay.classList.add('visible');
    }
  }

  _onSkipKey(event) {
    if (!this.isIntroActive) return;
    if (event.code === 'Space' || event.code === 'Escape') {
      event.preventDefault();
      this.skipIntro();
    }
  }

  skipIntro() {
    if (!this.isIntroActive) return;
    this._finishIntro();
  }

  _finishIntro() {
    if (!this.isIntroActive) return;
    this.isIntroActive = false;
    this.isProceduralIntro = false;

    window.removeEventListener('keydown', this._onSkipKey);
    if (this.skipBtn) this.skipBtn.classList.add('hidden');
    if (this.videoOverlay) this.videoOverlay.classList.add('hidden');
    if (this.videoEl) {
      this.videoEl.pause();
      this.videoEl.currentTime = 0;
    }
    if (this.titleOverlay) {
      this.titleOverlay.classList.remove('visible');
      this.titleOverlay.classList.add('hidden');
    }

    this.startTheme();

    if (this._onIntroComplete) {
      const cb = this._onIntroComplete;
      this._onIntroComplete = null;
      cb();
    }
  }

  updateProceduralIntro(dt, camera, playerPos, bossPos) {
    if (!this.isIntroActive || !this.isProceduralIntro) return;

    this.introTimer += dt;
    const p = Math.min(1, this.introTimer / this.introDuration);
    const eased = p * p * (3 - 2 * p);
    const angle = THREE.MathUtils.lerp(-Math.PI * 0.72, 0.14, eased);
    const radius = THREE.MathUtils.lerp(9.8, 11.4, eased);
    const height = THREE.MathUtils.lerp(4.4, 3.1, eased);

    camera.position.set(
      playerPos.x + Math.sin(angle) * radius,
      playerPos.y + height,
      playerPos.z + Math.cos(angle) * radius
    );

    const lookTarget = new THREE.Vector3().lerpVectors(bossPos, playerPos, 0.65 + eased * 0.25);
    lookTarget.y = playerPos.y + THREE.MathUtils.lerp(1.65, 1.38, eased);
    camera.lookAt(lookTarget);

    if (this.introTimer >= this.introDuration) {
      this._finishIntro();
    }
  }

  startTheme() {
    const id =
      this.pinnedTrackId !== 'auto'
        ? this.pinnedTrackId
        : this._pendingTrackId || REGISTRY.scenicIds[0];
    this.requestTrack(id, { force: true });
  }

  setPhase(phase) {
    this.phase = phase >= 3 ? 3 : phase >= 2 ? 2 : 1;
    const activeDeck = this._decks[this._activeDeckIdx];
    const meta = SOUNDTRACK_CATALOG[this.currentTrackId];
    if (activeDeck && !activeDeck.paused) {
      if (this._crossfadeTimer <= 0) {
        activeDeck.volume = this._getTargetVolume();
      }
      activeDeck.playbackRate = this.phase >= 2 && meta && meta.category === 'Boss' ? 1.03 : 1.0;
    }
  }

  setMusicMix(level) {
    this.musicMix = Math.max(0, Math.min(1, level));
    if (this._crossfadeTimer <= 0) {
      const activeDeck = this._decks[this._activeDeckIdx];
      if (activeDeck) activeDeck.volume = this._getTargetVolume();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    this._decks.forEach((d) => {
      d.muted = this.muted;
    });
    if (this._crossfadeTimer <= 0) {
      const activeDeck = this._decks[this._activeDeckIdx];
      if (activeDeck) activeDeck.volume = this._getTargetVolume();
    }
  }
}
