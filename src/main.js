import * as THREE from 'three';
import {
  OpenWorld,
  WORLD_LANDMARKS,
  resolveWorldCollision,
  getTerrainHeight,
} from './world/OpenWorld.js';
import { Fighter } from './entities/Fighter.js';
import { LockOnCamera } from './camera/LockOnCamera.js';
import { InputManager } from './input/InputManager.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { SwordTrail } from './vfx/SwordTrail.js';
import { ImpactVFX } from './vfx/ImpactVFX.js';
import { CombatSystem } from './combat/CombatSystem.js';
import { HUD } from './ui/HUD.js';
import { EndScreen } from './ui/EndScreen.js';
import { TitleScreen } from './ui/TitleScreen.js';
import { PauseMenu } from './ui/PauseMenu.js';
import { CharacterCreator } from './ui/CharacterCreator.js';
import { Minimap } from './ui/Minimap.js';
import { FlowMediaManager } from './media/FlowMediaManager.js';
import { setInkOutlinesEnabled } from './vfx/InkStyle.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;
const BOSS_ENGAGE_RADIUS = 22;
const BOSS_DISENGAGE_RADIUS = 30;

// DOM references
const canvas = document.getElementById('game-canvas');
const statsOverlay = document.getElementById('stats-overlay');
const statFps = document.getElementById('stat-fps');
const statMs = document.getElementById('stat-ms');
const statCalls = document.getElementById('stat-calls');
const statTris = document.getElementById('stat-tris');
const controlsHint = document.getElementById('controls-hint');
const weaponKeyEl = document.getElementById('weapon-key');
const toastBanner = document.getElementById('toast-banner');
const interactPrompt = document.getElementById('interact-prompt');
const pointerLockPill = document.getElementById('pointer-lock-pill');

// Renderer setup
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.outputColorSpace = THREE.SRGBColorSpace;

// Scene, OpenWorld & Entities
const scene = new THREE.Scene();
const world = new OpenWorld(scene);

const playerSpawn = new THREE.Vector3(
  WORLD_LANDMARKS.shrine.x,
  getTerrainHeight(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z),
  WORLD_LANDMARKS.shrine.z
);
const bossSpawn = new THREE.Vector3(
  WORLD_LANDMARKS.bossArena.x,
  getTerrainHeight(WORLD_LANDMARKS.bossArena.x, WORLD_LANDMARKS.bossArena.z - 5),
  WORLD_LANDMARKS.bossArena.z - 5
);

const player = new Fighter({ role: 'player', position: playerSpawn });
const boss = new Fighter({ role: 'boss', position: bossSpawn });

scene.add(player.root);
scene.add(boss.root);

player.facingYaw = Math.PI; // Facing North toward Ink-Span Bridge & Misty Courtyard Ruins
boss.facingYaw = 0;

// Camera, Audio, VFX & UI
const lockOnCamera = new LockOnCamera(window.innerWidth / window.innerHeight);
lockOnCamera.update(FIXED_DT, player.position, boss.position);

const audio = new AudioEngine();
const impactVfx = new ImpactVFX(scene);
const hud = new HUD();
const minimap = new Minimap();
const flowMedia = new FlowMediaManager({ audioEngine: audio });
flowMedia.init();

const playerTrail = new SwordTrail(scene, { edgeColor: 0xd9262e, lifetime: 0.22 });
const playerOffhandTrail = new SwordTrail(scene, { edgeColor: 0xd9262e, lifetime: 0.2 });
const bossTrail = new SwordTrail(scene, { edgeColor: 0xdba33b, lifetime: 0.26 });

// App mode: 'title' | 'creator' | 'intro' | 'playing'
let appMode = 'title';
let bossEngaged = false;
let qualityMode = 'high';
let toastTimer = 0;

function showToast(text) {
  toastBanner.textContent = text;
  toastBanner.classList.add('visible');
  toastTimer = 2.4;
}

