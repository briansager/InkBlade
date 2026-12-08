import {
  TALISMAN_CATALOG,
  BOSS_TO_TALISMAN,
  MAX_EQUIPPED_TALISMANS,
} from './Talismans.js';
import {
  ARMOR_SLOTS,
  ARMOR_SETS,
  getArmorPieceId,
  computeArmorModifiers,
} from './ArmorCatalog.js';
import { PILL_CATALOG, PILL_IDS } from './PillCatalog.js';
import { MOUNT_CATALOG } from '../world/MountSystem.js';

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
  barehanded: {
    id: 'barehanded',
    name: 'BAREHANDED MARTIAL ARTS',
    shortName: 'BAREHANDED',
    isBarehanded: true,
    starter: true,
    comboSteps: 4,
    baseAtk: 17,
    basePosture: 28,
    spdRating: 1.22,
    rangeMeters: 2.8,
    critChance: 0.16,
    scaling: 'AGI/SPI',
    dualTrail: true,
    trailColor: 0xf2c95c,
    desc: 'Empty-handed Murim Qinggong: +22% run/sprint speed, higher leaps, lightning punches/kicks & Eight-Trigram Qi Palm Blast.',
    source: 'Innate Murim Style [0]',
  },
  twinBlades: {
    id: 'twinBlades',
    name: 'TWIN INK BLADES',
    shortName: 'TWIN BLADES',
    starter: true,
    comboSteps: 4,
    baseAtk: 18,
    basePosture: 22,
    spdRating: 1.18,
    rangeMeters: 2.9,
    critChance: 0.18,
    scaling: 'AGI',
    dualTrail: true,
    trailColor: 0xd9262e,
    desc: 'Fast 4-hit agile dual slashes with +20% Ghoststep posture bonus & high critical rate.',
    source: 'Starter Weapon',
  },
  odachi: {
    id: 'odachi',
    name: 'HEAVY ODACHI',
    shortName: 'ODACHI',
    starter: true,
    comboSteps: 4,
    baseAtk: 30,
    basePosture: 44,
    spdRating: 0.94,
    rangeMeters: 3.6,
    critChance: 0.12,
    scaling: 'STR',
    dualTrail: false,
    trailColor: 0xdba33b,
    desc: 'Wide two-handed samurai arcs with heavy Strength scaling and crushing Sha-Chi posture break.',
    source: 'Starter Weapon',
  },
  ironFan: {
    id: 'ironFan',
    name: 'IRON-RIBBED FOLDING FAN',
    shortName: 'IRON FAN',
    starter: true,
    comboSteps: 4,
    baseAtk: 20,
    basePosture: 24,
    spdRating: 1.16,
    rangeMeters: 3.2,
    critChance: 0.2,
    scaling: 'AGI/SPI',
    dualTrail: false,
    trailColor: 0x52c8e8,
    desc: 'Metallic-silk Tessen fan snapping open on swings; razor wind-waves & boomerang fan-toss Heavy.',
    source: 'Murim Arsenal',
  },
  greatsword: {
    id: 'greatsword',
    name: 'XUAN IRON GREATSWORD',
    shortName: 'GREATSWORD',
    starter: true,
    comboSteps: 4,
    baseAtk: 39,
    basePosture: 60,
    spdRating: 0.84,
    rangeMeters: 4.3,
    critChance: 0.1,
    scaling: 'STR',
    dualTrail: false,
    trailColor: 0xe85a28,
    hasHyperArmor: true,
    desc: 'Colossal blackened-steel Zhanmadao carried over the shoulder; hyper-armor trades & ground-cracking slam.',
    source: 'Murim Arsenal',
  },
  steelUmbrella: {
    id: 'steelUmbrella',
    name: 'BLADED STEEL UMBRELLA',
    shortName: 'STEEL UMBRELLA',
    starter: true,
    comboSteps: 4,
    baseAtk: 24,
    basePosture: 36,
    spdRating: 1.06,
    rangeMeters: 3.4,
    critChance: 0.14,
    scaling: 'AGI/SPI',
    dualTrail: false,
    trailColor: 0xe6354e,
    desc: 'Jianghu steel parasol: opens into a spinning shield on Block/Deflect, closes for razor thrusts & petal whirlwind Heavy.',
    source: 'Murim Arsenal',
  },
  lotusSpear: {
    id: 'lotusSpear',
    name: 'CRIMSON LOTUS SPEAR',
    shortName: 'LOTUS SPEAR',
    starter: false,
    comboSteps: 4,
    baseAtk: 26,
    basePosture: 34,
    spdRating: 1.05,
    rangeMeters: 4.2,
    critChance: 0.15,
    scaling: 'STR/AGI',
    dualTrail: false,
    trailColor: 0xe6353b,
    desc: 'Long-reach two-handed piercing thrusts & sweeping arcs controlling mid-range engagements.',
    source: 'Chest · Emerald Bamboo Sea',
  },
  ironStaff: {
    id: 'ironStaff',
    name: 'MOUNTAIN IRON STAFF',
    shortName: 'IRON STAFF',
    starter: false,
    comboSteps: 4,
    baseAtk: 29,
    basePosture: 52,
    spdRating: 0.96,
    rangeMeters: 3.8,
    critChance: 0.1,
    scaling: 'STR',
    dualTrail: false,
    trailColor: 0xc2a858,
    desc: 'Heavy Shaolin iron bo-staff whose finishers unleash radial posture-shattering shockwaves.',
    source: 'Chest · Golden Ginkgo Summit',
  },
  shadowSickles: {
    id: 'shadowSickles',
    name: 'SHADOW TWIN SICKLES',
    shortName: 'SHADOW SICKLES',
    starter: false,
    comboSteps: 4,
    baseAtk: 20,
    basePosture: 26,
    spdRating: 1.24,
    rangeMeters: 2.9,
    critChance: 0.24,
    scaling: 'AGI',
    dualTrail: true,
    trailColor: 0x4b78ff,
    desc: 'Ultra-fast flanking dual-sickle flurry with top critical rate & +25% Perfect Dodge recovery.',
    source: 'Chest · Indigo Wisteria Gorge',
  },
};

