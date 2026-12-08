import {
  ATTRIBUTE_META,
  RESPEC_COST_INK,
  SKILL_BRANCHES,
} from '../progression/ProgressionSystem.js';
import { getItemSvgIcon, renderCollapsibleDesc, bindCollapsibleDescs } from './IconLibrary.js';

const ATTR_STYLE = {
  vitality: { short: 'VIT', perPt: '+18 HP', color: '#42d48f' },
  might: { short: 'STR', perPt: '+4.5% DMG', color: '#ff5268' },
  agility: { short: 'AGI', perPt: '+4.5% CRIT', color: '#48b8ff' },
  spirit: { short: 'SPI', perPt: '+5.5% QI', color: '#f2bf48' },
};

// Normalized 0..100 constellation node coordinates radiating from Dantian Core (50, 88)
const MERIDIAN_COORDS = {
  // Branch 1: Way of the Blade (Left Crimson Constellation Arc)
  blade_keen: { x: 24, y: 72 },
  blade_switch: { x: 16, y: 52 },
  blade_finisher: { x: 22, y: 31 },
  blade_severance: { x: 14, y: 12 },
  // Branch 2: Phantom Ghoststep (Center Azure Constellation Spine)
  ghost_reflex: { x: 50, y: 66 },
  ghost_mirage: { x: 45, y: 47 },
  ghost_siphon: { x: 55, y: 29 },
  ghost_execution: { x: 50, y: 11 },
  // Branch 3: Iron Posture (Right Antique-Gold Constellation Arc)
  iron_stance: { x: 76, y: 72 },
  iron_rebound: { x: 84, y: 52 },
  iron_resilience: { x: 78, y: 31 },
  iron_earthshatter: { x: 86, y: 12 },
};

