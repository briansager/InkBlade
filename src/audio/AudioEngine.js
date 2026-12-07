export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.rainGain = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;

    this.volumes = {
      master: 0.78,
      sfx: 0.85,
      music: 0.7,
    };

    // Procedural taiko percussion fallback state
    this._musicTimer = null;
    this._musicStep = 0;
    this._musicPhase = 1;
    this._musicActive = false;

    this._onFirstGesture = this._onFirstGesture.bind(this);
    window.addEventListener('pointerdown', this._onFirstGesture, { passive: true });
    window.addEventListener('keydown', this._onFirstGesture, { passive: true });
  }

  _onFirstGesture() {
    this.unlock();
  }

  unlock() {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : this.volumes.master;
    this.masterGain.connect(this.ctx.destination);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.volumes.sfx;
    this.sfxGain.connect(this.masterGain);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.volumes.music;
    this.musicGain.connect(this.masterGain);

    this.noiseBuffer = this._createNoiseBuffer(2.0);
    this._startAmbientRain();

    this.unlocked = true;
    window.removeEventListener('pointerdown', this._onFirstGesture);
    window.removeEventListener('keydown', this._onFirstGesture);
  }

  _createNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _startAmbientRain() {
    if (!this.ctx || !this.noiseBuffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1150;
    bandpass.Q.value = 0.55;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 2600;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.085;

    src.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(this.rainGain);
    this.rainGain.connect(this.musicGain);
    src.start();
  }

  setVolumes({ master, sfx, music } = {}) {
    if (typeof master === 'number') this.volumes.master = master;
    if (typeof sfx === 'number') this.volumes.sfx = sfx;
    if (typeof music === 'number') this.volumes.music = music;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volumes.master, now, 0.02);
      if (this.sfxGain) this.sfxGain.gain.setTargetAtTime(this.volumes.sfx, now, 0.02);
      if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.volumes.music, now, 0.02);
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volumes.master,
        this.ctx.currentTime,
        0.02
      );
    }
    return this.muted;
  }

  playWhoosh(heavy = false, weaponType = 'twinBlades') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.13;
    const wt = weaponType || 'twinBlades';

    // Select weapon-specific swing signature
    const isLightBlade = wt === 'twinBlades' || wt === 'shadowSickles';
    const isHeavyBlade = wt === 'odachi' || wt === 'glaive' || wt === 'blade';
    const isSpear = wt === 'lotusSpear' || wt === 'spear';
    const isStaff = wt === 'ironStaff' || wt === 'staff';

    const duration = isHeavyBlade
      ? heavy ? 0.36 : 0.25
      : isStaff
        ? heavy ? 0.28 : 0.19
        : isSpear
          ? heavy ? 0.26 : 0.17
          : heavy ? 0.24 : 0.14;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = isLightBlade ? 'highpass' : 'bandpass';

    if (isLightBlade) {
      // Razor-thin high-pass wind whistle (2200–4800 Hz)
      filter.Q.value = 1.6;
      filter.frequency.setValueAtTime((heavy ? 1850 : 2350) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 3600 : 4800) * jitter, now + duration * 0.42);
      filter.frequency.exponentialRampToValueAtTime(1400 * jitter, now + duration);
    } else if (isHeavyBlade) {
      // Deep booming air cleave (180–580 Hz)
      filter.Q.value = 1.8;
      filter.frequency.setValueAtTime((heavy ? 190 : 250) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 520 : 720) * jitter, now + duration * 0.46);
      filter.frequency.exponentialRampToValueAtTime(140 * jitter, now + duration);
    } else if (isSpear) {
      // Whipping polearm whoosh (820–2900 Hz)
      filter.Q.value = 3.2;
      filter.frequency.setValueAtTime((heavy ? 760 : 940) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 2400 : 2950) * jitter, now + duration * 0.4);
      filter.frequency.exponentialRampToValueAtTime(520 * jitter, now + duration);
    } else if (isStaff) {
      // Hollow bamboo/iron pole resonance (340–1020 Hz)
      filter.Q.value = 4.6;
      filter.frequency.setValueAtTime((heavy ? 340 : 420) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 880 : 1080) * jitter, now + duration * 0.42);
      filter.frequency.exponentialRampToValueAtTime(280 * jitter, now + duration);
    } else {
      filter.Q.value = heavy ? 2.4 : 3.2;
      filter.frequency.setValueAtTime((heavy ? 340 : 640) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 1280 : 2150) * jitter, now + duration * 0.45);
      filter.frequency.exponentialRampToValueAtTime(260 * jitter, now + duration);
    }

    const gain = this.ctx.createGain();
    const peakGain = isLightBlade ? (heavy ? 0.24 : 0.16) : heavy ? 0.36 : 0.24;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + duration * 0.26);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now, Math.random() * 0.8, duration + 0.02);

    // Secondary metallic groan for Odachi / Heavy Cleaves
    if (isHeavyBlade || heavy) {
      const groan = this.ctx.createOscillator();
      groan.type = 'triangle';
      groan.frequency.setValueAtTime((isHeavyBlade ? 102 : 128) * jitter, now);
      groan.frequency.exponentialRampToValueAtTime(52 * jitter, now + duration * 0.9);
      const gGain = this.ctx.createGain();
      gGain.gain.setValueAtTime(0.001, now);
      gGain.gain.linearRampToValueAtTime(isHeavyBlade ? 0.16 : 0.1, now + duration * 0.24);
      gGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      groan.connect(gGain);
      gGain.connect(this.sfxGain);
      groan.start(now);
      groan.stop(now + duration + 0.02);
    }

    // Hollow woody/iron pole crack accent for Iron Staff
    if (isStaff) {
      const crack = this.ctx.createOscillator();
      crack.type = 'sine';
      crack.frequency.setValueAtTime(255 * jitter, now + 0.02);
      crack.frequency.exponentialRampToValueAtTime(118 * jitter, now + 0.11);
      const cGain = this.ctx.createGain();
      cGain.gain.setValueAtTime(0.14, now + 0.02);
      cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      crack.connect(cGain);
      cGain.connect(this.sfxGain);
      crack.start(now + 0.02);
      crack.stop(now + 0.13);
    }
  }

  playSlashHit(heavy = false) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const jitter = 0.93 + Math.random() * 0.14;

    // 1. Deep sub-bass impact body punch
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime((heavy ? 148 : 192) * jitter, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 34 : 48, now + (heavy ? 0.22 : 0.13));

    const punchGain = this.ctx.createGain();
    punchGain.gain.setValueAtTime(heavy ? 0.62 : 0.42, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.24 : 0.14));

    osc.connect(punchGain);
    punchGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + (heavy ? 0.25 : 0.15));

    // 2. Crisp wet-slash high-mid blade cut transient
    const slashNoise = this.ctx.createBufferSource();
    slashNoise.buffer = this.noiseBuffer;

    const cutFilter = this.ctx.createBiquadFilter();
    cutFilter.type = 'bandpass';
    cutFilter.frequency.setValueAtTime((heavy ? 2400 : 3200) * jitter, now);
    cutFilter.frequency.exponentialRampToValueAtTime((heavy ? 950 : 1400) * jitter, now + (heavy ? 0.12 : 0.08));
    cutFilter.Q.value = 1.6;

    const cutGain = this.ctx.createGain();
    cutGain.gain.setValueAtTime(heavy ? 0.48 : 0.34, now);
    cutGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.14 : 0.09));

    slashNoise.connect(cutFilter);
    cutFilter.connect(cutGain);
    cutGain.connect(this.sfxGain);
    slashNoise.start(now, Math.random() * 0.8, 0.16);

    // 3. Low-mid textured flesh/ink splatter tear
    const tearNoise = this.ctx.createBufferSource();
    tearNoise.buffer = this.noiseBuffer;
    const tearFilter = this.ctx.createBiquadFilter();
    tearFilter.type = 'bandpass';
    tearFilter.frequency.setValueAtTime(880 * jitter, now + 0.01);
    tearFilter.Q.value = 1.2;

    const tearGain = this.ctx.createGain();
    tearGain.gain.setValueAtTime(heavy ? 0.3 : 0.18, now + 0.01);
    tearGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.16 : 0.1));

    tearNoise.connect(tearFilter);
    tearFilter.connect(tearGain);
    tearGain.connect(this.sfxGain);
    tearNoise.start(now + 0.01, Math.random() * 0.8, 0.18);
  }

  playBlock() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const freqs = [420, 910, 1480];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(f * (0.97 + Math.random() * 0.06), now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.78, now + 0.11);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.16 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = 3.5;

      osc.connect(bp);
      bp.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.13);
    });
  }

  playGourdSip() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Crisp jade-water pentatonic chime
    const notes = [587.33, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.06 + 0.42);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.45);
    });

    // Soft water swirl whoosh
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(2200, now + 0.25);
    bp.Q.value = 2.4;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.14, now + 0.08);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.6, 0.34);
  }

  playDeflect() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const pitchJitter = 0.93 + Math.random() * 0.16;

    // 1. Multi-harmonic FM steel-on-steel "SHING!" core resonance
    const carrier = this.ctx.createOscillator();
    const mod = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const fmGain = this.ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(1640 * pitchJitter, now);
    carrier.frequency.exponentialRampToValueAtTime(1480 * pitchJitter, now + 0.42);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(2580 * pitchJitter, now); // Inharmonic metallic ratio (~1.57)
    modGain.gain.setValueAtTime(1150, now);
    modGain.gain.exponentialRampToValueAtTime(35, now + 0.24);

    fmGain.gain.setValueAtTime(0.28, now);
    fmGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(fmGain);
    fmGain.connect(this.sfxGain);
    carrier.start(now);
    mod.start(now);
    carrier.stop(now + 0.48);
    mod.stop(now + 0.48);

    // 2. Shimmering high steel overtone partials
    const partials = [
      { freq: 1380, amp: 0.2, decay: 0.36 },
      { freq: 2560, amp: 0.18, decay: 0.46 },
      { freq: 3920, amp: 0.15, decay: 0.34 },
      { freq: 5480, amp: 0.09, decay: 0.22 },
    ];
    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq * pitchJitter, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(p.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + p.decay + 0.02);
    });

    // 3. Sharp spark-strike metallic transient
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 4600 * pitchJitter;
    bp.Q.value = 2.6;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.38, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.8, 0.08);
  }

  playPostureBreak() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Heavy temple bronze-bell overtone resonance with subtle beating detune
    const gongFreqs = [
      { freq: 86, amp: 0.48, decay: 1.35, type: 'sine' },
      { freq: 142, amp: 0.3, decay: 1.1, type: 'triangle' },
      { freq: 145.5, amp: 0.18, decay: 1.05, type: 'sine' }, // bronze shimmer beat
      { freq: 268, amp: 0.2, decay: 0.85, type: 'sine' },
      { freq: 422, amp: 0.15, decay: 0.68, type: 'triangle' },
      { freq: 626, amp: 0.13, decay: 0.56, type: 'sine' },
      { freq: 1020, amp: 0.1, decay: 0.42, type: 'sine' },
      { freq: 1860, amp: 0.1, decay: 0.28, type: 'triangle' },
    ];

    gongFreqs.forEach((g) => {
      const osc = this.ctx.createOscillator();
      osc.type = g.type;
      osc.frequency.setValueAtTime(g.freq, now);
      osc.frequency.exponentialRampToValueAtTime(g.freq * 0.945, now + g.decay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(g.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + g.decay);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + g.decay + 0.04);
    });

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1750;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.34, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.5, 0.3);
  }

  playExecution() {
    this.playSlashHit(true);
    this.playDeflect();
    this.playPostureBreak();
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    // Deep temple bronze toll chord layered slightly behind the initial strike
    [64, 192, 318].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 1.5);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + 0.04);
      gain.gain.linearRampToValueAtTime(0.28 / (idx + 1), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + 0.04);
      osc.stop(now + 1.6);
    });
  }

  /**
   * Surface-aware footstep foley synced to player stride ('stone' | 'grass' | 'water').
   */
  playFootstep(surface = 'stone') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const jitter = 0.9 + Math.random() * 0.2;

    if (surface === 'water') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600 * jitter, now);
      bp.frequency.exponentialRampToValueAtTime(3600 * jitter, now + 0.09);
      bp.Q.value = 1.6;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(this.sfxGain);
      noise.start(now, Math.random() * 0.8, 0.13);

      // Subtle droplet blip
      const drop = this.ctx.createOscillator();
      drop.type = 'sine';
      drop.frequency.setValueAtTime(320 * jitter, now + 0.015);
      drop.frequency.exponentialRampToValueAtTime(620 * jitter, now + 0.065);
      const dGain = this.ctx.createGain();
      dGain.gain.setValueAtTime(0.045, now + 0.015);
      dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      drop.connect(dGain);
      dGain.connect(this.sfxGain);
      drop.start(now + 0.015);
      drop.stop(now + 0.08);
      return;
    }

    if (surface === 'grass') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1950 * jitter, now);
      bp.Q.value = 1.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      noise.connect(bp);
      bp.connect(gain);
      gain.connect(this.sfxGain);
      noise.start(now, Math.random() * 0.8, 0.085);

      const earth = this.ctx.createOscillator();
      earth.type = 'sine';
      earth.frequency.setValueAtTime(108 * jitter, now);
      earth.frequency.exponentialRampToValueAtTime(58, now + 0.055);
      const eGain = this.ctx.createGain();
      eGain.gain.setValueAtTime(0.055, now);
      eGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      earth.connect(eGain);
      eGain.connect(this.sfxGain);
      earth.start(now);
      earth.stop(now + 0.065);
      return;
    }

    // Default: crisp dry stone tabi-boot tap
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1350 * jitter, now);
    bp.Q.value = 2.8;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.095, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    noise.connect(bp);
    bp.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.8, 0.055);

    const heel = this.ctx.createOscillator();
    heel.type = 'triangle';
    heel.frequency.setValueAtTime(165 * jitter, now);
    heel.frequency.exponentialRampToValueAtTime(76, now + 0.045);
    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.07, now);
    hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    heel.connect(hGain);
    hGain.connect(this.sfxGain);
    heel.start(now);
    heel.stop(now + 0.055);
  }

  /**
   * Cloud-Vault ground leap (jumpNum=1) & mid-air Cloud-Step double jump (jumpNum=2).
   */
  playCloudJump(jumpNum = 1) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const isDouble = jumpNum >= 2;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = isDouble ? 3.2 : 2.2;
    bp.frequency.setValueAtTime(isDouble ? 960 : 480, now);
    bp.frequency.exponentialRampToValueAtTime(isDouble ? 2950 : 1850, now + 0.16);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(isDouble ? 0.24 : 0.19, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.8, 0.24);

    if (isDouble) {
      // Airy ink-ring chime on Cloud-Step double jump
      const chime = this.ctx.createOscillator();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(880, now);
      chime.frequency.exponentialRampToValueAtTime(1320, now + 0.18);
      const cGain = this.ctx.createGain();
      cGain.gain.setValueAtTime(0.14, now);
      cGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
      chime.connect(cGain);
      cGain.connect(this.sfxGain);
      chime.start(now);
      chime.stop(now + 0.3);
    }
  }

  /**
   * Shadow-Blink warp step: tight vacuum sub-pop + shadow-wind zip + obsidian ring.
   */
  playShadowBlink() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(155, now);
    sub.frequency.exponentialRampToValueAtTime(42, now + 0.22);
    const sGain = this.ctx.createGain();
    sGain.gain.setValueAtTime(0.42, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    sub.connect(sGain);
    sGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 0.26);

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 3.4;
    bp.frequency.setValueAtTime(3600, now);
    bp.frequency.exponentialRampToValueAtTime(290, now + 0.2);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.6, 0.24);

    const chime = this.ctx.createOscillator();
    chime.type = 'triangle';
    chime.frequency.setValueAtTime(1760, now);
    chime.frequency.exponentialRampToValueAtTime(1180, now + 0.24);
    const cGain = this.ctx.createGain();
    cGain.gain.setValueAtTime(0.11, now);
    cGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);
    chime.connect(cGain);
    cGain.connect(this.sfxGain);
    chime.start(now);
    chime.stop(now + 0.28);
  }

  /**
   * M3: Electric-blue Brutal Move chime (crystalline high resonance).
   */
  playBlueFlash() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const chimes = [
      { freq: 1760, amp: 0.22, decay: 0.45 },
      { freq: 2637, amp: 0.18, decay: 0.52 },
      { freq: 3520, amp: 0.14, decay: 0.38 },
      { freq: 5274, amp: 0.09, decay: 0.24 },
    ];

    chimes.forEach((c) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(c.freq, now);
      osc.frequency.exponentialRampToValueAtTime(c.freq * 1.018, now + c.decay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(c.amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + c.decay);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + c.decay + 0.02);
    });
  }

  /**
   * M3: Blazing crimson Killer Move warning (low menacing brass/gong swell).
   */
  playRedFlash() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const lowFreqs = [74, 111, 149];
    lowFreqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 1.05, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.88, now + 0.58);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(220, now);
      lp.frequency.exponentialRampToValueAtTime(680, now + 0.18);
      lp.frequency.exponentialRampToValueAtTime(160, now + 0.58);
      lp.Q.value = 3.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32 / (idx + 1), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.64);
    });
  }

  /**
   * M3: Ghoststep dash (sub-bass drop + pitch-swept wind whoosh + electric shimmer).
   */
  playGhoststep() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Sub-bass drop
    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.38);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.58, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(now);
    sub.stop(now + 0.44);

    // Pitch-swept wind whoosh
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.6;
    bp.frequency.setValueAtTime(3400, now);
    bp.frequency.exponentialRampToValueAtTime(320, now + 0.34);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.42, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.5, 0.38);

    // Electric shimmer ring
    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(2093, now);
    shimmer.frequency.exponentialRampToValueAtTime(1046, now + 0.32);
    const sGain = this.ctx.createGain();
    sGain.gain.setValueAtTime(0.16, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    shimmer.connect(sGain);
    sGain.connect(this.sfxGain);
    shimmer.start(now);
    shimmer.stop(now + 0.36);
  }

  /**
   * M3: Perfect Dodge chime (crisp ascending golden resonance).
   */
  playPerfectDodge() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const notes = [
      { freq: 1175, delay: 0, decay: 0.32 },
      { freq: 1760, delay: 0.045, decay: 0.42 },
    ];

    notes.forEach((n) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.delay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + n.delay);
      gain.gain.linearRampToValueAtTime(0.24, now + n.delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.delay + n.decay);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + n.delay);
      osc.stop(now + n.delay + n.decay + 0.02);
    });
  }

  /**
   * M3: Weapon Switch metallic unsheathe "shing".
   */
  playWeaponSwitch() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Sweeping steel scrape
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 6.0;
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.exponentialRampToValueAtTime(5800, now + 0.14);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.32, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.sfxGain);
    noise.start(now, Math.random() * 0.5, 0.2);

    // Bright steel ring overtone
    const ring = this.ctx.createOscillator();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(2960, now + 0.02);
    ring.frequency.exponentialRampToValueAtTime(2820, now + 0.24);
    const rGain = this.ctx.createGain();
    rGain.gain.setValueAtTime(0.16, now + 0.02);
    rGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.26);
    ring.connect(rGain);
    rGain.connect(this.sfxGain);
    ring.start(now + 0.02);
    ring.stop(now + 0.28);
  }

  /**
   * M4: Boss Phase 2 Awakening eruption (temple gong + rising crimson storm swell).
   */
  playPhaseTransition() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    this.playPostureBreak();
    const now = this.ctx.currentTime;

    const swell = this.ctx.createOscillator();
    swell.type = 'sawtooth';
    swell.frequency.setValueAtTime(55, now);
    swell.frequency.exponentialRampToValueAtTime(110, now + 0.75);
    swell.frequency.exponentialRampToValueAtTime(48, now + 1.4);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(180, now);
    lp.frequency.exponentialRampToValueAtTime(720, now + 0.75);
    lp.frequency.exponentialRampToValueAtTime(140, now + 1.4);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.65);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.45);

    swell.connect(lp);
    lp.connect(gain);
    gain.connect(this.sfxGain);
    swell.start(now);
    swell.stop(now + 1.5);
  }

  /**
   * M4: Subtle procedural taiko/percussion pulse fallback when boss-theme.mp3 is absent.
   */
  startProceduralMusic() {
    this._musicActive = true;
    if (this._musicTimer) return;

    const tick = () => {
      if (!this._musicActive) return;
      if (this.unlocked && !this.muted && this.ctx && this.ctx.state === 'running') {
        this._playTaikoStep(this._musicStep);
      }
      this._musicStep = (this._musicStep + 1) % 8;
      const stepMs = this._musicPhase >= 2 ? 320 : 410;
      this._musicTimer = window.setTimeout(tick, stepMs);
    };

    tick();
  }

  stopProceduralMusic() {
    this._musicActive = false;
    if (this._musicTimer) {
      window.clearTimeout(this._musicTimer);
      this._musicTimer = null;
    }
  }

  setMusicPhase(phase) {
    this._musicPhase = phase >= 2 ? 2 : 1;
  }

  _playTaikoStep(step) {
    const now = this.ctx.currentTime;
    const isAccent = step === 0 || (this._musicPhase >= 2 && step === 4);
    const isSubHit = step === 3 || step === 6;

    if (isAccent || isSubHit) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      const baseFreq = isAccent ? 76 : 62;
      osc.frequency.setValueAtTime(baseFreq * 1.45, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.62, now + 0.22);

      const gain = this.ctx.createGain();
      const vol = isAccent ? (this._musicPhase >= 2 ? 0.18 : 0.13) : 0.08;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + 0.3);
    }

    // Subtle wooden hyoshigi rim pulse on off-beats in Phase 2
    if (this._musicPhase >= 2 && (step === 2 || step === 7)) {
      const wood = this.ctx.createOscillator();
      wood.type = 'triangle';
      wood.frequency.setValueAtTime(1180, now);
      const wGain = this.ctx.createGain();
      wGain.gain.setValueAtTime(0.035, now);
      wGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
      wood.connect(wGain);
      wGain.connect(this.musicGain);
      wood.start(now);
      wood.stop(now + 0.05);
    }
  }
}
