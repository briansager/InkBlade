import * as THREE from 'three';
import { Arena, ARENA_RADIUS } from './scene/Arena.js';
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
import { FlowMediaManager } from './media/FlowMediaManager.js';
import { setInkOutlinesEnabled } from './vfx/InkStyle.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;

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

// Renderer setup (brightened ACES Filmic exposure for crisp moonlit readability)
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

// Scene, Arena & Entities
const scene = new THREE.Scene();
const arena = new Arena(scene);

const player = new Fighter({
  role: 'player',
  position: new THREE.Vector3(0, 0, 5.2),
});
const boss = new Fighter({
  role: 'boss',
  position: new THREE.Vector3(0, 0, -4.8),
});

scene.add(player.root);
scene.add(boss.root);

player.facingYaw = Math.PI;
boss.facingYaw = 0;

// Camera, Audio, VFX & UI
const lockOnCamera = new LockOnCamera(window.innerWidth / window.innerHeight);
lockOnCamera.update(FIXED_DT, player.position, boss.position);

const audio = new AudioEngine();
const impactVfx = new ImpactVFX(scene);
const hud = new HUD();
const flowMedia = new FlowMediaManager({ audioEngine: audio });
flowMedia.init();

const playerTrail = new SwordTrail(scene, {
  edgeColor: 0xe63238,
  lifetime: 0.22,
});
const playerOffhandTrail = new SwordTrail(scene, {
  edgeColor: 0xe63238,
  lifetime: 0.2,
});
const bossTrail = new SwordTrail(scene, {
  edgeColor: 0xf0be59,
  lifetime: 0.26,
});

// App mode: 'title' | 'intro' | 'playing'
let appMode = 'title';
let qualityMode = 'high';
let toastTimer = 0;

function showToast(text) {
  toastBanner.textContent = text;
  toastBanner.classList.add('visible');
  toastTimer = 2.4;
}

function updateControlHints(mode) {
  if (mode === 'gamepad') {
    if (weaponKeyEl) weaponKeyEl.textContent = 'LT';
    controlsHint.innerHTML =
      '<span>L-Stick</span> Move &middot; ' +
      '<span>X / RB</span> Light &middot; ' +
      '<span>Y / RT</span> Heavy &middot; ' +
      '<span>LB</span> Guard / Ghoststep &middot; ' +
      '<span>B / A</span> Dodge &middot; ' +
      '<span>LT</span> Switch &middot; ' +
      '<span>Start</span> Pause';
  } else {
    if (weaponKeyEl) weaponKeyEl.textContent = 'Q';
    controlsHint.innerHTML =
      '<span>WASD</span> Move &middot; ' +
      '<span>J / LMB</span> Light &middot; ' +
      '<span>K / RMB</span> Heavy &middot; ' +
      '<span>L / F</span> Guard / Ghoststep &middot; ' +
      '<span>Space</span> Dodge &middot; ' +
      '<span>Q</span> Switch &middot; ' +
      '<span>Esc</span> Pause';
  }
}

function updateWeaponVisuals(weaponType) {
  hud.updateWeapon(weaponType);
  const isOdachi = weaponType === 'odachi';
  playerTrail.material.uniforms.uEdgeColor.value.setHex(isOdachi ? 0xeb7a34 : 0xe63238);
  if (isOdachi) {
    playerOffhandTrail.clear();
  }
}
updateWeaponVisuals(player.weaponType);

function applyQuality(mode) {
  qualityMode = mode;
  const isPerf = mode === 'performance';
  renderer.setPixelRatio(isPerf ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !isPerf;
  arena.setQuality(mode);
}

// Title Screen
const titleScreen = new TitleScreen({
  onEnterDuel: () => {
    audio.unlock();
    input.clearBuffers();
    appMode = 'intro';
    hud.setVisible(false);
    flowMedia.startIntro(() => {
      appMode = 'playing';
      lockOnCamera.initialized = false;
      lockOnCamera.update(FIXED_DT, player.position, boss.position);
      hud.setVisible(true);
    });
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
    arena.setPhase(2);
    flowMedia.setPhase(2);
    hud.showPhase2Banner();
  },
  onDuelEnd: (outcome, stats) => {
    endScreen.show(outcome, stats);
  },
});

// Stats, Mute, Pause & Reset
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
  if (appMode !== 'playing' || combat.duelEnded) return;
  pauseMenu.toggle();
}

