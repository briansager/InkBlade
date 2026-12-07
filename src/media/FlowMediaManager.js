import * as THREE from 'three';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || './';
const INTRO_VIDEO_URL = `${BASE}media/boss-intro.mp4`;

export const SOUNDTRACK_CATALOG = {
  bamboo: {
    id: 'bamboo',
    file: 'bamboo-theme.mp3',
    url: `${BASE}media/bamboo-theme.mp3`,
    title: 'Ink & Bamboo Sanctuary',
    context: 'Title · Shrine · Bamboo Crossing',
  },
  mountain: {
    id: 'mountain',
    file: 'mountain-theme.mp3',
    url: `${BASE}media/mountain-theme.mp3`,
    title: 'Mountain Trail Ostinato',
    context: 'Open-World Exploration',
  },
  battle: {
    id: 'battle',
    file: 'battle-theme-1.mp3',
    url: `${BASE}media/battle-theme-1.mp3`,
    title: 'Bachi & Steel',
    context: 'Skirmishes · Lady Vermilion · Kageyama',
  },
  bossKurogane: {
    id: 'bossKurogane',
    file: 'boss-theme.mp3',
    url: `${BASE}media/boss-theme.mp3`,
    title: 'Blade of the Iron Peak',
    context: 'Kurogane, The Rain-Forged',
  },
  bossZenko: {
    id: 'bossZenko',
    file: 'boss-theme-2.mp3',
    url: `${BASE}media/boss-theme-2.mp3`,
    title: 'Iron Titan March',
    context: 'Master Zenkō, Mountain Hermit',
  },
  bossSovereign: {
    id: 'bossSovereign',
    file: 'boss-theme-3.mp3',
    url: `${BASE}media/boss-theme-3.mp3`,
    title: 'Eclipse of the Sovereign',
    context: 'Sovereign of the Unwritten Scroll',
  },
};

export const SOUNDTRACK_IDS = Object.keys(SOUNDTRACK_CATALOG);

const BOSS_TRACK_MAP = {
  kurogane: 'bossKurogane',
  zenko: 'bossZenko',
  sovereign: 'bossSovereign',
  vermilion: 'battle',
  kageyama: 'battle',
};

