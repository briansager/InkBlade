import {
  WEAPON_CATALOG,
  WEAPON_IDS,
  MAX_UPGRADE_LEVEL,
} from '../progression/Inventory.js';

export class BlacksmithUI {
  constructor({ inventory, onLoadoutChange, onUpgrade, onResetBosses, onClose }) {
    this.inventory = inventory;
    this.onLoadoutChange = onLoadoutChange;
    this.onUpgrade = onUpgrade;
    this.onResetBosses = onResetBosses;
    this.onClose = onClose;

    this.overlay = document.getElementById('blacksmith-overlay');
    this.inkEl = document.getElementById('armory-ink');
    this.stonesEl = document.getElementById('armory-stones');
    this.listEl = document.getElementById('armory-weapon-list');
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