function updateControlHints(mode) {
  if (mode === 'gamepad') {
    if (weaponKeyEl) weaponKeyEl.textContent = 'D-Pad';
    controlsHint.innerHTML =
      '<span>L-Stick</span> Move &middot; ' +
      '<span>RB/X</span> Attack &middot; ' +
      '<span>RT/Y</span> Heavy &middot; ' +
      '<span>LB</span> Block/Deflect &middot; ' +
      '<span>B/A</span> Dodge &middot; ' +
      '<span>D-Pad</span> Switch &middot; ' +
      '<span>R3</span> Lock-On';
  } else {
    if (weaponKeyEl) weaponKeyEl.textContent = 'Q';
    controlsHint.innerHTML =
      '<span>LMB</span> Basic Attack &middot; ' +
      '<span>F / Hold LMB</span> Heavy &middot; ' +
      '<span>RMB</span> Block / Deflect &middot; ' +
      '<span>Space</span> Dodge / Hold Sprint &middot; ' +
      '<span>Q / Wheel</span> Switch &middot; ' +
      '<span>MMB / Tab</span> Lock-On &middot; ' +
      '<span>E</span> Interact';
  }
}

function updateWeaponVisuals(weaponType) {
  hud.updateWeapon(weaponType);
  const isOdachi = weaponType === 'odachi';
  playerTrail.material.uniforms.uEdgeColor.value.setHex(
    isOdachi ? 0xdba33b : player.accentColorHex
  );
  playerOffhandTrail.material.uniforms.uEdgeColor.value.setHex(player.accentColorHex);
  if (isOdachi) {
    playerOffhandTrail.clear();
  }
}

