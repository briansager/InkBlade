/**
 * InkBlade — 4-Piece Murim Armor Equipment Catalog (M16)
 * ------------------------------------------------------
 * 4 Slots: head, chest, bracers, greaves
 * 5 Distinct Colorful Murim Armor Sets with real-time 3D visuals & stat bonuses.
 */

export const ARMOR_SLOTS = ['head', 'chest', 'bracers', 'greaves'];

export const ARMOR_SLOT_LABELS = {
  head: 'HEADGEAR',
  chest: 'CHEST / ROBE',
  bracers: 'BRACERS',
  greaves: 'GREAVES',
};

export const ARMOR_SETS = {
  initiate: {
    id: 'initiate',
    name: 'Initiate Linen Gi',
    shortName: 'INITIATE GI',
    tier: 'STARTER',
    starter: true,
    swatch: '#273c5e',
    trimSwatch: '#d9483b',
    bonusSummary: 'Agile Murim linen robes · Balanced mobility & Qi flow.',
    palette: {
      primary: 0x223352, // Deep indigo-navy martial linen
      secondary: 0x162238, // Darker slate-indigo folds
      trim: 0xd6453a, // Vermilion embroidery & sash
      metal: 0x7b889c, // Brushed iron fittings
      meridian: 0xf2c95c, // Warm golden Qi
      roughness: 0.72,
      metalness: 0.14,
      armorStyle: 'cloth',
    },
    costs: {
      head: { ink: 0, stones: 0 },
      chest: { ink: 0, stones: 0 },
      bracers: { ink: 0, stones: 0 },
      greaves: { ink: 0, stones: 0 },
    },
    perPieceBonus: {
      speedMult: 0.005,
    },
  },

  azureWind: {
    id: 'azureWind',
    name: 'Azure Wind Silk Vestments',
    shortName: 'AZURE WIND',
    tier: 'QINGGONG',
    starter: false,
    swatch: '#19706a',
    trimSwatch: '#7ef0dc',
    bonusSummary: 'Emerald & silver Qinggong silk · Up to +15% Sprint & Dodge Speed.',
    palette: {
      primary: 0x155f5c, // Vibrant jade-emerald silk
      secondary: 0x0f3e42, // Deep teal shadow weave
      trim: 0x6ce8d4, // Silver-jade cloud embroidery
      metal: 0xd0dce6, // Polished silver clasp & rims
      meridian: 0x5ef0d6, // Jade wind Qi
      roughness: 0.48,
      metalness: 0.24,
      armorStyle: 'silk',
    },
    costs: {
      head: { ink: 90, stones: 1 },
      chest: { ink: 140, stones: 1 },
      bracers: { ink: 80, stones: 1 },
      greaves: { ink: 100, stones: 1 },
    },
    perPieceBonus: {
      speedMult: 0.0375, // 4 pieces = +15% sprint & dodge speed!
      dodgeCdMult: -0.035,
    },
  },

  crimsonLamellar: {
    id: 'crimsonLamellar',
    name: 'Crimson Iron Lamellar',
    shortName: 'CRIMSON LAMELLAR',
    tier: 'VANGUARD',
    starter: false,
    swatch: '#a62028',
    trimSwatch: '#ebb948',
    bonusSummary: 'Scarlet lacquered plate · Up to +25% Max HP & heavy poise.',
    palette: {
      primary: 0x991f26, // Rich scarlet samurai lacquer
      secondary: 0x261a20, // Lacquered iron undercoat
      trim: 0xeab646, // Imperial brass lacing & rivets
      metal: 0xb83438, // Gleaming crimson lamellar plates
      meridian: 0xff9a3c, // Blazing ember Qi
      roughness: 0.36,
      metalness: 0.52,
      armorStyle: 'lamellar',
    },
    costs: {
      head: { ink: 140, stones: 1 },
      chest: { ink: 210, stones: 2 },
      bracers: { ink: 120, stones: 1 },
      greaves: { ink: 150, stones: 1 },
    },
    perPieceBonus: {
      hpMult: 0.0625, // 4 pieces = +25% Max HP!
      poiseBonus: 0.08,
    },
  },

  xuanBrigandine: {
    id: 'xuanBrigandine',
    name: 'Gilded Xuan-Iron Brigandine',
    shortName: 'XUAN-IRON',
    tier: 'FORTRESS',
    starter: false,
    swatch: '#2e3442',
    trimSwatch: '#e6b23e',
    bonusSummary: 'Blackened steel & antique gold · Up to +25% Posture Defense.',
    palette: {
      primary: 0x2a3140, // Tempered Xuan-iron slate
      secondary: 0x1a1e28, // Gunmetal chainmail
      trim: 0xe6b03c, // Antique gilded filigree
      metal: 0xd4a43e, // Burnished gold pauldrons & plates
      meridian: 0xffd25a, // Sovereign gold Qi
      roughness: 0.32,
      metalness: 0.68,
      armorStyle: 'brigandine',
    },
    costs: {
      head: { ink: 180, stones: 2 },
      chest: { ink: 260, stones: 2 },
      bracers: { ink: 150, stones: 1 },
      greaves: { ink: 180, stones: 2 },
    },
    perPieceBonus: {
      postureDefMult: 0.0625, // 4 pieces = +25% Posture Defense!
      postureMult: 0.05,
    },
  },

  heavenlyDemon: {
    id: 'heavenlyDemon',
    name: 'Heavenly Demon Obsidian Raiment',
    shortName: 'HEAVENLY DEMON',
    tier: 'MYTHIC',
    starter: false,
    swatch: '#1a112b',
    trimSwatch: '#f2c242',
    bonusSummary: 'Pitch obsidian, royal violet & molten gold meridians · Up to +20% Qi & Crit Damage.',
    palette: {
      primary: 0x150e24, // Pitch obsidian-violet lacquer
      secondary: 0x0b0714, // Deep void silk
      trim: 0xf2c242, // Molten imperial gold trim
      metal: 0x9b42e8, // Luminous amethyst-edged dark steel
      meridian: 0xc858ff, // Pure royal-violet Qi meridians
      roughness: 0.28,
      metalness: 0.64,
      armorStyle: 'demon',
    },
    costs: {
      head: { ink: 240, stones: 2 },
      chest: { ink: 340, stones: 3 },
      bracers: { ink: 200, stones: 2 },
      greaves: { ink: 240, stones: 2 },
    },
    perPieceBonus: {
      qiCritMult: 0.05, // 4 pieces = +20% Qi & Critical Damage!
      speedMult: 0.015,
    },
  },
};

