import { CHARACTER_CLASSES } from '../entities/Fighter.js';

const SLOT_PREFIX = 'inkblade_save_slot_';
const ACTIVE_SLOT_KEY = 'inkblade_active_slot';
const LEGACY_CHAR_KEY = 'inkblade_character_v1';
const LEGACY_INV_KEY = 'inkblade_inventory_v1';
const LEGACY_SLAIN_KEY = 'inkblade_slain_bosses_v1';

export class SaveManager {
  constructor() {
    this.activeSlot = this._loadActiveSlotIndex();
    this._migrateLegacyIntoSlot1();
  }

  _loadActiveSlotIndex() {
    try {
      const n = Number(localStorage.getItem(ACTIVE_SLOT_KEY));
      return n >= 1 && n <= 3 ? n : 1;
    } catch {
      return 1;
    }
  }

  _slotKey(slotNum) {
    return `${SLOT_PREFIX}${slotNum}`;
  }

  _migrateLegacyIntoSlot1() {
    try {
      if (localStorage.getItem(this._slotKey(1))) return;
      const legacyChar = localStorage.getItem(LEGACY_CHAR_KEY);
      const legacyInv = localStorage.getItem(LEGACY_INV_KEY);
      const legacySlain = localStorage.getItem(LEGACY_SLAIN_KEY);
      if (!legacyChar && !legacyInv && !legacySlain) return;

      const migrated = {
        version: 1,
        slot: 1,
        updatedAt: Date.now(),
        character: legacyChar ? JSON.parse(legacyChar) : null,
        inventory: legacyInv ? JSON.parse(legacyInv) : null,
        slainBossIds: legacySlain ? JSON.parse(legacySlain) : [],
        progression: null,
      };
      localStorage.setItem(this._slotKey(1), JSON.stringify(migrated));
    } catch {
      // Ignore storage errors
    }
  }

  setActiveSlot(slotNum) {
    if (slotNum < 1 || slotNum > 3) return;
    this.activeSlot = slotNum;
    try {
      localStorage.setItem(ACTIVE_SLOT_KEY, String(slotNum));
    } catch {
      // Ignore
    }
  }

  readSlot(slotNum) {
    try {
      const raw = localStorage.getItem(this._slotKey(slotNum));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      const cycle = Number(parsed.ngPlusCycle);
      return {
        ...parsed,
        ngPlusCycle: Number.isFinite(cycle) && cycle >= 0 ? Math.floor(cycle) : 0,
        sovereignDefeated: Boolean(parsed.sovereignDefeated),
        slainBossIds: Array.isArray(parsed.slainBossIds) ? parsed.slainBossIds : [],
        killCounts:
          parsed.killCounts && typeof parsed.killCounts === 'object' ? parsed.killCounts : {},
        factions:
          parsed.factions && typeof parsed.factions === 'object' ? parsed.factions : null,
        quests:
          parsed.quests && typeof parsed.quests === 'object' ? parsed.quests : null,
      };
    } catch {
      return null;
    }
  }

  saveSlot(slotNum, data) {
    const cycle = Number(data?.ngPlusCycle);
    const payload = {
      version: 1,
      slot: slotNum,
      updatedAt: Date.now(),
      character: data.character || null,
      progression: data.progression || null,
      inventory: data.inventory || null,
      slainBossIds: Array.isArray(data.slainBossIds) ? [...data.slainBossIds] : [],
      ngPlusCycle: Number.isFinite(cycle) && cycle >= 0 ? Math.floor(cycle) : 0,
      sovereignDefeated: Boolean(data.sovereignDefeated),
      killCounts: data.killCounts && typeof data.killCounts === 'object' ? { ...data.killCounts } : {},
      factions: data.factions && typeof data.factions === 'object' ? data.factions : null,
      quests: data.quests && typeof data.quests === 'object' ? data.quests : null,
    };
    try {
      localStorage.setItem(this._slotKey(slotNum), JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
    return payload;
  }

  saveActive(data) {
    return this.saveSlot(this.activeSlot, data);
  }

  deleteSlot(slotNum) {
    try {
      localStorage.removeItem(this._slotKey(slotNum));
    } catch {
      // Ignore
    }
  }

  getSlotSummaries() {
    return [1, 2, 3].map((slot) => {
      const data = this.readSlot(slot);
      if (!data) {
        return {
          slot,
          empty: true,
          active: slot === this.activeSlot,
        };
      }

      const classId = data.character?.classId || 'shadowRonin';
      const className = (CHARACTER_CLASSES[classId] || CHARACTER_CLASSES.shadowRonin).name;
      const level = data.progression?.level || 1;
      const bossesSlain = Array.isArray(data.slainBossIds) ? data.slainBossIds.length : 0;
      const weaponsCount = Array.isArray(data.inventory?.unlockedWeapons)
        ? data.inventory.unlockedWeapons.length
        : 1;

      return {
        slot,
        empty: false,
        active: slot === this.activeSlot,
        className,
        level,
        bossesSlain,
        weaponsCount,
        ngPlusCycle: Math.max(0, Number(data.ngPlusCycle) || 0),
        sovereignDefeated: Boolean(data.sovereignDefeated),
        updatedAt: data.updatedAt || Date.now(),
      };
    });
  }

  exportSlotJson(slotNum) {
    const data = this.readSlot(slotNum) || {
      version: 1,
      slot: slotNum,
      updatedAt: Date.now(),
      character: null,
      progression: null,
      inventory: null,
      slainBossIds: [],
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inkblade-slot-${slotNum}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  importSlotJson(slotNum, rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== 'object') return false;
      this.saveSlot(slotNum, parsed);
      return true;
    } catch {
      return false;
    }
  }
}