export class FlowMediaManager {
  constructor({ audioEngine, onTrackChange = null }) {
    this.audioEngine = audioEngine;
    this.onTrackChange = onTrackChange;

    this.hasIntroVideo = false;
    this.muted = false;
    this.phase = 1;
    this.musicMix = 0.55;

    // Dual-deck crossfade state (~1.2s smooth ramp)
    this._decks = [this._createDeck(), this._createDeck()];
    this._activeDeckIdx = 0;
    this._crossfadeDuration = 1.2;
    this._crossfadeTimer = 0;
    this._fadeFromStartVol = 0;
    this.currentTrackId = null;
    this.pinnedTrackId = 'auto'; // 'auto' or any SOUNDTRACK_IDS key
    this._skirmishHoldTimer = 0;
    this._audioUnlocked = false;
    this._pendingTrackId = 'bamboo';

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

  _createDeck() {
    const el = new Audio();
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;
    return el;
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

  async _probeAsset(url, expectedPrefix) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok) return false;
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      return ct.startsWith(expectedPrefix) || ct === 'application/octet-stream';
    } catch {
      return false;
    }
  }

  async init() {
    try {
      this.hasIntroVideo = await this._probeAsset(INTRO_VIDEO_URL, 'video/');
      // Queue Title Screen sanctuary track immediately (begins cleanly on first gesture if autoplay blocked)
      this.requestTrack('bamboo');
    } catch {
      this.hasIntroVideo = false;
    }
  }

  _getTargetVolume() {
    if (this.muted) return 0;
    const phaseBoost = this.phase >= 2 ? 1.1 : 0.92;
    return Math.max(0, Math.min(1, this.musicMix * phaseBoost));
  }

  _emitTrackChange() {
    if (!this.onTrackChange) return;
    const id = this.currentTrackId || this._pendingTrackId || 'bamboo';
    const meta = SOUNDTRACK_CATALOG[id] || SOUNDTRACK_CATALOG.bamboo;
    this.onTrackChange({
      trackId: meta.id,
      title: meta.title,
      context: meta.context,
      pinnedTrackId: this.pinnedTrackId,
      isAuto: this.pinnedTrackId === 'auto',
    });
  }

  setPinnedTrack(trackIdOrAuto) {
    if (trackIdOrAuto !== 'auto' && !SOUNDTRACK_CATALOG[trackIdOrAuto]) {
      this.pinnedTrackId = 'auto';
    } else {
      this.pinnedTrackId = trackIdOrAuto;
    }
    if (this.pinnedTrackId !== 'auto') {
      this.requestTrack(this.pinnedTrackId);
    }
    this._emitTrackChange();
  }

  requestTrack(trackId, { force = false } = {}) {
    const meta = SOUNDTRACK_CATALOG[trackId];
    if (!meta) return;
    this._pendingTrackId = trackId;

    const currentDeck = this._decks[this._activeDeckIdx];
    if (!force && this.currentTrackId === trackId && !currentDeck.paused) {
      return;
    }

    // Stop procedural fallback music once real MP3 soundtrack takes over
    if (this.audioEngine && this.audioEngine.stopProceduralMusic) {
      this.audioEngine.stopProceduralMusic();
    }

    const prevDeck = this._decks[this._activeDeckIdx];
    const nextIdx = this._activeDeckIdx === 0 ? 1 : 0;
    const nextDeck = this._decks[nextIdx];

    try {
      nextDeck.pause();
      nextDeck.src = meta.url;
      nextDeck.loop = true;
      nextDeck.muted = this.muted;
      nextDeck.playbackRate = this.phase >= 2 && trackId.startsWith('boss') ? 1.03 : 1.0;
      nextDeck.volume = prevDeck.paused ? this._getTargetVolume() : 0.001;

      const p = nextDeck.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Will resume automatically on first user gesture
        });
      }

      this._fadeFromStartVol = prevDeck.paused ? 0 : prevDeck.volume;
      this._activeDeckIdx = nextIdx;
      this._crossfadeTimer = prevDeck.paused ? 0 : this._crossfadeDuration;
      this.currentTrackId = trackId;
      this._emitTrackChange();
    } catch {
      // Never allow audio buffering errors to interrupt gameplay
    }
  }

  /**
   * Context-aware dynamic track selection + smooth 1.2s dual-deck crossfade tick.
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

    // 3. Roaming skirmish 2.5s cooldown so brief combat pauses don't flutter tracks
    if (isRoamingAggro) {
      this._skirmishHoldTimer = 2.5;
    } else if (this._skirmishHoldTimer > 0) {
      this._skirmishHoldTimer = Math.max(0, this._skirmishHoldTimer - dt);
    }

    // 4. Priority-based dynamic track selection
    let desiredTrack = 'bamboo';
    if (appMode === 'title' || appMode === 'creator' || appMode === 'intro') {
      desiredTrack = 'bamboo';
    } else if (engagedBoss && !engagedBoss.isDead) {
      desiredTrack = BOSS_TRACK_MAP[engagedBoss.bossId] || 'bossKurogane';
    } else if (this._skirmishHoldTimer > 0) {
      desiredTrack = 'battle';
    } else if (playerPos) {
      const distShrine = Math.hypot(playerPos.x - 0, playerPos.z - 32);
      const inBambooZone = playerPos.x > 40;
      desiredTrack = distShrine < 24 || inBambooZone ? 'bamboo' : 'mountain';
    } else {
      desiredTrack = 'mountain';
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
      Math.sin(angle) * radius,
      height,
      Math.cos(angle) * radius
    );

    const lookTarget = new THREE.Vector3().lerpVectors(bossPos, playerPos, eased * 0.45);
    lookTarget.y = THREE.MathUtils.lerp(1.65, 1.38, eased);
    camera.lookAt(lookTarget);

    if (this.introTimer >= this.introDuration) {
      this._finishIntro();
    }
  }

  startTheme() {
    const id = this.pinnedTrackId !== 'auto' ? this.pinnedTrackId : this._pendingTrackId || 'bamboo';
    this.requestTrack(id, { force: true });
  }

  setPhase(phase) {
    this.phase = phase >= 3 ? 3 : phase >= 2 ? 2 : 1;
    const activeDeck = this._decks[this._activeDeckIdx];
    if (activeDeck && !activeDeck.paused) {
      if (this._crossfadeTimer <= 0) {
        activeDeck.volume = this._getTargetVolume();
      }
      activeDeck.playbackRate =
        this.phase >= 2 && this.currentTrackId && this.currentTrackId.startsWith('boss')
          ? 1.03
          : 1.0;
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
