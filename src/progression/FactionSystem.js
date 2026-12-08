import { TALISMAN_CATALOG } from './Talismans.js';
import { PILL_CATALOG } from './PillCatalog.js';

export const FACTION_IDS = ['orthodox', 'unorthodox', 'demon'];

export const STANDING_RANKS = [
  { id: 'hostile', label: 'HOSTILE', min: -100, max: -25, color: '#e6353b', aggro: true },
  { id: 'wary', label: 'WARY', min: -24, max: -1, color: '#e08b34', aggro: false },
  { id: 'neutral', label: 'NEUTRAL', min: 0, max: 34, color: '#8a8275', aggro: false },
  { id: 'respected', label: 'RESPECTED', min: 35, max: 74, color: '#38a868', aggro: false },
  { id: 'honored', label: 'HONORED CHAMPION', min: 75, max: 100, color: '#d49e38', aggro: false },
];

export const TRIBUTE_INK_COST = 200;

export const FACTIONS = {
  orthodox: {
    id: 'orthodox',
    name: 'ORTHODOX ALLIANCE',
    strongholdName: 'Ten-Thousand-Sword White-Jade Pavilion',
    seal: '正',
    color: '#4ea8e6',
    bannerHex: 0x3b86cc,
    leaderName: 'Sword Saint Qingfeng',
    leaderTitle: 'Grand Alliance Sovereign',
    bossId: 'sword-saint',
    rivals: ['unorthodox', 'demon'],
    lore:
      'The righteous martial coalition atop the northeastern bamboo-jade peak. Outer cloud-robe initiates drill along the White-Jade Ascent while Inner Core Sword-Disciples guard the meditation wings and Hall of Righteousness.',
    hierarchyCounts: { outer: 55, inner: 32, elders: 10, lieutenants: 3, total: 100 },
    lieutenants: [
      {
        id: 'orth_steward',
        name: 'Chief Alliance Steward Shen',
        title: 'Gate & Directive Steward',
        role: 'Directives & Tribute',
        greeting:
          'Walk with upright posture, wanderer. The Ten-Thousand-Sword Pavilion welcomes blades that defend the Jianghu.',
      },
      {
        id: 'orth_elder',
        name: 'Law-Enforcement Elder Bai',
        title: 'Hall of Discipline Overseer',
        role: 'Sect Discipline & Trials',
        greeting:
          'Order separates martial artists from brigands. Prove your sword-heart against rogue raiders or dark cultists.',
      },
      {
        id: 'orth_master',
        name: 'Pavilion Sword-Master Lin',
        title: 'Inner Quarters Quartermaster',
        role: 'Quartermaster Armory',
        greeting:
          'Those respected by the Orthodox Alliance earn access to White-Jade elixirs, forging stones, and the Sky-Sword signet.',
      },
    ],
    directives: [
      {
        id: 'orth_patrol_beasts',
        title: 'Cleanse the Mountain Approaches',
        kind: 'Patrol Bounty',
        desc: 'Slay 4 Wild Beasts threatening pilgrims along the Bamboo Sea and Highland trails.',
        targetType: 'family',
        targetValue: 'beast',
        targetCount: 4,
        standingReward: 24,
        inkReward: 240,
        stoneReward: 1,
        xpReward: 220,
      },
      {
        id: 'orth_rival_raid',
        title: 'Purge Crimson & Demon Interlopers',
        kind: 'Rival-Sect Raid',
        desc: 'Defeat 4 Unorthodox Raiders or Heavenly Demon Cultists across the frontier or their strongholds.',
        targetType: 'rivalFactions',
        targetValue: ['unorthodox', 'demon'],
        targetCount: 4,
        standingReward: 32,
        inkReward: 340,
        stoneReward: 2,
        xpReward: 310,
      },
      {
        id: 'orth_duel_trial',
        title: 'White-Jade Martial Proof',
        kind: 'Duel Trial',
        desc: 'Best 5 Murim Human martial artists in open combat to display Orthodox form.',
        targetType: 'family',
        targetValue: 'human',
        targetCount: 5,
        standingReward: 28,
        inkReward: 290,
        stoneReward: 1,
        xpReward: 260,
      },
    ],
    rewards: [
      {
        id: 'orth_pill_pack',
        name: 'White-Jade Qi Elixir Bundle',
        minRank: 'respected',
        cost: 160,
        desc: '+2 Qi-Gathering Pills (Juqi Dan) & +1 Azure Wind-Step Pill.',
        grant: { pills: { juqiDan: 2, qingfengDan: 1 } },
      },
      {
        id: 'orth_stones',
        name: 'Pavilion Tempered Forging Cache',
        minRank: 'respected',
        cost: 180,
        desc: '+2 Forging Stones & +1 Ink Gourd Dew from the Alliance vault.',
        grant: { stones: 2, dew: 1 },
      },
      {
        id: 'orth_signet',
        name: 'Sky-Sword Jade Pendant Signet',
        minRank: 'honored',
        cost: 360,
        desc: 'Unlocks the Sky-Sword Jade Pendant Talisman (+18% tempo & Switch-Strike). If owned, grants +3 Stones & +1 Nine-Heavens Marrow Pill.',
        grant: { talismanId: 'skySwordPendant', fallbackStones: 3, fallbackPill: 'jiutianSui' },
      },
    ],
  },

  unorthodox: {
    id: 'unorthodox',
    name: 'UNORTHODOX ALLIANCE',
    strongholdName: 'Black-Iron Ravine Stronghold',
    seal: '邪',
    color: '#e05336',
    bannerHex: 0xc23822,
    leaderName: 'Scarlet Cleaver Baoshan',
    leaderTitle: 'Warlord of the Crimson Ravine',
    bossId: 'blood-warlord',
    rivals: ['orthodox', 'demon'],
    lore:
      'A ruthless brotherhood of outlaw sects, iron-chain raiders, and tavern brawlers fortified behind spiked iron palisades in the southeastern ravine. Strength alone commands respect inside the Sunken Brawl Pits.',
    hierarchyCounts: { outer: 55, inner: 32, elders: 10, lieutenants: 3, total: 100 },
    lieutenants: [
      {
        id: 'unorth_strategist',
        name: 'Poison-Hand Strategist Gu',
        title: 'Ravine Intelligence Broker',
        role: 'Directives & Tribute',
        greeting:
          'Hypocrites in white silk call us villains, yet they still hire our knives. Want coin, pills, and blood-standing?',
      },
      {
        id: 'unorth_captain',
        name: 'Iron-Chain Pit Captain Tie',
        title: 'Brawl Pit Champion',
        role: 'Brawl Pit Trials',
        greeting:
          'Only steel that draws sparks survives Black-Iron Ravine. Crack a few Orthodox skulls and the Warlord will remember your name.',
      },
      {
        id: 'unorth_quartermaster',
        name: 'Ravine Quartermaster Hei',
        title: 'Black-Market Vaultkeeper',
        role: 'Quartermaster Armory',
        greeting:
          'Earn our Respect and I will open the crimson wine cellar—Blood-Fury Pills, raw iron stones, and Warlord relics.',
      },
    ],
    directives: [
      {
        id: 'unorth_patrol_myth',
        title: 'Hunt Mythical Qi-Beasts',
        kind: 'Patrol Bounty',
        desc: 'Slay 3 Mythical Spirit Creatures for their alchemical cores across the wilds.',
        targetType: 'family',
        targetValue: 'mythical',
        targetCount: 3,
        standingReward: 26,
        inkReward: 280,
        stoneReward: 1,
        xpReward: 250,
      },
      {
        id: 'unorth_rival_raid',
        title: 'Raid the White-Jade & Demon Banners',
        kind: 'Rival-Sect Raid',
        desc: 'Cut down 4 Orthodox Disciples or Heavenly Demon Cultists.',
        targetType: 'rivalFactions',
        targetValue: ['orthodox', 'demon'],
        targetCount: 4,
        standingReward: 32,
        inkReward: 350,
        stoneReward: 2,
        xpReward: 320,
      },
      {
        id: 'unorth_duel_trial',
        title: 'Ravine Blood-Proof',
        kind: 'Duel Trial',
        desc: 'Defeat 5 Murim Human warriors anywhere in the realm to prove unorthodox might.',
        targetType: 'family',
        targetValue: 'human',
        targetCount: 5,
        standingReward: 28,
        inkReward: 300,
        stoneReward: 1,
        xpReward: 270,
      },
    ],
    rewards: [
      {
        id: 'unorth_pill_pack',
        name: 'Ravine Blood-Fury Elixir Crate',
        minRank: 'respected',
        cost: 160,
        desc: '+2 Blood-Fury Pills (Xuesha Dan) & +1 Body-Tempering Pill.',
        grant: { pills: { xueshaDan: 2, cuitiDan: 1 } },
      },
      {
        id: 'unorth_stones',
        name: 'Black-Iron Plundered Forge Crate',
        minRank: 'respected',
        cost: 180,
        desc: '+2 Forging Stones & +1 Ink Gourd Dew from seized convoys.',
        grant: { stones: 2, dew: 1 },
      },
      {
        id: 'unorth_signet',
        name: 'Blood-Cleaver Fang Signet',
        minRank: 'honored',
        cost: 360,
        desc: 'Unlocks the Blood-Cleaver Fang Talisman (+20% low-HP ATK & Execution heal). If owned, grants +3 Stones & +1 Nine-Heavens Marrow Pill.',
        grant: { talismanId: 'bloodCleaverFang', fallbackStones: 3, fallbackPill: 'jiutianSui' },
      },
    ],
  },

  demon: {
    id: 'demon',
    name: 'HEAVENLY DEMON CULT',
    strongholdName: 'Nine-Nether Obsidian Citadel',
    seal: '魔',
    color: '#c248ff',
    bannerHex: 0x8628cc,
    leaderName: 'Mo Tianxuan',
    leaderTitle: 'Lord of the Heavenly Demon Cult',
    bossId: 'heavenly-demon',
    rivals: ['orthodox', 'unorthodox'],
    lore:
      'An awe-inspiring obsidian grand castle carved into the northwestern volcanic peak. Beyond the Demon Gatehouse and Crimson Torch Causeway rise the Outer Disciples’ Martial Courtyard, the Inner Elder Quarters, and the Crimson Moon Throne Hall of Lord Mo Tianxuan.',
    hierarchyCounts: { outer: 55, inner: 32, elders: 10, lieutenants: 3, total: 100 },
    lieutenants: [
      {
        id: 'demon_left_envoy',
        name: 'Left Demon Envoy Xue',
        title: 'Outer Quarters Commander',
        role: 'Directives & Tribute',
        greeting:
          'You stand before the Nine-Nether Obsidian Citadel. Kneel to the Heavenly Demon’s decree, or stain our crimson causeway.',
      },
      {
        id: 'demon_right_envoy',
        name: 'Right Demon Envoy Yin',
        title: 'Inner Sanctum Arbiter',
        role: 'Abyssal Purge Trials',
        greeting:
          'Both the Righteous fools and Ravine dogs tremble when our obsidian banners march. Bring us their defeat.',
      },
      {
        id: 'demon_grand_elder',
        name: 'Blood-Hall Grand Elder Mo',
        title: 'Obsidian Treasury Keeper',
        role: 'Quartermaster Armory',
        greeting:
          'Those proven worthy in the Inner Quarters may draw forbidden Blood-Hall pills, dark stones, and the Demon Crown signet.',
      },
    ],
    directives: [
      {
        id: 'demon_patrol_beasts',
        title: 'Subjugate Highland Predators',
        kind: 'Patrol Bounty',
        desc: 'Cull 4 Wild Beasts or Mythical Spirits encroaching upon the Obsidian Peak approaches.',
        targetType: 'families',
        targetValue: ['beast', 'mythical'],
        targetCount: 4,
        standingReward: 26,
        inkReward: 270,
        stoneReward: 1,
        xpReward: 260,
      },
      {
        id: 'demon_rival_raid',
        title: 'Crush the Orthodox & Unorthodox Sects',
        kind: 'Rival-Sect Raid',
        desc: 'Defeat 4 Orthodox Swordsmen or Unorthodox Raiders to expand the Heavenly Demon’s dominion.',
        targetType: 'rivalFactions',
        targetValue: ['orthodox', 'unorthodox'],
        targetCount: 4,
        standingReward: 34,
        inkReward: 380,
        stoneReward: 2,
        xpReward: 340,
      },
      {
        id: 'demon_duel_trial',
        title: 'Nine-Nether Martial Ascension',
        kind: 'Duel Trial',
        desc: 'Overcome 5 Murim Human challengers to demonstrate absolute Heavenly Demon supremacy.',
        targetType: 'family',
        targetValue: 'human',
        targetCount: 5,
        standingReward: 28,
        inkReward: 310,
        stoneReward: 1,
        xpReward: 290,
      },
    ],
    rewards: [
      {
        id: 'demon_pill_pack',
        name: 'Nine-Nether Blood-Qi Pill Coffers',
        minRank: 'respected',
        cost: 170,
        desc: '+2 Blood-Fury Pills, +1 Qi-Gathering Pill & +1 Azure Wind-Step Pill.',
        grant: { pills: { xueshaDan: 2, juqiDan: 1, qingfengDan: 1 } },
      },
      {
        id: 'demon_stones',
        name: 'Obsidian Demon Forge Tribute',
        minRank: 'respected',
        cost: 190,
        desc: '+2 Forging Stones & +1 Ink Gourd Dew quenched in abyssal flame.',
        grant: { stones: 2, dew: 1 },
      },
      {
        id: 'demon_signet',
        name: 'Heavenly Demon Crown Signet',
        minRank: 'honored',
        cost: 380,
        desc: 'Unlocks the Heavenly Demon Crown Seal Talisman (+25% Crit & Qi Palm). If owned, grants +3 Stones & +1 Nine-Heavens Marrow Pill.',
        grant: { talismanId: 'heavenlyDemonSeal', fallbackStones: 3, fallbackPill: 'jiutianSui' },
      },
    ],
  },
};

