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
import { MARTIAL_MANUALS, MARTIAL_MANUAL_IDS, getMartialManual } from './MartialManuals.js';

const STORAGE_KEY = 'inkblade_inventory_v1';

export const MAX_UPGRADE_LEVEL = 5;
export const BASE_GOURD_CHARGES = 3;
export const MAX_GOURD_CHARGES = 6;

// M23: 5 Murim Realm Weapon Tiers with dramatic high-damage late-game scaling!
export const WEAPON_REALM_TIERS = [
  { level: 0, tier: 1, roman: 'I', name: 'MORTAL IRON', shortName: 'TIER I', color: '#c4beb2', atkMult: 1.0, posMult: 1.0 },
  { level: 1, tier: 2, roman: 'II', name: 'EARTH-GRADE STEEL', shortName: 'TIER II', color: '#52c88a', atkMult: 1.75, posMult: 1.35 },
  { level: 2, tier: 3, roman: 'III', name: 'SKY-RANK SPIRIT', shortName: 'TIER III', color: '#48b8ff', atkMult: 2.8, posMult: 1.75 },
  { level: 3, tier: 4, roman: 'IV', name: 'SAINT-GRADE DIVINE', shortName: 'TIER IV', color: '#c262ff', atkMult: 4.4, posMult: 2.25 },
  { level: 4, tier: 5, roman: 'V', name: 'HEAVENLY SOVEREIGN', shortName: 'TIER V', color: '#ff5268', atkMult: 6.8, posMult: 2.9 },
  { level: 5, tier: 5, roman: 'V+', name: 'PINNACLE SOVEREIGN', shortName: 'TIER V+', color: '#ffd048', atkMult: 7.4, posMult: 3.15 },
];

