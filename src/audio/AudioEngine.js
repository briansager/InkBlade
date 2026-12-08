export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.sfxBus = null;
    this.musicGain = null;
    this.rainGain = null;
    this.noiseBuffer = null;
    this.pinkNoiseBuffer = null;
    this.muted = false;
    this.unlocked = false;

    this.volumes = {
      master: 0.78,
      sfx: 0.85,
      music: 0.7,
    };

    // Optional custom recorded SFX override cache (public/media/sfx/*.mp3 via manifest.json)
    this.customSfxBuffers = new Map();
    this._customManifestLoaded = false;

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

    // Warm soft-clipping dynamics shaper on SFX bus so layered strikes hit hard without digital harshness
    this.sfxBus = this.ctx.createWaveShaper();
    this.sfxBus.curve = this._createSoftClipCurve(256);
    this.sfxBus.oversample = '2x';

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.volumes.sfx;
    this.sfxBus.connect(this.sfxGain);
    this.sfxGain.connect(this.masterGain);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.volumes.music;
    this.musicGain.connect(this.masterGain);

    this.noiseBuffer = this._createNoiseBuffer(2.0);
    this.pinkNoiseBuffer = this._createPinkNoiseBuffer(2.0);
    this._startAmbientRain();
    this._initSpatialFoley();
    this._loadCustomSfxManifest();

    this.unlocked = true;
    window.removeEventListener('pointerdown', this._onFirstGesture);
    window.removeEventListener('keydown', this._onFirstGesture);
  }

  _createSoftClipCurve(samples = 256) {
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(x * 1.45);
    }
    return curve;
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

  /**
   * Warm 1/f pink noise buffer for organic wind cuts, martial-arts cloth snaps & stone rumbles.
   */
  _createPinkNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  /**
   * Optional custom recorded SFX hook: loads any .mp3 files registered in public/media/sfx/manifest.json.
   */
  async _loadCustomSfxManifest() {
    if (this._customManifestLoaded || !this.ctx) return;
    this._customManifestLoaded = true;
    try {
      const base = (import.meta.env && import.meta.env.BASE_URL) || './';
      const resp = await fetch(`${base}media/sfx/manifest.json`);
      if (!resp.ok) return;
      const data = await resp.json();
      const files = data && data.files ? data.files : {};
      for (const [key, filename] of Object.entries(files)) {
        if (typeof filename === 'string' && filename.length > 0) {
          this.registerCustomSfx(key, `${base}media/sfx/${filename}`);
        }
      }
    } catch {
      // Seamless procedural fallback when no manifest or custom files exist
    }
  }

  async registerCustomSfx(key, url) {
    if (!this.ctx) return false;
    try {
      const res = await fetch(url);
      if (!res.ok) return false;
      const arr = await res.arrayBuffer();
      const decoded = await this.ctx.decodeAudioData(arr);
      this.customSfxBuffers.set(key, decoded);
      return true;
    } catch {
      return false;
    }
  }

  _playCustomSfx(key, volume = 0.85, rateJitter = 0.08) {
    const buf = this.customSfxBuffers.get(key);
    if (!buf || !this.ctx || !this.sfxBus) return false;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = 1 + (Math.random() - 0.5) * 2 * rateJitter;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g);
    g.connect(this.sfxBus);
    src.start(this.ctx.currentTime);
    return true;
  }

  _connectPanned(node, pan = 0) {
    const dest = this.sfxBus || this.sfxGain;
    if (typeof this.ctx.createStereoPanner === 'function' && Math.abs(pan) > 0.01) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(panner);
      panner.connect(dest);
    } else {
      node.connect(dest);
    }
  }

  _startAmbientRain() {
    if (!this.ctx || !this.pinkNoiseBuffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    src.loop = true;

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1080;
    bandpass.Q.value = 0.52;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 2500;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.09;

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

  /**
   * M14 Overhauled Weapon & Martial-Arts Swing Synthesis:
   * - barehanded: meaty gi cloth-snap + kinetic air push
   * - ironFan / steelUmbrella: taut fabric-and-steel THWIP-WHOOSH
   * - greatsword / odachi: deep low-frequency steel air-cleave + stone rumble sub
   * - twinBlades / shadowSickles: razor air-snap
   * - lotusSpear / ironStaff: whipping polearm whoosh / hollow bamboo-iron crack
   */
  playWhoosh(heavy = false, weaponType = 'twinBlades') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const wt = weaponType || 'twinBlades';
    if (this._playCustomSfx(`whoosh_${wt}`, heavy ? 0.95 : 0.78)) return;

    const now = this.ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;
    const pan = (Math.random() - 0.5) * 0.28;

    const isBare = wt === 'barehanded';
    const isFanOrUmb = wt === 'ironFan' || wt === 'steelUmbrella';
    const isColossal = wt === 'greatsword' || wt === 'odachi' || wt === 'glaive' || wt === 'blade';
    const isLightBlade = wt === 'twinBlades' || wt === 'shadowSickles';
    const isSpear = wt === 'lotusSpear' || wt === 'spear';
    const isStaff = wt === 'ironStaff' || wt === 'staff';

    // 1. Barehanded Martial Arts: cloth-snap whip + low-mid kinetic air push (zero metallic whine!)
    if (isBare) {
      const dur = heavy ? 0.26 : 0.15;
      const cloth = this.ctx.createBufferSource();
      cloth.buffer = this.pinkNoiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.9;
      bp.frequency.setValueAtTime((heavy ? 480 : 720) * jitter, now);
      bp.frequency.exponentialRampToValueAtTime((heavy ? 1850 : 2250) * jitter, now + dur * 0.35);
      bp.frequency.exponentialRampToValueAtTime(340 * jitter, now + dur);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(heavy ? 0.52 : 0.36, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);

      cloth.connect(bp);
      bp.connect(g);
      this._connectPanned(g, pan);
      cloth.start(now, Math.random() * 0.9, dur + 0.02);

      // Kinetic membrane air push (70-170 Hz)
      const thump = this.ctx.createOscillator();
      thump.type = 'sine';
      thump.frequency.setValueAtTime((heavy ? 165 : 138) * jitter, now);
      thump.frequency.exponentialRampToValueAtTime(heavy ? 48 : 64, now + (heavy ? 0.19 : 0.1));
      const tg = this.ctx.createGain();
      tg.gain.setValueAtTime(heavy ? 0.38 : 0.22, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.21 : 0.11));
      thump.connect(tg);
      this._connectPanned(tg, pan);
      thump.start(now);
      thump.stop(now + (heavy ? 0.22 : 0.12));
      return;
    }

    // 2. Iron Fan & Bladed Steel Umbrella: snappy metallic rib-clack + taut fabric THWIP-WHOOSH!
    if (isFanOrUmb) {
      const dur = heavy ? 0.28 : 0.17;
      // Snappy rib-snap transient (THWIP!)
      const snap = this.ctx.createBufferSource();
      snap.buffer = this.noiseBuffer;
      const snapBp = this.ctx.createBiquadFilter();
      snapBp.type = 'bandpass';
      snapBp.Q.value = 3.6;
      snapBp.frequency.setValueAtTime(3200 * jitter, now);
      snapBp.frequency.exponentialRampToValueAtTime(1450 * jitter, now + 0.055);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.32, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      snap.connect(snapBp);
      snapBp.connect(sg);
      this._connectPanned(sg, pan);
      snap.start(now, Math.random() * 0.8, 0.07);

      // Silk air gust sweep
      const silk = this.ctx.createBufferSource();
      silk.buffer = this.pinkNoiseBuffer;
      const silkBp = this.ctx.createBiquadFilter();
      silkBp.type = 'bandpass';
      silkBp.Q.value = 2.4;
      silkBp.frequency.setValueAtTime(780 * jitter, now + 0.015);
      silkBp.frequency.exponentialRampToValueAtTime((heavy ? 2900 : 3400) * jitter, now + dur * 0.48);
      silkBp.frequency.exponentialRampToValueAtTime(620 * jitter, now + dur);
      const kg = this.ctx.createGain();
      kg.gain.setValueAtTime(0.001, now + 0.015);
      kg.gain.linearRampToValueAtTime(heavy ? 0.44 : 0.3, now + 0.05);
      kg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      silk.connect(silkBp);
      silkBp.connect(kg);
      this._connectPanned(kg, pan);
      silk.start(now + 0.015, Math.random() * 0.8, dur + 0.02);
      return;
    }

    // 3. Colossal Greatsword & Heavy Odachi: booming low-mid steel air-cleave + stone pressure rumble
    if (isColossal) {
      const isGreat = wt === 'greatsword';
      const dur = isGreat ? (heavy ? 0.46 : 0.34) : heavy ? 0.38 : 0.26;

      const air = this.ctx.createBufferSource();
      air.buffer = this.pinkNoiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.Q.value = 1.45;
      lp.frequency.setValueAtTime((isGreat ? 140 : 190) * jitter, now);
      lp.frequency.exponentialRampToValueAtTime((isGreat ? 460 : 620) * jitter, now + dur * 0.44);
      lp.frequency.exponentialRampToValueAtTime(95 * jitter, now + dur);

      const ag = this.ctx.createGain();
      ag.gain.setValueAtTime(0.001, now);
      ag.gain.linearRampToValueAtTime(isGreat ? 0.62 : 0.48, now + dur * 0.28);
      ag.gain.exponentialRampToValueAtTime(0.001, now + dur);
      air.connect(lp);
      lp.connect(ag);
      this._connectPanned(ag, pan);
      air.start(now, Math.random() * 0.8, dur + 0.03);

      // Deep steel/stone air vortex rumble
      const sub = this.ctx.createOscillator();
      sub.type = 'triangle';
      sub.frequency.setValueAtTime((isGreat ? 86 : 104) * jitter, now);
      sub.frequency.exponentialRampToValueAtTime(38, now + dur * 0.92);
      const subLp = this.ctx.createBiquadFilter();
      subLp.type = 'lowpass';
      subLp.frequency.value = 210;
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, now);
      sg.gain.linearRampToValueAtTime(isGreat ? 0.32 : 0.2, now + dur * 0.25);
      sg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      sub.connect(subLp);
      subLp.connect(sg);
      this._connectPanned(sg, pan);
      sub.start(now);
      sub.stop(now + dur + 0.03);
      return;
    }

    // 4. Twin Blades, Shadow Sickles, Lotus Spear & Iron Staff: organic pink+white layered air cuts
    const dur = isStaff ? (heavy ? 0.28 : 0.19) : isSpear ? (heavy ? 0.26 : 0.17) : heavy ? 0.23 : 0.14;
    const src = this.ctx.createBufferSource();
    src.buffer = isLightBlade ? this.noiseBuffer : this.pinkNoiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    if (isLightBlade) {
      filter.Q.value = 2.6;
      filter.frequency.setValueAtTime((heavy ? 1800 : 2500) * jitter, now);
      filter.frequency.exponentialRampToValueAtTime((heavy ? 4200 : 5400) * jitter, now + dur * 0.4);
      filter.frequency.exponentialRampToValueAtTime(1100 * jitter, now + dur);
    } else if (isSpear) {
      filter.Q.value = 3.0;
      filter.frequency.setValueAtTime(760 * jitter, now);
      filter.frequency.exponentialRampToValueAtTime(2850 * jitter, now + dur * 0.42);
      filter.frequency.exponentialRampToValueAtTime(480 * jitter, now + dur);
    } else {
      filter.Q.value = 4.2;
      filter.frequency.setValueAtTime(340 * jitter, now);
      filter.frequency.exponentialRampToValueAtTime(1040 * jitter, now + dur * 0.4);
      filter.frequency.exponentialRampToValueAtTime(240 * jitter, now + dur);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(isLightBlade ? (heavy ? 0.28 : 0.2) : heavy ? 0.46 : 0.34, now + dur * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    this._connectPanned(gain, pan);
    src.start(now, Math.random() * 0.8, dur + 0.02);

    if (isStaff) {
      const wood = this.ctx.createOscillator();
      wood.type = 'sine';
      wood.frequency.setValueAtTime(235 * jitter, now + 0.02);
      wood.frequency.exponentialRampToValueAtTime(108 * jitter, now + 0.11);
      const wg = this.ctx.createGain();
      wg.gain.setValueAtTime(0.18, now + 0.02);
      wg.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      wood.connect(wg);
      this._connectPanned(wg, pan);
      wood.start(now + 0.02);
      wood.stop(now + 0.13);
    }
  }

  /**
   * M14 Overhauled Impact SFX:
   * - Barehanded: meaty low-mid kinetic palm/kick body thud + crisp skin/cloth smack!
   * - Greatsword / Heavy: massive low sub-membrane punch + stone crack + deep blade tear!
   * - Light/Medium Steel: crisp filtered flesh-cut transient + body membrane thump + faint steel resonance!
   */
  playSlashHit(heavy = false, weaponType = 'twinBlades') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const isBare = weaponType === 'barehanded';
    const isGreat = weaponType === 'greatsword';
    if (this._playCustomSfx(isBare ? 'hit_barehanded' : heavy ? 'hit_heavy' : 'hit_light', 0.92)) return;

    const now = this.ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;

    // 1. Punchy low-mid body membrane thump (70Hz-180Hz pitch-dropped hit)
    const bodyOsc = this.ctx.createOscillator();
    bodyOsc.type = 'sine';
    const startHz = isGreat ? 128 : isBare ? (heavy ? 168 : 155) : heavy ? 148 : 182;
    const endHz = isGreat ? 32 : isBare ? (heavy ? 44 : 58) : heavy ? 38 : 52;
    const punchDur = isGreat ? 0.28 : heavy ? 0.22 : 0.14;
    bodyOsc.frequency.setValueAtTime(startHz * jitter, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(endHz, now + punchDur);

    const punchGain = this.ctx.createGain();
    punchGain.gain.setValueAtTime(isGreat ? 0.72 : heavy ? 0.6 : 0.45, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + punchDur + 0.02);

    bodyOsc.connect(punchGain);
    this._connectPanned(punchGain, 0);
    bodyOsc.start(now);
    bodyOsc.stop(now + punchDur + 0.03);

    if (isBare) {
      // Crisp martial-arts palm/kick SMACK transient (pink noise burst, zero metallic ring)
      const smack = this.ctx.createBufferSource();
      smack.buffer = this.pinkNoiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.3;
      bp.frequency.setValueAtTime((heavy ? 1400 : 1650) * jitter, now);
      bp.frequency.exponentialRampToValueAtTime(480 * jitter, now + 0.075);

      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(heavy ? 0.56 : 0.42, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.1 : 0.075));
      smack.connect(bp);
      bp.connect(sg);
      this._connectPanned(sg, 0);
      smack.start(now, Math.random() * 0.8, 0.12);
      return;
    }

    // 2. Organic pink+white air-cut slash tear
    const cut = this.ctx.createBufferSource();
    cut.buffer = this.pinkNoiseBuffer;
    const cutBp = this.ctx.createBiquadFilter();
    cutBp.type = 'bandpass';
    cutBp.Q.value = 1.4;
    cutBp.frequency.setValueAtTime((heavy ? 2100 : 2800) * jitter, now);
    cutBp.frequency.exponentialRampToValueAtTime((heavy ? 760 : 1150) * jitter, now + (heavy ? 0.14 : 0.09));

    const cutGain = this.ctx.createGain();
    cutGain.gain.setValueAtTime(heavy ? 0.54 : 0.38, now);
    cutGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.16 : 0.1));

    cut.connect(cutBp);
    cutBp.connect(cutGain);
    this._connectPanned(cutGain, (Math.random() - 0.5) * 0.2);
    cut.start(now, Math.random() * 0.8, 0.18);

    // 3. Subtle low-level steel-edge bite or colossal stone crunch
    const bite = this.ctx.createBufferSource();
    bite.buffer = this.noiseBuffer;
    const biteFilter = this.ctx.createBiquadFilter();
    biteFilter.type = 'bandpass';
    biteFilter.frequency.setValueAtTime((isGreat ? 680 : 3800) * jitter, now);
    biteFilter.Q.value = isGreat ? 1.1 : 2.8;
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(isGreat ? 0.36 : 0.16, now);
    bg.gain.exponentialRampToValueAtTime(0.001, now + (isGreat ? 0.18 : 0.055));
    bite.connect(biteFilter);
    biteFilter.connect(bg);
    this._connectPanned(bg, 0);
    bite.start(now, Math.random() * 0.8, 0.2);
  }

  playBlock() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    if (this._playCustomSfx('block', 0.85)) return;
    const now = this.ctx.currentTime;
    const jitter = 0.94 + Math.random() * 0.12;

    // Dull iron-on-iron guard clank (low metallic partials + damped clatter noise)
    const freqs = [390, 815, 1340];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.82 * jitter, now + 0.11);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f * jitter;
      bp.Q.value = 3.2;

      osc.connect(bp);
      bp.connect(gain);
      this._connectPanned(gain, idx === 1 ? -0.15 : 0.15);
      osc.start(now);
      osc.stop(now + 0.13);
    });

    const thud = this.ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145 * jitter, now);
    thud.frequency.exponentialRampToValueAtTime(62, now + 0.08);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.28, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    thud.connect(tg);
    this._connectPanned(tg, 0);
    thud.start(now);
    thud.stop(now + 0.1);
  }

  playGourdSip() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const notes = [587.33, 880, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.06 + 0.42);

      osc.connect(gain);
      this._connectPanned(gain, (idx - 1) * 0.22);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.45);
    });

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(860, now);
    bp.frequency.exponentialRampToValueAtTime(2100, now + 0.25);
    bp.Q.value = 2.2;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.16, now + 0.08);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    noise.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.6, 0.34);
  }

  /**
   * M14 Stereo Inharmonic Steel-on-Steel Deflect ("SHING!" with natural metallic overtone spread).
   */
  playDeflect() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    if (this._playCustomSfx('deflect', 0.95)) return;
    const now = this.ctx.currentTime;
    const root = 1280 + Math.random() * 220;

    // 1. FM steel clash core
    const carrier = this.ctx.createOscillator();
    const mod = this.ctx.createOscillator();
    const modGain = this.ctx.createGain();
    const fmGain = this.ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(root * 1.18, now);
    carrier.frequency.exponentialRampToValueAtTime(root * 1.11, now + 0.46);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(root * 1.87, now);
    modGain.gain.setValueAtTime(980, now);
    modGain.gain.exponentialRampToValueAtTime(28, now + 0.22);

    fmGain.gain.setValueAtTime(0.24, now);
    fmGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.48);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(fmGain);
    this._connectPanned(fmGain, 0);
    carrier.start(now);
    mod.start(now);
    carrier.stop(now + 0.5);
    mod.stop(now + 0.5);

    // 2. Natural stereo-spread inharmonic steel ring partials
    const partials = [
      { ratio: 1.0, amp: 0.18, decay: 0.38, pan: -0.28 },
      { ratio: 1.58, amp: 0.16, decay: 0.48, pan: 0.28 },
      { ratio: 2.41, amp: 0.13, decay: 0.34, pan: -0.18 },
      { ratio: 3.52, amp: 0.08, decay: 0.22, pan: 0.22 },
    ];
    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(root * p.ratio, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(p.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);
      osc.connect(gain);
      this._connectPanned(gain, p.pan);
      osc.start(now);
      osc.stop(now + p.decay + 0.02);
    });

    // 3. Sharp spark-strike broadband transient + solid iron clack thump
    const spark = this.ctx.createBufferSource();
    spark.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 4600;
    bp.Q.value = 2.2;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.36, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    spark.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    spark.start(now, Math.random() * 0.8, 0.075);

    const clack = this.ctx.createOscillator();
    clack.type = 'sine';
    clack.frequency.setValueAtTime(175, now);
    clack.frequency.exponentialRampToValueAtTime(68, now + 0.065);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.24, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    clack.connect(cg);
    this._connectPanned(cg, 0);
    clack.start(now);
    clack.stop(now + 0.08);
  }

  playPostureBreak() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    if (this._playCustomSfx('posture_break', 0.95)) return;
    const now = this.ctx.currentTime;

    const gongFreqs = [
      { freq: 86, amp: 0.46, decay: 1.35, type: 'sine', pan: 0 },
      { freq: 142, amp: 0.28, decay: 1.1, type: 'triangle', pan: -0.2 },
      { freq: 145.5, amp: 0.18, decay: 1.05, type: 'sine', pan: 0.2 },
      { freq: 268, amp: 0.18, decay: 0.85, type: 'sine', pan: -0.15 },
      { freq: 422, amp: 0.14, decay: 0.68, type: 'triangle', pan: 0.15 },
      { freq: 626, amp: 0.12, decay: 0.56, type: 'sine', pan: -0.25 },
      { freq: 1020, amp: 0.09, decay: 0.42, type: 'sine', pan: 0.25 },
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
      this._connectPanned(gain, g.pan);
      osc.start(now);
      osc.stop(now + g.decay + 0.04);
    });

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1400;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    noise.connect(hp);
    hp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.5, 0.3);
  }

  playExecution() {
    this.playSlashHit(true, 'odachi');
    this.playDeflect();
    this.playPostureBreak();
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [64, 192, 318].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 1.5);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + 0.04);
      gain.gain.linearRampToValueAtTime(0.26 / (idx + 1), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);
      osc.connect(gain);
      this._connectPanned(gain, 0);
      osc.start(now + 0.04);
      osc.stop(now + 1.6);
    });
  }

  /**
   * M14: Crisp cloth-rustle & earth shoulder-tuck foley for real animated Dodge-Rolls!
   */
  playRollFoley() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    if (this._playCustomSfx('roll', 0.8)) return;
    const now = this.ctx.currentTime;
    const jitter = 0.92 + Math.random() * 0.16;

    const cloth = this.ctx.createBufferSource();
    cloth.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(620 * jitter, now);
    bp.frequency.exponentialRampToValueAtTime(1450 * jitter, now + 0.11);
    bp.frequency.exponentialRampToValueAtTime(380 * jitter, now + 0.24);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.001, now);
    cg.gain.linearRampToValueAtTime(0.24, now + 0.045);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    cloth.connect(bp);
    bp.connect(cg);
    this._connectPanned(cg, 0);
    cloth.start(now, Math.random() * 0.8, 0.27);

    const earth = this.ctx.createOscillator();
    earth.type = 'sine';
    earth.frequency.setValueAtTime(118 * jitter, now + 0.06);
    earth.frequency.exponentialRampToValueAtTime(48, now + 0.17);
    const eg = this.ctx.createGain();
    eg.gain.setValueAtTime(0.16, now + 0.06);
    eg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    earth.connect(eg);
    this._connectPanned(eg, 0);
    earth.start(now + 0.06);
    earth.stop(now + 0.19);
  }

  /**
   * M14: Subtle harmonic jade/gold Qi absorption chime when gathering Cultivation energy motes.
   */
  playQiAbsorb() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + idx * 0.045 + 0.34);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now + idx * 0.045);
      g.gain.linearRampToValueAtTime(0.085, now + idx * 0.045 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.36);
      osc.connect(g);
      this._connectPanned(g, (idx - 1) * 0.25);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.38);
    });
  }

  playFootstep(surface = 'stone') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const jitter = 0.9 + Math.random() * 0.2;

    if (surface === 'water') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.pinkNoiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1400 * jitter, now);
      bp.frequency.exponentialRampToValueAtTime(3400 * jitter, now + 0.09);
      bp.Q.value = 1.5;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      noise.connect(bp);
      bp.connect(gain);
      this._connectPanned(gain, 0);
      noise.start(now, Math.random() * 0.8, 0.13);
      return;
    }

    if (surface === 'grass') {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.pinkNoiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1650 * jitter, now);
      bp.Q.value = 1.1;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      noise.connect(bp);
      bp.connect(gain);
      this._connectPanned(gain, 0);
      noise.start(now, Math.random() * 0.8, 0.085);

      const earth = this.ctx.createOscillator();
      earth.type = 'sine';
      earth.frequency.setValueAtTime(104 * jitter, now);
      earth.frequency.exponentialRampToValueAtTime(54, now + 0.055);
      const eGain = this.ctx.createGain();
      eGain.gain.setValueAtTime(0.06, now);
      eGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      earth.connect(eGain);
      this._connectPanned(eGain, 0);
      earth.start(now);
      earth.stop(now + 0.065);
      return;
    }

    // Crisp stone tabi-boot tap
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1250 * jitter, now);
    bp.Q.value = 2.4;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    noise.connect(bp);
    bp.connect(gain);
    this._connectPanned(gain, 0);
    noise.start(now, Math.random() * 0.8, 0.055);

    const heel = this.ctx.createOscillator();
    heel.type = 'triangle';
    heel.frequency.setValueAtTime(155 * jitter, now);
    heel.frequency.exponentialRampToValueAtTime(72, now + 0.045);
    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.075, now);
    hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    heel.connect(hGain);
    this._connectPanned(hGain, 0);
    heel.start(now);
    heel.stop(now + 0.055);
  }

  playCloudJump(jumpNum = 1) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const isDouble = jumpNum >= 2;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = isDouble ? 2.8 : 2.0;
    bp.frequency.setValueAtTime(isDouble ? 880 : 440, now);
    bp.frequency.exponentialRampToValueAtTime(isDouble ? 2800 : 1750, now + 0.17);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(isDouble ? 0.28 : 0.24, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.8, 0.24);

    if (isDouble) {
      const chime = this.ctx.createOscillator();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(880, now);
      chime.frequency.exponentialRampToValueAtTime(1320, now + 0.18);
      const cGain = this.ctx.createGain();
      cGain.gain.setValueAtTime(0.12, now);
      cGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
      chime.connect(cGain);
      this._connectPanned(cGain, 0);
      chime.start(now);
      chime.stop(now + 0.3);
    }
  }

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
    this._connectPanned(sGain, 0);
    sub.start(now);
    sub.stop(now + 0.26);

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.8;
    bp.frequency.setValueAtTime(3400, now);
    bp.frequency.exponentialRampToValueAtTime(280, now + 0.2);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.36, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    noise.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.6, 0.24);
  }

  playBlueFlash() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const chimes = [
      { freq: 1760, amp: 0.2, decay: 0.45 },
      { freq: 2637, amp: 0.16, decay: 0.52 },
      { freq: 3520, amp: 0.12, decay: 0.38 },
    ];
    chimes.forEach((c, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(c.freq, now);
      osc.frequency.exponentialRampToValueAtTime(c.freq * 1.018, now + c.decay);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(c.amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + c.decay);
      osc.connect(gain);
      this._connectPanned(gain, (idx - 1) * 0.22);
      osc.start(now);
      osc.stop(now + c.decay + 0.02);
    });
  }

  playRedFlash() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [74, 111, 149].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 1.05, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.88, now + 0.58);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(220, now);
      lp.frequency.exponentialRampToValueAtTime(640, now + 0.18);
      lp.frequency.exponentialRampToValueAtTime(160, now + 0.58);
      lp.Q.value = 2.8;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.3 / (idx + 1), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      osc.connect(lp);
      lp.connect(gain);
      this._connectPanned(gain, 0);
      osc.start(now);
      osc.stop(now + 0.64);
    });
  }

  playGhoststep() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const sub = this.ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(135, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.38);
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.56, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    sub.connect(subGain);
    this._connectPanned(subGain, 0);
    sub.start(now);
    sub.stop(now + 0.44);

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.pinkNoiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.4;
    bp.frequency.setValueAtTime(3200, now);
    bp.frequency.exponentialRampToValueAtTime(310, now + 0.34);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.46, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    noise.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.5, 0.38);

    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(2093, now);
    shimmer.frequency.exponentialRampToValueAtTime(1046, now + 0.32);
    const sGain = this.ctx.createGain();
    sGain.gain.setValueAtTime(0.14, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    shimmer.connect(sGain);
    this._connectPanned(sGain, 0);
    shimmer.start(now);
    shimmer.stop(now + 0.36);
  }

  playPerfectDodge() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [
      { freq: 1175, delay: 0, decay: 0.32, pan: -0.2 },
      { freq: 1760, delay: 0.045, decay: 0.42, pan: 0.2 },
    ].forEach((n) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.delay);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + n.delay);
      gain.gain.linearRampToValueAtTime(0.22, now + n.delay + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.delay + n.decay);
      osc.connect(gain);
      this._connectPanned(gain, n.pan);
      osc.start(now + n.delay);
      osc.stop(now + n.delay + n.decay + 0.02);
    });
  }

  /**
   * M14 Weapon-aware unsheathe/draw sound:
   * - ironFan / steelUmbrella: snappy silk-and-rib THWIP-CLACK
   * - barehanded: martial-arts sleeve snap + breath pulse
   * - greatsword / odachi: deep heavy metallic draw
   */
  playWeaponSwitch(weaponType = 'twinBlades') {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    if (weaponType === 'barehanded') {
      this.playRollFoley();
      return;
    }
    if (weaponType === 'ironFan' || weaponType === 'steelUmbrella') {
      this.playWhoosh(false, weaponType);
      return;
    }

    const isHeavy = weaponType === 'greatsword' || weaponType === 'odachi';
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = isHeavy ? 4.2 : 5.6;
    bp.frequency.setValueAtTime(isHeavy ? 950 : 1650, now);
    bp.frequency.exponentialRampToValueAtTime(isHeavy ? 3400 : 5600, now + (isHeavy ? 0.2 : 0.14));

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(isHeavy ? 0.34 : 0.28, now + 0.03);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (isHeavy ? 0.24 : 0.18));

    noise.connect(bp);
    bp.connect(nGain);
    this._connectPanned(nGain, 0);
    noise.start(now, Math.random() * 0.5, 0.26);

    const ring = this.ctx.createOscillator();
    ring.type = 'sine';
    ring.frequency.setValueAtTime(isHeavy ? 1820 : 2840, now + 0.02);
    ring.frequency.exponentialRampToValueAtTime(isHeavy ? 1680 : 2680, now + 0.26);
    const rGain = this.ctx.createGain();
    rGain.gain.setValueAtTime(0.14, now + 0.02);
    rGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    ring.connect(rGain);
    this._connectPanned(rGain, 0);
    ring.start(now + 0.02);
    ring.stop(now + 0.3);
  }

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
    this._connectPanned(gain, 0);
    swell.start(now);
    swell.stop(now + 1.5);
  }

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

  /**
   * M25: Subtle positional Web Audio ambient world foley loops
   * (rushing river/waterfalls, soft bamboo wind rustle, warm village murmur, temple chimes)
   * mixed softly beneath musicGain so they enrich exploration without overpowering the soundtrack.
   */
  _initSpatialFoley() {
    if (!this.ctx || !this.pinkNoiseBuffer || this._foleyInitialized) return;
    this._foleyInitialized = true;
    this._foleyChimeTimer = 2.8;

    const createLoop = (filterType, freq, Q) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.pinkNoiseBuffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freq;
      filter.Q.value = Q;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.0001;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start();
      return { src, filter, gain };
    };

    this._foleyWater = createLoop('bandpass', 620, 0.85);
    this._foleyBamboo = createLoop('highpass', 1450, 0.7);
    this._foleyVillage = createLoop('lowpass', 390, 0.9);
  }

  updateSpatialFoley(
    dt,
    { waterProx = 0, bambooProx = 0, villageProx = 0, shrineProx = 0, inCombat = false } = {}
  ) {
    if (!this.unlocked || !this.ctx || !this._foleyInitialized || this.muted) return;
    if (this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    const combatDuck = inCombat ? 0.35 : 1.0;

    // Gentle breeze modulation
    const breeze = 0.72 + 0.28 * Math.sin(now * 0.55);

    const waterVol = Math.min(0.075, waterProx * 0.075) * combatDuck;
    const bambooVol = Math.min(0.048, bambooProx * 0.048 * breeze) * combatDuck;
    const villageVol = Math.min(0.052, villageProx * 0.052) * combatDuck;

    this._foleyWater.gain.gain.setTargetAtTime(waterVol, now, 0.25);
    this._foleyBamboo.gain.gain.setTargetAtTime(bambooVol, now, 0.35);
    this._foleyBamboo.filter.frequency.setTargetAtTime(1250 + breeze * 480, now, 0.35);
    this._foleyVillage.gain.gain.setTargetAtTime(villageVol, now, 0.3);

    // Distant serene pentatonic temple wind-chimes near Shrines / Sanctuaries
    if (shrineProx > 0.15 && !inCombat) {
      this._foleyChimeTimer -= dt;
      if (this._foleyChimeTimer <= 0) {
        this._foleyChimeTimer = 3.2 + Math.random() * 4.4;
        this._playTempleChime(shrineProx);
      }
    }
  }

  _playTempleChime(prox = 0.6) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(freq * 2.005, now);

    const g = this.ctx.createGain();
    const vol = Math.min(0.045, prox * 0.042);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(vol * 0.28, now);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

    osc.connect(g);
    shimmer.connect(g2);
    g.connect(this.sfxGain);
    g2.connect(this.sfxGain);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + 2.4);
    shimmer.stop(now + 1.2);
  }
}
