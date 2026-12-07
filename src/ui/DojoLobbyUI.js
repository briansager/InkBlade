import { WEAPON_CATALOG, WEAPON_IDS } from '../progression/Inventory.js';
import { WORLD_LANDMARKS } from '../world/OpenWorld.js';

export const DOJO_ARENAS = [
  { id: 'shrine', name: 'Sakura Sanctuary', x: WORLD_LANDMARKS.shrine.x, z: WORLD_LANDMARKS.shrine.z },
  { id: 'bambooGrove', name: 'Emerald Bamboo Sea', x: WORLD_LANDMARKS.bambooGrove.x, z: WORLD_LANDMARKS.bambooGrove.z },
  { id: 'bossArena', name: 'Crimson Maple Ruins', x: WORLD_LANDMARKS.bossArena.x, z: WORLD_LANDMARKS.bossArena.z },
  { id: 'mountainSummit', name: 'Golden Ginkgo Summit', x: WORLD_LANDMARKS.mountainSummit.x, z: WORLD_LANDMARKS.mountainSummit.z },
  { id: 'shadowGorge', name: 'Indigo Wisteria Gorge', x: WORLD_LANDMARKS.shadowGorge.x, z: WORLD_LANDMARKS.shadowGorge.z },
  { id: 'skyPavilion', name: 'Sky-Pavilion Terrace', x: WORLD_LANDMARKS.skyPavilion.x, z: WORLD_LANDMARKS.skyPavilion.z },
  { id: 'crimsonRavine', name: 'Crimson Ravine', x: WORLD_LANDMARKS.crimsonRavine.x, z: WORLD_LANDMARKS.crimsonRavine.z },
  { id: 'lotusPavilion', name: 'Moonlit Lotus Pavilion', x: WORLD_LANDMARKS.lotusPavilion.x, z: WORLD_LANDMARKS.lotusPavilion.z },
  { id: 'dragonCataract', name: 'Jade Dragon Cataract', x: WORLD_LANDMARKS.dragonCataract.x, z: WORLD_LANDMARKS.dragonCataract.z },
  { id: 'demonAltar', name: 'Obsidian Demon Altar', x: WORLD_LANDMARKS.demonAltar.x, z: WORLD_LANDMARKS.demonAltar.z },
];

export const DOJO_OPPONENTS = [
  // All 10 Unique Bosses
  { id: 'kurogane', kind: 'boss', name: 'Kurogane', tag: 'BOSS' },
  { id: 'vermilion', kind: 'boss', name: 'Lady Vermilion', tag: 'BOSS' },
  { id: 'zenko', kind: 'boss', name: 'Master Zenkō', tag: 'BOSS' },
  { id: 'kageyama', kind: 'boss', name: 'Kageyama', tag: 'BOSS' },
  { id: 'sovereign', kind: 'boss', name: 'Ink Sovereign', tag: 'FINAL' },
  { id: 'sword-saint', kind: 'boss', name: 'Sword Saint Qingfeng', tag: 'BOSS' },
  { id: 'blood-warlord', kind: 'boss', name: 'Cleaver Baoshan', tag: 'BOSS' },
  { id: 'phantom-courtesan', kind: 'boss', name: 'Lady Yuehua', tag: 'BOSS' },
  { id: 'jade-dragon', kind: 'boss', name: 'Jade Dragon Tianlong', tag: 'MYTHIC' },
  { id: 'heavenly-demon', kind: 'boss', name: 'Lord Mo Tianxuan', tag: 'BOSS' },
  // Representative Human Martial Artists
  { id: 'orthodoxSwordsman', kind: 'roaming', name: 'Orthodox Swordsman', tag: 'HUMAN' },
  { id: 'demonSabreDisciple', kind: 'roaming', name: 'Demon Sabre Disciple', tag: 'HUMAN' },
  { id: 'parasolDuelist', kind: 'roaming', name: 'Parasol Duelist', tag: 'HUMAN' },
  { id: 'barehandedKickboxer', kind: 'roaming', name: 'Murim Kickboxer', tag: 'HUMAN' },
  // Representative Wild Beasts
  { id: 'bambooTiger', kind: 'roaming', name: 'Bamboo Striped Tiger', tag: 'BEAST' },
  { id: 'ginkgoGrizzly', kind: 'roaming', name: 'Ginkgo Grizzly', tag: 'BEAST' },
  { id: 'wisteriaViper', kind: 'roaming', name: 'Wisteria Venom Viper', tag: 'BEAST' },
  { id: 'cliffStormHawk', kind: 'roaming', name: 'Storm Hawk', tag: 'BEAST' },
  // Representative Mythical Spirit Creatures
  { id: 'fireKitsune', kind: 'roaming', name: 'Vermilion Kitsune', tag: 'MYTHIC' },
  { id: 'emeraldQilin', kind: 'roaming', name: 'Emerald Qilin Stag', tag: 'MYTHIC' },
  { id: 'crimsonOni', kind: 'roaming', name: 'Crimson Oni', tag: 'MYTHIC' },
  { id: 'tenguWarrior', kind: 'roaming', name: 'Tengu Crow Warrior', tag: 'MYTHIC' },
];

