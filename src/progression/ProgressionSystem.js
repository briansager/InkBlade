export const RESPEC_COST_INK = 150;

export const ATTRIBUTE_META = {
  vitality: {
    id: 'vitality',
    name: 'VITALITY',
    summary: '+18 Max HP · +8 Max Sha-Chi · +6% Gourd heal per point',
  },
  might: {
    id: 'might',
    name: 'STRENGTH',
    summary: '+4.5% Heavy / Greatsword / Odachi / Staff DMG · +4% Posture Break',
  },
  agility: {
    id: 'agility',
    name: 'AGILITY',
    summary: '+4.5% Kick / Barehanded / Blade / Fan / Crit DMG · +1.8% Speed · +2% Dodge i-frames',
  },
  spirit: {
    id: 'spirit',
    name: 'SPIRIT',
    summary: '+5.5% Qi Palm / Skill / Execution DMG · +6% Sha-Chi Regen',
  },
};

export const SKILL_BRANCHES = [
  {
    id: 'blade',
    name: 'WAY OF THE BLADE',
    color: '#e6323a',
    nodes: [
      {
        id: 'blade_keen',
        name: 'Keen Edge',
        desc: '+12% Basic Attack combo speed and damage.',
        requires: null,
      },
      {
        id: 'blade_switch',
        name: 'Flowing Switch',
        desc: 'Mid-combo Switch-Strike deals +35% damage and triggers an instant ink-slash wave.',
        requires: 'blade_keen',
      },
      {
        id: 'blade_finisher',
        name: 'Crimson Finisher',
        desc: 'Final hit of any light or heavy combo restores 10% Max HP and deals +35% posture damage.',
        requires: 'blade_switch',
      },
      {
        id: 'blade_severance',
        name: 'Sovereign Severance',
        desc: 'Heavy attacks (F / Hold LMB) launch a forward crescent ink-blade energy wave.',
        requires: 'blade_finisher',
      },
    ],
  },
  {
    id: 'ghost',
    name: 'PHANTOM GHOSTSTEP',
    color: '#2ea2ff',
    nodes: [
      {
        id: 'ghost_reflex',
        name: 'Shadow Reflex',
        desc: 'Widens Deflect and Perfect Dodge timing windows by +35ms.',
        requires: null,
      },
      {
        id: 'ghost_mirage',
        name: 'Mirage Afterimage',
        desc: 'Ghoststep and Perfect Dodge leave an exploding ink decoy that damages & staggers the attacker.',
        requires: 'ghost_reflex',
      },
      {
        id: 'ghost_siphon',
        name: 'Spirit Siphon',
        desc: 'Successful Deflects, Ghoststeps, and Perfect Dodges restore 8% HP and grant +25 Spirit Ink.',
        requires: 'ghost_mirage',
      },
      {
        id: 'ghost_execution',
        name: 'Phantom Execution',
        desc: 'Counter-attacks immediately after Ghoststep or Perfect Dodge deal guaranteed 1.6x critical damage.',
        requires: 'ghost_siphon',
      },
    ],
  },
  {
    id: 'iron',
    name: 'IRON POSTURE',
    color: '#e6b347',
    nodes: [
      {
        id: 'iron_stance',
        name: 'Unshakeable Stance',
        desc: 'Reduces Sha-Chi posture damage taken while guarding (RMB) by 25%.',
        requires: null,
      },
      {
        id: 'iron_rebound',
        name: 'Rebounding Steel',
        desc: 'Timely Deflects deal +40% bonus posture damage to the boss Sha-Chi bar.',
        requires: 'iron_stance',
      },
      {
        id: 'iron_resilience',
        name: 'Mountain Resilience',
        desc: 'Grants poise (hyper-armor) during Heavy Attack windups so light hits do not interrupt your swing.',
        requires: 'iron_rebound',
      },
      {
        id: 'iron_earthshatter',
        name: 'Earthshatter Counter',
        desc: 'Breaking a boss Sha-Chi bar unleashes a golden shockwave and boosts Execution ([E]) damage by +30%.',
        requires: 'iron_resilience',
      },
    ],
  },
];

const ALL_NODES_BY_ID = {};
SKILL_BRANCHES.forEach((b) => {
  b.nodes.forEach((n) => {
    ALL_NODES_BY_ID[n.id] = { ...n, branchId: b.id };
  });
});

export function getXpForNextLevel(level) {
  return Math.round(120 + (level - 1) * 85 + Math.pow(level - 1, 1.35) * 35);
}

export class ProgressionSystem {
  constructor({ onLevelUp = null, onChange = null } = {}) {
    this.onLevelUp = onLevelUp;
    this.onChange = onChange;
    this.state = this.createDefaultState();
  }

  createDefaultState() {
    return {
      level: 1,
      xp: 0,
      attributePoints: 0,
      skillPoints: 0,
      attributes: {
        vitality: 0,
        spirit: 0,
        might: 0,
        agility: 0,
      },
      unlockedSkills: [],
      firstKillBossIds: [],
    };
  }

  exportState() {
    return {
      level: this.state.level,
      xp: this.state.xp,
      attributePoints: this.state.attributePoints,
      skillPoints: this.state.skillPoints,
      attributes: { ...this.state.attributes },
      unlockedSkills: [...this.state.unlockedSkills],
      firstKillBossIds: [...this.state.firstKillBossIds],
    };
  }