export function inferFactionFromArchetype(archetypeId) {
  if (!archetypeId) return null;
  if (archetypeId === 'orthodoxSwordsman' || archetypeId === 'orthodoxElder') return 'orthodox';
  if (archetypeId === 'unorthodoxBandit' || archetypeId === 'crimsonRavineRaider') return 'unorthodox';
  if (archetypeId === 'demonBloodAcolyte' || archetypeId === 'demonSabreDisciple') return 'demon';
  return null;
}

export class FactionSystem {
  constructor() {
    this.state = this._defaultState();
  }

  _defaultState() {
    return {
      standings: {
        orthodox: 0,
        unorthodox: 0,
        demon: 0,
      },
      activeDirective: null,
      completedDirectives: 0,
      purchasedSignets: [],
      // M23: Progressive 3-Tiered Citadel Gate Gauntlet Unseal State
      gauntletProgress: {
        orthodox: { tier1: false, tier2: false },
        unorthodox: { tier1: false, tier2: false },
        demon: { tier1: false, tier2: false },
      },
    };
  }

  exportState() {
    const gp = this.state.gauntletProgress || {};
    return {
      standings: { ...this.state.standings },
      activeDirective: this.state.activeDirective ? { ...this.state.activeDirective } : null,
      completedDirectives: this.state.completedDirectives || 0,
      purchasedSignets: [...(this.state.purchasedSignets || [])],
      gauntletProgress: {
        orthodox: { tier1: Boolean(gp.orthodox?.tier1), tier2: Boolean(gp.orthodox?.tier2) },
        unorthodox: { tier1: Boolean(gp.unorthodox?.tier1), tier2: Boolean(gp.unorthodox?.tier2) },
        demon: { tier1: Boolean(gp.demon?.tier1), tier2: Boolean(gp.demon?.tier2) },
      },
    };
  }