const TUTORIAL_STEPS = [
  { id: 'move', title: 'Move & Sprint', hint: 'Hold WASD + Shift (or Space Hold) to stride across the arena.' },
  { id: 'attack', title: 'Soft-Lock Attack', hint: 'Tap LMB (or J) for a combo, or F for Heavy Attack.' },
  { id: 'dodge', title: 'Animated Dodge Roll', hint: 'Tap Space with WASD to perform a martial tuck-and-roll.' },
  { id: 'deflect', title: 'Deflect Parry', hint: 'Tap RMB (or L) right before an incoming strike lands.' },
  { id: 'ghoststep', title: 'Blue Flash Ghoststep', hint: 'Tap RMB during a Blue Flash tell (or press C to Shadow-Blink).' },
  { id: 'switch', title: 'Barehanded & Weapon Switch', hint: 'Press [0] for Barehanded Qinggong or Q to switch weapons.' },
];

export class DojoLobbyUI {
  constructor({ onConfigChange, onStart, onReturnTitle, onReconfigure }) {
    this.onConfigChange = onConfigChange;
    this.onStart = onStart;
    this.onReturnTitle = onReturnTitle;
    this.onReconfigure = onReconfigure;

    this.overlay = document.getElementById('dojo-lobby-overlay');
    this.modeGrid = document.getElementById('dojo-mode-grid');
    this.opponentGrid = document.getElementById('dojo-opponent-grid');
    this.weaponGrid = document.getElementById('dojo-weapon-grid');
    this.arenaGrid = document.getElementById('dojo-arena-grid');
    this.modeDescEl = document.getElementById('dojo-mode-desc');
    this.startBtn = document.getElementById('dojo-start-btn');
    this.backBtn = document.getElementById('dojo-back-btn');

    // Guided Combat Tutorial HUD
    this.tutorialHud = document.getElementById('tutorial-hud');
    this.tutorialList = document.getElementById('tutorial-step-list');
    this.tutorialHint = document.getElementById('tutorial-active-hint');
    this.tutorialSkipBtn = document.getElementById('tutorial-skip-btn');
    this.tutorialReconfigBtn = document.getElementById('tutorial-reconfig-btn');

    this.isOpen = false;
    this.orbitAngle = 0.4;
    this.config = {
      mode: 'tutorial', // 'tutorial' | 'dummy' | 'duel'
      opponentId: 'kurogane',
      opponentKind: 'boss',
      weaponId: 'twinBlades',
      arenaId: 'shrine',
    };

    // Tutorial progression state
    this.tutorialActive = false;
    this.completedSteps = new Set();
    this.moveAccum = 0;

    this._buildSelectors();
    this._bindEvents();
    this._syncUI();
  }

