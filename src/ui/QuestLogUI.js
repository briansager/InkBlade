import { CHRONICLE_ACTS } from '../progression/QuestSystem.js';
import { FACTIONS } from '../progression/FactionSystem.js';
import { getItemSvgIcon, renderCollapsibleDesc, bindCollapsibleDescs } from './IconLibrary.js';

/**
 * InkBlade — Milestone 25: Washi Scroll [J] Regressor Chronicle Quest Log & Compact HUD Objective Tracker
 */
export class QuestLogUI {
  constructor({ questSystem, inventory, factionSystem, onClose = null }) {
    this.questSystem = questSystem;
    this.inventory = inventory;
    this.factionSystem = factionSystem;
    this.onClose = onClose;

    this.overlay = document.getElementById('questlog-overlay');
    this.bodyEl = document.getElementById('ql-body');
    this.closeBtn = document.getElementById('ql-close-btn');
    this.toggleTrackerBtn = document.getElementById('ql-toggle-tracker-btn');
    this.trackerEl = document.getElementById('objective-tracker');
    this.trackerTitleEl = document.getElementById('obj-tracker-title');
    this.trackerListEl = document.getElementById('obj-tracker-list');

    this.isOpen = false;
    bindCollapsibleDescs(this.overlay);

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.toggleTrackerBtn) {
      this.toggleTrackerBtn.addEventListener('click', () => {
        this.questSystem.state.trackerVisible = !this.questSystem.state.trackerVisible;
        this.updateTracker();
        this.render();
      });
    }
  }

  open() {
    this.isOpen = true;
    this.render();
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    bindCollapsibleDescs(this.overlay);
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this.onClose) this.onClose();
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
    return this.isOpen;
  }

  setTrackerVisible(hudVisible) {
    if (!this.trackerEl) return;
    const show = Boolean(hudVisible) && this.questSystem.state.trackerVisible !== false;
    this.trackerEl.classList.toggle('hud-hidden', !show);
  }

  updateTracker(playerPos = null) {
    if (!this.trackerTitleEl || !this.trackerListEl) return;
    const ev = this.questSystem.activeEvent;
    const act = this.questSystem.getCurrentAct();
    const lines = [];

    if (ev) {
      const dist = playerPos
        ? `${Math.round(Math.hypot(playerPos.x - ev.center.x, playerPos.z - ev.center.z))}m`
        : '';
      lines.push(
        `<div class="obj-line event-line"><span class="obj-dot event"></span><span>EVENT: ${ev.def.title} (${ev.killed}/${ev.total}) ${dist}</span></div>`
      );
    }

    const remaining = act.objectives.filter((o) => !this.questSystem.isObjectiveDone(o.id));
    this.trackerTitleEl.textContent = `${act.roman} · ${act.title}`;
    if (remaining.length === 0) {
      lines.push(`<div class="obj-line done"><span class="obj-dot done"></span><span>REGRESSOR CHRONICLE COMPLETE</span></div>`);
    } else {
      remaining.slice(0, 2).forEach((o) => {
        lines.push(`<div class="obj-line"><span class="obj-dot"></span><span>${o.label}</span></div>`);
      });
    }

    const bounty = this.inventory && this.inventory.state.activeBounty;
    if (bounty) {
      lines.push(
        `<div class="obj-line side"><span class="obj-dot gold"></span><span>BOUNTY: ${bounty.title} (${bounty.progress || 0}/${bounty.targetCount})</span></div>`
      );
    }
    const dir = this.factionSystem && this.factionSystem.state.activeDirective;
    if (dir) {
      lines.push(
        `<div class="obj-line side"><span class="obj-dot blue"></span><span>SECT: ${dir.title} (${dir.progress || 0}/${dir.targetCount})</span></div>`
      );
    }

    this.trackerListEl.innerHTML = lines.join('');
    if (this.toggleTrackerBtn) {
      this.toggleTrackerBtn.textContent =
        this.questSystem.state.trackerVisible !== false ? 'HIDE HUD TRACKER' : 'SHOW HUD TRACKER';
    }
  }

  render() {
    if (!this.bodyEl) return;
    const curAct = this.questSystem.getCurrentAct();
    const ev = this.questSystem.activeEvent;
    const bounty = this.inventory && this.inventory.state.activeBounty;
    const dir = this.factionSystem && this.factionSystem.state.activeDirective;

    const rewardChips = (r) => {
      const out = [];
      if (r.ink) out.push(`<span class="ql-rew-chip">${getItemSvgIcon('material', 'spiritInk')} +${r.ink}</span>`);
      if (r.stones) out.push(`<span class="ql-rew-chip gold">${getItemSvgIcon('material', 'forgingStone')} +${r.stones}</span>`);
      if (r.dew) out.push(`<span class="ql-rew-chip jade">${getItemSvgIcon('material', 'gourdDew')} +${r.dew}</span>`);
      if (r.elixir) out.push(`<span class="ql-rew-chip crimson">${getItemSvgIcon('pill', 'jiutianSui')} +1 ELIXIR</span>`);
      if (r.xp) out.push(`<span class="ql-rew-chip">${getItemSvgIcon('material', 'xp')} +${r.xp} XP</span>`);
      return out.join('');
    };

    const actsHtml = CHRONICLE_ACTS.map((act) => {
      const claimed = this.questSystem.isActClaimed(act.id);
      const isCurrent = act.id === curAct.id && !claimed;
      const objsHtml = act.objectives
        .map((o) => {
          const done = this.questSystem.isObjectiveDone(o.id);
          return `<div class="ql-obj${done ? ' done' : ''}"><span>${done ? '✓' : '○'}</span> ${o.label}</div>`;
        })
        .join('');
      return `
        <div class="ql-act-card${claimed ? ' completed' : isCurrent ? ' active' : ''}">
          <div class="ql-act-head">
            <span class="ql-act-seal">${act.seal}</span>
            <div class="ql-act-titles">
              <div class="ql-act-kicker">${act.roman}${claimed ? ' · COMPLETED ✓' : isCurrent ? ' · ACTIVE' : ''}</div>
              <div class="ql-act-name">${act.title}</div>
            </div>
            <div class="ql-rew-row">${rewardChips(act.rewards)}</div>
          </div>
          ${renderCollapsibleDesc(act.lore)}
          <div class="ql-obj-list">${objsHtml}</div>
        </div>
      `;
    }).join('');

    const sideBlocks = [];
    if (ev) {
      sideBlocks.push(`
        <div class="ql-side-card event">
          <div class="ql-side-title">DYNAMIC WORLD EVENT · ${ev.def.title} (${ev.killed}/${ev.total})</div>
          ${renderCollapsibleDesc(ev.def.desc)}
        </div>
      `);
    }
    if (bounty) {
      sideBlocks.push(`
        <div class="ql-side-card">
          <div class="ql-side-title">VILLAGER BOUNTY · ${bounty.title} (${bounty.progress || 0}/${bounty.targetCount})</div>
          <div class="ql-side-desc">Reward: +${bounty.inkReward} Ink · +${bounty.stoneReward} Stone · +${bounty.xpReward} XP</div>
        </div>
      `);
    }
    if (dir) {
      const f = FACTIONS[dir.factionId];
      sideBlocks.push(`
        <div class="ql-side-card">
          <div class="ql-side-title">SECT DIRECTIVE (${f ? f.name : ''}) · ${dir.title} (${dir.progress || 0}/${dir.targetCount})</div>
          ${renderCollapsibleDesc(dir.desc)}
        </div>
      `);
    }

    this.bodyEl.innerHTML = `
      ${sideBlocks.length ? `<div class="ql-side-wrap">${sideBlocks.join('')}</div>` : ''}
      <div class="ql-acts-list">${actsHtml}</div>
    `;
    this.updateTracker();
  }
}
