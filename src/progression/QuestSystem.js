import * as THREE from 'three';
import { REGIONAL_BOSS_IDS } from '../combat/BossRoster.js';
import { WORLD_LANDMARKS, isInVillageSafeZone, getTerrainHeight } from '../world/OpenWorld.js';
import { RoamingEnemy } from '../entities/RoamingEnemy.js';

/**
 * InkBlade — Milestone 25: 5-Act Regressor Chronicle Quest System & 3 Dynamic World Events
 */
export const CHRONICLE_ACTS = [
  {
    id: 'act1',
    actNum: 1,
    roman: 'ACT I',
    title: 'FRAGMENTS IN THE BAMBOO MIST',
    seal: '竹',
    lore: 'Awakened barehanded in a ruined foothill hut, trace the sandy forkroad back into the living Murim.',
    objectives: [
      { id: 'read_signpost', label: 'Consult the Bamboo Forkroad Signpost [E]' },
      { id: 'martial_basics', label: 'Practice Barehanded or Martial Kick strikes [LMB / X]' },
      { id: 'reach_sanctuary', label: 'Reach Blossom-Creek Town or Wayfarer Sakura Sanctuary' },
    ],
    rewards: { ink: 260, stones: 2, xp: 160 },
  },
  {
    id: 'act2',
    actNum: 2,
    roman: 'ACT II',
    title: 'FORGING THE MORTAL VESSEL',
    seal: '鍛',
    lore: 'Mortal iron snaps before Grandmasters. Temper your arsenal, swallow Murim pills, and fell your first Guardian.',
    objectives: [
      { id: 'upgrade_gear', label: 'Ascend a Weapon to Tier II+ or Craft an Armor Piece [I]' },
      { id: 'use_pill', label: 'Consume a Murim Enhancement Pill [C]' },
      { id: 'slay_first_boss', label: 'Defeat any Regional Guardian Boss' },
    ],
    rewards: { ink: 450, stones: 3, dew: 1, xp: 260 },
  },
  {
    id: 'act3',
    actNum: 3,
    roman: 'ACT III',
    title: 'SEALS OF THE FOUR DIRECTIONS',
    seal: '印',
    lore: 'Shatter the four directional seals held by Kurogane, Lady Vermilion, Master Zenkō, and Kageyama.',
    objectives: [
      { id: 'slay_kurogane', label: 'Vanquish Kurogane (Crimson Maple Ruins)' },
      { id: 'slay_vermilion', label: 'Vanquish Lady Vermilion (Emerald Bamboo Sea)' },
      { id: 'slay_zenko', label: 'Vanquish Master Zenkō (Golden Ginkgo Summit)' },
      { id: 'slay_kageyama', label: 'Vanquish Kageyama (Indigo Wisteria Gorge)' },
    ],
    rewards: { ink: 900, stones: 5, xp: 420 },
  },
  {
    id: 'act4',
    actNum: 4,
    roman: 'ACT IV',
    title: 'STORM OVER THE THREE SECTS',
    seal: '宗',
    lore: 'Prove your dominion over the Orthodox, Unorthodox, and Heavenly Demon Citadels through steel or honor.',
    objectives: [
      { id: 'sect_orthodox', label: 'Unseal Orthodox Citadel Gate or reach Honored Standing' },
      { id: 'sect_unorthodox', label: 'Unseal Unorthodox Fortress Gate or reach Honored Standing' },
      { id: 'sect_demon', label: 'Unseal Heavenly Demon Gate or reach Honored Standing' },
    ],
    rewards: { ink: 1400, stones: 6, elixir: true, xp: 560 },
  },
  {
    id: 'act5',
    actNum: 5,
    roman: 'ACT V',
    title: 'ECHOES OF THE UNWRITTEN SCROLL',
    seal: '墨',
    lore: 'Return to the Ancient Ink Seal Altar and overcome the Sovereign to reclaim your complete Regressor memory.',
    objectives: [
      { id: 'slay_sovereign', label: 'Defeat the Sovereign of the Unwritten Scroll' },
    ],
    rewards: { ink: 2400, stones: 10, xp: 900 },
  },
];

export const DYNAMIC_EVENT_TEMPLATES = [
  {
    id: 'caravan_escort',
    title: 'MERCHANT CARAVAN AMBUSH',
    seal: '商',
    color: '#f2bf48',
    desc: 'Unorthodox highwaymen have cornered a village silk caravan nearby! Cut down the raiders.',
    archetypes: ['unorthodoxBandit', 'crimsonRavineRaider', 'unorthodoxBandit'],
    rewards: { ink: 380, stones: 2, xp: 180 },
  },
  {
    id: 'faction_skirmish',
    title: 'FACTION BORDER SKIRMISH',
    seal: '戦',
    color: '#48b8ff',
    desc: 'Rival sect vanguards have clashed along the frontier road. Intervene and claim the spoils!',
    archetypes: ['orthodoxSwordsman', 'demonBloodAcolyte', 'orthodoxElder'],
    rewards: { ink: 460, stones: 3, xp: 220 },
  },
  {
    id: 'mythical_surge',
    title: 'MYTHICAL BEAST SURGE',
    seal: '霊',
    color: '#c848ff',
    desc: 'A surge of wild spirit-Qi has drawn restless mythical creatures out of the mist!',
    archetypes: ['crimsonKitsune', 'jadeMistKirin'],
    rewards: { ink: 580, stones: 3, pillId: 'xueshaDan', xp: 260 },
  },
];