  loadState(raw) {
    const def = this.createDefaultState();
    if (!raw || typeof raw !== 'object') {
      this.state = def;
    } else {
      this.state = {
        level: Math.max(1, Number(raw.level) || 1),
        xp: Math.max(0, Number(raw.xp) || 0),
        attributePoints: Math.max(0, Number(raw.attributePoints) || 0),
        skillPoints: Math.max(0, Number(raw.skillPoints) || 0),
        attributes: {
          vitality: Math.max(0, Number(raw.attributes?.vitality) || 0),
          spirit: Math.max(0, Number(raw.attributes?.spirit) || 0),
          might: Math.max(0, Number(raw.attributes?.might) || 0),
          agility: Math.max(0, Number(raw.attributes?.agility) || 0),
        },
        unlockedSkills: Array.isArray(raw.unlockedSkills) ? [...raw.unlockedSkills] : [],
        firstKillBossIds: Array.isArray(raw.firstKillBossIds) ? [...raw.firstKillBossIds] : [],
      };
    }
    this._emitChange();
  }

  _emitChange() {
    if (this.onChange) this.onChange(this.state);
  }

  getXpNeeded() {
    return getXpForNextLevel(this.state.level);
  }

  getUnspentTotal() {
    return this.state.attributePoints + this.state.skillPoints;
  }

  addXp(amount) {
    if (!amount || amount <= 0) return false;
    this.state.xp += Math.round(amount);

    let leveledUp = false;
    while (this.state.xp >= this.getXpNeeded()) {
      this.state.xp -= this.getXpNeeded();
      this.state.level += 1;
      this.state.attributePoints += 1;
      this.state.skillPoints += 1;
      leveledUp = true;
    }

    this._emitChange();
    if (leveledUp && this.onLevelUp) {
      this.onLevelUp(this.state.level);
    }
    return leveledUp;
  }

  awardBossDefeat(bossId) {
    const isFirstKill = !this.state.firstKillBossIds.includes(bossId);
    if (isFirstKill) {
      this.state.firstKillBossIds.push(bossId);
      this.state.skillPoints += 1; // Bonus Skill Scroll on first-time boss kill!
    }
    const xpGain = isFirstKill ? 220 : 120;
    this.addXp(xpGain);
    return { xpGain, skillScroll: isFirstKill };
  }

  spendAttribute(attrId) {
    if (this.state.attributePoints <= 0) return false;
    if (!(attrId in this.state.attributes)) return false;
    this.state.attributePoints -= 1;
    this.state.attributes[attrId] += 1;
    this._emitChange();
    return true;
  }

  hasSkill(skillId) {
    return this.state.unlockedSkills.includes(skillId);
  }

  canUnlockSkill(skillId) {
    const node = ALL_NODES_BY_ID[skillId];
    if (!node) return false;
    if (this.hasSkill(skillId)) return false;
    if (this.state.skillPoints <= 0) return false;
    if (node.requires && !this.hasSkill(node.requires)) return false;
    return true;
  }

  unlockSkill(skillId) {
    if (!this.canUnlockSkill(skillId)) return false;
    this.state.skillPoints -= 1;
    this.state.unlockedSkills.push(skillId);
    this._emitChange();
    return true;
  }

  canRespec(inventory) {
    const spentAttrs = Object.values(this.state.attributes).reduce((a, b) => a + b, 0);
    const spentSkills = this.state.unlockedSkills.length;
    if (spentAttrs + spentSkills === 0) return false;
    return Boolean(inventory && inventory.state.spiritInk >= RESPEC_COST_INK);
  }

  respec(inventory) {
    if (!this.canRespec(inventory)) return false;
    inventory.state.spiritInk -= RESPEC_COST_INK;
    inventory.save();

    const refundedAttrs = Object.values(this.state.attributes).reduce((a, b) => a + b, 0);
    const refundedSkills = this.state.unlockedSkills.length;

    this.state.attributePoints += refundedAttrs;
    this.state.skillPoints += refundedSkills;
    this.state.attributes = { vitality: 0, spirit: 0, might: 0, agility: 0 };
    this.state.unlockedSkills = [];

    this._emitChange();
    return true;
  }

  /**
   * Computes derived stat bonuses from the 4 Core Attributes + unlocked Skill Tree nodes.
   */
  getComputedModifiers() {
    const a = this.state.attributes;
    return {
      bonusHp: a.vitality * 18,
      bonusPosture: a.vitality * 8,
      gourdHealMult: 1 + a.vitality * 0.06,
      strAtkMult: 1 + a.might * 0.045,
      atkMult: 1 + a.might * 0.025,
      postureBreakMult: 1 + a.might * 0.04,
      agiAtkMult: 1 + a.agility * 0.045,
      speedMult: 1 + a.agility * 0.018,
      attackSpeedMult: 1 + a.agility * 0.018,
      iframeMult: 1 + a.agility * 0.02,
      dodgeCdMult: Math.max(0.45, 1 - a.agility * 0.03),
      agilityGraceSec: a.agility * 0.004,
      spiAtkMult: 1 + a.spirit * 0.055,
      postureRegenMult: 1 + a.spirit * 0.06,
      bonusPostureRegen: a.spirit * 1.1,
      reflexBonusSec: this.hasSkill('ghost_reflex') ? 0.035 : 0,
    };
  }
}
