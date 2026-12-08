import {
  FACTIONS,
  FACTION_IDS,
  TRIBUTE_INK_COST,
} from '../progression/FactionSystem.js';
import { getItemSvgIcon, getRarityMeta, renderCollapsibleDesc, bindCollapsibleDescs } from './IconLibrary.js';

/**
 * M20: Washi Rice-Paper Murim Factions, Sect Hierarchy, Directives & Quartermaster Modal
 * Accessible via World Map, Pause Menu, or [E] beside any of the 9 Named Sect Lieutenants.
 */
export class FactionUI {
  constructor({
    factionSystem,
    inventory,
    progression,
    onClose,
    onStandingChanged = null,
    onPurchase = null,
    onDirectiveClaimed = null,
    onToast = null,
  }) {
    this.factionSystem = factionSystem;
    this.inventory = inventory;
    this.progression = progression;
    this.onClose = onClose;
    this.onStandingChanged = onStandingChanged;
    this.onPurchase = onPurchase;
    this.onDirectiveClaimed = onDirectiveClaimed;
    this.onToast = onToast;

    this.overlay = document.getElementById('faction-overlay');
    this.tabsEl = document.getElementById('fac-tabs');
    this.inkEl = document.getElementById('fac-ink-val');
    this.greetingBox = document.getElementById('fac-greeting-box');
    this.bodyEl = document.getElementById('fac-body');
    this.closeBtn = document.getElementById('fac-close-btn');

    this.isOpen = false;
    this.activeFactionId = 'orthodox';
    this.activeLieutenant = null;
    bindCollapsibleDescs(this.overlay);

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.tabsEl) {
      this.tabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-faction-tab]');
        if (!btn) return;
        this.activeFactionId = btn.dataset.factionTab;
        this.activeLieutenant = null;
        this.render();
      });
    }
  }

  open(factionId = null, lieutenant = null) {
    if (factionId && FACTIONS[factionId]) {
      this.activeFactionId = factionId;
    }
    this.activeLieutenant = lieutenant || null;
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
    this.activeLieutenant = null;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this.onClose) this.onClose();
  }

  render() {
    if (!this.bodyEl) return;
    if (this.inkEl && this.inventory) {
      this.inkEl.textContent = String(this.inventory.state.spiritInk || 0);
    }

    // 1. Render Faction Tabs with live Standing Rank pills
    if (this.tabsEl) {
      this.tabsEl.innerHTML = FACTION_IDS.map((id) => {
        const f = FACTIONS[id];
        const rank = this.factionSystem.getRank(id);
        const active = id === this.activeFactionId ? 'active' : '';
        return `
          <button type="button" class="fac-tab-btn ${active}" data-faction-tab="${id}">
            <span class="fac-tab-seal" style="border-color:${f.color};color:${f.color}">${f.seal}</span>
            <span class="fac-tab-meta">
              <span class="fac-tab-name">${f.name}</span>
              <span class="fac-tab-rank" style="color:${rank.color}">${rank.label}</span>
            </span>
          </button>
        `;
      }).join('');
    }

    const fac = FACTIONS[this.activeFactionId] || FACTIONS.orthodox;
    const standing = this.factionSystem.getStanding(fac.id);
    const rank = this.factionSystem.getRank(fac.id);
    const pct = Math.max(0, Math.min(100, ((standing + 100) / 200) * 100));

    // 2. Optional Lieutenant Greeting Speech Box (when opened via [E] in stronghold)
    if (this.greetingBox) {
      if (this.activeLieutenant) {
        this.greetingBox.classList.remove('hidden');
        this.greetingBox.innerHTML = `
          <div class="fac-lt-greet-head">
            <strong>${this.activeLieutenant.name}</strong>
            <span>${this.activeLieutenant.title} &middot; ${this.activeLieutenant.role}</span>
          </div>
          <p class="fac-lt-greet-text">&ldquo;${this.activeLieutenant.greeting}&rdquo;</p>
        `;
      } else {
        this.greetingBox.classList.add('hidden');
        this.greetingBox.innerHTML = '';
      }
    }

    // 3. Standing Meter & Pacification Tribute
    const canPayTribute = standing < 0 && this.inventory.state.spiritInk >= TRIBUTE_INK_COST;
    const tributeBlock =
      standing < 0
        ? `
          <div class="fac-tribute-row">
            <span class="fac-tribute-note">This sect views you as <strong>${rank.label}</strong>. Pay Tribute to pacify stronghold guards back to Neutral.</span>
            <button type="button" class="fac-action-btn danger" data-fac-action="tribute" ${canPayTribute ? '' : 'disabled'}>
              PAY TRIBUTE (${TRIBUTE_INK_COST} INK)
            </button>
          </div>
        `
        : '';

    // 4. Sect Hierarchy Card (Leader + 3 Named Lieutenants + 100 Disciples Breakdown)
    const h = fac.hierarchyCounts;
    const ltHtml = fac.lieutenants
      .map(
        (lt) => `
        <div class="fac-lt-chip">
          <div class="fac-lt-name">${lt.name}</div>
          <div class="fac-lt-role">${lt.title}</div>
        </div>
      `
      )
      .join('');

    // 5. Sect Directives (Active Banner + 3 Repeatable Directives)
    const activeDir = this.factionSystem.state.activeDirective;
    const activeBannerHtml = activeDir
      ? (() => {
          const done = (activeDir.progress || 0) >= activeDir.targetCount;
          const dirFac = FACTIONS[activeDir.factionId];
          return `
            <div class="fac-active-dir ${done ? 'ready' : ''}">
              <div>
                <div class="fac-dir-kicker">ACTIVE SECT DIRECTIVE &middot; ${dirFac ? dirFac.name : ''}</div>
                <div class="fac-dir-title">${activeDir.title} (${activeDir.progress || 0}/${activeDir.targetCount})</div>
                ${renderCollapsibleDesc(activeDir.desc)}
              </div>
              ${
                done
                  ? `<button type="button" class="fac-action-btn gold" data-fac-action="claim">CLAIM REWARD</button>`
                  : `<span class="fac-dir-prog">${activeDir.progress || 0} / ${activeDir.targetCount}</span>`
              }
            </div>
          `;
        })()
      : '';

    const directivesHtml = fac.directives
      .map((d) => {
        const isCurrent = activeDir && activeDir.id === d.id;
        return `
          <div class="fac-item-card">
            <div class="fac-item-main">
              <div class="fac-item-top">
                <span class="fac-kind-badge">${d.kind}</span>
                <span class="fac-item-name">${d.title}</span>
              </div>
              ${renderCollapsibleDesc(d.desc)}
              <div class="fac-item-rewards">+${d.standingReward} Standing &middot; +${d.inkReward} Ink &middot; +${d.stoneReward} Stone &middot; +${d.xpReward} XP</div>
            </div>
            <button type="button" class="fac-action-btn" data-fac-action="accept" data-dir-id="${d.id}" ${isCurrent ? 'disabled' : ''}>
              ${isCurrent ? 'ACTIVE' : 'ACCEPT'}
            </button>
          </div>
        `;
      })
      .join('');

    // 6. Quartermaster Rewards (M24: Rarity-Framed SVG Icon Tiles!)
    const rewardsHtml = fac.rewards
      .map((r) => {
        const unlocked = this.factionSystem.hasRankAtLeast(fac.id, r.minRank);
        const canAfford = this.inventory.state.spiritInk >= r.cost;
        const reqLabel = r.minRank === 'honored' ? 'HONORED' : 'RESPECTED';
        const isSignet = Boolean(r.grant && r.grant.talismanId);
        const isStones = Boolean(r.grant && r.grant.stones);
        const tier = isSignet ? 5 : isStones ? 3 : 2;
        const rm = getRarityMeta(tier);
        const iconHtml = isSignet
          ? getItemSvgIcon('talisman', r.grant.talismanId)
          : isStones
            ? getItemSvgIcon('material', 'forgingStone')
            : getItemSvgIcon('pill', fac.id === 'orthodox' ? 'juqiDan' : 'xueshaDan');
        const statTag = isSignet
          ? 'SECT SIGNET TALISMAN'
          : isStones
            ? `+${r.grant.stones} STONES · +${r.grant.dew || 0} DEW`
            : 'SECT ELIXIR BUNDLE';
        return `
          <div class="shop-tile-card ${unlocked ? '' : 'locked'}" style="--rarity-color:${rm.color};--rarity-bg:${rm.bg}">
            <div class="shop-tile-top">
              <div class="shop-tile-icon">
                ${iconHtml}
                <span class="shop-tile-stack">T${tier}</span>
              </div>
              <div class="shop-tile-info">
                <div class="shop-tile-name">${r.name}</div>
                <div class="shop-tile-stat">${statTag}</div>
                <div class="shop-tile-sub">${reqLabel} RANK</div>
              </div>
            </div>
            ${renderCollapsibleDesc(r.desc || '')}
            <button
              type="button"
              class="fac-action-btn shop-tile-btn ${unlocked && canAfford ? 'gold' : ''}"
              data-fac-action="buy"
              data-reward-id="${r.id}"
              ${unlocked && canAfford ? '' : 'disabled'}
            >
              ${unlocked ? `CLAIM · ${r.cost} INK` : `NEED ${reqLabel}`}
            </button>
          </div>
        `;
      })
      .join('');

    this.bodyEl.innerHTML = `
      <div class="fac-hero-banner" style="border-left-color:${fac.color}">
        <div class="fac-hero-head">
          <div>
            <div class="fac-stronghold-name">${fac.strongholdName}</div>
            <div class="fac-leader-line">SECT LEADER: <strong>${fac.leaderName}</strong> &mdash; ${fac.leaderTitle}</div>
          </div>
          <div class="fac-standing-badge" style="border-color:${rank.color};color:${rank.color}">
            ${rank.label} (${standing >= 0 ? '+' : ''}${standing})
          </div>
        </div>
        ${renderCollapsibleDesc(fac.lore)}
        <div class="fac-meter-wrap">
          <div class="fac-meter-labels">
            <span>HOSTILE (-100)</span>
            <span>NEUTRAL (0)</span>
            <span>RESPECTED (+35)</span>
            <span>HONORED (+75)</span>
          </div>
          <div class="fac-meter-track">
            <div class="fac-meter-fill" style="width:${pct}%;background:${rank.color}"></div>
          </div>
        </div>
        ${tributeBlock}
      </div>

      <div class="fac-section">
        <div class="fac-section-title">SECT HIERARCHY &amp; STRONGHOLD GARRISON (${h.total} DISCIPLES)</div>
        <div class="fac-hierarchy-pills">
          <span class="fac-h-pill">OUTER DISCIPLES: <strong>${h.outer}</strong></span>
          <span class="fac-h-pill">INNER CORE: <strong>${h.inner}</strong></span>
          <span class="fac-h-pill">ELDERS &amp; GUARDIANS: <strong>${h.elders}</strong></span>
          <span class="fac-h-pill">NAMED LIEUTENANTS: <strong>${h.lieutenants}</strong></span>
        </div>
        <div class="fac-lt-grid">${ltHtml}</div>
      </div>

      <div class="fac-section">
        <div class="fac-section-title">SECT DIRECTIVES (EARN STANDING &amp; SPIRIT INK)</div>
        ${activeBannerHtml}
        <div class="fac-item-list">${directivesHtml}</div>
      </div>

      <div class="fac-section">
        <div class="fac-section-title">QUARTERMASTER VAULT (STANDING REWARDS)</div>
        <div class="shop-tile-grid">${rewardsHtml}</div>
      </div>
    `;

    // Bind dynamic buttons
    this.bodyEl.querySelectorAll('[data-fac-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.facAction;
        if (action === 'tribute') {
          const res = this.factionSystem.payTribute(fac.id, this.inventory);
          if (res.ok) {
            if (this.onStandingChanged) this.onStandingChanged(fac.id, 'pacified');
            if (this.onToast) {
              this.onToast('TRIBUTE ACCEPTED', `${fac.name} standing restored to NEUTRAL.`, 'gold');
            }
            this.render();
          }
        } else if (action === 'accept') {
          const dir = this.factionSystem.acceptDirective(fac.id, btn.dataset.dirId);
          if (dir) {
            if (this.onStandingChanged) this.onStandingChanged(fac.id, 'directive');
            if (this.onToast) {
              this.onToast('SECT DIRECTIVE ACCEPTED', `${dir.title} (0/${dir.targetCount})`, 'gold');
            }
            this.render();
          }
        } else if (action === 'claim') {
          const reward = this.factionSystem.claimActiveDirective(this.inventory, this.progression);
          if (reward) {
            if (this.onDirectiveClaimed) this.onDirectiveClaimed(reward);
            this.render();
          }
        } else if (action === 'buy') {
          const res = this.factionSystem.buyReward(fac.id, btn.dataset.rewardId, this.inventory);
          if (res.ok) {
            if (this.onPurchase) this.onPurchase(res);
            if (this.onToast) {
              this.onToast(res.name.toUpperCase(), res.summary, 'gold');
            }
            this.render();
          }
        }
      });
    });
  }
}