/**
 * M19: Crisp Hand-Brushed Custom SVG Weapon Icons for HUD, Armory & Dojo!
 */
export function getWeaponSvgIcon(weaponId) {
  const icons = {
    barehanded:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M7 13V7.5a1.5 1.5 0 0 1 3 0V11h1V6a1.5 1.5 0 0 1 3 0v5h1V7.5a1.5 1.5 0 0 1 3 0V14c0 3.6-2.5 6-6 6H9.8C7.6 20 6 18.4 6 16.2V13h1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 10.5l-2 2M19 6l2-2" stroke="#f2c95c" stroke-width="1.6" stroke-linecap="round"/></svg>',
    twinBlades:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M4 19l5-5m0 0L19 4l-1.5 5.5L9 14zm-1.5-1.5L11 16M20 19l-5-5m0 0L5 4l1.5 5.5L15 14zm1.5-1.5L13 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    odachi:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M4 20l4.5-4.5M7 14l3 3M9.2 14.8C13.5 10.5 17 6.5 20.5 3.5c-1.5 4-5.2 8.2-9.5 12.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ironFan:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M12 19L4 9.5a11 11 0 0 1 16 0L12 19z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 19V7M12 19l-4.2-10.5M12 19l4.2-10.5" stroke="currentColor" stroke-width="1.2"/></svg>',
    greatsword:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M4 20l3.5-3.5M6 14.5l3.5 3.5M8.5 15.5l9-9 2.5-3.5-3.5 2.5-9 9z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="3.5" cy="20.5" r="1.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    steelUmbrella:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M3.5 13a8.5 8.5 0 0 1 17 0H3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 4.5V2.5M12 13v6.5a1.8 1.8 0 0 1-3.6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    lotusSpear:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M4 20L16.5 7.5M14.5 5.5l6-2-2 6-4-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 11l3 1.5" stroke="#e6353b" stroke-width="1.8" stroke-linecap="round"/></svg>',
    ironStaff:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M4.5 19.5l15-15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="2" fill="none" stroke="#dca83b" stroke-width="1.4"/><path d="M7.5 13.5l3 3M13.5 7.5l3 3" stroke="#dca83b" stroke-width="1.4"/></svg>',
    shadowSickles:
      '<svg viewBox="0 0 24 24" class="wpn-svg" aria-hidden="true"><path d="M6 20l4-6c3.5-1.2 6.5-4.2 7-8.5-3.2 2-6 3-9 2.5L10 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 20l-2-3.5" stroke="#4b78ff" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };
  return icons[weaponId] || icons.twinBlades;
}

export const WEAPON_IDS = Object.keys(WEAPON_CATALOG);
export const STARTER_WEAPON_IDS = ['barehanded'];

export const WEAPON_UNLOCK_COSTS = {
  twinBlades: { stones: 0, ink: 120 },
  odachi: { stones: 1, ink: 160 },
  ironFan: { stones: 1, ink: 150 },
  steelUmbrella: { stones: 1, ink: 180 },
  greatsword: { stones: 2, ink: 220 },
};

export const TREASURE_CHESTS = [
  {
    id: 'chest_shrine_grove',
    name: 'Bamboo Forkroad Weapon Cache',
    x: -1362.0,
    z: 1478.0,
    reward: { weaponId: 'twinBlades', stones: 2, ink: 180, dew: 1 },
  },
  {
    id: 'chest_bridge_arch',
    name: 'Wayfarer Overlook Cliff Chest',
    x: -820.0,
    z: 1180.0,
    reward: { stones: 2, ink: 240 },
  },
  {
    id: 'chest_bamboo_spear',
    name: 'Emerald Bamboo Sea Reliquary',
    x: 1995.0,
    z: 446.0,
    reward: { weaponId: 'lotusSpear', stones: 1, ink: 160 },
  },
  {
    id: 'chest_summit_staff',
    name: 'Golden Ginkgo Summit Chest',
    x: -2390.0,
    z: -582.0,
    reward: { weaponId: 'ironStaff', stones: 1, ink: 160 },
  },
  {
    id: 'chest_gorge_sickles',
    name: 'Indigo Wisteria Arch Coffer',
    x: -2514.0,
    z: 1206.0,
    reward: { weaponId: 'shadowSickles', stones: 1, ink: 160 },
  },
  {
    id: 'chest_ruins_back',
    name: 'Crimson Maple Sanctuary Chest',
    x: 28.0,
    z: -2296.0,
    reward: { stones: 3, ink: 340, dew: 1 },
  },
  {
    id: 'chest_east_bridge',
    name: 'Jade Lotus Lakeside Chest',
    x: 2088.0,
    z: -948.0,
    reward: { stones: 3, ink: 300, dew: 1 },
  },
];

export class Inventory {
  constructor() {
    this.state = this._load();
  }

  _defaultState() {
    return {
      unlockedWeapons: [...STARTER_WEAPON_IDS],
      primarySlot: 'barehanded',
      secondarySlot: 'barehanded',
      activeSlotIndex: 2, // M16: Start Barehanded by default (+22% Qinggong speed!)
      lastWeaponSlotIndex: 0,
      upgradeLevels: {
        barehanded: 0,
        twinBlades: 0,
        odachi: 0,
        ironFan: 0,
        greatsword: 0,
        steelUmbrella: 0,
        lotusSpear: 0,
        ironStaff: 0,
        shadowSickles: 0,
      },
      unlockedArmor: ARMOR_SLOTS.map((slot) => getArmorPieceId('initiate', slot)),
      equippedArmor: {
        head: 'initiate',
        chest: 'initiate',
        bracers: 'initiate',
        greaves: 'initiate',
      },
      forgingStones: 2,
      spiritInk: 180,
      openedChests: [],
      gourdMaxCharges: BASE_GOURD_CHARGES,
      gourdCharges: BASE_GOURD_CHARGES,
      gourdDew: 0,
      unlockedTalismans: [],
      equippedTalismans: [],
      // M18: Murim Enhancement Pills, Mounts & Villager Bounties
      pills: {
        juqiDan: 2,
        cuitiDan: 1,
        xueshaDan: 1,
        qingfengDan: 1,
        jiutianSui: 0,
      },
      activePillId: 'juqiDan',
      marrowStockUsed: 0,
      marrowBonusHp: 0,
      unlockedMounts: [],
      activeMountId: null,
      activeBounty: null,
      completedBounties: 0,
    };
  }

  _sanitizePills(raw) {
    const out = { juqiDan: 0, cuitiDan: 0, xueshaDan: 0, qingfengDan: 0, jiutianSui: 0 };
    if (raw && typeof raw === 'object') {
      PILL_IDS.forEach((id) => {
        const n = Number(raw[id]);
        out[id] = Number.isFinite(n) ? Math.max(0, Math.min(PILL_CATALOG[id].maxStack, Math.floor(n))) : 0;
      });
    } else {
      out.juqiDan = 2;
      out.cuitiDan = 1;
      out.xueshaDan = 1;
      out.qingfengDan = 1;
    }
    return out;
  }

  _sanitizeMounts(list) {
    return Array.isArray(list) ? [...new Set(list.filter((id) => Boolean(MOUNT_CATALOG[id])))] : [];
  }

  _sanitizeArmorUnlocked(list) {
    const set = new Set(Array.isArray(list) ? list.filter((id) => typeof id === 'string') : []);
    ARMOR_SLOTS.forEach((slot) => set.add(getArmorPieceId('initiate', slot)));
    return [...set];
  }

  _sanitizeEquippedArmor(raw, unlockedArmor) {
    const out = {};
    const unlockedSet = new Set(unlockedArmor);
    for (const slot of ARMOR_SLOTS) {
      const candidate = raw && typeof raw[slot] === 'string' ? raw[slot] : 'initiate';
      const pieceId = getArmorPieceId(candidate, slot);
      out[slot] = ARMOR_SETS[candidate] && unlockedSet.has(pieceId) ? candidate : 'initiate';
    }
    return out;
  }

  _ensureStarterWeapons(list) {
    const set = new Set(Array.isArray(list) ? list.filter((id) => Boolean(WEAPON_CATALOG[id])) : []);
    STARTER_WEAPON_IDS.forEach((id) => set.add(id));
    return [...set];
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
      const slotIdx = p.activeSlotIndex === 2 ? 2 : p.activeSlotIndex === 1 ? 1 : 0;
      const unlockedWeapons = this._ensureStarterWeapons(p.unlockedWeapons);
      const unlockedArmor = this._sanitizeArmorUnlocked(p.unlockedArmor);
      return {
        unlockedWeapons,
        primarySlot:
          WEAPON_CATALOG[p.primarySlot] && unlockedWeapons.includes(p.primarySlot)
            ? p.primarySlot
            : unlockedWeapons[0] || def.primarySlot,
        secondarySlot:
          WEAPON_CATALOG[p.secondarySlot] && unlockedWeapons.includes(p.secondarySlot)
            ? p.secondarySlot
            : unlockedWeapons[1] || unlockedWeapons[0] || def.secondarySlot,
        activeSlotIndex: slotIdx,
        lastWeaponSlotIndex: p.lastWeaponSlotIndex === 1 ? 1 : 0,
        upgradeLevels: { ...def.upgradeLevels, ...(p.upgradeLevels || {}) },
        unlockedArmor,
        equippedArmor: this._sanitizeEquippedArmor(p.equippedArmor, unlockedArmor),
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
        pills: this._sanitizePills(p.pills),
        activePillId: PILL_CATALOG[p.activePillId] ? p.activePillId : 'juqiDan',
        marrowStockUsed: Math.max(0, Number(p.marrowStockUsed) || 0),
        marrowBonusHp: Math.max(0, Number(p.marrowBonusHp) || 0),
        unlockedMounts: this._sanitizeMounts(p.unlockedMounts),
        activeMountId:
          MOUNT_CATALOG[p.activeMountId] && this._sanitizeMounts(p.unlockedMounts).includes(p.activeMountId)
            ? p.activeMountId
            : this._sanitizeMounts(p.unlockedMounts)[0] || null,
        activeBounty: p.activeBounty && typeof p.activeBounty === 'object' ? { ...p.activeBounty } : null,
        completedBounties: Math.max(0, Number(p.completedBounties) || 0),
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
      unlockedArmor: [...(this.state.unlockedArmor || [])],
      equippedArmor: { ...(this.state.equippedArmor || {}) },
      openedChests: [...this.state.openedChests],
      unlockedTalismans: [...this.state.unlockedTalismans],
      equippedTalismans: [...this.state.equippedTalismans],
      pills: { ...(this.state.pills || {}) },
      unlockedMounts: [...(this.state.unlockedMounts || [])],
      activeBounty: this.state.activeBounty ? { ...this.state.activeBounty } : null,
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
      const slotIdx = raw.activeSlotIndex === 2 ? 2 : raw.activeSlotIndex === 1 ? 1 : 0;
      const unlockedWeapons = this._ensureStarterWeapons(raw.unlockedWeapons);
      const unlockedArmor = this._sanitizeArmorUnlocked(raw.unlockedArmor);
      this.state = {
        unlockedWeapons,
        primarySlot:
          WEAPON_CATALOG[raw.primarySlot] && unlockedWeapons.includes(raw.primarySlot)
            ? raw.primarySlot
            : unlockedWeapons[0] || def.primarySlot,
        secondarySlot:
          WEAPON_CATALOG[raw.secondarySlot] && unlockedWeapons.includes(raw.secondarySlot)
            ? raw.secondarySlot
            : unlockedWeapons[1] || unlockedWeapons[0] || def.secondarySlot,
        activeSlotIndex: slotIdx,
        lastWeaponSlotIndex: raw.lastWeaponSlotIndex === 1 ? 1 : 0,
        upgradeLevels: { ...def.upgradeLevels, ...(raw.upgradeLevels || {}) },
        unlockedArmor,
        equippedArmor: this._sanitizeEquippedArmor(raw.equippedArmor, unlockedArmor),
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
        pills: this._sanitizePills(raw.pills),
        activePillId: PILL_CATALOG[raw.activePillId] ? raw.activePillId : 'juqiDan',
        marrowStockUsed: Math.max(0, Number(raw.marrowStockUsed) || 0),
        marrowBonusHp: Math.max(0, Number(raw.marrowBonusHp) || 0),
        unlockedMounts: this._sanitizeMounts(raw.unlockedMounts),
        activeMountId:
          MOUNT_CATALOG[raw.activeMountId] && this._sanitizeMounts(raw.unlockedMounts).includes(raw.activeMountId)
            ? raw.activeMountId
            : this._sanitizeMounts(raw.unlockedMounts)[0] || null,
        activeBounty: raw.activeBounty && typeof raw.activeBounty === 'object' ? { ...raw.activeBounty } : null,
        completedBounties: Math.max(0, Number(raw.completedBounties) || 0),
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
    if (this.state.activeSlotIndex === 2) return 'barehanded';
    return this.state.activeSlotIndex === 0
      ? this.state.primarySlot
      : this.state.secondarySlot;
  }

  toggleActiveSlot() {
    const hasBarehandedSlotted =
      this.state.primarySlot === 'barehanded' || this.state.secondarySlot === 'barehanded';
    if (hasBarehandedSlotted) {
      this.state.activeSlotIndex = this.state.activeSlotIndex === 0 ? 1 : 0;
    } else {
      // Cycle Slot I -> Slot II -> Barehanded -> Slot I
      this.state.activeSlotIndex = (this.state.activeSlotIndex + 1) % 3;
    }
    if (this.state.activeSlotIndex !== 2) {
      this.state.lastWeaponSlotIndex = this.state.activeSlotIndex;
    }
    this.save();
    return this.getActiveWeaponId();
  }

  toggleBarehanded() {
    if (this.getActiveWeaponId() === 'barehanded') {
      if (this.state.activeSlotIndex === 2) {
        this.state.activeSlotIndex = this.state.lastWeaponSlotIndex === 1 ? 1 : 0;
      } else {
        this.state.activeSlotIndex = this.state.activeSlotIndex === 0 ? 1 : 0;
      }
    } else {
      if (this.state.activeSlotIndex !== 2) {
        this.state.lastWeaponSlotIndex = this.state.activeSlotIndex;
      }
      this.state.activeSlotIndex = 2;
    }
    this.save();
    return this.getActiveWeaponId();
  }

  setDirectWeaponForDojo(weaponId) {
    if (!WEAPON_CATALOG[weaponId]) return this.getActiveWeaponId();
    if (weaponId === 'barehanded') {
      this.state.activeSlotIndex = 2;
      return 'barehanded';
    }
    if (!this.state.unlockedWeapons.includes(weaponId)) {
      // Allow dojo preview without modifying persistent unlocked list? Keep clean runtime slot!
      this.state.primarySlot = weaponId;
      this.state.activeSlotIndex = 0;
      return weaponId;
    }
    this.equipSlot(0, weaponId);
    this.state.activeSlotIndex = 0;
    this.state.lastWeaponSlotIndex = 0;
    this.save();
    return weaponId;
  }

  isUnlocked(weaponId) {
    return this.state.unlockedWeapons.includes(weaponId);
  }

  getWeaponUnlockCost(weaponId) {
    if (this.isUnlocked(weaponId)) return null;
    return WEAPON_UNLOCK_COSTS[weaponId] || null;
  }

  canUnlockWeapon(weaponId) {
    const cost = this.getWeaponUnlockCost(weaponId);
    if (!cost) return false;
    return this.state.forgingStones >= cost.stones && this.state.spiritInk >= cost.ink;
  }

  unlockWeaponWithInk(weaponId) {
    if (!this.canUnlockWeapon(weaponId)) return false;
    const cost = this.getWeaponUnlockCost(weaponId);
    this.state.forgingStones -= cost.stones;
    this.state.spiritInk -= cost.ink;
    this.state.unlockedWeapons.push(weaponId);
    if (this.state.primarySlot === 'barehanded') {
      this.state.primarySlot = weaponId;
      this.state.activeSlotIndex = 0;
    } else if (this.state.secondarySlot === 'barehanded') {
      this.state.secondarySlot = weaponId;
    }
    this.save();
    return true;
  }

  // --- M16: 4-Piece Murim Armor Forge & Equipment ---
  isArmorUnlocked(setId, slot) {
    const id = getArmorPieceId(setId, slot);
    return Array.isArray(this.state.unlockedArmor) && this.state.unlockedArmor.includes(id);
  }

  getArmorCraftCost(setId, slot) {
    const set = ARMOR_SETS[setId];
    if (!set || !set.costs || !set.costs[slot]) return null;
    return set.costs[slot];
  }

  canCraftArmor(setId, slot) {
    if (this.isArmorUnlocked(setId, slot)) return false;
    const cost = this.getArmorCraftCost(setId, slot);
    if (!cost) return false;
    return this.state.forgingStones >= cost.stones && this.state.spiritInk >= cost.ink;
  }

  craftArmor(setId, slot) {
    if (!this.canCraftArmor(setId, slot)) return false;
    const cost = this.getArmorCraftCost(setId, slot);
    this.state.forgingStones -= cost.stones;
    this.state.spiritInk -= cost.ink;
    const id = getArmorPieceId(setId, slot);
    if (!Array.isArray(this.state.unlockedArmor)) {
      this.state.unlockedArmor = ARMOR_SLOTS.map((s) => getArmorPieceId('initiate', s));
    }
    this.state.unlockedArmor.push(id);
    this.state.equippedArmor[slot] = setId;
    this.save();
    return true;
  }

  equipArmor(slot, setId) {
    if (!ARMOR_SLOTS.includes(slot) || !this.isArmorUnlocked(setId, slot)) return false;
    this.state.equippedArmor[slot] = setId;
    this.save();
    return true;
  }

  getArmorModifiers() {
    return computeArmorModifiers(this.state.equippedArmor);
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
    this.state.marrowStockUsed = 0;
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
      // Auto-slot the first discovered weapon into Slot I so player can draw it right away with Q!
      if (this.state.primarySlot === 'barehanded') {
        this.state.primarySlot = reward.weaponId;
      } else if (this.state.secondarySlot === 'barehanded') {
        this.state.secondarySlot = reward.weaponId;
      }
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

  // --- M18: Classic Murim Enhancement Pills, Mounts & Villager Bounties ---
  cycleActivePill() {
    const idx = PILL_IDS.indexOf(this.state.activePillId);
    const nextIdx = (idx + 1) % PILL_IDS.length;
    this.state.activePillId = PILL_IDS[nextIdx];
    this.save();
    return this.state.activePillId;
  }

  getPillCount(pillId) {
    return (this.state.pills && this.state.pills[pillId]) || 0;
  }

  buyPill(pillId) {
    const def = PILL_CATALOG[pillId];
    if (!def) return false;
    const count = this.getPillCount(pillId);
    if (count >= def.maxStack) return false;
    if (def.stockPerCycle && (this.state.marrowStockUsed || 0) >= def.stockPerCycle) return false;
    if (this.state.spiritInk < def.cost) return false;

    this.state.spiritInk -= def.cost;
    this.state.pills[pillId] = count + 1;
    if (def.stockPerCycle) {
      this.state.marrowStockUsed = (this.state.marrowStockUsed || 0) + 1;
    }
    this.save();
    return true;
  }

  consumeActivePill() {
    const id = this.state.activePillId || 'juqiDan';
    const count = this.getPillCount(id);
    if (count <= 0) return null;
    this.state.pills[id] = count - 1;
    if (id === 'jiutianSui') {
      this.state.marrowBonusHp = (this.state.marrowBonusHp || 0) + 25;
    }
    this.save();
    return PILL_CATALOG[id] || null;
  }

  buyMerchantExtra(good) {
    if (!good || this.state.spiritInk < good.cost) return false;
    this.state.spiritInk -= good.cost;
    if (good.id === 'buy_forging_stone') this.state.forgingStones += 1;
    else if (good.id === 'buy_gourd_dew') this.state.gourdDew += 1;
    this.save();
    return true;
  }

  buyMount(mountId) {
    const def = MOUNT_CATALOG[mountId];
    if (!def) return false;
    if ((this.state.unlockedMounts || []).includes(mountId)) return false;
    if (this.state.spiritInk < def.cost) return false;
    this.state.spiritInk -= def.cost;
    this.state.unlockedMounts.push(mountId);
    this.state.activeMountId = mountId;
    this.save();
    return true;
  }

  selectMount(mountId) {
    if (!(this.state.unlockedMounts || []).includes(mountId)) return false;
    this.state.activeMountId = mountId;
    this.save();
    return true;
  }

  acceptBounty(bountyDef) {
    if (!bountyDef) return;
    this.state.activeBounty = {
      id: bountyDef.id,
      title: bountyDef.title,
      family: bountyDef.family,
      targetCount: bountyDef.targetCount,
      inkReward: bountyDef.inkReward,
      stoneReward: bountyDef.stoneReward,
      xpReward: bountyDef.xpReward,
      progress: 0,
    };
    this.save();
  }

  incrementBountyProgress(mobFamily) {
    const b = this.state.activeBounty;
    if (!b || !mobFamily || b.family !== mobFamily) return null;
    if (b.progress >= b.targetCount) return null;
    b.progress = Math.min(b.targetCount, (b.progress || 0) + 1);
    this.save();
    return b;
  }

  claimActiveBounty() {
    const b = this.state.activeBounty;
    if (!b || (b.progress || 0) < b.targetCount) return null;
    const reward = {
      title: b.title,
      ink: b.inkReward,
      stones: b.stoneReward,
      xp: b.xpReward,
    };
    this.state.spiritInk += b.inkReward;
    this.state.forgingStones += b.stoneReward;
    this.state.completedBounties = (this.state.completedBounties || 0) + 1;
    this.state.activeBounty = null;
    this.save();
    return reward;
  }
}