function resetFight() {
  if (appMode === 'title') return;
  if (flowMedia.isIntroActive) {
    flowMedia.skipIntro();
  }
  pauseMenu.close();
  endScreen.hide();
  player.reset();
  boss.reset();
  combat.reset();
  arena.reset();
  flowMedia.setPhase(1);
  hud.reset();
  hud.setVisible(true);
  playerTrail.clear();
  playerOffhandTrail.clear();
  bossTrail.clear();
  appMode = 'playing';
  lockOnCamera.initialized = false;
  lockOnCamera.update(FIXED_DT, player.position, boss.position);
  hud.showCallout('DUEL RESET', 'neutral');
}

function returnToTitle() {
  if (flowMedia.isIntroActive) {
    flowMedia.skipIntro();
  }
  pauseMenu.close();
  endScreen.hide();
  player.reset();
  boss.reset();
  combat.reset();
  arena.reset();
  audio.stopProceduralMusic();
  flowMedia.setPhase(1);
  hud.reset();
  hud.setVisible(false);
  playerTrail.clear();
  playerOffhandTrail.clear();
  bossTrail.clear();
  appMode = 'title';
  titleScreen.show();
}

// Input Manager (Keyboard + Mouse + HTML5 Gamepad API)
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
  onConfirm: () => {
    if (appMode === 'title') {
      titleScreen.triggerEnter();
    }
  },
  onGamepadConnected: () => showToast('GAMEPAD CONNECTED'),
  onInputModeChange: updateControlHints,
});

// Resize handling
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

// Register lightweight PWA service worker cleanly (production & localhost)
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

// FPS tracking
let fpsFrames = 0;
let fpsAccum = 0;
let smoothedFrameMs = 16.67;

function fixedUpdate(dt) {
  // Always poll gamepad & toast timer even on Title/Pause screens
  input.update(dt);

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) {
      toastBanner.classList.remove('visible');
    }
  }

  // 1. Atmospheric Title Screen (live rain-soaked courtyard + ambient orbit)
  if (appMode === 'title') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: boss.position });
    boss.update(dt, { lockTarget: player.position });
    arena.update(elapsedTime, dt);
    titleScreen.updateAmbientCamera(dt, lockOnCamera.camera);
    return;
  }

  // 2. Intro Cutscene / Procedural 3D Sweep
  if (appMode === 'intro' || flowMedia.isIntroActive) {
    elapsedTime += dt;
    player.update(dt, { lockTarget: boss.position });
    boss.update(dt, { lockTarget: player.position });
    arena.update(elapsedTime, dt);
    flowMedia.updateProceduralIntro(dt, lockOnCamera.camera, player.position, boss.position);
    return;
  }

  // 3. Paused state (freeze combat & timers cleanly)
  if (pauseMenu.isPaused) {
    return;
  }

  // 4. Hitstop freeze-frames
  if (combat.hitstopTimer > 0) {
    combat.hitstopTimer = Math.max(0, combat.hitstopTimer - dt);
    lockOnCamera.updateShakeOnly(dt);
    hud.update(dt, { player, boss, stats: combat.stats });
    return;
  }

  // 5. Active Duel Simulation (with Ghoststep / Perfect Dodge / Victory time-dilation)
  const timeScale = combat.tickTimeScale(dt);
  const simDt = dt * timeScale;
  elapsedTime += simDt;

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

  const bossMoveDir = combat.duelEnded ? null : combat.updateBossAI(simDt);

  player.update(simDt, {
    moveWorldDir: combat.duelEnded ? null : moveWorldDir,
    sprint: !combat.duelEnded && input.isSprinting(),
    lockTarget: boss.position,
  });

  boss.update(simDt, {
    moveWorldDir: bossMoveDir,
    sprint: false,
    lockTarget: player.position,
  });

  combat.updateAttacks(simDt);

  player.resolveSeparation(boss);
  player.clampToArena(ARENA_RADIUS);
  boss.clampToArena(ARENA_RADIUS);

  // Update 3D Sword Ribbon Trails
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
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0x38b6ff);
  } else if (boss.attack && boss.attack.flashType === 'red') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff2832);
  } else if (boss.phase >= 2) {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff6a2e);
  } else {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xf0be59);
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
  arena.update(elapsedTime, dt);
  hud.update(dt, { player, boss, stats: combat.stats });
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