function applyQuality(mode) {
  qualityMode = mode;
  const isPerf = mode === 'performance';
  renderer.setPixelRatio(isPerf ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !isPerf;
  world.setQuality(mode);
}

// Character Creator (Live 3D Stickman Preview + Class Stats)
const characterCreator = new CharacterCreator({
  onChange: (cfg) => {
    player.applyCustomization(cfg);
    updateWeaponVisuals(player.weaponType);
  },
  onClose: () => {
    appMode = 'title';
    titleScreen.show();
  },
});

// Title Screen
const titleScreen = new TitleScreen({
  onEnterDuel: () => {
    audio.unlock();
    input.clearBuffers();
    input.lockPointer();
    appMode = 'intro';
    hud.setVisible(false);
    minimap.setVisible(false);
    flowMedia.startIntro(() => {
      appMode = 'playing';
      lockOnCamera.setLockedOn(false);
      lockOnCamera.initialized = false;
      lockOnCamera.update(FIXED_DT, player.position, boss.position);
      hud.setVisible(true);
      minimap.setVisible(true);
      if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');
      updatePointerLockPill();
    });
  },
  onEnterSparring: () => {
    audio.unlock();
    input.clearBuffers();
    input.lockPointer();
    appMode = 'playing';
    player.position.set(
      WORLD_LANDMARKS.bossArena.x,
      getTerrainHeight(WORLD_LANDMARKS.bossArena.x, WORLD_LANDMARKS.bossArena.z + 7),
      WORLD_LANDMARKS.bossArena.z + 7
    );
    bossEngaged = true;
    lockOnCamera.setLockedOn(true);
    lockOnCamera.initialized = false;
    lockOnCamera.update(FIXED_DT, player.position, boss.position);
    flowMedia.startTheme();
    hud.setVisible(true);
    minimap.setVisible(true);
    if (hud.bossHud) hud.bossHud.classList.remove('hud-hidden');
    hud.showCallout('SPARRING DOJO · KUROGANE', 'gold');
    updatePointerLockPill();
  },
  onOpenCreator: () => {
    input.unlockPointer();
    appMode = 'creator';
    characterCreator.open();
    updatePointerLockPill();
  },
});

// End Screen
const endScreen = new EndScreen({
  onRematch: () => resetFight(),
});

// Pause & Settings Menu
const pauseMenu = new PauseMenu({
  onResume: () => {
    pauseMenu.close();
    input.clearBuffers();
    input.lockPointer();
    updatePointerLockPill();
  },
  onRestart: () => {
    pauseMenu.close();
    resetFight();
  },
  onReturnTitle: () => {
    pauseMenu.close();
    returnToTitle();
  },
  onSettingsChange: (s) => {
    audio.setVolumes({ master: s.master, sfx: s.sfx, music: s.music });
    flowMedia.setMusicMix(s.master * s.music);
    applyQuality(s.quality);
    setInkOutlinesEnabled(scene, s.style === 'sumie');
  },
});

// Combat System
const combat = new CombatSystem({
  player,
  boss,
  audio,
  impactVfx,
  camera: lockOnCamera,
  onCallout: (text, tone) => hud.showCallout(text, tone),
  onWeaponChange: updateWeaponVisuals,
  onSwitchStrike: () => hud.flashSwitchStrike(),
  onPhase2: () => {
    world.setPhase(2);
    flowMedia.setPhase(2);
    hud.showPhase2Banner();
  },
  onDuelEnd: (outcome, stats) => {
    input.unlockPointer();
    endScreen.show(outcome, stats);
    updatePointerLockPill();
  },
});

function updatePointerLockPill() {
  if (!pointerLockPill) return;
  const shouldShow =
    appMode === 'playing' &&
    !pauseMenu.isPaused &&
    !combat.duelEnded &&
    !input.isPointerLocked();
  pointerLockPill.classList.toggle('hidden', !shouldShow);
}

// Stats, Mute, Pause, Lock-On & Reset
let showStats = false;
function toggleStats() {
  showStats = !showStats;
  statsOverlay.classList.toggle('hidden', !showStats);
}

function toggleMute() {
  audio.unlock();
  const muted = audio.toggleMute();
  flowMedia.setMuted(muted);
  if (appMode === 'playing') {
    hud.showCallout(muted ? 'AUDIO MUTED' : 'AUDIO ON', 'neutral');
  } else {
    showToast(muted ? 'AUDIO MUTED' : 'AUDIO UNMUTED');
  }
}

function togglePause() {
  if (appMode === 'creator') {
    characterCreator.close();
    return;
  }
  if (appMode !== 'playing' || combat.duelEnded) return;
  const nowPaused = pauseMenu.toggle();
  if (nowPaused) {
    input.unlockPointer();
  } else {
    input.lockPointer();
  }
  updatePointerLockPill();
}

function toggleLockOn() {
  if (appMode !== 'playing' || pauseMenu.isPaused) return;
  const distToBoss = player.position.distanceTo(boss.position);
  if (!lockOnCamera.isLockedOn && distToBoss <= BOSS_DISENGAGE_RADIUS && !boss.isDead) {
    lockOnCamera.setLockedOn(true);
    bossEngaged = true;
    showToast('LOCK-ON ENGAGED');
  } else {
    lockOnCamera.setLockedOn(false);
    showToast('FREE EXPLORATION CAMERA');
  }
}

function resetFight() {
  if (appMode === 'title' || appMode === 'creator') return;
  if (flowMedia.isIntroActive) flowMedia.skipIntro();
  pauseMenu.close();
  endScreen.hide();
  player.reset();
  player.applyCustomization(characterCreator.config);
  boss.reset();
  combat.reset();
  world.reset();
  flowMedia.setPhase(1);
  hud.reset();
  hud.setVisible(true);
  minimap.setVisible(true);
  playerTrail.clear();
  playerOffhandTrail.clear();
  bossTrail.clear();
  bossEngaged = false;
  lockOnCamera.setLockedOn(false);
  lockOnCamera.initialized = false;
  appMode = 'playing';
  lockOnCamera.update(FIXED_DT, player.position, boss.position);
  hud.showCallout('RETURNED TO SHRINE', 'neutral');
  input.lockPointer();
  updatePointerLockPill();
}

function returnToTitle() {
  if (flowMedia.isIntroActive) flowMedia.skipIntro();
  pauseMenu.close();
  endScreen.hide();
  input.unlockPointer();
  player.reset();
  player.applyCustomization(characterCreator.config);
  boss.reset();
  combat.reset();
  world.reset();
  audio.stopProceduralMusic();
  flowMedia.setPhase(1);
  hud.reset();
  hud.setVisible(false);
  minimap.setVisible(false);
  playerTrail.clear();
  playerOffhandTrail.clear();
  bossTrail.clear();
  bossEngaged = false;
  lockOnCamera.setLockedOn(false);
  appMode = 'title';
  titleScreen.show();
  updatePointerLockPill();
}

function handleInteract() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded) return;

  // E: Execute staggered Boss if within range
  if (boss.isStaggered && !boss.isDead && player.position.distanceTo(boss.position) <= 3.6) {
    input.lightBuffer = 0.24;
    return;
  }

  // E: Rest at Wayfarer Shrine
  const distShrine = Math.hypot(
    player.position.x - WORLD_LANDMARKS.shrine.x,
    player.position.z - WORLD_LANDMARKS.shrine.z
  );
  if (distShrine < 10.5) {
    player.hp = player.maxHp;
    player.posture = player.maxPosture;
    audio.playPerfectDodge();
    impactVfx.spawnPerfectDodgeBurst(player.position);
    hud.showCallout('WAYFARER SHRINE · RESTORED', 'gold');
  }
}

