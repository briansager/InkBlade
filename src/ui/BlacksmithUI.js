import {
  WEAPON_CATALOG,
  WEAPON_IDS,
  WEAPON_REALM_TIERS,
  MAX_UPGRADE_LEVEL,
  MAX_GOURD_CHARGES,
  getWeaponSvgIcon,
} from '../progression/Inventory.js';
import { MARTIAL_MANUALS, MARTIAL_MANUAL_IDS } from '../progression/MartialManuals.js';
import {
  ARMOR_SLOTS,
  ARMOR_SLOT_LABELS,
  ARMOR_SETS,
  ARMOR_SET_IDS,
} from '../progression/ArmorCatalog.js';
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
    onArmorChange = null,
    onGourdUpgrade = null,
    onTalismanChange = null,
    onManualChange = null,
    onResetBosses,
    onClose,
  }) {
    this.inventory = inventory;
    this.onLoadoutChange = onLoadoutChange;
    this.onUpgrade = onUpgrade;
    this.onArmorChange = onArmorChange;
    this.onGourdUpgrade = onGourdUpgrade;
    this.onTalismanChange = onTalismanChange;
    this.onManualChange = onManualChange;
    this.onResetBosses = onResetBosses;
    this.onClose = onClose;

    this.overlay = document.getElementById('blacksmith-overlay');
    this.inkEl = document.getElementById('armory-ink');
    this.stonesEl = document.getElementById('armory-stones');
    this.dewEl = document.getElementById('armory-dew');
    this.gourdBarEl = document.getElementById('armory-gourd-bar');
    this.manualListEl = document.getElementById('armory-manual-list');
    this.armorSummaryEl = document.getElementById('armory-armor-summary');
    this.armorListEl = document.getElementById('armory-armor-list');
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
          <div class="armory-desc">Press [H] (or D-Pad Up) to restore 38%+ Max HP. Refills at Wayfarer Shrine.</div>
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

    // M23: Secret Martial Arts Manuals ([R] Ultimate) Section
    this._renderManualsSection(st);

    // M16: 4-Piece Murim Armor Forge & Equipment Section
    this._renderArmorSection(st);

    this.listEl.innerHTML = '';

    for (const id of WEAPON_IDS) {
      const w = WEAPON_CATALOG[id];
      const unlocked = this.inventory.isUnlocked(id);
      const lvl = this.inventory.getUpgradeLevel(id);
      const realm = WEAPON_REALM_TIERS[lvl] || WEAPON_REALM_TIERS[0];
      const nextRealm = WEAPON_REALM_TIERS[Math.min(MAX_UPGRADE_LEVEL, lvl + 1)] || realm;
      const isPrimary = st.primarySlot === id;
      const isSecondary = st.secondarySlot === id;
      const cost = this.inventory.getNextUpgradeCost(id);
      const canUpg = this.inventory.canUpgrade(id);

      const curAtk = Math.round(w.baseAtk * realm.atkMult);
      const curPos = Math.round(w.basePosture * realm.posMult);
      const nextAtk = Math.round(w.baseAtk * nextRealm.atkMult);
      const nextPos = Math.round(w.basePosture * nextRealm.posMult);

      const tierNote = `${realm.shortName} · ${realm.name} (${realm.atkMult.toFixed(2)}×)`;

      const card = document.createElement('div');
      card.className = `armory-item${unlocked ? '' : ' locked'}${isPrimary || isSecondary ? ' equipped' : ''}`;

      const badgeText = isPrimary ? 'SLOT I' : isSecondary ? 'SLOT II' : unlocked ? realm.shortName : 'LOCKED';

      card.innerHTML = `
        <div class="armory-item-head">
          <div class="armory-whead-wrap">
            <span class="armory-wpn-icon" style="color:${realm.color}">${getWeaponSvgIcon(id)}</span>
            <div>
              <span class="armory-wname">${w.name}${unlocked ? ` <span class="armory-plus" style="color:${realm.color}">${realm.shortName}</span>` : ''}</span>
              <span class="armory-tier" style="${unlocked ? `color:${realm.color}` : ''}">${unlocked ? tierNote : w.source}</span>
            </div>
          </div>
          ${badgeText ? `<span class="armory-slot-pill ${unlocked ? '' : 'locked-pill'}">${badgeText}</span>` : ''}
        </div>
        <div class="armory-desc">${w.desc}</div>
        <div class="armory-stats">
          <span>ATK <b>${curAtk}</b>${cost && unlocked ? ` → <b class="stat-up">${nextAtk}</b>` : ''}</span>
          <span>SPD <b>${(w.spdRating || 1.0).toFixed(2)}×</b></span>
          <span>POSTURE <b>${curPos}</b>${cost && unlocked ? ` → <b class="stat-up">${nextPos}</b>` : ''}</span>
          <span>RANGE <b>${(w.rangeMeters || 3.0).toFixed(1)}m</b></span>
          <span>CRIT <b>${Math.round((w.critChance || 0.12) * 100)}%</b></span>
          <span>SCALE <b>${w.scaling || 'STR'}</b></span>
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
          upgBtn.textContent = 'PINNACLE SOVEREIGN (MAX)';
          upgBtn.disabled = true;
        } else {
          upgBtn.textContent = `ASCEND ${nextRealm.shortName} (${cost.stones} Stone · ${cost.ink} Ink)`;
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
      } else {
        const unlockCost = this.inventory.getWeaponUnlockCost(id);
        if (unlockCost) {
          const canUnlock = this.inventory.canUnlockWeapon(id);
          const actions = document.createElement('div');
          actions.className = 'armory-actions';
          const craftBtn = document.createElement('button');
          craftBtn.type = 'button';
          craftBtn.className = `armory-btn forge-btn${canUnlock ? '' : ' disabled'}`;
          craftBtn.disabled = !canUnlock;
          const stonePart = unlockCost.stones > 0 ? `${unlockCost.stones} Stone · ` : '';
          craftBtn.textContent = `FORGE WEAPON (${stonePart}${unlockCost.ink} Ink)`;
          craftBtn.addEventListener('click', () => {
            if (this.inventory.unlockWeaponWithInk(id)) {
              this.render();
              if (this.onLoadoutChange) this.onLoadoutChange();
            }
          });
          actions.appendChild(craftBtn);
          card.appendChild(actions);
        }
      }

      this.listEl.appendChild(card);
    }
  }

  _renderManualsSection(st) {
    if (!this.manualListEl) return;
    this.manualListEl.innerHTML = '';
    const eqId = st.equippedManualId || 'galeBladeCrescent';

    for (const id of MARTIAL_MANUAL_IDS) {
      const m = MARTIAL_MANUALS[id];
      const unlocked = this.inventory.isManualUnlocked(id);
      const equipped = eqId === id;
      const canBuy = !unlocked && m.costInk > 0 && st.spiritInk >= m.costInk;

      const card = document.createElement('div');
      card.className = `talisman-card${unlocked ? '' : ' locked'}${equipped ? ' equipped' : ''}`;
      card.style.setProperty('--talisman-color', m.color);
      card.innerHTML = `
        <div class="talisman-head">
          <span class="talisman-seal" style="border-color:${m.color}; color:${m.color}">${m.seal}</span>
          <div class="talisman-titles">
            <div class="talisman-name">${m.name}</div>
            <div class="talisman-source" style="color:${m.color}">${m.tierLabel} · ${m.damageMult.toFixed(1)}× DMG · ${m.cooldown}s CD</div>
          </div>
          ${
            unlocked
              ? `<button type="button" class="armory-btn${equipped ? ' active' : ''}">${equipped ? 'EQUIPPED [R] ✓' : 'EQUIP [R]'}</button>`
              : m.costInk > 0
                ? `<button type="button" class="armory-btn forge-btn${canBuy ? '' : ' disabled'}" ${canBuy ? '' : 'disabled'}>LEARN (${m.costInk} Ink)</button>`
                : `<span class="armory-slot-pill locked-pill">HIDDEN CHEST</span>`
          }
        </div>
        <div class="talisman-desc">${m.desc}</div>
        <div class="talisman-lore">${unlocked ? `Origin: ${m.source}` : `Hidden Location: ${m.source}`}</div>
      `;
      const btn = card.querySelector('button');
      if (btn) {
        btn.addEventListener('click', () => {
          if (unlocked) {
            this.inventory.equipManual(id);
          } else {
            this.inventory.buyManual(id);
          }
          this.render();
          if (this.onManualChange) this.onManualChange(this.inventory.getEquippedManual());
        });
      }
      this.manualListEl.appendChild(card);
    }
  }

  _renderArmorSection(st) {
    if (!this.armorListEl) return;
    const eq = st.equippedArmor || {
      head: 'initiate',
      chest: 'initiate',
      bracers: 'initiate',
      greaves: 'initiate',
    };
    const mods = this.inventory.getArmorModifiers();

    if (this.armorSummaryEl) {
      const bonusTags = [];
      if (mods.hpMult > 1.001) bonusTags.push(`+${Math.round((mods.hpMult - 1) * 100)}% HP`);
      if (mods.speedMult > 1.01) bonusTags.push(`+${Math.round((mods.speedMult - 1) * 100)}% SPD`);
      if (mods.postureDefMult > 1.001)
        bonusTags.push(`+${Math.round((mods.postureDefMult - 1) * 100)}% POSTURE DEF`);
      if (mods.qiCritMult > 1.001)
        bonusTags.push(`+${Math.round((mods.qiCritMult - 1) * 100)}% QI/CRIT`);

      this.armorSummaryEl.innerHTML = `
        <div class="armor-equipped-pills">
          ${ARMOR_SLOTS.map(
            (slot) =>
              `<span class="armor-eq-pill"><b>${ARMOR_SLOT_LABELS[slot]}:</b> ${(ARMOR_SETS[eq[slot]] || ARMOR_SETS.initiate).shortName}</span>`
          ).join('')}
        </div>
        <div class="armor-bonus-pills">
          ${bonusTags.length ? bonusTags.map((b) => `<span class="armor-bonus-tag">${b}</span>`).join('') : '<span class="armor-bonus-tag muted">BASE ROBES</span>'}
        </div>
      `;
    }

    this.armorListEl.innerHTML = '';
    for (const setId of ARMOR_SET_IDS) {
      const set = ARMOR_SETS[setId];
      const equippedCount = ARMOR_SLOTS.filter((slot) => eq[slot] === setId).length;
      const card = document.createElement('div');
      card.className = `armor-set-card${equippedCount > 0 ? ' equipped' : ''}`;
      card.innerHTML = `
        <div class="armor-set-head">
          <div class="armor-set-title-wrap">
            <span class="armor-swatch" style="background:${set.swatch}; border-color:${set.trimSwatch}"></span>
            <div>
              <div class="armory-wname">${set.name}</div>
              <div class="armory-tier">${set.tier} SET${equippedCount > 0 ? ` · ${equippedCount}/4 EQUIPPED` : ''}</div>
            </div>
          </div>
        </div>
        <div class="armory-desc">${set.bonusSummary}</div>
        <div class="armor-slot-grid"></div>
      `;

      const slotGrid = card.querySelector('.armor-slot-grid');
      for (const slot of ARMOR_SLOTS) {
        const unlocked = this.inventory.isArmorUnlocked(setId, slot);
        const isEq = eq[slot] === setId;
        const cost = this.inventory.getArmorCraftCost(setId, slot);
        const canCraft = this.inventory.canCraftArmor(setId, slot);

        const btn = document.createElement('button');
        btn.type = 'button';
        if (unlocked) {
          btn.className = `armory-btn armor-slot-btn${isEq ? ' active' : ''}`;
          btn.textContent = isEq
            ? `${ARMOR_SLOT_LABELS[slot]} ✓`
            : `EQUIP ${ARMOR_SLOT_LABELS[slot]}`;
          btn.addEventListener('click', () => {
            if (this.inventory.equipArmor(slot, setId)) {
              this.render();
              if (this.onArmorChange) this.onArmorChange(set, slot, false);
            }
          });
        } else {
          btn.className = `armory-btn forge-btn armor-slot-btn${canCraft ? '' : ' disabled'}`;
          btn.disabled = !canCraft;
          btn.textContent = `CRAFT ${ARMOR_SLOT_LABELS[slot]} (${cost.stones}S · ${cost.ink}I)`;
          btn.addEventListener('click', () => {
            if (this.inventory.craftArmor(setId, slot)) {
              this.render();
              if (this.onArmorChange) this.onArmorChange(set, slot, true);
            }
          });
        }
        slotGrid.appendChild(btn);
      }

      this.armorListEl.appendChild(card);
    }
  }
}
