import {
  ATTRIBUTE_META,
  RESPEC_COST_INK,
  SKILL_BRANCHES,
} from '../progression/ProgressionSystem.js';

export class SkillTreeUI {
  constructor({ progression, inventory, player, onChange = null, onClose = null }) {
    this.progression = progression;
    this.inventory = inventory;
    this.player = player;
    this.onChange = onChange;
    this.onClose = onClose;

    this.overlay = document.getElementById('skilltree-overlay');
    this.levelLabel = document.getElementById('st-level-label');
    this.xpLabel = document.getElementById('st-xp-label');
    this.attrPtsEl = document.getElementById('st-attr-pts');
    this.skillPtsEl = document.getElementById('st-skill-pts');
    this.inkEl = document.getElementById('st-ink-count');

    this.attrListEl = document.getElementById('st-attr-list');
    this.branchesEl = document.getElementById('st-branches-grid');

    this.detailTitleEl = document.getElementById('st-detail-title');
    this.detailBranchEl = document.getElementById('st-detail-branch');
    this.detailDescEl = document.getElementById('st-detail-desc');
    this.detailStatusEl = document.getElementById('st-detail-status');
    this.unlockBtn = document.getElementById('st-unlock-btn');

    this.respecBtn = document.getElementById('st-respec-btn');
    this.closeBtn = document.getElementById('st-close-btn');

    this.isOpen = false;
    this.selectedSkillId = 'blade_keen';

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.unlockBtn) {
      this.unlockBtn.addEventListener('click', () => {
        if (this.selectedSkillId && this.progression.unlockSkill(this.selectedSkillId)) {
          this.render();
          if (this.onChange) this.onChange('skill');
        }
      });
    }

