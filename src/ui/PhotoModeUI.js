/**
 * InkBlade — Milestone 25 Sumi-e Photo Mode ([P])
 * Free-orbit, pan, zoom, FOV slider, Time-of-Day control, 4 visual filter presets,
 * and one-click high-resolution PNG screenshot capture!
 */

export const PHOTO_FILTERS = [
  { id: 'vibrant', label: 'Vibrant Murim', css: 'none' },
  { id: 'sumie', label: 'Classic Sumi-e', css: 'grayscale(0.92) contrast(1.26) brightness(1.04) sepia(0.12)' },
  { id: 'moonlit', label: 'Moonlit Jade', css: 'saturate(0.82) hue-rotate(155deg) contrast(1.12) brightness(0.95)' },
  { id: 'crimson', label: 'Crimson Moon', css: 'sepia(0.45) hue-rotate(-32deg) saturate(1.48) contrast(1.16)' },
];

export class PhotoModeUI {
  constructor({ canvas, onOpen, onClose, onCapture, onTimeChange } = {}) {
    this.canvas = canvas;
    this.onOpen = onOpen;
    this.onClose = onClose;
    this.onCapture = onCapture;
    this.onTimeChange = onTimeChange;

    this.overlay = document.getElementById('photomode-overlay');
    this.fovSlider = document.getElementById('pm-fov-slider');
    this.fovVal = document.getElementById('pm-fov-val');
    this.todSlider = document.getElementById('pm-tod-slider');
    this.todVal = document.getElementById('pm-tod-val');
    this.todPresetBtns = Array.from(document.querySelectorAll('[data-pm-tod]'));
    this.filterBtns = Array.from(document.querySelectorAll('[data-pm-filter]'));
    this.resetBtn = document.getElementById('pm-reset-btn');
    this.captureBtn = document.getElementById('pm-capture-btn');
    this.exitBtn = document.getElementById('pm-exit-btn');
    this.flashEl = document.getElementById('pm-shutter-flash');

    this.isOpen = false;
    this.activeFilter = 'vibrant';
    this._dragging = false;
    this._dragMode = 'orbit'; // 'orbit' | 'pan'
    this._lastX = 0;
    this._lastY = 0;
    this._keys = new Set();

    this.camState = {
      yaw: 0.45,
      pitch: 0.22,
      dist: 6.2,
      panX: 0,
      panY: 0,
      panZ: 0,
      fov: 48,
    };
    this._defaultCam = { ...this.camState };

    this._bindEvents();
  }

