const STORAGE_KEY = 'inkblade_character_v1';

const DEFAULT_CONFIG = {
  classId: 'shadowRonin',
  headgear: 'strawHat',
  mantle: 'scarf',
  robe: 'indigo',
  accent: 'crimson',
};

const CLASS_DESCRIPTIONS = {
  shadowRonin: 'Balanced HP & Sha-Chi · +25% Deflect & Ghoststep posture damage.',
  ironJuggernaut: '+35% Max HP & Sha-Chi Posture · +20% Heavy & Odachi stagger.',
  windDancer: '+20% Move Speed · -30% Dodge cooldown · +30% Perfect Dodge & Switch-Strike recovery.',
};

export class CharacterCreator {
  constructor({ onChange, onClose }) {
    this.overlay = document.getElementById('creator-overlay');
    this.doneBtn = document.getElementById('creator-done-btn');
    this.classDescEl = document.getElementById('creator-class-desc');

    this.isOpen = false;
    this.config = this._load();
    this._onChange = onChange;
    this._onClose = onClose;

    this._bindOptionGroup('classId', '[data-class]');
    this._bindOptionGroup('headgear', '[data-headgear]');
    this._bindOptionGroup('mantle', '[data-mantle]');
    this._bindOptionGroup('robe', '[data-robe]');
    this._bindOptionGroup('accent', '[data-accent]');

    if (this.doneBtn) {
      this.doneBtn.addEventListener('click', () => this.close());
    }

    this._syncUI();
    if (this._onChange) {
      this._onChange({ ...this.config });
    }
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_CONFIG };
      const p = JSON.parse(raw);
      return {
        classId: p.classId || DEFAULT_CONFIG.classId,
        headgear: p.headgear || DEFAULT_CONFIG.headgear,
        mantle: p.mantle || DEFAULT_CONFIG.mantle,
        robe: p.robe || DEFAULT_CONFIG.robe,
        accent: p.accent || DEFAULT_CONFIG.accent,
      };
    } catch {
      return { ...DEFAULT_CONFIG };
    }
  }

  _saveAndEmit() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // Ignore storage quota errors
    }
    this._syncUI();
    if (this._onChange) {
      this._onChange({ ...this.config });
    }
  }

  _bindOptionGroup(field, selector) {
    if (!this.overlay) return;
    const buttons = this.overlay.querySelectorAll(selector);
    const attrName = selector.slice(1, -1); // e.g. 'data-class'
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(attrName);
        if (val) {
          this.config[field] = val;
          this._saveAndEmit();
        }
      });
    });
  }

  _syncUI() {
    if (!this.overlay) return;
    const syncGroup = (attr, value) => {
      this.overlay.querySelectorAll(`[${attr}]`).forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute(attr) === value);
      });
    };

    syncGroup('data-class', this.config.classId);
    syncGroup('data-headgear', this.config.headgear);
    syncGroup('data-mantle', this.config.mantle);
    syncGroup('data-robe', this.config.robe);
    syncGroup('data-accent', this.config.accent);

    if (this.classDescEl) {
      this.classDescEl.textContent =
        CLASS_DESCRIPTIONS[this.config.classId] || CLASS_DESCRIPTIONS.shadowRonin;
    }
  }

  exportConfig() {
    return { ...this.config };
  }

  loadConfig(raw, emit = true) {
    if (!raw || typeof raw !== 'object') {
      this.config = { ...DEFAULT_CONFIG };
    } else {
      this.config = {
        classId: raw.classId || DEFAULT_CONFIG.classId,
        headgear: raw.headgear || DEFAULT_CONFIG.headgear,
        mantle: raw.mantle || DEFAULT_CONFIG.mantle,
        robe: raw.robe || DEFAULT_CONFIG.robe,
        accent: raw.accent || DEFAULT_CONFIG.accent,
      };
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // Ignore storage quota errors
    }
    this._syncUI();
    if (emit && this._onChange) {
      this._onChange({ ...this.config });
    }
  }

  open() {
    this.isOpen = true;
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  close() {
    this.isOpen = false;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this._onClose) {
      this._onClose();
    }
  }
}
