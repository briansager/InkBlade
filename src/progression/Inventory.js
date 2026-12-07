const STORAGE_KEY = 'inkblade_inventory_v1';

export const MAX_UPGRADE_LEVEL = 5;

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
    name: 'Wayfarer Shrine Cache',
    x: 10.5,
    z: 26.5,
    reward: { stones: 2, ink: 180 },
  },
  {
    id: 'chest_bridge_arch',
    name: 'Ink-Span Riverbank Chest',
    x: 7.2,
    z: -2.2,
    reward: { stones: 2, ink: 220 },
  },
  {
    id: 'chest_bamboo_spear',
    name: 'Autumn Bamboo Gorge Reliquary',
    x: 56.5,
    z: 20.5,
    reward: { weaponId: 'lotusSpear', stones: 1, ink: 150 },
  },
  {
    id: 'chest_summit_staff',
    name: 'Shan Shui Summit Ledge Chest',
    x: -57.5,
    z: -16.5,
    reward: { weaponId: 'ironStaff', stones: 1, ink: 150 },
  },
  {
    id: 'chest_gorge_sickles',
    name: 'Shadow River Arch Coffer',
    x: -48.5,
    z: 34.0,
    reward: { weaponId: 'shadowSickles', stones: 1, ink: 150 },
  },
  {
    id: 'chest_ruins_back',
    name: 'Misty Paifang Sanctuary Chest',
    x: 8.0,
    z: -62.5,
    reward: { stones: 3, ink: 320 },
  },
  {
    id: 'chest_east_bridge',
    name: 'Autumn Crossing Overlook Chest',
    x: 41.5,
    z: -26.5,
    reward: { stones: 3, ink: 280 },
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
    };
  }

  _load() {
    const def = this._defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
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
    };
  }

  loadState(raw) {
    const def = this._defaultState();
    if (!raw || typeof raw !== 'object') {
      this.state = def;
    } else {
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

    this.save();
    return {
      weaponName: unlockedWeaponName,
      stones: reward.stones || 0,
      ink: reward.ink || 0,
    };
  }

  awardBossKill(bossId) {
    const stones = bossId === 'zenko' || bossId === 'kurogane' ? 3 : 2;
    const ink = 350;
    this.state.forgingStones += stones;
    this.state.spiritInk += ink;
    this.save();
    return { stones, ink };
  }
}
