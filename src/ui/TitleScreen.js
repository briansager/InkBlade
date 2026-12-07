export class TitleScreen {
  constructor({
    onEnterDuel,
    onEnterSparring,
    onOpenCreator,
    saveManager = null,
    onSelectSlot = null,
    onDeleteSlot = null,
    onImportSlot = null,
  }) {
    this.overlay = document.getElementById('title-screen-overlay');
    this.enterBtn = document.getElementById('title-enter-btn');
    this.sparringBtn = document.getElementById('title-sparring-btn');
    this.customizeBtn = document.getElementById('title-customize-btn');
    this.controlsBtn = document.getElementById('title-controls-btn');
    this.controlsPanel = document.getElementById('title-controls-panel');
    this.slotsGrid = document.getElementById('save-slots-grid');
    this.importInput = document.getElementById('save-import-input');

    this.isVisible = true;
    this.orbitAngle = 0.25;
    this._onEnterDuel = onEnterDuel;
    this.saveManager = saveManager;
    this._onSelectSlot = onSelectSlot;
    this._onDeleteSlot = onDeleteSlot;
    this._onImportSlot = onImportSlot;
    this._pendingImportSlot = 1;

    if (this.importInput) {
      this.importInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const text = String(reader.result || '');
          if (this._onImportSlot) {
            this._onImportSlot(this._pendingImportSlot, text);
          }
          this.renderSaveSlots();
        };
        reader.readAsText(file);
        this.importInput.value = '';
      });
    }

    if (this.enterBtn) {
      this.enterBtn.addEventListener('click', () => this.triggerEnter());
    }

    if (this.sparringBtn && onEnterSparring) {
      this.sparringBtn.addEventListener('click', () => {
        this.hide();
        onEnterSparring();
      });
    }

    if (this.customizeBtn && onOpenCreator) {
      this.customizeBtn.addEventListener('click', () => {
        this.hide();
        onOpenCreator();
      });
    }

    if (this.controlsBtn && this.controlsPanel) {
      this.controlsBtn.addEventListener('click', () => {
        this.controlsPanel.classList.toggle('hidden');
      });
    }

    this.renderSaveSlots();
  }

  _formatTimestamp(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
        ' ' +
        d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  renderSaveSlots() {
    if (!this.slotsGrid || !this.saveManager) return;
    const summaries = this.saveManager.getSlotSummaries();
    this.slotsGrid.innerHTML = '';

    summaries.forEach((s) => {
      const card = document.createElement('div');
      card.className = `save-slot-card${s.active ? ' active' : ''}${s.empty ? ' empty' : ''}`;

      if (s.empty) {
        card.innerHTML = `
          <div class="slot-head">
            <span class="slot-num">SLOT ${s.slot}</span>
            <span class="slot-tag">${s.active ? 'ACTIVE' : 'EMPTY'}</span>
          </div>
          <div class="slot-empty-label">NEW JOURNEY</div>
          <div class="slot-actions">
            <button type="button" class="slot-act-btn" data-act="import">IMPORT</button>
          </div>
        `;
      } else {
        const ngBadge = s.ngPlusCycle > 0 ? ` · NG+${s.ngPlusCycle}` : '';
        const clearTag = s.sovereignDefeated ? 'COMPLETED' : s.active ? 'ACTIVE' : 'SELECT';
        card.innerHTML = `
          <div class="slot-head">
            <span class="slot-num">SLOT ${s.slot} · LV.${s.level}${ngBadge}</span>
            <span class="slot-tag">${clearTag}</span>
          </div>
          <div class="slot-class">${s.className}</div>
          <div class="slot-meta">BOSSES ${Math.min(4, s.bossesSlain)}/4 · WEAPONS ${s.weaponsCount}/5</div>
          <div class="slot-time">${this._formatTimestamp(s.updatedAt)}</div>
          <div class="slot-actions">
            <button type="button" class="slot-act-btn" data-act="export">EXPORT</button>
            <button type="button" class="slot-act-btn" data-act="import">IMPORT</button>
            <button type="button" class="slot-act-btn danger" data-act="delete">DELETE</button>
          </div>
        `;
      }

      card.addEventListener('click', () => {
        if (this._onSelectSlot) this._onSelectSlot(s.slot);
        this.renderSaveSlots();
      });

      card.querySelectorAll('.slot-act-btn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const act = btn.getAttribute('data-act');
          if (act === 'export') {
            this.saveManager.exportSlotJson(s.slot);
          } else if (act === 'import' && this.importInput) {
            this._pendingImportSlot = s.slot;
            this.importInput.click();
          } else if (act === 'delete') {
            if (this._onDeleteSlot) this._onDeleteSlot(s.slot);
            this.renderSaveSlots();
          }
        });
      });

      this.slotsGrid.appendChild(card);
    });
  }

  show() {
    this.isVisible = true;
    this.renderSaveSlots();
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
    }
  }

  hide() {
    this.isVisible = false;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
  }

  triggerEnter() {
    if (!this.isVisible) return;
    this.hide();
    if (this._onEnterDuel) {
      this._onEnterDuel();
    }
  }

  /**
   * Slow ambient camera orbit around the moonlit rain courtyard while on Title Screen.
   */
  updateAmbientCamera(dt, camera, focusPos = { x: 0, y: 0, z: 22 }) {
    if (!this.isVisible) return;
    this.orbitAngle += dt * 0.14;
    const radius = 12.5;
    const height = focusPos.y + 4.4 + Math.sin(this.orbitAngle * 1.4) * 0.35;
    camera.position.set(
      focusPos.x + Math.sin(this.orbitAngle) * radius,
      height,
      focusPos.z + Math.cos(this.orbitAngle) * radius
    );
    camera.lookAt(focusPos.x, focusPos.y + 1.55, focusPos.z);
  }
}
