/**
 * InkBlade — Milestone 18: Classic Murim Enhancement Pill Catalog
 * ----------------------------------------------------------------
 * 5 iconic Wuxia / Murim cultivation pills purchasable from Village Alchemists,
 * General Merchants, and Wayfarer Shrines. Cycled via [Z] and consumed via [C].
 */

export const PILL_CATALOG = {
  juqiDan: {
    id: 'juqiDan',
    name: 'QI-GATHERING PILL',
    chineseName: 'Juqi Dan · 聚気丹',
    shortName: 'JUQI DAN',
    seal: '気',
    color: '#34d498',
    cost: 90,
    maxStack: 9,
    desc: 'Restores 45% Max HP and 60% Sha-Chi posture instantly in the heat of battle.',
    buffLabel: 'INSTANT RECOVERY',
  },
  cuitiDan: {
    id: 'cuitiDan',
    name: 'BODY-TEMPERING PILL',
    chineseName: 'Cui-Ti Dan · 淬体丹',
    shortName: 'CUI-TI DAN',
    seal: '体',
    color: '#e6b23a',
    cost: 140,
    maxStack: 6,
    duration: 35,
    desc: 'Hardens meridian sinews: +30% damage reduction & hyper-armor poise for 35s.',
    buffLabel: 'IRON BODY +30% DEF',
  },
  xueshaDan: {
    id: 'xueshaDan',
    name: 'CRIMSON FURY PILL',
    chineseName: 'Xue-Sha Dan · 血煞丹',
    shortName: 'XUE-SHA DAN',
    seal: '煞',
    color: '#e6323a',
    cost: 150,
    maxStack: 6,
    duration: 30,
    desc: 'Ignites martial blood-Qi: +35% attack & kick damage and +15% attack speed for 30s.',
    buffLabel: 'CRIMSON FURY +35% ATK',
  },
  qingfengDan: {
    id: 'qingfengDan',
    name: 'GALE-STEP QINGGONG PILL',
    chineseName: 'Qingfeng Dan · 清風丹',
    shortName: 'QINGFENG DAN',
    seal: '風',
    color: '#52c8f5',
    cost: 130,
    maxStack: 6,
    duration: 40,
    desc: 'Weightless wind steps: +30% sprint/swim/climb speed & zero dodge Sha-Chi cost for 40s.',
    buffLabel: 'GALE QINGGONG +30% SPD',
  },
  jiutianSui: {
    id: 'jiutianSui',
    name: 'NINE-HEAVENS MARROW ELIXIR',
    chineseName: 'Jiu-Tian Sui · 九天髄',
    shortName: 'MARROW ELIXIR',
    seal: '天',
    color: '#c864ff',
    cost: 550,
    maxStack: 2,
    stockPerCycle: 2,
    isPermanent: true,
    desc: 'Rare celestial elixir (2 per NG+ cycle): permanently grants +1 Attribute Point & +25 Max HP.',
    buffLabel: 'PERMANENT BREAKTHROUGH',
  },
};

export const PILL_IDS = Object.keys(PILL_CATALOG);

export const MERCHANT_EXTRA_GOODS = [
  {
    id: 'buy_forging_stone',
    name: 'INK FORGING STONE',
    seal: '石',
    color: '#dca83b',
    cost: 160,
    desc: 'Tempered mountain ore used at Blacksmiths to upgrade Murim weapons (+1 to +5) and armor.',
  },
  {
    id: 'buy_gourd_dew',
    name: 'JADE GOURD DEW',
    seal: '露',
    color: '#34d498',
    cost: 280,
    desc: 'Pure spring essence used at the Armory to expand your Ink Healing Gourd capacity (up to 6).',
  },
];