// Input Manager
const input = new InputManager({
  canvas,
  onToggleStats: toggleStats,
  onToggleMute: toggleMute,
  onReset: () => {
    if (appMode === 'playing' && !pauseMenu.isPaused) {
      resetFight();
    }
  },
  onTogglePause: togglePause,
  onToggleLockOn: toggleLockOn,
  onInteract: handleInteract,
  onPointerLockChange: (locked) => {
    // If browser intercepts Esc and exits Pointer Lock during active gameplay, open Pause immediately
    if (!locked && appMode === 'playing' && !pauseMenu.isPaused && !combat.duelEnded) {
      pauseMenu.open();
    }
    updatePointerLockPill();
  },
  onCanvasClick: () => {
    if (appMode === 'playing' && !pauseMenu.isPaused && !combat.duelEnded && !input.isPointerLocked()) {
      input.lockPointer();
      return true; // Consume this re-lock click without triggering a stray swing
    }
    return false;
  },
  onConfirm: () => {
    if (appMode === 'title') {
      titleScreen.triggerEnter();
    }
  },
  onGamepadConnected: () => showToast('GAMEPAD CONNECTED'),
  onInputModeChange: updateControlHints,
});

function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setPixelRatio(
    qualityMode === 'performance' ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.setSize(width, height);
  lockOnCamera.resize(width / height);
}
window.addEventListener('resize', onResize);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Reusable vectors
const moveWorldDir = new THREE.Vector3();
const bladeBase = new THREE.Vector3();
const bladeTip = new THREE.Vector3();

let elapsedTime = 0;
let accumulator = 0;
let lastTime = performance.now();
let fpsFrames = 0;
let fpsAccum = 0;
let smoothedFrameMs = 16.67;

function keepBossInCourtyard() {
  const cx = WORLD_LANDMARKS.bossArena.x;
  const cz = WORLD_LANDMARKS.bossArena.z;
  const maxR = WORLD_LANDMARKS.bossArena.radius - boss.radius;
  const dx = boss.position.x - cx;
  const dz = boss.position.z - cz;
  const distSq = dx * dx + dz * dz;
  if (distSq > maxR * maxR) {
    const dist = Math.sqrt(distSq);
    boss.position.x = cx + (dx / dist) * maxR;
    boss.position.z = cz + (dz / dist) * maxR;
  }
  boss.position.y = getTerrainHeight(boss.position.x, boss.position.z);
}

