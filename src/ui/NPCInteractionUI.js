import { PILL_CATALOG, PILL_IDS, MERCHANT_EXTRA_GOODS } from '../progression/PillCatalog.js';
import { MOUNT_CATALOG, MOUNT_IDS } from '../world/MountSystem.js';
import { VILLAGER_BOUNTIES } from '../entities/VillageNPC.js';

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
    if (this.speechEl) this.speechEl.textContent = `“${npc.dialogue}”`;
    if (this.rumorEl) this.rumorEl.textContent = npc.rumor ? `JIANGHU RUMOR · ${npc.rumor}` : '';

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
          <div class="npc-shop-desc">${b.desc}</div>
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
      grid.className = 'npc-shop-grid';

      PILL_IDS.forEach((pid) => {
        const p = PILL_CATALOG[pid];
        const count = (this.inventory.state.pills && this.inventory.state.pills[pid]) || 0;
        const isMarrow = Boolean(p.stockPerCycle);
        const remainingStock = isMarrow
          ? Math.max(0, p.stockPerCycle - (this.inventory.state.marrowStockUsed || 0))
          : p.maxStack - count;
        const canAfford = this.inventory.state.spiritInk >= p.cost;
        const canBuy = canAfford && count < p.maxStack && remainingStock > 0;

        const card = document.createElement('div');
        card.className = 'npc-shop-card';
        card.innerHTML = `
          <div class="npc-shop-head">
            <span class="npc-pill-seal" style="border-color:${p.color};color:${p.color}">${p.seal}</span>
            <div class="npc-shop-titles">
              <div class="npc-shop-name">${p.name}</div>
              <div class="npc-shop-sub">${p.chineseName}</div>
            </div>
            <span class="npc-shop-tag">OWNED: ${count}/${p.maxStack}${isMarrow ? ` · STOCK ${remainingStock}` : ''}</span>
          </div>
          <div class="npc-shop-desc">${p.desc}</div>
        `;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'armory-btn forge-btn';
        btn.disabled = !canBuy;
        btn.textContent =
          remainingStock <= 0
            ? isMarrow
              ? 'SOLD OUT (NEXT NG+)'
              : 'POUCH FULL'
            : `BUY · ${p.cost} SPIRIT INK`;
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
          const canBuy = this.inventory.state.spiritInk >= g.cost;
          const card = document.createElement('div');
          card.className = 'npc-shop-card';
          card.innerHTML = `
            <div class="npc-shop-head">
              <span class="npc-pill-seal" style="border-color:${g.color};color:${g.color}">${g.seal}</span>
              <div class="npc-shop-titles">
                <div class="npc-shop-name">${g.name}</div>
                <div class="npc-shop-sub">MERCHANT SUPPLY</div>
              </div>
              <span class="npc-shop-tag">${g.id === 'buy_forging_stone' ? `OWNED: ${this.inventory.state.forgingStones}` : `OWNED: ${this.inventory.state.gourdDew}`}</span>
            </div>
            <div class="npc-shop-desc">${g.desc}</div>
          `;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'armory-btn';
          btn.disabled = !canBuy;
          btn.textContent = `BUY · ${g.cost} SPIRIT INK`;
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
      grid.className = 'npc-shop-grid';

      MOUNT_IDS.forEach((mid) => {
        const m = MOUNT_CATALOG[mid];
        const owned = (this.inventory.state.unlockedMounts || []).includes(mid);
        const active = this.inventory.state.activeMountId === mid;
        const canBuy = !owned && this.inventory.state.spiritInk >= m.cost;

        const traits = [`${m.speedMult.toFixed(2)}× SPEED`];
        if (m.trample) traits.push('GALLOP TRAMPLE');
        if (m.waterSkim) traits.push('WATER-SKIM');
        if (m.airDash) traits.push('DOUBLE-JUMP AIR-DASH');

        const card = document.createElement('div');
        card.className = `npc-shop-card${active ? ' active-card' : ''}`;
        card.innerHTML = `
          <div class="npc-shop-head">
            <span class="npc-pill-seal" style="border-color:#${m.accentHex.toString(16).padStart(6, '0')};color:#${m.accentHex.toString(16).padStart(6, '0')}">${m.seal}</span>
            <div class="npc-shop-titles">
              <div class="npc-shop-name">${m.name}</div>
              <div class="npc-shop-sub">${traits.join(' · ')}</div>
            </div>
            <span class="npc-shop-tag">${active ? 'ACTIVE [G]' : owned ? 'STABLED' : `${m.cost} INK`}</span>
          </div>
          <div class="npc-shop-desc">${m.desc}</div>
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