  _buildSelectors() {
    if (this.opponentGrid) {
      this.opponentGrid.innerHTML = '';
      DOJO_OPPONENTS.forEach((op) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dojo-chip';
        btn.setAttribute('data-dojo-op', op.id);
        btn.innerHTML = `<span>${op.name}</span><small>${op.tag}</small>`;
        btn.addEventListener('click', () => {
          this.config.opponentId = op.id;
          this.config.opponentKind = op.kind;
          this._syncUI();
          if (this.onConfigChange) this.onConfigChange({ ...this.config });
        });
        this.opponentGrid.appendChild(btn);
      });
    }

    if (this.weaponGrid) {
      this.weaponGrid.innerHTML = '';
      WEAPON_IDS.forEach((wid) => {
        const w = WEAPON_CATALOG[wid];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dojo-chip';
        btn.setAttribute('data-dojo-wpn', wid);
        btn.innerHTML = `<span>${w.shortName}</span><small>${wid === 'barehanded' ? '[0]' : 'MURIM'}</small>`;
        btn.addEventListener('click', () => {
          this.config.weaponId = wid;
          this._syncUI();
          if (this.onConfigChange) this.onConfigChange({ ...this.config });
        });
        this.weaponGrid.appendChild(btn);
      });
    }

    if (this.arenaGrid) {
      this.arenaGrid.innerHTML = '';
      DOJO_ARENAS.forEach((ar) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dojo-chip';
        btn.setAttribute('data-dojo-arena', ar.id);
        btn.textContent = ar.name;
        btn.addEventListener('click', () => {
          this.config.arenaId = ar.id;
          this._syncUI();
          if (this.onConfigChange) this.onConfigChange({ ...this.config });
        });
        this.arenaGrid.appendChild(btn);
      });
    }
  }

  _bindEvents() {
    if (this.modeGrid) {
      this.modeGrid.querySelectorAll('[data-dojo-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.config.mode = btn.getAttribute('data-dojo-mode') || 'duel';
          this._syncUI();
          if (this.onConfigChange) this.onConfigChange({ ...this.config });
        });
      });
    }

    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => {
        this.close();
        if (this.onStart) this.onStart({ ...this.config });
      });
    }

    if (this.backBtn) {
      this.backBtn.addEventListener('click', () => {
        this.close();
        this.hideTutorialHud();
        if (this.onReturnTitle) this.onReturnTitle();
      });
    }

    if (this.tutorialSkipBtn) {
      this.tutorialSkipBtn.addEventListener('click', () => {
        const next = TUTORIAL_STEPS.find((s) => !this.completedSteps.has(s.id));
        if (next) this.markTutorialStep(next.id);
      });
    }

    if (this.tutorialReconfigBtn) {
      this.tutorialReconfigBtn.addEventListener('click', () => {
        if (this.onReconfigure) this.onReconfigure();
      });
    }
  }

  _syncUI() {
    if (this.modeGrid) {
      this.modeGrid.querySelectorAll('[data-dojo-mode]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-dojo-mode') === this.config.mode);
      });
    }
    if (this.opponentGrid) {
      this.opponentGrid.querySelectorAll('[data-dojo-op]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-dojo-op') === this.config.opponentId);
      });
    }
    if (this.weaponGrid) {
      this.weaponGrid.querySelectorAll('[data-dojo-wpn]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-dojo-wpn') === this.config.weaponId);
      });
    }
    if (this.arenaGrid) {
      this.arenaGrid.querySelectorAll('[data-dojo-arena]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-dojo-arena') === this.config.arenaId);
      });
    }

    if (this.modeDescEl) {
      if (this.config.mode === 'tutorial') {
        this.modeDescEl.textContent =
          'Step-by-step live martial training: Movement, Soft-Lock Combos, Dodge Roll, Deflect, Ghoststep & Weapon/Barehanded Switch.';
      } else if (this.config.mode === 'dummy') {
        this.modeDescEl.textContent =
          'Passive Practice Dummy: Opponent stands peacefully without attacking back and auto-restores HP so you can freely master weapons & combos.';
      } else {
        this.modeDescEl.textContent =
          'Live Boss / Warrior Duel: Full combat AI in your chosen Murim biome with instant Pause-menu Dojo reconfiguration.';
      }
    }

    if (this.startBtn) {
      this.startBtn.textContent =
        this.config.mode === 'duel' ? 'BEGIN DUEL' : 'START TRAINING';
    }
  }

  open(initialWeaponId = null) {
    if (initialWeaponId && WEAPON_CATALOG[initialWeaponId]) {
      this.config.weaponId = initialWeaponId;
    }
    this.isOpen = true;
    this._syncUI();
    this.hideTutorialHud();
    if (this.overlay) {
      this.overlay.classList.remove('hidden');
      this.overlay.classList.add('visible');
      const card = this.overlay.querySelector('.dojo-lobby-card');
      if (card) card.scrollTop = 0;
    }
    if (this.onConfigChange) this.onConfigChange({ ...this.config });
  }

  close() {
    this.isOpen = false;
    if (this.overlay) {
      this.overlay.classList.remove('visible');
      this.overlay.classList.add('hidden');
    }
  }

  getArenaDef() {
    return DOJO_ARENAS.find((a) => a.id === this.config.arenaId) || DOJO_ARENAS[0];
  }

  startTutorialHud() {
    this.tutorialActive = true;
    this.completedSteps.clear();
    this.moveAccum = 0;
    this._renderTutorialHud();
    if (this.tutorialHud) this.tutorialHud.classList.remove('hidden');
  }

  hideTutorialHud() {
    this.tutorialActive = false;
    if (this.tutorialHud) this.tutorialHud.classList.add('hidden');
  }

  markTutorialStep(stepId) {
    if (!this.tutorialActive || this.completedSteps.has(stepId)) return;
    this.completedSteps.add(stepId);
    this._renderTutorialHud();
  }

  tickTutorialMovement(dt, playerSpeed) {
    if (!this.tutorialActive || this.completedSteps.has('move')) return;
    if (playerSpeed > 2.0) {
      this.moveAccum += dt;
      if (this.moveAccum >= 0.65) {
        this.markTutorialStep('move');
      }
    }
  }

  _renderTutorialHud() {
    if (!this.tutorialList) return;
    this.tutorialList.innerHTML = '';
    const activeStep = TUTORIAL_STEPS.find((s) => !this.completedSteps.has(s.id));

    TUTORIAL_STEPS.forEach((step, idx) => {
      const done = this.completedSteps.has(step.id);
      const isCurrent = activeStep && activeStep.id === step.id;
      const li = document.createElement('div');
      li.className = `tut-step${done ? ' done' : ''}${isCurrent ? ' active' : ''}`;
      li.innerHTML = `<span class="tut-check">${done ? '✓' : idx + 1}</span><span>${step.title}</span>`;
      this.tutorialList.appendChild(li);
    });

    if (this.tutorialHint) {
      this.tutorialHint.textContent = activeStep
        ? activeStep.hint
        : 'ALL MARTIAL FUNDAMENTALS MASTERED! Press ESC -> Reconfigure Dojo to test another duel.';
    }
  }

  updateStagingCamera(dt, camera, playerPos, opponentPos) {
    if (!this.isOpen || !playerPos) return;
    this.orbitAngle += dt * 0.14;
    const cx = opponentPos ? (playerPos.x + opponentPos.x) * 0.5 : playerPos.x;
    const cy = playerPos.y + 1.45;
    const cz = opponentPos ? (playerPos.z + opponentPos.z) * 0.5 : playerPos.z;
    const radius = 8.4;
    camera.position.set(
      cx + Math.sin(this.orbitAngle) * radius,
      cy + 2.35,
      cz + Math.cos(this.orbitAngle) * radius
    );
    camera.lookAt(cx - Math.cos(this.orbitAngle) * 1.4, cy, cz + Math.sin(this.orbitAngle) * 1.4);
  }
}