function fixedUpdate(dt) {
  input.update(dt);

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) toastBanner.classList.remove('visible');
  }

  // 1. Title Screen
  if (appMode === 'title') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    boss.update(dt, { lockTarget: player.position });
    world.update(elapsedTime, dt, player.position);
    titleScreen.updateAmbientCamera(dt, lockOnCamera.camera, player.position);
    return;
  }

  // 2. Live 3D Character Creator Preview
  if (appMode === 'creator') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    world.update(elapsedTime, dt, player.position);
    lockOnCamera.updateCreatorPreview(dt, player.position);
    return;
  }

  // 3. Intro Cutscene / Procedural 3D Sweep
  if (appMode === 'intro' || flowMedia.isIntroActive) {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    boss.update(dt, { lockTarget: player.position });
    world.update(elapsedTime, dt, player.position);
    flowMedia.updateProceduralIntro(dt, lockOnCamera.camera, player.position, boss.position);
    return;
  }

  if (pauseMenu.isPaused) return;

  // 4. Hitstop freeze-frames
  if (combat.hitstopTimer > 0) {
    combat.hitstopTimer = Math.max(0, combat.hitstopTimer - dt);
    lockOnCamera.updateShakeOnly(dt);
    hud.update(dt, { player, boss, stats: combat.stats });
    return;
  }

  // 5. Active Open-World Exploration & Boss Combat
  const timeScale = combat.tickTimeScale(dt);
  const simDt = dt * timeScale;
  elapsedTime += simDt;

  // Auto-engage Boss Duel when crossing into Misty Courtyard Ruins
  const distToBoss = player.position.distanceTo(boss.position);
  if (!bossEngaged && !boss.isDead && distToBoss <= BOSS_ENGAGE_RADIUS) {
    bossEngaged = true;
    lockOnCamera.setLockedOn(true);
    hud.showCallout('KUROGANE, THE RAIN-FORGED', 'crimson');
  } else if (bossEngaged && !combat.duelEnded && distToBoss > BOSS_DISENGAGE_RADIUS) {
    bossEngaged = false;
    lockOnCamera.setLockedOn(false);
  }

  if (hud.bossHud) {
    hud.bossHud.classList.toggle('hud-hidden', !bossEngaged && !combat.duelEnded);
  }

  // Contextual [E] Shrine Interact prompt
  if (interactPrompt) {
    const distShrine = Math.hypot(
      player.position.x - WORLD_LANDMARKS.shrine.x,
      player.position.z - WORLD_LANDMARKS.shrine.z
    );
    interactPrompt.classList.toggle('hidden', distShrine >= 10.5 || combat.duelEnded);
  }

  // Blade charge glint while holding Right-Click / RB toward Heavy Attack threshold
  player.heavyChargeProgress = input.getHeavyChargeProgress();

  // Camera Orbit (360-degree raw mouse in Free Exploration + subtle framing nudge in Lock-On)
  const orbit = input.consumeCameraOrbit(dt);
  if (orbit.x !== 0 || orbit.y !== 0) {
    lockOnCamera.addOrbitDelta(orbit.x, orbit.y);
  }

  const axes = input.getMoveAxes();
  const { forward, right } = lockOnCamera.getPlanarBasis();

  moveWorldDir
    .set(0, 0, 0)
    .addScaledVector(forward, axes.y)
    .addScaledVector(right, axes.x);

  if (moveWorldDir.lengthSq() > 0.0001) {
    moveWorldDir.normalize();
  }

  if (!combat.duelEnded) {
    if (input.consumeDodge()) {
      player.startDodge(moveWorldDir.lengthSq() > 0.001 ? moveWorldDir : null);
    }
    combat.handlePlayerInput(input, simDt);
  }

  const bossMoveDir =
    bossEngaged && !combat.duelEnded ? combat.updateBossAI(simDt) : null;

  player.update(simDt, {
    moveWorldDir: combat.duelEnded ? null : moveWorldDir,
    sprint: !combat.duelEnded && input.isSprinting(),
    lockTarget: lockOnCamera.isLockedOn ? boss.position : null,
  });

  boss.update(simDt, {
    moveWorldDir: bossMoveDir,
    sprint: false,
    lockTarget: bossEngaged ? player.position : null,
  });

  combat.updateAttacks(simDt);

  player.resolveSeparation(boss);
  resolveWorldCollision(player.position, player.radius);
  keepBossInCourtyard();

  // Sword Ribbon Trails
  const playerEmitting = Boolean(player.attack && player.attack.phase === 'active');
  if (playerEmitting) {
    player.getBladeBaseWorld(bladeBase);
    player.getBladeTipWorld(bladeTip);
  }
  playerTrail.update(simDt, {
    emitting: playerEmitting,
    baseWorld: playerEmitting ? bladeBase : null,
    tipWorld: playerEmitting ? bladeTip : null,
    intensity: player.attack && player.attack.isHeavy ? 1.2 : 0.98,
  });

  const offhandEmitting = playerEmitting && player.hasOffhandBlade();
  if (offhandEmitting) {
    player.getOffhandBladeBaseWorld(bladeBase);
    player.getOffhandBladeTipWorld(bladeTip);
  }
  playerOffhandTrail.update(simDt, {
    emitting: offhandEmitting,
    baseWorld: offhandEmitting ? bladeBase : null,
    tipWorld: offhandEmitting ? bladeTip : null,
    intensity: 0.92,
  });

  const bossEmitting = Boolean(boss.attack && boss.attack.phase === 'active');
  if (boss.attack && boss.attack.flashType === 'blue') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0x0099ff);
  } else if (boss.attack && boss.attack.flashType === 'red') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff1a24);
  } else if (boss.phase >= 2) {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff5226);
  } else {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xdba33b);
  }

  if (bossEmitting) {
    boss.getBladeBaseWorld(bladeBase);
    boss.getBladeTipWorld(bladeTip);
  }
  bossTrail.update(simDt, {
    emitting: bossEmitting,
    baseWorld: bossEmitting ? bladeBase : null,
    tipWorld: bossEmitting ? bladeTip : null,
    intensity: boss.attack && (boss.attack.isHeavy || boss.attack.flashType) ? 1.25 : 0.95,
  });

  const vfxDt = dt * Math.max(timeScale, 0.55);
  impactVfx.update(vfxDt);
  lockOnCamera.update(dt, player.position, boss.position);
  world.update(elapsedTime, dt, player.position);
  hud.update(dt, { player, boss, stats: combat.stats });
  minimap.update(player.position, player.facingYaw, boss.position, boss.isDead);
}

function updateStatsUI(rawDt) {
  fpsFrames += 1;
  fpsAccum += rawDt;
  smoothedFrameMs = smoothedFrameMs * 0.9 + rawDt * 1000 * 0.1;

  if (fpsAccum >= 0.25) {
    const fps = Math.round(fpsFrames / fpsAccum);
    if (showStats) {
      statFps.textContent = String(fps);
      statMs.textContent = `${smoothedFrameMs.toFixed(1)} ms`;
      statCalls.textContent = String(renderer.info.render.calls);
      statTris.textContent = renderer.info.render.triangles.toLocaleString();
    }
    fpsFrames = 0;
    fpsAccum = 0;
  }
}

function animate(now) {
  requestAnimationFrame(animate);

  const rawDt = Math.max(0, (now - lastTime) / 1000);
  lastTime = now;

  const clampedDt = Math.min(rawDt, MAX_FRAME_DT);
  accumulator += clampedDt;

  while (accumulator >= FIXED_DT) {
    fixedUpdate(FIXED_DT);
    accumulator -= FIXED_DT;
  }

  renderer.render(scene, lockOnCamera.camera);
  updateStatsUI(rawDt);
}

requestAnimationFrame(animate);
