export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.rainGain = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;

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
    this.masterGain.gain.value = this.muted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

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

    // Shape white noise into soft rain hiss + courtyard rumble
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
    this.rainGain.connect(this.masterGain);
    src.start();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
    return this.muted;
  }

  playWhoosh(heavy = false) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const duration = heavy ? 0.28 : 0.17;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = heavy ? 2.4 : 3.2;
    filter.frequency.setValueAtTime(heavy ? 320 : 620, now);
    filter.frequency.exponentialRampToValueAtTime(heavy ? 1280 : 2100, now + duration * 0.45);
    filter.frequency.exponentialRampToValueAtTime(heavy ? 220 : 420, now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(heavy ? 0.34 : 0.22, now + duration * 0.28);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    src.start(now, Math.random() * 0.8, duration);
  }

  playSlashHit(heavy = false) {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Low visceral punch
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 155 : 190, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 38 : 52, now + (heavy ? 0.19 : 0.12));

    const punchGain = this.ctx.createGain();
    punchGain.gain.setValueAtTime(heavy ? 0.55 : 0.38, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.21 : 0.13));

    osc.connect(punchGain);
    punchGain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + (heavy ? 0.22 : 0.14));

    // Crisp flesh/ink slicing transient
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(heavy ? 1600 : 2400, now);
    hp.Q.value = 1.4;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(heavy ? 0.42 : 0.28, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.14 : 0.09));

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now, Math.random() * 0.8, 0.16);
  }

  playBlock() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Damped steel thud + short metallic ring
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
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.13);
    });
  }

  playDeflect() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // High-ringing katana parry clang with inharmonic partials
    const partials = [
      { freq: 1380, amp: 0.24, decay: 0.36 },
      { freq: 2490, amp: 0.20, decay: 0.44 },
      { freq: 3820, amp: 0.16, decay: 0.32 },
      { freq: 5340, amp: 0.10, decay: 0.22 },
    ];

    const pitchJitter = 0.96 + Math.random() * 0.08;
    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq * pitchJitter, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(p.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + p.decay + 0.02);
    });

    // Sharp spark transient
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 4200;
    bp.Q.value = 2.8;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.35, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now, Math.random() * 0.8, 0.08);
  }

  playPostureBreak() {
    if (!this.unlocked || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Deep resonant wuxia gong + shatter overtones
    const gongFreqs = [
      { freq: 92, amp: 0.45, decay: 1.15, type: 'sine' },
      { freq: 148, amp: 0.28, decay: 0.95, type: 'triangle' },
      { freq: 274, amp: 0.18, decay: 0.72, type: 'sine' },
      { freq: 618, amp: 0.14, decay: 0.52, type: 'sine' },
      { freq: 1840, amp: 0.12, decay: 0.26, type: 'triangle' },
    ];

    gongFreqs.forEach((g) => {
      const osc = this.ctx.createOscillator();
      osc.type = g.type;
      osc.frequency.setValueAtTime(g.freq, now);
      osc.frequency.exponentialRampToValueAtTime(g.freq * 0.94, now + g.decay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(g.amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + g.decay);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + g.decay + 0.04);
    });

    // Shatter noise burst
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now, Math.random() * 0.5, 0.28);
  }

  playExecution() {
    this.playSlashHit(true);
    this.playDeflect();
    this.playPostureBreak();
  }
}
