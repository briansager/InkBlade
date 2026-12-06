export class InputManager {
  constructor({ canvas = null, onToggleStats = null, onToggleMute = null, onReset = null } = {}) {
    this.canvas = canvas;
    this.keys = new Set();

    // Buffered action timers (seconds)
    this.dodgeBuffer = 0;
    this.lightBuffer = 0;
    this.heavyBuffer = 0;
    this.weaponSwitchBuffer = 0;
    this._wheelCooldown = 0;

    // Guard / Deflect tracking
    this.guardHeld = false;
    this.guardHoldTime = 0;

    this.onToggleStats = onToggleStats;
    this.onToggleMute = onToggleMute;
    this.onReset = onReset;

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    this._onMouseDown = this._onMouseDown.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._onContextMenu = this._onContextMenu.bind(this);
    this._onBlur = this._onBlur.bind(this);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);

    const pointerTarget = this.canvas || window;
    pointerTarget.addEventListener('mousedown', this._onMouseDown);
    pointerTarget.addEventListener('wheel', this._onWheel, { passive: true });
    pointerTarget.addEventListener('contextmenu', this._onContextMenu);
  }

  _onKeyDown(event) {
    const code = event.code;

    if (code === 'Space' && !event.repeat) {
      event.preventDefault();
      this.dodgeBuffer = 0.16;
    }

    if (code === 'KeyJ' && !event.repeat) {
      this.lightBuffer = 0.22;
    }

    if (code === 'KeyK' && !event.repeat) {
      this.heavyBuffer = 0.22;
    }

    if ((code === 'KeyQ' || code === 'Tab') && !event.repeat) {
      if (code === 'Tab') event.preventDefault();
      this.weaponSwitchBuffer = 0.22;
    }

    if ((code === 'KeyL' || code === 'KeyF') && !event.repeat) {
      this.guardHeld = true;
      this.guardHoldTime = 0;
    }

    if (code === 'KeyP' && !event.repeat && this.onToggleStats) {
      this.onToggleStats();
    }

    if (code === 'KeyM' && !event.repeat && this.onToggleMute) {
      this.onToggleMute();
    }

    if (code === 'KeyR' && !event.repeat && this.onReset) {
      this.onReset();
    }

    this.keys.add(code);
  }

  _onKeyUp(event) {
    const code = event.code;
    this.keys.delete(code);

    if (code === 'KeyL' || code === 'KeyF') {
      if (!this.keys.has('KeyL') && !this.keys.has('KeyF')) {
        this.guardHeld = false;
        this.guardHoldTime = 0;
      }
    }
  }

  _onMouseDown(event) {
    if (event.button === 0) {
      this.lightBuffer = 0.22;
    } else if (event.button === 2) {
      this.heavyBuffer = 0.22;
    }
  }

  _onWheel(event) {
    if (Math.abs(event.deltaY) > 4 && this._wheelCooldown <= 0) {
      this.weaponSwitchBuffer = 0.22;
      this._wheelCooldown = 0.22;
    }
  }

  _onContextMenu(event) {
    event.preventDefault();
  }

  _onBlur() {
    this.keys.clear();
    this.dodgeBuffer = 0;
    this.lightBuffer = 0;
    this.heavyBuffer = 0;
    this.weaponSwitchBuffer = 0;
    this.guardHeld = false;
    this.guardHoldTime = 0;
  }

  getMoveAxes() {
    let x = 0;
    let y = 0;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;

    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }

    return { x, y };
  }

  isSprinting() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
  }

  isGuarding() {
    return this.guardHeld;
  }

  consumeDodge() {
    if (this.dodgeBuffer > 0) {
      this.dodgeBuffer = 0;
      return true;
    }
    return false;
  }

  consumeLightAttack() {
    if (this.lightBuffer > 0) {
      this.lightBuffer = 0;
      return true;
    }
    return false;
  }

  consumeHeavyAttack() {
    if (this.heavyBuffer > 0) {
      this.heavyBuffer = 0;
      return true;
    }
    return false;
  }

  consumeWeaponSwitch() {
    if (this.weaponSwitchBuffer > 0) {
      this.weaponSwitchBuffer = 0;
      return true;
    }
    return false;
  }

  update(dt) {
    if (this.dodgeBuffer > 0) this.dodgeBuffer = Math.max(0, this.dodgeBuffer - dt);
    if (this.lightBuffer > 0) this.lightBuffer = Math.max(0, this.lightBuffer - dt);
    if (this.heavyBuffer > 0) this.heavyBuffer = Math.max(0, this.heavyBuffer - dt);
    if (this.weaponSwitchBuffer > 0) {
      this.weaponSwitchBuffer = Math.max(0, this.weaponSwitchBuffer - dt);
    }
    if (this._wheelCooldown > 0) {
      this._wheelCooldown = Math.max(0, this._wheelCooldown - dt);
    }

    if (this.guardHeld) {
      this.guardHoldTime += dt;
    }
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    const pointerTarget = this.canvas || window;
    pointerTarget.removeEventListener('mousedown', this._onMouseDown);
    pointerTarget.removeEventListener('wheel', this._onWheel);
    pointerTarget.removeEventListener('contextmenu', this._onContextMenu);
  }
}
