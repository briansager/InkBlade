const STICK_DEADZONE = 0.18;

export class InputManager {
  constructor({
    canvas = null,
    onToggleStats = null,
    onToggleMute = null,
    onReset = null,
    onTogglePause = null,
    onToggleLockOn = null,
    onConfirm = null,
    onGamepadConnected = null,
    onInputModeChange = null,
  } = {}) {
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

    // Gamepad & Free Camera orbit state
    this.inputMode = 'keyboard'; // 'keyboard' | 'gamepad'
    this.gamepadAxes = { x: 0, y: 0 };
    this.cameraOrbitDelta = { x: 0, y: 0 };
    this._isDraggingCamera = false;
    this._lastMouseX = 0;
    this._lastMouseY = 0;
    this.gamepadSprinting = false;
    this.gamepadGuarding = false;
    this._prevGpButtons = {};

    this.onToggleStats = onToggleStats;
    this.onToggleMute = onToggleMute;
    this.onReset = onReset;
    this.onTogglePause = onTogglePause;
    this.onToggleLockOn = onToggleLockOn;
    this.onConfirm = onConfirm;
    this.onGamepadConnected = onGamepadConnected;
    this.onInputModeChange = onInputModeChange;

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    this._onMouseDown = this._onMouseDown.bind(this);
    this._onMouseMove = this._onMouseMove.bind(this);
    this._onMouseUp = this._onMouseUp.bind(this);
    this._onWheel = this._onWheel.bind(this);
    this._onContextMenu = this._onContextMenu.bind(this);
    this._onBlur = this._onBlur.bind(this);
    this._onGamepadConnected = this._onGamepadConnected.bind(this);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('mousemove', this._onMouseMove);
    window.addEventListener('mouseup', this._onMouseUp);
    window.addEventListener('blur', this._onBlur);
    window.addEventListener('gamepadconnected', this._onGamepadConnected);

    const pointerTarget = this.canvas || window;
    pointerTarget.addEventListener('mousedown', this._onMouseDown);
    pointerTarget.addEventListener('wheel', this._onWheel, { passive: true });
    pointerTarget.addEventListener('contextmenu', this._onContextMenu);
  }

  _setInputMode(mode) {
    if (this.inputMode === mode) return;
    this.inputMode = mode;
    if (this.onInputModeChange) {
      this.onInputModeChange(mode);
    }
  }

  _onGamepadConnected() {
    this._setInputMode('gamepad');
    if (this.onGamepadConnected) {
      this.onGamepadConnected();
    }
  }

