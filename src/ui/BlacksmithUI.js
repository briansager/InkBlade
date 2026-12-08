import {
  WEAPON_CATALOG,
  WEAPON_IDS,
  WEAPON_REALM_TIERS,
  MAX_UPGRADE_LEVEL,
  MAX_GOURD_CHARGES,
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
import { PILL_CATALOG, PILL_IDS } from '../progression/PillCatalog.js';
import { getItemSvgIcon, getRarityMeta, renderCollapsibleDesc, bindCollapsibleDescs } from './IconLibrary.js';

const ARMOR_SET_RARITY = {
  initiate: 1,
  azureWind: 2,
  crimsonLamellar: 3,
  xuanBrigandine: 4,
  heavenlyDemon: 5,
};

const PILL_RARITY = {
  juqiDan: 1,
  cuitiDan: 2,
  qingfengDan: 2,
  xueshaDan: 3,
  jiutianSui: 5,
};

const TALISMAN_RARITY = {
  rainForgedSeal: 2,
  crimsonLotusCrest: 2,
  stoneHermitBead: 3,
  mirageVeilFang: 3,
  ninePetalMirror: 3,
  skySwordPendant: 4,
  bloodCleaverFang: 4,
  azureDragonScale: 4,
  heavenlyDemonSeal: 5,
};

function renderStatBar(label, valueText, pct, deltaText = '', color = '#f2bf48') {
  const clamped = Math.max(4, Math.min(100, Math.round(pct)));
  return `
    <div class="insp-stat-row">
      <div class="insp-stat-top">
        <span class="insp-stat-lbl">${label}</span>
        <span class="insp-stat-val">${valueText}${deltaText ? ` <b class="insp-delta">${deltaText}</b>` : ''}</span>
      </div>
      <div class="insp-bar-track">
        <div class="insp-bar-fill" style="width:${clamped}%;background:${color}"></div>
      </div>
    </div>
  `;
}

/**
 * InkBlade — Milestone 24: Icon-First "Gamey" RPG Grid Armory, Inventory & Forge UI
 * Left Pane: Rarity-framed square SVG icon tiles across 3 tabs (Weapons & Manuals, 4-Piece Armor, Pills & Talismans)
 * Right Pane: Compact Visual Stat-Bar Inspector with live upgrade deltas & crisp 1-click Forge/Equip actions.
 */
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
    this.tabsEl = document.getElementById('armory-tabs');
    this.gridPaneEl = document.getElementById('armory-grid-pane');
    this.inspectorEl = document.getElementById('armory-inspector');
    this.resetBossesBtn = document.getElementById('armory-reset-bosses-btn');
    this.closeBtn = document.getElementById('armory-close-btn');

    this.isOpen = false;
    this.activeTab = 'weapons'; // 'weapons' | 'armor' | 'items'
    this.selectedItem = { kind: 'weapon', id: 'barehanded' };
    bindCollapsibleDescs(this.inspectorEl);

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.resetBossesBtn && this.onResetBosses) {
      this.resetBossesBtn.addEventListener('click', () => {
        this.onResetBosses();
        this.render();
      });
    }
    if (this.tabsEl) {
      this.tabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-armory-tab]');
        if (!btn) return;
        this.activeTab = btn.dataset.armoryTab;
        if (this.activeTab === 'weapons') {
          this.selectedItem = { kind: 'weapon', id: this.inventory.getActiveWeaponId() || 'barehanded' };
        } else if (this.activeTab === 'armor') {
          this.selectedItem = { kind: 'armor', setId: this.inventory.state.equippedArmor?.chest || 'initiate', slot: 'chest' };
        } else {
          this.selectedItem = { kind: 'gourd', id: 'gourd' };
        }
        this.render();
      });
    }
  }

  open() {
    this.isOpen = true;
    this.selectedItem = { kind: 'weapon', id: this.inventory.getActiveWeaponId() || 'barehanded' };
    this.activeTab = 'weapons';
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
    if (!this.gridPaneEl || !this.inspectorEl) return;
    const st = this.inventory.state;

    if (this.inkEl) this.inkEl.textContent = String(st.spiritInk);
    if (this.stonesEl) this.stonesEl.textContent = String(st.forgingStones);
    if (this.dewEl) this.dewEl.textContent = String(st.gourdDew || 0);

    if (this.tabsEl) {
      this.tabsEl.querySelectorAll('[data-armory-tab]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.armoryTab === this.activeTab);
      });
    }

    this._renderGridPane(st);
    this._renderInspector(st);
  }

  _makeTile({
    category,
    iconId,
    iconAccent = null,
    label,
    tier = 1,
    topLeft = '',
    topRight = '',
    locked = false,
    equipped = false,
    selected = false,
    onClick = null,
  }) {
    const r = getRarityMeta(tier);
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `game-item-tile${locked ? ' locked' : ''}${equipped ? ' equipped' : ''}${selected ? ' selected' : ''}`;
    tile.style.setProperty('--rarity-color', r.color);
    tile.style.setProperty('--rarity-bg', r.bg);
    tile.style.setProperty('--rarity-glow', r.glow);
    tile.innerHTML = `
      ${topLeft ? `<span class="tile-badge-tl">${topLeft}</span>` : ''}
      ${topRight ? `<span class="tile-badge-tr${equipped ? ' eq' : ''}">${topRight}</span>` : ''}
      <span class="tile-svg-wrap" style="color:${r.color}">${getItemSvgIcon(category, iconId, { accent: iconAccent || r.color })}</span>
      <span class="tile-label">${label}</span>
    `;
    if (onClick) {
      tile.addEventListener('click', onClick);
    }
    return tile;
  }

  _renderGridPane(st) {
    this.gridPaneEl.innerHTML = '';

    if (this.activeTab === 'weapons') {
      // 1. Weapons Icon Grid (9 tiles)
      const wHead = document.createElement('div');
      wHead.className = 'grid-sec-head';
      wHead.innerHTML = `<span>MURIM ARSENAL (${st.unlockedWeapons.length}/${WEAPON_IDS.length})</span><small>SLOTS I / II &middot; [0] BAREHANDED</small>`;
      this.gridPaneEl.appendChild(wHead);

      const wGrid = document.createElement('div');
      wGrid.className = 'game-icon-grid';
      for (const id of WEAPON_IDS) {
        const w = WEAPON_CATALOG[id];
        const unlocked = this.inventory.isUnlocked(id);
        const lvl = this.inventory.getUpgradeLevel(id);
        const realm = WEAPON_REALM_TIERS[lvl] || WEAPON_REALM_TIERS[0];
        const isPrimary = st.primarySlot === id;
        const isSecondary = st.secondarySlot === id;
        const selected = this.selectedItem.kind === 'weapon' && this.selectedItem.id === id;

        wGrid.appendChild(
          this._makeTile({
            category: 'weapon',
            iconId: id,
            label: w.shortName,
            tier: unlocked ? realm.tier : 1,
            topLeft: unlocked ? `T${realm.tier}${lvl === 5 ? '+' : ''}` : 'LOCK',
            topRight: isPrimary ? 'I' : isSecondary ? 'II' : id === 'barehanded' ? '[0]' : '',
            locked: !unlocked,
            equipped: isPrimary || isSecondary,
            selected,
            onClick: () => {
              this.selectedItem = { kind: 'weapon', id };
              this.render();
            },
          })
        );
      }
      this.gridPaneEl.appendChild(wGrid);

      // 2. Secret Martial Arts Manuals ([R] Ultimate) Icon Grid (5 tiles)
      const mHead = document.createElement('div');
      mHead.className = 'grid-sec-head';
      mHead.innerHTML = `<span>SECRET MARTIAL ARTS [R] (${(st.unlockedManuals || []).length}/${MARTIAL_MANUAL_IDS.length})</span><small>EQUIP ULTIMATE</small>`;
      this.gridPaneEl.appendChild(mHead);

      const mGrid = document.createElement('div');
      mGrid.className = 'game-icon-grid cols-5';
      for (const id of MARTIAL_MANUAL_IDS) {
        const m = MARTIAL_MANUALS[id];
        const unlocked = this.inventory.isManualUnlocked(id);
        const equipped = (st.equippedManualId || 'galeBladeCrescent') === id;
        const selected = this.selectedItem.kind === 'manual' && this.selectedItem.id === id;

        mGrid.appendChild(
          this._makeTile({
            category: 'manual',
            iconId: id,
            label: m.shortName,
            tier: m.tier,
            topLeft: `T${m.tier}`,
            topRight: equipped ? '[R]' : unlocked ? '' : '🔒',
            locked: !unlocked,
            equipped,
            selected,
            onClick: () => {
              this.selectedItem = { kind: 'manual', id };
              this.render();
            },
          })
        );
      }
      this.gridPaneEl.appendChild(mGrid);
      return;
    }

    if (this.activeTab === 'armor') {
      const eq = st.equippedArmor || { head: 'initiate', chest: 'initiate', bracers: 'initiate', greaves: 'initiate' };
      const mods = this.inventory.getArmorModifiers();
      const bonusChips = [];
      if (mods.hpMult > 1.001) bonusChips.push(`+${Math.round((mods.hpMult - 1) * 100)}% HP`);
      if (mods.speedMult > 1.01) bonusChips.push(`+${Math.round((mods.speedMult - 1) * 100)}% SPD`);
      if (mods.postureDefMult > 1.001) bonusChips.push(`+${Math.round((mods.postureDefMult - 1) * 100)}% DEF`);
      if (mods.qiCritMult > 1.001) bonusChips.push(`+${Math.round((mods.qiCritMult - 1) * 100)}% QI`);

      const summary = document.createElement('div');
      summary.className = 'armor-doll-bar';
      summary.innerHTML = `
        <div class="armor-doll-slots">
          ${ARMOR_SLOTS.map((slot) => {
            const set = ARMOR_SETS[eq[slot]] || ARMOR_SETS.initiate;
            const r = getRarityMeta(ARMOR_SET_RARITY[set.id] || 1);
            return `<span class="doll-slot-chip" style="border-color:${r.color}"><span class="doll-slot-ico" style="color:${r.color}">${getItemSvgIcon('armor', slot, { accent: set.trimSwatch })}</span><b>${set.shortName}</b></span>`;
          }).join('')}
        </div>
        <div class="armor-doll-bonuses">${bonusChips.length ? bonusChips.map((b) => `<span class="stat-pill-mini">${b}</span>`).join('') : '<span class="stat-pill-mini muted">BASE ROBES</span>'}</div>
      `;
      this.gridPaneEl.appendChild(summary);

      for (const setId of ARMOR_SET_IDS) {
        const set = ARMOR_SETS[setId];
        const tier = ARMOR_SET_RARITY[setId] || 1;
        const r = getRarityMeta(tier);
        const rowHead = document.createElement('div');
        rowHead.className = 'grid-sec-head compact';
        rowHead.innerHTML = `<span style="color:${r.color}">${set.name.toUpperCase()}</span><small>${set.tier}</small>`;
        this.gridPaneEl.appendChild(rowHead);

        const rowGrid = document.createElement('div');
        rowGrid.className = 'game-icon-grid cols-4';
        for (const slot of ARMOR_SLOTS) {
          const unlocked = this.inventory.isArmorUnlocked(setId, slot);
          const equipped = eq[slot] === setId;
          const selected =
            this.selectedItem.kind === 'armor' &&
            this.selectedItem.setId === setId &&
            this.selectedItem.slot === slot;
          rowGrid.appendChild(
            this._makeTile({
              category: 'armor',
              iconId: slot,
              iconAccent: set.trimSwatch,
              label: ARMOR_SLOT_LABELS[slot],
              tier,
              topLeft: `T${tier}`,
              topRight: equipped ? 'EQ' : unlocked ? '✓' : '🔒',
              locked: !unlocked,
              equipped,
              selected,
              onClick: () => {
                this.selectedItem = { kind: 'armor', setId, slot };
                this.render();
              },
            })
          );
        }
        this.gridPaneEl.appendChild(rowGrid);
      }
      return;
    }

    // Tab 3: Pills, Gourd & Boss Talismans
    const pHead = document.createElement('div');
    pHead.className = 'grid-sec-head';
    pHead.innerHTML = `<span>GOURD &amp; ENHANCEMENT PILLS</span><small>[H] GOURD &middot; [Z/C] PILL</small>`;
    this.gridPaneEl.appendChild(pHead);

    const pGrid = document.createElement('div');
    pGrid.className = 'game-icon-grid cols-6';
    pGrid.appendChild(
      this._makeTile({
        category: 'pill',
        iconId: 'gourd',
        label: 'INK GOURD',
        tier: st.gourdMaxCharges >= 6 ? 5 : st.gourdMaxCharges >= 5 ? 4 : 3,
        topLeft: `${st.gourdCharges}/${st.gourdMaxCharges}`,
        topRight: '[H]',
        equipped: true,
        selected: this.selectedItem.kind === 'gourd',
        onClick: () => {
          this.selectedItem = { kind: 'gourd', id: 'gourd' };
          this.render();
        },
      })
    );

    for (const pid of PILL_IDS) {
      const p = PILL_CATALOG[pid];
      const count = this.inventory.getPillCount(pid);
      const active = (st.activePillId || 'juqiDan') === pid;
      pGrid.appendChild(
        this._makeTile({
          category: 'pill',
          iconId: pid,
          label: p.shortName,
          tier: PILL_RARITY[pid] || 1,
          topLeft: `×${count}`,
          topRight: active ? '[C]' : '',
          locked: count <= 0,
          equipped: active,
          selected: this.selectedItem.kind === 'pill' && this.selectedItem.id === pid,
          onClick: () => {
            this.selectedItem = { kind: 'pill', id: pid };
            this.render();
          },
        })
      );
    }
    this.gridPaneEl.appendChild(pGrid);

    const tHead = document.createElement('div');
    tHead.className = 'grid-sec-head';
    tHead.innerHTML = `<span>BOSS TALISMAN SEALS (${st.equippedTalismans.length}/${MAX_EQUIPPED_TALISMANS} ATTUNED)</span><small>PASSIVE RELICS</small>`;
    this.gridPaneEl.appendChild(tHead);

    const tGrid = document.createElement('div');
    tGrid.className = 'game-icon-grid cols-5';
    for (const tid of TALISMAN_IDS) {
      const t = TALISMAN_CATALOG[tid];
      const unlocked = this.inventory.isTalismanUnlocked(tid);
      const equipped = this.inventory.hasTalisman(tid);
      tGrid.appendChild(
        this._makeTile({
          category: 'talisman',
          iconId: tid,
          label: t.name.split(' ').slice(0, 2).join(' '),
          tier: TALISMAN_RARITY[tid] || 3,
          topLeft: t.seal,
          topRight: equipped ? 'EQ' : unlocked ? '' : '🔒',
          locked: !unlocked,
          equipped,
          selected: this.selectedItem.kind === 'talisman' && this.selectedItem.id === tid,
          onClick: () => {
            this.selectedItem = { kind: 'talisman', id: tid };
            this.render();
          },
        })
      );
    }
    this.gridPaneEl.appendChild(tGrid);
  }

  _renderInspector(st) {
    const sel = this.selectedItem;
    this.inspectorEl.innerHTML = '';

    if (sel.kind === 'weapon') {
      const id = sel.id;
      const w = WEAPON_CATALOG[id] || WEAPON_CATALOG.barehanded;
      const unlocked = this.inventory.isUnlocked(id);
      const lvl = this.inventory.getUpgradeLevel(id);
      const realm = WEAPON_REALM_TIERS[lvl] || WEAPON_REALM_TIERS[0];
      const nextRealm = WEAPON_REALM_TIERS[Math.min(MAX_UPGRADE_LEVEL, lvl + 1)] || realm;
      const r = getRarityMeta(unlocked ? realm.tier : 1);
      const cost = this.inventory.getNextUpgradeCost(id);
      const canUpg = this.inventory.canUpgrade(id);
      const isPrimary = st.primarySlot === id;
      const isSecondary = st.secondarySlot === id;

      const curAtk = Math.round(w.baseAtk * realm.atkMult);
      const nextAtk = Math.round(w.baseAtk * nextRealm.atkMult);
      const curPos = Math.round(w.basePosture * realm.posMult);
      const nextPos = Math.round(w.basePosture * nextRealm.posMult);
      const atkDelta = cost && unlocked ? `+${nextAtk - curAtk}` : '';
      const posDelta = cost && unlocked ? `+${nextPos - curPos}` : '';

      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('weapon', id)}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">${unlocked ? `${realm.shortName} · ${realm.name}` : 'LOCKED WEAPON'}</span>
            <div class="insp-name">${w.name}</div>
            <div class="insp-sub">SCALE: ${w.scaling} &middot; ${unlocked ? `${realm.atkMult.toFixed(2)}× REALM POWER` : w.source}</div>
          </div>
        </div>
        <div class="insp-bars">
          ${renderStatBar('ATTACK', String(curAtk), (curAtk / 290) * 100, atkDelta, r.color)}
          ${renderStatBar('POSTURE BREAK', String(curPos), (curPos / 190) * 100, posDelta, '#f2bf48')}
          ${renderStatBar('TEMPO / SPD', `${(w.spdRating || 1).toFixed(2)}×`, ((w.spdRating || 1) / 1.35) * 100, '', '#48b8ff')}
          ${renderStatBar('REACH', `${(w.rangeMeters || 3).toFixed(1)}m`, ((w.rangeMeters || 3) / 4.6) * 100, '', '#42d48f')}
          ${renderStatBar('CRIT RATE', `${Math.round((w.critChance || 0.12) * 100)}%`, ((w.critChance || 0.12) / 0.3) * 100, '', '#ff5268')}
        </div>
        ${renderCollapsibleDesc(w.desc)}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;

      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      if (unlocked) {
        const b1 = document.createElement('button');
        b1.type = 'button';
        b1.className = `armory-btn${isPrimary ? ' active' : ''}`;
        b1.textContent = isPrimary ? 'SLOT I ✓' : 'EQUIP SLOT I';
        b1.addEventListener('click', () => {
          this.inventory.equipSlot(0, id);
          this.render();
          if (this.onLoadoutChange) this.onLoadoutChange();
        });

        const b2 = document.createElement('button');
        b2.type = 'button';
        b2.className = `armory-btn${isSecondary ? ' active' : ''}`;
        b2.textContent = isSecondary ? 'SLOT II ✓' : 'EQUIP SLOT II';
        b2.addEventListener('click', () => {
          this.inventory.equipSlot(1, id);
          this.render();
          if (this.onLoadoutChange) this.onLoadoutChange();
        });

        const upg = document.createElement('button');
        upg.type = 'button';
        upg.className = `armory-btn forge-btn full-w${canUpg ? '' : ' disabled'}`;
        if (!cost) {
          upg.textContent = 'PINNACLE SOVEREIGN (MAX)';
          upg.disabled = true;
        } else {
          upg.textContent = `ASCEND ${nextRealm.shortName} · ${cost.stones} STONE · ${cost.ink} INK`;
          upg.disabled = !canUpg;
          upg.addEventListener('click', () => {
            if (this.inventory.upgradeWeapon(id)) {
              this.render();
              if (this.onUpgrade) this.onUpgrade(id, this.inventory.getUpgradeLevel(id));
            }
          });
        }
        act.append(b1, b2, upg);
      } else {
        const uCost = this.inventory.getWeaponUnlockCost(id);
        if (uCost) {
          const canUnlock = this.inventory.canUnlockWeapon(id);
          const craft = document.createElement('button');
          craft.type = 'button';
          craft.className = `armory-btn forge-btn full-w${canUnlock ? '' : ' disabled'}`;
          craft.disabled = !canUnlock;
          craft.textContent = `FORGE WEAPON · ${uCost.stones > 0 ? `${uCost.stones} STONE · ` : ''}${uCost.ink} INK`;
          craft.addEventListener('click', () => {
            if (this.inventory.unlockWeaponWithInk(id)) {
              this.render();
              if (this.onLoadoutChange) this.onLoadoutChange();
            }
          });
          act.append(craft);
        } else {
          const note = document.createElement('div');
          note.className = 'insp-lock-note';
          note.textContent = `DISCOVER IN WORLD: ${w.source.toUpperCase()}`;
          act.append(note);
        }
      }
      return;
    }

    if (sel.kind === 'manual') {
      const m = MARTIAL_MANUALS[sel.id] || MARTIAL_MANUALS.galeBladeCrescent;
      const unlocked = this.inventory.isManualUnlocked(m.id);
      const equipped = (st.equippedManualId || 'galeBladeCrescent') === m.id;
      const canBuy = !unlocked && m.costInk > 0 && st.spiritInk >= m.costInk;
      const r = getRarityMeta(m.tier);

      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('manual', m.id)}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">${m.tierLabel} &middot; [R] ULTIMATE</span>
            <div class="insp-name">${m.name}</div>
            <div class="insp-sub">SEAL: ${m.seal} &middot; ${m.hits} HIT${m.hits > 1 ? 'S' : ''}</div>
          </div>
        </div>
        <div class="insp-bars">
          ${renderStatBar('POWER MULT', `${m.damageMult.toFixed(1)}×`, (m.damageMult / 9.2) * 100, '', r.color)}
          ${renderStatBar('POSTURE SHATTER', String(m.postureDamage), (m.postureDamage / 250) * 100, '', '#f2bf48')}
          ${renderStatBar('AREA RADIUS', `${m.range.toFixed(1)}m`, (m.range / 16) * 100, '', '#48b8ff')}
          ${renderStatBar('COOLDOWN', `${m.cooldown}s`, Math.max(15, 100 - m.cooldown * 3.5), '', '#42d48f')}
        </div>
        ${renderCollapsibleDesc(m.desc)}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;
      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      if (unlocked) {
        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = `armory-btn full-w${equipped ? ' active' : ' forge-btn'}`;
        eqBtn.textContent = equipped ? 'EQUIPPED TO [R] ✓' : 'EQUIP SECRET ART TO [R]';
        eqBtn.addEventListener('click', () => {
          this.inventory.equipManual(m.id);
          this.render();
          if (this.onManualChange) this.onManualChange(this.inventory.getEquippedManual());
        });
        act.append(eqBtn);
      } else if (m.costInk > 0) {
        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.className = `armory-btn forge-btn full-w${canBuy ? '' : ' disabled'}`;
        buyBtn.disabled = !canBuy;
        buyBtn.textContent = `TRANSCRIBE MANUAL · ${m.costInk} INK`;
        buyBtn.addEventListener('click', () => {
          if (this.inventory.buyManual(m.id)) {
            this.render();
            if (this.onManualChange) this.onManualChange(this.inventory.getEquippedManual());
          }
        });
        act.append(buyBtn);
      } else {
        const note = document.createElement('div');
        note.className = 'insp-lock-note';
        note.textContent = `HIDDEN CHEST: ${m.source.toUpperCase()}`;
        act.append(note);
      }
      return;
    }

    if (sel.kind === 'armor') {
      const set = ARMOR_SETS[sel.setId] || ARMOR_SETS.initiate;
      const slot = sel.slot || 'chest';
      const tier = ARMOR_SET_RARITY[set.id] || 1;
      const r = getRarityMeta(tier);
      const unlocked = this.inventory.isArmorUnlocked(set.id, slot);
      const equipped = (st.equippedArmor?.[slot] || 'initiate') === set.id;
      const cost = this.inventory.getArmorCraftCost(set.id, slot);
      const canCraft = this.inventory.canCraftArmor(set.id, slot);
      const b = set.perPieceBonus || {};

      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('armor', slot, { accent: set.trimSwatch })}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">TIER ${r.roman} · ${set.tier}</span>
            <div class="insp-name">${set.shortName} ${ARMOR_SLOT_LABELS[slot]}</div>
            <div class="insp-sub">${set.name}</div>
          </div>
        </div>
        <div class="insp-bars">
          ${renderStatBar('VITALITY / HP', b.hpMult ? `+${Math.round(b.hpMult * 100)}%` : 'BASE', (b.hpMult || 0.01) * 1200, '', '#ff5268')}
          ${renderStatBar('POSTURE DEF', b.postureDefMult ? `+${Math.round(b.postureDefMult * 100)}%` : 'BASE', (b.postureDefMult || 0.01) * 1200, '', '#f2bf48')}
          ${renderStatBar('MOBILITY SPD', b.speedMult ? `+${(b.speedMult * 100).toFixed(1)}%` : 'BASE', (b.speedMult || 0.005) * 2000, '', '#42d48f')}
          ${renderStatBar('QI & CRIT', b.qiCritMult ? `+${Math.round(b.qiCritMult * 100)}%` : 'BASE', (b.qiCritMult || 0.01) * 1400, '', '#c848ff')}
        </div>
        ${renderCollapsibleDesc(set.bonusSummary)}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;
      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      const btn = document.createElement('button');
      btn.type = 'button';
      if (unlocked) {
        btn.className = `armory-btn full-w${equipped ? ' active' : ' forge-btn'}`;
        btn.textContent = equipped ? 'EQUIPPED ✓' : `EQUIP ${ARMOR_SLOT_LABELS[slot]}`;
        btn.addEventListener('click', () => {
          if (this.inventory.equipArmor(slot, set.id)) {
            this.render();
            if (this.onArmorChange) this.onArmorChange(set, slot, false);
          }
        });
      } else {
        btn.className = `armory-btn forge-btn full-w${canCraft ? '' : ' disabled'}`;
        btn.disabled = !canCraft;
        btn.textContent = `FORGE PIECE · ${cost.stones} STONE · ${cost.ink} INK`;
        btn.addEventListener('click', () => {
          if (this.inventory.craftArmor(set.id, slot)) {
            this.render();
            if (this.onArmorChange) this.onArmorChange(set, slot, true);
          }
        });
      }
      act.append(btn);
      return;
    }

    if (sel.kind === 'gourd') {
      const maxG = st.gourdMaxCharges;
      const isMax = maxG >= MAX_GOURD_CHARGES;
      const canUpg = this.inventory.canUpgradeGourd();
      const inkCost = this.inventory.getGourdUpgradeInkCost();
      const r = getRarityMeta(maxG >= 6 ? 5 : maxG >= 5 ? 4 : 3);

      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('pill', 'gourd')}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">REFILLABLE RELIC · [H] KEY</span>
            <div class="insp-name">INK HEALING GOURD</div>
            <div class="insp-sub">CHARGES: ${st.gourdCharges} / ${maxG} (MAX ${MAX_GOURD_CHARGES})</div>
          </div>
        </div>
        <div class="insp-bars">
          ${renderStatBar('CHARGES', `${maxG} / ${MAX_GOURD_CHARGES}`, (maxG / MAX_GOURD_CHARGES) * 100, isMax ? '' : '+1', '#42d48f')}
          ${renderStatBar('RECOVERY', '38%+ MAX HP', 75, 'VIT SCALES', '#48b8ff')}
        </div>
        ${renderCollapsibleDesc('Press [H] (or D-Pad Up) during battle to sip rejuvenating ink-dew. Refills automatically at any Wayfarer Shrine or Inn.')}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;
      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `armory-btn forge-btn full-w${canUpg ? '' : ' disabled'}`;
      btn.disabled = !canUpg;
      btn.textContent = isMax ? `MAX GOURD (${MAX_GOURD_CHARGES} CHARGES)` : `INFUSE +1 CHARGE · 1 DEW · ${inkCost} INK`;
      if (!isMax) {
        btn.addEventListener('click', () => {
          if (this.inventory.upgradeGourd()) {
            this.render();
            if (this.onGourdUpgrade) this.onGourdUpgrade(this.inventory.state.gourdMaxCharges);
          }
        });
      }
      act.append(btn);
      return;
    }

    if (sel.kind === 'pill') {
      const p = PILL_CATALOG[sel.id] || PILL_CATALOG.juqiDan;
      const count = this.inventory.getPillCount(p.id);
      const r = getRarityMeta(PILL_RARITY[p.id] || 1);
      const isActive = (st.activePillId || 'juqiDan') === p.id;
      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('pill', p.id)}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">${r.label} ELIXIR · ${p.chineseName}</span>
            <div class="insp-name">${p.name}</div>
            <div class="insp-sub">POUCH: ${count} / ${p.maxStack} &middot; [C] CONSUME</div>
          </div>
        </div>
        <div class="insp-bars">
          ${renderStatBar('POUCH STACK', `${count} / ${p.maxStack}`, (count / p.maxStack) * 100, '', r.color)}
          ${renderStatBar('DURATION', p.duration ? `${p.duration}s` : 'INSTANT / PERM', p.duration ? (p.duration / 45) * 100 : 100, '', '#f2bf48')}
        </div>
        ${renderCollapsibleDesc(p.desc)}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;
      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      const eqBtn = document.createElement('button');
      eqBtn.type = 'button';
      eqBtn.className = `armory-btn full-w${isActive ? ' active' : ''}`;
      eqBtn.textContent = isActive ? 'ACTIVE ON [C] POUCH ✓' : 'SET ACTIVE ON [C] POUCH';
      eqBtn.addEventListener('click', () => {
        this.inventory.state.activePillId = p.id;
        this.inventory.save();
        this.render();
      });
      act.append(eqBtn);
      return;
    }

    if (sel.kind === 'talisman') {
      const t = TALISMAN_CATALOG[sel.id] || TALISMAN_CATALOG[TALISMAN_IDS[0]];
      const unlocked = this.inventory.isTalismanUnlocked(t.id);
      const equipped = this.inventory.hasTalisman(t.id);
      const r = getRarityMeta(TALISMAN_RARITY[t.id] || 3);

      this.inspectorEl.innerHTML = `
        <div class="insp-hero" style="--rarity-color:${r.color};--rarity-bg:${r.bg}">
          <div class="insp-icon-frame">${getItemSvgIcon('talisman', t.id)}</div>
          <div class="insp-titles">
            <span class="insp-rarity-tag">BOSS TALISMAN · SEAL ${t.seal}</span>
            <div class="insp-name">${t.name}</div>
            <div class="insp-sub">${unlocked ? `TROPHY OF ${t.bossName.toUpperCase()}` : `DEFEAT ${t.bossName.toUpperCase()}`}</div>
          </div>
        </div>
        ${renderCollapsibleDesc(`${t.desc}${t.lore ? `<br><em style="opacity:0.78">${t.lore}</em>` : ''}`)}
        <div class="insp-actions" id="insp-actions-wrap"></div>
      `;
      const act = this.inspectorEl.querySelector('#insp-actions-wrap');
      if (unlocked) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `armory-btn full-w${equipped ? ' active' : ' forge-btn'}`;
        btn.textContent = equipped ? 'ATTUNED ✓ (CLICK TO REMOVE)' : `ATTUNE TALISMAN (${st.equippedTalismans.length}/${MAX_EQUIPPED_TALISMANS})`;
        btn.addEventListener('click', () => {
          this.inventory.toggleEquipTalisman(t.id);
          this.render();
          if (this.onTalismanChange) this.onTalismanChange();
        });
        act.append(btn);
      } else {
        const note = document.createElement('div');
        note.className = 'insp-lock-note';
        note.textContent = `SEALED · VANQUISH ${t.bossName.toUpperCase()}`;
        act.append(note);
      }
    }
  }
}