export const ARMOR_SET_IDS = Object.keys(ARMOR_SETS);

export function getArmorPieceId(setId, slot) {
  return `${setId}_${slot}`;
}

export function getArmorPieceName(setId, slot) {
  const set = ARMOR_SETS[setId] || ARMOR_SETS.initiate;
  const suffix = {
    head: 'Crown / Hat',
    chest: 'Robe / Cuirass',
    bracers: 'Bracers',
    greaves: 'Greaves',
  }[slot] || 'Piece';
  return `${set.shortName} ${suffix}`;
}

export function computeArmorModifiers(equippedArmor = {}) {
  const mods = {
    hpMult: 1.0,
    postureMult: 1.0,
    postureDefMult: 1.0,
    speedMult: 1.0,
    dodgeCdMult: 1.0,
    qiCritMult: 1.0,
    poiseBonus: 0,
  };

  for (const slot of ARMOR_SLOTS) {
    const setId = equippedArmor[slot] || 'initiate';
    const set = ARMOR_SETS[setId];
    if (!set || !set.perPieceBonus) continue;
    const b = set.perPieceBonus;
    if (b.hpMult) mods.hpMult += b.hpMult;
    if (b.postureMult) mods.postureMult += b.postureMult;
    if (b.postureDefMult) mods.postureDefMult += b.postureDefMult;
    if (b.speedMult) mods.speedMult += b.speedMult;
    if (b.dodgeCdMult) mods.dodgeCdMult = Math.max(0.7, mods.dodgeCdMult + b.dodgeCdMult);
    if (b.qiCritMult) mods.qiCritMult += b.qiCritMult;
    if (b.poiseBonus) mods.poiseBonus += b.poiseBonus;
  }

  return mods;
}