    if (this.respecBtn) {
      this.respecBtn.addEventListener('click', () => {
        if (this.progression.respec(this.inventory)) {
          this.render();
          if (this.onChange) this.onChange('respec');
        }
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

  _getAttrPreview(attrId) {
    const pm = this.progression.getComputedModifiers();
    const a = this.progression.state.attributes;
    if (attrId === 'vitality') {
      const baseHp = 220 + pm.bonusHp;
      const healPct = Math.round((pm.gourdHealMult - 1) * 100);
      return `+${pm.bonusHp} HP (${baseHp}) · +${pm.bonusPosture} SHA-CHI · +${healPct}% GOURD`;
    }
    if (attrId === 'might') {
      const dmgPct = Math.round((pm.strAtkMult - 1) * 100);
      const posPct = Math.round((pm.postureBreakMult - 1) * 100);
      return `+${dmgPct}% HEAVY/STR DMG · +${posPct}% POSTURE BREAK`;
    }
    if (attrId === 'agility') {
      const dmgPct = Math.round((pm.agiAtkMult - 1) * 100);
      const spdPct = Math.round((pm.speedMult - 1) * 100);
      const ifrPct = Math.round((pm.iframeMult - 1) * 100);
      return `+${dmgPct}% KICK/BLADE/CRIT · +${spdPct}% SPD · +${ifrPct}% I-FRAMES`;
    }
    const spiPct = Math.round((pm.spiAtkMult - 1) * 100);
    const regPct = Math.round((pm.postureRegenMult - 1) * 100);
    return `+${spiPct}% QI/SKILL/EXEC DMG · +${regPct}% SHA-CHI REGEN`;
  }

  _findSkillMeta(skillId) {
    for (const branch of SKILL_BRANCHES) {
      const node = branch.nodes.find((n) => n.id === skillId);
      if (node) return { branch, node };
    }
    return { branch: SKILL_BRANCHES[0], node: SKILL_BRANCHES[0].nodes[0] };
  }

  render() {
    const st = this.progression.state;
    const xpNeeded = this.progression.getXpNeeded();

    if (this.levelLabel) this.levelLabel.textContent = `LV. ${st.level}`;
    if (this.xpLabel) this.xpLabel.textContent = `XP ${st.xp} / ${xpNeeded}`;
    if (this.attrPtsEl) this.attrPtsEl.textContent = String(st.attributePoints);
    if (this.skillPtsEl) this.skillPtsEl.textContent = String(st.skillPoints);
    if (this.inkEl) this.inkEl.textContent = String(this.inventory.state.spiritInk);

    // 1. Render 4 Core Attributes Panel
    if (this.attrListEl) {
      this.attrListEl.innerHTML = '';
      Object.values(ATTRIBUTE_META).forEach((meta) => {
        const val = st.attributes[meta.id] || 0;
        const canSpend = st.attributePoints > 0;
        const row = document.createElement('div');
        row.className = 'st-attr-card';
        row.innerHTML = `
          <div class="st-attr-top">
            <div>
              <span class="st-attr-name">${meta.name}</span>
              <span class="st-attr-val">${val}</span>
            </div>
            <button type="button" class="st-attr-plus" ${canSpend ? '' : 'disabled'}>+1</button>
          </div>
          <div class="st-attr-preview">${this._getAttrPreview(meta.id)}</div>
          <div class="st-attr-sub">${meta.summary}</div>
        `;
        const btn = row.querySelector('.st-attr-plus');
        btn.addEventListener('click', () => {
          if (this.progression.spendAttribute(meta.id)) {
            this.render();
            if (this.onChange) this.onChange('attribute');
          }
        });
        this.attrListEl.appendChild(row);
      });
    }

    // 2. Render 3-Branch SVG-Connected Skill Tree
    if (this.branchesEl) {
      this.branchesEl.innerHTML = '';
      SKILL_BRANCHES.forEach((branch) => {
        const col = document.createElement('div');
        col.className = `st-branch st-branch-${branch.id}`;
        col.style.setProperty('--branch-color', branch.color);

        const header = document.createElement('div');
        header.className = 'st-branch-header';
        header.textContent = branch.name;
        col.appendChild(header);

        const chain = document.createElement('div');
        chain.className = 'st-node-chain';

        branch.nodes.forEach((node, idx) => {
          const unlocked = this.progression.hasSkill(node.id);
          const available = this.progression.canUnlockSkill(node.id);
          const selected = this.selectedSkillId === node.id;

          if (idx > 0) {
            const parentUnlocked = this.progression.hasSkill(branch.nodes[idx - 1].id);
            const connWrap = document.createElement('div');
            connWrap.className = `st-connector-wrap${unlocked ? ' lit' : parentUnlocked ? ' ready' : ''}`;
            connWrap.innerHTML = `
              <svg class="st-connector-svg" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0 C10.8 8 13.2 16 12 24" fill="none" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            `;
            chain.appendChild(connWrap);
          }

          const nodeBtn = document.createElement('button');
          nodeBtn.type = 'button';
          nodeBtn.className = `st-node${unlocked ? ' unlocked' : available ? ' available' : ' locked'}${selected ? ' selected' : ''}`;
          nodeBtn.innerHTML = `
            <span class="st-node-tier">TIER ${idx + 1}</span>
            <span class="st-node-name">${node.name}</span>
            <span class="st-node-badge">${unlocked ? 'MASTERED' : available ? 'UNLOCK' : 'SEALED'}</span>
          `;

          nodeBtn.addEventListener('mouseenter', () => {
            this.selectedSkillId = node.id;
            this._renderDetail();
          });

          nodeBtn.addEventListener('click', () => {
            this.selectedSkillId = node.id;
            if (available) {
              if (this.progression.unlockSkill(node.id)) {
                this.render();
                if (this.onChange) this.onChange('skill');
                return;
              }
            }
            this.render();
          });

          chain.appendChild(nodeBtn);
        });

        col.appendChild(chain);
        this.branchesEl.appendChild(col);
      });
    }

    // 3. Respec button state
    if (this.respecBtn) {
      const canRespec = this.progression.canRespec(this.inventory);
      this.respecBtn.disabled = !canRespec;
      this.respecBtn.textContent = `RESPEC ALL · ${RESPEC_COST_INK} SPIRIT INK`;
    }

    this._renderDetail();
  }

  _renderDetail() {
    const { branch, node } = this._findSkillMeta(this.selectedSkillId);
    const unlocked = this.progression.hasSkill(node.id);
    const available = this.progression.canUnlockSkill(node.id);

    if (this.detailTitleEl) this.detailTitleEl.textContent = node.name.toUpperCase();
    if (this.detailBranchEl) {
      this.detailBranchEl.textContent = branch.name;
      this.detailBranchEl.style.color = branch.color;
    }
    if (this.detailDescEl) this.detailDescEl.textContent = node.desc;

    if (this.detailStatusEl) {
      if (unlocked) {
        this.detailStatusEl.textContent = 'TECHNIQUE MASTERED';
      } else if (available) {
        this.detailStatusEl.textContent = 'READY TO LEARN · 1 SKILL POINT';
      } else if (node.requires && !this.progression.hasSkill(node.requires)) {
        const reqMeta = this._findSkillMeta(node.requires);
        this.detailStatusEl.textContent = `REQUIRES: ${reqMeta.node.name.toUpperCase()}`;
      } else {
        this.detailStatusEl.textContent = 'NEED 1 SKILL POINT (LEVEL UP OR SLAY A NEW BOSS)';
      }
    }

    if (this.unlockBtn) {
      this.unlockBtn.disabled = !available;
      this.unlockBtn.textContent = unlocked ? 'MASTERED' : 'LEARN TECHNIQUE (1 PT)';
    }
  }
}
