const STICK_DEADZONE = 0.18;
const HEAVY_HOLD_THRESHOLD = 0.24; // 240ms Left-Click / RB hold -> Heavy Attack (crisp <240ms tap -> Light)
const SPRINT_HOLD_THRESHOLD = 0.22; // 220ms Space / B hold -> Sprint

export class InputManager {
  constructor({
    canvas = null,
    onToggleStats = null,
    onToggleMute = null,
    onReset = null,
    onTogglePause = null,
    onToggleLockOn = null,
    onInteract = null,
    onToggleArmory = null,
    onToggleSkillTree = null,
    onToggleWorldMap = null,
    onToggleQuestLog = null,
    onTogglePhotoMode = null,
    onToggleFullscreen = null,
    onUseGourd = null,
    onTriggerUltimate = null,
    onCyclePill = null,
    onUsePill = null,
    onToggleMount = null,
    onConfirm = null,
    onPointerLockChange = null,
    onCanvasClick = null,
    onGamepadConnected = null,
    onInputModeChange = null,
  } = {}) {
    this.canvas = canvas;
    this.keys = new Set();

    // Buffered action timers (seconds)
    this.dodgeBuffer = 0;
    this.jumpBuffer = 0;
    this.blinkBuffer = 0;
    this.lightBuffer = 0;
    this.heavyBuffer = 0;
    this.kickBuffer = 0;
    this.weaponSwitchBuffer = 0;
    this.barehandedBuffer = 0;
    this._wheelCooldown = 0;

    // Left-Click Tap (<240ms) -> Light, Hold (>=240ms) -> Heavy
    this.lmbHeld = false;
    this.lmbHoldTime = 0;
    this.lmbHeavyFired = false;

    // Right-Click / Keyboard L / LB Guard & Deflect tracking
    this.rmbGuardHeld = false;
    this.keyGuardHeld = false;
    this.gamepadGuarding = false;
    this.guardHoldTime = 0;

    // Space Tap (<220ms) -> Dodge, Hold (>=220ms) -> Sprint
    this.spaceHeld = false;
    this.spaceHoldTime = 0;

    // Gamepad RB Tap/Hold & B Tap/Hold tracking
    this._gpRbHeld = false;
    this._gpRbHoldTime = 0;
    this._gpRbHeavyFired = false;
    this._gpBHeld = false;
    this._gpBHoldTime = 0;

    // Gamepad & Free Camera orbit state
    this.inputMode = 'keyboard'; // 'keyboard' | 'gamepad'
    this.gamepadAxes = { x: 0, y: 0 };
    this.cameraOrbitDelta = { x: 0, y: 0 };
    this._prevGpButtons = {};

    this.onToggleStats = onToggleStats;
    this.onToggleMute = onToggleMute;
    this.onReset = onReset;
    this.onTogglePause = onTogglePause;
    this.onToggleLockOn = onToggleLockOn;
    this.onInteract = onInteract;
    this.onToggleArmory = onToggleArmory;
    this.onToggleSkillTree = onToggleSkillTree;
    this.onToggleWorldMap = onToggleWorldMap;
    this.onToggleQuestLog = onToggleQuestLog;
    this.onTogglePhotoMode = onTogglePhotoMode;
    this.onToggleFullscreen = onToggleFullscreen;
    this.onUseGourd = onUseGourd;
    this.onTriggerUltimate = onTriggerUltimate;
    this.onCyclePill = onCyclePill;
    this.onUsePill = onUsePill;
    this.onToggleMount = onToggleMount;
    this.onConfirm = onConfirm;
    this.onPointerLockChange = onPointerLockChange;
    this.onCanvasClick = onCanvasClick;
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
    this._onPointerLockChange = this._onPointerLockChange.bind(this);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('mousemove', this._onMouseMove);
    window.addEventListener('mouseup', this._onMouseUp);
    window.addEventListener('pointerup', this._onMouseUp);
    window.addEventListener('blur', this._onBlur);
    window.addEventListener('gamepadconnected', this._onGamepadConnected);
    document.addEventListener('pointerlockchange', this._onPointerLockChange);

    window.addEventListener('mousedown', this._onMouseDown);
    const pointerTarget = this.canvas || window;
    pointerTarget.addEventListener('wheel', this._onWheel, { passive: true });
    pointerTarget.addEventListener('contextmenu', this._onContextMenu);
    window.addEventListener('contextmenu', this._onContextMenu);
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

  isPointerLocked() {
    return Boolean(this.canvas && document.pointerLockElement === this.canvas);
  }

  lockPointer() {
    if (!this.canvas || !this.canvas.requestPointerLock) return;
    if (document.pointerLockElement === this.canvas) return;
    try {
      const result = this.canvas.requestPointerLock();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {});
      }
    } catch {
      // Ignore browser pointer-lock rejections
    }
  }

  unlockPointer() {
    if (!document.pointerLockElement || !document.exitPointerLock) return;
    try {
      document.exitPointerLock();
    } catch {
      // Ignore exitPointerLock errors
    }
  }

  _onPointerLockChange() {
    const locked = this.isPointerLocked();
    if (!locked) {
      // If pointer lock drops mid-click before mouseup, preserve a quick tap as a light attack
      if (this.lmbHeld && !this.lmbHeavyFired && this.lmbHoldTime < HEAVY_HOLD_THRESHOLD) {
        this.lightBuffer = 0.28;
      }
      this.lmbHeld = false;
      this.lmbHoldTime = 0;
      this.lmbHeavyFired = false;
      this.rmbGuardHeld = false;
    }
    if (this.onPointerLockChange) {
      this.onPointerLockChange(locked);
    }
  }

  _onKeyDown(event) {
    this._setInputMode('keyboard');
    const code = event.code;

    // Alt + Enter or F11: Toggle DOM Fullscreen Mode (keeps UI button state synced)
    if (((code === 'Enter' && event.altKey) || code === 'F11') && this.onToggleFullscreen) {
      if (document.fullscreenEnabled !== false || document.webkitFullscreenEnabled !== false) {
        event.preventDefault();
        if (!event.repeat) {
          this.onToggleFullscreen();
        }
        return;
      }
    }

    if (code === 'Escape' && !event.repeat && this.onTogglePause) {
      this.onTogglePause();
    }

    if (code === 'Enter' && !event.repeat && this.onConfirm) {
      this.onConfirm();
    }

    if (code === 'Space' && !event.repeat) {
      event.preventDefault();
      this.spaceHeld = true;
      this.spaceHoldTime = 0;
      if (this.onConfirm) this.onConfirm();
    }

    // V Key: Cloud-Vault Leap & Mid-Air Double Jump
    if (code === 'KeyV' && !event.repeat) {
      this.jumpBuffer = 0.2;
    }

    // B Key: Shadow-Blink Step (ink-mist warp dash)
    if (code === 'KeyB' && !event.repeat) {
      this.blinkBuffer = 0.2;
    }

    // Z Key: Cycle Equipped Murim Enhancement Pill (M18)
    if (code === 'KeyZ' && !event.repeat && this.onCyclePill) {
      this.onCyclePill();
    }

    // C Key: Consume Active Murim Enhancement Pill (M18)
    if (code === 'KeyC' && !event.repeat && this.onUsePill) {
      this.onUsePill();
    }

    // G Key: Summon / Dismiss Rideable Murim Mount (M18)
    if (code === 'KeyG' && !event.repeat && this.onToggleMount) {
      this.onToggleMount();
    }

    // F Key: Instant Heavy Attack (Phantom Blade Zero PC binding)
    if (code === 'KeyF' && !event.repeat) {
      this.heavyBuffer = 0.24;
    }

    // K Key: Cultivation / Skill Tree overlay
    if (code === 'KeyK' && !event.repeat && this.onToggleSkillTree) {
      this.onToggleSkillTree();
    }

    // J Key: M25 Regressor Chronicle Quest Log
    if (code === 'KeyJ' && !event.repeat && this.onToggleQuestLog) {
      this.onToggleQuestLog();
    }

    // X Key: Integrated Martial Arts Kick / Weapon-to-Kick Combo Chain (M16)
    if (code === 'KeyX' && !event.repeat) {
      this.kickBuffer = 0.24;
    }

    // Q or 1: Weapon Switch / Mid-Combo Switch-Strike
    if ((code === 'KeyQ' || code === 'Digit1') && !event.repeat) {
      this.weaponSwitchBuffer = 0.22;
    }

    // 0 Key: Instant Barehanded Martial Arts Mode Toggle
    if (code === 'Digit0' && !event.repeat) {
      this.barehandedBuffer = 0.24;
    }

    if (code === 'Tab' && !event.repeat) {
      event.preventDefault();
      if (this.onToggleLockOn) this.onToggleLockOn();
    }

    if (code === 'KeyE' && !event.repeat && this.onInteract) {
      this.onInteract();
    }

    if (code === 'KeyI' && !event.repeat && this.onToggleArmory) {
      this.onToggleArmory();
    }

    // Secondary keyboard Guard fallback
    if (code === 'KeyL' && !event.repeat) {
      this.keyGuardHeld = true;
      this.guardHoldTime = 0;
    }

    // P Key: M25 Sumi-e Photo Mode | F3: FPS Debug Stats Overlay
    if (code === 'KeyP' && !event.repeat && this.onTogglePhotoMode) {
      this.onTogglePhotoMode();
    }

    if (code === 'F3' && !event.repeat && this.onToggleStats) {
      event.preventDefault();
      this.onToggleStats();
    }

    if (code === 'KeyM' && !event.repeat && this.onToggleWorldMap) {
      this.onToggleWorldMap();
    }

    if (code === 'KeyU' && !event.repeat && this.onToggleMute) {
      this.onToggleMute();
    }

    // M23: [H] Key -> Ink Healing Gourd
    if (code === 'KeyH' && !event.repeat && this.onUseGourd) {
      this.onUseGourd();
    }

    // M23: [R] Key -> Secret Martial Art Ultimate (or Rematch on End Screen if Ultimate handler returns false!)
    if (code === 'KeyR' && !event.repeat) {
      if (this.onTriggerUltimate && this.onTriggerUltimate()) {
        // Triggered Secret Martial Art Ultimate during active gameplay
      } else if (this.onReset) {
        this.onReset();
      }
    }

    this.keys.add(code);
  }

  _onKeyUp(event) {
    const code = event.code;
    this.keys.delete(code);

    if (code === 'Space') {
      if (this.spaceHeld && this.spaceHoldTime < SPRINT_HOLD_THRESHOLD) {
        this.dodgeBuffer = 0.18;
      }
      this.spaceHeld = false;
      this.spaceHoldTime = 0;
    }

    if (code === 'KeyL') {
      this.keyGuardHeld = false;
      if (!this.isGuarding()) {
        this.guardHoldTime = 0;
      }
    }
  }

  _onMouseDown(event) {
    // Only capture gameplay mouse clicks targeting the game canvas (or while pointer-locked!)
    if (this.canvas && !this.isPointerLocked() && event.target !== this.canvas) {
      return;
    }
    this._setInputMode('keyboard');

    // Allow main.js to request pointer lock or skip boss intro; ONLY swallow the click if it consumed a modal/overlay!
    if (this.onCanvasClick && this.onCanvasClick(event)) {
      return;
    }

    if (event.button === 0) {
      // Shift + Left-Click: Instant Heavy Attack (Elden Ring PC binding)
      if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')) {
        this.heavyBuffer = 0.28;
        return;
      }
      // Left-Click: Track hold cleanly from mousedown (released <240ms -> Light, held >=240ms -> Heavy)
      this.lmbHeld = true;
      this.lmbHoldTime = 0;
      this.lmbHeavyFired = false;
    } else if (event.button === 1) {
      // Middle-Click: Toggle Combat Lock-On vs Free Exploration Camera
      event.preventDefault();
      if (this.onToggleLockOn) this.onToggleLockOn();
    } else if (event.button === 2) {
      // Right-Click: Deflect (200ms parry / Ghoststep window) or Hold Block/Guard
      event.preventDefault();
      this.rmbGuardHeld = true;
      this.guardHoldTime = 0;
    }
  }

  _onMouseMove(event) {
    // Auto-heal missed mouseup if browser swallowed release during requestPointerLock()
    if (this.lmbHeld && typeof event.buttons === 'number' && (event.buttons & 1) === 0) {
      if (!this.lmbHeavyFired && this.lmbHoldTime < HEAVY_HOLD_THRESHOLD) {
        this.lightBuffer = 0.28;
      }
      this.lmbHeld = false;
      this.lmbHoldTime = 0;
      this.lmbHeavyFired = false;
    }

    // Primary: Infinite 360-degree raw mouse delta while Pointer Lock is active
    if (this.isPointerLocked()) {
      const dx = Math.max(-110, Math.min(110, event.movementX || 0));
      const dy = Math.max(-110, Math.min(110, event.movementY || 0));
      this.cameraOrbitDelta.x += dx * 0.0026;
      this.cameraOrbitDelta.y += dy * 0.002;
      return;
    }

    // Fallback: drag orbit only when Pointer Lock is not engaged
    if (this.rmbGuardHeld) {
      const dx = Math.max(-80, Math.min(80, event.movementX || 0));
      const dy = Math.max(-80, Math.min(80, event.movementY || 0));
      this.cameraOrbitDelta.x += dx * 0.0035;
      this.cameraOrbitDelta.y += dy * 0.0025;
    }
  }

  _onMouseUp(event) {
    if (event.button === 0) {
      if (this.lmbHeld && !this.lmbHeavyFired) {
        // Released under 240ms -> crisp Light Attack combo!
        this.lightBuffer = 0.28;
      }
      this.lmbHeld = false;
      this.lmbHoldTime = 0;
      this.lmbHeavyFired = false;
    } else if (event.button === 2) {
      this.rmbGuardHeld = false;
      if (!this.isGuarding()) {
        this.guardHoldTime = 0;
      }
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
    this.clearBuffers();
    this.lmbHeld = false;
    this.lmbHoldTime = 0;
    this.lmbHeavyFired = false;
    this.lmbImmediateFired = false;
    this.rmbGuardHeld = false;
    this.keyGuardHeld = false;
    this.gamepadGuarding = false;
    this.guardHoldTime = 0;
    this.spaceHeld = false;
    this.spaceHoldTime = 0;
  }

  _pollGamepad(dt) {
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
      this.gamepadGuarding = false;
      this._gpRbHeld = false;
      this._gpBHeld = false;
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

    let lx = gp.axes[0] || 0;
    let ly = -(gp.axes[1] || 0);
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

    // X (2): Basic Attack
    if (justPressed(2)) {
      this.lightBuffer = 0.24;
    }

    // RB (5): Tap Basic Attack, Hold Heavy Attack
    const rbNow = btn(5);
    if (rbNow && !this._gpRbHeld) {
      this._setInputMode('gamepad');
      this._gpRbHeld = true;
      this._gpRbHoldTime = 0;
      this._gpRbHeavyFired = false;
    } else if (rbNow && this._gpRbHeld) {
      this._gpRbHoldTime += dt;
      if (!this._gpRbHeavyFired && this._gpRbHoldTime >= HEAVY_HOLD_THRESHOLD) {
        this._gpRbHeavyFired = true;
        this.heavyBuffer = 0.24;
      }
    } else if (!rbNow && this._gpRbHeld) {
      if (!this._gpRbHeavyFired) {
        this.lightBuffer = 0.24;
      }
      this._gpRbHeld = false;
      this._gpRbHoldTime = 0;
      this._gpRbHeavyFired = false;
    }

    // RT (7): Heavy Attack · Y (3): Cloud-Vault Leap / Double Jump
    if (justPressed(7)) {
      this.heavyBuffer = 0.24;
    }
    if (justPressed(3)) {
      this.jumpBuffer = 0.2;
    }

    // D-Pad Down (13): Summon / Dismiss Mount · L3 (10): Shadow-Blink Step
    if (justPressed(13) && this.onToggleMount) {
      this.onToggleMount();
    }
    if (justPressed(10)) {
      this.blinkBuffer = 0.2;
    }

    // LB (4): Block / Deflect / Ghoststep
    const lbNow = btn(4);
    if (lbNow && !this.gamepadGuarding) {
      this._setInputMode('gamepad');
      this.guardHoldTime = 0;
    }
    this.gamepadGuarding = lbNow;

    // A (0): Confirm + Dodge
    if (justPressed(0)) {
      if (this.onConfirm) this.onConfirm();
      this.dodgeBuffer = 0.18;
    }

    // B (1): Tap Martial Kick, Hold Sprint (A handles Dodge)
    const bNow = btn(1);
    if (bNow && !this._gpBHeld) {
      this._setInputMode('gamepad');
      this._gpBHeld = true;
      this._gpBHoldTime = 0;
    } else if (bNow && this._gpBHeld) {
      this._gpBHoldTime += dt;
    } else if (!bNow && this._gpBHeld) {
      if (this._gpBHoldTime < SPRINT_HOLD_THRESHOLD) {
        this.kickBuffer = 0.24;
      }
      this._gpBHeld = false;
      this._gpBHoldTime = 0;
    }

    // D-Pad Left (14) / Right (15) or LT (6): Weapon Switch
    if (justPressed(14) || justPressed(15) || justPressed(6)) {
      this.weaponSwitchBuffer = 0.22;
    }

    // D-Pad Up (12): Ink Healing Gourd
    if (justPressed(12) && this.onUseGourd) {
      this.onUseGourd();
    }

    // Pause: Start (9), World Map: Select/View (8)
    if (justPressed(9) && this.onTogglePause) {
      this.onTogglePause();
    }
    if (justPressed(8) && this.onToggleWorldMap) {
      this.onToggleWorldMap();
    }

    // Lock-On: R3 (11)
    if (justPressed(11) && this.onToggleLockOn) {
      this.onToggleLockOn();
    }

    // Right Stick Camera Orbit
    const rx = gp.axes[2] || 0;
    const ry = gp.axes[3] || 0;
    if (Math.hypot(rx, ry) > STICK_DEADZONE) {
      this._setInputMode('gamepad');
      this.cameraOrbitDelta.x += rx * 0.045;
      this.cameraOrbitDelta.y += ry * 0.025;
    }
  }

  getHeavyChargeProgress() {
    if (this.lmbHeld && !this.lmbHeavyFired) {
      return Math.min(1, this.lmbHoldTime / HEAVY_HOLD_THRESHOLD);
    }
    if (this._gpRbHeld && !this._gpRbHeavyFired) {
      return Math.min(1, this._gpRbHoldTime / HEAVY_HOLD_THRESHOLD);
    }
    return 0;
  }

  consumeCameraOrbit(dt) {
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
      (this.spaceHeld && this.spaceHoldTime >= SPRINT_HOLD_THRESHOLD) ||
      (this._gpBHeld && this._gpBHoldTime >= SPRINT_HOLD_THRESHOLD)
    );
  }

  isGuarding() {
    return this.rmbGuardHeld || this.keyGuardHeld || this.gamepadGuarding;
  }

  consumeDodge() {
    if (this.dodgeBuffer > 0) {
      this.dodgeBuffer = 0;
      return true;
    }
    return false;
  }

  consumeJump() {
    if (this.jumpBuffer > 0) {
      this.jumpBuffer = 0;
      return true;
    }
    return false;
  }

  consumeBlink() {
    if (this.blinkBuffer > 0) {
      this.blinkBuffer = 0;
      return true;
    }
    return false;
  }

  get lightAttack() {
    return this.lightBuffer > 0;
  }

  get heavyAttack() {
    return this.heavyBuffer > 0;
  }

  get heavyCharging() {
    return (this.lmbHeld && !this.lmbHeavyFired) || (this._gpRbHeld && !this._gpRbHeavyFired);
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

  consumeKick() {
    if (this.kickBuffer > 0) {
      this.kickBuffer = 0;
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

  consumeBarehandedToggle() {
    if (this.barehandedBuffer > 0) {
      this.barehandedBuffer = 0;
      return true;
    }
    return false;
  }

  clearBuffers() {
    this.dodgeBuffer = 0;
    this.jumpBuffer = 0;
    this.blinkBuffer = 0;
    this.lightBuffer = 0;
    this.heavyBuffer = 0;
    this.kickBuffer = 0;
    this.weaponSwitchBuffer = 0;
    this.barehandedBuffer = 0;
  }

  update(dt) {
    this._pollGamepad(dt);

    // Track Left-Click hold -> automatic Heavy Attack right at 240ms!
    if (this.lmbHeld) {
      this.lmbHoldTime += dt;
      if (!this.lmbHeavyFired && this.lmbHoldTime >= HEAVY_HOLD_THRESHOLD) {
        this.lmbHeavyFired = true;
        this.heavyBuffer = 0.28;
      }
    }

    if (this.spaceHeld) {
      this.spaceHoldTime += dt;
    }

    if (this.dodgeBuffer > 0) this.dodgeBuffer = Math.max(0, this.dodgeBuffer - dt);
    if (this.jumpBuffer > 0) this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
    if (this.blinkBuffer > 0) this.blinkBuffer = Math.max(0, this.blinkBuffer - dt);
    if (this.lightBuffer > 0) this.lightBuffer = Math.max(0, this.lightBuffer - dt);
    if (this.heavyBuffer > 0) this.heavyBuffer = Math.max(0, this.heavyBuffer - dt);
    if (this.kickBuffer > 0) this.kickBuffer = Math.max(0, this.kickBuffer - dt);
    if (this.weaponSwitchBuffer > 0) {
      this.weaponSwitchBuffer = Math.max(0, this.weaponSwitchBuffer - dt);
    }
    if (this.barehandedBuffer > 0) {
      this.barehandedBuffer = Math.max(0, this.barehandedBuffer - dt);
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
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('mouseup', this._onMouseUp);
    window.removeEventListener('blur', this._onBlur);
    window.removeEventListener('gamepadconnected', this._onGamepadConnected);
    document.removeEventListener('pointerlockchange', this._onPointerLockChange);
    window.removeEventListener('contextmenu', this._onContextMenu);
    const pointerTarget = this.canvas || window;
    pointerTarget.removeEventListener('mousedown', this._onMouseDown);
    pointerTarget.removeEventListener('wheel', this._onWheel);
    pointerTarget.removeEventListener('contextmenu', this._onContextMenu);
  }
}
