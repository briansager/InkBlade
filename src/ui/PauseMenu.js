const STORAGE_KEY = 'inkblade_settings_v1';

const DEFAULT_SETTINGS = {
  master: 0.78,
  sfx: 0.85,
  music: 0.7,
  muted: false,
  pinnedTrack: 'auto',
  timeOfDayMode: 'auto', // 'auto' | 'morning' | 'noon' | 'dusk' | 'night'
  quality: 'high', // 'high' | 'performance'
  style: 'sumie', // 'sumie' | 'realism'
};

export class PauseMenu {
  constructor({
    onResume,
    onReconfigureDojo = null,
    onOpenSkillTree,
    onOpenFactions = null,
    onOpenQuests = null,
    onOpenPhotoMode = null,
    onRestart,
    onReturnTitle,
    onSettingsChange,
    onTrackSelect = null,
    onTimeOfDaySelect = null,
    onToggleMute = null,
    onToggleFullscreen = null,
  }) {
    this.overlay = document.getElementById('pause-overlay');
    this.resumeBtn = document.getElementById('pause-resume-btn');
    this.dojoBtn = document.getElementById('pause-dojo-btn');
    this.cultivateBtn = document.getElementById('pause-cultivate-btn');
    this.factionsBtn = document.getElementById('pause-factions-btn');
    this.questsBtn = document.getElementById('pause-quests-btn');
    this.photoBtn = document.getElementById('pause-photo-btn');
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
    this.fullscreenBtn = document.getElementById('btn-pause-fullscreen');
    this.muteBtn = document.getElementById('pause-mute-btn');
    this.trackSelect = document.getElementById('pause-track-select');
    this.todSelect = document.getElementById('pause-tod-select');
    this.nowPlayingTitle = document.getElementById('pause-now-playing-title');
    this.nowPlayingMode = document.getElementById('pause-now-playing-mode');

    this.isPaused = false;
    this.settings = this._loadSettings();
    this._onSettingsChange = onSettingsChange;
    this._onTrackSelect = onTrackSelect;
    this._onTimeOfDaySelect = onTimeOfDaySelect;
    this._onToggleMute = onToggleMute;

    this._syncControlsFromSettings();

    if (this.resumeBtn && onResume) {
      this.resumeBtn.addEventListener('click', () => onResume());
    }
    if (this.dojoBtn && onReconfigureDojo) {
      this.dojoBtn.addEventListener('click', () => onReconfigureDojo());
    }
    if (this.cultivateBtn && onOpenSkillTree) {
      this.cultivateBtn.addEventListener('click', () => onOpenSkillTree());
    }
    if (this.factionsBtn && onOpenFactions) {
      this.factionsBtn.addEventListener('click', () => onOpenFactions());
    }
    if (this.questsBtn && onOpenQuests) {
      this.questsBtn.addEventListener('click', () => onOpenQuests());
    }
    if (this.photoBtn && onOpenPhotoMode) {
      this.photoBtn.addEventListener('click', () => onOpenPhotoMode());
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

    if (this.fullscreenBtn && onToggleFullscreen) {
      this.fullscreenBtn.addEventListener('mousedown', (e) => e.stopPropagation());
      this.fullscreenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onToggleFullscreen();
      });
    }

    if (this.muteBtn) {
      this.muteBtn.addEventListener('click', () => {
        this.settings.muted = !this.settings.muted;
        this._syncControlsFromSettings();
        this._saveAndEmit();
        if (this._onToggleMute) this._onToggleMute(this.settings.muted);
      });
    }

    if (this.trackSelect) {
      this.trackSelect.addEventListener('change', () => {
        this.settings.pinnedTrack = this.trackSelect.value || 'auto';
        this._syncControlsFromSettings();
        this._saveAndEmit();
        if (this._onTrackSelect) this._onTrackSelect(this.settings.pinnedTrack);
      });
    }

    if (this.todSelect) {
      this.todSelect.addEventListener('change', () => {
        this.settings.timeOfDayMode = this.todSelect.value || 'auto';
        this._syncControlsFromSettings();
        this._saveAndEmit();
        if (this._onTimeOfDaySelect) this._onTimeOfDaySelect(this.settings.timeOfDayMode);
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
        muted: Boolean(parsed.muted),
        pinnedTrack: typeof parsed.pinnedTrack === 'string' ? parsed.pinnedTrack : 'auto',
        timeOfDayMode: typeof parsed.timeOfDayMode === 'string' ? parsed.timeOfDayMode : 'auto',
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

    if (this.muteBtn) {
      this.muteBtn.textContent = this.settings.muted ? 'MUTED' : 'AUDIO ON';
      this.muteBtn.classList.toggle('perf', this.settings.muted);
    }

    if (this.trackSelect) {
      this.trackSelect.value = this.settings.pinnedTrack || 'auto';
    }
    if (this.todSelect) {
      this.todSelect.value = this.settings.timeOfDayMode || 'auto';
    }
  }

  setMutedState(muted) {
    this.settings.muted = Boolean(muted);
    this._syncControlsFromSettings();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // Ignore storage errors
    }
  }

  updateNowPlaying({ title, isAuto } = {}) {
    if (this.nowPlayingTitle && title) {
      this.nowPlayingTitle.textContent = title;
    }
    if (this.nowPlayingMode) {
      this.nowPlayingMode.textContent = isAuto ? 'AUTO' : 'PINNED';
    }
  }

  populateTrackOptions(groups = []) {
    if (!this.trackSelect) return;
    this.trackSelect.innerHTML = '';

    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = 'Auto (Dynamic Context)';
    this.trackSelect.appendChild(autoOpt);

    groups.forEach((grp) => {
      if (!grp.tracks || !grp.tracks.length) return;
      const og = document.createElement('optgroup');
      og.label = grp.label;
      grp.tracks.forEach((t) => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.textContent = t.title;
        og.appendChild(opt);
      });
      this.trackSelect.appendChild(og);
    });

    const cur = this.settings.pinnedTrack || 'auto';
    const hasVal = Array.from(this.trackSelect.options).some((o) => o.value === cur);
    this.trackSelect.value = hasVal ? cur : 'auto';
  }

  setDojoModeVisible(isDojo) {
    if (this.dojoBtn) {
      this.dojoBtn.classList.toggle('hidden', !isDojo);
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