  _onKeyDown(event) {
    this._setInputMode('keyboard');
    const code = event.code;

    if (code === 'Escape' && !event.repeat && this.onTogglePause) {
      this.onTogglePause();
    }

    if (code === 'Enter' && !event.repeat && this.onConfirm) {
      this.onConfirm();
    }

    if (code === 'Space' && !event.repeat) {
      event.preventDefault();
      this.dodgeBuffer = 0.16;
      if (this.onConfirm) this.onConfirm();
    }

    if (code === 'KeyJ' && !event.repeat) {
      this.lightBuffer = 0.22;
    }

    if (code === 'KeyK' && !event.repeat) {
      this.heavyBuffer = 0.22;
    }

    if (code === 'KeyQ' && !event.repeat) {
      this.weaponSwitchBuffer = 0.22;
    }

    if (code === 'Tab' && !event.repeat) {
      event.preventDefault();
      if (this.onToggleLockOn) this.onToggleLockOn();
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
        if (!this.gamepadGuarding) {
          this.guardHoldTime = 0;
        }
      }
    }
  }

  _onMouseDown(event) {
    this._setInputMode('keyboard');
    if (event.button === 0) {
      this.lightBuffer = 0.22;
    } else if (event.button === 1) {
      event.preventDefault();
      if (this.onToggleLockOn) this.onToggleLockOn();
    } else if (event.button === 2) {
      this._isDraggingCamera = true;
      this._lastMouseX = event.clientX;
      this._lastMouseY = event.clientY;
      this.heavyBuffer = 0.22;
    }
  }

  _onMouseMove(event) {
    if (!this._isDraggingCamera) return;
    const dx = event.clientX - this._lastMouseX;
    const dy = event.clientY - this._lastMouseY;
    this._lastMouseX = event.clientX;
    this._lastMouseY = event.clientY;
    this.cameraOrbitDelta.x += dx * 0.0055;
    this.cameraOrbitDelta.y += dy * 0.004;
  }

  _onMouseUp(event) {
    if (event.button === 2) {
      this._isDraggingCamera = false;
    }
  }

  _onWheel(event) {
    this._setInputMode('keyboard');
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
    this.gamepadGuarding = false;
    this.guardHoldTime = 0;
  }

  _pollGamepad() {
    if (!navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    let gp = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) {
        gp = pads[i];
        break;
      }
    }

    if (!gp) {
      this.gamepadAxes.x = 0;
      this.gamepadAxes.y = 0;
      this.gamepadSprinting = false;
      this.gamepadGuarding = false;
      return;
    }

    const btn = (idx) => {
      const b = gp.buttons[idx];
      return Boolean(b && (b.pressed || b.value > 0.45));
    };

    const justPressed = (idx) => {
      const curr = btn(idx);
      const prev = Boolean(this._prevGpButtons[idx]);
      this._prevGpButtons[idx] = curr;
      if (curr && !prev) {
        this._setInputMode('gamepad');
        return true;
      }
      return false;
    };

    // Left stick with 0.18 deadzone
    let lx = gp.axes[0] || 0;
    let ly = -(gp.axes[1] || 0); // Invert Y so up = +1 forward
    const mag = Math.hypot(lx, ly);
    if (mag < STICK_DEADZONE) {
      lx = 0;
      ly = 0;
    } else {
      const scaled = (mag - STICK_DEADZONE) / (1 - STICK_DEADZONE);
      lx = (lx / mag) * Math.min(1, scaled);
      ly = (ly / mag) * Math.min(1, scaled);
      this._setInputMode('gamepad');
    }

    this.gamepadAxes.x = lx;
    this.gamepadAxes.y = ly;
    this.gamepadSprinting = btn(10); // L3 click to sprint

    // Light Attack: X (2) or RB (5)
    if (justPressed(2) || justPressed(5)) {
      this.lightBuffer = 0.22;
    }

    // Heavy Attack: Y (3) or RT (7)
    if (justPressed(3) || justPressed(7)) {
      this.heavyBuffer = 0.22;
    }

    // Dodge Roll: B (1) or A (0); A also confirms Title Screen
    const pressedA = justPressed(0);
    const pressedB = justPressed(1);
    if (pressedA && this.onConfirm) {
      this.onConfirm();
    }
    if (pressedA || pressedB) {
      this.dodgeBuffer = 0.16;
    }

    // Guard / Deflect & Ghoststep: LB (4)
    const lbNow = btn(4);
    if (lbNow && !this.gamepadGuarding) {
      this._setInputMode('gamepad');
      this.guardHoldTime = 0;
    }
    this.gamepadGuarding = lbNow;

    // Weapon Switch: LT (6) or D-Pad Left (14) / Right (15)
    if (justPressed(6) || justPressed(14) || justPressed(15)) {
      this.weaponSwitchBuffer = 0.22;
    }

    // Pause Menu: Start (9)
    if (justPressed(9) && this.onTogglePause) {
      this.onTogglePause();
    }

    // Lock-On Toggle: Right Stick Click R3 (11)
    if (justPressed(11) && this.onToggleLockOn) {
      this.onToggleLockOn();
    }

    // Right Stick Camera Orbit (axes 2 & 3)
    const rx = gp.axes[2] || 0;
    const ry = gp.axes[3] || 0;
    if (Math.hypot(rx, ry) > STICK_DEADZONE) {
      this._setInputMode('gamepad');
      this.cameraOrbitDelta.x += rx * 0.045;
      this.cameraOrbitDelta.y += ry * 0.025;
    }
  }

  consumeCameraOrbit(dt) {
    // Allow E / C keys to orbit smoothly while exploring
    if (this.keys.has('KeyE')) this.cameraOrbitDelta.x += dt * 1.9;
    if (this.keys.has('KeyC')) this.cameraOrbitDelta.x -= dt * 1.9;

    const out = { x: this.cameraOrbitDelta.x, y: this.cameraOrbitDelta.y };
    this.cameraOrbitDelta.x = 0;
    this.cameraOrbitDelta.y = 0;
    return out;
  }

  getMoveAxes() {
    let x = this.gamepadAxes.x;
    let y = this.gamepadAxes.y;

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
    return (
      this.keys.has('ShiftLeft') ||
      this.keys.has('ShiftRight') ||
      this.gamepadSprinting
    );
  }

  isGuarding() {
    return this.guardHeld || this.gamepadGuarding;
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

  clearBuffers() {
    this.dodgeBuffer = 0;
    this.lightBuffer = 0;
    this.heavyBuffer = 0;
    this.weaponSwitchBuffer = 0;
  }

  update(dt) {
    this._pollGamepad();

    if (this.dodgeBuffer > 0) this.dodgeBuffer = Math.max(0, this.dodgeBuffer - dt);
    if (this.lightBuffer > 0) this.lightBuffer = Math.max(0, this.lightBuffer - dt);
    if (this.heavyBuffer > 0) this.heavyBuffer = Math.max(0, this.heavyBuffer - dt);
    if (this.weaponSwitchBuffer > 0) {
      this.weaponSwitchBuffer = Math.max(0, this.weaponSwitchBuffer - dt);
    }
    if (this._wheelCooldown > 0) {
      this._wheelCooldown = Math.max(0, this._wheelCooldown - dt);
    }

    if (this.isGuarding()) {
      this.guardHoldTime += dt;
    } else {
      this.guardHoldTime = 0;
    }
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    window.removeEventListener('gamepadconnected', this._onGamepadConnected);
    const pointerTarget = this.canvas || window;
    pointerTarget.removeEventListener('mousedown', this._onMouseDown);
    pointerTarget.removeEventListener('wheel', this._onWheel);
    pointerTarget.removeEventListener('contextmenu', this._onContextMenu);
  }
}