  _bindEvents() {
    if (this.fovSlider) {
      this.fovSlider.addEventListener('input', () => {
        this.camState.fov = Number(this.fovSlider.value);
        if (this.fovVal) this.fovVal.textContent = `${this.camState.fov}°`;
      });
    }

    if (this.todSlider) {
      this.todSlider.addEventListener('input', () => {
        const t = Number(this.todSlider.value) / 100;
        this._updateTodLabel(t);
        if (this.onTimeChange) this.onTimeChange('manual', t);
      });
    }

    const presetMap = { morning: 0.14, noon: 0.42, dusk: 0.68, night: 0.92 };
    this.todPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-pm-tod');
        const val = presetMap[p] ?? 0.42;
        if (this.todSlider) this.todSlider.value = String(Math.round(val * 100));
        this._updateTodLabel(val);
        this.todPresetBtns.forEach((b) => b.classList.toggle('active', b === btn));
        if (this.onTimeChange) this.onTimeChange(p, val);
      });
    });

    this.filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.getAttribute('data-pm-filter') || 'vibrant';
        this.setFilter(fid);
      });
    });

    if (this.resetBtn) {
      this.resetBtn.addEventListener('click', () => this.resetCamera());
    }
    if (this.captureBtn) {
      this.captureBtn.addEventListener('click', () => this.capturePng());
    }
    if (this.exitBtn) {
      this.exitBtn.addEventListener('click', () => this.close());
    }

    // Orbit (LMB drag), Pan (RMB drag), Zoom (Wheel), WASD/QE pan while Photo Mode is open
    const target = this.canvas || window;
    target.addEventListener('mousedown', (e) => {
      if (!this.isOpen) return;
      this._dragging = true;
      this._dragMode = e.button === 2 ? 'pan' : 'orbit';
      this._lastX = e.clientX;
      this._lastY = e.clientY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isOpen || !this._dragging) return;
      const dx = e.clientX - this._lastX;
      const dy = e.clientY - this._lastY;
      this._lastX = e.clientX;
      this._lastY = e.clientY;

      if (this._dragMode === 'orbit') {
        this.camState.yaw -= dx * 0.0065;
        this.camState.pitch = Math.max(-0.42, Math.min(1.18, this.camState.pitch + dy * 0.0055));
      } else {
        const panScale = 0.012 * (this.camState.dist / 6);
        const rx = Math.cos(this.camState.yaw);
        const rz = -Math.sin(this.camState.yaw);
        this.camState.panX -= rx * dx * panScale;
        this.camState.panZ -= rz * dx * panScale;
        this.camState.panY = Math.max(-1.8, Math.min(8.5, this.camState.panY + dy * panScale));
      }
    });

    window.addEventListener('mouseup', () => {
      this._dragging = false;
    });

    target.addEventListener(
      'wheel',
      (e) => {
        if (!this.isOpen) return;
        e.preventDefault();
        this.camState.dist = Math.max(2.0, Math.min(28.0, this.camState.dist + e.deltaY * 0.0065));
      },
      { passive: false }
    );

    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      this._keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this._keys.delete(e.code);
    });
  }

  _updateTodLabel(t) {
    if (!this.todVal) return;
    if (t < 0.25) this.todVal.textContent = 'MORNING';
    else if (t < 0.56) this.todVal.textContent = 'NOON';
    else if (t < 0.8) this.todVal.textContent = 'DUSK';
    else this.todVal.textContent = 'NIGHT';
  }

  setFilter(filterId) {
    const preset = PHOTO_FILTERS.find((f) => f.id === filterId) || PHOTO_FILTERS[0];
    this.activeFilter = preset.id;
    if (this.canvas) {
      this.canvas.style.filter = preset.css === 'none' ? '' : preset.css;
    }
    this.filterBtns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-pm-filter') === preset.id);
    });
  }

  resetCamera() {
    this.camState = { ...this._defaultCam };
    if (this.fovSlider) this.fovSlider.value = String(this.camState.fov);
    if (this.fovVal) this.fovVal.textContent = `${this.camState.fov}°`;
  }

  open({ initialYaw = 0.45, initialTod = 0.42 } = {}) {
    if (this.isOpen) return;
    this.isOpen = true;
    this._keys.clear();
    this._dragging = false;
    this._defaultCam = {
      yaw: initialYaw + 0.55,
      pitch: 0.22,
      dist: 6.2,
      panX: 0,
      panY: 0,
      panZ: 0,
      fov: 48,
    };
    this.resetCamera();
    this.setFilter('vibrant');

    if (this.todSlider) this.todSlider.value = String(Math.round(initialTod * 100));
    this._updateTodLabel(initialTod);

    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
    if (this.onOpen) this.onOpen();
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this._keys.clear();
    this._dragging = false;
    if (this.canvas) {
      this.canvas.style.filter = '';
    }
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this.onClose) this.onClose();
  }

  toggle(opts) {
    if (this.isOpen) this.close();
    else this.open(opts);
  }

  update(dt) {
    if (!this.isOpen) return;
    const moveSpd = 6.5 * dt;
    const fwdX = -Math.sin(this.camState.yaw);
    const fwdZ = -Math.cos(this.camState.yaw);
    const rightX = Math.cos(this.camState.yaw);
    const rightZ = -Math.sin(this.camState.yaw);

    if (this._keys.has('KeyW')) {
      this.camState.panX += fwdX * moveSpd;
      this.camState.panZ += fwdZ * moveSpd;
    }
    if (this._keys.has('KeyS')) {
      this.camState.panX -= fwdX * moveSpd;
      this.camState.panZ -= fwdZ * moveSpd;
    }
    if (this._keys.has('KeyD')) {
      this.camState.panX += rightX * moveSpd;
      this.camState.panZ += rightZ * moveSpd;
    }
    if (this._keys.has('KeyA')) {
      this.camState.panX -= rightX * moveSpd;
      this.camState.panZ -= rightZ * moveSpd;
    }
    if (this._keys.has('KeyE') || this._keys.has('Space')) {
      this.camState.panY = Math.min(10, this.camState.panY + moveSpd * 0.85);
    }
    if (this._keys.has('KeyQ') || this._keys.has('ShiftLeft')) {
      this.camState.panY = Math.max(-1.8, this.camState.panY - moveSpd * 0.85);
    }
    this.camState.panX = Math.max(-22, Math.min(22, this.camState.panX));
    this.camState.panZ = Math.max(-22, Math.min(22, this.camState.panZ));
  }

  capturePng() {
    if (!this.canvas) return;
    // Ask main.js to synchronously render one crisp frame right before reading WebGL backbuffer!
    if (this.onCapture) this.onCapture();

    const preset = PHOTO_FILTERS.find((f) => f.id === this.activeFilter) || PHOTO_FILTERS[0];
    let dataUrl = '';
    try {
      if (preset.css !== 'none') {
        const off = document.createElement('canvas');
        off.width = this.canvas.width;
        off.height = this.canvas.height;
        const ctx = off.getContext('2d');
        ctx.filter = preset.css;
        ctx.drawImage(this.canvas, 0, 0);
        dataUrl = off.toDataURL('image/png');
      } else {
        dataUrl = this.canvas.toDataURL('image/png');
      }
    } catch {
      return;
    }

    // Subtle white sumi-e shutter flash feedback
    if (this.flashEl) {
      this.flashEl.classList.remove('active');
      void this.flashEl.offsetWidth;
      this.flashEl.classList.add('active');
    }

    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const link = document.createElement('a');
    link.download = `inkblade-${preset.id}-${stamp}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}