export const UPGRADE_COSTS = [
  null,
  { stones: 1, ink: 180 },   // Tier II: Earth-Grade Steel (1.75x)
  { stones: 2, ink: 420 },   // Tier III: Sky-Rank Spirit (2.80x)
  { stones: 4, ink: 850 },   // Tier IV: Saint-Grade Divine (4.40x)
  { stones: 6, ink: 1550 },  // Tier V: Heavenly Sovereign (6.80x)
  { stones: 8, ink: 2400 },  // Tier V+: Pinnacle Sovereign (7.40x)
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

// M23: 18 Hidden & Guarded Secret Chests across the 10000x10000 realm
// (Waterfalls, Climbable Cliff Plateaus, Bamboo Canyons, Mythical Lairs & 3 Faction Citadel Vaults!)
export const TREASURE_CHESTS = [
  {
    id: 'chest_shrine_grove',
    name: 'Bamboo Forkroad Weapon Cache',
    tier: 1,
    x: -1362.0,
    z: 1478.0,
    reward: { weaponId: 'twinBlades', stones: 2, ink: 220, dew: 1 },
  },
  {
    id: 'chest_bridge_arch',
    name: 'Wayfarer Overlook Cliff Reliquary',
    tier: 2,
    x: -820.0,
    z: 1180.0,
    reward: { manualId: 'crimsonLotusCyclone', stones: 2, ink: 320 },
  },
  {
    id: 'chest_bamboo_spear',
    name: 'Emerald Bamboo Sea Reliquary',
    tier: 2,
    x: 1995.0,
    z: 446.0,
    reward: { weaponId: 'lotusSpear', blueprintLevel: 1, stones: 2, ink: 280 },
  },
  {
    id: 'chest_summit_staff',
    name: 'Golden Ginkgo Summit Chest',
    tier: 2,
    x: -2390.0,
    z: -582.0,
    reward: { weaponId: 'ironStaff', blueprintLevel: 1, stones: 2, ink: 300 },
  },
  {
    id: 'chest_gorge_sickles',
    name: 'Indigo Wisteria Arch Coffer',
    tier: 2,
    x: -2514.0,
    z: 1206.0,
    reward: { weaponId: 'shadowSickles', blueprintLevel: 1, stones: 2, ink: 300 },
  },
  {
    id: 'chest_ruins_back',
    name: 'Crimson Maple Sanctuary Vault',
    tier: 3,
    x: 28.0,
    z: -2296.0,
    reward: { weaponId: 'odachi', blueprintLevel: 2, stones: 3, ink: 480, dew: 1 },
  },
  {
    id: 'chest_east_bridge',
    name: 'Jade Lotus Hidden Waterfall Cave',
    tier: 3,
    x: 2206.0,
    z: -984.0,
    reward: { manualId: 'eightTrigramCrusher', stones: 4, ink: 520, elixir: true },
  },
  {
    id: 'chest_bamboo_canyon',
    name: 'Hidden SW Bamboo Canyon Alcove',
    tier: 1,
    x: -1515.0,
    z: 1615.0,
    reward: { weaponId: 'odachi', stones: 2, ink: 260 },
  },
  {
    id: 'chest_sakura_lake_shore',
    name: 'Sakura Mirror Lake Shrine Rock',
    tier: 2,
    x: -1034.0,
    z: 1490.0,
    reward: { weaponId: 'ironFan', blueprintLevel: 1, stones: 2, ink: 280, dew: 1 },
  },
  {
    id: 'chest_emerald_bluff',
    name: 'Emerald Canyon Bluff Summit Chest',
    tier: 3,
    x: 1450.0,
    z: 1120.0,
    reward: { weaponId: 'ironFan', blueprintLevel: 2, stones: 3, ink: 450 },
  },
  {
    id: 'chest_scarlet_crag',
    name: 'Scarlet Watchtower Crag Peak Vault',
    tier: 4,
    x: 980.0,
    z: -1550.0,
    reward: { weaponId: 'steelUmbrella', blueprintLevel: 3, stones: 4, ink: 680 },
  },
  {
    id: 'chest_ginkgo_waterfall',
    name: 'Ginkgo Alpine Waterfall Ledge Chest',
    tier: 3,
    x: -2414.0,
    z: -604.0,
    reward: { weaponId: 'ironStaff', blueprintLevel: 2, stones: 3, ink: 500, elixir: true },
  },
  {
    id: 'chest_dragon_waterfall',
    name: 'Jade Dragon Behind-Waterfall Vault',
    tier: 4,
    x: -1350.0,
    z: -2986.0,
    reward: { weaponId: 'lotusSpear', blueprintLevel: 3, stones: 5, ink: 820, elixir: true },
  },
  {
    id: 'chest_lotus_myth_lair',
    name: 'Moonlit Lotus Mythical Spirit Coffer',
    tier: 4,
    x: 1292.0,
    z: 2085.0,
    reward: { weaponId: 'shadowSickles', blueprintLevel: 3, stones: 4, ink: 700, dew: 1 },
  },
  {
    id: 'chest_wisteria_lake_lair',
    name: 'Wisteria Reflection Lake Mythic Vault',
    tier: 3,
    x: -3102.0,
    z: 1520.0,
    reward: { weaponId: 'greatsword', blueprintLevel: 2, stones: 4, ink: 560, elixir: true },
  },
  // 3 Colossal Faction Citadel Inner Vault Chests (Guarded by Tier-1 & Tier-2 Gate Gauntlets!)
  {
    id: 'chest_orthodox_vault',
    name: 'Orthodox Sky Citadel Inner Treasury',
    tier: 4,
    x: 3192.0,
    z: -2862.0,
    reward: { manualId: 'tenThousandSwordRain', weaponId: 'twinBlades', blueprintLevel: 3, stones: 5, ink: 950 },
  },
  {
    id: 'chest_unorthodox_vault',
    name: 'Unorthodox Fortress Warlord Vault',
    tier: 5,
    x: 3008.0,
    z: 2762.0,
    reward: { weaponId: 'greatsword', blueprintLevel: 4, stones: 6, ink: 1250, elixir: true },
  },
  {
    id: 'chest_demon_vault',
    name: 'Heavenly Demon Obsidian Sanctum Vault',
    tier: 5,
    x: -3295.0,
    z: -3062.0,
    reward: { manualId: 'nineNetherAnnihilation', weaponId: 'barehanded', blueprintLevel: 4, stones: 8, ink: 1600, elixir: true },
  },
  // === WORLD DENSITY PASS: +24 TIERED CHESTS ALONG TRAILS, TEA-STALLS, WATCHTOWERS, HOT-SPRINGS & RUINS (42 TOTAL!) ===
  { id: 'chest_wd_01', name: 'Foothill Trail Weathered Coffer', tier: 1, x: -1270, z: 1468, reward: { stones: 1, ink: 160 } },
  { id: 'chest_wd_02', name: 'Blossom Creek Outskirts Stash', tier: 1, x: -1082, z: 1185, reward: { stones: 1, ink: 180, dew: 1 } },
  { id: 'chest_wd_03', name: 'Mirror Lake Reeds Coffer', tier: 1, x: -948, z: 1412, reward: { stones: 2, ink: 210 } },
  { id: 'chest_wd_04', name: 'Pilgrimage Waystation Chest', tier: 1, x: -242, z: 510, reward: { stones: 2, ink: 240 } },
  { id: 'chest_wd_05', name: 'Sakura Hot-Spring Offering Box', tier: 2, x: -640, z: 740, reward: { stones: 2, ink: 290, dew: 1 } },
  { id: 'chest_wd_06', name: 'Bamboo Tea-Stall Strongbox', tier: 2, x: 420, z: 685, reward: { stones: 2, ink: 310 } },
  { id: 'chest_wd_07', name: 'Emerald Canyon Watchtower Chest', tier: 2, x: 1320, z: 540, reward: { stones: 3, ink: 340 } },
  { id: 'chest_wd_08', name: 'Bamboo Mist Monolith Cache', tier: 2, x: 1740, z: 320, reward: { stones: 3, ink: 380, elixir: true } },
  { id: 'chest_wd_09', name: 'Jade River Bend Iron Strongbox', tier: 2, x: 960, z: -160, reward: { stones: 3, ink: 360 } },
  { id: 'chest_wd_10', name: 'Lotus Road Tea-Pavilion Coffer', tier: 2, x: 520, z: 1720, reward: { stones: 2, ink: 320, dew: 1 } },
  { id: 'chest_wd_11', name: 'Wisteria River Crossing Cache', tier: 2, x: -1290, z: 380, reward: { stones: 2, ink: 310 } },
  { id: 'chest_wd_12', name: 'Wisteria Gorge Watchtower Box', tier: 3, x: -2060, z: 1140, reward: { stones: 3, ink: 460 } },
  { id: 'chest_wd_13', name: 'Shadow-Veil Canyon Reliquary', tier: 3, x: -2680, z: 1420, reward: { stones: 4, ink: 520, elixir: true } },
  { id: 'chest_wd_14', name: 'Crimson Maple Highway Reliquary', tier: 3, x: 64, z: -1160, reward: { stones: 3, ink: 480 } },
  { id: 'chest_wd_15', name: 'Autumn Torii Ridge Strongbox', tier: 3, x: -420, z: -1760, reward: { stones: 4, ink: 540 } },
  { id: 'chest_wd_16', name: 'Maple Hot-Spring Jade Coffer', tier: 3, x: 580, z: -1820, reward: { stones: 3, ink: 510, dew: 1 } },
  { id: 'chest_wd_17', name: 'Ginkgo Alpine Tea-Stall Chest', tier: 3, x: -1680, z: -560, reward: { stones: 3, ink: 490 } },
  { id: 'chest_wd_18', name: 'Cloud-Mist Watchtower Treasury', tier: 3, x: -1120, z: -980, reward: { stones: 4, ink: 560 } },
  { id: 'chest_wd_19', name: 'Orthodox Snow-Trail Reliquary', tier: 4, x: 2480, z: -1580, reward: { stones: 4, ink: 680, elixir: true } },
  { id: 'chest_wd_20', name: 'Azure Sky Hot-Spring Vault', tier: 4, x: 3420, z: -2080, reward: { stones: 5, ink: 760, dew: 1 } },
  { id: 'chest_wd_21', name: 'Unorthodox Frontier Palisade Box', tier: 4, x: 2140, z: 2440, reward: { stones: 4, ink: 690 } },
  { id: 'chest_wd_22', name: 'Ravine Cleaver Camp Coffer', tier: 4, x: 3340, z: 2420, reward: { stones: 5, ink: 780, elixir: true } },
  { id: 'chest_wd_23', name: 'Obsidian Pass Demon-Seal Chest', tier: 4, x: -2320, z: -1940, reward: { stones: 5, ink: 820 } },
  { id: 'chest_wd_24', name: 'Cataract Sovereign Sanctuary Chest', tier: 5, x: -1620, z: -2720, reward: { stones: 6, ink: 1100, elixir: true, dew: 1 } },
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
      // M23: Secret Martial Arts Manuals ([R] Ultimate)
      unlockedManuals: ['galeBladeCrescent'],
      equippedManualId: 'galeBladeCrescent',
    };
  }

  _sanitizeManuals(list) {
    const set = new Set(Array.isArray(list) ? list.filter((id) => Boolean(MARTIAL_MANUALS[id])) : []);
    set.add('galeBladeCrescent');
    return [...set];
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
        unlockedManuals: this._sanitizeManuals(p.unlockedManuals),
        equippedManualId:
          MARTIAL_MANUALS[p.equippedManualId] && this._sanitizeManuals(p.unlockedManuals).includes(p.equippedManualId)
            ? p.equippedManualId
            : 'galeBladeCrescent',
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
      unlockedManuals: [...(this.state.unlockedManuals || ['galeBladeCrescent'])],
      equippedManualId: this.state.equippedManualId || 'galeBladeCrescent',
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
        unlockedManuals: this._sanitizeManuals(raw.unlockedManuals),
        equippedManualId:
          MARTIAL_MANUALS[raw.equippedManualId] && this._sanitizeManuals(raw.unlockedManuals).includes(raw.equippedManualId)
            ? raw.equippedManualId
            : 'galeBladeCrescent',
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
    return Math.max(0, Math.min(MAX_UPGRADE_LEVEL, this.state.upgradeLevels[weaponId] || 0));
  }

  getWeaponRealmTier(weaponId) {
    const lvl = this.getUpgradeLevel(weaponId);
    return WEAPON_REALM_TIERS[lvl] || WEAPON_REALM_TIERS[0];
  }

  getDamageMultiplier(weaponId) {
    return this.getWeaponRealmTier(weaponId).atkMult;
  }

  getPostureMultiplier(weaponId) {
    return this.getWeaponRealmTier(weaponId).posMult;
  }

  // --- M23: Secret Martial Arts Manuals ([R] Ultimate) ---
  isManualUnlocked(manualId) {
    return (this.state.unlockedManuals || ['galeBladeCrescent']).includes(manualId);
  }

  getEquippedManual() {
    return getMartialManual(this.state.equippedManualId);
  }

  equipManual(manualId) {
    if (!this.isManualUnlocked(manualId)) return false;
    this.state.equippedManualId = manualId;
    this.save();
    return true;
  }

  unlockManual(manualId) {
    if (!MARTIAL_MANUALS[manualId]) return false;
    if (!Array.isArray(this.state.unlockedManuals)) {
      this.state.unlockedManuals = ['galeBladeCrescent'];
    }
    if (!this.state.unlockedManuals.includes(manualId)) {
      this.state.unlockedManuals.push(manualId);
      // Auto-equip if strictly higher tier than current manual
      const cur = this.getEquippedManual();
      const next = MARTIAL_MANUALS[manualId];
      if (next.tier > cur.tier) {
        this.state.equippedManualId = manualId;
      }
      this.save();
      return true;
    }
    return false;
  }

  buyManual(manualId) {
    const m = MARTIAL_MANUALS[manualId];
    if (!m || !m.costInk || this.isManualUnlocked(manualId)) return false;
    if (this.state.spiritInk < m.costInk) return false;
    this.state.spiritInk -= m.costInk;
    this.unlockManual(manualId);
    this.save();
    return true;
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
    let blueprintNote = null;
    let unlockedManualName = null;
    let elixirGranted = false;
    const lootItems = [];

    if (reward.weaponId && !this.isUnlocked(reward.weaponId)) {
      this.state.unlockedWeapons.push(reward.weaponId);
      unlockedWeaponName = WEAPON_CATALOG[reward.weaponId].name;
      if (this.state.primarySlot === 'barehanded') {
        this.state.primarySlot = reward.weaponId;
      } else if (this.state.secondarySlot === 'barehanded') {
        this.state.secondarySlot = reward.weaponId;
      }
      lootItems.push({
        category: 'weapon',
        id: reward.weaponId,
        name: WEAPON_CATALOG[reward.weaponId].shortName,
        sub: 'WEAPON UNLOCKED',
        qty: 1,
        tier: Math.min(5, (reward.blueprintLevel || 0) + 1),
      });
    }
    // M23: Tier III-V Weapon Blueprints automatically elevate a weapon to that Realm Tier!
    if (reward.weaponId && reward.blueprintLevel) {
      const curLvl = this.getUpgradeLevel(reward.weaponId);
      if (reward.blueprintLevel > curLvl) {
        this.state.upgradeLevels[reward.weaponId] = Math.min(MAX_UPGRADE_LEVEL, reward.blueprintLevel);
        const tierDef = WEAPON_REALM_TIERS[this.state.upgradeLevels[reward.weaponId]];
        blueprintNote = `${WEAPON_CATALOG[reward.weaponId].shortName} → ${tierDef.shortName} (${tierDef.name})`;
        lootItems.push({
          category: 'weapon',
          id: reward.weaponId,
          name: `${WEAPON_CATALOG[reward.weaponId].shortName} ${tierDef.shortName}`,
          sub: `${tierDef.name} BLUEPRINT`,
          qty: 1,
          tier: tierDef.tier,
        });
      }
    }
    // M23: Secret Martial Arts Manual Discovery
    if (reward.manualId && MARTIAL_MANUALS[reward.manualId]) {
      if (this.unlockManual(reward.manualId)) {
        const mDef = MARTIAL_MANUALS[reward.manualId];
        unlockedManualName = mDef.name;
        lootItems.push({
          category: 'manual',
          id: reward.manualId,
          name: mDef.shortName,
          sub: 'SECRET ART [R]',
          qty: 1,
          tier: mDef.tier,
        });
      }
    }
    // M23: Permanent Cultivation Elixir (+1 Nine-Heavens Marrow Elixir)
    if (reward.elixir) {
      if (!this.state.pills) this.state.pills = this._sanitizePills(null);
      this.state.pills.jiutianSui = Math.min(
        PILL_CATALOG.jiutianSui.maxStack,
        (this.state.pills.jiutianSui || 0) + 1
      );
      elixirGranted = true;
      lootItems.push({
        category: 'pill',
        id: 'jiutianSui',
        name: 'MARROW ELIXIR',
        sub: '+1 ATTR · +25 MAX HP',
        qty: 1,
        tier: 5,
      });
    }
    if (reward.dew) {
      this.state.gourdDew += reward.dew;
      lootItems.push({
        category: 'material',
        id: 'gourdDew',
        name: 'GOURD DEW',
        sub: 'UPGRADE GOURD',
        qty: reward.dew,
        tier: 3,
      });
    }
    if (reward.stones) {
      this.state.forgingStones += reward.stones;
      lootItems.push({
        category: 'material',
        id: 'forgingStone',
        name: 'FORGING STONES',
        sub: 'REALM FORGE ORE',
        qty: reward.stones,
        tier: chestDef.tier >= 4 ? 4 : 2,
      });
    }
    if (reward.ink) {
      this.state.spiritInk += reward.ink;
      lootItems.push({
        category: 'material',
        id: 'spiritInk',
        name: 'SPIRIT INK',
        sub: 'JIANGHU CURRENCY',
        qty: reward.ink,
        tier: 1,
      });
    }

    this.save();
    return {
      weaponName: unlockedWeaponName,
      blueprintNote,
      manualName: unlockedManualName,
      elixir: elixirGranted,
      stones: reward.stones || 0,
      ink: reward.ink || 0,
      dew: reward.dew || 0,
      lootItems,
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
    const highTier = ['sovereign', 'heavenly-demon', 'jade-dragon'].includes(bossId);
    const midTier = ['sword-saint', 'blood-warlord', 'phantom-courtesan'].includes(bossId);
    const stones = highTier ? 7 : midTier ? 5 : 3;
    const baseInk = highTier ? 1650 : midTier ? 1150 : 720;
    const inkMult = this.hasTalisman('mirageVeilFang') ? 1.25 : 1.0;
    const ink = Math.round(baseInk * inkMult);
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
