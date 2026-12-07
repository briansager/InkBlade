import * as THREE from 'three';

const INTRO_VIDEO_URL = './media/boss-intro.mp4';
const THEME_AUDIO_URL = './media/boss-theme.mp3';

export class FlowMediaManager {
  constructor({ audioEngine }) {
    this.audioEngine = audioEngine;

    this.hasIntroVideo = false;
    this.hasThemeAudio = false;
    this.themeEl = null;
    this.muted = false;
    this.phase = 1;
    this.musicMix = 0.55;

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

    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', this._onSkipClick);
    }
    if (this.videoEl) {
      this.videoEl.addEventListener('ended', this._onVideoEnded);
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
      const [hasVideo, hasAudio] = await Promise.all([
        this._probeAsset(INTRO_VIDEO_URL, 'video/'),
        this._probeAsset(THEME_AUDIO_URL, 'audio/'),
      ]);

      this.hasIntroVideo = hasVideo;
      this.hasThemeAudio = hasAudio;

      if (this.hasThemeAudio) {
        this.themeEl = new Audio(THEME_AUDIO_URL);
        this.themeEl.loop = true;
        this.themeEl.volume = 0.42;
        this.themeEl.muted = this.muted;
      }
    } catch {
      this.hasIntroVideo = false;
      this.hasThemeAudio = false;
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
      this.videoEl.muted = true; // Guarantee autoplay across browsers
      this.videoOverlay.classList.remove('hidden');

      const playPromise = this.videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Graceful fallback to procedural 3D sweep if autoplay is blocked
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

  /**
   * Drives the procedural 3D orbiting intro camera sweep when boss-intro.mp4 is absent.
   */
  updateProceduralIntro(dt, camera, playerPos, bossPos) {
    if (!this.isIntroActive || !this.isProceduralIntro) return;

    this.introTimer += dt;
    const p = Math.min(1, this.introTimer / this.introDuration);

    // Smooth ease-in-out orbit from behind Boss around the courtyard to behind Player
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
    if (this.hasThemeAudio && this.themeEl) {
      this.themeEl.muted = this.muted;
      this.themeEl.volume = this.phase >= 2 ? 0.58 : 0.42;
      const playPromise = this.themeEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Will start on first gesture if browser blocked autoplay
        });
      }
    } else if (this.audioEngine) {
      this.audioEngine.setMusicPhase(this.phase);
      this.audioEngine.startProceduralMusic();
    }
  }

  setPhase(phase) {
    this.phase = phase >= 2 ? 2 : 1;
    if (this.hasThemeAudio && this.themeEl) {
      this.themeEl.volume = this.phase >= 2 ? 0.62 : 0.42;
      this.themeEl.playbackRate = this.phase >= 2 ? 1.05 : 1.0;
    } else if (this.audioEngine) {
      this.audioEngine.setMusicPhase(this.phase);
    }
  }

  setMusicMix(level) {
    this.musicMix = Math.max(0, Math.min(1, level));
    if (this.themeEl) {
      const phaseBoost = this.phase >= 2 ? 1.15 : 0.85;
      this.themeEl.volume = Math.min(1, this.musicMix * phaseBoost);
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.themeEl) {
      this.themeEl.muted = muted;
    }
  }
}