  loadState(raw) {
    const def = this._defaultState();
    if (!raw || typeof raw !== 'object') {
      this.state = def;
      return;
    }
    const st = {};
    for (const id of FACTION_IDS) {
      const val = Number(raw.standings?.[id]);
      st[id] = Number.isFinite(val) ? Math.max(-100, Math.min(100, Math.round(val))) : 0;
    }
    const rawGp = raw.gauntletProgress || {};
    const gp = {};
    for (const id of FACTION_IDS) {
      gp[id] = {
        tier1: Boolean(rawGp[id]?.tier1),
        tier2: Boolean(rawGp[id]?.tier2),
      };
    }
    this.state = {
      standings: st,
      activeDirective:
        raw.activeDirective && typeof raw.activeDirective === 'object'
          ? { ...raw.activeDirective }
          : null,
      completedDirectives: Math.max(0, Number(raw.completedDirectives) || 0),
      purchasedSignets: Array.isArray(raw.purchasedSignets) ? [...raw.purchasedSignets] : [],
      gauntletProgress: gp,
    };
  }

  isCitadelGateOpen(factionId, tier) {
    if (this.hasRankAtLeast(factionId, 'respected')) return true;
    const gp = this.state.gauntletProgress && this.state.gauntletProgress[factionId];
    if (!gp) return false;
    return tier === 1 ? Boolean(gp.tier1) : Boolean(gp.tier2);
  }

