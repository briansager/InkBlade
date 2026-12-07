import {
  TALISMAN_CATALOG,
  BOSS_TO_TALISMAN,
  MAX_EQUIPPED_TALISMANS,
} from './Talismans.js';

const STORAGE_KEY = 'inkblade_inventory_v1';

export const MAX_UPGRADE_LEVEL = 5;
export const BASE_GOURD_CHARGES = 3;
export const MAX_GOURD_CHARGES = 6;

export const UPGRADE_COSTS = [
  null,
  { stones: 1, ink: 120 }, // +1
  { stones: 2, ink: 220 }, // +2
  { stones: 3, ink: 340 }, // +3 (Trail Evolution I)
  { stones: 4, ink: 480 }, // +4
  { stones: 5, ink: 650 }, // +5 (Sovereign Trail Evolution II)
];

export const WEAPON_CATALOG = {
  twinBlades: {
    id: 'twinBlades',
    name: 'TWIN INK BLADES',
    shortName: 'TWIN BLADES',
    starter: true,
    comboSteps: 4,
    baseAtk: 15,
    basePosture: 20,
    dualTrail: true,
    trailColor: 0xd9262e,
    desc: 'Fast 4-hit agile dual slashes with +20% Ghoststep posture bonus.',
    source: 'Starter Weapon',
  },
  odachi: {
    id: 'odachi',
    name: 'HEAVY ODACHI',
    shortName: 'ODACHI',
    starter: true,
    comboSteps: 3,
    baseAtk: 28,
    basePosture: 42,
    dualTrail: false,
    trailColor: 0xdba33b,
    desc: 'Wide 3-hit sweeping arcs with crushing Sha-Chi posture break.',
    source: 'Starter Weapon',
  },
  lotusSpear: {
    id: 'lotusSpear',
    name: 'CRIMSON LOTUS SPEAR',
    shortName: 'LOTUS SPEAR',
    starter: false,
    comboSteps: 3,
    baseAtk: 23,
    basePosture: 32,
    dualTrail: false,
    trailColor: 0xe6353b,
    desc: 'Long-reach piercing thrusts & wide sweeps with extended range.',
    source: 'Chest · Autumn Bamboo Gorge',
  },
  ironStaff: {
    id: 'ironStaff',
    name: 'MOUNTAIN IRON STAFF',
    shortName: 'IRON STAFF',
    starter: false,
    comboSteps: 3,
    baseAtk: 26,
    basePosture: 48,
    dualTrail: false,
    trailColor: 0xc2a858,
    desc: 'Heavy blunt bo-staff whose finisher & heavy slam unleash radial ink shockwaves.',
    source: 'Chest · Shan Shui Summit Ledge',
  },
  shadowSickles: {
    id: 'shadowSickles',
    name: 'SHADOW TWIN SICKLES',
    shortName: 'SHADOW SICKLES',
    starter: false,
    comboSteps: 4,
    baseAtk: 17,
    basePosture: 24,
    dualTrail: true,
    trailColor: 0x4b78ff,
    desc: 'Ultra-fast flanking dual-sickle flurry with +25% Perfect Dodge & Switch-Strike recovery.',
    source: 'Chest · Shadow River Arch',
  },
};

export const WEAPON_IDS = Object.keys(WEAPON_CATALOG);

export const TREASURE_CHESTS = [
  {
    id: 'chest_shrine_grove',
    name: 'Sakura Sanctuary Cache',
    x: 14.5,
    z: 38.0,
    reward: { stones: 2, ink: 180, dew: 1 },
  },
  {
    id: 'chest_bridge_arch',
    name: 'Ink-Span Riverbank Chest',
    x: 10.0,
    z: -1.5,
    reward: { stones: 2, ink: 220 },
  },
  {
    id: 'chest_bamboo_spear',
    name: 'Emerald Bamboo Sea Reliquary',
    x: 106.0,
    z: 34.0,
    reward: { weaponId: 'lotusSpear', stones: 1, ink: 150 },
  },
  {
    id: 'chest_summit_staff',
    name: 'Golden Ginkgo Summit Chest',
    x: -106.0,
    z: -32.0,
    reward: { weaponId: 'ironStaff', stones: 1, ink: 150 },
  },
  {
    id: 'chest_gorge_sickles',
    name: 'Indigo Wisteria Arch Coffer',
    x: -90.0,
    z: 68.0,
    reward: { weaponId: 'shadowSickles', stones: 1, ink: 150 },
  },
  {
    id: 'chest_ruins_back',
    name: 'Crimson Maple Sanctuary Chest',
    x: 12.0,
    z: -114.0,
    reward: { stones: 3, ink: 320, dew: 1 },
  },
  {
    id: 'chest_east_bridge',
    name: 'Emerald Crossing Overlook Chest',
    x: 78.0,
    z: -26.0,
    reward: { stones: 3, ink: 280, dew: 1 },
  },
];

