import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {
  OpenWorld,
  WORLD_LANDMARKS,
  VILLAGES,
  isInVillageSafeZone,
  SPAWN_TERRACE_POS,
  FORKROAD_POS,
  BRIDGES,
  BLACKSMITH_POS,
  SEAL_ALTAR_POS,
  RIVER_HALF_WIDTH,
  getRiverCenterZ,
  getRoadInfoAt,
  getWaterSurfaceAt,
  resolveWorldCollision,
  getTerrainHeight,
  getBiomeAt,
  BIOME_LAKES,
} from './world/OpenWorld.js';
import { AtmosphereSystem } from './world/AtmosphereSystem.js';
import { TraversalSystem } from './world/TraversalSystem.js';
import { MountSystem, MOUNT_CATALOG } from './world/MountSystem.js';
import { Fighter } from './entities/Fighter.js';
import { RoamingEnemy, ROAMING_SPAWNS } from './entities/RoamingEnemy.js';
import { VillageNPC, VILLAGE_NPC_ROSTER } from './entities/VillageNPC.js';
import { FactionCrowdSystem } from './entities/FactionCrowdSystem.js';
import { BOSS_ROSTER, REGIONAL_BOSS_IDS } from './combat/BossRoster.js';
import { Inventory, WEAPON_CATALOG } from './progression/Inventory.js';
import { PILL_CATALOG } from './progression/PillCatalog.js';
import { ProgressionSystem } from './progression/ProgressionSystem.js';
import { FactionSystem } from './progression/FactionSystem.js';
import { QuestSystem } from './progression/QuestSystem.js';
import { SaveManager } from './progression/SaveManager.js';
import { LockOnCamera } from './camera/LockOnCamera.js';
import { InputManager } from './input/InputManager.js';
import { AudioEngine } from './audio/AudioEngine.js';
import { SwordTrail } from './vfx/SwordTrail.js';
import { ImpactVFX } from './vfx/ImpactVFX.js';
import { LockOnReticle } from './vfx/LockOnReticle.js';
import { CombatSystem } from './combat/CombatSystem.js';
import { HUD } from './ui/HUD.js';
import { EndScreen } from './ui/EndScreen.js';
import { TitleScreen } from './ui/TitleScreen.js';
import { PauseMenu } from './ui/PauseMenu.js';
import { BlacksmithUI } from './ui/BlacksmithUI.js';
import { SkillTreeUI } from './ui/SkillTreeUI.js';
import { WorldMapUI } from './ui/WorldMapUI.js';
import { DojoLobbyUI } from './ui/DojoLobbyUI.js';
import { NPCInteractionUI } from './ui/NPCInteractionUI.js';
import { FactionUI } from './ui/FactionUI.js';
import { QuestLogUI } from './ui/QuestLogUI.js';
import { PhotoModeUI } from './ui/PhotoModeUI.js';
import { CharacterCreator } from './ui/CharacterCreator.js';
import { Minimap } from './ui/Minimap.js';
import { getItemSvgIcon, getRarityMeta } from './ui/IconLibrary.js';
import { FlowMediaManager } from './media/FlowMediaManager.js';
import { setInkOutlinesEnabled } from './vfx/InkStyle.js';

const FIXED_DT = 1 / 60;
const MAX_FRAME_DT = 0.05;
const SLAIN_STORAGE_KEY = 'inkblade_slain_bosses_v1';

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
const lootToastStack = document.getElementById('loot-toast-stack');
const interactPrompt = document.getElementById('interact-prompt');
const pointerLockPill = document.getElementById('pointer-lock-pill');
const dojoSelector = document.getElementById('dojo-selector');
const bossIntroOverlay = document.getElementById('boss-intro-overlay');
const bossIntroSeal = document.getElementById('boss-intro-seal');
const bossIntroFaction = document.getElementById('boss-intro-faction');
const bossIntroName = document.getElementById('boss-intro-name');
const bossIntroEpithet = document.getElementById('boss-intro-epithet');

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
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

// Scene & OpenWorld
const scene = new THREE.Scene();
const world = new OpenWorld(scene);
const atmosphere = new AtmosphereSystem(scene);
const traversal = new TraversalSystem({ scene, world });

const playerSpawn = new THREE.Vector3(
  SPAWN_TERRACE_POS.x,
  getTerrainHeight(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z),
  SPAWN_TERRACE_POS.z
);
const player = new Fighter({ role: 'player', position: playerSpawn });
player.facingYaw = SPAWN_TERRACE_POS.yaw;
player.pillBuffs = { cuiti: 0, xuesha: 0, qingfeng: 0 };
scene.add(player.root);

// M18/M22: Wayfarer Shrine Apothecary Chest position (opposite the Shrine Blacksmith!)
const SHRINE_APOTHECARY_POS = {
  x: WORLD_LANDMARKS.shrine.x - 5.4,
  z: WORLD_LANDMARKS.shrine.z - 3.0,
};

