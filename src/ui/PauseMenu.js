const STORAGE_KEY = 'inkblade_settings_v1';

const DEFAULT_SETTINGS = {
  master: 0.78,
  sfx: 0.85,
  music: 0.7,
  quality: 'high', // 'high' | 'performance'
  style: 'sumie', // 'sumie' | 'realism'
};

export class PauseMenu {
  constructor({ onResume, onOpenSkillTree, onRestart, onReturnTitle, onSettingsChange }) {
    this.overlay = document.getElementById('pause-overlay');
    this.resumeBtn = document.getElementById('pause-resume-btn');
    this.cultivateBtn = document.getElementById('pause-cultivate-btn');
    this.restartBtn = document.getElementById('pause-restart-btn');
    this.titleBtn = document.getElementById('pause-title-btn');

    this.masterSlider = document.getElementById('slider-master');
    this.sfxSlider = document.getElementById('slider-sfx');
    this.musicSlider = document.getElementById('slider-music');
    this.masterVal = document.getElementById('val-master');
    this.sfxVal = document.getElementById('val-sfx');
    this.musicVal = document.getElementById('val-music');
    this.styleBtn = document.getElementById('toggle-style-btn');
    this.qualityBtn = document.getElementById('toggle-quality-btn');

    this.isPaused = false;
    this.settings = this._loadSettings();
    this._onSettingsChange = onSettingsChange;

    this._syncControlsFromSettings();

    if (this.resumeBtn && onResume) {
      this.resumeBtn.addEventListener('click', () => onResume());
    }
    if (this.cultivateBtn && onOpenSkillTree) {
      this.cultivateBtn.addEventListener('click', () => onOpenSkillTree());
    }
    if (this.restartBtn && onRestart) {
      this.restartBtn.addEventListener('click', () => onRestart());
    }
    if (this.titleBtn && onReturnTitle) {
      this.titleBtn.addEventListener('click', () => onReturnTitle());
    }

    const bindSlider = (el, key) => {
      if (!el) return;
      el.addEventListener('input', () => {
        this.settings[key] = Number(el.value) / 100;
        this._syncControlsFromSettings();
        this._saveAndEmit();
      });
    };

    bindSlider(this.masterSlider, 'master');
    bindSlider(this.sfxSlider, 'sfx');
    bindSlider(this.musicSlider, 'music');

    if (this.styleBtn) {
      this.styleBtn.addEventListener('click', () => {
        this.settings.style = this.settings.style === 'sumie' ? 'realism' : 'sumie';
        this._syncControlsFromSettings();
        this._saveAndEmit();
      });
    }

    if (this.qualityBtn) {
      this.qualityBtn.addEventListener('click', () => {
        this.settings.quality = this.settings.quality === 'high' ? 'performance' : 'high';
        this._syncControlsFromSettings();
        this._saveAndEmit();
      });
    }

    // Apply persisted settings immediately on startup
    if (this._onSettingsChange) {
      this._onSettingsChange({ ...this.settings });
    }
  }

  _loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw);
      return {
        master: typeof parsed.master === 'number' ? parsed.master : DEFAULT_SETTINGS.master,
        sfx: typeof parsed.sfx === 'number' ? parsed.sfx : DEFAULT_SETTINGS.sfx,
        music: typeof parsed.music === 'number' ? parsed.music : DEFAULT_SETTINGS.music,
        quality: parsed.quality === 'performance' ? 'performance' : 'high',
        style: parsed.style === 'realism' ? 'realism' : 'sumie',
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  _saveAndEmit() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // Ignore storage errors in private browsing
    }
    if (this._onSettingsChange) {
      this._onSettingsChange({ ...this.settings });
    }
  }

  _syncControlsFromSettings() {
    const m = Math.round(this.settings.master * 100);
    const s = Math.round(this.settings.sfx * 100);
    const mu = Math.round(this.settings.music * 100);

    if (this.masterSlider) this.masterSlider.value = String(m);
    if (this.sfxSlider) this.sfxSlider.value = String(s);
    if (this.musicSlider) this.musicSlider.value = String(mu);
    if (this.masterVal) this.masterVal.textContent = `${m}%`;
    if (this.sfxVal) this.sfxVal.textContent = `${s}%`;
    if (this.musicVal) this.musicVal.textContent = `${mu}%`;

    if (this.styleBtn) {
      this.styleBtn.textContent =
        this.settings.style === 'sumie' ? 'SUMI-E INK' : 'MOONLIT REALISM';
      this.styleBtn.classList.toggle('perf', this.settings.style === 'realism');
    }

    if (this.qualityBtn) {
      this.qualityBtn.textContent =
        this.settings.quality === 'high' ? 'HIGH' : 'PERFORMANCE';
      this.qualityBtn.classList.toggle('perf', this.settings.quality === 'performance');
    }
  }

  open() {
    this.isPaused = true;
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  close() {
    this.isPaused = false;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
  }

  toggle() {
    if (this.isPaused) this.close();
    else this.open();
    return this.isPaused;
  }
}