export class Inventory {
  constructor() {
    this.state = this._load();
  }

  _defaultState() {
    return {
      unlockedWeapons: ['twinBlades', 'odachi'],
      primarySlot: 'twinBlades',
      secondarySlot: 'odachi',
      activeSlotIndex: 0, // 0 = primary, 1 = secondary
      upgradeLevels: {
        twinBlades: 0,
        odachi: 0,
        lotusSpear: 0,
        ironStaff: 0,
        shadowSickles: 0,
      },
      forgingStones: 1,
      spiritInk: 100,
      openedChests: [],
      gourdMaxCharges: BASE_GOURD_CHARGES,
      gourdCharges: BASE_GOURD_CHARGES,
      gourdDew: 0,
      unlockedTalismans: [],
      equippedTalismans: [],
    };
  }

  _load() {
    const def = this._defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      const maxGourd = Math.max(
        BASE_GOURD_CHARGES,
        Math.min(MAX_GOURD_CHARGES, Number(p.gourdMaxCharges) || BASE_GOURD_CHARGES)
      );
      return {
        unlockedWeapons: Array.isArray(p.unlockedWeapons)
          ? p.unlockedWeapons
          : def.unlockedWeapons,
        primarySlot: WEAPON_CATALOG[p.primarySlot] ? p.primarySlot : def.primarySlot,
        secondarySlot: WEAPON_CATALOG[p.secondarySlot] ? p.secondarySlot : def.secondarySlot,
        activeSlotIndex: p.activeSlotIndex === 1 ? 1 : 0,
        upgradeLevels: { ...def.upgradeLevels, ...(p.upgradeLevels || {}) },
        forgingStones: typeof p.forgingStones === 'number' ? p.forgingStones : def.forgingStones,
        spiritInk: typeof p.spiritInk === 'number' ? p.spiritInk : def.spiritInk,
        openedChests: Array.isArray(p.openedChests) ? p.openedChests : [],
        gourdMaxCharges: maxGourd,
        gourdCharges:
          typeof p.gourdCharges === 'number'
            ? Math.max(0, Math.min(maxGourd, p.gourdCharges))
            : maxGourd,
        gourdDew: typeof p.gourdDew === 'number' ? Math.max(0, p.gourdDew) : 0,
        unlockedTalismans: Array.isArray(p.unlockedTalismans)
          ? p.unlockedTalismans.filter((id) => Boolean(TALISMAN_CATALOG[id]))
          : [],
        equippedTalismans: Array.isArray(p.equippedTalismans)
          ? p.equippedTalismans.filter((id) => Boolean(TALISMAN_CATALOG[id])).slice(0, MAX_EQUIPPED_TALISMANS)
          : [],
      };
    } catch {
      return def;
    }
  }

  exportState() {
    return {
      ...this.state,
      unlockedWeapons: [...this.state.unlockedWeapons],
      upgradeLevels: { ...this.state.upgradeLevels },
      openedChests: [...this.state.openedChests],
      unlockedTalismans: [...this.state.unlockedTalismans],
      equippedTalismans: [...this.state.equippedTalismans],
    };
  }

  loadState(raw) {
    const def = this._defaultState();
    if (!raw || typeof raw !== 'object') {
      this.state = def;
    } else {
      const maxGourd = Math.max(
        BASE_GOURD_CHARGES,
        Math.min(MAX_GOURD_CHARGES, Number(raw.gourdMaxCharges) || BASE_GOURD_CHARGES)
      );
      this.state = {
        unlockedWeapons: Array.isArray(raw.unlockedWeapons)
          ? [...raw.unlockedWeapons]
          : def.unlockedWeapons,
        primarySlot: WEAPON_CATALOG[raw.primarySlot] ? raw.primarySlot : def.primarySlot,
        secondarySlot: WEAPON_CATALOG[raw.secondarySlot] ? raw.secondarySlot : def.secondarySlot,
        activeSlotIndex: raw.activeSlotIndex === 1 ? 1 : 0,
        upgradeLevels: { ...def.upgradeLevels, ...(raw.upgradeLevels || {}) },
        forgingStones: typeof raw.forgingStones === 'number' ? raw.forgingStones : def.forgingStones,
        spiritInk: typeof raw.spiritInk === 'number' ? raw.spiritInk : def.spiritInk,
        openedChests: Array.isArray(raw.openedChests) ? [...raw.openedChests] : [],
        gourdMaxCharges: maxGourd,
        gourdCharges:
          typeof raw.gourdCharges === 'number'
            ? Math.max(0, Math.min(maxGourd, raw.gourdCharges))
            : maxGourd,
        gourdDew: typeof raw.gourdDew === 'number' ? Math.max(0, raw.gourdDew) : 0,
        unlockedTalismans: Array.isArray(raw.unlockedTalismans)
          ? raw.unlockedTalismans.filter((id) => Boolean(TALISMAN_CATALOG[id]))
          : [],
        equippedTalismans: Array.isArray(raw.equippedTalismans)
          ? raw.equippedTalismans.filter((id) => Boolean(TALISMAN_CATALOG[id])).slice(0, MAX_EQUIPPED_TALISMANS)
          : [],
      };
    }
    this.save();
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
  }

  getActiveWeaponId() {
    return this.state.activeSlotIndex === 0
      ? this.state.primarySlot
      : this.state.secondarySlot;
  }

  toggleActiveSlot() {
    this.state.activeSlotIndex = this.state.activeSlotIndex === 0 ? 1 : 0;
    this.save();
    return this.getActiveWeaponId();
  }

  isUnlocked(weaponId) {
    return this.state.unlockedWeapons.includes(weaponId);
  }

  getUpgradeLevel(weaponId) {
    return this.state.upgradeLevels[weaponId] || 0;
  }

  getDamageMultiplier(weaponId) {
    return 1 + this.getUpgradeLevel(weaponId) * 0.12;
  }

  getPostureMultiplier(weaponId) {
    return 1 + this.getUpgradeLevel(weaponId) * 0.1;
  }

  getNextUpgradeCost(weaponId) {
    const lvl = this.getUpgradeLevel(weaponId);
    if (lvl >= MAX_UPGRADE_LEVEL) return null;
    return UPGRADE_COSTS[lvl + 1];
  }

  canUpgrade(weaponId) {
    if (!this.isUnlocked(weaponId)) return false;
    const cost = this.getNextUpgradeCost(weaponId);
    if (!cost) return false;
    return this.state.forgingStones >= cost.stones && this.state.spiritInk >= cost.ink;
  }

  upgradeWeapon(weaponId) {
    if (!this.canUpgrade(weaponId)) return false;
    const cost = this.getNextUpgradeCost(weaponId);
    this.state.forgingStones -= cost.stones;
    this.state.spiritInk -= cost.ink;
    this.state.upgradeLevels[weaponId] = this.getUpgradeLevel(weaponId) + 1;
    this.save();
    return true;
  }

  equipSlot(slotIndex, weaponId) {
    if (!this.isUnlocked(weaponId)) return false;
    if (slotIndex === 0) {
      // Swap if already in secondary slot
      if (this.state.secondarySlot === weaponId) {
        this.state.secondarySlot = this.state.primarySlot;
      }
      this.state.primarySlot = weaponId;
    } else {
      if (this.state.primarySlot === weaponId) {
        this.state.primarySlot = this.state.secondarySlot;
      }
      this.state.secondarySlot = weaponId;
    }
    this.save();
    return true;
  }

  isChestOpened(chestId) {
    return this.state.openedChests.includes(chestId);
  }

  resetChestsForNgPlus() {
    this.state.openedChests = [];
    this.save();
  }

  openChest(chestDef) {
    if (this.isChestOpened(chestDef.id)) return null;
    this.state.openedChests.push(chestDef.id);

    const reward = chestDef.reward || {};
    let unlockedWeaponName = null;
    if (reward.weaponId && !this.isUnlocked(reward.weaponId)) {
      this.state.unlockedWeapons.push(reward.weaponId);
      unlockedWeaponName = WEAPON_CATALOG[reward.weaponId].name;
    }
    if (reward.stones) this.state.forgingStones += reward.stones;
    if (reward.ink) this.state.spiritInk += reward.ink;
    if (reward.dew) this.state.gourdDew += reward.dew;

    this.save();
    return {
      weaponName: unlockedWeaponName,
      stones: reward.stones || 0,
      ink: reward.ink || 0,
      dew: reward.dew || 0,
    };
  }

  // --- Ink Healing Gourd ---
  consumeGourdCharge() {
    if (this.state.gourdCharges <= 0) return false;
    this.state.gourdCharges -= 1;
    this.save();
    return true;
  }

  refillGourd() {
    this.state.gourdCharges = this.state.gourdMaxCharges;
    this.save();
  }

  getGourdUpgradeInkCost() {
    return 120 + (this.state.gourdMaxCharges - BASE_GOURD_CHARGES) * 100;
  }

  canUpgradeGourd() {
    if (this.state.gourdMaxCharges >= MAX_GOURD_CHARGES) return false;
    return this.state.gourdDew >= 1 && this.state.spiritInk >= this.getGourdUpgradeInkCost();
  }

  upgradeGourd() {
    if (!this.canUpgradeGourd()) return false;
    this.state.gourdDew -= 1;
    this.state.spiritInk -= this.getGourdUpgradeInkCost();
    this.state.gourdMaxCharges = Math.min(MAX_GOURD_CHARGES, this.state.gourdMaxCharges + 1);
    this.state.gourdCharges = this.state.gourdMaxCharges;
    this.save();
    return true;
  }

  // --- Boss Talismans (2 Active Attunement Slots) ---
  isTalismanUnlocked(id) {
    return this.state.unlockedTalismans.includes(id);
  }

  hasTalisman(id) {
    return this.state.equippedTalismans.includes(id);
  }

  toggleEquipTalisman(id) {
    if (!this.isTalismanUnlocked(id)) return false;
    const idx = this.state.equippedTalismans.indexOf(id);
    if (idx >= 0) {
      this.state.equippedTalismans.splice(idx, 1);
    } else {
      if (this.state.equippedTalismans.length >= MAX_EQUIPPED_TALISMANS) {
        this.state.equippedTalismans.shift();
      }
      this.state.equippedTalismans.push(id);
    }
    this.save();
    return true;
  }

  unlockTalismanForBoss(bossId) {
    const talismanId = BOSS_TO_TALISMAN[bossId];
    if (!talismanId || !TALISMAN_CATALOG[talismanId]) {
      return { talisman: null, dew: 0 };
    }
    if (this.isTalismanUnlocked(talismanId)) {
      return { talisman: null, dew: 0 };
    }
    this.state.unlockedTalismans.push(talismanId);
    this.state.gourdDew += 1;
    this.save();
    return { talisman: TALISMAN_CATALOG[talismanId], dew: 1 };
  }

  awardSpiritInk(baseAmount, applyTalismanBonus = true) {
    const mult = applyTalismanBonus && this.hasTalisman('mirageVeilFang') ? 1.25 : 1.0;
    const gained = Math.round(baseAmount * mult);
    this.state.spiritInk += gained;
    this.save();
    return gained;
  }

  awardBossKill(bossId) {
    const stones = bossId === 'zenko' || bossId === 'kurogane' ? 3 : 2;
    const inkMult = this.hasTalisman('mirageVeilFang') ? 1.25 : 1.0;
    const ink = Math.round(350 * inkMult);
    this.state.forgingStones += stones;
    this.state.spiritInk += ink;
    const firstDrop = this.unlockTalismanForBoss(bossId);
    this.save();
    return { stones, ink, talisman: firstDrop.talisman, dew: firstDrop.dew };
  }
}