  markCitadelGateCleared(factionId, tier) {
    if (!this.state.gauntletProgress) {
      this.state.gauntletProgress = this._defaultState().gauntletProgress;
    }
    if (!this.state.gauntletProgress[factionId]) {
      this.state.gauntletProgress[factionId] = { tier1: false, tier2: false };
    }
    const key = tier === 1 ? 'tier1' : 'tier2';
    const wasCleared = Boolean(this.state.gauntletProgress[factionId][key]);
    this.state.gauntletProgress[factionId][key] = true;
    return {
      newlyCleared: !wasCleared,
      faction: FACTIONS[factionId],
      tier,
    };
  }

  resetGauntlets() {
    this.state.gauntletProgress = this._defaultState().gauntletProgress;
  }

  getStanding(factionId) {
    return this.state.standings[factionId] ?? 0;
  }

  getRank(factionId) {
    const s = this.getStanding(factionId);
    for (const r of STANDING_RANKS) {
      if (s >= r.min && s <= r.max) return r;
    }
    return STANDING_RANKS[2];
  }

  isHostile(factionId) {
    return this.getStanding(factionId) <= -25;
  }

  hasRankAtLeast(factionId, minRankId) {
    const order = ['hostile', 'wary', 'neutral', 'respected', 'honored'];
    const curIdx = order.indexOf(this.getRank(factionId).id);
    const reqIdx = order.indexOf(minRankId);
    return curIdx >= reqIdx;
  }