export class QuestSystem {
  constructor() {
    this.state = this._defaultState();
    this.activeEvent = null; // { def, center: Vector3, enemies: RoamingEnemy[], total, killed, timer }
    this._eventSpawnTimer = 42; // First dynamic world event arrives ~42s into open-world exploration
    this._eventCounter = 0;
  }

  _defaultState() {
    return {
      completedObjectives: [],
      claimedActs: [],
      seenBossIntros: [],
      completedEvents: 0,
      trackerVisible: true,
    };
  }

  exportState() {
    return {
      completedObjectives: [...this.state.completedObjectives],
      claimedActs: [...this.state.claimedActs],
      seenBossIntros: [...this.state.seenBossIntros],
      completedEvents: this.state.completedEvents || 0,
      trackerVisible: this.state.trackerVisible !== false,
    };
  }

  loadState(raw) {
    const def = this._defaultState();
    if (!raw || typeof raw !== 'object') {
      this.state = def;
      return;
    }
    this.state = {
      completedObjectives: Array.isArray(raw.completedObjectives) ? [...new Set(raw.completedObjectives)] : [],
      claimedActs: Array.isArray(raw.claimedActs) ? [...new Set(raw.claimedActs)] : [],
      seenBossIntros: Array.isArray(raw.seenBossIntros) ? [...new Set(raw.seenBossIntros)] : [],
      completedEvents: Math.max(0, Number(raw.completedEvents) || 0),
      trackerVisible: raw.trackerVisible !== false,
    };
  }

  hasSeenBossIntro(bossId) {
    return this.state.seenBossIntros.includes(bossId);
  }

  markBossIntroSeen(bossId) {
    if (!bossId || this.hasSeenBossIntro(bossId)) return;
    this.state.seenBossIntros.push(bossId);
  }

  isObjectiveDone(objId) {
    return this.state.completedObjectives.includes(objId);
  }

  completeObjective(objId) {
    if (!objId || this.isObjectiveDone(objId)) return false;
    this.state.completedObjectives.push(objId);
    return true;
  }

  markStep(objId) {
    return this.completeObjective(objId);
  }

  isActComplete(act) {
    return act.objectives.every((o) => this.isObjectiveDone(o.id));
  }

  isActClaimed(actId) {
    return this.state.claimedActs.includes(actId);
  }

  getCurrentAct() {
    for (let i = 0; i < CHRONICLE_ACTS.length; i++) {
      if (!this.isActClaimed(CHRONICLE_ACTS[i].id)) {
        return CHRONICLE_ACTS[i];
      }
    }
    return CHRONICLE_ACTS[CHRONICLE_ACTS.length - 1];
  }

  /**
   * Synchronizes quest objectives cleanly against live player state (slain bosses, gear, factions, location).
   * Returns any newly completed Acts ready for celebration & reward grant!
   */
  syncWorldState({ playerPos, inventory, factionSystem, slainBossIds, sovereignDefeated, progression }) {
    // Act I location check
    if (playerPos) {
      const inVillage = Boolean(isInVillageSafeZone(playerPos.x, playerPos.z));
      const nearShrine =
        Math.hypot(playerPos.x - WORLD_LANDMARKS.shrine.x, playerPos.z - WORLD_LANDMARKS.shrine.z) < 28;
      if (inVillage || nearShrine) {
        this.completeObjective('reach_sanctuary');
      }
    }

    // Act II gear check
    if (inventory) {
      const hasUpgradedWeapon = Object.values(inventory.state.upgradeLevels || {}).some((lvl) => lvl >= 1);
      const hasCraftedArmor = (inventory.state.unlockedArmor || []).some((id) => !id.startsWith('initiate_'));
      if (hasUpgradedWeapon || hasCraftedArmor) {
        this.completeObjective('upgrade_gear');
      }
    }

    // Act II & III Boss checks
    if (slainBossIds) {
      const regionalSlain = REGIONAL_BOSS_IDS.filter((id) => slainBossIds.has(id));
      if (regionalSlain.length >= 1) this.completeObjective('slay_first_boss');
      if (slainBossIds.has('kurogane')) this.completeObjective('slay_kurogane');
      if (slainBossIds.has('vermilion')) this.completeObjective('slay_vermilion');
      if (slainBossIds.has('zenko')) this.completeObjective('slay_zenko');
      if (slainBossIds.has('kageyama')) this.completeObjective('slay_kageyama');
    }

    // Act IV Sect checks
    if (factionSystem) {
      ['orthodox', 'unorthodox', 'demon'].forEach((fid) => {
        const cleared =
          factionSystem.isCitadelGateOpen(fid, 1) || factionSystem.hasRankAtLeast(fid, 'honored');
        if (cleared) this.completeObjective(`sect_${fid}`);
      });
    }

    // Act V Sovereign check
    if (sovereignDefeated) {
      this.completeObjective('slay_sovereign');
    }

    // Auto-claim any newly finished Story Acts and grant their rewards!
    const newlyCompletedActs = [];
    for (let i = 0; i < CHRONICLE_ACTS.length; i++) {
      const act = CHRONICLE_ACTS[i];
      if (!this.isActClaimed(act.id) && this.isActComplete(act)) {
        this.state.claimedActs.push(act.id);
        const r = act.rewards;
        if (inventory) {
          if (r.ink) inventory.state.spiritInk += r.ink;
          if (r.stones) inventory.state.forgingStones += r.stones;
          if (r.dew) inventory.state.gourdDew += r.dew;
          if (r.elixir && inventory.state.pills) {
            inventory.state.pills.jiutianSui = Math.min(3, (inventory.state.pills.jiutianSui || 0) + 1);
          }
          inventory.save();
        }
        if (progression && r.xp) {
          progression.addXp(r.xp);
        }
        newlyCompletedActs.push(act);
      }
    }
    return newlyCompletedActs;
  }

