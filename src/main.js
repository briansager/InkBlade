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

const weaponBadge = document.getElementById('weapon-badge');
const weaponNameEl = document.getElementById('weapon-name');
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

// Sword Trails (Player main + Twin Blades offhand, plus Boss blade)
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

// Transient HUD Callout helper
let calloutTimer = 0;
function showCallout(text, tone = 'neutral') {
  combatCallout.textContent = text;
  combatCallout.className = `combat-callout visible ${tone}`;
  calloutTimer = 1.2;
}

// Weapon HUD & Trail palette sync
function updateWeaponUI(weaponType) {
  const isOdachi = weaponType === 'odachi';
  weaponNameEl.textContent = isOdachi ? 'ODACHI' : 'TWIN BLADES';
  weaponBadge.classList.toggle('odachi', isOdachi);
  // Crimson for Twin Blades, deeper crimson-gold for Heavy Odachi
  playerTrail.material.uniforms.uEdgeColor.value.setHex(isOdachi ? 0xeb7a34 : 0xe63238);
  if (isOdachi) {
    playerOffhandTrail.clear();
  }
}
updateWeaponUI(player.weaponType);

// Combat System
const combat = new CombatSystem({
  player,
  boss,
  audio,
  impactVfx,
  camera: lockOnCamera,
  onCallout: showCallout,
  onWeaponChange: updateWeaponUI,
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
  playerOffhandTrail.clear();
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
      : boss.attack && boss.attack.flashType === 'blue'
        ? 'BRUTAL MOVE'
        : boss.attack && boss.attack.flashType === 'red'
          ? 'KILLER MOVE'
          : '';
}

function fixedUpdate(dt) {
  if (calloutTimer > 0) {
    calloutTimer -= dt;
    if (calloutTimer <= 0) {
      combatCallout.classList.remove('visible');
    }
  }

  // Hitstop freeze-frames: freeze combat simulation while keeping camera shake active
  if (combat.hitstopTimer > 0) {
    combat.hitstopTimer = Math.max(0, combat.hitstopTimer - dt);
    lockOnCamera.updateShakeOnly(dt);
    updateCombatHUD();
    return;
  }

  // Time dilation for Ghoststep (0.22x) and Perfect Dodge (0.30x)
  const timeScale = combat.tickTimeScale(dt);
  const simDt = dt * timeScale;

  elapsedTime += simDt;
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

  if (input.consumeDodge()) {
    player.startDodge(moveWorldDir.lengthSq() > 0.001 ? moveWorldDir : null);
  }

  // Player Combat Input & Reactive Boss AI
  combat.handlePlayerInput(input, simDt);
  const bossMoveDir = combat.updateBossAI(simDt);

  // Update Fighters
  player.update(simDt, {
    moveWorldDir,
    sprint: input.isSprinting(),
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

  // Update 3D Sword Ribbon Trails (Player Main + Offhand Twin Blade)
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

  // Boss Sword Trail (tints electric blue or blazing crimson on flash moves!)
  const bossEmitting = Boolean(boss.attack && boss.attack.phase === 'active');
  if (boss.attack && boss.attack.flashType === 'blue') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0x38b6ff);
  } else if (boss.attack && boss.attack.flashType === 'red') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff2832);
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

  // Impact Particles & Afterimages (run slightly faster than slow-mo for crisp readability)
  const vfxDt = dt * Math.max(timeScale, 0.55);
  impactVfx.update(vfxDt);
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
