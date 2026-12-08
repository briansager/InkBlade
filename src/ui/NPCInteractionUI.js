import { PILL_CATALOG, PILL_IDS, MERCHANT_EXTRA_GOODS } from '../progression/PillCatalog.js';
import { MOUNT_CATALOG, MOUNT_IDS } from '../world/MountSystem.js';
import { VILLAGER_BOUNTIES } from '../entities/VillageNPC.js';
import { getItemSvgIcon, getRarityMeta, renderCollapsibleDesc, bindCollapsibleDescs } from './IconLibrary.js';

const PILL_META = {
  juqiDan: { tier: 1, tag: '+45% HP · +60% QI' },
  cuitiDan: { tier: 2, tag: '+30% DEF · POISE 35s' },
  qingfengDan: { tier: 2, tag: '+30% SPD · 40s' },
  xueshaDan: { tier: 3, tag: '+35% ATK · 30s' },
  jiutianSui: { tier: 5, tag: 'PERM +1 ATTR · +25 HP' },
};

const MOUNT_TIER = {
  ferghanaSteed: 2,
  crimsonCharger: 3,
  jadeStag: 4,
  obsidianQilin: 5,
};

/**
 * InkBlade — Milestone 18: Washi Rice-Paper NPC Dialogue, Bounty, Alchemist Shop & Stable UI
 */
export class NPCInteractionUI {
  constructor({
    inventory,
    progression,
    onOpenBlacksmith = null,
    onRestInn = null,
    onBuyPill = null,
    onBuyExtra = null,
    onBuyMount = null,
    onSelectMount = null,
    onAcceptBounty = null,
    onClaimBounty = null,
    onClose = null,
  }) {
    this.inventory = inventory;
    this.progression = progression;
    this.onOpenBlacksmith = onOpenBlacksmith;
    this.onRestInn = onRestInn;
    this.onBuyPill = onBuyPill;
    this.onBuyExtra = onBuyExtra;
    this.onBuyMount = onBuyMount;
    this.onSelectMount = onSelectMount;
    this.onAcceptBounty = onAcceptBounty;
    this.onClaimBounty = onClaimBounty;
    this.onClose = onClose;

    this.overlay = document.getElementById('npc-dialogue-overlay');
    this.sealEl = document.getElementById('npc-dlg-seal');
    this.nameEl = document.getElementById('npc-dlg-name');
    this.titleEl = document.getElementById('npc-dlg-title');
    this.inkEl = document.getElementById('npc-dlg-ink');
    this.speechEl = document.getElementById('npc-dlg-speech');
    this.rumorEl = document.getElementById('npc-dlg-rumor');
    this.tabsEl = document.getElementById('npc-dlg-tabs');
    this.bodyEl = document.getElementById('npc-dlg-body');
    this.actionRowEl = document.getElementById('npc-dlg-actions');
    this.closeBtn = document.getElementById('npc-dlg-close-btn');

    this.isOpen = false;
    this.currentNpc = null;
    this.activeTab = 'talk'; // 'talk' | 'bounty' | 'alchemy' | 'stables'
    bindCollapsibleDescs(this.overlay);

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
  }