  // =========================================================================
  // DYNAMIC OPEN-WORLD EVENTS (Caravan Ambush, Faction Skirmish, Beast Surge)
  // =========================================================================
  getActiveEventEnemies() {
    if (!this.activeEvent) return [];
    return this.activeEvent.enemies.filter((e) => !e.isDead && e.root.visible);
  }

  clearActiveEvent(scene) {
    if (!this.activeEvent) return;
    this.activeEvent.enemies.forEach((e) => {
      if (e.root && e.root.parent) e.root.parent.remove(e.root);
    });
    this.activeEvent = null;
  }

  updateDynamicEvents(dt, { scene, player, engagedBoss, isSparringDojo, ngPlusCycle = 0, onEventStart, onEventComplete }) {
    if (isSparringDojo || !player || player.isDead) return;

    if (this.activeEvent) {
      const ev = this.activeEvent;
      ev.timer -= dt;
      let aliveCount = 0;
      for (let i = 0; i < ev.enemies.length; i++) {
        const e = ev.enemies[i];
        if (!e.isDead) {
          aliveCount++;
          e.update(dt, player, false, ev.enemies);
        }
      }
      ev.killed = ev.total - aliveCount;

      if (aliveCount === 0) {
        const completed = ev;
        this.state.completedEvents = (this.state.completedEvents || 0) + 1;
        this.clearActiveEvent(scene);
        this._eventSpawnTimer = 78;
        if (onEventComplete) onEventComplete(completed);
        return;
      }

      const dist = Math.hypot(player.position.x - ev.center.x, player.position.z - ev.center.z);
      if (dist > 195 || ev.timer <= 0) {
        this.clearActiveEvent(scene);
        this._eventSpawnTimer = 55;
      }
      return;
    }

    if (engagedBoss) return;
    if (isInVillageSafeZone(player.position.x, player.position.z)) return;

    this._eventSpawnTimer -= dt;
    if (this._eventSpawnTimer > 0) return;

    // Spawn a dynamic event ~34m ahead of the player on dry land!
    const tpl = DYNAMIC_EVENT_TEMPLATES[this._eventCounter % DYNAMIC_EVENT_TEMPLATES.length];
    this._eventCounter++;
    const fwdX = Math.sin(player.facingYaw || 0);
    const fwdZ = Math.cos(player.facingYaw || 0);
    const cx = THREE.MathUtils.clamp(player.position.x + fwdX * 34, -4400, 4400);
    const cz = THREE.MathUtils.clamp(player.position.z + fwdZ * 34, -4400, 4400);
    const cy = getTerrainHeight(cx, cz);
    if (cy < 0.0) {
      this._eventSpawnTimer = 14;
      return;
    }

    const enemies = tpl.archetypes.map((arch, idx) => {
      const ang = (idx / tpl.archetypes.length) * Math.PI * 2;
      const ex = cx + Math.cos(ang) * 4.5;
      const ez = cz + Math.sin(ang) * 4.5;
      const e = new RoamingEnemy({
        id: `world_ev_${tpl.id}_${Date.now()}_${idx}`,
        archetype: arch,
        x: ex,
        z: ez,
      });
      e.isWorldEventEnemy = true;
      if (ngPlusCycle > 0 && e.applyNgPlusScaling) e.applyNgPlusScaling(ngPlusCycle);
      scene.add(e.root);
      return e;
    });

    this.activeEvent = {
      def: tpl,
      center: new THREE.Vector3(cx, cy, cz),
      enemies,
      total: enemies.length,
      killed: 0,
      timer: 140,
    };
    if (onEventStart) onEventStart(this.activeEvent);
  }
}
