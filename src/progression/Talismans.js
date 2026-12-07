export const MAX_EQUIPPED_TALISMANS = 2;

export const TALISMAN_CATALOG = {
  rainForgedSeal: {
    id: 'rainForgedSeal',
    bossId: 'kurogane',
    name: 'RAIN-FORGED SEAL',
    bossName: 'Kurogane, The Rain-Forged',
    seal: '雨',
    color: '#e6b347',
    desc: '+25% Deflect & Ghoststep Sha-Chi posture damage; deflecting emits a golden spark burst.',
    lore: 'An obsidian iron seal quenched in courtyard rain, humming with unyielding deflection poise.',
  },
  crimsonLotusCrest: {
    id: 'crimsonLotusCrest',
    bossId: 'vermilion',
    name: 'CRIMSON LOTUS CREST',
    bossName: 'Lady Vermilion, Lotus Spearman',
    seal: '蓮',
    color: '#e6353b',
    desc: 'Extends Perfect Dodge & Ghoststep invulnerability frames (+45ms) and boosts counter-attack speed by 15%.',
    lore: 'A lacquered vermilion crest worn by autumn spear-dancers who step between falling petals.',
  },
  stoneHermitBead: {
    id: 'stoneHermitBead',
    bossId: 'zenko',
    name: 'STONE HERMIT BEAD',
    bossName: 'Master Zenkō, Mountain Hermit',
    seal: '山',
    color: '#c9b47a',
    desc: 'Reduces incoming HP and posture damage by 15% and adds a shockwave stagger bonus to Heavy Attacks.',
    lore: 'Carved from Shan Shui summit basalt; stills the breath against crashing mountain blows.',
  },
  mirageVeilFang: {
    id: 'mirageVeilFang',
    bossId: 'kageyama',
    name: 'MIRAGE VEIL FANG',
    bossName: 'Kageyama, Mirage Assassin',
    seal: '影',
    color: '#4b78ff',
    desc: 'Boosts critical damage by 20% and grants +25% bonus Spirit Ink & XP from all defeated enemies.',
    lore: 'A shadow-forged sickle charm that drinks stray ink essence from every felled foe.',
  },
};

export const TALISMAN_IDS = Object.keys(TALISMAN_CATALOG);

export const BOSS_TO_TALISMAN = {
  kurogane: 'rainForgedSeal',
  vermilion: 'crimsonLotusCrest',
  zenko: 'stoneHermitBead',
  kageyama: 'mirageVeilFang',
};