  open(npcDef, defaultTab = null) {
    this.currentNpc = npcDef;
    this.isOpen = true;
    if (defaultTab) {
      this.activeTab = defaultTab;
    } else if (npcDef.role === 'alchemist' || npcDef.role === 'merchant') {
      this.activeTab = 'alchemy';
    } else if (npcDef.role === 'stablemaster') {
      this.activeTab = 'stables';
    } else if (npcDef.role === 'elder') {
      this.activeTab = 'bounty';
    } else {
      this.activeTab = 'talk';
    }

    this.render();
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  /**
   * Open the Alchemist Pill Shop directly (e.g. from Wayfarer Shrine!).
   */
  openShrineAlchemist() {
    this.open(
      {
        id: 'shrine_alchemy_desk',
        name: 'WAYFARER APOTHECARY CHEST',
        title: 'Sanctuary Pill & Elixir Offerings',
        role: 'alchemist',
        seal: '丹',
        dialogue:
          'A lacquered cedar medicine chest beside the Wayfarer Shrine. Leave Spirit Ink offerings to replenish Murim Enhancement Pills before entering battle.',
        rumor: 'Visit Blossom-Creek Market Town (SE) or Cloud-Mist Ridge Outpost (NW) for Stablemasters, Bounties, and 30 Murim villagers.',
      },
      'alchemy'
    );
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.currentNpc = null;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
    if (this.onClose) this.onClose();
  }

  render() {
    if (!this.currentNpc) return;
    const npc = this.currentNpc;

    if (this.sealEl) this.sealEl.textContent = npc.seal || '人';
    if (this.nameEl) this.nameEl.textContent = npc.name;
    if (this.titleEl) this.titleEl.textContent = npc.title;
    if (this.inkEl) this.inkEl.textContent = String(this.inventory.state.spiritInk || 0);
    if (this.speechEl) {
      this.speechEl.innerHTML = npc.dialogue
        ? renderCollapsibleDesc(`“${npc.dialogue}”`, 'Show Full Description')
        : '';
    }
    if (this.rumorEl) {
      this.rumorEl.innerHTML = npc.rumor
        ? renderCollapsibleDesc(`JIANGHU RUMOR · ${npc.rumor}`, 'Show Full Description')
        : '';
    }

    this._renderTabs(npc);
    this._renderQuickActions(npc);
    this._renderBody(npc);
  }

  _renderTabs(npc) {
    if (!this.tabsEl) return;
    const tabs = [{ id: 'talk', label: 'DIALOGUE' }];
    if (['elder', 'guard', 'scholar', 'townsfolk', 'herbalist'].includes(npc.role)) {
      tabs.push({ id: 'bounty', label: 'VILLAGER BOUNTIES' });
    }
    if (['alchemist', 'merchant'].includes(npc.role)) {
      tabs.push({ id: 'alchemy', label: 'ALCHEMIST & GOODS' });
    }
    if (npc.role === 'stablemaster') {
      tabs.push({ id: 'stables', label: 'MURIM STABLES' });
    }

    if (!tabs.some((t) => t.id === this.activeTab)) {
      this.activeTab = tabs[0].id;
    }

    this.tabsEl.innerHTML = '';
    tabs.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `armory-btn${this.activeTab === t.id ? ' active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.activeTab = t.id;
        this.render();
      });
      this.tabsEl.appendChild(btn);
    });
  }

  _renderQuickActions(npc) {
    if (!this.actionRowEl) return;
    this.actionRowEl.innerHTML = '';

    if (npc.role === 'blacksmith') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'primary-btn';
      btn.textContent = 'OPEN BLACKSMITH FORGE & ARMORY';
      btn.addEventListener('click', () => {
        this.close();
        if (this.onOpenBlacksmith) this.onOpenBlacksmith();
      });
      this.actionRowEl.appendChild(btn);
    }

    if (npc.role === 'innkeeper') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'primary-btn';
      btn.textContent = 'DRINK TEA · FULL REST & REFILL GOURD (FREE)';
      btn.addEventListener('click', () => {
        if (this.onRestInn) this.onRestInn(npc);
        this.close();
      });
      this.actionRowEl.appendChild(btn);
    }
  }

  _renderBody(npc) {
    if (!this.bodyEl) return;
    this.bodyEl.innerHTML = '';

    if (this.activeTab === 'talk') {
      const card = document.createElement('div');
      card.className = 'npc-info-panel';
      const activeMount = this.inventory.state.activeMountId
        ? MOUNT_CATALOG[this.inventory.state.activeMountId]?.name
        : 'NONE (VISIT STABLEMASTER)';
      const activePill = PILL_CATALOG[this.inventory.state.activePillId]?.name || 'QI-GATHERING PILL';
      card.innerHTML = `
        <div class="npc-info-row"><span>EQUIPPED PILL ([Z] / [C])</span><strong>${activePill}</strong></div>
        <div class="npc-info-row"><span>ACTIVE MOUNT ([G])</span><strong>${activeMount}</strong></div>
        <div class="npc-info-row"><span>BOUNTIES COMPLETED</span><strong>${this.inventory.state.completedBounties || 0}</strong></div>
      `;
      this.bodyEl.appendChild(card);
      return;
    }

    if (this.activeTab === 'bounty') {
      const cur = this.inventory.state.activeBounty;
      const list = document.createElement('div');
      list.className = 'npc-shop-grid';

      VILLAGER_BOUNTIES.forEach((b) => {
        const isCurrent = cur && cur.id === b.id;
        const progress = isCurrent ? cur.progress || 0 : 0;
        const ready = isCurrent && progress >= b.targetCount;
        const item = document.createElement('div');
        item.className = `npc-shop-card${isCurrent ? ' active-card' : ''}`;
        item.innerHTML = `
          <div class="npc-shop-head">
            <span class="npc-shop-name">${b.title}</span>
            <span class="npc-shop-tag">${isCurrent ? `${Math.min(progress, b.targetCount)} / ${b.targetCount}` : `GOAL: ${b.targetCount}`}</span>
          </div>
          ${renderCollapsibleDesc(b.desc)}
          <div class="npc-shop-reward">REWARD: +${b.inkReward} SPIRIT INK &middot; +${b.stoneReward} FORGING STONE${b.stoneReward > 1 ? 'S' : ''} &middot; +${b.xpReward} XP</div>
        `;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = ready ? 'armory-btn forge-btn' : 'armory-btn';
        if (ready) {
          btn.textContent = 'CLAIM BOUNTY REWARD';
          btn.addEventListener('click', () => {
            if (this.onClaimBounty) this.onClaimBounty(b);
            this.render();
          });
        } else if (isCurrent) {
          btn.textContent = 'IN PROGRESS';
          btn.disabled = true;
        } else {
          btn.textContent = cur ? 'SWITCH TO THIS BOUNTY' : 'ACCEPT BOUNTY';
          btn.addEventListener('click', () => {
            if (this.onAcceptBounty) this.onAcceptBounty(b);
            this.render();
          });
        }
        item.appendChild(btn);
        list.appendChild(item);
      });
      this.bodyEl.appendChild(list);
      return;
    }

    if (this.activeTab === 'alchemy') {
      const grid = document.createElement('div');
      grid.className = 'shop-tile-grid';

      PILL_IDS.forEach((pid) => {
        const p = PILL_CATALOG[pid];
        const pm = PILL_META[pid] || { tier: 1, tag: '' };
        const r = getRarityMeta(pm.tier);
        const count = (this.inventory.state.pills && this.inventory.state.pills[pid]) || 0;
        const isMarrow = Boolean(p.stockPerCycle);
        const remainingStock = isMarrow
          ? Math.max(0, p.stockPerCycle - (this.inventory.state.marrowStockUsed || 0))
          : p.maxStack - count;
        const canAfford = this.inventory.state.spiritInk >= p.cost;
        const canBuy = canAfford && count < p.maxStack && remainingStock > 0;

        const card = document.createElement('div');
        card.className = 'shop-tile-card';
        card.style.setProperty('--rarity-color', r.color);
        card.style.setProperty('--rarity-bg', r.bg);
        card.innerHTML = `
          <div class="shop-tile-top">
            <div class="shop-tile-icon">
              ${getItemSvgIcon('pill', pid)}
              <span class="shop-tile-stack">×${count}/${p.maxStack}</span>
            </div>
            <div class="shop-tile-info">
              <div class="shop-tile-name">${p.shortName}</div>
              <div class="shop-tile-stat">${pm.tag}</div>
              <div class="shop-tile-sub">${p.chineseName}${isMarrow ? ` · STOCK ${remainingStock}` : ''}</div>
            </div>
          </div>
          ${renderCollapsibleDesc(p.desc)}
        `;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'armory-btn forge-btn shop-tile-btn';
        btn.disabled = !canBuy;
        btn.textContent =
          remainingStock <= 0
            ? isMarrow
              ? 'SOLD OUT'
              : 'FULL'
            : `BUY · ${p.cost} INK`;
        btn.addEventListener('click', () => {
          if (this.onBuyPill && this.onBuyPill(pid)) {
            this.render();
          }
        });
        card.appendChild(btn);
        grid.appendChild(card);
      });

      // Merchant extra materials (Forging Stones & Gourd Dew)
      if (npc.role === 'merchant' || npc.role === 'alchemist') {
        MERCHANT_EXTRA_GOODS.forEach((g) => {
          const isStone = g.id === 'buy_forging_stone';
          const r = getRarityMeta(isStone ? 3 : 4);
          const canBuy = this.inventory.state.spiritInk >= g.cost;
          const owned = isStone ? this.inventory.state.forgingStones : this.inventory.state.gourdDew;
          const card = document.createElement('div');
          card.className = 'shop-tile-card';
          card.style.setProperty('--rarity-color', r.color);
          card.style.setProperty('--rarity-bg', r.bg);
          card.innerHTML = `
            <div class="shop-tile-top">
              <div class="shop-tile-icon">
                ${getItemSvgIcon('material', isStone ? 'forgingStone' : 'gourdDew')}
                <span class="shop-tile-stack">×${owned}</span>
              </div>
              <div class="shop-tile-info">
                <div class="shop-tile-name">${g.name}</div>
                <div class="shop-tile-stat">${isStone ? '+1 REALM FORGE ORE' : '+1 GOURD CHARGE DEW'}</div>
                <div class="shop-tile-sub">MERCHANT SUPPLY</div>
              </div>
            </div>
          `;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'armory-btn shop-tile-btn';
          btn.disabled = !canBuy;
          btn.textContent = `BUY · ${g.cost} INK`;
          btn.addEventListener('click', () => {
            if (this.onBuyExtra && this.onBuyExtra(g)) {
              this.render();
            }
          });
          card.appendChild(btn);
          grid.appendChild(card);
        });
      }

      this.bodyEl.appendChild(grid);
      return;
    }

    if (this.activeTab === 'stables') {
      const grid = document.createElement('div');
      grid.className = 'shop-tile-grid';

      MOUNT_IDS.forEach((mid) => {
        const m = MOUNT_CATALOG[mid];
        const r = getRarityMeta(MOUNT_TIER[mid] || 2);
        const owned = (this.inventory.state.unlockedMounts || []).includes(mid);
        const active = this.inventory.state.activeMountId === mid;
        const canBuy = !owned && this.inventory.state.spiritInk >= m.cost;

        const traits = [`${m.speedMult.toFixed(2)}× SPD`];
        if (m.trample) traits.push('TRAMPLE');
        if (m.waterSkim) traits.push('WATER-SKIM');
        if (m.airDash) traits.push('AIR-DASH');

        const card = document.createElement('div');
        card.className = `shop-tile-card${active ? ' active-card' : ''}`;
        card.style.setProperty('--rarity-color', r.color);
        card.style.setProperty('--rarity-bg', r.bg);
        card.innerHTML = `
          <div class="shop-tile-top">
            <div class="shop-tile-icon">
              ${getItemSvgIcon('mount', mid)}
              <span class="shop-tile-stack">T${r.tier}</span>
            </div>
            <div class="shop-tile-info">
              <div class="shop-tile-name">${m.shortName}</div>
              <div class="shop-tile-stat">${traits.join(' · ')}</div>
              <div class="shop-tile-sub">${active ? 'ACTIVE [G]' : owned ? 'STABLED' : m.name}</div>
            </div>
          </div>
          ${renderCollapsibleDesc(m.desc || m.lore || '')}
        `;
        const btn = document.createElement('button');
        btn.type = 'button';
        if (active) {
          btn.className = 'armory-btn active';
          btn.textContent = 'SUMMON READY · PRESS [G]';
          btn.disabled = true;
        } else if (owned) {
          btn.className = 'armory-btn';
          btn.textContent = 'SET ACTIVE MOUNT';
          btn.addEventListener('click', () => {
            if (this.onSelectMount) this.onSelectMount(mid);
            this.render();
          });
        } else {
          btn.className = 'armory-btn forge-btn';
          btn.disabled = !canBuy;
          btn.textContent = `ACQUIRE MOUNT · ${m.cost} SPIRIT INK`;
          btn.addEventListener('click', () => {
            if (this.onBuyMount && this.onBuyMount(mid)) {
              this.render();
            }
          });
        }
        card.appendChild(btn);
        grid.appendChild(card);
      });

      this.bodyEl.appendChild(grid);
    }
  }
}
