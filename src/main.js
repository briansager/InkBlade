import * as THREE from 'three';
import { Arena, ARENA_RADIUS } from './scene/Arena.js';
import { Fighter } from './entities/Fighter.js';
import { LockOnCamera } from './camera/LockOnCamera.js';
import { InputManager } from './input/InputManager.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { SwordTrail } from './vfx/SwordTrail.js';
import { ImpactVFX } from './vfx/ImpactVFX.js';
import { CombatSystem } from './combat/CombatSystem.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;

// DOM references
const canvas = document.getElementById('game-canvas');
const statsOverlay = document.getElementById('stats-overlay');
const statFps = document.getElementById('stat-fps');
const statMs = document.getElementById('stat-ms');
const statCalls = document.getElementById('stat-calls');
const statTris = document.getElementById('stat-tris');

const bossHud = document.getElementById('boss-hud');
const bossHpFill = document.getElementById('boss-hp-fill');
const bossPostureFill = document.getElementById('boss-posture-fill');
const bossStatus = document.getElementById('boss-status');

const playerHud = document.getElementById('player-hud');
const playerHpFill = document.getElementById('player-hp-fill');
const playerPostureFill = document.getElementById('player-posture-fill');
const playerStatus = document.getElementById('player-status');

const combatCallout = document.getElementById('combat-callout');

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
renderer.toneMappingExposure = 1.15;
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

// Camera, Audio & VFX
const lockOnCamera = new LockOnCamera(window.innerWidth / window.innerHeight);
lockOnCamera.update(FIXED_DT, player.position, boss.position);

const audio = new AudioEngine();
const impactVfx = new ImpactVFX(scene);

const playerTrail = new SwordTrail(scene, {
  edgeColor: 0xe63238, // Ink-black core + crimson glow
  lifetime: 0.22,
});
const bossTrail = new SwordTrail(scene, {
  edgeColor: 0xf0be59, // Ink-black core + antique gold glow
  lifetime: 0.25,
});

// Transient HUD Callout helper
let calloutTimer = 0;
function showCallout(text, tone = 'neutral') {
  combatCallout.textContent = text;
  combatCallout.className = `combat-callout visible ${tone}`;
  calloutTimer = 1.15;
}

// Combat System
const combat = new CombatSystem({
  player,
  boss,
  audio,
  impactVfx,
  camera: lockOnCamera,
  onCallout: showCallout,
});

// Stats & Utility toggles
let showStats = false;
function toggleStats() {
  showStats = !showStats;
  statsOverlay.classList.toggle('hidden', !showStats);
}

function toggleMute() {
  audio.unlock();
  const muted = audio.toggleMute();
  showCallout(muted ? 'AUDIO MUTED' : 'AUDIO ON', 'neutral');
}

function resetFight() {
  player.reset();
  boss.reset();
  combat.reset();
  playerTrail.clear();
  bossTrail.clear();
  showCallout('DUEL RESET', 'neutral');
}

// Input
const input = new InputManager({
  canvas,
  onToggleStats: toggleStats,
  onToggleMute: toggleMute,
  onReset: resetFight,
});

// Resize handling
function onResize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  lockOnCamera.resize(width / height);
}
window.addEventListener('resize', onResize);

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

function updateCombatHUD() {
  const pHpPct = (player.hp / player.maxHp) * 100;
  const pPosPct = (player.posture / player.maxPosture) * 100;
  playerHpFill.style.width = `${pHpPct}%`;
  playerPostureFill.style.width = `${pPosPct}%`;
  playerHud.classList.toggle('staggered', player.isStaggered);
  playerStatus.textContent = player.isStaggered
    ? 'STAGGERED'
    : player.isGuarding
      ? 'GUARDING'
      : 'SHA-CHI';

  const bHpPct = (boss.hp / boss.maxHp) * 100;
  const bPosPct = (boss.posture / boss.maxPosture) * 100;
  bossHpFill.style.width = `${bHpPct}%`;
  bossPostureFill.style.width = `${bPosPct}%`;
  bossHud.classList.toggle('staggered', boss.isStaggered);
  bossStatus.textContent = boss.isDead
    ? 'VANQUISHED'
    : boss.isStaggered
      ? 'STAGGERED — EXECUTE'
      : '';
}

function fixedUpdate(dt) {
  if (calloutTimer > 0) {
    calloutTimer -= dt;
    if (calloutTimer <= 0) {
      combatCallout.classList.remove('visible');
    }
  }

  // Hitstop freeze-frames: freeze fighters/combat while keeping camera shake active
  if (combat.hitstopTimer > 0) {
    combat.hitstopTimer = Math.max(0, combat.hitstopTimer - dt);
    lockOnCamera.updateShakeOnly(dt);
    updateCombatHUD();
    return;
  }

  elapsedTime += dt;
  input.update(dt);

  const axes = input.getMoveAxes();
  const { forward, right } = lockOnCamera.getPlanarBasis();

  moveWorldDir
    .set(0, 0, 0)
    .addScaledVector(forward, axes.y)
    .addScaledVector(right, axes.x);

  if (moveWorldDir.lengthSq() > 0.0001) {
    moveWorldDir.normalize();
  }

  // Dodge Roll
  if (input.consumeDodge()) {
    player.startDodge(moveWorldDir.lengthSq() > 0.001 ? moveWorldDir : null);
  }

  // Player Combat Input & Boss Sparring Loop
  combat.handlePlayerInput(input, dt);
  const bossMoveDir = combat.updateBossSparring(dt);

  // Update Fighters
  player.update(dt, {
    moveWorldDir,
    sprint: input.isSprinting(),
    lockTarget: boss.position,
  });

  boss.update(dt, {
    moveWorldDir: bossMoveDir,
    sprint: false,
    lockTarget: player.position,
  });

  // Advance attacks & resolve hit/guard/deflect/posture breaks
  combat.updateAttacks(dt);

  // Keep fighters separated & within the circular courtyard
  player.resolveSeparation(boss);
  player.clampToArena(ARENA_RADIUS);
  boss.clampToArena(ARENA_RADIUS);

  // Update 3D Sword Ribbon Trails during active swing frames
  const playerEmitting = Boolean(player.attack && player.attack.phase === 'active');
  if (playerEmitting) {
    player.getBladeBaseWorld(bladeBase);
    player.getBladeTipWorld(bladeTip);
  }
  playerTrail.update(dt, {
    emitting: playerEmitting,
    baseWorld: playerEmitting ? bladeBase : null,
    tipWorld: playerEmitting ? bladeTip : null,
    intensity: player.attack && player.attack.isHeavy ? 1.15 : 0.95,
  });

  const bossEmitting = Boolean(boss.attack && boss.attack.phase === 'active');
  if (bossEmitting) {
    boss.getBladeBaseWorld(bladeBase);
    boss.getBladeTipWorld(bladeTip);
  }
  bossTrail.update(dt, {
    emitting: bossEmitting,
    baseWorld: bossEmitting ? bladeBase : null,
    tipWorld: bossEmitting ? bladeTip : null,
    intensity: boss.attack && boss.attack.isHeavy ? 1.15 : 0.95,
  });

  // Impact Particles, Camera & Arena Atmosphere
  impactVfx.update(dt);
  lockOnCamera.update(dt, player.position, boss.position);
  arena.update(elapsedTime);
  updateCombatHUD();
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