// Persistent World Boss Slain State
function loadSlainSet() {
  try {
    const raw = localStorage.getItem(SLAIN_STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}
function saveSlainSet(set) {
  try {
    localStorage.setItem(SLAIN_STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    // Ignore storage errors
  }
}
const slainBossIds = loadSlainSet();
let ngPlusCycle = 0;
let sovereignDefeated = false;
let killCounts = {};

// Spawn all 5 Open-World Bosses (4 Regional + Secret 5th Final Boss Sovereign hidden until summoned)
const bosses = BOSS_ROSTER.map((cfg) => {
  const pos = new THREE.Vector3(
    cfg.spawn.x,
    getTerrainHeight(cfg.spawn.x, cfg.spawn.z),
    cfg.spawn.z
  );
  const b = new Fighter({ role: 'boss', position: pos, bossConfig: cfg });
  b.facingYaw = 0;
  if (cfg.isFinalBoss || slainBossIds.has(cfg.id)) {
    b.isDead = true;
    b.hp = 0;
    b.root.visible = false;
  }
  scene.add(b.root);
  return b;
});
const sovereignBoss = bosses.find((b) => b.bossId === 'sovereign');

let activeBoss = bosses[0];
let engagedBoss = null;
let lockedRoamingEnemy = null;
let isSparringDojo = false;
let dojoMode = 'duel';
let dojoOpponentKind = 'boss';
let dojoRoamingEnemy = null;
let dojoArenaCenter = { x: WORLD_LANDMARKS.shrine.x, z: WORLD_LANDMARKS.shrine.z };

// Spawn 58 Roaming Open-World Enemies across all 50 unique M17 archetypes
const roamingEnemies = ROAMING_SPAWNS.map((def) => {
  const e = new RoamingEnemy(def);
  scene.add(e.root);
  return e;
});

// M18: Spawn 30 Unique Murim Village NPCs across Blossom-Creek Market Town & Cloud-Mist Ridge Outpost
const villageNpcs = VILLAGE_NPC_ROSTER.map((def) => {
  const npc = new VillageNPC(def);
  scene.add(npc.root);
  return npc;
});

function setVillageNpcsVisible(visible) {
  for (let i = 0; i < villageNpcs.length; i++) {
    villageNpcs[i].root.visible = visible;
  }
}

function getNearestVillageNpc(maxDist = 3.2) {
  if (isSparringDojo) return null;
  let best = null;
  let bestD = maxDist;
  for (let i = 0; i < villageNpcs.length; i++) {
    const npc = villageNpcs[i];
    if (!npc.root.visible) continue;
    const d = Math.hypot(player.position.x - npc.position.x, player.position.z - npc.position.z);
    if (d < bestD) {
      bestD = d;
      best = npc;
    }
  }
  return best;
}

function setRoamingVisible(visible) {
  roamingEnemies.forEach((e) => {
    e.root.visible = visible && !e.isDead;
  });
}

function respawnAllRoamingEnemies() {
  lockedRoamingEnemy = null;
  roamingEnemies.forEach((e) => e.respawn());
}

// Camera, Audio, VFX & UI
const lockOnCamera = new LockOnCamera(window.innerWidth / window.innerHeight);
lockOnCamera.update(FIXED_DT, player.position, activeBoss.position);

// Post-Processing: EffectComposer + High-Threshold Selective Bloom + Rice-Paper Vignette (safe fallback)
let composer = null;
let bloomPass = null;
let ricePaperPass = null;
try {
  composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, lockOnCamera.camera);
  composer.addPass(renderPass);

  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.32,
    0.42,
    0.92
  );
  composer.addPass(bloomPass);

  ricePaperPass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(tDiffuse, vUv);
        float grain = sin(vUv.x * 420.0 + sin(vUv.y * 90.0)) * cos(vUv.y * 340.0);
        vec3 col = tex.rgb + vec3(grain * 0.011);
        vec2 centered = vUv - 0.5;
        float vig = 1.0 - dot(centered, centered) * 0.42;
        col *= clamp(vig, 0.72, 1.0);
        gl_FragColor = vec4(col, tex.a);
      }
    `,
  });
  composer.addPass(ricePaperPass);
} catch {
  composer = null;
  bloomPass = null;
  ricePaperPass = null;
}

const audio = new AudioEngine();
const impactVfx = new ImpactVFX(scene);
const mountSystem = new MountSystem({ scene, impactVfx, audio });
const lockOnReticle = new LockOnReticle(scene);
const saveManager = new SaveManager();
const inventory = new Inventory();
const factionSystem = new FactionSystem();
const factionCrowd = new FactionCrowdSystem(scene);
let questLogUI = null;
let photoModeUI = null;
let bossIntroState = null;
let questSyncTimer = 0;

function handleChronicleActCompleted(act) {
  const r = act.rewards || {};
  const lootCards = [];
  if (r.ink) {
    inventory.awardSpiritInk(r.ink, false);
    lootCards.push({ category: 'material', id: 'ink', name: 'SPIRIT INK', sub: 'CHRONICLE REWARD', qty: r.ink, tier: 3 });
  }
  if (r.stones) {
    inventory.state.forgingStones = (inventory.state.forgingStones || 0) + r.stones;
    lootCards.push({ category: 'material', id: 'stone', name: 'FORGING STONES', sub: 'CHRONICLE REWARD', qty: r.stones, tier: 3 });
  }
  if (r.dew) {
    inventory.state.gourdDew = (inventory.state.gourdDew || 0) + r.dew;
    lootCards.push({ category: 'material', id: 'dew', name: 'GOURD DEW', sub: 'CHRONICLE REWARD', qty: r.dew, tier: 4 });
  }
  if (r.elixir) {
    inventory.addPill('jiutianSui', r.elixir);
    hud.updatePill(inventory, player.pillBuffs);
    lootCards.push({ category: 'pill', id: 'jiutianSui', name: 'NINE-HEAVENS ELIXIR', sub: 'CHRONICLE REWARD', qty: r.elixir, tier: 5 });
  }
  if (r.xp) {
    progression.addXp(r.xp);
    lootCards.push({ category: 'material', id: 'xp', name: 'CULTIVATION XP', sub: 'CHRONICLE REWARD', qty: r.xp, tier: 3 });
  }
  audio.playPerfectDodge();
  triggerQiAbsorption(player.position, 22, 0xf5cf64);
  if (lootCards.length > 0) {
    showLootToastCards(`ACT ${act.actNum} · ${act.title}`, Math.min(5, act.actNum + 1), lootCards);
  }
  hud.showBanner(`CHRONICLE ACT ${act.actNum} COMPLETE`, `${act.title.toUpperCase()} · REWARDS CLAIMED`, 4.0);
  if (questLogUI) questLogUI.updateTracker(player.position);
  autoSave();
}

const questSystem = new QuestSystem({
  onActCompleted: handleChronicleActCompleted,
});
world.syncChestsFromInventory(inventory);
const hud = new HUD();
const minimap = new Minimap();
let pauseMenu = null;
const flowMedia = new FlowMediaManager({
  audioEngine: audio,
  onTrackChange: (info) => {
    if (pauseMenu) {
      pauseMenu.updateNowPlaying(info);
    }
    hud.updateNowPlaying(info);
  },
});
flowMedia.onCatalogUpdated = (groups) => {
  if (pauseMenu) {
    pauseMenu.populateTrackOptions(groups);
  }
};
flowMedia.init().catch(() => {});

let saveHydrated = false;
function areAllRegionalBossesSlain() {
  return REGIONAL_BOSS_IDS.every((id) => slainBossIds.has(id));
}

function syncSealAltar() {
  world.setSealAltarUnlocked(areAllRegionalBossesSlain() && !sovereignDefeated);
  const ngBtn = document.getElementById('wm-ngplus-btn');
  if (ngBtn) {
    ngBtn.classList.toggle('hidden', !sovereignDefeated);
    ngBtn.textContent = `ASCEND TO NEW GAME+${ngPlusCycle + 1}`;
  }
}

function autoSave() {
  if (!saveHydrated) return;
  saveSlainSet(slainBossIds);
  saveManager.saveActive({
    character: characterCreator.exportConfig(),
    progression: progression.exportState(),
    inventory: inventory.exportState(),
    slainBossIds: [...slainBossIds],
    ngPlusCycle,
    sovereignDefeated,
    killCounts,
    factions: factionSystem.exportState(),
    quests: questSystem.exportState(),
  });
}

const progression = new ProgressionSystem({
  onLevelUp: (newLevel) => {
    player.applyProgression(progression, false);
    impactVfx.spawnPerfectDodgeBurst(player.position);
    impactVfx.spawnQiAbsorption(player.position.clone().add(new THREE.Vector3(0, 0.5, 0)), player.position, 18, 0xf5cf64);
    player.triggerQiGather(0.85, 0xf5cf64);
    audio.playPerfectDodge();
    audio.playQiAbsorb();
    hud.showBanner(
      'LEVEL UP · CULTIVATION ASCENDED',
      `LV. ${newLevel} · +1 ATTR PT · +1 SKILL PT · PRESS [K]`,
      3.0
    );
    autoSave();
  },
  onChange: () => {
    hud.updateProgression(progression);
  },
});

const playerTrail = new SwordTrail(scene, { edgeColor: 0xd9262e, lifetime: 0.22 });
const playerOffhandTrail = new SwordTrail(scene, { edgeColor: 0xd9262e, lifetime: 0.2 });
const bossTrail = new SwordTrail(scene, { edgeColor: 0xdba33b, lifetime: 0.26 });
const bossOffhandTrail = new SwordTrail(scene, { edgeColor: 0x4b78ff, lifetime: 0.24 });

// App mode: 'title' | 'creator' | 'intro' | 'playing'
let appMode = 'title';
let qualityMode = 'high';
let toastTimer = 0;

function showToast(text) {
  toastBanner.textContent = text;
  toastBanner.classList.add('visible');
  toastTimer = 2.4;
}

/**
 * M24: Crisp Icon + Rarity Loot Popup Toast Stack whenever a 3D Chest is opened!
 */
function showLootToastCards(chestName, chestTier, items = []) {
  if (!lootToastStack || !items || items.length === 0) return;
  const chestMeta = getRarityMeta(chestTier || 1);
  const header = document.createElement('div');
  header.className = 'loot-toast-head';
  header.style.borderLeftColor = chestMeta.color;
  header.innerHTML = `<span class="loot-head-tier" style="color:${chestMeta.color}">TIER ${chestMeta.roman}</span><span>${chestName.toUpperCase()}</span>`;
  lootToastStack.appendChild(header);
  setTimeout(() => header.remove(), 4200);

  items.forEach((item, idx) => {
    const r = getRarityMeta(item.tier || 1);
    const card = document.createElement('div');
    card.className = 'loot-toast-card';
    card.style.setProperty('--rarity-color', r.color);
    card.style.setProperty('--rarity-bg', r.bg);
    card.style.animationDelay = `${idx * 75}ms`;
    card.innerHTML = `
      <div class="loot-toast-icon">${getItemSvgIcon(item.category, item.id)}</div>
      <div class="loot-toast-info">
        <div class="loot-toast-title">${item.name}</div>
        <div class="loot-toast-sub">${r.label} &middot; ${item.sub || ''}</div>
      </div>
      <div class="loot-toast-qty">+${item.qty}</div>
    `;
    lootToastStack.appendChild(card);
    setTimeout(() => {
      card.classList.add('fade-out');
      setTimeout(() => card.remove(), 320);
    }, 3900 + idx * 140);
  });
}

function updateControlHints(mode) {
  if (mode === 'gamepad') {
    if (weaponKeyEl) weaponKeyEl.textContent = 'D-Pad';
    controlsHint.innerHTML =
      '<span>L-Stick</span> Move &middot; ' +
      '<span>RB/X</span> Attack &middot; ' +
      '<span>B</span> Kick / Hold Sprint &middot; ' +
      '<span>RT</span> Heavy &middot; ' +
      '<span>LB</span> Block/Deflect &middot; ' +
      '<span>A</span> Dodge &middot; ' +
      '<span>Y</span> Leap &middot; ' +
      '<span>L3</span> Blink &middot; ' +
      '<span>D-Pad</span> Switch &middot; ' +
      '<span>D-Up</span> Gourd &middot; ' +
      '<span>R3</span> Lock-On';
  } else {
    if (weaponKeyEl) weaponKeyEl.textContent = 'Q';
    controlsHint.innerHTML =
      '<span>LMB</span> Attack &middot; ' +
      '<span>X</span> Kick Chain &middot; ' +
      '<span>F / Hold LMB</span> Heavy &middot; ' +
      '<span>RMB</span> Deflect &middot; ' +
      '<span>Space</span> Roll / Sprint / Wall-Jump &middot; ' +
      '<span>V</span> Leap / Climb &middot; ' +
      '<span>B</span> Blink &middot; ' +
      '<span>G</span> Mount &middot; ' +
      '<span>Z / C</span> Pill &middot; ' +
      '<span>0</span> Barehanded &middot; ' +
      '<span>Q</span> Switch &middot; ' +
      '<span>R</span> Secret Art &middot; ' +
      '<span>H</span> Gourd &middot; ' +
      '<span>K</span> Skills &middot; ' +
      '<span>I</span> Armory &middot; ' +
      '<span>J</span> Chronicle &middot; ' +
      '<span>M</span> Map &middot; ' +
      '<span>P</span> Photo &middot; ' +
      '<span>E</span> Interact';
  }
}

function updateWeaponVisuals(weaponType) {
  const upgLvl = inventory.getUpgradeLevel(weaponType);
  player.setWeapon(weaponType, upgLvl);
  hud.updateWeapon(weaponType, upgLvl);

  const def = WEAPON_CATALOG[weaponType] || WEAPON_CATALOG.twinBlades;
  // Trail Evolution: respect player custom accent color on Barehanded/Twin Blades (and custom non-crimson tint!)
  let edgeHex =
    weaponType === 'twinBlades' || weaponType === 'barehanded'
      ? player.accentColorHex
      : player.customAccentId && player.customAccentId !== 'crimson'
        ? player.accentColorHex
        : def.trailColor;
  if (upgLvl >= 5) edgeHex = 0xffc83d;
  else if (upgLvl >= 3 && (!player.customAccentId || player.customAccentId === 'crimson')) edgeHex = 0xf05a28;

  playerTrail.material.uniforms.uEdgeColor.value.setHex(edgeHex);
  playerOffhandTrail.material.uniforms.uEdgeColor.value.setHex(edgeHex);
  playerTrail.lifetime = upgLvl >= 5 ? 0.3 : upgLvl >= 3 ? 0.26 : 0.22;
  playerOffhandTrail.lifetime = upgLvl >= 5 ? 0.28 : 0.2;

  if (!def.dualTrail) playerOffhandTrail.clear();
}

function reviveAllWorldBosses() {
  slainBossIds.clear();
  saveSlainSet(slainBossIds);
  bosses.forEach((b) => {
    if (b.bossConfig.isFinalBoss) {
      b.isDead = true;
      b.hp = 0;
      b.root.visible = false;
      return;
    }
    b.root.visible = true;
    b.reset();
    b.applyNgPlusScaling(ngPlusCycle);
    b.position.y = getTerrainHeight(b.position.x, b.position.z);
  });
  syncSealAltar();
  audio.playPerfectDodge();
  hud.showCallout('ALL REGIONAL BOSSES REVIVED', 'gold');
  autoSave();
}

function ascendNewGamePlus() {
  ngPlusCycle += 1;
  sovereignDefeated = false;
  slainBossIds.clear();
  inventory.resetChestsForNgPlus();
  world.syncChestsFromInventory(inventory);
  factionSystem.resetGauntlets();
  factionCrowd.resetAll(true);
  world.syncCitadelBarriers(factionSystem);
  inventory.refillGourd();
  hud.updateGourd(inventory);

  bosses.forEach((b) => {
    if (b.bossConfig.isFinalBoss) {
      b.isDead = true;
      b.hp = 0;
      b.root.visible = false;
    } else {
      b.root.visible = true;
      b.reset();
      b.applyNgPlusScaling(ngPlusCycle);
      b.position.y = getTerrainHeight(b.position.x, b.position.z);
    }
  });

  roamingEnemies.forEach((e) => {
    e.respawn();
    e.applyNgPlusScaling(ngPlusCycle);
  });
  factionCrowd.resetAll();

  engagedBoss = null;
  lockedRoamingEnemy = null;
  lockOnCamera.setLockedOn(false);
  world.setPhase(1);
  if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');

  traversal.reset(player);
  mountSystem.reset(player);
  player.position.set(
    SPAWN_TERRACE_POS.x,
    getTerrainHeight(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z),
    SPAWN_TERRACE_POS.z
  );
  player.facingYaw = SPAWN_TERRACE_POS.yaw;
  lockOnCamera.setFreeOrientation(SPAWN_TERRACE_POS.yaw, 0.24);
  player.hp = player.maxHp;
  player.posture = player.maxPosture;

  syncSealAltar();
  audio.playPhaseTransition();
  impactVfx.spawnPerfectDodgeBurst(player.position);
  hud.showBanner(
    `NEW GAME+ ${ngPlusCycle}`,
    'ALL SEALS & CHESTS RESET · ENEMIES EMPOWERED',
    3.4
  );
  autoSave();
}

const blacksmithUI = new BlacksmithUI({
  inventory,
  onLoadoutChange: () => {
    updateWeaponVisuals(inventory.getActiveWeaponId());
    audio.playWeaponSwitch();
    autoSave();
  },
  onUpgrade: (weaponId, newLvl) => {
    audio.playDeflect();
    if (inventory.getActiveWeaponId() === weaponId) {
      updateWeaponVisuals(weaponId);
    }
    hud.showCallout(`FORGED ${WEAPON_CATALOG[weaponId].shortName} +${newLvl}`, 'gold');
    autoSave();
  },
  onArmorChange: (set, slot, wasCrafted) => {
    player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
    if (wasCrafted) {
      audio.playDeflect();
      impactVfx.spawnPerfectDodgeBurst(player.position);
      hud.showCallout(`CRAFTED ${set.shortName} ${slot.toUpperCase()}`, 'gold');
    } else {
      audio.playWeaponSwitch();
      hud.showCallout(`EQUIPPED ${set.shortName}`, 'gold');
    }
    autoSave();
  },
  onGourdUpgrade: (newMax) => {
    audio.playGourdSip();
    hud.updateGourd(inventory);
    hud.showCallout(`INK GOURD · ${newMax} MAX CHARGES`, 'gold');
    autoSave();
  },
  onTalismanChange: () => {
    player.applyTalismanModifiers(inventory);
    audio.playWeaponSwitch();
    autoSave();
  },
  onManualChange: (manual) => {
    audio.playWeaponSwitch();
    hud.updateUltimate(manual, combat.ultimateCooldown);
    hud.showCallout(`SECRET ART EQUIPPED · ${manual.name}`, 'gold');
    autoSave();
  },
  onResetBosses: () => {
    reviveAllWorldBosses();
  },
  onClose: () => {
    input.clearBuffers();
    if (
      appMode === 'playing' &&
      !pauseMenu.isPaused &&
      !skillTreeUI.isOpen &&
      !factionUI.isOpen &&
      !combat.duelEnded
    ) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

const skillTreeUI = new SkillTreeUI({
  progression,
  inventory,
  player,
  onChange: (kind) => {
    player.applyProgression(progression, true);
    hud.updateProgression(progression);
    audio.playWeaponSwitch();
    autoSave();
    if (kind === 'respec') {
      hud.showCallout('CULTIVATION RESPEC COMPLETE', 'gold');
    }
  },
  onClose: () => {
    input.clearBuffers();
    if (
      appMode === 'playing' &&
      !pauseMenu.isPaused &&
      !blacksmithUI.isOpen &&
      !factionUI.isOpen &&
      !combat.duelEnded
    ) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

const factionUI = new FactionUI({
  factionSystem,
  inventory,
  progression,
  onStandingChanged: (factionId, kind) => {
    if (kind === 'pacified') {
      factionCrowd.pacifyFaction(factionId);
      audio.playGourdSip();
    } else {
      audio.playWeaponSwitch();
    }
    world.syncCitadelBarriers(factionSystem);
    autoSave();
  },
  onPurchase: () => {
    audio.playDeflect();
    hud.updatePill(inventory, player.pillBuffs);
    hud.updateGourd(inventory);
    player.applyTalismanModifiers(inventory);
    autoSave();
  },
  onDirectiveClaimed: (reward) => {
    audio.playPerfectDodge();
    triggerQiAbsorption(player.position, 18, 0xf5cf64);
    world.syncCitadelBarriers(factionSystem);
    hud.showBanner(
      'SECT DIRECTIVE COMPLETE',
      `${reward.factionName} · +${reward.standing} STANDING · +${reward.ink} INK · +${reward.stones} STONES · +${reward.xp} XP`,
      3.4
    );
    autoSave();
  },
  onToast: (title, sub, tone) => {
    hud.showCallout(`${title} · ${sub}`, tone || 'gold');
  },
  onClose: () => {
    input.clearBuffers();
    if (
      appMode === 'playing' &&
      !pauseMenu.isPaused &&
      !blacksmithUI.isOpen &&
      !skillTreeUI.isOpen &&
      !worldMapUI.isOpen &&
      !npcUI.isOpen &&
      !combat.duelEnded
    ) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

const worldMapUI = new WorldMapUI({
  onOpenFactions: () => {
    worldMapUI.close();
    input.unlockPointer();
    factionUI.open();
    updatePointerLockPill();
  },
  onFastTravel: (node) => {
    engagedBoss = null;
    lockedRoamingEnemy = null;
    lockOnCamera.setLockedOn(false);
    world.setPhase(1);
    if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');

    traversal.reset(player);
    factionCrowd.resetAll();
    player.position.set(node.x, getTerrainHeight(node.x, node.z), node.z);
    player.hp = player.maxHp;
    player.posture = player.maxPosture;
    inventory.refillGourd();
    hud.updateGourd(inventory);
    audio.playGourdSip();
    impactVfx.spawnHealSwirl(player.position);
    hud.showCallout(`TRAVELED TO ${node.name.toUpperCase()}`, 'gold');
    autoSave();
    if (appMode === 'playing' && !pauseMenu.isPaused && !combat.duelEnded) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
  onClose: () => {
    input.clearBuffers();
    if (
      appMode === 'playing' &&
      !pauseMenu.isPaused &&
      !blacksmithUI.isOpen &&
      !skillTreeUI.isOpen &&
      !npcUI.isOpen &&
      !factionUI.isOpen &&
      !combat.duelEnded
    ) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

const npcUI = new NPCInteractionUI({
  inventory,
  progression,
  onOpenBlacksmith: () => {
    blacksmithUI.open();
    input.unlockPointer();
    updatePointerLockPill();
  },
  onRestInn: (npc) => {
    player.hp = player.maxHp;
    player.posture = player.maxPosture;
    inventory.refillGourd();
    hud.updateGourd(inventory);
    audio.playGourdSip();
    impactVfx.spawnHealSwirl(player.position);
    hud.showCallout(`${npc.name} · RESTED & GOURD REFILLED`, 'gold');
    autoSave();
  },
  onBuyPill: (pillId) => {
    if (!inventory.buyPill(pillId)) return false;
    const def = PILL_CATALOG[pillId];
    audio.playDeflect();
    hud.updatePill(inventory, player.pillBuffs);
    showToast(`ACQUIRED ${def ? def.name : 'PILL'}`);
    autoSave();
    return true;
  },
  onBuyExtra: (good) => {
    if (!inventory.buyMerchantExtra(good)) return false;
    audio.playDeflect();
    showToast(`ACQUIRED ${good.name}`);
    autoSave();
    return true;
  },
  onBuyMount: (mountId) => {
    if (!inventory.buyMount(mountId)) return false;
    const m = MOUNT_CATALOG[mountId];
    audio.playPerfectDodge();
    hud.updateMount(mountSystem, inventory);
    hud.showBanner('MOUNT ACQUIRED', `${m.name} · PRESS [G] TO SUMMON`, 3.0);
    autoSave();
    return true;
  },
  onSelectMount: (mountId) => {
    if (!inventory.selectMount(mountId)) return false;
    audio.playWeaponSwitch();
    hud.updateMount(mountSystem, inventory);
    autoSave();
    return true;
  },
  onAcceptBounty: (bountyDef) => {
    inventory.acceptBounty(bountyDef);
    audio.playWeaponSwitch();
    hud.showCallout(`BOUNTY ACCEPTED · ${bountyDef.title}`, 'gold');
    autoSave();
  },
  onClaimBounty: () => {
    const reward = inventory.claimActiveBounty();
    if (!reward) return;
    progression.addXp(reward.xp);
    audio.playPerfectDodge();
    triggerQiAbsorption(player.position, 16, 0xf5cf64);
    hud.showBanner(
      'BOUNTY COMPLETED',
      `+${reward.ink} INK · +${reward.stones} STONES · +${reward.xp} XP`,
      3.2
    );
    autoSave();
  },
  onClose: () => {
    input.clearBuffers();
    if (
      appMode === 'playing' &&
      !pauseMenu.isPaused &&
      !blacksmithUI.isOpen &&
      !skillTreeUI.isOpen &&
      !worldMapUI.isOpen &&
      !factionUI.isOpen &&
      !combat.duelEnded
    ) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

function handleCyclePill() {
  if (
    appMode !== 'playing' ||
    pauseMenu.isPaused ||
    blacksmithUI.isOpen ||
    skillTreeUI.isOpen ||
    worldMapUI.isOpen ||
    npcUI.isOpen ||
    factionUI.isOpen ||
    combat.duelEnded
  ) {
    return;
  }
  const nextId = inventory.cycleActivePill();
  const def = PILL_CATALOG[nextId];
  audio.playWeaponSwitch();
  hud.updatePill(inventory, player.pillBuffs);
  if (def) {
    hud.showCallout(`PILL: ${def.shortName} (×${inventory.getPillCount(nextId)})`, 'gold');
  }
}

function handleConsumePill() {
  if (
    appMode !== 'playing' ||
    pauseMenu.isPaused ||
    blacksmithUI.isOpen ||
    skillTreeUI.isOpen ||
    worldMapUI.isOpen ||
    npcUI.isOpen ||
    factionUI.isOpen ||
    combat.duelEnded ||
    player.isDead
  ) {
    return;
  }
  const activeId = inventory.state.activePillId || 'juqiDan';
  const def = inventory.consumeActivePill();
  if (!def) {
    const curDef = PILL_CATALOG[activeId];
    hud.showCallout(`${curDef ? curDef.shortName : 'PILL'} EMPTY · VISIT ALCHEMIST`, 'crimson');
    return;
  }

  audio.playGourdSip();
  audio.playQiAbsorb();
  impactVfx.spawnHealSwirl(player.position);
  if (player.triggerQiPulse) {
    player.triggerQiPulse(1.0, parseInt(def.color.replace('#', '0x'), 16));
  }

  if (def.id === 'juqiDan') {
    const hpAdd = Math.round(player.maxHp * 0.45);
    const posAdd = Math.round(player.maxPosture * 0.6);
    player.hp = Math.min(player.maxHp, player.hp + hpAdd);
    player.posture = Math.min(player.maxPosture, player.posture + posAdd);
    hud.showCallout(`JUQI DAN · +${hpAdd} HP · +${posAdd} SHA-CHI`, 'gold');
  } else if (def.id === 'cuitiDan') {
    player.pillBuffs.cuiti = def.duration || 35;
    hud.showCallout('CUI-TI DAN · IRON BODY +30% DEF (35S)', 'gold');
  } else if (def.id === 'xueshaDan') {
    player.pillBuffs.xuesha = def.duration || 30;
    hud.showCallout('XUE-SHA DAN · CRIMSON FURY +35% ATK (30S)', 'crimson');
  } else if (def.id === 'qingfengDan') {
    player.pillBuffs.qingfeng = def.duration || 40;
    player._recalculateDerivedStats(false);
    hud.showCallout('QINGFENG DAN · GALE QINGGONG +30% SPD (40S)', 'blue');
  } else if (def.id === 'jiutianSui') {
    progression.state.attributePoints += 1;
    player.applyTalismanModifiers(inventory);
    player.hp = Math.min(player.maxHp, player.hp + 25);
    hud.updateProgression(progression);
    hud.showBanner(
      'NINE-HEAVENS MARROW BREAKTHROUGH',
      '+1 PERMANENT ATTRIBUTE POINT · +25 MAX HP',
      3.4
    );
  }

  hud.updatePill(inventory, player.pillBuffs);
  questSystem.completeObjective('use_pill');
  if (questLogUI) questLogUI.updateTracker(player.position);
  autoSave();
}

function handleToggleMount() {
  if (
    appMode !== 'playing' ||
    pauseMenu.isPaused ||
    blacksmithUI.isOpen ||
    skillTreeUI.isOpen ||
    worldMapUI.isOpen ||
    npcUI.isOpen ||
    factionUI.isOpen ||
    combat.duelEnded ||
    player.isDead
  ) {
    return;
  }
  if (isSparringDojo) {
    hud.showCallout('MOUNTS DISABLED IN SPARRING DOJO', 'neutral');
    return;
  }
  if (mountSystem.isMounted) {
    mountSystem.dismount(player);
    hud.updateMount(mountSystem, inventory);
    hud.showCallout('MOUNT DISMISSED', 'neutral');
    return;
  }
  if (traversal.isClimbing) {
    hud.showCallout('CANNOT SUMMON MOUNT WHILE CLIMBING', 'crimson');
    return;
  }
  const activeId = inventory.state.activeMountId;
  if (!activeId || !MOUNT_CATALOG[activeId]) {
    hud.showCallout('VISIT A VILLAGE STABLEMASTER TO ACQUIRE A MOUNT', 'gold');
    return;
  }
  const cfg = MOUNT_CATALOG[activeId];
  if (traversal.isSwimming && !cfg.waterSkim) {
    hud.showCallout(`${cfg.shortName} REQUIRES DRY LAND`, 'crimson');
    return;
  }
  if (traversal.isSwimming) {
    traversal.reset(player);
  }
  if (mountSystem.summon(activeId, player)) {
    hud.updateMount(mountSystem, inventory);
    hud.showCallout(`MOUNTED · ${cfg.name}`, 'gold');
  }
}

const wmNgPlusBtn = document.getElementById('wm-ngplus-btn');
if (wmNgPlusBtn) {
  wmNgPlusBtn.addEventListener('click', () => {
    if (!sovereignDefeated) return;
    worldMapUI.close();
    worldMapUI.triggerDissolve(() => ascendNewGamePlus());
  });
}

function applyQuality(mode) {
  qualityMode = mode;
  const isPerf = mode === 'performance';
  renderer.setPixelRatio(isPerf ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !isPerf;
  world.setQuality(mode);
}

function isAnyOverlayOpen() {
  return Boolean(
    pauseMenu.isPaused ||
      blacksmithUI.isOpen ||
      skillTreeUI.isOpen ||
      worldMapUI.isOpen ||
      npcUI.isOpen ||
      factionUI.isOpen ||
      (questLogUI && questLogUI.isOpen) ||
      (photoModeUI && photoModeUI.isOpen)
  );
}

function updatePointerLockPill() {
  if (!pointerLockPill) return;
  const shouldShow =
    appMode === 'playing' &&
    !isAnyOverlayOpen() &&
    !bossIntroState &&
    !combat.duelEnded &&
    !input.isPointerLocked();
  pointerLockPill.classList.toggle('hidden', !shouldShow);
}

function startBossIntroSweep(bossFighter) {
  if (!bossFighter || !bossFighter.bossConfig) return;
  const cfg = bossFighter.bossConfig;
  questSystem.markBossIntroSeen(bossFighter.bossId);
  bossIntroState = { boss: bossFighter, timer: 2.4, duration: 2.4 };
  if (bossIntroSeal) bossIntroSeal.textContent = cfg.seal || '武';
  if (bossIntroFaction) bossIntroFaction.textContent = cfg.factionLabel || 'MURIM OVERLORD';
  if (bossIntroName) bossIntroName.textContent = cfg.name || cfg.shortName;
  if (bossIntroEpithet) bossIntroEpithet.textContent = cfg.arenaName || 'Sacred Duel Grounds';
  if (bossIntroOverlay) {
    bossIntroOverlay.classList.remove('hidden');
    bossIntroOverlay.classList.add('visible');
  }
  hud.setVisible(false);
  minimap.setVisible(false);
  if (questLogUI) questLogUI.setTrackerVisible(false);
  audio.playPhaseTransition();
  autoSave();
}

function skipBossIntro() {
  if (!bossIntroState) return;
  const b = bossIntroState.boss;
  bossIntroState = null;
  if (bossIntroOverlay) {
    bossIntroOverlay.classList.remove('visible');
    bossIntroOverlay.classList.add('hidden');
  }
  hud.setVisible(true);
  minimap.setVisible(true);
  if (questLogUI) questLogUI.setTrackerVisible(!isSparringDojo);
  if (b && !b.isDead && hud.bossHud) {
    hud.bossHud.classList.remove('hud-hidden');
  }
  const toBossYaw = b
    ? Math.atan2(b.position.x - player.position.x, b.position.z - player.position.z)
    : player.facingYaw;
  lockOnCamera.setFreeOrientation(toBossYaw, 0.22);
  input.clearBuffers();
  updatePointerLockPill();
}

if (bossIntroOverlay) {
  bossIntroOverlay.addEventListener('click', () => skipBossIntro());
}

// Engage a specific boss cleanly (Free Camera stays default unless player explicitly toggles Hard Lock-On!)
function engageBoss(bossFighter, { autoLockCamera = false } = {}) {
  if (!bossFighter || bossFighter.isDead) return;
  lockedRoamingEnemy = null;
  engagedBoss = bossFighter;
  activeBoss = bossFighter;
  combat.setActiveBoss(bossFighter);
  hud.setBossMeta(bossFighter.bossConfig);
  hud.setBossPhase(bossFighter.phase);
  if (hud.bossHud) hud.bossHud.classList.remove('hud-hidden');
  if (autoLockCamera) {
    lockOnCamera.setLockedOn(true);
  }
  world.setPhase(bossFighter.phase);
  flowMedia.setPhase(bossFighter.phase);

  // M25: First-encounter skippable Boss Intro Camera Sweep + Calligraphy Title Card!
  if (!isSparringDojo && !questSystem.hasSeenBossIntro(bossFighter.bossId)) {
    startBossIntroSweep(bossFighter);
  }
}

// Disengage & leash boss smoothly back to its landmark post with full HP/Phase 1
function disengageCurrentBoss() {
  if (!engagedBoss) return;
  const b = engagedBoss;
  engagedBoss = null;
  if (!b.isDead) {
    b.reset();
    b.position.y = getTerrainHeight(b.position.x, b.position.z);
  }
  lockOnCamera.setLockedOn(false);
  world.setPhase(1);
  flowMedia.setPhase(1);
  if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');
}

// M14: Orbiting Qi Energy Absorption feedback (non-blocking hand-draw pulse + spiraling motes!)
function triggerQiAbsorption(sourcePos, count = 12, colorHex = 0x52e8a8) {
  impactVfx.spawnQiAbsorption(sourcePos || player.position, player.position, count, colorHex);
  player.triggerQiGather(0.65, colorHex);
  audio.playQiAbsorb();
}

function clearDojoRoamingEnemy() {
  if (dojoRoamingEnemy) {
    scene.remove(dojoRoamingEnemy.root);
    dojoRoamingEnemy = null;
  }
}

// Peaceful Pre-Fight Dojo Arena Diorama Staging (updates live 3D background before combat begins!)
function stageDojoPreview(cfg) {
  dojoMode = cfg.mode || 'duel';
  dojoOpponentKind = cfg.opponentKind || 'boss';
  const arena = dojoLobby.getArenaDef();
  dojoArenaCenter = { x: arena.x, z: arena.z };

  isSparringDojo = true;
  combat.isOpenWorld = false;
  combat.isPassiveDummy = true;
  lockedRoamingEnemy = null;
  setRoamingVisible(false);
  setVillageNpcsVisible(false);
  factionCrowd.setVisible(false);
  clearDojoRoamingEnemy();
  inventory.refillGourd();
  hud.updateGourd(inventory);

  // Equip selected Murim weapon or Barehanded mode immediately so player previews stance live
  if (cfg.weaponId) {
    inventory.setDirectWeaponForDojo(cfg.weaponId);
    updateWeaponVisuals(cfg.weaponId);
  }

  traversal.reset(player);
  player.reset();
  player.applyCustomization(characterCreator.config);
  player.applyProgression(progression, false);
  player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
  player.applyTalismanModifiers(inventory);
  const px = arena.x - 0.6;
  const pz = arena.z + 3.6;
  player.position.set(px, getTerrainHeight(px, pz), pz);
  player.facingYaw = Math.PI - 0.16;

  const ox = arena.x + 0.6;
  const oz = arena.z - 3.6;
  const oy = getTerrainHeight(ox, oz);

  if (dojoOpponentKind === 'boss') {
    const target = bosses.find((b) => b.bossId === cfg.opponentId) || bosses[0];
    bosses.forEach((b) => {
      b.root.visible = b === target;
      if (b !== target) {
        b.attack = null;
      }
    });
    target.reset();
    target.position.set(ox, oy, oz);
    target.facingYaw = 0;
    activeBoss = target;
    engagedBoss = null;
    combat.setActiveBoss(target);
  } else {
    bosses.forEach((b) => {
      b.root.visible = false;
      b.attack = null;
    });
    engagedBoss = null;
    dojoRoamingEnemy = new RoamingEnemy({
      id: `dojo_${cfg.opponentId}`,
      archetype: cfg.opponentId,
      x: ox,
      z: oz,
    });
    dojoRoamingEnemy.facingYaw = 0;
    dojoRoamingEnemy.root.rotation.y = 0;
    scene.add(dojoRoamingEnemy.root);
  }

  combat.reset();
  bossTrail.clear();
  bossOffhandTrail.clear();
  playerTrail.clear();
  playerOffhandTrail.clear();

  // Immediately lock the Dojo Boss-Showcase Camera onto BOTH player & selected opponent!
  const showcaseOppPos =
    dojoOpponentKind === 'boss' && activeBoss && activeBoss.root.visible
      ? activeBoss.position
      : dojoRoamingEnemy
        ? dojoRoamingEnemy.position
        : player.position;
  lockOnCamera.setDojoShowcaseView(FIXED_DT, player.position, showcaseOppPos, true);
}

let dojoLobby = null;
function openDojoLobby() {
  pauseMenu.close();
  blacksmithUI.close();
  skillTreeUI.close();
  worldMapUI.close();
  npcUI.close();
  factionUI.close();
  if (questLogUI) questLogUI.close();
  if (photoModeUI) photoModeUI.close();
  if (bossIntroState) skipBossIntro();
  mountSystem.reset(player);
  endScreen.hide();
  input.unlockPointer();
  hud.setVisible(false);
  minimap.setVisible(false);
  if (questLogUI) questLogUI.setTrackerVisible(false);
  if (dojoSelector) dojoSelector.classList.add('hidden');
  appMode = 'dojoLobby';
  isSparringDojo = true;
  if (dojoLobby) {
    dojoLobby.open(inventory.getActiveWeaponId());
  }
  updatePointerLockPill();
}

dojoLobby = new DojoLobbyUI({
  onConfigChange: (cfg) => {
    stageDojoPreview(cfg);
  },
  onStart: (cfg) => {
    audio.unlock();
    stageDojoPreview(cfg);
    combat.isPassiveDummy = cfg.mode === 'dummy';
    appMode = 'playing';
    pauseMenu.setDojoModeVisible(true);

    if (cfg.opponentKind === 'boss') {
      engageBoss(activeBoss);
    } else {
      engagedBoss = null;
      if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');
    }

    if (cfg.mode === 'tutorial') {
      dojoLobby.startTutorialHud();
      hud.showCallout('GUIDED MARTIAL TUTORIAL · BEGIN', 'gold');
    } else if (cfg.mode === 'dummy') {
      dojoLobby.hideTutorialHud();
      hud.showCallout('PASSIVE PRACTICE DUMMY · FREE TRAINING', 'blue');
    } else {
      dojoLobby.hideTutorialHud();
      const label =
        cfg.opponentKind === 'boss'
          ? activeBoss.bossConfig.shortName
          : dojoRoamingEnemy
            ? dojoRoamingEnemy.name
            : 'WARRIOR';
      hud.showCallout(`SPARRING DUEL · ${label}`, 'crimson');
    }

    flowMedia.startTheme();
    hud.setVisible(true);
    if (cfg.opponentKind !== 'boss' && hud.bossHud) {
      hud.bossHud.classList.add('hud-hidden');
    }
    minimap.setVisible(true);
    lockOnCamera.setLockedOn(false);
    lockOnCamera.initialized = false;
    const focusTargetPos =
      cfg.opponentKind === 'boss'
        ? activeBoss.position
        : dojoRoamingEnemy
          ? dojoRoamingEnemy.position
          : player.position;
    lockOnCamera.update(FIXED_DT, player.position, focusTargetPos);
    input.clearBuffers();
    input.lockPointer();
    updatePointerLockPill();
  },
  onReturnTitle: () => {
    returnToTitle();
  },
  onReconfigure: () => {
    openDojoLobby();
  },
});

// Legacy Sparring Dojo Boss Switcher (kept compatible if triggered)
function selectDojoBoss(bossId) {
  dojoLobby.config.opponentId = bossId;
  dojoLobby.config.opponentKind = 'boss';
  dojoLobby.config.mode = 'duel';
  stageDojoPreview(dojoLobby.config);
  combat.isPassiveDummy = false;
  engageBoss(activeBoss);
}

if (dojoSelector) {
  dojoSelector.querySelectorAll('[data-dojo-boss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectDojoBoss(btn.getAttribute('data-dojo-boss'));
      input.lockPointer();
    });
  });
}

// Character Creator
const characterCreator = new CharacterCreator({
  onChange: (cfg) => {
    player.applyCustomization(cfg);
    player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
    player.applyProgression(progression, true);
    updateWeaponVisuals(inventory.getActiveWeaponId());
    autoSave();
  },
  onClose: () => {
    autoSave();
    appMode = 'title';
    titleScreen.show();
  },
});

function loadActiveSaveSlot() {
  saveHydrated = false;
  const slotData = saveManager.readSlot(saveManager.activeSlot);

  characterCreator.loadConfig(slotData ? slotData.character : null, false);
  progression.loadState(slotData ? slotData.progression : null);
  inventory.loadState(slotData ? slotData.inventory : null);
  factionSystem.loadState(slotData ? slotData.factions : null);
  questSystem.loadState(slotData ? slotData.quests : null);
  questSystem.clearActiveEvent(scene);
  factionCrowd.resetAll(true);
  world.syncChestsFromInventory(inventory);
  world.syncCitadelBarriers(factionSystem);

  slainBossIds.clear();
  if (slotData && Array.isArray(slotData.slainBossIds)) {
    slotData.slainBossIds.forEach((id) => slainBossIds.add(id));
  }
  ngPlusCycle = Math.max(0, Number(slotData?.ngPlusCycle) || 0);
  sovereignDefeated = Boolean(slotData?.sovereignDefeated);
  killCounts =
    slotData && slotData.killCounts && typeof slotData.killCounts === 'object'
      ? { ...slotData.killCounts }
      : {};
  saveSlainSet(slainBossIds);

  bosses.forEach((b) => {
    if (b.bossConfig.isFinalBoss || slainBossIds.has(b.bossId)) {
      b.isDead = true;
      b.hp = 0;
      b.root.visible = false;
    } else {
      b.root.visible = true;
      b.reset();
      b.applyNgPlusScaling(ngPlusCycle);
      b.position.y = getTerrainHeight(b.position.x, b.position.z);
    }
  });

  roamingEnemies.forEach((e) => {
    e.respawn();
    e.applyNgPlusScaling(ngPlusCycle);
  });
  factionCrowd.resetAll();

  syncSealAltar();

  player.applyCustomization(characterCreator.config);
  player.applyProgression(progression, false);
  player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
  player.applyTalismanModifiers(inventory);
  updateWeaponVisuals(inventory.getActiveWeaponId());
  hud.updateProgression(progression);
  hud.updateGourd(inventory);
  hud.updatePill(inventory, player.pillBuffs);
  hud.updateMount(mountSystem, inventory);
  hud.updateUltimate(inventory.getEquippedManual(), 0);
  if (questLogUI) questLogUI.updateTracker(player.position);
  saveHydrated = true;
}

// Title Screen
const titleScreen = new TitleScreen({
  saveManager,
  onToggleFullscreen: () => toggleFullscreen(),
  onSelectSlot: (slotNum) => {
    saveManager.setActiveSlot(slotNum);
    loadActiveSaveSlot();
    showToast(`ACTIVE SAVE · SLOT ${slotNum}`);
  },
  onDeleteSlot: (slotNum) => {
    saveManager.deleteSlot(slotNum);
    if (saveManager.activeSlot === slotNum) {
      loadActiveSaveSlot();
    }
    showToast(`CLEARED SAVE SLOT ${slotNum}`);
  },
  onImportSlot: (slotNum, rawJson) => {
    const ok = saveManager.importSlotJson(slotNum, rawJson);
    if (ok) {
      saveManager.setActiveSlot(slotNum);
      loadActiveSaveSlot();
      showToast(`IMPORTED SAVE INTO SLOT ${slotNum}`);
    } else {
      showToast('INVALID SAVE JSON FILE');
    }
  },
  onEnterDuel: () => {
    audio.unlock();
    input.clearBuffers();
    input.lockPointer();
    isSparringDojo = false;
    combat.isOpenWorld = true;
    combat.isPassiveDummy = false;
    clearDojoRoamingEnemy();
    dojoLobby.close();
    dojoLobby.hideTutorialHud();
    pauseMenu.setDojoModeVisible(false);
    setRoamingVisible(true);
    setVillageNpcsVisible(true);
    factionCrowd.setVisible(true);
    hud.updateGourd(inventory);
    hud.updatePill(inventory, player.pillBuffs);
    hud.updateMount(mountSystem, inventory);
    if (dojoSelector) dojoSelector.classList.add('hidden');
    appMode = 'intro';
    hud.setVisible(false);
    minimap.setVisible(false);
    flowMedia.startIntro(() => {
      appMode = 'playing';
      player.position.set(
        SPAWN_TERRACE_POS.x,
        getTerrainHeight(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z),
        SPAWN_TERRACE_POS.z
      );
      player.facingYaw = SPAWN_TERRACE_POS.yaw;
      lockOnCamera.setLockedOn(false);
      lockOnCamera.setFreeOrientation(SPAWN_TERRACE_POS.yaw, 0.24);
      lockOnCamera.update(FIXED_DT, player.position, activeBoss.position);
      hud.setVisible(true);
      minimap.setVisible(true);
      if (questLogUI) {
        questLogUI.updateTracker(player.position);
        questLogUI.setTrackerVisible(true);
      }
      if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');
      hud.showBanner(
        'AWAKENED IN RUIN · BAMBOO FOOTHILLS',
        'MEMORIES FRAGMENTED, MARTIAL INSTINCT UNBROKEN · LEFT FORK: VILLAGE · RIGHT FORK: LAKE & SHRINE',
        4.2
      );
      updatePointerLockPill();
    });
  },
  onEnterSparring: () => {
    // M14: Enter peaceful Pre-Fight Dojo Staging Lobby instead of starting combat immediately!
    audio.unlock();
    openDojoLobby();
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
pauseMenu = new PauseMenu({
  onToggleFullscreen: () => toggleFullscreen(),
  onResume: () => {
    pauseMenu.close();
    input.clearBuffers();
    input.lockPointer();
    updatePointerLockPill();
  },
  onReconfigureDojo: () => {
    openDojoLobby();
  },
  onOpenSkillTree: () => {
    pauseMenu.close();
    skillTreeUI.open();
    input.unlockPointer();
    updatePointerLockPill();
  },
  onOpenFactions: () => {
    pauseMenu.close();
    factionUI.open();
    input.unlockPointer();
    updatePointerLockPill();
  },
  onOpenQuests: () => {
    pauseMenu.close();
    if (questLogUI) questLogUI.open();
    input.unlockPointer();
    updatePointerLockPill();
  },
  onOpenPhotoMode: () => {
    pauseMenu.close();
    if (photoModeUI) {
      photoModeUI.open({
        initialYaw: lockOnCamera.freeYaw,
        initialTod: atmosphere.timeOfDay,
      });
    }
    input.unlockPointer();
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
    flowMedia.setMuted(Boolean(s.muted));
    if (audio.muted !== Boolean(s.muted)) {
      audio.toggleMute();
    }
    if (s.pinnedTrack) {
      flowMedia.setPinnedTrack(s.pinnedTrack);
    }
    if (s.timeOfDayMode) {
      atmosphere.setMode(s.timeOfDayMode);
    }
    applyQuality(s.quality);
    setInkOutlinesEnabled(scene, s.style === 'sumie');
  },
  onTrackSelect: (trackId) => {
    flowMedia.setPinnedTrack(trackId);
  },
  onTimeOfDaySelect: (mode) => {
    atmosphere.setMode(mode);
  },
  onToggleMute: (muted) => {
    audio.unlock();
    if (audio.muted !== muted) audio.toggleMute();
    flowMedia.setMuted(muted);
  },
});
pauseMenu.populateTrackOptions(flowMedia.getJukeboxGroups());

// Combat System
const combat = new CombatSystem({
  player,
  boss: activeBoss,
  inventory,
  progression,
  audio,
  impactVfx,
  camera: lockOnCamera,
  onCallout: (text, tone) => hud.showCallout(text, tone),
  onDamageNumber: (amount, worldPos, style) =>
    hud.spawnFloatingDamage(amount, worldPos, lockOnCamera.camera, style),
  onWeaponChange: updateWeaponVisuals,
  onSwitchStrike: () => hud.flashSwitchStrike(),
  onPhase2: (b) => {
    world.setPhase(b.bossId === 'heavenly-demon' ? 3 : 2);
    flowMedia.setPhase(2);
    hud.showPhase2Banner(b.bossConfig);
  },
  onPhase3: (b) => {
    world.setPhase(3);
    flowMedia.setPhase(2);
    hud.showPhase3Banner(b.bossConfig);
  },
  onBossDefeated: (b) => {
    killCounts[b.bossId] = (killCounts[b.bossId] || 0) + 1;
    engagedBoss = null;
    lockOnCamera.setLockedOn(false);
    world.setPhase(1);
    flowMedia.setPhase(1);
    if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');

    if (b.bossId === 'sovereign') {
      sovereignDefeated = true;
      b.root.visible = false;
      const ngMult = 1 + ngPlusCycle * 0.35;
      const xpGain = Math.round(600 * ngMult * (inventory.hasTalisman('mirageVeilFang') ? 1.25 : 1));
      const inkGain = inventory.awardSpiritInk(Math.round(1000 * ngMult), true);
      progression.state.skillPoints += 2;
      progression.addXp(xpGain);
      syncSealAltar();
      hud.showBanner(
        'SOVEREIGN VANQUISHED',
        `+${xpGain} XP · +${inkGain} INK · +2 SKILL SCROLLS · NEW GAME+ UNLOCKED AT SHRINE`,
        4.4
      );
      autoSave();
      return;
    }

    slainBossIds.add(b.bossId);
    saveSlainSet(slainBossIds);
    triggerQiAbsorption(b.position, 22, 0xf5cf64);
    const loot = inventory.awardBossKill(b.bossId);
    const progGain = progression.awardBossDefeat(b.bossId);
    let totalXp = progGain.xpGain;
    if (inventory.hasTalisman('mirageVeilFang')) {
      const bonusXp = Math.round(progGain.xpGain * 0.25);
      progression.addXp(bonusXp);
      totalXp += bonusXp;
    }

    syncSealAltar();
    const regionalLeft = REGIONAL_BOSS_IDS.filter((id) => !slainBossIds.has(id)).length;
    const scrollTxt = progGain.skillScroll ? ' · +1 SKILL SCROLL' : '';
    const talismanTxt = loot.talisman ? ` · TALISMAN: ${loot.talisman.name}` : '';
    const dewTxt = loot.dew ? ` · +${loot.dew} GOURD DEW` : '';
    hud.showBanner(
      'BOSS VANQUISHED',
      `+${totalXp} XP${scrollTxt}${talismanTxt}${dewTxt} · +${loot.stones} STONES · +${loot.ink} INK · ${regionalLeft > 0 ? `${regionalLeft} SEALS LEFT` : 'FINAL SEAL BROKEN!'}`,
      3.8
    );
    autoSave();
  },
  onDuelEnd: (outcome, stats) => {
    input.unlockPointer();
    endScreen.show(outcome, stats);
    updatePointerLockPill();
  },
});

combat.onCombatEvent = (evt) => {
  try {
    if (evt === 'attack' || evt === 'deflect') {
      questSystem?.completeObjective?.('martial_basics');
    }
  } catch {
    // Never allow quest tracking to interrupt live combat events
  }
  if (!dojoLobby || !dojoLobby.tutorialActive) return;
  if (evt === 'attack') dojoLobby.markTutorialStep('attack');
  else if (evt === 'deflect') dojoLobby.markTutorialStep('deflect');
  else if (evt === 'ghoststep') dojoLobby.markTutorialStep('ghoststep');
  else if (evt === 'weaponSwitch' || evt === 'barehanded') dojoLobby.markTutorialStep('switch');
};

// M25: Regressor Chronicle Quest Log UI ([J])
questLogUI = new QuestLogUI({
  questSystem,
  inventory,
  factionSystem,
  onClose: () => {
    input.clearBuffers();
    if (appMode === 'playing' && !isAnyOverlayOpen() && !combat.duelEnded) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
});

// M25: Sumi-e Photo Mode UI ([P])
let savedPhotoFov = 50;
photoModeUI = new PhotoModeUI({
  canvas,
  onOpen: () => {
    savedPhotoFov = lockOnCamera.camera.fov;
    input.unlockPointer();
    hud.setVisible(false);
    minimap.setVisible(false);
    if (questLogUI) questLogUI.setTrackerVisible(false);
    if (interactPrompt) interactPrompt.classList.add('hidden');
    updatePointerLockPill();
  },
  onClose: () => {
    lockOnCamera.camera.fov = savedPhotoFov;
    lockOnCamera.camera.updateProjectionMatrix();
    hud.setVisible(true);
    minimap.setVisible(true);
    if (!engagedBoss && hud.bossHud) hud.bossHud.classList.add('hud-hidden');
    if (questLogUI) questLogUI.setTrackerVisible(!isSparringDojo);
    input.clearBuffers();
    if (appMode === 'playing' && !isAnyOverlayOpen() && !combat.duelEnded) {
      input.lockPointer();
    }
    updatePointerLockPill();
  },
  onCapture: () => {
    if (qualityMode === 'performance' || !composer) {
      renderer.render(scene, lockOnCamera.camera);
    } else {
      composer.render();
    }
  },
  onTimeChange: (mode, val) => {
    atmosphere.setMode(mode);
    if (mode === 'manual') atmosphere.setTimeOfDay(val);
  },
});

function toggleQuestLog() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded || bossIntroState) return;
  if (photoModeUI.isOpen) photoModeUI.close();
  if (blacksmithUI.isOpen) blacksmithUI.close();
  if (skillTreeUI.isOpen) skillTreeUI.close();
  if (worldMapUI.isOpen) worldMapUI.close();
  if (npcUI.isOpen) npcUI.close();
  if (factionUI.isOpen) factionUI.close();
  const nowOpen = questLogUI.toggle();
  if (nowOpen) input.unlockPointer();
  else input.lockPointer();
  updatePointerLockPill();
}

function togglePhotoMode() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded || bossIntroState) return;
  if (blacksmithUI.isOpen) blacksmithUI.close();
  if (skillTreeUI.isOpen) skillTreeUI.close();
  if (worldMapUI.isOpen) worldMapUI.close();
  if (npcUI.isOpen) npcUI.close();
  if (factionUI.isOpen) factionUI.close();
  if (questLogUI.isOpen) questLogUI.close();
  photoModeUI.toggle({
    initialYaw: lockOnCamera.freeYaw,
    initialTod: atmosphere.timeOfDay,
  });
}

// Utility toggles
let showStats = false;
function toggleStats() {
  showStats = !showStats;
  statsOverlay.classList.toggle('hidden', !showStats);
}

function toggleMute() {
  audio.unlock();
  const muted = audio.toggleMute();
  flowMedia.setMuted(muted);
  pauseMenu.setMutedState(muted);
  if (appMode === 'playing') {
    hud.showCallout(muted ? 'AUDIO MUTED' : 'AUDIO ON', 'neutral');
  } else {
    showToast(muted ? 'AUDIO MUTED' : 'AUDIO UNMUTED');
  }
}

function toggleArmory() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded) return;
  if (skillTreeUI.isOpen) skillTreeUI.close();
  if (npcUI.isOpen) npcUI.close();
  if (factionUI.isOpen) factionUI.close();
  const nowOpen = blacksmithUI.toggle();
  if (nowOpen) input.unlockPointer();
  else input.lockPointer();
  updatePointerLockPill();
}

function toggleSkillTree() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded) return;
  if (blacksmithUI.isOpen) blacksmithUI.close();
  if (npcUI.isOpen) npcUI.close();
  if (factionUI.isOpen) factionUI.close();
  const nowOpen = skillTreeUI.toggle();
  if (nowOpen) input.unlockPointer();
  else input.lockPointer();
  updatePointerLockPill();
}

function toggleWorldMap() {
  if (appMode !== 'playing' || pauseMenu.isPaused || combat.duelEnded) return;
  if (blacksmithUI.isOpen) blacksmithUI.close();
  if (skillTreeUI.isOpen) skillTreeUI.close();
  if (npcUI.isOpen) npcUI.close();
  if (factionUI.isOpen) factionUI.close();
  if (worldMapUI.isOpen) {
    worldMapUI.close();
  } else {
    input.unlockPointer();
    worldMapUI.open({
      playerPos: player.position,
      playerYaw: player.facingYaw,
      bosses,
      chests: world.chests,
      roamingEnemies: isSparringDojo ? [] : roamingEnemies,
      slainBossIds,
      sovereignDefeated,
      ngPlusCycle,
      inventory,
      killCounts,
      activeEvent: questSystem.activeEvent,
      inBossCombat: Boolean(engagedBoss && !engagedBoss.isDead),
    });
    updatePointerLockPill();
  }
}

function togglePause() {
  if (bossIntroState) {
    skipBossIntro();
    return;
  }
  if (photoModeUI && photoModeUI.isOpen) {
    photoModeUI.close();
    return;
  }
  if (questLogUI && questLogUI.isOpen) {
    questLogUI.close();
    return;
  }
  if (appMode === 'creator') {
    characterCreator.close();
    return;
  }
  if (appMode === 'dojoLobby') {
    returnToTitle();
    return;
  }
  if (factionUI.isOpen) {
    factionUI.close();
    return;
  }
  if (npcUI.isOpen) {
    npcUI.close();
    return;
  }
  if (worldMapUI.isOpen) {
    worldMapUI.close();
    return;
  }
  if (skillTreeUI.isOpen) {
    skillTreeUI.close();
    return;
  }
  if (blacksmithUI.isOpen) {
    blacksmithUI.close();
    return;
  }
  if (appMode !== 'playing' || combat.duelEnded) return;
  const nowPaused = pauseMenu.toggle();
  if (nowPaused) input.unlockPointer();
  else input.lockPointer();
  updatePointerLockPill();
}

function toggleLockOn() {
  if (appMode !== 'playing' || pauseMenu.isPaused) return;
  if (!lockOnCamera.isLockedOn) {
    // Find nearest living boss or roaming enemy within lock-on range
    let nearestBoss = null;
    let bestBossDist = 30;
    for (const b of bosses) {
      if (b.isDead || !b.root.visible) continue;
      const d = player.position.distanceTo(b.position);
      if (d < bestBossDist) {
        bestBossDist = d;
        nearestBoss = b;
      }
    }

    let nearestRoaming = null;
    let bestRoamingDist = 24;
    if (!isSparringDojo) {
      const lockCandidates = [
        ...roamingEnemies,
        ...factionCrowd.getAllLiveFighters(),
        ...questSystem.getActiveEventEnemies(),
      ];
      for (const e of lockCandidates) {
        if (e.isDead || !e.root.visible) continue;
        const d = player.position.distanceTo(e.position);
        if (d < bestRoamingDist) {
          bestRoamingDist = d;
          nearestRoaming = e;
        }
      }
    }

    if (nearestBoss && (!nearestRoaming || bestBossDist <= bestRoamingDist + 4)) {
      engageBoss(nearestBoss, { autoLockCamera: true });
      showToast(`LOCKED ON · ${nearestBoss.bossConfig.shortName}`);
    } else if (nearestRoaming) {
      lockedRoamingEnemy = nearestRoaming;
      lockOnCamera.setLockedOn(true);
      showToast(`LOCKED ON · ${nearestRoaming.name}`);
    }
  } else {
    lockedRoamingEnemy = null;
    lockOnCamera.setLockedOn(false);
    showToast('FREE EXPLORATION CAMERA');
  }
}

function handleInteract() {
  if (
    appMode !== 'playing' ||
    pauseMenu.isPaused ||
    blacksmithUI.isOpen ||
    skillTreeUI.isOpen ||
    worldMapUI.isOpen ||
    npcUI.isOpen ||
    factionUI.isOpen ||
    combat.duelEnded
  ) {
    return;
  }

  // 1. Execute staggered Boss if within range
  if (
    engagedBoss &&
    engagedBoss.isStaggered &&
    !engagedBoss.isDead &&
    player.position.distanceTo(engagedBoss.position) <= 3.6
  ) {
    input.lightBuffer = 0.24;
    return;
  }

  // 2. Open nearest closed Treasure Chest
  const chest = world.getNearestClosedChest(player.position, 3.2);
  if (chest) {
    const loot = inventory.openChest(chest.def);
    if (loot) {
      world.markChestOpened(chest.def.id);
      impactVfx.spawnPerfectDodgeBurst(chest.root.position);
      triggerQiAbsorption(chest.root.position, 14, 0xf5cf64);
      audio.playPerfectDodge();
      audio.playWeaponSwitch();

      const parts = [];
      if (loot.weaponName) parts.push(`UNLOCKED ${loot.weaponName}`);
      if (loot.blueprintNote) parts.push(`BLUEPRINT: ${loot.blueprintNote}`);
      if (loot.manualName) parts.push(`SECRET ART [R]: ${loot.manualName}`);
      if (loot.elixir) parts.push('+1 NINE-HEAVENS MARROW ELIXIR');
      if (loot.dew) parts.push(`+${loot.dew} GOURD DEW`);
      if (loot.stones) parts.push(`+${loot.stones} FORGING STONES`);
      if (loot.ink) parts.push(`+${loot.ink} SPIRIT INK`);
      parts.push('+85 XP');
      if (loot.blueprintNote || loot.weaponName) {
        updateWeaponVisuals(inventory.getActiveWeaponId());
      }
      if (loot.manualName) {
        hud.updateUltimate(inventory.getEquippedManual(), combat.ultimateCooldown);
      }
      if (loot.elixir) {
        hud.updatePill(inventory, player.pillBuffs);
      }
      if (loot.lootItems && loot.lootItems.length > 0) {
        showLootToastCards(chest.def.name, chest.def.tier || 1, [
          ...loot.lootItems,
          { category: 'material', id: 'xp', name: 'CULTIVATION XP', sub: 'DISCOVERY', qty: 85, tier: 2 },
        ]);
      }
      hud.showBanner(
        loot.manualName
          ? 'SECRET MARTIAL MANUAL DISCOVERED'
          : loot.blueprintNote
            ? 'REALM WEAPON BLUEPRINT FOUND'
            : loot.weaponName
              ? 'WEAPON DISCOVERED'
              : 'SECRET CHEST FOUND',
        parts.join(' · '),
        3.6
      );
      progression.addXp(85);
      autoSave();
    }
    return;
  }

  // 2.35. Read the Natural Forkroad Wooden Signpost outside the Ruined Bamboo Hut
  if (!isSparringDojo && Math.hypot(player.position.x - FORKROAD_POS.x, player.position.z - FORKROAD_POS.z) < 4.5) {
    questSystem.completeObjective('read_signpost');
    if (questLogUI) questLogUI.updateTracker(player.position);
    hud.showBanner(
      'BAMBOO FOOTHILL FORKROAD',
      'LEFT / NE TRAIL → BLOSSOM-CREEK MARKET TOWN · RIGHT / EAST TRAIL → SAKURA MIRROR LAKE & SHRINE',
      3.8
    );
    autoSave();
    return;
  }

  // 2.38. Meditate at Ancient Sword-Tomb Monolith (8 across the 10000x10000 realm!)
  const nearMonolith = !isSparringDojo ? world.getNearestSwordMonolith(player.position, 4.4) : null;
  if (nearMonolith) {
    player.hp = player.maxHp;
    player.posture = player.maxPosture;
    player.pillBuffs.xuesha = Math.max(player.pillBuffs.xuesha || 0, 30);
    hud.updatePill(inventory, player.pillBuffs);
    impactVfx.spawnHealSwirl(player.position);
    triggerQiAbsorption(new THREE.Vector3(nearMonolith.x, nearMonolith.y + 2.2, nearMonolith.z), 18, 0x62e8ff);
    audio.playPerfectDodge();
    if (!nearMonolith.used) {
      nearMonolith.used = true;
      if (nearMonolith.ring) nearMonolith.ring.material.opacity = 0.14;
      inventory.awardSpiritInk(120, false);
      progression.addXp(90);
      showLootToastCards(nearMonolith.name, 3, [
        { category: 'material', id: 'ink', name: 'SPIRIT INK', sub: 'SWORD-TOMB INSIGHT', qty: 120, tier: 3 },
        { category: 'material', id: 'xp', name: 'CULTIVATION XP', sub: 'SWORD-TOMB INSIGHT', qty: 90, tier: 3 },
      ]);
      hud.showBanner(
        nearMonolith.name.toUpperCase(),
        'SWORD-INTENT AWAKENED (+35% ATK · 30S) · +120 SPIRIT INK · +90 XP',
        3.6
      );
      autoSave();
    } else {
      hud.showCallout('SWORD-TOMB MEDITATION · HP RESTORED & +35% ATK (30S)', 'blue');
    }
    return;
  }

  // 2.4. Talk to nearest Named Sect Lieutenant / Envoy (9 interactive Lieutenants across 3 Strongholds!)
  const nearLt = !isSparringDojo ? factionCrowd.getNearestLieutenant(player.position, 4.0) : null;
  if (nearLt) {
    if (mountSystem.isMounted) mountSystem.dismount(player);
    input.unlockPointer();
    factionUI.open(nearLt.factionId, nearLt);
    updatePointerLockPill();
    return;
  }

  // 2.5. Talk to nearest Murim Village NPC (30 unique NPCs across Blossom-Creek & Cloud-Mist Outpost)
  const nearNpc = getNearestVillageNpc(3.4);
  if (nearNpc) {
    if (mountSystem.isMounted) mountSystem.dismount(player);
    input.unlockPointer();
    npcUI.open(nearNpc.def);
    updatePointerLockPill();
    return;
  }

  // 2.8. Wayfarer Shrine Apothecary Chest (Quick Pill Shop right beside the Shrine!)
  const distShrineApoth = Math.hypot(
    player.position.x - SHRINE_APOTHECARY_POS.x,
    player.position.z - SHRINE_APOTHECARY_POS.z
  );
  if (distShrineApoth < 3.4) {
    input.unlockPointer();
    npcUI.openShrineAlchemist();
    updatePointerLockPill();
    return;
  }

  // 3. Talk to Wandering Ink Blacksmith beside Wayfarer Shrine
  const distSmith = Math.hypot(
    player.position.x - BLACKSMITH_POS.x,
    player.position.z - BLACKSMITH_POS.z
  );
  if (distSmith < 3.4) {
    toggleArmory();
    return;
  }

  // 3.5. Ancient Ink Seal Altar (Summon Secret 5th Final Boss once 4 Regional Seals are broken)
  const distAltar = Math.hypot(
    player.position.x - SEAL_ALTAR_POS.x,
    player.position.z - SEAL_ALTAR_POS.z
  );
  if (distAltar < 4.5 && !isSparringDojo && !engagedBoss) {
    const regionalSlain = REGIONAL_BOSS_IDS.filter((id) => slainBossIds.has(id)).length;
    if (sovereignDefeated) {
      hud.showCallout('SOVEREIGN VANQUISHED · REST AT SHRINE FOR NG+', 'gold');
    } else if (regionalSlain >= 4 && sovereignBoss) {
      sovereignBoss.root.visible = true;
      sovereignBoss.reset();
      sovereignBoss.applyNgPlusScaling(ngPlusCycle);
      sovereignBoss.position.set(
        sovereignBoss.bossConfig.spawn.x,
        getTerrainHeight(sovereignBoss.bossConfig.spawn.x, sovereignBoss.bossConfig.spawn.z),
        sovereignBoss.bossConfig.spawn.z
      );
      engageBoss(sovereignBoss);
      audio.playPhaseTransition();
      impactVfx.spawnPostureBreak(sovereignBoss.position.clone().setY(1.2), 0xffc845);
      hud.showBanner(
        'SOVEREIGN OF THE UNWRITTEN SCROLL',
        'ALL FOUR SEALS BROKEN · FINAL RECKONING',
        3.2
      );
    } else {
      hud.showCallout(`${regionalSlain} / 4 REGIONAL SEALS BROKEN`, 'crimson');
    }
    return;
  }

  // 4. Rest at Central Wayfarer Shrine (heals HP/Sha-Chi + revives bosses or ascends NG+)
  const distShrine = Math.hypot(
    player.position.x - WORLD_LANDMARKS.shrine.x,
    player.position.z - WORLD_LANDMARKS.shrine.z
  );
  if (distShrine < 10.5) {
    if (sovereignDefeated) {
      worldMapUI.triggerDissolve(() => ascendNewGamePlus());
      return;
    }
    player.hp = player.maxHp;
    player.posture = player.maxPosture;
    inventory.refillGourd();
    hud.updateGourd(inventory);
    respawnAllRoamingEnemies();
    factionCrowd.resetAll();
    showToast('GOURD REPLENISHED');

    if (slainBossIds.size > 0) {
      reviveAllWorldBosses();
    } else {
      audio.playPerfectDodge();
      hud.showCallout('WAYFARER SHRINE · RESTORED & SAVED', 'gold');
      autoSave();
    }
    impactVfx.spawnPerfectDodgeBurst(player.position);
    triggerQiAbsorption(
      new THREE.Vector3(WORLD_LANDMARKS.shrine.x, player.position.y + 1.2, WORLD_LANDMARKS.shrine.z),
      16,
      0x52e8a8
    );
  }
}

function resetFight() {
  if (appMode === 'title' || appMode === 'creator' || appMode === 'dojoLobby') return;
  if (flowMedia.isIntroActive) flowMedia.skipIntro();
  pauseMenu.close();
  endScreen.hide();

  if (isSparringDojo) {
    stageDojoPreview(dojoLobby.config);
    combat.isPassiveDummy = dojoLobby.config.mode === 'dummy';
    if (dojoLobby.config.opponentKind === 'boss') engageBoss(activeBoss);
    input.lockPointer();
    updatePointerLockPill();
    return;
  }

  traversal.reset(player);
  player.reset();
  player.position.set(
    SPAWN_TERRACE_POS.x,
    getTerrainHeight(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z),
    SPAWN_TERRACE_POS.z
  );
  player.facingYaw = SPAWN_TERRACE_POS.yaw;
  player.applyCustomization(characterCreator.config);
  player.applyProgression(progression, false);
  player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
  player.applyTalismanModifiers(inventory);
  inventory.refillGourd();
  hud.updateGourd(inventory);
  respawnAllRoamingEnemies();
  factionCrowd.resetAll();
  setRoamingVisible(true);
  setVillageNpcsVisible(true);
  factionCrowd.setVisible(true);
  if (engagedBoss && !engagedBoss.isDead) {
    engagedBoss.reset();
    engagedBoss.position.y = getTerrainHeight(engagedBoss.position.x, engagedBoss.position.z);
  }
  engagedBoss = null;
  combat.reset();
  world.reset();
  flowMedia.setPhase(1);
  hud.reset();
  hud.setVisible(true);
  minimap.setVisible(true);
  if (hud.bossHud) hud.bossHud.classList.add('hud-hidden');
  playerTrail.clear();
  playerOffhandTrail.clear();
  bossTrail.clear();
  bossOffhandTrail.clear();
  lockOnCamera.setLockedOn(false);
  lockOnCamera.setFreeOrientation(SPAWN_TERRACE_POS.yaw, 0.24);
  appMode = 'playing';
  lockOnCamera.update(FIXED_DT, player.position, activeBoss.position);
  hud.showCallout('RETURNED TO SHRINE', 'neutral');
  input.lockPointer();
  updatePointerLockPill();
}

function returnToTitle() {
  if (flowMedia.isIntroActive) flowMedia.skipIntro();
  autoSave();
  pauseMenu.close();
  pauseMenu.setDojoModeVisible(false);
  dojoLobby.close();
  dojoLobby.hideTutorialHud();
  clearDojoRoamingEnemy();
  combat.isPassiveDummy = false;
  blacksmithUI.close();
  skillTreeUI.close();
  worldMapUI.close();
  npcUI.close();
  factionUI.close();
  if (questLogUI) {
    questLogUI.close();
    questLogUI.setTrackerVisible(false);
  }
  if (photoModeUI) photoModeUI.close();
  if (bossIntroState) skipBossIntro();
  questSystem.clearActiveEvent(scene);
  mountSystem.reset(player);
  endScreen.hide();
  input.unlockPointer();
  isSparringDojo = false;
  if (dojoSelector) dojoSelector.classList.add('hidden');
  loadActiveSaveSlot();
  traversal.reset(player);
  player.reset();
  player.applyCustomization(characterCreator.config);
  player.applyProgression(progression, false);
  player.applyArmorLoadout(inventory.state.equippedArmor, inventory.getArmorModifiers());
  player.applyTalismanModifiers(inventory);
  inventory.refillGourd();
  hud.updateGourd(inventory);
  respawnAllRoamingEnemies();
  factionCrowd.resetAll();
  setRoamingVisible(true);
  setVillageNpcsVisible(true);
  factionCrowd.setVisible(true);
  engagedBoss = null;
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
  bossOffhandTrail.clear();
  lockOnCamera.setLockedOn(false);
  appMode = 'title';
  titleScreen.show();
  updatePointerLockPill();
}

// Input Manager
const input = new InputManager({
  canvas,
  onToggleStats: toggleStats,
  onToggleMute: toggleMute,
  onReset: () => {
    if (appMode === 'playing' && !pauseMenu.isPaused) resetFight();
  },
  onTogglePause: togglePause,
  onToggleLockOn: toggleLockOn,
  onInteract: handleInteract,
  onToggleArmory: toggleArmory,
  onToggleSkillTree: toggleSkillTree,
  onToggleWorldMap: toggleWorldMap,
  onToggleQuestLog: toggleQuestLog,
  onTogglePhotoMode: togglePhotoMode,
  onToggleFullscreen: () => toggleFullscreen(),
  onCyclePill: handleCyclePill,
  onUsePill: handleConsumePill,
  onToggleMount: handleToggleMount,
  onTriggerUltimate: () => {
    if (
      appMode === 'playing' &&
      !isAnyOverlayOpen() &&
      !bossIntroState &&
      !combat.duelEnded
    ) {
      const ultRoamers = isSparringDojo
        ? dojoRoamingEnemy
          ? [dojoRoamingEnemy]
          : []
        : [...roamingEnemies, ...factionCrowd.getAllLiveFighters(), ...questSystem.getActiveEventEnemies()];
      combat.triggerSecretMartialArt(bosses, ultRoamers, isSparringDojo ? null : handleRoamingEnemyKilled);
      hud.updateUltimate(inventory.getEquippedManual(), combat.ultimateCooldown);
      return true;
    }
    return false;
  },
  onUseGourd: () => {
    if (
      appMode === 'playing' &&
      !isAnyOverlayOpen() &&
      !bossIntroState &&
      !combat.duelEnded
    ) {
      if (combat.useHealingGourd()) {
        hud.updateGourd(inventory);
        autoSave();
      }
      return true;
    }
    return false;
  },
  onPointerLockChange: (locked) => {
    if (
      !locked &&
      appMode === 'playing' &&
      !isAnyOverlayOpen() &&
      !bossIntroState &&
      !combat.duelEnded
    ) {
      pauseMenu.open();
    }
    updatePointerLockPill();
  },
  onCanvasClick: () => {
    if (bossIntroState) {
      skipBossIntro();
      return true;
    }
    if (appMode !== 'playing' || isAnyOverlayOpen() || combat.duelEnded) {
      return true;
    }
    if (!input.isPointerLocked()) {
      // Request pointer lock without swallowing the LMB basic attack!
      input.lockPointer();
    }
    return false;
  },
  onConfirm: () => {
    if (bossIntroState) {
      skipBossIntro();
      return;
    }
    if (appMode === 'title') titleScreen.triggerEnter();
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
  if (composer) composer.setSize(width, height);
  if (bloomPass) bloomPass.setSize(width, height);
  lockOnCamera.resize(width / height);
}
window.addEventListener('resize', onResize);

// Fullscreen Mode Manager (Title Screen, HUD, Pause Menu, Alt+Enter & F11)
function isFullscreenActive() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncFullscreenUI() {
  const active = isFullscreenActive();
  const titleFsBtn = document.getElementById('btn-title-fullscreen');
  const hudFsBtn = document.getElementById('btn-hud-fullscreen');
  const pauseFsBtn = document.getElementById('btn-pause-fullscreen');
  if (titleFsBtn) titleFsBtn.classList.toggle('is-fullscreen', active);
  if (hudFsBtn) hudFsBtn.classList.toggle('is-fullscreen', active);
  if (pauseFsBtn) {
    pauseFsBtn.textContent = active ? 'ON' : 'OFF';
    pauseFsBtn.classList.toggle('active', active);
  }
}

function toggleFullscreen() {
  try {
    if (isFullscreenActive()) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (exitFn) {
        const res = exitFn.call(document);
        if (res && typeof res.catch === 'function') {
          res.catch(() => showToast('FULLSCREEN EXIT BLOCKED'));
        }
      }
    } else {
      const el = document.documentElement;
      const reqFn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!reqFn) {
        showToast('FULLSCREEN NOT SUPPORTED');
        return;
      }
      const res = reqFn.call(el);
      if (res && typeof res.catch === 'function') {
        res.catch(() => showToast('FULLSCREEN BLOCKED BY BROWSER'));
      }
    }
  } catch {
    showToast('FULLSCREEN UNAVAILABLE');
  }
}

hud.bindFullscreen(toggleFullscreen);
const handleFullscreenChange = () => {
  syncFullscreenUI();
  onResize();
};
document.addEventListener('fullscreenchange', handleFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
syncFullscreenUI();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Reusable vectors
const moveWorldDir = new THREE.Vector3();
const bladeBase = new THREE.Vector3();
const bladeTip = new THREE.Vector3();
const playerCamAnchor = new THREE.Vector3();

let elapsedTime = 0;
let accumulator = 0;
let lastTime = performance.now();
let fpsFrames = 0;
let fpsAccum = 0;
let smoothedFrameMs = 16.67;
let footstepVfxTimer = 0;
let prevPlayerDodging = false;
let scrapeSparkTimer = 0;
let dropletTimer = 0;

function getFootstepSurface(pos) {
  // 1. Shallow River or Lake Crossing
  const wInfo = getWaterSurfaceAt(pos.x, pos.z);
  if (wInfo.inWater && wInfo.depth > 0.05) return 'water';
  const nearWater =
    Math.abs(pos.z - getRiverCenterZ(pos.x)) < RIVER_HALF_WIDTH + 2.2 &&
    pos.y < 0.38;
  if (nearWater) return 'water';

  // 2. Bridges
  for (let i = 0; i < BRIDGES.length; i++) {
    const br = BRIDGES[i];
    if (
      Math.abs(pos.x - br.x) <= br.halfWidth + 0.6 &&
      Math.abs(pos.z - br.zCenter) <= br.halfLength + 0.6
    ) {
      return 'stone';
    }
  }

  // 3. Stone courtyards, shrines, ruins, summit, or any natural forkroad/pilgrimage highway
  if (getRoadInfoAt(pos.x, pos.z).onRoad) return 'stone';
  const stoneLandmarks = [
    WORLD_LANDMARKS.shrine,
    WORLD_LANDMARKS.sealAltar,
    WORLD_LANDMARKS.bossArena,
    WORLD_LANDMARKS.mountainSummit,
    WORLD_LANDMARKS.skyPavilion,
    WORLD_LANDMARKS.crimsonRavine,
    WORLD_LANDMARKS.lotusPavilion,
    WORLD_LANDMARKS.dragonCataract,
    WORLD_LANDMARKS.demonAltar,
    WORLD_LANDMARKS.blossomTown,
    WORLD_LANDMARKS.cloudMistOutpost,
  ];
  for (let i = 0; i < stoneLandmarks.length; i++) {
    const lm = stoneLandmarks[i];
    if (Math.hypot(pos.x - lm.x, pos.z - lm.z) <= lm.radius + 1.5) {
      return 'stone';
    }
  }

  return 'grass';
}

function handleRoamingEnemyKilled(slainEnemy) {
  killCounts[slainEnemy.archetype] = (killCounts[slainEnemy.archetype] || 0) + 1;
  if (lockedRoamingEnemy === slainEnemy) {
    lockedRoamingEnemy = null;
    if (!engagedBoss) lockOnCamera.setLockedOn(false);
  }
  const ngMult = 1 + ngPlusCycle * 0.3;
  const xpMult = (inventory.hasTalisman('mirageVeilFang') ? 1.25 : 1.0) * ngMult;
  const xpGained = Math.round(slainEnemy.cfg.xpReward * xpMult);
  const inkGained = inventory.awardSpiritInk(Math.round(slainEnemy.cfg.inkReward * ngMult), true);
  progression.addXp(xpGained);
  triggerQiAbsorption(slainEnemy.position, 14, 0x52e8a8);
  hud.showCallout(`${slainEnemy.name} SLAIN · +${xpGained} XP · +${inkGained} INK`, 'gold');
  if (slainEnemy.cfg && slainEnemy.cfg.family) {
    const bProg = inventory.incrementBountyProgress(slainEnemy.cfg.family);
    if (bProg) {
      if (bProg.progress >= bProg.targetCount) {
        showToast(`BOUNTY COMPLETE · RETURN TO A VILLAGE NPC TO CLAIM`);
      } else {
        showToast(`BOUNTY ${bProg.title}: ${bProg.progress}/${bProg.targetCount}`);
      }
    }
  }
  const dirProg = factionSystem.recordKill({
    mobFamily: slainEnemy.cfg?.family || null,
    archetypeId: slainEnemy.archetype || null,
    factionId: slainEnemy.factionId || null,
  });
  if (dirProg) {
    if (dirProg.progress >= dirProg.targetCount) {
      showToast(`SECT DIRECTIVE READY · CLAIM IN MURIM FACTIONS`);
    } else {
      showToast(`DIRECTIVE ${dirProg.title}: ${dirProg.progress}/${dirProg.targetCount}`);
    }
  }
  // M23: Progressive Citadel Gate Gauntlet Check (Tier 1 Outer Guardians / Tier 2 Inner Elders!)
  if (slainEnemy.gauntletMeta) {
    const gRes = factionCrowd.onGuardianSlain(slainEnemy, factionSystem);
    if (gRes) {
      if (gRes.unsealed) {
        world.syncCitadelBarriers(factionSystem);
        audio.playPhaseTransition();
        impactVfx.spawnPostureBreak(player.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffd048);
        hud.showBanner(
          gRes.tier === 1 ? 'OUTER GATE UNSEALED' : 'SANCTUM GATE UNSEALED',
          gRes.tier === 1
            ? `${gRes.faction.strongholdName.toUpperCase()} · ASCEND TO THE INNER QUARTERS`
            : `${gRes.faction.strongholdName.toUpperCase()} · ASCEND TO FACE ${gRes.faction.leaderName.toUpperCase()}`,
          4.0
        );
      } else {
        hud.showCallout(
          `TIER ${gRes.tier} GATE GAUNTLET · ${gRes.remaining} GUARDIAN${gRes.remaining > 1 ? 'S' : ''} REMAINING`,
          'gold'
        );
      }
    }
  }
  autoSave();
}

let barrierHintCooldown = 0;

function keepBossInLandmark(b) {
  const cfg = b.bossConfig;
  const center = isSparringDojo ? dojoArenaCenter : cfg.arenaCenter;
  const maxR = (isSparringDojo ? 20 : cfg.arenaRadius) - b.radius;
  const dx = b.position.x - center.x;
  const dz = b.position.z - center.z;
  const distSq = dx * dx + dz * dz;
  if (distSq > maxR * maxR) {
    const dist = Math.sqrt(distSq);
    b.position.x = center.x + (dx / dist) * maxR;
    b.position.z = center.z + (dz / dist) * maxR;
  }
  b.position.y = getTerrainHeight(b.position.x, b.position.z);
}

function fixedUpdate(dt) {
  input.update(dt);

  // Context-aware 6-track soundtrack routing & smooth 1.2s dual-deck crossfade (runs even on Title/Pause!)
  const anyRoamingAggro =
    appMode === 'playing' &&
    !isSparringDojo &&
    (roamingEnemies.some(
      (e) => !e.isDead && (e.aiState === 'chase' || e.aiState === 'attack')
    ) ||
      factionCrowd.activeFighters.some((e) => !e.isDead));
  flowMedia.update(dt, {
    appMode,
    engagedBoss,
    isRoamingAggro: anyRoamingAggro,
    playerPos: player.position,
  });

  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) toastBanner.classList.remove('visible');
  }

  // 1. Title Screen
  if (appMode === 'title') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    bosses.forEach((b) => {
      if (!b.isDead) b.update(dt, { lockTarget: null });
    });
    world.update(elapsedTime, dt, player.position);
    atmosphere.update(dt, elapsedTime, { world, playerPos: player.position, player });
    titleScreen.updateAmbientCamera(dt, lockOnCamera.camera, player.position);
    return;
  }

  // 2. Character Creator
  if (appMode === 'creator') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    world.update(elapsedTime, dt, player.position);
    atmosphere.update(dt, elapsedTime, { world, playerPos: player.position, player });
    lockOnCamera.updateCreatorPreview(dt, player.position);
    return;
  }

  // 2.5. Peaceful Pre-Fight Sparring Dojo Staging Lobby (live 3D arena orbits calmly; ZERO AI combat!)
  if (appMode === 'dojoLobby') {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    let oppPos = null;
    if (dojoOpponentKind === 'boss' && activeBoss && activeBoss.root.visible) {
      activeBoss.update(dt, { lockTarget: null });
      oppPos = activeBoss.position;
    } else if (dojoRoamingEnemy) {
      dojoRoamingEnemy.animTime += dt;
      oppPos = dojoRoamingEnemy.position;
    }
    world.update(elapsedTime, dt, player.position);
    atmosphere.update(dt, elapsedTime, { world, playerPos: player.position, player });
    dojoLobby.updateStagingCamera(dt, lockOnCamera, player.position, oppPos);
    return;
  }

  // 3. Intro Cutscene
  if (appMode === 'intro' || flowMedia.isIntroActive) {
    elapsedTime += dt;
    player.update(dt, { lockTarget: null });
    world.update(elapsedTime, dt, player.position);
    atmosphere.update(dt, elapsedTime, { world, playerPos: player.position, player });
    flowMedia.updateProceduralIntro(dt, lockOnCamera.camera, player.position, activeBoss.position);
    return;
  }

  // M25: Sumi-e Photo Mode ([P]) — freezes simulation while allowing free camera orbit/pan/zoom/time-of-day!
  if (photoModeUI && photoModeUI.isOpen) {
    photoModeUI.update(dt);
    lockOnCamera.updatePhotoModeCamera(dt, photoModeUI.camState, player.position);
    world.update(elapsedTime, 0.0001, player.position);
    atmosphere.update(0, elapsedTime, { world, playerPos: player.position, player });
    return;
  }

  if (
    pauseMenu.isPaused ||
    blacksmithUI.isOpen ||
    skillTreeUI.isOpen ||
    worldMapUI.isOpen ||
    npcUI.isOpen ||
    factionUI.isOpen ||
    (questLogUI && questLogUI.isOpen)
  )
    return;

  // M25: Skippable First-Encounter Boss Intro Camera Sweep (2.4s)
  if (bossIntroState) {
    elapsedTime += dt;
    bossIntroState.timer -= dt;
    const progress = 1 - Math.max(0, bossIntroState.timer) / bossIntroState.duration;
    lockOnCamera.updateBossIntroSweep(dt, bossIntroState.boss.position, player.position, progress);
    world.update(elapsedTime, dt, player.position);
    atmosphere.update(dt, elapsedTime, { world, playerPos: player.position, player });
    if (bossIntroState.timer <= 0) {
      skipBossIntro();
    }
    return;
  }

  // 4. Hitstop freeze-frames
  if (combat.hitstopTimer > 0) {
    combat.hitstopTimer = Math.max(0, combat.hitstopTimer - dt);
    lockOnCamera.updateShakeOnly(dt);
    hud.update(dt, { player, boss: activeBoss, stats: combat.stats });
    return;
  }

  // 5. Open-World Exploration & Multi-Boss Encounter Leash
  const timeScale = combat.tickTimeScale(dt);
  const simDt = dt * timeScale;
  elapsedTime += simDt;

  if (!isSparringDojo && !combat.duelEnded) {
    if (!engagedBoss) {
      // Proximity check against all 4 regional bosses
      for (const b of bosses) {
        if (b.isDead) continue;
        const d = Math.hypot(
          player.position.x - b.bossConfig.arenaCenter.x,
          player.position.z - b.bossConfig.arenaCenter.z
        );
        if (d <= b.bossConfig.engageRadius) {
          engageBoss(b);
          hud.showCallout(b.bossConfig.name, 'crimson');
          break;
        }
      }
    } else if (!engagedBoss.isDead) {
      // Encounter leash: if player retreats well outside landmark radius, boss resets cleanly
      const distFromLandmark = Math.hypot(
        player.position.x - engagedBoss.bossConfig.arenaCenter.x,
        player.position.z - engagedBoss.bossConfig.arenaCenter.z
      );
      if (distFromLandmark > engagedBoss.bossConfig.leashRadius) {
        disengageCurrentBoss();
      }
    }
  }

  // Contextual [E] Interact Prompt (Execution > Chest > Village NPC > Shrine Apothecary > Blacksmith > Altar > Shrine)
  if (interactPrompt) {
    const nearChest = world.getNearestClosedChest(player.position, 3.2);
    const nearSignpost =
      !isSparringDojo &&
      Math.hypot(player.position.x - FORKROAD_POS.x, player.position.z - FORKROAD_POS.z) < 4.5;
    const nearMonolith = !isSparringDojo ? world.getNearestSwordMonolith(player.position, 4.4) : null;
    const nearLt = !isSparringDojo ? factionCrowd.getNearestLieutenant(player.position, 4.0) : null;
    const nearNpc = getNearestVillageNpc(3.4);
    const distShrineApoth = Math.hypot(
      player.position.x - SHRINE_APOTHECARY_POS.x,
      player.position.z - SHRINE_APOTHECARY_POS.z
    );
    const distSmith = Math.hypot(
      player.position.x - BLACKSMITH_POS.x,
      player.position.z - BLACKSMITH_POS.z
    );
    const distShrine = Math.hypot(
      player.position.x - WORLD_LANDMARKS.shrine.x,
      player.position.z - WORLD_LANDMARKS.shrine.z
    );
    const nearStaggered = Boolean(
      engagedBoss &&
        engagedBoss.isStaggered &&
        !engagedBoss.isDead &&
        player.position.distanceTo(engagedBoss.position) <= 3.6
    );
    if (nearStaggered) {
      interactPrompt.textContent = '[E] EXECUTION STRIKE';
      interactPrompt.classList.remove('hidden');
    } else if (nearChest && !combat.duelEnded) {
      interactPrompt.textContent = `[E] OPEN CHEST · ${nearChest.def.name.toUpperCase()}`;
      interactPrompt.classList.remove('hidden');
    } else if (nearSignpost && !combat.duelEnded) {
      interactPrompt.textContent = '[E] READ FORKROAD SIGNPOST (LEFT: VILLAGE · RIGHT: LAKE & SHRINE)';
      interactPrompt.classList.remove('hidden');
    } else if (nearMonolith && !combat.duelEnded) {
      interactPrompt.textContent = `[E] MEDITATE AT ${nearMonolith.name.toUpperCase()} (+QI BUFF & SPIRIT INK)`;
      interactPrompt.classList.remove('hidden');
    } else if (nearLt && !combat.duelEnded) {
      interactPrompt.textContent = `[E] SPEAK WITH ${nearLt.name.toUpperCase()} (${nearLt.title.toUpperCase()})`;
      interactPrompt.classList.remove('hidden');
    } else if (nearNpc && !combat.duelEnded) {
      interactPrompt.textContent = `[E] TALK TO ${nearNpc.name} (${nearNpc.title.toUpperCase()})`;
      interactPrompt.classList.remove('hidden');
    } else if (distShrineApoth < 3.4 && !combat.duelEnded) {
      interactPrompt.textContent = '[E] WAYFARER APOTHECARY · MURIM ENHANCEMENT PILLS';
      interactPrompt.classList.remove('hidden');
    } else if (distSmith < 3.4 && !combat.duelEnded) {
      interactPrompt.textContent = '[E] INK BLACKSMITH & ARMORY (OR PRESS I)';
      interactPrompt.classList.remove('hidden');
    } else if (
      Math.hypot(player.position.x - SEAL_ALTAR_POS.x, player.position.z - SEAL_ALTAR_POS.z) < 4.5 &&
      !isSparringDojo &&
      !engagedBoss &&
      !combat.duelEnded
    ) {
      const regSlain = REGIONAL_BOSS_IDS.filter((id) => slainBossIds.has(id)).length;
      interactPrompt.textContent = sovereignDefeated
        ? '[E] ANCIENT SEAL ALTAR · SOVEREIGN VANQUISHED'
        : regSlain >= 4
          ? '[E] BREAK FINAL SEAL · SUMMON SOVEREIGN'
          : `[E] ANCIENT INK SEAL (${regSlain}/4 REGIONAL SEALS BROKEN)`;
      interactPrompt.classList.remove('hidden');
    } else if (distShrine < 10.5 && !combat.duelEnded) {
      interactPrompt.textContent = sovereignDefeated
        ? `[E] ASCEND TO NEW GAME+${ngPlusCycle + 1} · [K] CULTIVATE`
        : slainBossIds.size > 0
          ? '[E] REST & RESET BOSSES · [K] CULTIVATE'
          : '[E] REST AT WAYFARER SHRINE · [K] CULTIVATE';
      interactPrompt.classList.remove('hidden');
    } else {
      interactPrompt.classList.add('hidden');
    }
  }

  player.heavyChargeProgress = input.getHeavyChargeProgress();

  // Camera Orbit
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

  // Gather all alive targets for Smart Soft-Lock Auto-Aim & Reticle preview
  const combatTargets = [];
  for (let i = 0; i < bosses.length; i++) {
    const b = bosses[i];
    if (!b.isDead && b.root.visible) combatTargets.push(b);
  }
  if (!isSparringDojo) {
    for (let i = 0; i < roamingEnemies.length; i++) {
      const e = roamingEnemies[i];
      if (!e.isDead && e.root.visible) combatTargets.push(e);
    }
    const factionLive = factionCrowd.getAllLiveFighters();
    for (let i = 0; i < factionLive.length; i++) {
      const f = factionLive[i];
      if (!f.isDead && f.root.visible) combatTargets.push(f);
    }
    const eventLive = questSystem.getActiveEventEnemies();
    for (let i = 0; i < eventLive.length; i++) {
      const ev = eventLive[i];
      if (!ev.isDead && ev.root.visible) combatTargets.push(ev);
    }
  } else if (dojoRoamingEnemy && !dojoRoamingEnemy.isDead) {
    combatTargets.push(dojoRoamingEnemy);
  }
  combat.updateSoftTargetPreview(combatTargets, moveWorldDir, forward);

  // M18: Tick Enhancement Pill Buff Timers & Update 30 Village NPCs
  if (player.pillBuffs) {
    const hadQing = player.pillBuffs.qingfeng > 0;
    let buffActive = false;
    if (player.pillBuffs.cuiti > 0) {
      player.pillBuffs.cuiti = Math.max(0, player.pillBuffs.cuiti - simDt);
      buffActive = true;
    }
    if (player.pillBuffs.xuesha > 0) {
      player.pillBuffs.xuesha = Math.max(0, player.pillBuffs.xuesha - simDt);
      buffActive = true;
    }
    if (player.pillBuffs.qingfeng > 0) {
      player.pillBuffs.qingfeng = Math.max(0, player.pillBuffs.qingfeng - simDt);
      buffActive = true;
    }
    if (hadQing && player.pillBuffs.qingfeng <= 0) {
      player._recalculateDerivedStats(false);
    }
    if (buffActive || hadQing) {
      hud.updatePill(inventory, player.pillBuffs);
    }
  }
  if (!isSparringDojo) {
    for (let i = 0; i < villageNpcs.length; i++) {
      villageNpcs[i].update(simDt, player.position);
    }
    factionCrowd.update(simDt, {
      player,
      factionSystem,
      ngPlusCycle,
      engagedBoss,
    });
    const provoked = factionCrowd.checkPlayerAttackProvocation(player, factionSystem, ngPlusCycle);
    if (provoked) {
      audio.playDeflect();
      impactVfx.spawnSparks(
        player.position.clone().add(new THREE.Vector3(0, 1.3, 0)),
        new THREE.Vector3(0, 1, 0),
        true
      );
      if (provoked.becameHostile) {
        hud.showBanner(
          `${provoked.faction.name} HOSTILE!`,
          'STRONGHOLD DISCIPLES HAVE DRAWN STEEL · PAY TRIBUTE IN MURIM FACTIONS TO PACIFY',
          3.4
        );
      } else {
        hud.showCallout(`${provoked.faction.name} REINFORCEMENTS ENGAGED`, 'crimson');
      }
      autoSave();
    }
  }

  // M18: Mounted Cavalry Mode & Dismount Leap Strike (decoupled from Fighter.js!)
  let handledByMount = false;
  if (mountSystem.isMounted && !combat.duelEnded) {
    if (input.consumeLightAttack() || input.consumeHeavyAttack() || input.consumeKick()) {
      mountSystem.triggerDismountStrike(
        player,
        isSparringDojo ? [] : roamingEnemies,
        engagedBoss,
        (target, dmg, isRoaming, killed) => {
          hud.spawnFloatingDamage(
            dmg,
            target.position.clone().add(new THREE.Vector3(0, 1.4, 0)),
            lockOnCamera.camera,
            'heavy'
          );
          if (isRoaming && killed) handleRoamingEnemyKilled(target);
        }
      );
      hud.updateMount(mountSystem, inventory);
      hud.showCallout('MOUNTED CAVALRY STRIKE', 'gold');
    } else {
      handledByMount = true;
      input.consumeDodge();
      input.consumeBlink();
      const pillSpd = player.pillBuffs && player.pillBuffs.qingfeng > 0 ? 1.3 : 1.0;
      mountSystem.update(simDt, {
        player,
        input,
        moveWorldDir,
        pillSpeedMult: pillSpd,
        roamingEnemies: isSparringDojo ? [] : roamingEnemies,
        onTrampleHit: (e, dmg, killed) => {
          hud.spawnFloatingDamage(
            dmg,
            e.position.clone().add(new THREE.Vector3(0, 1.35, 0)),
            lockOnCamera.camera,
            'heavy'
          );
          if (killed) handleRoamingEnemyKilled(e);
        },
      });
    }
  }

  // M15: Cliff Climbing, Ledge Mantling & Deep River/Lake Swimming Traversal Pass
  const wantsJump = !combat.duelEnded && !handledByMount && input.jumpBuffer > 0;
  const wantsWallJump =
    !combat.duelEnded &&
    !handledByMount &&
    traversal.isClimbing &&
    ((input.spaceHeld && input.spaceHoldTime < 0.09) || input.dodgeBuffer > 0);
  const sprintHeldNow =
    !combat.duelEnded &&
    !handledByMount &&
    (input.isSprinting() || input.keys.has('ShiftLeft') || input.keys.has('ShiftRight'));
  const trav =
    combat.duelEnded || handledByMount
      ? { handledJump: false, handledDodge: false, skipPlayerMove: handledByMount }
      : traversal.update(simDt, {
          player,
          moveWorldDir,
          axes,
          sprintHeld: sprintHeldNow,
          jumpPressed: wantsJump,
          dodgePressed: wantsWallJump,
          audio,
          impactVfx,
          onCallout: (text, tone) => hud.showCallout(text, tone),
        });

  if (trav.handledJump) input.consumeJump();
  if (trav.handledDodge) {
    input.consumeDodge();
    input.spaceHeld = false;
  }

  if (!combat.duelEnded && !trav.skipPlayerMove) {
    const preSpeed = Math.hypot(player.velocity.x, player.velocity.z);
    if (input.consumeJump()) {
      const jumpNum = player.startJump();
      if (jumpNum === 1) {
        audio.playCloudJump(1);
        impactVfx.spawnFootstepDust(player.position, true);
      } else if (jumpNum === 2) {
        audio.playCloudJump(2);
        impactVfx.spawnCloudStepRing(
          new THREE.Vector3(player.position.x, player.position.y + player.airHeight, player.position.z)
        );
        hud.showCallout('CLOUD-STEP', 'blue');
      }
    }

    if (input.consumeBlink()) {
      const blink = player.performShadowBlink(moveWorldDir, combat.currentSoftTarget);
      if (blink) {
        resolveWorldCollision(player.position, player.radius, { allowWater: true });
        player.position.y = getTerrainHeight(player.position.x, player.position.z);
        impactVfx.spawnAfterimages(blink.startPos, player.position, player.facingYaw, 4);
        audio.playShadowBlink();
        hud.showCallout('SHADOW-BLINK', 'blue');
        dojoLobby.markTutorialStep('ghoststep');
      }
    }

    if (input.consumeDodge()) {
      const wantsSlide =
        (input.isSprinting() || preSpeed > player.walkSpeed * 1.12) &&
        preSpeed > player.walkSpeed * 1.04;
      const started = player.startDodge(
        moveWorldDir.lengthSq() > 0.001 ? moveWorldDir : null,
        { isSprinting: wantsSlide }
      );
      if (started) {
        dojoLobby.markTutorialStep('dodge');
        if (player.isSliding) {
          impactVfx.spawnFootstepDust(player.position, true);
          audio.playWhoosh(false, 'twinBlades');
        } else {
          audio.playRollFoley();
        }
      }
    }
    combat.handlePlayerInput(input, simDt, {
      targets: combatTargets,
      moveWorldDir,
      camForward: forward,
    });
  }

  const bossMoveDir =
    engagedBoss && !engagedBoss.isDead && !combat.duelEnded
      ? combat.updateBossAI(simDt)
      : null;

  const activeLockPos =
    lockOnCamera.isLockedOn && engagedBoss
      ? engagedBoss.position
      : lockOnCamera.isLockedOn && lockedRoamingEnemy && !lockedRoamingEnemy.isDead
        ? lockedRoamingEnemy.position
        : null;

  const savedTravPosY = player.position.y;
  if (!handledByMount) {
    player.update(simDt, {
      moveWorldDir: combat.duelEnded || trav.skipPlayerMove ? null : moveWorldDir,
      sprint: !combat.duelEnded && !trav.skipPlayerMove && input.isSprinting(),
      lockTarget: activeLockPos,
    });
    if (traversal.isActive) {
      player.position.y = savedTravPosY;
    }
  }

  // Cloud-Vault Landing & Aerial Plunge Radial Shockwave
  if (player.landedPlunge) {
    const plungeRoamers = isSparringDojo
      ? dojoRoamingEnemy
        ? [dojoRoamingEnemy]
        : []
      : [...roamingEnemies, ...factionCrowd.getAllLiveFighters(), ...questSystem.getActiveEventEnemies()];
    combat.triggerPlungeShockwave(bosses, plungeRoamers, handleRoamingEnemyKilled);
  } else if (player.justLanded) {
    const landSurface = getFootstepSurface(player.position);
    if (landSurface === 'water') impactVfx.spawnWaterSplash(player.position);
    else impactVfx.spawnFootstepDust(player.position, true);
    audio.playFootstep(landSurface);
  }

  // Dynamic FOV widening (+4 deg) on Sprint, Leap, Slide or active attack lunge
  const pSpeed = Math.hypot(player.velocity.x, player.velocity.z);
  dojoLobby.tickTutorialMovement(simDt, pSpeed);
  if (player.justFinishedRoll) {
    impactVfx.spawnFootstepDust(player.position, true);
  }
  const isFastMotion =
    (!combat.duelEnded && input.isSprinting() && pSpeed > 5.0) ||
    player.isAirborne ||
    player.isSliding ||
    Boolean(player.attack && player.attack.phase === 'active');
  lockOnCamera.setMotionFov(isFastMotion);

  // Synced Surface-Aware Footsteps + Environmental Contact VFX (suppressed during climbing/swimming)
  footstepVfxTimer = Math.max(0, footstepVfxTimer - simDt);
  if (!traversal.isActive) {
    if (player.consumeFootstepEvent()) {
      const surface = getFootstepSurface(player.position);
      audio.playFootstep(surface);
      if (surface === 'water') {
        impactVfx.spawnWaterSplash(player.position);
      } else if (pSpeed > 5.2) {
        impactVfx.spawnFootstepDust(player.position, false);
      }
    } else if (pSpeed > 5.2 && !player.isDodging && !player.isAirborne && footstepVfxTimer <= 0) {
      footstepVfxTimer = 0.24;
      const surface = getFootstepSurface(player.position);
      if (surface === 'water') impactVfx.spawnWaterSplash(player.position);
      else impactVfx.spawnFootstepDust(player.position, false);
    }
  } else {
    player.consumeFootstepEvent();
  }
  if (prevPlayerDodging && !player.isDodging) {
    impactVfx.spawnFootstepDust(player.position, true);
  }
  prevPlayerDodging = player.isDodging;

  scrapeSparkTimer = Math.max(0, scrapeSparkTimer - simDt);
  const heavyWindupScrape =
    player.attack &&
    player.attack.phase === 'windup' &&
    (player.weaponType === 'odachi' || player.attack.isHeavy);
  if (heavyWindupScrape && scrapeSparkTimer <= 0) {
    scrapeSparkTimer = 0.09;
    player.getBladeTipWorld(bladeTip);
    bladeTip.y = player.position.y + 0.08;
    impactVfx.spawnGroundScrapeSparks(bladeTip);
  }
  if (
    engagedBoss &&
    !engagedBoss.isDead &&
    engagedBoss.attack &&
    engagedBoss.attack.phase === 'windup' &&
    engagedBoss.attack.isHeavy &&
    scrapeSparkTimer <= 0
  ) {
    scrapeSparkTimer = 0.1;
    engagedBoss.getBladeTipWorld(bladeTip);
    bladeTip.y = engagedBoss.position.y + 0.08;
    impactVfx.spawnGroundScrapeSparks(bladeTip);
  }

  // Update all bosses (engaged boss fights; passive dummy mode keeps opponent standing peacefully!)
  for (const b of bosses) {
    if (!b.root.visible) continue;
    const isEngaged = b === engagedBoss && !b.isDead;
    if (isEngaged && combat.isPassiveDummy && b.hp < b.maxHp * 0.25) {
      b.hp = b.maxHp;
      b.posture = b.maxPosture;
    }
    b.update(simDt, {
      moveWorldDir: isEngaged && !combat.isPassiveDummy ? bossMoveDir : null,
      sprint: false,
      lockTarget: isEngaged ? player.position : null,
    });
    if (!b.isDead) {
      player.resolveSeparation(b);
      keepBossInLandmark(b);
    }
  }

  const activeDojoRoamers = dojoRoamingEnemy ? [dojoRoamingEnemy] : [];
  const activeEventRoamers = isSparringDojo ? [] : questSystem.getActiveEventEnemies();
  const openWorldRoamers = [...roamingEnemies, ...factionCrowd.getAllLiveFighters(), ...activeEventRoamers];
  const activeRoamers = isSparringDojo ? activeDojoRoamers : openWorldRoamers;
  const onDojoRoamerSlain = (slain) => {
    triggerQiAbsorption(slain.position, 14, 0x52e8a8);
    hud.showCallout(`${slain.name} DEFEATED · RESPAWNING`, 'gold');
    setTimeout(() => {
      if (dojoRoamingEnemy === slain && isSparringDojo) {
        slain.respawn();
      }
    }, 1350);
  };
  combat.updateUltimateSystem(simDt, bosses, activeRoamers, isSparringDojo ? onDojoRoamerSlain : handleRoamingEnemyKilled);
  hud.updateUltimate(inventory.getEquippedManual(), combat.ultimateCooldown);
  combat.updateAttacks(simDt, activeRoamers, isSparringDojo ? onDojoRoamerSlain : handleRoamingEnemyKilled);

  // Update & fight Roaming Enemies + Promoted Sect Disciples (Villages remain 100% safe zones!)
  if (!combat.duelEnded) {
    if (!isSparringDojo) {
      for (let i = 0; i < roamingEnemies.length; i++) {
        const e = roamingEnemies[i];
        if (!e.isDead) {
          e.update(simDt, player, e === lockedRoamingEnemy, roamingEnemies);
        }
      }
      for (let i = 0; i < activeEventRoamers.length; i++) {
        const ev = activeEventRoamers[i];
        if (!ev.isDead) {
          ev.update(simDt, player, ev === lockedRoamingEnemy, activeEventRoamers);
        }
      }
      combat.updateRoamingCombat(openWorldRoamers, handleRoamingEnemyKilled, simDt);
    } else if (dojoRoamingEnemy) {
      if (!dojoRoamingEnemy.isDead) {
        if (combat.isPassiveDummy) {
          // Passive Practice Dummy: stands peacefully in place without attacking & auto-restores HP
          if (dojoRoamingEnemy.hp < dojoRoamingEnemy.maxHp * 0.25) {
            dojoRoamingEnemy.hp = dojoRoamingEnemy.maxHp;
            dojoRoamingEnemy.posture = dojoRoamingEnemy.maxPosture;
          }
          dojoRoamingEnemy.attack = null;
          dojoRoamingEnemy.aiCooldown = 99;
          dojoRoamingEnemy.animTime += simDt;
          if (dojoRoamingEnemy.hitFlashTimer > 0) {
            dojoRoamingEnemy.hitFlashTimer = Math.max(0, dojoRoamingEnemy.hitFlashTimer - simDt);
          }
          if (dojoRoamingEnemy.hurtTimer > 0) {
            dojoRoamingEnemy.hurtTimer = Math.max(0, dojoRoamingEnemy.hurtTimer - simDt);
          }
          if (dojoRoamingEnemy.knockbackVel.lengthSq() > 0.001) {
            dojoRoamingEnemy.position.addScaledVector(dojoRoamingEnemy.knockbackVel, simDt);
            dojoRoamingEnemy.knockbackVel.multiplyScalar(Math.exp(-10 * simDt));
            resolveWorldCollision(dojoRoamingEnemy.position, dojoRoamingEnemy.radius);
            dojoRoamingEnemy.root.position.copy(dojoRoamingEnemy.position);
          }
          dojoRoamingEnemy.facingYaw = Math.atan2(
            player.position.x - dojoRoamingEnemy.position.x,
            player.position.z - dojoRoamingEnemy.position.z
          );
          dojoRoamingEnemy.root.rotation.y = dojoRoamingEnemy.facingYaw;
          dojoRoamingEnemy.inkMat.emissive.setHex(
            dojoRoamingEnemy.hitFlashTimer > 0 ? 0xb82428 : 0x000000
          );
          dojoRoamingEnemy.bodyGroup.rotation.x = dojoRoamingEnemy.hurtTimer > 0 ? -0.22 : 0;
          dojoRoamingEnemy.barSprite.visible = true;
          dojoRoamingEnemy._redrawBar(true);
        } else {
          dojoRoamingEnemy.update(simDt, player, true);
        }
      }
      combat.updateRoamingCombat([dojoRoamingEnemy], onDojoRoamerSlain, simDt);
    }
  }

  if (!handledByMount) {
    resolveWorldCollision(player.position, player.radius, {
      allowWater: true,
      skipGroundSnap: traversal.isActive,
    });
    if (barrierHintCooldown > 0) barrierHintCooldown = Math.max(0, barrierHintCooldown - simDt);
    const blockedBarrier = !isSparringDojo ? world.resolveCitadelBarriers(player.position, player.radius) : null;
    if (blockedBarrier && barrierHintCooldown <= 0) {
      barrierHintCooldown = 2.4;
      hud.showCallout(
        blockedBarrier.tier === 1
          ? 'QI-BARRIER SEALED · DEFEAT OUTER GATE GUARDIANS OR EARN RESPECTED STANDING'
          : 'SANCTUM SEALED · DEFEAT TIER-2 INNER ELDERS TO ASCEND TO SUMMIT',
        'crimson'
      );
      audio.playBlock();
    }
    if (!traversal.isActive && player.root) {
      player.root.position.set(
        player.position.x,
        player.position.y + (player.airHeight || 0),
        player.position.z
      );
    }
    traversal.applyPoseOverride(player);
  }

  // Player Sword & Kick Wind-Arc Trails + Flung Ink Droplets
  const playerEmitting = Boolean(player.attack && player.attack.phase === 'active');
  dropletTimer = Math.max(0, dropletTimer - simDt);
  if (playerEmitting) {
    if (player.attack.isKick) {
      playerTrail.material.uniforms.uEdgeColor.value.setHex(
        player.attack.isHeavy ? (player.accentColorHex || 0xe84238) : 0xf2c248
      );
    } else {
      const def = WEAPON_CATALOG[player.weaponType] || WEAPON_CATALOG.barehanded;
      const upg = player.weaponUpgradeLevel || 0;
      const wHex =
        upg >= 5
          ? 0xffc83d
          : player.weaponType === 'twinBlades' || player.weaponType === 'barehanded'
            ? player.accentColorHex
            : player.customAccentId && player.customAccentId !== 'crimson'
              ? player.accentColorHex
              : upg >= 3
                ? 0xf05a28
                : def.trailColor;
      playerTrail.material.uniforms.uEdgeColor.value.setHex(wHex);
    }
    player.getBladeBaseWorld(bladeBase);
    player.getBladeTipWorld(bladeTip);
    if (dropletTimer <= 0) {
      dropletTimer = 0.045;
      const flingDir = new THREE.Vector3(
        Math.sin(player.facingYaw) + (Math.random() - 0.5) * 0.9,
        0.25,
        Math.cos(player.facingYaw) + (Math.random() - 0.5) * 0.9
      ).normalize();
      impactVfx.spawnSwingDroplet(
        bladeTip,
        flingDir,
        player.attack.isKick ? 0xf2c248 : 0x0b0c10
      );
    }
  }
  playerTrail.update(simDt, {
    emitting: playerEmitting,
    baseWorld: playerEmitting ? bladeBase : null,
    tipWorld: playerEmitting ? bladeTip : null,
    intensity:
      (player.attack && player.attack.isHeavy ? 1.2 : 0.98) *
      (player.weaponUpgradeLevel >= 5 ? 1.35 : player.weaponUpgradeLevel >= 3 ? 1.15 : 1.0),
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

  // Engaged Boss Weapon Trails (including Kageyama's dual shadow sickles!)
  const bTarget = engagedBoss || activeBoss;
  const bossEmitting = Boolean(bTarget && bTarget.attack && bTarget.attack.phase === 'active');
  if (bTarget && bTarget.attack && bTarget.attack.flashType === 'blue') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0x0099ff);
    bossOffhandTrail.material.uniforms.uEdgeColor.value.setHex(0x0099ff);
  } else if (bTarget && bTarget.attack && bTarget.attack.flashType === 'red') {
    bossTrail.material.uniforms.uEdgeColor.value.setHex(0xff1a24);
    bossOffhandTrail.material.uniforms.uEdgeColor.value.setHex(0xff1a24);
  } else if (bTarget && bTarget.bossConfig) {
    const col =
      bTarget.phase >= 3 && bTarget.bossConfig.phase3TrailColor
        ? bTarget.bossConfig.phase3TrailColor
        : bTarget.phase >= 2
          ? bTarget.bossConfig.phase2TrailColor
          : bTarget.bossConfig.trailColor;
    bossTrail.material.uniforms.uEdgeColor.value.setHex(col);
    bossOffhandTrail.material.uniforms.uEdgeColor.value.setHex(col);
  }

  if (bossEmitting) {
    bTarget.getBladeBaseWorld(bladeBase);
    bTarget.getBladeTipWorld(bladeTip);
  }
  bossTrail.update(simDt, {
    emitting: bossEmitting,
    baseWorld: bossEmitting ? bladeBase : null,
    tipWorld: bossEmitting ? bladeTip : null,
    intensity: bTarget && bTarget.attack && (bTarget.attack.isHeavy || bTarget.attack.flashType) ? 1.25 : 0.95,
  });

  const bossOffEmitting = bossEmitting && bTarget.hasOffhandBlade();
  if (bossOffEmitting) {
    bTarget.getOffhandBladeBaseWorld(bladeBase);
    bTarget.getOffhandBladeTipWorld(bladeTip);
  }
  bossOffhandTrail.update(simDt, {
    emitting: bossOffEmitting,
    baseWorld: bossOffEmitting ? bladeBase : null,
    tipWorld: bossOffEmitting ? bladeTip : null,
    intensity: 0.95,
  });

  const vfxDt = dt * Math.max(timeScale, 0.55);
  impactVfx.update(vfxDt);
  const hardLockedEntity =
    lockOnCamera.isLockedOn && engagedBoss && !engagedBoss.isDead
      ? engagedBoss
      : lockOnCamera.isLockedOn && lockedRoamingEnemy && !lockedRoamingEnemy.isDead
        ? lockedRoamingEnemy
        : null;
  if (hardLockedEntity) {
    lockOnReticle.update(dt, hardLockedEntity, 'hard');
  } else if (combat.currentSoftTarget && !combat.currentSoftTarget.isDead) {
    lockOnReticle.update(dt, combat.currentSoftTarget, 'soft');
  } else {
    lockOnReticle.update(dt, null);
  }

  const camTargetPos = hardLockedEntity ? hardLockedEntity.position : null;
  const isSprintingForward =
    !combat.duelEnded && input.isSprinting() && axes.y > 0.35;
  playerCamAnchor.set(
    player.position.x,
    player.position.y + player.airHeight * 0.65,
    player.position.z
  );
  lockOnCamera.update(dt, playerCamAnchor, camTargetPos, { isSprintingForward });
  world.update(elapsedTime, dt, player.position);
  atmosphere.update(simDt, elapsedTime, { world, playerPos: player.position, player });

  // M25: 5-Act Regressor Chronicle Sync + 3 Dynamic World Events
  if (!isSparringDojo && !combat.duelEnded) {
    questSystem.updateDynamicEvents(simDt, {
      scene,
      playerPos: player.position,
      isSparringDojo,
      engagedBoss,
      ngPlusCycle,
      onStart: (ev) => {
        audio.playPhaseTransition();
        hud.showBanner(`WORLD EVENT · ${ev.title.toUpperCase()}`, `${ev.subtitle} · CHECK MINIMAP BEACON`, 3.8);
        if (questLogUI) questLogUI.updateTracker(player.position);
      },
      onComplete: (ev) => {
        const r = ev.reward || {};
        const lootCards = [];
        if (r.ink) {
          inventory.awardSpiritInk(r.ink, false);
          lootCards.push({ category: 'material', id: 'ink', name: 'SPIRIT INK', sub: 'WORLD EVENT', qty: r.ink, tier: 3 });
        }
        if (r.stones) {
          inventory.state.forgingStones = (inventory.state.forgingStones || 0) + r.stones;
          lootCards.push({ category: 'material', id: 'stone', name: 'FORGING STONES', sub: 'WORLD EVENT', qty: r.stones, tier: 3 });
        }
        if (r.pill) {
          inventory.addPill(r.pill, 1);
          hud.updatePill(inventory, player.pillBuffs);
          lootCards.push({ category: 'pill', id: r.pill, name: PILL_CATALOG[r.pill]?.shortName || 'ELIXIR', sub: 'WORLD EVENT', qty: 1, tier: 4 });
        }
        if (r.xp) {
          progression.addXp(r.xp);
          lootCards.push({ category: 'material', id: 'xp', name: 'CULTIVATION XP', sub: 'WORLD EVENT', qty: r.xp, tier: 3 });
        }
        audio.playPerfectDodge();
        triggerQiAbsorption(player.position, 20, 0xf5cf64);
        if (lootCards.length > 0) showLootToastCards(ev.title, 4, lootCards);
        hud.showBanner('WORLD EVENT CLEARED', `${ev.title.toUpperCase()} · REWARDS CLAIMED`, 3.6);
        if (questLogUI) questLogUI.updateTracker(player.position);
        autoSave();
      },
    });

    questSyncTimer += simDt;
    if (questSyncTimer >= 0.45) {
      questSyncTimer = 0;
      questSystem.syncWorldState({
        playerPos: player.position,
        inventory,
        slainBossIds,
        sovereignDefeated,
        factionSystem,
      });
      if (questLogUI) questLogUI.updateTracker(player.position);
    }
  }

  // M25: Subtle Spatial Ambient World Foley (river/lake water, bamboo breeze, village murmur, temple chimes)
  {
    const px = player.position.x;
    const pz = player.position.z;
    const dRiver = Math.abs(pz - getRiverCenterZ(px));
    let dWater = Math.max(0, dRiver - RIVER_HALF_WIDTH);
    for (let i = 0; i < BIOME_LAKES.length; i++) {
      const lk = BIOME_LAKES[i];
      const dLk = Math.max(0, Math.hypot(px - lk.x, pz - lk.z) - lk.radius);
      if (dLk < dWater) dWater = dLk;
    }
    const waterProx = Math.max(0, 1 - dWater / 42);
    const biomeNow = getBiomeAt(px, pz);
    const bambooProx = biomeNow === 'bamboo' ? 0.9 : biomeNow === 'ginkgo' ? 0.65 : 0.25;
    let minVillageDist = 9999;
    for (let i = 0; i < VILLAGES.length; i++) {
      const v = VILLAGES[i];
      const dv = Math.hypot(px - v.x, pz - v.z);
      if (dv < minVillageDist) minVillageDist = dv;
    }
    const villageProx = Math.max(0, 1 - minVillageDist / 105);
    const dShrine = Math.min(
      Math.hypot(px - WORLD_LANDMARKS.shrine.x, pz - WORLD_LANDMARKS.shrine.z),
      Math.hypot(px - SEAL_ALTAR_POS.x, pz - SEAL_ALTAR_POS.z)
    );
    const shrineProx = Math.max(0, 1 - dShrine / 55);
    audio.updateSpatialFoley(dt, {
      waterProx,
      bambooProx,
      villageProx,
      shrineProx,
      inCombat: Boolean(engagedBoss || anyRoamingAggro),
    });
  }

  hud.update(dt, {
    player,
    boss: activeBoss,
    stats: combat.stats,
    traversalStatus: mountSystem.isMounted
      ? `MOUNTED · ${MOUNT_CATALOG[mountSystem.activeMountId]?.shortName || 'STEED'}`
      : traversal.getStatusLabel(),
  });
  minimap.update(
    player.position,
    player.facingYaw,
    bosses,
    world.chests,
    isSparringDojo ? [] : roamingEnemies,
    isSparringDojo ? null : questSystem.activeEvent
  );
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

  if (ricePaperPass) {
    ricePaperPass.uniforms.uTime.value = elapsedTime;
  }
  if (qualityMode === 'performance' || !composer) {
    renderer.render(scene, lockOnCamera.camera);
  } else {
    try {
      composer.render();
    } catch {
      composer = null;
      renderer.render(scene, lockOnCamera.camera);
    }
  }
  updateStatsUI(rawDt);
}

// Hydrate active save slot at startup & sync initial Now Playing display
loadActiveSaveSlot();
titleScreen.renderSaveSlots();
flowMedia._emitTrackChange();

requestAnimationFrame(animate);