const DANTIAN_PT = { x: 50, y: 89 };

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
    bindCollapsibleDescs(this.overlay);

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

  _getAttrCompactPill(attrId) {
    const pm = this.progression.getComputedModifiers();
    if (attrId === 'vitality') {
      return `HP ${220 + pm.bonusHp} · +${pm.bonusPosture} QI`;
    }
    if (attrId === 'might') {
      return `+${Math.round((pm.strAtkMult - 1) * 100)}% STR · +${Math.round((pm.postureBreakMult - 1) * 100)}% POS`;
    }
    if (attrId === 'agility') {
      return `+${Math.round((pm.agiAtkMult - 1) * 100)}% AGI · +${Math.round((pm.speedMult - 1) * 100)}% SPD`;
    }
    return `+${Math.round((pm.spiAtkMult - 1) * 100)}% SPI · +${Math.round((pm.postureRegenMult - 1) * 100)}% REGEN`;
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

    // 1. Compact Icon + Numeric Stat Pills for the 4 Core Attributes
    if (this.attrListEl) {
      this.attrListEl.innerHTML = '';
      Object.values(ATTRIBUTE_META).forEach((meta) => {
        const val = st.attributes[meta.id] || 0;
        const canSpend = st.attributePoints > 0;
        const as = ATTR_STYLE[meta.id] || ATTR_STYLE.vitality;
        const card = document.createElement('div');
        card.className = 'meridian-attr-pill';
        card.style.setProperty('--attr-color', as.color);
        card.innerHTML = `
          <div class="m-attr-icon">${getItemSvgIcon('skill', meta.id)}</div>
          <div class="m-attr-info">
            <div class="m-attr-top">
              <span class="m-attr-code">${as.short}</span>
              <span class="m-attr-rate">${as.perPt}</span>
              <span class="m-attr-num">${val}</span>
            </div>
            <div class="m-attr-total">${this._getAttrCompactPill(meta.id)}</div>
          </div>
          <button type="button" class="st-attr-plus" ${canSpend ? '' : 'disabled'}>+1</button>
        `;
        const btn = card.querySelector('.st-attr-plus');
        btn.addEventListener('click', () => {
          if (this.progression.spendAttribute(meta.id)) {
            this.render();
            if (this.onChange) this.onChange('attribute');
          }
        });
        this.attrListEl.appendChild(card);
      });
    }

    // 2. Interactive Visual Meridian Constellation Diagram (Glowing SVG Qi Lines + Circular Skill Nodes!)
    if (this.branchesEl) {
      this.branchesEl.innerHTML = '';
      this.branchesEl.className = 'meridian-constellation-stage';

      // Build glowing SVG Qi-Meridian line overlay (viewBox 0 0 100 100 preserveAspectRatio="none")
      const lines = [];
      SKILL_BRANCHES.forEach((branch) => {
        branch.nodes.forEach((node, idx) => {
          const to = MERIDIAN_COORDS[node.id];
          const from = idx === 0 ? DANTIAN_PT : MERIDIAN_COORDS[branch.nodes[idx - 1].id];
          if (!to || !from) return;
          const unlocked = this.progression.hasSkill(node.id);
          const ready = !unlocked && (idx === 0 || this.progression.hasSkill(branch.nodes[idx - 1].id));
          const strokeCol = unlocked ? branch.color : ready ? 'rgba(242, 210, 130, 0.52)' : 'rgba(220, 212, 198, 0.16)';
          const cls = unlocked ? 'meridian-line lit' : ready ? 'meridian-line ready' : 'meridian-line';
          const mx = (from.x + to.x) * 0.5 + (branch.id === 'blade' ? -3 : branch.id === 'iron' ? 3 : 0);
          const my = (from.y + to.y) * 0.5;
          lines.push(
            `<path class="${cls}" d="M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}" stroke="${strokeCol}" />`
          );
        });
      });

      const svgHtml = `
        <svg class="meridian-svg-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="${DANTIAN_PT.x}" cy="${DANTIAN_PT.y}" r="5.2" fill="rgba(242, 191, 72, 0.14)" stroke="rgba(242, 191, 72, 0.65)" stroke-width="0.45" />
          ${lines.join('')}
        </svg>
      `;
      this.branchesEl.insertAdjacentHTML('beforeend', svgHtml);

      // Branch Constellation Header Tags
      const branchHeaders = [
        { b: SKILL_BRANCHES[0], x: 18 },
        { b: SKILL_BRANCHES[1], x: 50 },
        { b: SKILL_BRANCHES[2], x: 82 },
      ];
      branchHeaders.forEach(({ b, x }) => {
        const tag = document.createElement('div');
        tag.className = 'meridian-branch-tag';
        tag.style.left = `${x}%`;
        tag.style.color = b.color;
        tag.textContent = b.name;
        this.branchesEl.appendChild(tag);
      });

      // Central Dantian Qi Core emblem
      const core = document.createElement('div');
      core.className = 'meridian-dantian-core';
      core.style.left = `${DANTIAN_PT.x}%`;
      core.style.top = `${DANTIAN_PT.y}%`;
      core.innerHTML = '<span>丹田</span>';
      this.branchesEl.appendChild(core);

      // 12 Interactive Circular SVG Meridian Nodes
      SKILL_BRANCHES.forEach((branch) => {
        branch.nodes.forEach((node, idx) => {
          const pt = MERIDIAN_COORDS[node.id];
          if (!pt) return;
          const unlocked = this.progression.hasSkill(node.id);
          const available = this.progression.canUnlockSkill(node.id);
          const selected = this.selectedSkillId === node.id;

          const nodeBtn = document.createElement('button');
          nodeBtn.type = 'button';
          nodeBtn.className = `meridian-node${unlocked ? ' unlocked' : available ? ' available' : ' locked'}${selected ? ' selected' : ''}`;
          nodeBtn.style.left = `${pt.x}%`;
          nodeBtn.style.top = `${pt.y}%`;
          nodeBtn.style.setProperty('--branch-color', branch.color);
          nodeBtn.innerHTML = `
            <span class="m-node-ring">
              <span class="m-node-icon">${getItemSvgIcon('skill', node.id)}</span>
              <span class="m-node-tier">${['I', 'II', 'III', 'IV'][idx]}</span>
            </span>
            <span class="m-node-label">${node.name}</span>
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

          this.branchesEl.appendChild(nodeBtn);
        });
      });
    }

    // 3. Respec button state
    if (this.respecBtn) {
      const canRespec = this.progression.canRespec(this.inventory);
      this.respecBtn.disabled = !canRespec;
      this.respecBtn.textContent = `RESPEC ALL · ${RESPEC_COST_INK} INK`;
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
    if (this.detailDescEl) {
      this.detailDescEl.innerHTML = renderCollapsibleDesc(node.desc);
    }

    if (this.detailStatusEl) {
      if (unlocked) {
        this.detailStatusEl.textContent = 'MERIDIAN OPENED';
      } else if (available) {
        this.detailStatusEl.textContent = 'READY TO OPEN · 1 SKILL PT';
      } else if (node.requires && !this.progression.hasSkill(node.requires)) {
        const reqMeta = this._findSkillMeta(node.requires);
        this.detailStatusEl.textContent = `REQUIRES: ${reqMeta.node.name.toUpperCase()}`;
      } else {
        this.detailStatusEl.textContent = 'NEED 1 SKILL PT (LEVEL UP OR SLAY A BOSS)';
      }
    }

    if (this.unlockBtn) {
      this.unlockBtn.disabled = !available;
      this.unlockBtn.textContent = unlocked ? 'OPENED ✓' : 'OPEN MERIDIAN (1 PT)';
    }
  }
}
