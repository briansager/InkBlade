import {
  WEAPON_CATALOG,
  WEAPON_IDS,
  MAX_UPGRADE_LEVEL,
  MAX_GOURD_CHARGES,
} from '../progression/Inventory.js';
import {
  TALISMAN_CATALOG,
  TALISMAN_IDS,
  MAX_EQUIPPED_TALISMANS,
} from '../progression/Talismans.js';

export class BlacksmithUI {
  constructor({
    inventory,
    onLoadoutChange,
    onUpgrade,
    onGourdUpgrade = null,
    onTalismanChange = null,
    onResetBosses,
    onClose,
  }) {
    this.inventory = inventory;
    this.onLoadoutChange = onLoadoutChange;
    this.onUpgrade = onUpgrade;
    this.onGourdUpgrade = onGourdUpgrade;
    this.onTalismanChange = onTalismanChange;
    this.onResetBosses = onResetBosses;
    this.onClose = onClose;

    this.overlay = document.getElementById('blacksmith-overlay');
    this.inkEl = document.getElementById('armory-ink');
    this.stonesEl = document.getElementById('armory-stones');
    this.dewEl = document.getElementById('armory-dew');
    this.gourdBarEl = document.getElementById('armory-gourd-bar');
    this.listEl = document.getElementById('armory-weapon-list');
    this.talismanListEl = document.getElementById('armory-talisman-list');
    this.talismanCountEl = document.getElementById('armory-talisman-count');
    this.resetBossesBtn = document.getElementById('armory-reset-bosses-btn');
    this.closeBtn = document.getElementById('armory-close-btn');

    this.isOpen = false;

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.resetBossesBtn && this.onResetBosses) {
      this.resetBossesBtn.addEventListener('click', () => {
        this.onResetBosses();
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

  render() {
    if (!this.listEl) return;
    const st = this.inventory.state;

    if (this.inkEl) this.inkEl.textContent = String(st.spiritInk);
    if (this.stonesEl) this.stonesEl.textContent = String(st.forgingStones);
    if (this.dewEl) this.dewEl.textContent = String(st.gourdDew || 0);

    // Ink Healing Gourd upgrade bar
    if (this.gourdBarEl) {
      const maxG = st.gourdMaxCharges;
      const isMax = maxG >= MAX_GOURD_CHARGES;
      const canUpgGourd = this.inventory.canUpgradeGourd();
      const inkCost = this.inventory.getGourdUpgradeInkCost();
      this.gourdBarEl.innerHTML = `
        <div class="gourd-bar-info">
          <div class="armory-wname">INK HEALING GOURD <span class="armory-plus">${st.gourdCharges}/${maxG} CHARGES</span></div>
          <div class="armory-desc">Press [R] (or D-Pad Up) to restore 38%+ Max HP. Refills at Wayfarer Shrine.</div>
        </div>
        <button type="button" id="armory-gourd-upg-btn" class="armory-btn forge-btn${canUpgGourd ? '' : ' disabled'}" ${canUpgGourd ? '' : 'disabled'}>
          ${isMax ? `MAX GOURD (${MAX_GOURD_CHARGES})` : `INFUSE +1 CHARGE (1 Dew · ${inkCost} Ink)`}
        </button>
      `;
      const btn = this.gourdBarEl.querySelector('#armory-gourd-upg-btn');
      if (btn && !isMax) {
        btn.addEventListener('click', () => {
          if (this.inventory.upgradeGourd()) {
            this.render();
            if (this.onGourdUpgrade) this.onGourdUpgrade(this.inventory.state.gourdMaxCharges);
          }
        });
      }
    }

    // Boss Talisman Attunement (2 Active Slots)
    if (this.talismanCountEl) {
      this.talismanCountEl.textContent = `${st.equippedTalismans.length} / ${MAX_EQUIPPED_TALISMANS} ATTUNED`;
    }
    if (this.talismanListEl) {
      this.talismanListEl.innerHTML = '';
      for (const tid of TALISMAN_IDS) {
        const t = TALISMAN_CATALOG[tid];
        const unlocked = this.inventory.isTalismanUnlocked(tid);
        const equipped = this.inventory.hasTalisman(tid);
        const card = document.createElement('div');
        card.className = `talisman-card${unlocked ? '' : ' locked'}${equipped ? ' equipped' : ''}`;
        card.style.setProperty('--talisman-color', t.color);
        card.innerHTML = `
          <div class="talisman-head">
            <span class="talisman-seal">${t.seal}</span>
            <div class="talisman-titles">
              <div class="talisman-name">${t.name}</div>
              <div class="talisman-source">${unlocked ? t.bossName : `DEFEAT ${t.bossName.toUpperCase()}`}</div>
            </div>
            ${
              unlocked
                ? `<button type="button" class="armory-btn${equipped ? ' active' : ''}">${equipped ? 'ATTUNED ✓' : 'ATTUNE'}</button>`
                : `<span class="armory-slot-pill locked-pill">SEALED</span>`
            }
          </div>
          <div class="talisman-desc">${t.desc}</div>
          <div class="talisman-lore">${t.lore}</div>
        `;
        if (unlocked) {
          const btn = card.querySelector('button');
          btn.addEventListener('click', () => {
            this.inventory.toggleEquipTalisman(tid);
            this.render();
            if (this.onTalismanChange) this.onTalismanChange();
          });
        }
        this.talismanListEl.appendChild(card);
      }
    }

    this.listEl.innerHTML = '';

    for (const id of WEAPON_IDS) {
      const w = WEAPON_CATALOG[id];
      const unlocked = this.inventory.isUnlocked(id);
      const lvl = this.inventory.getUpgradeLevel(id);
      const isPrimary = st.primarySlot === id;
      const isSecondary = st.secondarySlot === id;
      const cost = this.inventory.getNextUpgradeCost(id);
      const canUpg = this.inventory.canUpgrade(id);

      const curAtk = Math.round(w.baseAtk * this.inventory.getDamageMultiplier(id));
      const curPos = Math.round(w.basePosture * this.inventory.getPostureMultiplier(id));
      const nextAtk = Math.round(w.baseAtk * (1 + Math.min(MAX_UPGRADE_LEVEL, lvl + 1) * 0.12));
      const nextPos = Math.round(w.basePosture * (1 + Math.min(MAX_UPGRADE_LEVEL, lvl + 1) * 0.1));

      const tierNote =
        lvl >= 5
          ? 'SOVEREIGN TRAIL (+5)'
          : lvl >= 3
            ? 'EVOLVED TRAIL (+3)'
            : lvl === 2
              ? 'NEXT: +3 EVOLVED TRAIL'
              : lvl === 4
                ? 'NEXT: +5 SOVEREIGN TRAIL'
                : 'STANDARD INK TRAIL';

      const card = document.createElement('div');
      card.className = `armory-item${unlocked ? '' : ' locked'}${isPrimary || isSecondary ? ' equipped' : ''}`;

      const badgeText = isPrimary ? 'SLOT I' : isSecondary ? 'SLOT II' : unlocked ? '' : 'LOCKED';

      card.innerHTML = `
        <div class="armory-item-head">
          <div>
            <span class="armory-wname">${w.name}${unlocked && lvl > 0 ? ` <span class="armory-plus">+${lvl}</span>` : ''}</span>
            <span class="armory-tier">${unlocked ? tierNote : w.source}</span>
          </div>
          ${badgeText ? `<span class="armory-slot-pill ${unlocked ? '' : 'locked-pill'}">${badgeText}</span>` : ''}
        </div>
        <div class="armory-desc">${w.desc}</div>
        <div class="armory-stats">
          <span>ATK: <b>${curAtk}</b>${cost && unlocked ? ` → <b class="stat-up">${nextAtk}</b>` : ''}</span>
          <span>SHA-CHI: <b>${curPos}</b>${cost && unlocked ? ` → <b class="stat-up">${nextPos}</b>` : ''}</span>
        </div>
      `;

      if (unlocked) {
        const actions = document.createElement('div');
        actions.className = 'armory-actions';

        const btn1 = document.createElement('button');
        btn1.type = 'button';
        btn1.className = `armory-btn${isPrimary ? ' active' : ''}`;
        btn1.textContent = isPrimary ? 'SLOT I ✓' : 'EQUIP I';
        btn1.addEventListener('click', () => {
          this.inventory.equipSlot(0, id);
          this.render();
          if (this.onLoadoutChange) this.onLoadoutChange();
        });

        const btn2 = document.createElement('button');
        btn2.type = 'button';
        btn2.className = `armory-btn${isSecondary ? ' active' : ''}`;
        btn2.textContent = isSecondary ? 'SLOT II ✓' : 'EQUIP II';
        btn2.addEventListener('click', () => {
          this.inventory.equipSlot(1, id);
          this.render();
          if (this.onLoadoutChange) this.onLoadoutChange();
        });

        const upgBtn = document.createElement('button');
        upgBtn.type = 'button';
        upgBtn.className = `armory-btn forge-btn${canUpg ? '' : ' disabled'}`;
        if (!cost) {
          upgBtn.textContent = 'MAX FORGED (+5)';
          upgBtn.disabled = true;
        } else {
          upgBtn.textContent = `FORGE +${lvl + 1} (${cost.stones} Stone · ${cost.ink} Ink)`;
          upgBtn.disabled = !canUpg;
          upgBtn.addEventListener('click', () => {
            if (this.inventory.upgradeWeapon(id)) {
              this.render();
              if (this.onUpgrade) this.onUpgrade(id, this.inventory.getUpgradeLevel(id));
            }
          });
        }

        actions.append(btn1, btn2, upgBtn);
        card.appendChild(actions);
      }

      this.listEl.appendChild(card);
    }
  }
}
