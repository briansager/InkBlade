export class TitleScreen {
  constructor({ onEnterDuel, onEnterSparring, onOpenCreator }) {
    this.overlay = document.getElementById('title-screen-overlay');
    this.enterBtn = document.getElementById('title-enter-btn');
    this.sparringBtn = document.getElementById('title-sparring-btn');
    this.customizeBtn = document.getElementById('title-customize-btn');
    this.controlsBtn = document.getElementById('title-controls-btn');
    this.controlsPanel = document.getElementById('title-controls-panel');

    this.isVisible = true;
    this.orbitAngle = 0.25;
    this._onEnterDuel = onEnterDuel;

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
  }

  show() {
    this.isVisible = true;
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
