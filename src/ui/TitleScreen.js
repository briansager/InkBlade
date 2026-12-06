export class TitleScreen {
  constructor({ onEnterDuel }) {
    this.overlay = document.getElementById('title-screen-overlay');
    this.enterBtn = document.getElementById('title-enter-btn');
    this.controlsBtn = document.getElementById('title-controls-btn');
    this.controlsPanel = document.getElementById('title-controls-panel');

    this.isVisible = true;
    this.orbitAngle = 0.25;
    this._onEnterDuel = onEnterDuel;

    if (this.enterBtn) {
      this.enterBtn.addEventListener('click', () => this.triggerEnter());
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
  updateAmbientCamera(dt, camera) {
    if (!this.isVisible) return;
    this.orbitAngle += dt * 0.14;
    const radius = 12.2;
    const height = 4.2 + Math.sin(this.orbitAngle * 1.4) * 0.35;
    camera.position.set(
      Math.sin(this.orbitAngle) * radius,
      height,
      Math.cos(this.orbitAngle) * radius
    );
    camera.lookAt(0, 1.55, 0);
  }
}