  adjustStanding(factionId, delta) {
    if (!FACTIONS[factionId]) return 0;
    const prev = this.getStanding(factionId);
    const next = Math.max(-100, Math.min(100, Math.round(prev + delta)));
    this.state.standings[factionId] = next;
    return next;
  }

  /**
   * Called when the player strikes an instanced disciple inside a stronghold.
   * Drops standing sharply into Hostile and grants a slight notoriety boost with rivals.
   */
  provokeFaction(factionId) {
    if (!FACTIONS[factionId]) return null;
    const prevRank = this.getRank(factionId).id;
    const cur = this.getStanding(factionId);
    const target = Math.min(-35, cur - 35);
    this.state.standings[factionId] = Math.max(-100, target);
    for (const rivalId of FACTIONS[factionId].rivals) {
      this.adjustStanding(rivalId, 4);
    }
    return {
      faction: FACTIONS[factionId],
      becameHostile: prevRank !== 'hostile',
      standing: this.state.standings[factionId],
    };
  }

  payTribute(factionId, inventory) {
    if (!FACTIONS[factionId] || !inventory) return { ok: false, reason: 'Invalid faction.' };
    if (this.getStanding(factionId) >= 0) {
      return { ok: false, reason: 'Already on peaceful terms.' };
    }
    if (inventory.state.spiritInk < TRIBUTE_INK_COST) {
      return { ok: false, reason: `Requires ${TRIBUTE_INK_COST} Spirit Ink.` };
    }
    inventory.state.spiritInk -= TRIBUTE_INK_COST;
    inventory.save();
    this.state.standings[factionId] = 0;
    return {
      ok: true,
      faction: FACTIONS[factionId],
      cost: TRIBUTE_INK_COST,
    };
  }

  acceptDirective(factionId, directiveId) {
    const fac = FACTIONS[factionId];
    if (!fac) return null;
    const def = fac.directives.find((d) => d.id === directiveId);
    if (!def) return null;
    this.state.activeDirective = {
      factionId,
      id: def.id,
      title: def.title,
      kind: def.kind,
      desc: def.desc,
      targetType: def.targetType,
      targetValue: Array.isArray(def.targetValue) ? [...def.targetValue] : def.targetValue,
      targetCount: def.targetCount,
      standingReward: def.standingReward,
      inkReward: def.inkReward,
      stoneReward: def.stoneReward,
      xpReward: def.xpReward,
      progress: 0,
    };
    return this.state.activeDirective;
  }

  recordKill({ mobFamily = null, archetypeId = null, factionId = null } = {}) {
    const resolvedFaction = factionId || inferFactionFromArchetype(archetypeId);
    // Subtle organic standing shifts when slaying rival faction members in the world
    if (resolvedFaction && FACTIONS[resolvedFaction]) {
      this.adjustStanding(resolvedFaction, -6);
      for (const rival of FACTIONS[resolvedFaction].rivals) {
        this.adjustStanding(rival, 2);
      }
    }

    const dir = this.state.activeDirective;
    if (!dir || dir.progress >= dir.targetCount) return null;

    let matched = false;
    if (dir.targetType === 'family' && mobFamily === dir.targetValue) {
      matched = true;
    } else if (
      dir.targetType === 'families' &&
      Array.isArray(dir.targetValue) &&
      dir.targetValue.includes(mobFamily)
    ) {
      matched = true;
    } else if (
      dir.targetType === 'rivalFactions' &&
      resolvedFaction &&
      Array.isArray(dir.targetValue) &&
      dir.targetValue.includes(resolvedFaction)
    ) {
      matched = true;
    }

    if (!matched) return null;
    dir.progress = Math.min(dir.targetCount, (dir.progress || 0) + 1);
    return dir;
  }

  claimActiveDirective(inventory, progression) {
    const dir = this.state.activeDirective;
    if (!dir || (dir.progress || 0) < dir.targetCount) return null;
    const fac = FACTIONS[dir.factionId];
    this.adjustStanding(dir.factionId, dir.standingReward);
    if (inventory) {
      inventory.state.spiritInk += dir.inkReward;
      inventory.state.forgingStones += dir.stoneReward;
      inventory.save();
    }
    let leveledUp = false;
    if (progression && progression.addXp) {
      const res = progression.addXp(dir.xpReward);
      leveledUp = Boolean(res?.leveledUp);
    }
    this.state.completedDirectives = (this.state.completedDirectives || 0) + 1;
    const reward = {
      factionId: dir.factionId,
      factionName: fac ? fac.name : dir.factionId,
      title: dir.title,
      standing: dir.standingReward,
      ink: dir.inkReward,
      stones: dir.stoneReward,
      xp: dir.xpReward,
      leveledUp,
    };
    this.state.activeDirective = null;
    return reward;
  }

  buyReward(factionId, rewardId, inventory) {
    const fac = FACTIONS[factionId];
    if (!fac || !inventory) return { ok: false, reason: 'Invalid request.' };
    const reward = fac.rewards.find((r) => r.id === rewardId);
    if (!reward) return { ok: false, reason: 'Unknown quartermaster item.' };
    if (!this.hasRankAtLeast(factionId, reward.minRank)) {
      return { ok: false, reason: `Requires ${reward.minRank.toUpperCase()} standing.` };
    }
    if (inventory.state.spiritInk < reward.cost) {
      return { ok: false, reason: `Requires ${reward.cost} Spirit Ink.` };
    }

    inventory.state.spiritInk -= reward.cost;
    const notes = [];
    const g = reward.grant || {};

    if (g.pills) {
      for (const [pillId, qty] of Object.entries(g.pills)) {
        const def = PILL_CATALOG[pillId];
        if (!def) continue;
        const cur = inventory.getPillCount(pillId);
        inventory.state.pills[pillId] = Math.min(def.maxStack, cur + qty);
        notes.push(`+${qty} ${def.shortName}`);
      }
    }
    if (g.stones) {
      inventory.state.forgingStones += g.stones;
      notes.push(`+${g.stones} Stones`);
    }
    if (g.dew) {
      inventory.state.gourdDew += g.dew;
      notes.push(`+${g.dew} Gourd Dew`);
    }
    if (g.talismanId) {
      const tal = TALISMAN_CATALOG[g.talismanId];
      if (tal && !inventory.isTalismanUnlocked(g.talismanId)) {
        inventory.state.unlockedTalismans.push(g.talismanId);
        notes.push(`Talisman: ${tal.name}`);
      } else {
        if (g.fallbackStones) {
          inventory.state.forgingStones += g.fallbackStones;
          notes.push(`+${g.fallbackStones} Stones`);
        }
        if (g.fallbackPill && PILL_CATALOG[g.fallbackPill]) {
          const cur = inventory.getPillCount(g.fallbackPill);
          inventory.state.pills[g.fallbackPill] = Math.min(
            PILL_CATALOG[g.fallbackPill].maxStack,
            cur + 1
          );
          notes.push(`+1 ${PILL_CATALOG[g.fallbackPill].shortName}`);
        }
      }
    }

    inventory.save();
    return {
      ok: true,
      name: reward.name,
      summary: notes.join(' · '),
    };
  }
}
