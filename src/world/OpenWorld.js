import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';
import waterVert from '../shaders/water.vert.glsl?raw';
import waterFrag from '../shaders/water.frag.glsl?raw';
import { applyInkOutline, syncInkOutlineFog } from '../vfx/InkStyle.js';
import { TREASURE_CHESTS } from '../progression/Inventory.js';

export const WORLD_SIZE = 10000;
export const WORLD_BOUND = 4800;
export const RIVER_HALF_WIDTH = 14.0;
export const WATER_LEVEL = -0.68;
export const BLACKSMITH_POS = { x: -513.8, z: 917.0 };
export const SEAL_ALTAR_POS = { x: 0, z: -280 };
// M22: Non-central Dense Bamboo Forest Broken-Hut Regressor Start in SW Foothills of the 10000x10000 realm!
export const BROKEN_HUT_POS = { x: -1400, z: 1500 };
export const FORKROAD_POS = { x: -1372, z: 1472 };
export const SPAWN_TERRACE_POS = { x: -1396, z: 1496, yaw: Math.PI * 0.78 };

export function getRiverCenterZ(x) {
  return -80 + Math.sin(x * 0.0022) * 140.0 + Math.cos(x * 0.0011) * 45.0;
}

export const WORLD_LANDMARKS = {
  bambooHut: { name: 'Ruined Bamboo Hut (Regressor Awakening)', x: -1400, z: 1500, radius: 22 },
  shrine: { name: 'Wayfarer Sakura Sanctuary', x: -520, z: 920, radius: 16 },
  sealAltar: { name: 'Ancient Ink Seal Altar', x: 0, z: -280, radius: 14 },
  bossArena: { name: 'Crimson Maple Ruins', x: 0, z: -2250, radius: 24 },
  bambooGrove: { name: 'Emerald Bamboo Sea', x: 1950, z: 420, radius: 24 },
  mountainSummit: { name: 'Golden Ginkgo Summit', x: -2350, z: -560, radius: 24 },
  shadowGorge: { name: 'Indigo Wisteria Gorge', x: -2550, z: 1180, radius: 26 },
  skyPavilion: { name: 'Orthodox Sky-Pavilion Terrace', x: 3150, z: -2850, radius: 29 },
  crimsonRavine: { name: 'Unorthodox Crimson Ravine', x: 3050, z: 2750, radius: 29 },
  lotusPavilion: { name: 'Moonlit Lotus Pavilion', x: 1250, z: 2050, radius: 28 },
  dragonCataract: { name: 'Jade Dragon Cataract Basin', x: -1350, z: -2950, radius: 32 },
  demonAltar: { name: 'Obsidian Demon Altar', x: -3250, z: -2950, radius: 30 },
  // M22: Two Structured Rectangular Grid-Planned Murim Towns (48 Distinct Buildings Total!)
  blossomTown: { name: 'Blossom-Creek Market Town', x: -1180, z: 1290, radius: 66, safeRadius: 72, halfW: 58, halfD: 50 },
  cloudMistOutpost: { name: 'Cloud-Mist Ridge Outpost', x: -1280, z: -820, radius: 66, safeRadius: 72, halfW: 58, halfD: 50 },
};

// M22: Bright Sandy/Dirt Forkroads & Wide Regional Highways across the 10000x10000 realm!
export const WORLD_ROADS = [
  // 1. Broken Hut Clearing -> Natural Forkroad Signpost
  {
    id: 'hut_exit',
    width: 5.4,
    points: [
      [-1400, 1500],
      [-1386, 1486],
      [-1372, 1472],
    ],
  },
  // 2. Left / North-East Fork: Forkroad -> Blossom-Creek Town -> Wisteria Bridge -> Cloud-Mist Town -> Heavenly Demon Citadel
  {
    id: 'left_fork_village',
    width: 6.4,
    points: [
      [-1372, 1472],
      [-1295, 1396],
      [-1180, 1344],
      [-1180, 1290],
      [-1180, 1236],
      [-1240, 620],
      [-1280, 60],
      [-1280, -340],
      [-1280, -820],
      [-2150, -1720],
      [-3250, -2892],
    ],
  },
  // 3. Right / East Fork: Forkroad -> Sakura Mirror Lake -> Wayfarer Sakura Sanctuary
  {
    id: 'right_fork_shrine',
    width: 6.0,
    points: [
      [-1372, 1472],
      [-1230, 1472],
      [-1080, 1432],
      [-820, 1210],
      [-520, 920],
    ],
  },
  // 4. Central Pilgrimage Highway: Wayfarer Shrine -> Ink-Span Bridge -> Seal Altar -> Crimson Maple Ruins
  {
    id: 'central_highway',
    width: 7.0,
    points: [
      [-520, 920],
      [-220, 480],
      [0, 60],
      [0, -280],
      [0, -1250],
      [0, -2250],
    ],
  },
  // 5. Eastern Bamboo & Orthodox Sky Highway: Shrine -> Emerald Bamboo Sea -> Emerald Bridge -> Orthodox Citadel Gate
  {
    id: 'east_orthodox',
    width: 6.6,
    points: [
      [-520, 920],
      [680, 660],
      [1950, 420],
      [1850, 60],
      [1850, -480],
      [2520, -1620],
      [3150, -2794],
    ],
  },
  // 6. Southeastern Ravine Highway: Sakura Mirror Lake -> Moonlit Lotus Pavilion -> Unorthodox Fortress Gate
  {
    id: 'south_unorthodox',
    width: 6.4,
    points: [
      [-1080, 1432],
      [-80, 1780],
      [1250, 2050],
      [2180, 2380],
      [3050, 2694],
    ],
  },
  // 7. Western Gorge, Golden Ginkgo Summit & Jade Dragon Spurs
  {
    id: 'west_gorge_spur',
    width: 5.8,
    points: [
      [-1238, 1290],
      [-1880, 1235],
      [-2550, 1180],
    ],
  },
  {
    id: 'west_summit_spur',
    width: 5.8,
    points: [
      [-1338, -820],
      [-1860, -690],
      [-2350, -560],
    ],
  },
  {
    id: 'north_dragon_spur',
    width: 5.8,
    points: [
      [0, -2250],
      [-720, -2620],
      [-1350, -2950],
    ],
  },
];

function distToSegment(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const wx = px - ax;
  const wz = pz - az;
  const lenSq = vx * vx + vz * vz;
  let t = lenSq > 0.0001 ? (wx * vx + wz * vz) / lenSq : 0;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + vx * t;
  const cz = az + vz * t;
  return Math.hypot(px - cx, pz - cz);
}

export function getRoadInfoAt(x, z) {
  let minD = 9999;
  let roadWidth = 4.2;
  for (let r = 0; r < WORLD_ROADS.length; r++) {
    const road = WORLD_ROADS[r];
    const pts = road.points;
    for (let i = 0; i < pts.length - 1; i++) {
      const d = distToSegment(x, z, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      if (d < minD) {
        minD = d;
        roadWidth = road.width;
      }
    }
  }
  return { dist: minD, width: roadWidth, onRoad: minD <= roadWidth };
}

export const VILLAGES = [
  {
    id: 'blossomTown',
    name: 'Blossom-Creek Market Town',
    shortName: 'BLOSSOM-CREEK TOWN',
    seal: '花渓',
    x: -1180,
    z: 1290,
    radius: 66,
    safeRadius: 72,
    halfW: 58,
    halfD: 50,
    elevation: 0.55,
    fastTravelPos: { x: -1180, z: 1338 },
  },
  {
    id: 'cloudMistOutpost',
    name: 'Cloud-Mist Ridge Outpost',
    shortName: 'CLOUD-MIST OUTPOST',
    seal: '雲霧',
    x: -1280,
    z: -820,
    radius: 66,
    safeRadius: 72,
    halfW: 58,
    halfD: 50,
    elevation: 4.1,
    fastTravelPos: { x: -1280, z: -772 },
  },
];

export function isInVillageSafeZone(x, z) {
  for (let i = 0; i < VILLAGES.length; i++) {
    const v = VILLAGES[i];
    if (Math.abs(x - v.x) <= (v.halfW || v.safeRadius) + 8 && Math.abs(z - v.z) <= (v.halfD || v.safeRadius) + 8) {
      return v;
    }
  }
  return null;
}

// M20/M22: The Three Great Murim Faction Strongholds across the 10000x10000 realm!
export const FACTION_STRONGHOLDS = [
  {
    id: 'demon',
    name: 'Nine-Nether Obsidian Citadel',
    factionName: 'Heavenly Demon Cult',
    shortName: 'HEAVENLY DEMON CASTLE',
    seal: '天魔',
    leaderId: 'heavenly-demon',
    leaderName: 'Mo Tianxuan',
    x: -3250,
    z: -2950,
    radius: 58,
    elevation: 8.4,
    gatePos: { x: -3250, z: -2892 },
    mapColor: '#a836ff',
    fillColor: 'rgba(154, 48, 224, 0.24)',
    scenicTrack: 'scenic-10.mp3',
    battleTrack: 'battle-10.mp3',
  },
  {
    id: 'orthodox',
    name: 'Ten-Thousand-Sword White-Jade Pavilion',
    factionName: 'Orthodox Alliance',
    shortName: 'ORTHODOX SKY CITADEL',
    seal: '正派',
    leaderId: 'sword-saint',
    leaderName: 'Sword Saint Qingfeng',
    x: 3150,
    z: -2850,
    radius: 56,
    elevation: 5.8,
    gatePos: { x: 3150, z: -2794 },
    mapColor: '#48b8f0',
    fillColor: 'rgba(72, 184, 240, 0.22)',
    scenicTrack: 'scenic-8.mp3',
    battleTrack: 'battle-8.mp3',
  },
  {
    id: 'unorthodox',
    name: 'Black-Iron Ravine Stronghold',
    factionName: 'Unorthodox Alliance',
    shortName: 'UNORTHODOX FORTRESS',
    seal: '邪派',
    leaderId: 'blood-warlord',
    leaderName: 'Scarlet Cleaver Baoshan',
    x: 3050,
    z: 2750,
    radius: 56,
    elevation: 1.5,
    gatePos: { x: 3050, z: 2694 },
    mapColor: '#e63238',
    fillColor: 'rgba(230, 50, 56, 0.22)',
    scenicTrack: 'scenic-9.mp3',
    battleTrack: 'battle-9.mp3',
  },
];

export function getFactionStrongholdAt(x, z) {
  for (let i = 0; i < FACTION_STRONGHOLDS.length; i++) {
    const s = FACTION_STRONGHOLDS[i];
    if (Math.hypot(x - s.x, z - s.z) <= s.radius + 4) {
      return s;
    }
  }
  return null;
}

// 3 Scenic Swimmable Reflection Lakes across the 10000x10000 realm (depth > 2.8m)
export const BIOME_LAKES = [
  {
    id: 'sakuraLake',
    name: 'Sakura Mirror Lake',
    x: -1080,
    z: 1490,
    radius: 38,
    waterLevel: WATER_LEVEL,
  },
  {
    id: 'bambooLake',
    name: 'Jade Lotus Lake',
    x: 2150,
    z: -960,
    radius: 46,
    waterLevel: WATER_LEVEL,
  },
  {
    id: 'wisteriaLake',
    name: 'Wisteria Reflection Lake',
    x: -3150,
    z: 1520,
    radius: 42,
    waterLevel: WATER_LEVEL,
  },
];

// Stepped rugged climbable cliff plateaus & terraced overlook bluffs
export const CLIMBABLE_PLATEAUS = [
  {
    id: 'overlookCliff',
    name: 'Wayfarer Overlook Cliff',
    x: -820,
    z: 1180,
    radius: 22.0,
    rimWidth: 5.0,
    height: 7.5,
  },
  {
    id: 'bambooCrag',
    name: 'Emerald Canyon Bluff',
    x: 1450,
    z: 1120,
    radius: 24.0,
    rimWidth: 5.5,
    height: 9.0,
  },
  {
    id: 'mapleCrag',
    name: 'Scarlet Watchtower Crag',
    x: 980,
    z: -1550,
    radius: 24.0,
    rimWidth: 5.5,
    height: 9.8,
  },
  {
    id: 'ginkgoTerrace',
    name: 'Ginkgo Switchback Step',
    x: -1820,
    z: -280,
    radius: 26.0,
    rimWidth: 5.8,
    height: 7.8,
  },
];

export const BRIDGES = [
  {
    name: 'Ink-Span Bridge',
    x: 0,
    zCenter: getRiverCenterZ(0),
    halfWidth: 4.5,
    halfLength: 18.0,
    archHeight: 3.1,
  },
  {
    name: 'Emerald Crossing Bridge',
    x: 1850,
    zCenter: getRiverCenterZ(1850),
    halfWidth: 4.2,
    halfLength: 18.0,
    archHeight: 2.9,
  },
  {
    name: 'Wisteria Span Bridge',
    x: -1280,
    zCenter: getRiverCenterZ(-1280),
    halfWidth: 4.2,
    halfLength: 18.0,
    archHeight: 2.9,
  },
];

// === Spatial-Grid Accelerated Solid World Collider Registry (Anti-Clipping Pass) ===
const COLLIDER_CELL_SIZE = 16;
let _globalColliders = [];
let _colliderGrid = new Map();

function _resetGlobalColliders() {
  _globalColliders = [];
  _colliderGrid = new Map();
}

function _addGlobalCollider(c) {
  _globalColliders.push(c);
  const pad = c.type === 'box' ? Math.max(c.halfW, c.halfD) : c.radius;
  const minCX = Math.floor((c.x - pad) / COLLIDER_CELL_SIZE);
  const maxCX = Math.floor((c.x + pad) / COLLIDER_CELL_SIZE);
  const minCZ = Math.floor((c.z - pad) / COLLIDER_CELL_SIZE);
  const maxCZ = Math.floor((c.z + pad) / COLLIDER_CELL_SIZE);
  for (let cx = minCX; cx <= maxCX; cx++) {
    for (let cz = minCZ; cz <= maxCZ; cz++) {
      const key = `${cx},${cz}`;
      let bucket = _colliderGrid.get(key);
      if (!bucket) {
        bucket = [];
        _colliderGrid.set(key, bucket);
      }
      bucket.push(c);
    }
  }
}

export function getWorldColliders() {
  return _globalColliders;
}

export function queryNearbyColliders(x, z, searchRadius = 2.0) {
  const minCX = Math.floor((x - searchRadius) / COLLIDER_CELL_SIZE);
  const maxCX = Math.floor((x + searchRadius) / COLLIDER_CELL_SIZE);
  const minCZ = Math.floor((z - searchRadius) / COLLIDER_CELL_SIZE);
  const maxCZ = Math.floor((z + searchRadius) / COLLIDER_CELL_SIZE);
  const seen = new Set();
  const out = [];
  for (let cx = minCX; cx <= maxCX; cx++) {
    for (let cz = minCZ; cz <= maxCZ; cz++) {
      const bucket = _colliderGrid.get(`${cx},${cz}`);
      if (!bucket) continue;
      for (let i = 0; i < bucket.length; i++) {
        const c = bucket[i];
        if (!seen.has(c)) {
          seen.add(c);
          out.push(c);
        }
      }
    }
  }
  return out;
}

// Vibrant Ghost of Tsushima / Okami-inspired Biome Atmospheric Palettes
const BIOME_PALETTES = {
  sakura: {
    name: 'WAYFARER SAKURA SANCTUARY',
    fog: new THREE.Color(0xf4e4dc),
    skyTop: new THREE.Color(0x6da8dc),
    skyHorizon: new THREE.Color(0xfce6da),
    sun: new THREE.Color(0xffdfa8),
    hemiSky: new THREE.Color(0xfff4ea),
    hemiGround: new THREE.Color(0x88a47c),
    petalHex: 0xffa6ca,
  },
  bamboo: {
    name: 'EMERALD BAMBOO SEA',
    fog: new THREE.Color(0xd2e8d8),
    skyTop: new THREE.Color(0x4b9478),
    skyHorizon: new THREE.Color(0xdcf0df),
    sun: new THREE.Color(0xfff0b8),
    hemiSky: new THREE.Color(0xe6f8e8),
    hemiGround: new THREE.Color(0x4a7a52),
    petalHex: 0x62c478,
  },
  maple: {
    name: 'CRIMSON MAPLE RUINS',
    fog: new THREE.Color(0xedd2c4),
    skyTop: new THREE.Color(0x826c8c),
    skyHorizon: new THREE.Color(0xf5c8ae),
    sun: new THREE.Color(0xffb880),
    hemiSky: new THREE.Color(0xffe4d2),
    hemiGround: new THREE.Color(0x8f4e3c),
    petalHex: 0xe6362e,
  },
  ginkgo: {
    name: 'GOLDEN GINKGO SUMMIT',
    fog: new THREE.Color(0xe6e4d4),
    skyTop: new THREE.Color(0x4c88c4),
    skyHorizon: new THREE.Color(0xf4ebd0),
    sun: new THREE.Color(0xffe696),
    hemiSky: new THREE.Color(0xf8f4df),
    hemiGround: new THREE.Color(0x8a825c),
    petalHex: 0xffcf40,
  },
  wisteria: {
    name: 'INDIGO WISTERIA GORGE',
    fog: new THREE.Color(0xb8b2d6),
    skyTop: new THREE.Color(0x363268),
    skyHorizon: new THREE.Color(0xc4b8e6),
    sun: new THREE.Color(0xd8c8ff),
    hemiSky: new THREE.Color(0xdcd4f8),
    hemiGround: new THREE.Color(0x4a4268),
    petalHex: 0xb788ff,
  },
};

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Returns normalized blend weights across the 5 colorful biomes on the 640x640 realm.
 */
export function getBiomeWeights(x, z) {
  const centers = {
    sakura: { x: -520, z: 920, r: 960 },
    bamboo: { x: 1950, z: 420, r: 1650 },
    maple: { x: 0, z: -2250, r: 1750 },
    ginkgo: { x: -2350, z: -560, r: 1650 },
    wisteria: { x: -2550, z: 1180, r: 1450 },
  };
  const weights = {};
  let sum = 0;
  for (const [key, c] of Object.entries(centers)) {
    const d = Math.hypot(x - c.x, z - c.z);
    const w = Math.exp(-(d * d) / (2 * c.r * c.r));
    weights[key] = w;
    sum += w;
  }
  // M21/M22: Lush Emerald Bamboo Foothills around the Broken-Hut Regressor Starting Clearing!
  const dStartBamboo = Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z);
  const startBambooW = Math.exp(-(dStartBamboo * dStartBamboo) / (2 * 260 * 260)) * 2.2;
  weights.bamboo += startBambooW;
  sum += startBambooW;

  if (sum < 0.0001) {
    weights.bamboo = 1;
    return weights;
  }
  for (const k of Object.keys(weights)) {
    weights[k] /= sum;
  }
  return weights;
}

export function getBiomeAt(x, z) {
  const w = getBiomeWeights(x, z);
  let bestKey = 'sakura';
  let bestVal = -1;
  for (const [k, v] of Object.entries(w)) {
    if (v > bestVal) {
      bestVal = v;
      bestKey = k;
    }
  }
  return bestKey;
}

/**
 * Checks whether (x, z) is on a walkable arched wooden bridge and returns its deck height.
 */
export function sampleBridgeHeight(x, z) {
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    if (Math.abs(x - b.x) <= b.halfWidth && Math.abs(z - b.zCenter) <= b.halfLength) {
      const t = (z - (b.zCenter - b.halfLength)) / (b.halfLength * 2);
      return Math.sin(Math.max(0, Math.min(1, t)) * Math.PI) * b.archHeight + 0.08;
    }
  }
  return null;
}

/**
 * Pure ground height (excluding bridge decks) for the rugged 640x640 multi-elevation terrain.
 */
export function getGroundOnlyHeight(x, z) {
  const dHut = Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z);
  const dShrine = Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z);
  const dAltar = Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z);
  const dBoss = Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z);
  const dBamboo = Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z);
  const dSummit = Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z);
  const dGorge = Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z);
  const dSky = Math.hypot(x - WORLD_LANDMARKS.skyPavilion.x, z - WORLD_LANDMARKS.skyPavilion.z);
  const dRavine = Math.hypot(x - WORLD_LANDMARKS.crimsonRavine.x, z - WORLD_LANDMARKS.crimsonRavine.z);
  const dLotus = Math.hypot(x - WORLD_LANDMARKS.lotusPavilion.x, z - WORLD_LANDMARKS.lotusPavilion.z);
  const dDragon = Math.hypot(x - WORLD_LANDMARKS.dragonCataract.x, z - WORLD_LANDMARKS.dragonCataract.z);
  const dDemon = Math.hypot(x - WORLD_LANDMARKS.demonAltar.x, z - WORLD_LANDMARKS.demonAltar.z);

  // Rectangular distance masks for the 2 structured rectangular Murim Towns (116x100m flat pads!)
  const rectDist = (px, pz, lm) =>
    Math.max(0, Math.abs(px - lm.x) - (lm.halfW || 56), Math.abs(pz - lm.z) - (lm.halfD || 48));
  const dBlossomRect = rectDist(x, z, WORLD_LANDMARKS.blossomTown);
  const dCloudMistRect = rectDist(x, z, WORLD_LANDMARKS.cloudMistOutpost);

  const flatMask =
    smoothstep(24, 42, dHut) *
    smoothstep(18, 34, dShrine) *
    smoothstep(16, 30, dAltar) *
    smoothstep(28, 46, dBoss) *
    smoothstep(28, 46, dBamboo) *
    smoothstep(28, 46, dSummit) *
    smoothstep(30, 48, dGorge) *
    smoothstep(60, 78, dSky) *
    smoothstep(60, 78, dRavine) *
    smoothstep(32, 50, dLotus) *
    smoothstep(36, 56, dDragon) *
    smoothstep(62, 80, dDemon) *
    smoothstep(6, 22, dBlossomRect) *
    smoothstep(6, 22, dCloudMistRect);

  // Broad sweeping valleys, rolling foothills & distant mountain ridges across 10000x10000
  let h =
    (Math.sin(x * 0.0038) * Math.cos(z * 0.0041) * 9.5 +
      Math.sin((x + z) * 0.0021) * 6.5 +
      Math.sin(x * 0.014) * Math.cos(z * 0.015) * 2.4 +
      Math.cos(x * 0.032 - z * 0.025) * 0.72) *
    flatMask;

  // Keep roads gently graded for smooth mount galloping!
  const roadInfo = getRoadInfoAt(x, z);
  if (roadInfo.dist < roadInfo.width + 10) {
    const grade = 1 - smoothstep(roadInfo.width, roadInfo.width + 10, roadInfo.dist);
    h = THREE.MathUtils.lerp(h, Math.max(0.8, Math.min(8.0, h * 0.52 + 1.1)), grade * 0.65);
  }

  // Golden Ginkgo & Pine Summit — alpine peak (-2350, -560)
  const summitLift = (1 - smoothstep(28, 120, dSummit)) * 16.5;
  h += summitLift;

  // Elevated terraced northern approach to Crimson Maple Ruins (0, -2250)
  const mapleLift = (1 - smoothstep(28, 110, dBoss)) * 6.0;
  h += mapleLift;

  // Stepped Climbable Cliff Plateaus
  for (let i = 0; i < CLIMBABLE_PLATEAUS.length; i++) {
    const p = CLIMBABLE_PLATEAUS[i];
    const dp = Math.hypot(x - p.x, z - p.z);
    if (dp < p.radius + p.rimWidth + 2) {
      const plateauMask = 1 - smoothstep(p.radius, p.radius + p.rimWidth, dp);
      h = Math.max(h, p.height * plateauMask + h * (1 - plateauMask));
    }
  }

  // Indigo Wisteria Gorge sculpted climbable perimeter rim strictly outside 32m (open NE entry)
  if (dGorge > 32 && dGorge < 78) {
    const ang = Math.atan2(z - WORLD_LANDMARKS.shadowGorge.z, x - WORLD_LANDMARKS.shadowGorge.x);
    let dAng = ang - (-0.42);
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    const entryOpen = smoothstep(0.42, 0.95, Math.abs(dAng));
    const rimRing = smoothstep(32, 40, dGorge) * (1 - smoothstep(56, 78, dGorge));
    h += rimRing * entryOpen * 8.4;
  }
  if (dGorge < 44) h = THREE.MathUtils.lerp(0.35, h, smoothstep(29.0, 44.0, dGorge));

  // Flat clearing for the Regressor Broken Bamboo Hut (-1400, 1500) & Wayfarer Shrine (-520, 920)
  if (dHut < 42) h = THREE.MathUtils.lerp(1.25, h, smoothstep(24.0, 42.0, dHut));
  if (dShrine < 34) h = THREE.MathUtils.lerp(0.6, h, smoothstep(18.0, 34.0, dShrine));

  // Spacious flat stronghold plateaus, arenas & rectangular towns
  if (dSky < 78) h = THREE.MathUtils.lerp(5.8, h, smoothstep(60.0, 78.0, dSky));
  if (dRavine < 78) h = THREE.MathUtils.lerp(1.5, h, smoothstep(60.0, 78.0, dRavine));
  if (dLotus < 50) h = THREE.MathUtils.lerp(0.85, h, smoothstep(32.0, 50.0, dLotus));
  if (dDragon < 56) h = THREE.MathUtils.lerp(2.4, h, smoothstep(36.0, 56.0, dDragon));
  if (dDemon < 80) h = THREE.MathUtils.lerp(8.4, h, smoothstep(62.0, 80.0, dDemon));
  if (dBlossomRect < 22) h = THREE.MathUtils.lerp(0.55, h, smoothstep(6.0, 22.0, dBlossomRect));
  if (dCloudMistRect < 22) h = THREE.MathUtils.lerp(4.1, h, smoothstep(6.0, 22.0, dCloudMistRect));

  // Perimeter Shan Shui rising mountain cliffs near 10000x10000 world edges
  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > 4550) {
    h += smoothstep(4550, 4980, edgeDist) * 120.0;
  }

  // Carve deep swimmable winding Jade River Gorge
  const riverZ = getRiverCenterZ(x);
  const dRiver = Math.abs(z - riverZ);
  if (dRiver < RIVER_HALF_WIDTH + 9.0) {
    const carve = 1 - smoothstep(RIVER_HALF_WIDTH - 1.4, RIVER_HALF_WIDTH + 9.0, dRiver);
    h = THREE.MathUtils.lerp(h, -3.6, carve);
  }

  // Carve 3 deep scenic Biome Reflection Lakes
  for (let i = 0; i < BIOME_LAKES.length; i++) {
    const lk = BIOME_LAKES[i];
    const dl = Math.hypot(x - lk.x, z - lk.z);
    if (dl < lk.radius + 9.0) {
      const lakeCarve = 1 - smoothstep(lk.radius - 4.0, lk.radius + 9.0, dl);
      h = THREE.MathUtils.lerp(h, -3.7, lakeCarve);
    }
  }

  return h;
}

export function getTerrainHeight(x, z) {
  const bridgeY = sampleBridgeHeight(x, z);
  if (bridgeY !== null) return bridgeY;
  return getGroundOnlyHeight(x, z);
}

/**
 * Queries water surface level and water depth at (x, z) across the winding river & all 3 biome lakes.
 */
export function getWaterSurfaceAt(x, z) {
  const bridgeY = sampleBridgeHeight(x, z);
  if (bridgeY !== null) {
    return { inWater: false, waterLevel: WATER_LEVEL, depth: 0 };
  }

  const groundY = getGroundOnlyHeight(x, z);
  const depth = Math.max(0, WATER_LEVEL - groundY);
  if (depth <= 0.02) {
    return { inWater: false, waterLevel: WATER_LEVEL, depth: 0 };
  }

  // Confirm inside either the river corridor or one of the 3 biome lakes
  const dRiver = Math.abs(z - getRiverCenterZ(x));
  if (dRiver <= RIVER_HALF_WIDTH + 6.5) {
    return { inWater: true, waterLevel: WATER_LEVEL, depth };
  }
  for (let i = 0; i < BIOME_LAKES.length; i++) {
    const lk = BIOME_LAKES[i];
    if (Math.hypot(x - lk.x, z - lk.z) <= lk.radius + 7.5) {
      return { inWater: true, waterLevel: lk.waterLevel, depth };
    }
  }
  return { inWater: false, waterLevel: WATER_LEVEL, depth: 0 };
}

/**
 * Resolves world bounds, bridge rails, solid cylinder/box prop colliders, and optional water bank walls.
 * Pass { allowWater: true } for the player so Swimming Mode activates smoothly; enemies keep allowWater: false.
 */
export function resolveWorldCollision(
  pos,
  radius = 0.55,
  { allowWater = false, skipGroundSnap = false } = {}
) {
  pos.x = THREE.MathUtils.clamp(pos.x, -WORLD_BOUND + radius, WORLD_BOUND - radius);
  pos.z = THREE.MathUtils.clamp(pos.z, -WORLD_BOUND + radius, WORLD_BOUND - radius);

  // 1. Walkable arched bridges (clamp cleanly within railings when on deck)
  let onBridge = false;
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    const deckY = sampleBridgeHeight(pos.x, pos.z);
    if (
      deckY !== null &&
      Math.abs(pos.z - b.zCenter) <= b.halfLength - 0.25 &&
      Math.abs(pos.x - b.x) <= b.halfWidth + 1.2 &&
      (!skipGroundSnap || pos.y >= WATER_LEVEL + 0.2)
    ) {
      const innerHalf = b.halfWidth - radius - 0.14;
      pos.x = THREE.MathUtils.clamp(pos.x, b.x - innerHalf, b.x + innerHalf);
      if (!skipGroundSnap) pos.y = getTerrainHeight(pos.x, pos.z);
      onBridge = true;
      break;
    }
  }

  // 2. Keep non-swimming entities (roaming enemies / bosses) out of deep water channels & lakes
  if (!onBridge && !allowWater) {
    const riverZ = getRiverCenterZ(pos.x);
    const dz = pos.z - riverZ;
    const minBankDist = RIVER_HALF_WIDTH + 0.4 + radius;
    if (Math.abs(dz) < minBankDist) {
      pos.z = riverZ + (dz >= 0 ? minBankDist : -minBankDist);
    }
    for (let i = 0; i < BIOME_LAKES.length; i++) {
      const lk = BIOME_LAKES[i];
      const dx = pos.x - lk.x;
      const dlz = pos.z - lk.z;
      const d = Math.hypot(dx, dlz);
      const minLakeDist = lk.radius + 1.2 + radius;
      if (d < minLakeDist && d > 0.001) {
        pos.x = lk.x + (dx / d) * minLakeDist;
        pos.z = lk.z + (dlz / d) * minLakeDist;
      }
    }
  }

  // 3. Spatial-Grid Solid World Colliders (boulders, pillars, pagoda, torii, trunks, chests, arches)
  const nearby = queryNearbyColliders(pos.x, pos.z, radius + 3.2);
  for (let i = 0; i < nearby.length; i++) {
    const c = nearby[i];
    // Allow passing cleanly over low obstacles when jumping/climbing above their top
    if (pos.y > c.maxY + 0.25 || pos.y + 1.8 < c.minY) continue;

    if (c.type === 'cylinder') {
      const dx = pos.x - c.x;
      const dz = pos.z - c.z;
      const minD = c.radius + radius;
      const distSq = dx * dx + dz * dz;
      if (distSq < minD * minD) {
        if (distSq > 0.00001) {
          const dist = Math.sqrt(distSq);
          pos.x = c.x + (dx / dist) * minD;
          pos.z = c.z + (dz / dist) * minD;
        } else {
          pos.x += minD;
        }
      }
    } else if (c.type === 'box') {
      const closestX = THREE.MathUtils.clamp(pos.x, c.x - c.halfW, c.x + c.halfW);
      const closestZ = THREE.MathUtils.clamp(pos.z, c.z - c.halfD, c.z + c.halfD);
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        if (distSq > 0.00001) {
          const dist = Math.sqrt(distSq);
          const push = radius - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          // Inside box: push along shallowest axis
          const penX = c.halfW + radius - Math.abs(pos.x - c.x);
          const penZ = c.halfD + radius - Math.abs(pos.z - c.z);
          if (penX < penZ) {
            pos.x = c.x + (pos.x >= c.x ? c.halfW + radius : -(c.halfW + radius));
          } else {
            pos.z = c.z + (pos.z >= c.z ? c.halfD + radius : -(c.halfD + radius));
          }
        }
      }
    }
  }

  if (!skipGroundSnap && !onBridge) {
    pos.y = getTerrainHeight(pos.x, pos.z);
  }
}

function createBossRingTexture(accentHex = '#c9262e') {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  ctx.clearRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(half, half, 40, half, half, half - 14);
  grad.addColorStop(0, 'rgba(240, 234, 222, 0.72)');
  grad.addColorStop(0.74, 'rgba(205, 198, 185, 0.62)');
  grad.addColorStop(1, 'rgba(180, 174, 162, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half - 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(20, 22, 28, 0.84)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = 12 - i * 2.2;
    ctx.beginPath();
    ctx.arc(half, half, half - 62 + i * 3, 0.14 + i * 0.04, Math.PI * 1.88 - i * 0.03);
    ctx.stroke();
  }

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(half, half, half * 0.56, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class OpenWorld {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.lanternCores = [];
    this.lanternLights = [];
    this.bambooStalks = [];
    this.mistPlanes = [];
    this.clothBanners = [];
    this.chests = [];
    this.sunbeams = [];
    this.wisteriaWisps = null;

    // Reset and populate solid anti-clipping collider registry
    _resetGlobalColliders();
    this.colliders = _globalColliders;

    this.rainMaterial = null;
    this.rainGeometry = null;
    this.rainPoints = null;
    this.totalRainCount = 1600;
    this.waterMaterial = null;

    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this.targetPhase3 = 0;
    this.phase3Blend = 0;

    this._curFog = BIOME_PALETTES.sakura.fog.clone();
    this._curSkyTop = BIOME_PALETTES.sakura.skyTop.clone();
    this._curSkyHorizon = BIOME_PALETTES.sakura.skyHorizon.clone();
    this._curSun = BIOME_PALETTES.sakura.sun.clone();
    this._curHemiSky = BIOME_PALETTES.sakura.hemiSky.clone();
    this._curHemiGround = BIOME_PALETTES.sakura.hemiGround.clone();
    this._curPetalCol = new THREE.Color(BIOME_PALETTES.sakura.petalHex);

    this._fogP2 = new THREE.Color(0xc98a7e);
    this._fogP3 = new THREE.Color(0x28141a);
    this._sunP2 = new THREE.Color(0xff9466);
    this._sunP3 = new THREE.Color(0xffb838);
    this._skyTopP2 = new THREE.Color(0x522634);
    this._skyTopP3 = new THREE.Color(0x160a12);

    this._setupAtmosphereAndSky();
    this._buildTerrainMesh();
    this._buildRiverAndLakeWater();
    this._buildArchedBridges();
    this._buildWayfarerSanctuary();
    this._buildSealAltar();
    this._buildBlacksmithNPC();
    this._buildTreasureChests();
    this._buildRegionalLandmarks();
    this._buildM17BossArenas();
    this._buildMurimVillages();
    this._buildFactionStrongholds();
    this._buildRegressorBrokenHutAndForkroad();
    this._buildRoadsideMilestones();
    this._buildClimbablePlateauAccents();
    this._buildFiveBiomeForests();
    this._buildWisteriaArchesAndWisps();
    this._buildWindFoliage();
    this._buildWaterfalls();
    this._buildPerimeterMountainsAndClouds();
    this._buildAmbientPetals();
    this._buildRain();

    syncInkOutlineFog(this.scene);
    this.scene.add(this.group);
  }

  getColliders() {
    return this.colliders;
  }

  _registerCylinderCollider(x, z, radius, height = 5.0, { baseY = null, climbable = false, tag = 'prop' } = {}) {
    const y0 = baseY !== null ? baseY : getGroundOnlyHeight(x, z);
    _addGlobalCollider({
      type: 'cylinder',
      x,
      z,
      radius,
      minY: y0 - 0.5,
      maxY: y0 + height,
      climbable,
      tag,
    });
  }

  _registerBoxCollider(x, z, halfW, halfD, height = 5.0, { baseY = null, climbable = false, tag = 'prop' } = {}) {
    const y0 = baseY !== null ? baseY : getGroundOnlyHeight(x, z);
    _addGlobalCollider({
      type: 'box',
      x,
      z,
      halfW,
      halfD,
      minY: y0 - 0.5,
      maxY: y0 + height,
      climbable,
      tag,
    });
  }

  setPhase(phase) {
    this.targetPhase2 = phase >= 2 ? 1 : 0;
    this.targetPhase3 = phase >= 3 ? 1 : 0;
  }

  setSealAltarUnlocked(unlocked) {
    if (!this.sealAltar) return;
    this.sealAltar.unlocked = Boolean(unlocked);
    this.sealAltar.runeMat.color.setHex(unlocked ? 0xffc845 : 0x5c6472);
    this.sealAltar.beacon.visible = Boolean(unlocked);
  }

  setQuality(mode) {
    const isPerf = mode === 'performance';
    if (this.rainGeometry) {
      this.rainGeometry.setDrawRange(0, isPerf ? 650 : this.totalRainCount);
    }
    if (this.leafMesh) {
      this.leafMesh.count = isPerf ? 75 : this.totalLeafCount;
    }
    this.keyLight.castShadow = !isPerf;
  }

  reset() {
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this.targetPhase3 = 0;
    this.phase3Blend = 0;
  }

  _setupAtmosphereAndSky() {
    this.scene.background = this._curFog.clone();
    // M22: Clean atmospheric horizon fog scaled for the 10000x10000 realm
    this.scene.fog = new THREE.FogExp2(this._curFog.getHex(), 0.00085);

    this.hemiLight = new THREE.HemisphereLight(0xf6faee, 0x5c8c4c, 1.38);
    this.group.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffe6b8, 1.88);
    this.keyLight.position.set(-28, 56, -32);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 220;
    const d = 56;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.00035;
    this.keyLight.shadow.normalBias = 0.03;
    this.group.add(this.keyLight);
    this.group.add(this.keyLight.target);

    this.skyUniforms = {
      uTopColor: { value: this._curSkyTop.clone() },
      uHorizonColor: { value: this._curSkyHorizon.clone() },
      uSunDir: { value: new THREE.Vector3(-0.38, 0.36, -0.85).normalize() },
      uSunColor: { value: new THREE.Color(0xffe9b0) },
    };

    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.58));
          float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 18.0) * 0.42;
          col += vec3(1.0, 0.94, 0.82) * smoothstep(0.9965, 0.9988, sunDot) * 0.85;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(2350, 28, 18), skyMat);
    this.group.add(this.skyDome);
  }

  _sampleTerrainColor(x, z, y, slope, outCol) {
    // M22: Lush Vibrant Green Grasslands (#3f7d3a -> #5a9e48) + High-Contrast Light Sandy Pathways (#d8be94 / #bfa074)!
    const w = getBiomeWeights(x, z);
    const grassVar = Math.sin(x * 0.045) * Math.cos(z * 0.045) * 0.5 + 0.5;
    // Biome-tinted vibrant natural greens
    const r =
      0.34 * w.sakura +
      0.26 * w.bamboo +
      0.46 * w.maple +
      0.42 * w.ginkgo +
      0.28 * w.wisteria +
      grassVar * 0.045;
    const g =
      0.62 * w.sakura +
      0.56 * w.bamboo +
      0.48 * w.maple +
      0.58 * w.ginkgo +
      0.49 * w.wisteria +
      grassVar * 0.075;
    const b =
      0.27 * w.sakura +
      0.24 * w.bamboo +
      0.24 * w.maple +
      0.24 * w.ginkgo +
      0.34 * w.wisteria +
      grassVar * 0.02;
    outCol.setRGB(r, g, b);

    // High-Contrast Bright Sandy / Packed-Dirt Roads & Forkroads (#d8be94 center, #bfa074 shoulder edges)
    const roadInfo = getRoadInfoAt(x, z);
    if (roadInfo.dist < roadInfo.width + 3.2 && y > WATER_LEVEL + 0.15) {
      const shoulderMask = 1 - smoothstep(roadInfo.width * 0.8, roadInfo.width + 3.2, roadInfo.dist);
      const centerMask = 1 - smoothstep(roadInfo.width * 0.35, roadInfo.width * 0.95, roadInfo.dist);
      outCol.lerp(this._colRoadShoulder, shoulderMask * 0.88);
      outCol.lerp(this._colRoadCenter, centerMask * 0.94);
    }

    // Riverbanks & Lake Shorelines (warm sandy-moss banks)
    const dRiver = Math.abs(z - getRiverCenterZ(x));
    if (dRiver < RIVER_HALF_WIDTH + 8.5) {
      const bankMask = 1 - smoothstep(RIVER_HALF_WIDTH - 0.6, RIVER_HALF_WIDTH + 8.5, dRiver);
      outCol.lerp(this._colMossBank, bankMask * 0.52);
    }
    if (y < WATER_LEVEL - 0.25) {
      outCol.lerp(this._colLakeBed, smoothstep(WATER_LEVEL - 0.25, WATER_LEVEL - 2.4, y) * 0.82);
    }

    // Steep climbable cliff faces painted painterly warm slate rock
    if (slope > 0.28) {
      outCol.lerp(this._colCliffRock, smoothstep(0.28, 0.78, slope) * 0.78);
    }
  }

  _buildTerrainMesh() {
    this._colRoadCenter = new THREE.Color(0xd8be94);
    this._colRoadShoulder = new THREE.Color(0xbfa074);
    this._colMossBank = new THREE.Color(0x52884c);
    this._colCliffRock = new THREE.Color(0x4c525e);
    this._colLakeBed = new THREE.Color(0x284e5a);
    this._terrainColorTmp = new THREE.Color();

    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const gctx = grainCanvas.getContext('2d');
    gctx.fillStyle = '#faf8f2';
    gctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const gx = Math.random() * 256;
      const gy = Math.random() * 256;
      const len = 6 + Math.random() * 18;
      gctx.strokeStyle = i % 3 === 0 ? 'rgba(30, 44, 24, 0.055)' : 'rgba(130, 122, 98, 0.065)';
      gctx.lineWidth = 0.7 + Math.random() * 0.9;
      gctx.beginPath();
      gctx.moveTo(gx, gy);
      gctx.lineTo(gx + len, gy + (Math.random() - 0.5) * 4);
      gctx.stroke();
    }
    const grainTex = new THREE.CanvasTexture(grainCanvas);
    grainTex.wrapS = THREE.RepeatWrapping;
    grainTex.wrapT = THREE.RepeatWrapping;
    grainTex.repeat.set(90, 90);

    const outerTex = grainTex.clone();
    outerTex.needsUpdate = true;
    outerTex.repeat.set(420, 420);

    // 1. OUTER HORIZON TERRAIN (full 10000x10000 backdrop for distant mountains & valleys)
    const outerGeo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, 140, 140);
    outerGeo.rotateX(-Math.PI / 2);
    const oPos = outerGeo.attributes.position;
    const oCols = new Float32Array(oPos.count * 3);
    for (let i = 0; i < oPos.count; i++) {
      const x = oPos.getX(i);
      const z = oPos.getZ(i);
      const y = getGroundOnlyHeight(x, z);
      oPos.setY(i, y - 0.65); // Sits smoothly underneath the crisp player-centered detail patch!
      const hx = getGroundOnlyHeight(x + 6.0, z) - y;
      const hz = getGroundOnlyHeight(x, z + 6.0) - y;
      const slope = Math.hypot(hx, hz) / 6.0;
      this._sampleTerrainColor(x, z, y, slope, this._terrainColorTmp);
      oCols[i * 3] = this._terrainColorTmp.r;
      oCols[i * 3 + 1] = this._terrainColorTmp.g;
      oCols[i * 3 + 2] = this._terrainColorTmp.b;
    }
    outerGeo.setAttribute('color', new THREE.BufferAttribute(oCols, 3));
    outerGeo.computeVertexNormals();
    const outerMesh = new THREE.Mesh(
      outerGeo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: outerTex,
        roughness: 0.9,
        metalness: 0.02,
      })
    );
    outerMesh.receiveShadow = false;
    this.group.add(outerMesh);

    // 2. INNER PLAYER-CENTERED HIGH-DETAIL TERRAIN PATCH (900m x 900m @ 5m vertex spacing -> crisp roads & cliffs!)
    this._detailSize = 900;
    this._detailSegs = 180;
    this._detailCenterX = Infinity;
    this._detailCenterZ = Infinity;
    this._detailGeo = new THREE.PlaneGeometry(this._detailSize, this._detailSize, this._detailSegs, this._detailSegs);
    this._detailGeo.rotateX(-Math.PI / 2);
    const dCount = this._detailGeo.attributes.position.count;
    this._detailGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(dCount * 3), 3));
    this._detailMesh = new THREE.Mesh(
      this._detailGeo,
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        map: grainTex,
        roughness: 0.86,
        metalness: 0.02,
      })
    );
    this._detailMesh.receiveShadow = true;
    this.group.add(this._detailMesh);

    // Snap initial detail patch directly onto the Broken-Hut Starting Clearing!
    this._recenterDetailTerrain(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z, true);
  }

  _recenterDetailTerrain(targetX, targetZ, force = false) {
    if (!this._detailGeo || !this._detailMesh) return;
    const snap = 20; // Exact multiple of 5m vertex step -> zero vertex swimming!
    const cx = Math.round(targetX / snap) * snap;
    const cz = Math.round(targetZ / snap) * snap;
    if (!force && Math.hypot(cx - this._detailCenterX, cz - this._detailCenterZ) < 60) {
      return;
    }
    this._detailCenterX = cx;
    this._detailCenterZ = cz;
    this._detailMesh.position.set(cx, 0, cz);

    const pos = this._detailGeo.attributes.position;
    const colAttr = this._detailGeo.attributes.color;
    const cols = colAttr.array;
    const half = this._detailSize * 0.5;
    const tmp = this._terrainColorTmp;

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const wx = cx + lx;
      const wz = cz + lz;
      const y = getGroundOnlyHeight(wx, wz);
      // Smoothly taper outer 30m skirt down into the outer horizon mesh for zero seam cracks
      const edge = Math.max(Math.abs(lx), Math.abs(lz));
      const skirtDrop = edge > half - 30 ? smoothstep(half - 30, half, edge) * 0.72 : 0;
      pos.setY(i, y - skirtDrop);

      const hx = getGroundOnlyHeight(wx + 2.5, wz) - y;
      const hz = getGroundOnlyHeight(wx, wz + 2.5) - y;
      const slope = Math.hypot(hx, hz) / 2.5;
      this._sampleTerrainColor(wx, wz, y, slope, tmp);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    pos.needsUpdate = true;
    colAttr.needsUpdate = true;
    this._detailGeo.computeVertexNormals();
  }

  _buildRiverAndLakeWater() {
    this.waterMaterial = new THREE.ShaderMaterial({
      vertexShader: waterVert,
      fragmentShader: waterFrag,
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: new THREE.Color(0x1b5268) },
        uShallowColor: { value: new THREE.Color(0x46a4a8) },
        uFoamColor: { value: new THREE.Color(0xf4f7f5) },
        uFogColor: { value: this._curFog.clone() },
        uFogDensity: { value: 0.0038 },
      },
      transparent: true,
      depthWrite: false,
    });

    // 1. Deep Winding Jade River Gorge surface spanning full 10000m width
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, 64, 280, 14);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const localZ = pos.getZ(i);
      pos.setZ(i, localZ + getRiverCenterZ(x));
    }
    geo.computeVertexNormals();

    const riverMesh = new THREE.Mesh(geo, this.waterMaterial);
    riverMesh.position.y = WATER_LEVEL;
    riverMesh.renderOrder = 1;
    this.group.add(riverMesh);

    // 2. 3 Serene Reflection Lake surfaces (Sakura Mirror Lake, Jade Lotus Lake, Wisteria Lake)
    BIOME_LAKES.forEach((lk) => {
      const lakeGeo = new THREE.CircleGeometry(lk.radius + 7.5, 44);
      lakeGeo.rotateX(-Math.PI / 2);
      const lakeMesh = new THREE.Mesh(lakeGeo, this.waterMaterial);
      lakeMesh.position.set(lk.x, lk.waterLevel, lk.z);
      lakeMesh.renderOrder = 1;
      this.group.add(lakeMesh);
    });
  }

  _buildArchedBridges() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2c26, roughness: 0.8 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xc22a2e, roughness: 0.55 });
    const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.4, metalness: 0.55 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4e525c, roughness: 0.9 });

    BRIDGES.forEach((b) => {
      const grp = new THREE.Group();
      const planks = 26;
      const len = b.halfLength * 2;
      const stepZ = len / planks;

      for (let i = 0; i <= planks; i++) {
        const t = i / planks;
        const z = b.zCenter - b.halfLength + i * stepZ;
        const y = Math.sin(t * Math.PI) * b.archHeight;
        const nextY = Math.sin(Math.min(1, t + 1 / planks) * Math.PI) * b.archHeight;
        const pitch = Math.atan2(nextY - y, stepZ);

        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(b.halfWidth * 2, 0.24, stepZ + 0.16),
          woodMat
        );
        plank.position.set(b.x, y - 0.06, z);
        plank.rotation.x = -pitch;
        plank.castShadow = true;
        plank.receiveShadow = true;
        grp.add(plank);

        if (i % 3 === 0) {
          [-1, 1].forEach((side) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.15, 0.18), railMat);
            post.position.set(b.x + side * (b.halfWidth - 0.12), y + 0.52, z);
            post.castShadow = true;
            grp.add(post);

            const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), goldCapMat);
            cap.position.set(b.x + side * (b.halfWidth - 0.12), y + 1.14, z);
            grp.add(cap);
          });
        }
      }

      // Grounded stone bridge abutment piers sunk solidly into banks so ends never float!
      [-b.halfLength, b.halfLength].forEach((endZ) => {
        const az = b.zCenter + endZ;
        const gy = getGroundOnlyHeight(b.x, az);
        const pier = new THREE.Mesh(new THREE.BoxGeometry(b.halfWidth * 2 + 0.8, 3.6, 2.2), stoneMat);
        pier.position.set(b.x, gy - 1.1, az);
        pier.receiveShadow = true;
        grp.add(pier);
      });

      applyInkOutline(grp, { thickness: 0.024 });
      this.group.add(grp);
    });
  }

  _buildWayfarerSanctuary() {
    const sx = WORLD_LANDMARKS.shrine.x;
    const sz = WORLD_LANDMARKS.shrine.z;
    const sy = getGroundOnlyHeight(sx, sz);

    const g = new THREE.Group();
    g.position.set(sx, sy, sz);

    const plazaMat = new THREE.MeshStandardMaterial({ color: 0xe6decb, roughness: 0.85 });
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.2, 0.48, 36), plazaMat);
    plaza.position.y = 0.0;
    plaza.receiveShadow = true;
    g.add(plaza);

    // M16: Sunlit Southern Welcome Terrace extending cleanly out to (0, 44) for unobstructed camera sightline
    const southTerrace = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.44, 7.6), plazaMat);
    southTerrace.position.set(0, -0.02, 11.4);
    southTerrace.receiveShadow = true;
    g.add(southTerrace);

    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc9262e, roughness: 0.5 });
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x1b1e26, roughness: 0.72 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xefb948, roughness: 0.35, metalness: 0.6 });

    // Iconic Crimson Torii Gate with solid pillar colliders!
    const torii = new THREE.Group();
    torii.position.set(0, 0, -9.2);
    [-3.1, 3.1].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 6.4, 12), crimsonMat);
      col.position.set(px, 3.05, 0);
      col.castShadow = true;
      torii.add(col);
      this._registerCylinderCollider(sx + px, sz - 9.2, 0.42, 6.4, { baseY: sy, tag: 'torii' });
    });
    const lintel1 = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.38, 0.56), crimsonMat);
    lintel1.position.y = 5.6;
    lintel1.castShadow = true;
    const capBeam = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.34, 0.72), darkRoofMat);
    capBeam.position.y = 6.18;
    capBeam.castShadow = true;
    const subBeam = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.26, 0.36), crimsonMat);
    subBeam.position.y = 4.65;
    torii.add(lintel1, capBeam, subBeam);
    g.add(torii);

    // M16: Tiered Crimson & Obsidian Wayfarer Pagoda framed beside the west side of the Sanctuary courtyard
    // so the spawn terrace (0, 44) & third-person camera behind the player have 100% unobstructed sightlines!
    const pagoda = new THREE.Group();
    pagoda.position.set(-7.6, 0, 2.2);
    pagoda.rotation.y = 0.28;
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.3, 4.4),
      new THREE.MeshStandardMaterial({ color: 0x62666e, roughness: 0.9 })
    );
    base.position.y = 0.45;
    base.castShadow = true;
    base.receiveShadow = true;
    pagoda.add(base);
    this._registerBoxCollider(sx - 7.6, sz + 2.2, 2.75, 2.55, 8.8, { baseY: sy, tag: 'pagoda' });

    const hall = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.8, 3.4), crimsonMat);
    hall.position.y = 2.5;
    hall.castShadow = true;
    pagoda.add(hall);

    [0, 1, 2].forEach((tier) => {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2 - tier * 0.95, 1.25, 4), darkRoofMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 4.35 + tier * 1.55;
      roof.castShadow = true;
      pagoda.add(roof);
    });
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.4, 8), goldMat);
    spire.position.y = 8.4;
    pagoda.add(spire);
    g.add(pagoda);

    // Flickering Amber Stone Lanterns with solid colliders
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.9 });
    const lanternCoords = [
      [-5.2, -4.5],
      [5.2, -4.5],
      [-5.6, 4.2],
      [5.6, 4.2],
    ];
    lanternCoords.forEach(([lx, lz], idx) => {
      const l = new THREE.Group();
      l.position.set(lx, 0, lz);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.9, 6), stoneMat);
      shaft.position.y = 0.85;
      shaft.castShadow = true;
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffb347 });
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.42), coreMat);
      core.position.y = 1.98;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.48, 6), darkRoofMat);
      roof.position.y = 2.42;
      roof.castShadow = true;
      l.add(shaft, core, roof);
      g.add(l);
      this.lanternCores.push({ material: coreMat, phase: idx * 1.4 });
      this._registerCylinderCollider(sx + lx, sz + lz, 0.45, 2.7, { baseY: sy, tag: 'lantern' });

      if (idx < 2) {
        const pt = new THREE.PointLight(0xffaa44, 5.2, 18, 1.6);
        pt.position.set(sx + lx, sy + 2.3, sz + lz);
        this.group.add(pt);
        this.lanternLights.push({ light: pt, phase: idx * 1.9 });
      }
    });

    // Emerald mossy boulders around sanctuary rim — ground-snapped & solid colliders!
    const mossRockMat = new THREE.MeshStandardMaterial({ color: 0x4b7054, roughness: 0.92 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.35;
      const r = 12.6 + (i % 2) * 1.8;
      const rx = sx + Math.cos(a) * r;
      const rz = sz + Math.sin(a) * r;
      const ry = getGroundOnlyHeight(rx, rz);
      const rad = 0.95 + (i % 3) * 0.35;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), mossRockMat);
      rock.scale.set(1.3, 0.72, 1.1);
      rock.position.set(rx - sx, ry - sy + 0.22, rz - sz);
      rock.castShadow = true;
      rock.receiveShadow = true;
      g.add(rock);
      this._registerCylinderCollider(rx, rz, rad * 1.05, rad * 1.1, { baseY: ry, tag: 'boulder' });
    }

    [-4.6, 4.6].forEach((bx, idx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.8, 6), darkRoofMat);
      pole.position.set(bx, 1.9, -7.8);
      g.add(pole);
      const bp = new THREE.Group();
      bp.position.set(bx, 3.6, -7.8);
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.7, 0.03), crimsonMat);
      cloth.position.y = -0.85;
      bp.add(cloth);
      g.add(bp);
      this.clothBanners.push({ pivot: bp, phase: idx * 1.6 });
    });

    applyInkOutline(g, { thickness: 0.025 });
    this.group.add(g);
  }

  _buildSealAltar() {
    const g = new THREE.Group();
    const y = getGroundOnlyHeight(SEAL_ALTAR_POS.x, SEAL_ALTAR_POS.z);
    g.position.set(SEAL_ALTAR_POS.x, y, SEAL_ALTAR_POS.z);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x262a34, roughness: 0.72, metalness: 0.15 });
    const runeMat = new THREE.MeshBasicMaterial({ color: 0x6c7484 });

    const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.6, 0.6, 8), stoneMat);
    dais.position.y = 0.08;
    dais.receiveShadow = true;
    g.add(dais);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.065, 8, 32), runeMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.4;
    g.add(ring);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 1.2, 6), stoneMat);
    ped.position.y = 0.96;
    ped.castShadow = true;
    g.add(ped);
    this._registerCylinderCollider(SEAL_ALTAR_POS.x, SEAL_ALTAR_POS.z, 0.75, 2.5, { baseY: y, tag: 'altar' });

    const scrollGroup = new THREE.Group();
    scrollGroup.position.set(0, 2.15, 0);
    const scrollBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.1, 0.09), stoneMat);
    const scrollBorder = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.04, 8, 24), runeMat);
    scrollGroup.add(scrollBody, scrollBorder);
    g.add(scrollGroup);

    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0xffc445,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.75, 22, 12, 1, true), beaconMat);
    beacon.position.y = 11.4;
    beacon.visible = false;
    g.add(beacon);

    applyInkOutline(g, { thickness: 0.028 });
    this.group.add(g);
    this.sealAltar = { group: g, scrollGroup, runeMat, beacon, beaconMat, unlocked: false };
  }

  _buildBlacksmithNPC() {
    const g = new THREE.Group();
    const y = getGroundOnlyHeight(BLACKSMITH_POS.x, BLACKSMITH_POS.z);
    g.position.set(BLACKSMITH_POS.x, y, BLACKSMITH_POS.z);

    const inkMat = new THREE.MeshStandardMaterial({ color: 0x101218, roughness: 0.72 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xffc445 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6228 });

    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.62, 0.44), inkMat);
    anvil.position.set(0.85, 0.25, 0.3);
    anvil.castShadow = true;
    const forge = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.7, 8), inkMat);
    forge.position.set(-0.95, 0.28, 0.2);
    const coal = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), emberMat);
    coal.scale.set(1, 0.45, 1);
    coal.position.set(-0.95, 0.64, 0.2);
    g.add(anvil, forge, coal);

    this._registerCylinderCollider(BLACKSMITH_POS.x, BLACKSMITH_POS.z, 0.6, 2.0, { baseY: y, tag: 'npc' });
    this._registerCylinderCollider(BLACKSMITH_POS.x - 0.95, BLACKSMITH_POS.z + 0.2, 0.55, 1.1, { baseY: y, tag: 'forge' });

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.78, 8), inkMat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), inkMat);
    head.position.y = 1.68;
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.22, 14), inkMat);
    hat.position.y = 1.84;
    const hatTrim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.02, 6, 18), goldMat);
    hatTrim.rotation.x = Math.PI * 0.5;
    hatTrim.position.y = 1.74;
    g.add(torso, head, hat, hatTrim);

    applyInkOutline(g, { thickness: 0.025 });
    this.group.add(g);
  }

  _buildTreasureChests() {
    const chestMat = new THREE.MeshStandardMaterial({ color: 0x261d19, roughness: 0.68, metalness: 0.22 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xe6b347, roughness: 0.35, metalness: 0.75 });

    TREASURE_CHESTS.forEach((def) => {
      const root = new THREE.Group();
      const y = getGroundOnlyHeight(def.x, def.z);
      root.position.set(def.x, y - 0.06, def.z); // Foundation-snapped cleanly onto slopes!

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.64, 0.72), chestMat);
      base.position.y = 0.28;
      base.castShadow = true;
      base.receiveShadow = true;
      root.add(base);

      const band = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.12, 0.76), trimMat);
      band.position.y = 0.52;
      root.add(band);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.58, -0.36);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.26, 0.74), chestMat);
      lid.position.set(0, 0.13, 0.36);
      lid.castShadow = true;
      lidPivot.add(lid);
      root.add(lidPivot);

      const beaconMat = new THREE.MeshBasicMaterial({
        color: 0xffd25a,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.42, 7.5, 10, 1, true), beaconMat);
      beacon.position.y = 4.0;
      root.add(beacon);

      this._registerBoxCollider(def.x, def.z, 0.6, 0.42, 0.95, { baseY: y, tag: 'chest' });

      applyInkOutline(root, { thickness: 0.022 });
      this.group.add(root);
      this.chests.push({ def, root, lidPivot, beacon, beaconMat, opened: false, lidAngle: 0 });
    });
  }

  syncChestsFromInventory(inventory) {
    if (!inventory) return;
    this.chests.forEach((c) => {
      const isOpened = inventory.isChestOpened(c.def.id);
      c.opened = isOpened;
      c.lidAngle = isOpened ? -1.45 : 0;
      c.lidPivot.rotation.x = c.lidAngle;
      c.beacon.visible = !isOpened;
    });
  }

  getNearestClosedChest(pos, maxDist = 3.4) {
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.chests.length; i++) {
      const c = this.chests[i];
      if (c.opened) continue;
      const d = Math.hypot(pos.x - c.def.x, pos.z - c.def.z);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }

  markChestOpened(chestId) {
    const c = this.chests.find((x) => x.def.id === chestId);
    if (!c) return;
    c.opened = true;
    c.beacon.visible = false;
  }

  _buildRegionalLandmarks() {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x454952, roughness: 0.88 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6e28 });

    // 1. Boss Arena Engraved Calligraphy Rings for all 4 Regional Bosses (100% flat basins)
    const rings = [
      { lm: WORLD_LANDMARKS.bossArena, color: '#d92a24' },
      { lm: WORLD_LANDMARKS.bambooGrove, color: '#2ea65a' },
      { lm: WORLD_LANDMARKS.mountainSummit, color: '#e6b835' },
      { lm: WORLD_LANDMARKS.shadowGorge, color: '#8658e8' },
    ];
    rings.forEach(({ lm, color }) => {
      const tex = createBossRingTexture(color);
      const disc = new THREE.Mesh(
        new THREE.PlaneGeometry(lm.radius * 2.04, lm.radius * 2.04),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(lm.x, getGroundOnlyHeight(lm.x, lm.z) + 0.06, lm.z);
      this.group.add(disc);
    });

    // 2. Crimson Maple Ruins weathered stone pillars & braziers (strictly outside 18m arena + solid colliders!)
    const mr = WORLD_LANDMARKS.bossArena;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.25;
      const px = mr.x + Math.cos(a) * 23.0;
      const pz = mr.z + Math.sin(a) * 23.0;
      const py = getGroundOnlyHeight(px, pz);
      const h = i % 2 === 0 ? 5.6 : 3.8;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.58, h + 0.6, 8), stoneMat);
      pillar.position.set(px, py + h * 0.5 - 0.3, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      this.group.add(pillar);
      this._registerCylinderCollider(px, pz, 0.62, h, { baseY: py, tag: 'pillar' });

      if (i % 2 === 0) {
        const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 8), emberMat);
        bowl.position.set(px, py + h + 0.12, pz);
        this.group.add(bowl);
      }
    }

    // 3. Stone Stairways climbing Golden Ginkgo Switchback & Maple Terrace
    for (let s = 0; s < 24; s++) {
      const t = s / 23;
      const sx = THREE.MathUtils.lerp(-144, -214, t);
      const sz = THREE.MathUtils.lerp(-28, -56, t);
      const sy = getGroundOnlyHeight(sx, sz);
      const step = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.55, 1.5), stoneMat);
      step.position.set(sx, sy - 0.06, sz);
      step.rotation.y = Math.atan2(-70, -28);
      step.receiveShadow = true;
      this.group.add(step);
    }

    for (let s = 0; s < 20; s++) {
      const t = s / 19;
      const sx = 0;
      const sz = THREE.MathUtils.lerp(-148, -210, t);
      const sy = getGroundOnlyHeight(sx, sz);
      const step = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.5, 1.6), stoneMat);
      step.position.set(sx, sy - 0.06, sz);
      step.receiveShadow = true;
      this.group.add(step);
    }
  }

  /**
   * M15: Adds scenic lookout stone lanterns & climbable rock crags atop the 4 stepped cliff plateaus.
   */
  _buildClimbablePlateauAccents() {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x4b4f5c, roughness: 0.9 });
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x1b1e26, roughness: 0.72 });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffc864 });

    CLIMBABLE_PLATEAUS.forEach((p, idx) => {
      const topY = getGroundOnlyHeight(p.x, p.z);
      // Scenic stone beacon lantern crowning each climbable plateau so players spot climbable cliffs!
      const l = new THREE.Group();
      l.position.set(p.x, topY - 0.15, p.z);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 2.2, 6), stoneMat);
      shaft.position.y = 1.1;
      shaft.castShadow = true;
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.46), coreMat);
      core.position.y = 2.38;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.84, 0.52, 6), darkRoofMat);
      roof.position.y = 2.86;
      l.add(shaft, core, roof);
      this.group.add(l);
      this._registerCylinderCollider(p.x, p.z, 0.48, 3.0, { baseY: topY, tag: 'lantern' });

      // Decorative stepped rock crag ribs hugging the outer cliff wall (climbable!)
      for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2 + idx * 0.5;
        const rx = p.x + Math.cos(ang) * (p.radius + 1.2);
        const rz = p.z + Math.sin(ang) * (p.radius + 1.2);
        const ry = getGroundOnlyHeight(rx, rz);
        const crag = new THREE.Mesh(new THREE.DodecahedronGeometry(1.75, 0), stoneMat);
        crag.scale.set(1.25, 1.5, 1.1);
        crag.position.set(rx, ry - 0.4, rz);
        crag.rotation.set(0.2, ang, 0.15);
        crag.castShadow = true;
        crag.receiveShadow = true;
        this.group.add(crag);
        this._registerCylinderCollider(rx, rz, 1.65, 2.8, {
          baseY: ry - 1.2,
          climbable: true,
          tag: 'cliffRock',
        });
      }
    });
  }

  /**
   * M17: Scenic perimeter monuments for the 5 new Boss Arenas (strictly outside 28.5–30.5m radius
   * so all 5 combat floors remain 100% flat and obstacle-free!).
   */
  _buildM17BossArenas() {
    const arenas = [
      {
        lm: WORLD_LANDMARKS.skyPavilion,
        floorColor: 0xe8edf4,
        ringColor: 0x62d8ff,
        pillarColor: 0xf0f4fa,
        accentColor: 0xe6c25a,
        pillars: 8,
        pillarDist: 28.8,
        pillarH: 7.2,
      },
      {
        lm: WORLD_LANDMARKS.crimsonRavine,
        floorColor: 0x422424,
        ringColor: 0xe62028,
        pillarColor: 0x2a1818,
        accentColor: 0xd9262e,
        pillars: 8,
        pillarDist: 28.8,
        pillarH: 6.4,
      },
      {
        lm: WORLD_LANDMARKS.lotusPavilion,
        floorColor: 0xeae0e4,
        ringColor: 0xff66a8,
        pillarColor: 0x6e2040,
        accentColor: 0xff9ec4,
        pillars: 8,
        pillarDist: 28.6,
        pillarH: 5.8,
      },
      {
        lm: WORLD_LANDMARKS.dragonCataract,
        floorColor: 0x2a4442,
        ringColor: 0x24e09e,
        pillarColor: 0x1d3436,
        accentColor: 0x4ef0b8,
        pillars: 8,
        pillarDist: 30.0,
        pillarH: 8.2,
      },
      {
        lm: WORLD_LANDMARKS.demonAltar,
        floorColor: 0x1e1828,
        ringColor: 0xc238ff,
        pillarColor: 0x151020,
        accentColor: 0xe8366a,
        pillars: 8,
        pillarDist: 30.2,
        pillarH: 8.8,
      },
    ];

    arenas.forEach((cfg) => {
      const { x: cx, z: cz, radius } = cfg.lm;
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();
      grp.position.set(cx, cy, cz);

      const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius + 1.4, 0.36, 40),
        new THREE.MeshStandardMaterial({ color: cfg.floorColor, roughness: 0.82 })
      );
      floor.position.y = -0.14;
      floor.receiveShadow = true;
      grp.add(floor);

      const runeRing = new THREE.Mesh(
        new THREE.RingGeometry(radius - 1.1, radius - 0.35, 48),
        new THREE.MeshBasicMaterial({
          color: cfg.ringColor,
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
        })
      );
      runeRing.rotation.x = -Math.PI / 2;
      runeRing.position.y = 0.06;
      runeRing.userData.skipInkOutline = true;
      grp.add(runeRing);

      const pilMat = new THREE.MeshStandardMaterial({ color: cfg.pillarColor, roughness: 0.72 });
      const accMat = new THREE.MeshBasicMaterial({ color: cfg.accentColor });
      for (let i = 0; i < cfg.pillars; i++) {
        // Leave a wide open entrance gate on the south-facing side (i === 2)
        if (i === 2) continue;
        const ang = (i / cfg.pillars) * Math.PI * 2;
        const px = Math.cos(ang) * cfg.pillarDist;
        const pz = Math.sin(ang) * cfg.pillarDist;
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.62, 0.88, cfg.pillarH, 7),
          pilMat
        );
        pillar.position.set(px, cfg.pillarH * 0.5 - 0.3, pz);
        pillar.castShadow = true;
        pillar.receiveShadow = true;
        grp.add(pillar);

        const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), accMat);
        crystal.position.set(px, cfg.pillarH + 0.35, pz);
        crystal.userData.skipInkOutline = true;
        grp.add(crystal);

        this._registerCylinderCollider(cx + px, cz + pz, 0.95, cfg.pillarH, {
          baseY: cy,
          tag: 'bossPillar',
        });
      }

      applyInkOutline(grp, { thickness: 0.025 });
      this.group.add(grp);
    });
  }

  /**
   * M18: Two Living Murim Safe-Zone Villages:
   *  1. Blossom-Creek Market Town (46, 78) — Lantern-lit teahouse, arched market stalls, stone well, forge, apothecary, stables.
   *  2. Cloud-Mist Ridge Outpost (-78, -54) — Stone-walled mountain inn, martial-arts practice yard, caravan stables, scroll pavilion.
   */
  _buildMurimVillages() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a24, roughness: 0.8 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x352218, roughness: 0.82 });
    const plasterMat = new THREE.MeshStandardMaterial({ color: 0xefe7d6, roughness: 0.88 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6e7075, roughness: 0.86 });
    const roofSlateMat = new THREE.MeshStandardMaterial({ color: 0x2a3444, roughness: 0.72 });
    const roofCrimsonMat = new THREE.MeshStandardMaterial({ color: 0x8f2428, roughness: 0.68 });
    const roofJadeMat = new THREE.MeshStandardMaterial({ color: 0x265c4c, roughness: 0.68 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xdca83b, roughness: 0.35, metalness: 0.68 });
    const hayMat = new THREE.MeshStandardMaterial({ color: 0xd6b152, roughness: 0.92 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffc66e });

    const addBuilding = (parent, bx, bz, baseY, w, d, h, roofMat, yaw = 0, addSecondFloor = false) => {
      const b = new THREE.Group();
      b.position.set(bx, baseY, bz);
      b.rotation.y = yaw;

      // Raised stone plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 0.5, d + 0.7), stoneMat);
      plinth.position.y = 0.25;
      plinth.receiveShadow = true;
      b.add(plinth);

      // Plaster & timber walls
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat);
      wall.position.y = 0.5 + h * 0.5;
      wall.castShadow = true;
      wall.receiveShadow = true;
      b.add(wall);

      // Corner timber columns & fascia beams
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, h + 0.1, 0.24), darkWoodMat);
        col.position.set(sx * (w * 0.5 + 0.04), 0.5 + h * 0.5, sz * (d * 0.5 + 0.04));
        col.castShadow = true;
        b.add(col);
      });

      // Doorway frame
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.45, 2.25, 0.14), darkWoodMat);
      door.position.set(0, 1.62, d * 0.5 + 0.04);
      b.add(door);

      // Warm glowing paper windows
      const winMat = new THREE.MeshBasicMaterial({ color: 0xffd992 });
      [-w * 0.28, w * 0.28].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.96, 0.12), winMat);
        win.position.set(wx, 2.1, d * 0.5 + 0.05);
        win.userData.skipInkOutline = true;
        b.add(win);
      });

      // Curved tiered eaves roof
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(w, d) * 0.82, 2.1, 4),
        roofMat
      );
      roof.position.y = 0.5 + h + 1.0;
      roof.rotation.y = Math.PI * 0.25;
      roof.scale.set(w / Math.max(w, d) * 1.12, 1.0, d / Math.max(w, d) * 1.12);
      roof.castShadow = true;
      b.add(roof);

      if (addSecondFloor) {
        const uWall = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, h * 0.72, d * 0.72), plasterMat);
        uWall.position.y = 0.5 + h + 1.5;
        uWall.castShadow = true;
        b.add(uWall);
        const uRoof = new THREE.Mesh(
          new THREE.ConeGeometry(Math.max(w, d) * 0.62, 1.8, 4),
          roofMat
        );
        uRoof.position.y = 0.5 + h + 1.5 + h * 0.36 + 0.85;
        uRoof.rotation.y = Math.PI * 0.25;
        uRoof.castShadow = true;
        b.add(uRoof);
      }

      // Hanging porch lanterns
      [-1.35, 1.35].forEach((lx, lIdx) => {
        const lanMat = lanternMat.clone();
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), lanMat);
        lan.position.set(lx, 2.85, d * 0.5 + 0.48);
        lan.scale.set(0.85, 1.25, 0.85);
        lan.userData.skipInkOutline = true;
        b.add(lan);
        this.lanternCores.push({ material: lanMat, phase: bx * 0.1 + lIdx * 1.7 });
      });

      parent.add(b);
      const halfW = (Math.abs(Math.cos(yaw)) * w + Math.abs(Math.sin(yaw)) * d) * 0.5 + 0.35;
      const halfD = (Math.abs(Math.sin(yaw)) * w + Math.abs(Math.cos(yaw)) * d) * 0.5 + 0.35;
      this._registerBoxCollider(bx, bz, halfW, halfD, h + 2.5, { baseY, tag: 'villageBuilding' });
    };

    const addMarketStall = (parent, sx, sz, baseY, canopyColorHex, yaw = 0) => {
      const s = new THREE.Group();
      s.position.set(sx, baseY, sz);
      s.rotation.y = yaw;
      const counter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.95, 1.35), woodMat);
      counter.position.y = 0.48;
      counter.castShadow = true;
      s.add(counter);
      [[-1.48, -0.58], [1.48, -0.58], [-1.48, 0.58], [1.48, 0.58]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.65, 6), darkWoodMat);
        post.position.set(px, 1.32, pz);
        s.add(post);
      });
      const canopyMat = new THREE.MeshStandardMaterial({
        color: canopyColorHex,
        roughness: 0.72,
        side: THREE.DoubleSide,
      });
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.16, 1.85), canopyMat);
      canopy.position.set(0, 2.65, 0);
      canopy.rotation.x = 0.16;
      canopy.castShadow = true;
      s.add(canopy);
      const lanMat = lanternMat.clone();
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), lanMat);
      lan.position.set(1.4, 2.28, 0.62);
      lan.userData.skipInkOutline = true;
      s.add(lan);
      this.lanternCores.push({ material: lanMat, phase: sx * 0.13 + sz * 0.07 });
      parent.add(s);

      const hw = (Math.abs(Math.cos(yaw)) * 3.3 + Math.abs(Math.sin(yaw)) * 1.45) * 0.5;
      const hd = (Math.abs(Math.sin(yaw)) * 3.3 + Math.abs(Math.cos(yaw)) * 1.45) * 0.5;
      this._registerBoxCollider(sx, sz, hw, hd, 2.8, { baseY, tag: 'villageStall' });
    };

    const addVillageGate = (parent, gx, gz, baseY, yaw, accentMat) => {
      const g = new THREE.Group();
      g.position.set(gx, baseY, gz);
      g.rotation.y = yaw;
      [-2.8, 2.8].forEach((px) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.9, 8), accentMat);
        pillar.position.set(px, 2.45, 0);
        pillar.castShadow = true;
        g.add(pillar);
        const wx = gx + Math.cos(yaw) * px;
        const wz = gz - Math.sin(yaw) * px;
        this._registerCylinderCollider(wx, wz, 0.42, 5.0, { baseY, tag: 'villageGate' });
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.42, 0.58), darkWoodMat);
      lintel.position.y = 4.65;
      lintel.castShadow = true;
      const topRoof = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.28, 1.25), roofSlateMat);
      topRoof.position.y = 5.05;
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.72, 0.16), goldMat);
      plaque.position.set(0, 4.2, 0.22);
      g.add(lintel, topRoof, plaque);
      parent.add(g);
    };

    const buildRectangularTown = ({ cx, cz, isHighland }) => {
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();
      const halfW = 56;
      const halfD = 48;

      // 1. Rectangular Warm Sandy Street Foundation & Orthogonal Avenues
      const sandBaseMat = new THREE.MeshStandardMaterial({
        color: isHighland ? 0xcab999 : 0xd6c096,
        roughness: 0.88,
      });
      const avenueMat = new THREE.MeshStandardMaterial({
        color: 0xdec89f,
        roughness: 0.84,
      });
      const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.14, halfD * 2), sandBaseMat);
      baseFloor.position.set(cx, cy - 0.02, cz);
      baseFloor.receiveShadow = true;
      baseFloor.userData.skipInkOutline = true;
      grp.add(baseFloor);

      // North-South Main Avenue & East-West Market Street (10m wide!)
      const nsAve = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.16, halfD * 2 + 4), avenueMat);
      nsAve.position.set(cx, cy, cz);
      nsAve.receiveShadow = true;
      nsAve.userData.skipInkOutline = true;
      const ewAve = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 4, 0.16, 10.5), avenueMat);
      ewAve.position.set(cx, cy, cz);
      ewAve.receiveShadow = true;
      ewAve.userData.skipInkOutline = true;
      grp.add(nsAve, ewAve);

      // Central Crossroads Stone Well (Blossom-Creek) or Martial Monument Stone (Cloud-Mist)
      const well = new THREE.Group();
      well.position.set(cx, cy, cz);
      const wellRim = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.58, 0.94, 12), stoneMat);
      wellRim.position.y = 0.47;
      wellRim.castShadow = true;
      const wellWater = new THREE.Mesh(
        new THREE.CircleGeometry(1.16, 12),
        new THREE.MeshBasicMaterial({ color: 0x2a7a92 })
      );
      wellWater.rotation.x = -Math.PI * 0.5;
      wellWater.position.y = 0.74;
      wellWater.userData.skipInkOutline = true;
      [-1.2, 1.2].forEach((px) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5, 6), darkWoodMat);
        post.position.set(px, 1.52, 0);
        well.add(post);
      });
      const wellRoof = new THREE.Mesh(
        new THREE.ConeGeometry(2.15, 1.15, 4),
        isHighland ? roofSlateMat : roofCrimsonMat
      );
      wellRoof.position.y = 3.1;
      wellRoof.rotation.y = Math.PI * 0.25;
      well.add(wellRim, wellWater, wellRoof);
      grp.add(well);
      this._registerCylinderCollider(cx, cz, 1.7, 3.2, { baseY: cy, tag: 'villageWell' });

      // 2. Rectangular Walled Town Perimeter + 4 Cardinal Timber Gatehouses (N/S/E/W!)
      const addWallSeg = (wx, wz, wLen, dLen) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(wLen, 3.1, dLen), stoneMat);
        wall.position.set(wx, cy + 1.55, wz);
        wall.castShadow = true;
        wall.receiveShadow = true;
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(wLen + 0.35, 0.32, dLen + 0.35),
          isHighland ? roofSlateMat : roofCrimsonMat
        );
        cap.position.set(wx, cy + 3.2, wz);
        grp.add(wall, cap);
        this._registerBoxCollider(wx, wz, wLen * 0.5 + 0.15, dLen * 0.5 + 0.15, 3.4, {
          baseY: cy,
          tag: 'townWall',
        });
      };
      // North & South walls split cleanly around the 10.5m wide N-S Main Avenue gates
      const segW = halfW - 5.8;
      [-1, 1].forEach((sz) => {
        addWallSeg(cx - (5.8 + segW * 0.5), cz + sz * halfD, segW, 1.4);
        addWallSeg(cx + (5.8 + segW * 0.5), cz + sz * halfD, segW, 1.4);
      });
      // West & East walls split cleanly around the 10.5m wide E-W Market Street gates
      const segD = halfD - 5.8;
      [-1, 1].forEach((sx) => {
        addWallSeg(cx + sx * halfW, cz - (5.8 + segD * 0.5), 1.4, segD);
        addWallSeg(cx + sx * halfW, cz + (5.8 + segD * 0.5), 1.4, segD);
      });

      const gateMat = isHighland ? darkWoodMat : roofCrimsonMat;
      addVillageGate(grp, cx, cz - halfD, cy, 0, gateMat);
      addVillageGate(grp, cx, cz + halfD, cy, Math.PI, gateMat);
      addVillageGate(grp, cx - halfW, cz, cy, Math.PI * 0.5, gateMat);
      addVillageGate(grp, cx + halfW, cz, cy, -Math.PI * 0.5, gateMat);

      // 3. 24 Distinct Architectural Buildings Laid Out in 4 Clean Rectangular City Blocks!
      const primaryRoof = isHighland ? roofSlateMat : roofCrimsonMat;
      const altRoof = isHighland ? roofCrimsonMat : roofSlateMat;

      // === BLOCK 1 (NW — Teahouse / Mountain Inn & Artisan Studios, 6 Buildings) ===
      addBuilding(grp, cx - 16, cz - 14, cy, 8.4, 6.2, 3.6, primaryRoof, 0, true);      // 1. Two-Story Grand Teahouse / Inn
      addBuilding(grp, cx - 30, cz - 14, cy, 7.0, 5.4, 3.2, roofJadeMat, 0, false);     // 2. Silk & Brocade Shop
      addBuilding(grp, cx - 43, cz - 14, cy, 6.2, 5.2, 3.0, woodMat, 0, false);         // 3. Scroll & Calligraphy Studio
      addBuilding(grp, cx - 16, cz - 30, cy, 7.2, 5.4, 3.2, altRoof, 0, false);         // 4. Lantern & Paper Workshop
      addBuilding(grp, cx - 30, cz - 30, cy, 6.6, 5.0, 3.0, woodMat, 0, false);         // 5. NW Timber Residence I
      addBuilding(grp, cx - 43, cz - 30, cy, 6.2, 5.0, 3.0, altRoof, 0, false);         // 6. NW Timber Residence II

      // === BLOCK 2 (NE — Artisan Forge Row & Martial Garrison, 6 Buildings) ===
      addBuilding(grp, cx + 16, cz - 14, cy, 7.8, 5.8, 3.4, roofSlateMat, 0, false);    // 7. Master Blacksmith Forge Hall
      addBuilding(grp, cx + 30, cz - 14, cy, 7.0, 5.4, 3.2, primaryRoof, 0, true);      // 8. Two-Story Weapon & Armor Guild
      addBuilding(grp, cx + 43, cz - 14, cy, 6.2, 5.2, 3.0, roofSlateMat, 0, false);    // 9. Martial Disciple Dojo Hall
      addBuilding(grp, cx + 16, cz - 30, cy, 7.2, 5.2, 3.2, altRoof, 0, false);         // 10. Town Guard Barracks
      addBuilding(grp, cx + 30, cz - 30, cy, 6.6, 5.0, 3.0, woodMat, 0, false);         // 11. NE Timber Residence I
      addBuilding(grp, cx + 43, cz - 30, cy, 6.2, 5.0, 3.0, roofJadeMat, 0, false);     // 12. NE Timber Residence II

      // Glowing Blacksmith Anvil & Forge Brazier on the NE Forge Frontage
      const anvil = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.84, 0.64), stoneMat);
      anvil.position.set(cx + 12.4, cy + 0.42, cz - 9.2);
      const forgeEmber = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff6224 })
      );
      forgeEmber.position.set(cx + 14.0, cy + 0.66, cz - 9.2);
      forgeEmber.userData.skipInkOutline = true;
      grp.add(anvil, forgeEmber);
      this._registerCylinderCollider(cx + 13.2, cz - 9.2, 1.15, 1.4, { baseY: cy, tag: 'anvil' });

      // === BLOCK 3 (SW — Caravan Stables, Granary & Residential Block, 6 Buildings) ===
      addBuilding(grp, cx - 16, cz + 14, cy, 8.2, 5.6, 3.2, woodMat, Math.PI, false);   // 13. Caravan Mount Stables
      addBuilding(grp, cx - 30, cz + 14, cy, 6.8, 5.2, 3.0, primaryRoof, Math.PI, false); // 14. Steamed Bun Bakery
      addBuilding(grp, cx - 43, cz + 14, cy, 6.2, 5.2, 3.1, roofSlateMat, Math.PI, false); // 15. Pathfinder Courier Lodge
      addBuilding(grp, cx - 16, cz + 30, cy, 7.4, 5.4, 3.2, woodMat, Math.PI, true);    // 16. Two-Story Grain Storehouse
      addBuilding(grp, cx - 30, cz + 30, cy, 6.6, 5.0, 3.0, altRoof, Math.PI, false);   // 17. SW Timber Residence I
      addBuilding(grp, cx - 43, cz + 30, cy, 6.2, 5.0, 3.0, woodMat, Math.PI, false);   // 18. SW Timber Residence II

      // Hay bales beside Caravan Stables
      const hay = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.0, 1.3), hayMat);
      hay.position.set(cx - 12.5, cy + 0.5, cz + 9.2);
      grp.add(hay);
      this._registerBoxCollider(cx - 12.5, cz + 9.2, 1.0, 0.7, 1.2, { baseY: cy, tag: 'hay' });

      // === BLOCK 4 (SE — Apothecary, Village Council Hall & Residences, 6 Buildings) ===
      addBuilding(grp, cx + 16, cz + 14, cy, 7.8, 5.6, 3.4, roofJadeMat, Math.PI, false); // 19. Murim Apothecary Herb Hall
      addBuilding(grp, cx + 30, cz + 14, cy, 7.8, 5.8, 3.6, primaryRoof, Math.PI, true);  // 20. Two-Story Village Council Hall
      addBuilding(grp, cx + 43, cz + 14, cy, 6.2, 5.2, 3.0, roofJadeMat, Math.PI, false); // 21. Herbalist Drying House
      addBuilding(grp, cx + 16, cz + 30, cy, 7.2, 5.2, 3.2, woodMat, Math.PI, false);     // 22. Merchant Guild Warehouse
      addBuilding(grp, cx + 30, cz + 30, cy, 6.6, 5.0, 3.0, altRoof, Math.PI, false);     // 23. SE Timber Residence I
      addBuilding(grp, cx + 43, cz + 30, cy, 6.2, 5.0, 3.0, woodMat, Math.PI, false);     // 24. SE Timber Residence II

      // Open-front Market Stalls lining the central E-W Market Street
      addMarketStall(grp, cx - 9.2, cz - 7.8, cy, 0xc82e36, 0);
      addMarketStall(grp, cx + 9.2, cz + 7.8, cy, 0x26629c, Math.PI);
      addMarketStall(grp, cx - 23.0, cz + 7.8, cy, 0xd4962c, Math.PI);
      addMarketStall(grp, cx + 23.0, cz - 7.8, cy, 0x288462, 0);

      // 4 Corner Perimeter Timber Watchtowers
      [[-49, -41], [49, -41], [-49, 41], [49, 41]].forEach(([tx, tz]) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(4.2, 6.6, 4.2), woodMat);
        tower.position.set(cx + tx, cy + 3.3, cz + tz);
        tower.castShadow = true;
        const tRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 2.2, 4), primaryRoof);
        tRoof.position.set(cx + tx, cy + 7.5, cz + tz);
        tRoof.rotation.y = Math.PI * 0.25;
        grp.add(tower, tRoof);
        this._registerBoxCollider(cx + tx, cz + tz, 2.3, 2.3, 7.5, { baseY: cy, tag: 'watchtower' });
      });

      // Subtle warm crossroads town ambiance light
      const townLight = new THREE.PointLight(0xffcb78, 1.8, 42, 1.8);
      townLight.position.set(cx, cy + 7.0, cz);
      grp.add(townLight);
      this.lanternLights.push({ light: townLight, baseIntensity: 1.8, phase: isHighland ? 2.1 : 0.7 });

      applyInkOutline(grp, { thickness: 0.02 });
      this.group.add(grp);
    };

    // 1. Blossom-Creek Market Town (24 Buildings + 4 Watchtowers + 4 Stalls)
    buildRectangularTown({
      cx: WORLD_LANDMARKS.blossomTown.x,
      cz: WORLD_LANDMARKS.blossomTown.z,
      isHighland: false,
    });

    // 2. Cloud-Mist Ridge Outpost (24 Buildings + 4 Watchtowers + 4 Stalls -> 48 Buildings Total!)
    buildRectangularTown({
      cx: WORLD_LANDMARKS.cloudMistOutpost.x,
      cz: WORLD_LANDMARKS.cloudMistOutpost.z,
      isHighland: true,
    });

    // -----------------------------------------------------------------------
    // 3. WAYFARER SHRINE APOTHECARY CHEST (opposite the Shrine Blacksmith!)
    // -----------------------------------------------------------------------
    {
      const ax = WORLD_LANDMARKS.shrine.x - 5.4;
      const az = WORLD_LANDMARKS.shrine.z - 3.0;
      const ay = getGroundOnlyHeight(ax, az);
      const apoth = new THREE.Group();
      apoth.position.set(ax, ay, az);
      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 0.85), woodMat);
      cabinet.position.y = 0.58;
      cabinet.castShadow = true;
      const jadeTop = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.14, 0.96), roofJadeMat);
      jadeTop.position.y = 1.22;
      const jar = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0x38e09e })
      );
      jar.position.set(0, 1.54, 0);
      jar.scale.set(0.85, 1.2, 0.85);
      jar.userData.skipInkOutline = true;
      apoth.add(cabinet, jadeTop, jar);
      applyInkOutline(apoth, { thickness: 0.02 });
      this.group.add(apoth);
      this._registerBoxCollider(ax, az, 0.85, 0.55, 1.8, { baseY: ay, tag: 'shrineApothecary' });
    }
  }

  /**
   * M20: The Three Great Murim Faction Strongholds:
   *  1. Heavenly Demon Cult Grand Castle — Nine-Nether Obsidian Citadel (-188, -168)
   *     (Demon Gatehouse, Crimson Torch Causeway, Outer Disciples' Quarters, Inner Elder/Guardian Quarters, Grand Throne Keep)
   *  2. Orthodox Alliance Sky Citadel — Ten-Thousand-Sword White-Jade Pavilion (168, -164)
   *     (White-Jade Ascent, Righteous Archway, Outer/Inner Disciple Quarters, Sword-Form Plazas, Hall of Righteousness)
   *  3. Unorthodox Alliance Crimson Fortress — Black-Iron Ravine Stronghold (168, 162)
   *     (Spiked Iron Palisade Gate & Watchtowers, Raider Quarters, Outlaw Tavern, Sunken Brawl Pits, Blood-Blade Keep)
   *
   * Every structure sits cleanly outside the central r=27m boss combat floor with solid anti-clipping colliders!
   */
  _buildFactionStrongholds() {
    const addKeepHall = (
      parent,
      x,
      z,
      baseY,
      { w = 14, d = 9, h = 5.4, tiers = 3, wallMat, roofMat, trimMat, glowHex = 0xff5a36, yaw = 0, tag = 'strongholdKeep' }
    ) => {
      const g = new THREE.Group();
      g.position.set(x, baseY, z);
      g.rotation.y = yaw;

      // Stepped stone foundation terrace
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 2.4, 1.1, d + 2.4), wallMat);
      plinth.position.y = 0.55;
      plinth.receiveShadow = true;
      g.add(plinth);

      let curY = 1.1;
      for (let t = 0; t < tiers; t++) {
        const s = 1 - t * 0.22;
        const tw = w * s;
        const td = d * s;
        const th = h * (t === 0 ? 1.0 : 0.72);

        const body = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), wallMat);
        body.position.y = curY + th * 0.5;
        body.castShadow = true;
        body.receiveShadow = true;
        g.add(body);

        // Corner pillars & glowing cornice trim
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
          const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, th + 0.15, 7), trimMat);
          pil.position.set(sx * (tw * 0.5 + 0.08), curY + th * 0.5, sz * (td * 0.5 + 0.08));
          g.add(pil);
        });

        // Curved horned pagoda eave roof
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(tw, td) * 0.84, 2.5, 4), roofMat);
        roof.position.y = curY + th + 1.15;
        roof.rotation.y = Math.PI * 0.25;
        roof.scale.set((tw / Math.max(tw, td)) * 1.18, 1.0, (td / Math.max(tw, td)) * 1.18);
        roof.castShadow = true;
        g.add(roof);

        curY += th + 0.85;
      }

      // Grand doorway & glowing sect plaque
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.4, 0.26), trimMat);
      door.position.set(0, 2.8, d * 0.5 + 0.12);
      const glowMat = new THREE.MeshBasicMaterial({ color: glowHex });
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 0.22), glowMat);
      plaque.position.set(0, 5.1, d * 0.5 + 0.18);
      plaque.userData.skipInkOutline = true;
      g.add(door, plaque);

      parent.add(g);
      const hw = (Math.abs(Math.cos(yaw)) * (w + 1.6) + Math.abs(Math.sin(yaw)) * (d + 1.6)) * 0.5;
      const hd = (Math.abs(Math.sin(yaw)) * (w + 1.6) + Math.abs(Math.cos(yaw)) * (d + 1.6)) * 0.5;
      this._registerBoxCollider(x, z, hw, hd, curY + 2.0, { baseY, tag });
    };

    const addQuarterWing = (parent, x, z, baseY, w, d, h, wallMat, roofMat, trimMat, yaw = 0, twoStory = false) => {
      addKeepHall(parent, x, z, baseY, {
        w,
        d,
        h,
        tiers: twoStory ? 2 : 1,
        wallMat,
        roofMat,
        trimMat,
        glowHex: 0xffc66e,
        yaw,
        tag: 'strongholdQuarter',
      });
    };

    const addBrazier = (parent, x, z, baseY, flameHex) => {
      const b = new THREE.Group();
      b.position.set(x, baseY, z);
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.42, 0.95, 8),
        new THREE.MeshStandardMaterial({ color: 0x262830, roughness: 0.55, metalness: 0.72 })
      );
      bowl.position.y = 0.48;
      const flameMat = new THREE.MeshBasicMaterial({ color: flameHex });
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.92, 6), flameMat);
      flame.position.y = 1.25;
      flame.userData.skipInkOutline = true;
      b.add(bowl, flame);
      parent.add(b);
      this.lanternCores.push({ material: flameMat, phase: x * 0.12 + z * 0.08 });
      this._registerCylinderCollider(x, z, 0.72, 1.5, { baseY, tag: 'lantern' });
    };

    const addStrongholdGate = (parent, gx, gz, baseY, yaw, wallMat, roofMat, trimMat, flameHex) => {
      const g = new THREE.Group();
      g.position.set(gx, baseY, gz);
      g.rotation.y = yaw;
      [-5.4, 5.4].forEach((px) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 7.2, 3.4), wallMat);
        tower.position.set(px, 3.6, 0);
        tower.castShadow = true;
        tower.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(3.0, 2.2, 4), roofMat);
        cap.position.set(px, 8.2, 0);
        cap.rotation.y = Math.PI * 0.25;
        g.add(tower, cap);
        const wx = gx + Math.cos(yaw) * px;
        const wz = gz - Math.sin(yaw) * px;
        this._registerBoxCollider(wx, wz, 1.85, 1.85, 8.5, { baseY, tag: 'strongholdGate' });
      });
      // Overhead gatehouse bridge & horned eaves (walkable 7m-wide center archway!)
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(14.8, 1.4, 2.8), wallMat);
      lintel.position.y = 6.2;
      lintel.castShadow = true;
      const roof = new THREE.Mesh(new THREE.BoxGeometry(16.4, 0.55, 4.0), roofMat);
      roof.position.y = 7.25;
      const banner = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 1.1, 0.24),
        new THREE.MeshBasicMaterial({ color: flameHex })
      );
      banner.position.set(0, 5.8, 1.45);
      banner.userData.skipInkOutline = true;
      g.add(lintel, roof, banner);
      parent.add(g);
    };

    const addPerimeterWalls = (parent, cx, cz, cy, radius, wallMat, trimMat, openIndexSet) => {
      const segs = 20;
      const segLen = (2 * Math.PI * radius) / segs + 0.6;
      for (let i = 0; i < segs; i++) {
        if (openIndexSet.has(i)) continue;
        const ang = (i / segs) * Math.PI * 2;
        const wx = cx + Math.cos(ang) * radius;
        const wz = cz + Math.sin(ang) * radius;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4.2, segLen), wallMat);
        wall.position.set(wx, cy + 2.1, wz);
        wall.rotation.y = -ang;
        wall.castShadow = true;
        wall.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.36, segLen + 0.2), trimMat);
        cap.position.set(wx, cy + 4.35, wz);
        cap.rotation.y = -ang;
        parent.add(wall, cap);

        const hw = (Math.abs(Math.cos(ang)) * 1.65 + Math.abs(Math.sin(ang)) * segLen) * 0.5;
        const hd = (Math.abs(Math.sin(ang)) * 1.65 + Math.abs(Math.cos(ang)) * segLen) * 0.5;
        this._registerBoxCollider(wx, wz, hw, hd, 4.5, { baseY: cy, tag: 'strongholdWall' });
      }
    };

    // =========================================================================
    // 1. HEAVENLY DEMON CULT GRAND CASTLE — Nine-Nether Obsidian Citadel (-188, -168)
    // =========================================================================
    {
      const cx = FACTION_STRONGHOLDS[0].x;
      const cz = FACTION_STRONGHOLDS[0].z;
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();

      const obsWall = new THREE.MeshStandardMaterial({ color: 0x1b1526, roughness: 0.72, metalness: 0.35 });
      const obsRoof = new THREE.MeshStandardMaterial({ color: 0x641226, roughness: 0.58, metalness: 0.28 });
      const obsTrim = new THREE.MeshStandardMaterial({ color: 0x9b2442, roughness: 0.42, metalness: 0.58 });

      // Expansive Obsidian Compound Courtyard Floor (radius 54m)
      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(54, 48),
        new THREE.MeshStandardMaterial({ color: 0x241d30, roughness: 0.85 })
      );
      floor.rotation.x = -Math.PI * 0.5;
      floor.position.set(cx, cy + 0.02, cz);
      floor.receiveShadow = true;
      floor.userData.skipInkOutline = true;
      grp.add(floor);

      // Crimson Torch Causeway (South Gate -> Boss Altar)
      const causeway = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 0.08, 28),
        new THREE.MeshStandardMaterial({ color: 0x421622, roughness: 0.8 })
      );
      causeway.position.set(cx, cy + 0.05, cz + 39);
      causeway.userData.skipInkOutline = true;
      grp.add(causeway);
      for (let t = 0; t < 4; t++) {
        addBrazier(grp, cx - 4.4, cz + 30 + t * 5.8, cy, 0xff3058);
        addBrazier(grp, cx + 4.4, cz + 30 + t * 5.8, cy, 0xff3058);
      }

      // Demon Gatehouse (South Entrance, open wall index 5 = +Z!)
      addStrongholdGate(grp, cx, cz + 51.5, cy, 0, obsWall, obsRoof, obsTrim, 0xd838ff);
      addPerimeterWalls(grp, cx, cz, cy, 52.5, obsWall, obsTrim, new Set([5]));

      // OUTER DISCIPLES' QUARTERS & MARTIAL COURTYARD (South-West & South-East wings!)
      addQuarterWing(grp, cx - 26, cz + 34, cy, 12.0, 6.2, 3.6, obsWall, obsRoof, obsTrim, 0.22, false);
      addQuarterWing(grp, cx + 26, cz + 34, cy, 12.0, 6.2, 3.6, obsWall, obsRoof, obsTrim, -0.22, false);
      addQuarterWing(grp, cx - 38, cz + 20, cy, 9.5, 5.8, 3.6, obsWall, obsRoof, obsTrim, 1.2, false);
      addQuarterWing(grp, cx + 38, cz + 20, cy, 9.5, 5.8, 3.6, obsWall, obsRoof, obsTrim, -1.2, false);

      // INNER ELDER & GUARDIAN QUARTERS (Raised 2-Story Obsidian Dormitory Wings — West & East!)
      addQuarterWing(grp, cx - 39, cz - 4, cy, 12.4, 7.2, 4.2, obsWall, obsRoof, obsTrim, Math.PI * 0.5, true);
      addQuarterWing(grp, cx + 39, cz - 4, cy, 12.4, 7.2, 4.2, obsWall, obsRoof, obsTrim, -Math.PI * 0.5, true);
      addQuarterWing(grp, cx - 32, cz - 26, cy, 10.2, 6.2, 4.0, obsWall, obsRoof, obsTrim, 0.55, true);
      addQuarterWing(grp, cx + 32, cz - 26, cy, 10.2, 6.2, 4.0, obsWall, obsRoof, obsTrim, -0.55, true);

      // GRAND HEAVENLY DEMON THRONE HALL & CRIMSON MOON KEEP (Towering North Keep!)
      addKeepHall(grp, cx, cz - 39, cy, {
        w: 18.5,
        d: 11.5,
        h: 6.2,
        tiers: 3,
        wallMat: obsWall,
        roofMat: obsRoof,
        trimMat: obsTrim,
        glowHex: 0xd438ff,
        yaw: 0,
      });

      const demonLight = new THREE.PointLight(0xc238ff, 3.2, 75, 1.5);
      demonLight.position.set(cx, cy + 12, cz - 28);
      grp.add(demonLight);
      this.lanternLights.push({ light: demonLight, baseIntensity: 3.2, phase: 0.4 });

      applyInkOutline(grp, { thickness: 0.022 });
      this.group.add(grp);
    }

    // =========================================================================
    // 2. ORTHODOX ALLIANCE SKY CITADEL — Ten-Thousand-Sword White-Jade Pavilion (168, -164)
    // =========================================================================
    {
      const cx = FACTION_STRONGHOLDS[1].x;
      const cz = FACTION_STRONGHOLDS[1].z;
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();

      const jadeWall = new THREE.MeshStandardMaterial({ color: 0xe6ecee, roughness: 0.68 });
      const jadeRoof = new THREE.MeshStandardMaterial({ color: 0x1e7468, roughness: 0.54, metalness: 0.22 });
      const jadeTrim = new THREE.MeshStandardMaterial({ color: 0xe2b84a, roughness: 0.34, metalness: 0.72 });

      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(52, 48),
        new THREE.MeshStandardMaterial({ color: 0xdce4e6, roughness: 0.82 })
      );
      floor.rotation.x = -Math.PI * 0.5;
      floor.position.set(cx, cy + 0.02, cz);
      floor.receiveShadow = true;
      floor.userData.skipInkOutline = true;
      grp.add(floor);

      // White-Jade Ascent Causeway & Righteous Archway (South Gate, wall index 5)
      const walkway = new THREE.Mesh(
        new THREE.BoxGeometry(7.0, 0.08, 26),
        new THREE.MeshStandardMaterial({ color: 0xf4f6f4, roughness: 0.75 })
      );
      walkway.position.set(cx, cy + 0.05, cz + 38);
      walkway.userData.skipInkOutline = true;
      grp.add(walkway);
      for (let t = 0; t < 3; t++) {
        addBrazier(grp, cx - 4.2, cz + 31 + t * 6.5, cy, 0x62d8ff);
        addBrazier(grp, cx + 4.2, cz + 31 + t * 6.5, cy, 0x62d8ff);
      }

      addStrongholdGate(grp, cx, cz + 49.5, cy, 0, jadeWall, jadeRoof, jadeTrim, 0x62d8ff);
      addPerimeterWalls(grp, cx, cz, cy, 50.5, jadeWall, jadeTrim, new Set([5]));

      // Outer & Inner Disciple Quarters + Meditation Pavilions
      addQuarterWing(grp, cx - 25, cz + 32, cy, 11.4, 6.0, 3.6, jadeWall, jadeRoof, jadeTrim, 0.2, false);
      addQuarterWing(grp, cx + 25, cz + 32, cy, 11.4, 6.0, 3.6, jadeWall, jadeRoof, jadeTrim, -0.2, false);
      addQuarterWing(grp, cx - 37, cz - 2, cy, 11.6, 6.8, 4.0, jadeWall, jadeRoof, jadeTrim, Math.PI * 0.5, true);
      addQuarterWing(grp, cx + 37, cz - 2, cy, 11.6, 6.8, 4.0, jadeWall, jadeRoof, jadeTrim, -Math.PI * 0.5, true);
      addQuarterWing(grp, cx - 30, cz - 24, cy, 9.6, 5.8, 3.8, jadeWall, jadeRoof, jadeTrim, 0.52, true);
      addQuarterWing(grp, cx + 30, cz - 24, cy, 9.6, 5.8, 3.8, jadeWall, jadeRoof, jadeTrim, -0.52, true);

      // Hall of Righteousness & Sky-Sword Sanctum (North Keep!)
      addKeepHall(grp, cx, cz - 37, cy, {
        w: 17.5,
        d: 10.8,
        h: 5.8,
        tiers: 3,
        wallMat: jadeWall,
        roofMat: jadeRoof,
        trimMat: jadeTrim,
        glowHex: 0x62d8ff,
        yaw: 0,
      });

      const orthoLight = new THREE.PointLight(0x88e0ff, 2.8, 72, 1.5);
      orthoLight.position.set(cx, cy + 12, cz - 26);
      grp.add(orthoLight);
      this.lanternLights.push({ light: orthoLight, baseIntensity: 2.8, phase: 1.5 });

      applyInkOutline(grp, { thickness: 0.02 });
      this.group.add(grp);
    }

    // =========================================================================
    // 3. UNORTHODOX ALLIANCE CRIMSON FORTRESS — Black-Iron Ravine Stronghold (168, 162)
    // =========================================================================
    {
      const cx = FACTION_STRONGHOLDS[2].x;
      const cz = FACTION_STRONGHOLDS[2].z;
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();

      const ironWall = new THREE.MeshStandardMaterial({ color: 0x362420, roughness: 0.78, metalness: 0.42 });
      const ironRoof = new THREE.MeshStandardMaterial({ color: 0x8c1e24, roughness: 0.62, metalness: 0.3 });
      const ironTrim = new THREE.MeshStandardMaterial({ color: 0xc23828, roughness: 0.48, metalness: 0.55 });

      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(52, 48),
        new THREE.MeshStandardMaterial({ color: 0x4c342a, roughness: 0.88 })
      );
      floor.rotation.x = -Math.PI * 0.5;
      floor.position.set(cx, cy + 0.02, cz);
      floor.receiveShadow = true;
      floor.userData.skipInkOutline = true;
      grp.add(floor);

      // Spiked Iron Palisade Gate on the North Approach (wall index 15 = -Z!)
      addStrongholdGate(grp, cx, cz - 49.5, cy, Math.PI, ironWall, ironRoof, ironTrim, 0xff4628);
      addPerimeterWalls(grp, cx, cz, cy, 50.5, ironWall, ironTrim, new Set([15]));
      for (let t = 0; t < 3; t++) {
        addBrazier(grp, cx - 4.4, cz - 31 - t * 6.2, cy, 0xff5224);
        addBrazier(grp, cx + 4.4, cz - 31 - t * 6.2, cy, 0xff5224);
      }

      // Raider Quarters, Outlaw Tavern & Sunken Brawl Pits
      addQuarterWing(grp, cx - 25, cz - 32, cy, 11.4, 6.0, 3.6, ironWall, ironRoof, ironTrim, Math.PI - 0.2, false);
      addQuarterWing(grp, cx + 25, cz - 32, cy, 11.4, 6.0, 3.6, ironWall, ironRoof, ironTrim, Math.PI + 0.2, false);
      // Outlaw Tavern (West, 2-Story) & Raider Armoury (East, 2-Story)
      addQuarterWing(grp, cx - 37, cz + 2, cy, 12.0, 6.8, 4.0, ironWall, ironRoof, ironTrim, Math.PI * 0.5, true);
      addQuarterWing(grp, cx + 37, cz + 2, cy, 12.0, 6.8, 4.0, ironWall, ironRoof, ironTrim, -Math.PI * 0.5, true);
      // Sunken Brawl Pit Rings (flanking NW & NE inner courtyard)
      [-21, 21].forEach((bx) => {
        const pit = new THREE.Mesh(
          new THREE.RingGeometry(4.2, 5.1, 24),
          new THREE.MeshBasicMaterial({ color: 0xe63828, side: THREE.DoubleSide })
        );
        pit.rotation.x = -Math.PI * 0.5;
        pit.position.set(cx + bx, cy + 0.07, cz - 14);
        pit.userData.skipInkOutline = true;
        grp.add(pit);
      });

      // Blood-Blade Warlord's Keep (South Keep!)
      addKeepHall(grp, cx, cz + 37, cy, {
        w: 17.5,
        d: 10.8,
        h: 5.8,
        tiers: 3,
        wallMat: ironWall,
        roofMat: ironRoof,
        trimMat: ironTrim,
        glowHex: 0xff3228,
        yaw: Math.PI,
      });

      const unorthoLight = new THREE.PointLight(0xff5228, 3.0, 72, 1.5);
      unorthoLight.position.set(cx, cy + 12, cz + 26);
      grp.add(unorthoLight);
      this.lanternLights.push({ light: unorthoLight, baseIntensity: 3.0, phase: 2.6 });

      applyInkOutline(grp, { thickness: 0.022 });
      this.group.add(grp);
    }
  }

  /**
   * M21: Non-Central Starting Area — Secluded Dense Bamboo Forest Clearing,
   * Weathered Broken Bamboo-and-Timber Hut (-240, 255) & Natural Forkroad Signpost (-216, 232).
   *  - Left / North-East Fork: Lantern-lit trail to Blossom-Creek Market Town (-138, 148)
   *  - Right / East Fork: Woodland path to Sakura Mirror Lake (-68, 212) & Wayfarer Shrine (0, 56)
   */
  _buildRegressorBrokenHutAndForkroad() {
    const cx = BROKEN_HUT_POS.x;
    const cz = BROKEN_HUT_POS.z;
    const cy = getGroundOnlyHeight(cx, cz);

    const grp = new THREE.Group();
    const oldWoodMat = new THREE.MeshStandardMaterial({ color: 0x4b3828, roughness: 0.92 });
    const darkTimberMat = new THREE.MeshStandardMaterial({ color: 0x2f231a, roughness: 0.9 });
    const crackedPlasterMat = new THREE.MeshStandardMaterial({ color: 0xcabca4, roughness: 0.94 });
    const thatchMat = new THREE.MeshStandardMaterial({ color: 0x8a7446, roughness: 0.96 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x5c5e62, roughness: 0.9 });
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0x2b7a44, roughness: 0.54 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xff6b28 });

    // Soft packed-earth clearing pad
    const pad = new THREE.Mesh(
      new THREE.CircleGeometry(18.5, 32),
      new THREE.MeshStandardMaterial({ color: 0x9b8e76, roughness: 0.94 })
    );
    pad.rotation.x = -Math.PI * 0.5;
    pad.position.set(cx, cy + 0.03, cz);
    pad.receiveShadow = true;
    pad.userData.skipInkOutline = true;
    grp.add(pad);

    // --- 1. Weathered Broken Bamboo-and-Timber Hut (sits SW of player spawn facing NE!) ---
    const hx = cx - 5.8;
    const hz = cz + 5.6;
    const hy = getGroundOnlyHeight(hx, hz);
    const hut = new THREE.Group();
    hut.position.set(hx, hy, hz);
    hut.rotation.y = Math.PI * 0.25; // Open doorway faces NE cleanly toward SPAWN_TERRACE_POS!

    const floorPlinth = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.36, 5.2), stoneMat);
    floorPlinth.position.y = 0.18;
    floorPlinth.receiveShadow = true;
    hut.add(floorPlinth);

    // Back wall (intact but cracked & patched with timber ribs)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.75, 0.28), crackedPlasterMat);
    backWall.position.set(0, 1.72, -2.25);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    hut.add(backWall);

    // Left wall (partially collapsed upper section)
    const leftWallLow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.75, 4.6), crackedPlasterMat);
    leftWallLow.position.set(-2.72, 1.22, 0);
    leftWallLow.castShadow = true;
    const leftWallBreak = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.95, 2.5), crackedPlasterMat);
    leftWallBreak.position.set(-2.72, 2.48, -0.95);
    leftWallBreak.rotation.x = 0.08;
    hut.add(leftWallLow, leftWallBreak);

    // Right wall (weathered bamboo-slat wall with open window breach)
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.55, 4.4), oldWoodMat);
    rightWall.position.set(2.72, 1.62, -0.1);
    rightWall.castShadow = true;
    hut.add(rightWall);

    // Front wall flanking a splintered open doorway
    [-1.85, 1.85].forEach((fx) => {
      const fPanel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.55, 0.24), crackedPlasterMat);
      fPanel.position.set(fx, 1.62, 2.18);
      fPanel.castShadow = true;
      hut.add(fPanel);
    });
    // Tilted broken door hanging off one hinge
    const brokenDoor = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.05, 0.1), oldWoodMat);
    brokenDoor.position.set(-0.92, 1.32, 2.48);
    brokenDoor.rotation.set(0.08, -0.65, 0.14);
    hut.add(brokenDoor);

    // Corner weathered timber posts
    [[-2.75, -2.25], [2.75, -2.25], [-2.75, 2.25], [2.75, 2.25]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 3.1, 6), darkTimberMat);
      post.position.set(px, 1.82, pz);
      post.castShadow = true;
      hut.add(post);
    });

    // Tilted / Partially Collapsed Thatched Roof Beams (clear ruined silhouette!)
    const roofLeft = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.34, 5.8), thatchMat);
    roofLeft.position.set(-1.45, 3.55, -0.1);
    roofLeft.rotation.set(0.06, 0.04, 0.38);
    roofLeft.castShadow = true;
    const roofRight = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.32, 4.4), thatchMat);
    roofRight.position.set(1.55, 3.35, -0.55);
    roofRight.rotation.set(-0.12, -0.06, -0.48);
    roofRight.castShadow = true;
    hut.add(roofLeft, roofRight);

    // Exposed cracked roof rafters poking through the broken thatch gap
    for (let r = 0; r < 5; r++) {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 4.4, 5), darkTimberMat);
      beam.position.set(-0.3 + r * 0.55, 3.45 + (r % 2) * 0.16, 1.2 - r * 0.4);
      beam.rotation.set(0.15, 0.1, Math.PI * 0.38 - r * 0.08);
      hut.add(beam);
    }

    // Dim Stone Hearth with Subtle Warm Amber Fireplace Glow (M22: clean cohesive spawn lighting!)
    const hearthRim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.14, 6, 10), stoneMat);
    hearthRim.rotation.x = Math.PI * 0.5;
    hearthRim.position.set(0.4, 0.44, -0.6);
    const embers = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 0), emberMat);
    embers.scale.set(1.15, 0.42, 1.15);
    embers.position.set(0.4, 0.44, -0.6);
    embers.userData.skipInkOutline = true;
    const hearthLight = new THREE.PointLight(0xff8e42, 1.15, 11, 2.0);
    hearthLight.position.set(0.4, 1.05, -0.6);
    hut.add(hearthRim, embers, hearthLight);
    this.lanternLights.push({ light: hearthLight, baseIntensity: 1.15, phase: 0.3 });

    // Wooden sleeping bench & leaning bamboo staff outside doorway
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.44, 0.65), oldWoodMat);
    bench.position.set(1.5, 0.52, 2.85);
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 2.2, 6), bambooMat);
    staff.position.set(2.35, 1.25, 2.42);
    staff.rotation.z = 0.24;
    hut.add(bench, staff);

    grp.add(hut);
    this._registerBoxCollider(hx, hz, 3.4, 3.0, 3.8, { baseY: hy, tag: 'brokenHut' });

    // Broken Bamboo Yard Fence framing the clearing (leaving wide NE exit open!)
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      // Leave wide open NE exit toward the Forkroad (ang around -0.78 rad)
      let dAng = ang - (-0.78);
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      if (Math.abs(dAng) < 0.72) continue;

      const fx = cx + Math.cos(ang) * 14.5;
      const fz = cz + Math.sin(ang) * 14.5;
      const fy = getGroundOnlyHeight(fx, fz);
      const fenceSeg = new THREE.Group();
      fenceSeg.position.set(fx, fy, fz);
      fenceSeg.rotation.y = -ang + Math.PI * 0.5;
      if (i % 3 === 0) fenceSeg.rotation.z = 0.14; // Weathered leaning panel

      const rail = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 0.1), oldWoodMat);
      rail.position.y = 0.95;
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.1, 0.1), oldWoodMat);
      rail2.position.y = 0.45;
      fenceSeg.add(rail, rail2);
      for (let p = -1.6; p <= 1.65; p += 0.64) {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.35, 5), bambooMat);
        stalk.position.set(p, 0.68, 0);
        fenceSeg.add(stalk);
      }
      grp.add(fenceSeg);
      this._registerCylinderCollider(fx, fz, 0.9, 1.5, { baseY: fy, tag: 'fence' });
    }

    // --- 2. Dense Emerald Bamboo Forest Ringing the Starting Clearing (115 Stalks!) ---
    const startBamboo = [];
    for (let i = 0; i < 140; i++) {
      const ang = (i / 140) * Math.PI * 2 + (i % 5) * 0.06;
      const rad = 16.5 + (i % 7) * 4.4 + ((i * 19) % 10) * 0.35;
      const bx = cx + Math.cos(ang) * rad;
      const bz = cz + Math.sin(ang) * rad;
      // Keep the natural exit road & forkroad completely clear!
      if (getRoadInfoAt(bx, bz).dist < 6.4) continue;
      if (Math.hypot(bx - FORKROAD_POS.x, bz - FORKROAD_POS.z) < 10.5) continue;
      startBamboo.push({ x: bx, z: bz, h: 10.5 + (i % 6) * 1.4 });
    }
    const bGeo = new THREE.CylinderGeometry(0.11, 0.17, 1, 6);
    bGeo.translate(0, 0.5, 0);
    const bMesh = new THREE.InstancedMesh(bGeo, bambooMat, startBamboo.length);
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    const leafGeo = new THREE.DodecahedronGeometry(1.0, 0);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x38a85a, roughness: 0.76, flatShading: true });
    const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, startBamboo.length);
    const dummy = new THREE.Object3D();
    const cTmp = new THREE.Color();
    startBamboo.forEach((b, idx) => {
      const by = getGroundOnlyHeight(b.x, b.z);
      dummy.position.set(b.x, by - 0.3, b.z);
      dummy.rotation.set(((idx % 5) - 2) * 0.025, idx * 0.7, (((idx + 2) % 5) - 2) * 0.025);
      dummy.scale.set(1, b.h, 1);
      dummy.updateMatrix();
      bMesh.setMatrixAt(idx, dummy.matrix);
      cTmp.setHex(idx % 3 === 0 ? 0x1e6c38 : idx % 3 === 1 ? 0x2c8a48 : 0x3a9c54);
      bMesh.setColorAt(idx, cTmp);

      dummy.position.set(b.x, by + b.h * 0.88, b.z);
      dummy.scale.set(2.4, 0.95, 2.4);
      dummy.updateMatrix();
      leafMesh.setMatrixAt(idx, dummy.matrix);
      if (idx % 2 === 0) {
        this._registerCylinderCollider(b.x, b.z, 0.24, b.h * 0.7, { baseY: by, tag: 'bamboo' });
      }
    });
    bMesh.instanceMatrix.needsUpdate = true;
    if (bMesh.instanceColor) bMesh.instanceColor.needsUpdate = true;
    leafMesh.instanceMatrix.needsUpdate = true;
    grp.add(bMesh, leafMesh);

    // --- 3. Natural Forkroad Signpost (-216, 232) & Trail Guide Lanterns ---
    const fx = FORKROAD_POS.x;
    const fz = FORKROAD_POS.z;
    const fy = getGroundOnlyHeight(fx, fz);
    const signGroup = new THREE.Group();
    signGroup.position.set(fx, fy, fz);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.2, 6), darkTimberMat);
    post.position.y = 1.6;
    post.castShadow = true;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.32, 4), oldWoodMat);
    cap.position.y = 3.32;
    cap.rotation.y = Math.PI * 0.25;

    // Left/NE Fork Arrow Plaque -> Blossom-Creek Market Town (-138, 148)
    const leftPlaque = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.34, 0.1), oldWoodMat);
    leftPlaque.position.set(0.55, 2.58, -0.55);
    leftPlaque.rotation.y = Math.PI * 0.28;
    const leftTip = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.22, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xffc66e })
    );
    leftTip.position.set(1.22, 2.58, -1.12);
    leftTip.rotation.y = Math.PI * 0.28;
    leftTip.userData.skipInkOutline = true;

    // Right/East Fork Arrow Plaque -> Sakura Mirror Lake & Wayfarer Shrine (0, 56)
    const rightPlaque = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.34, 0.1), oldWoodMat);
    rightPlaque.position.set(0.85, 2.08, 0.02);
    rightPlaque.rotation.y = 0.0;
    const rightTip = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.22, 0.12),
      new THREE.MeshBasicMaterial({ color: 0x6ef0b4 })
    );
    rightTip.position.set(1.72, 2.08, 0.02);
    rightTip.userData.skipInkOutline = true;

    // Hanging road lantern on signpost
    const signLanMat = new THREE.MeshBasicMaterial({ color: 0xffc86a });
    const signLan = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), signLanMat);
    signLan.position.set(-0.42, 2.65, 0.28);
    signLan.userData.skipInkOutline = true;
    this.lanternCores.push({ material: signLanMat, phase: 1.1 });

    signGroup.add(post, cap, leftPlaque, leftTip, rightPlaque, rightTip, signLan);
    grp.add(signGroup);
    this._registerCylinderCollider(fx, fz, 0.35, 3.2, { baseY: fy, tag: 'signpost' });

    // Trail guide stone lanterns lining the Left Fork (to Blossom-Creek) & mossy waystones along Right Fork
    const leftLanternPts = [
      [-1348, 1448],
      [-1312, 1412],
      [-1264, 1372],
      [-1220, 1348],
    ];
    leftLanternPts.forEach(([lx, lz], idx) => {
      const ly = getGroundOnlyHeight(lx, lz);
      const l = new THREE.Group();
      l.position.set(lx, ly - 0.1, lz);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.85, 6), stoneMat);
      sh.position.y = 0.92;
      const coreM = new THREE.MeshBasicMaterial({ color: 0xffc66e });
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.38), coreM);
      core.position.y = 2.02;
      core.userData.skipInkOutline = true;
      const rf = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.44, 6), stoneMat);
      rf.position.y = 2.42;
      l.add(sh, core, rf);
      grp.add(l);
      this.lanternCores.push({ material: coreM, phase: idx * 1.4 });
      this._registerCylinderCollider(lx, lz, 0.38, 2.5, { baseY: ly, tag: 'lantern' });
    });

    const rightWaystonePts = [
      [-1334, 1474],
      [-1282, 1474],
      [-1218, 1468],
      [-1146, 1446],
    ];
    rightWaystonePts.forEach(([wx, wz]) => {
      const wy = getGroundOnlyHeight(wx, wz);
      const ws = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.45, 0.46), stoneMat);
      ws.position.set(wx, wy + 0.68, wz);
      ws.rotation.y = 0.3;
      ws.castShadow = true;
      grp.add(ws);
      this._registerCylinderCollider(wx, wz, 0.48, 1.5, { baseY: wy, tag: 'waystone' });
    });

    applyInkOutline(grp, { thickness: 0.02 });
    this.group.add(grp);
  }

  /**
   * M22: Scattered roadside pebbles & wooden milestone lantern posts along all sandy highways
   * so pathways read vividly across the 10000x10000 realm!
   */
  _buildRoadsideMilestones() {
    const pebblePts = [];
    const postPts = [];
    WORLD_ROADS.forEach((road) => {
      const pts = road.points;
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, az] = pts[i];
        const [bx, bz] = pts[i + 1];
        const segLen = Math.hypot(bx - ax, bz - az);
        const dirX = (bx - ax) / Math.max(0.01, segLen);
        const dirZ = (bz - az) / Math.max(0.01, segLen);
        const perpX = -dirZ;
        const perpZ = dirX;

        // Roadside pebbles every ~18m along shoulders (skipped on bridges/water)
        const pCount = Math.min(24, Math.max(2, Math.floor(segLen / 32)));
        for (let k = 1; k < pCount; k++) {
          const t = k / pCount;
          const side = k % 2 === 0 ? 1 : -1;
          const off = road.width * 0.92 + 0.6;
          const px = ax + (bx - ax) * t + perpX * side * off;
          const pz = az + (bz - az) * t + perpZ * side * off;
          const py = getGroundOnlyHeight(px, pz);
          if (py > WATER_LEVEL + 0.3) pebblePts.push({ x: px, y: py, z: pz, s: 0.22 + (k % 3) * 0.09 });
        }

        // Timber milestone lantern posts every ~260m along highways
        const mCount = Math.min(6, Math.floor(segLen / 260));
        for (let m = 1; m <= mCount; m++) {
          const t = m / (mCount + 1);
          const off = road.width + 1.8;
          const mx = ax + (bx - ax) * t + perpX * off;
          const mz = az + (bz - az) * t + perpZ * off;
          const my = getGroundOnlyHeight(mx, mz);
          if (my > WATER_LEVEL + 0.4) postPts.push({ x: mx, y: my, z: mz });
        }
      }
    });

    const dummy = new THREE.Object3D();
    if (pebblePts.length > 0) {
      const pGeo = new THREE.DodecahedronGeometry(1, 0);
      const pMat = new THREE.MeshStandardMaterial({ color: 0x9c8b70, roughness: 0.92 });
      const pMesh = new THREE.InstancedMesh(pGeo, pMat, pebblePts.length);
      pebblePts.forEach((p, idx) => {
        dummy.position.set(p.x, p.y + 0.06, p.z);
        dummy.rotation.set(idx * 0.4, idx * 1.1, 0);
        dummy.scale.set(p.s * 1.4, p.s * 0.55, p.s * 1.1);
        dummy.updateMatrix();
        pMesh.setMatrixAt(idx, dummy.matrix);
      });
      pMesh.instanceMatrix.needsUpdate = true;
      this.group.add(pMesh);
    }

    if (postPts.length > 0) {
      const postGeo = new THREE.CylinderGeometry(0.12, 0.16, 2.7, 6);
      postGeo.translate(0, 1.35, 0);
      const postMat = new THREE.MeshStandardMaterial({ color: 0x4b3624, roughness: 0.88 });
      const postMesh = new THREE.InstancedMesh(postGeo, postMat, postPts.length);
      const capGeo = new THREE.SphereGeometry(0.22, 7, 7);
      const capMat = new THREE.MeshBasicMaterial({ color: 0xffcc70 });
      const capMesh = new THREE.InstancedMesh(capGeo, capMat, postPts.length);
      postPts.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postMesh.setMatrixAt(idx, dummy.matrix);
        dummy.position.set(p.x, p.y + 2.75, p.z);
        dummy.updateMatrix();
        capMesh.setMatrixAt(idx, dummy.matrix);
      });
      postMesh.instanceMatrix.needsUpdate = true;
      capMesh.instanceMatrix.needsUpdate = true;
      this.group.add(postMesh, capMesh);
    }
  }

  _buildFiveBiomeForests() {
    const trunkData = [];
    const branchData = [];
    const canopyClusters = [];
    const pineTiers = [];

    const isClearForTree = (x, z) => {
      if (Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z) < 28.0) return false; // Broken Hut Clearing
      if (Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z) < 18.0) return false;
      if (Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z) < 19.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z) < 29.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z) < 28.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z) < 28.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z) < 33.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.skyPavilion.x, z - WORLD_LANDMARKS.skyPavilion.z) < 64.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.crimsonRavine.x, z - WORLD_LANDMARKS.crimsonRavine.z) < 64.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.lotusPavilion.x, z - WORLD_LANDMARKS.lotusPavilion.z) < 34.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.dragonCataract.x, z - WORLD_LANDMARKS.dragonCataract.z) < 38.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.demonAltar.x, z - WORLD_LANDMARKS.demonAltar.z) < 66.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.blossomTown.x, z - WORLD_LANDMARKS.blossomTown.z) < 74.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.cloudMistOutpost.x, z - WORLD_LANDMARKS.cloudMistOutpost.z) < 74.0) return false;
      // Keep ALL natural dirt/stone forkroads & highways clear!
      if (getRoadInfoAt(x, z).dist < 6.8) return false;
      // Keep river & all 3 reflection lakes clear
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH + 7.0) return false;
      for (let i = 0; i < BIOME_LAKES.length; i++) {
        const lk = BIOME_LAKES[i];
        if (Math.hypot(x - lk.x, z - lk.z) < lk.radius + 8.0) return false;
      }
      for (let i = 0; i < CLIMBABLE_PLATEAUS.length; i++) {
        const p = CLIMBABLE_PLATEAUS[i];
        const dp = Math.hypot(x - p.x, z - p.z);
        if (dp < p.radius + p.rimWidth + 2.5) return false;
      }
      for (let i = 0; i < TREASURE_CHESTS.length; i++) {
        const ch = TREASURE_CHESTS[i];
        if (Math.hypot(x - ch.x, z - ch.z) < 4.5) return false;
      }
      return true;
    };

    const addBroadleafTree = (x, z, palette, scale = 1.0) => {
      const y = getGroundOnlyHeight(x, z);
      const h = (4.4 + Math.random() * 2.4) * scale;
      const leanX = (Math.random() - 0.5) * 0.14;
      const leanZ = (Math.random() - 0.5) * 0.14;
      const trunkR = 0.3 * scale;
      trunkData.push({ x, y, z, h, leanX, leanZ, r: trunkR });
      this._registerCylinderCollider(x, z, trunkR + 0.16, h * 0.85, { baseY: y, tag: 'tree' });

      for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * Math.PI * 2 + Math.random() * 0.7;
        const bx = x + Math.cos(ba) * 0.9 * scale;
        const bz = z + Math.sin(ba) * 0.9 * scale;
        const by = y + h * 0.76;
        branchData.push({ x: bx, y: by, z: bz, len: 2.1 * scale, yaw: ba, tilt: 0.65 });

        for (let p = 0; p < 2; p++) {
          const rad = (1.6 + Math.random() * 1.15) * scale;
          canopyClusters.push({
            x: bx + Math.cos(ba + p * 0.5) * (0.95 * scale),
            y: by + (0.95 + p * 0.55) * scale,
            z: bz + Math.sin(ba + p * 0.5) * (0.95 * scale),
            sx: rad * 1.28,
            sy: rad * 0.72,
            sz: rad * 1.22,
            colorHex: palette[Math.floor(Math.random() * palette.length)],
          });
        }
      }
      const topR = (2.15 + Math.random() * 0.75) * scale;
      canopyClusters.push({
        x,
        y: y + h + 0.65 * scale,
        z,
        sx: topR * 1.25,
        sy: topR * 0.78,
        sz: topR * 1.25,
        colorHex: palette[0],
      });
    };

    const addPineTree = (x, z, scale = 1.0) => {
      const y = getGroundOnlyHeight(x, z);
      const h = (5.6 + Math.random() * 2.8) * scale;
      const trunkR = 0.26 * scale;
      trunkData.push({ x, y, z, h: h * 0.72, leanX: 0, leanZ: 0, r: trunkR });
      this._registerCylinderCollider(x, z, trunkR + 0.16, h * 0.72, { baseY: y, tag: 'tree' });
      const pinePalette = [0x1c4a32, 0x225c3c, 0x163b28];
      for (let t = 0; t < 3; t++) {
        pineTiers.push({
          x,
          y: y + h * (0.45 + t * 0.24),
          z,
          r: (2.3 - t * 0.52) * scale,
          h: (2.4 - t * 0.25) * scale,
          colorHex: pinePalette[t % pinePalette.length],
        });
      }
    };

    // 1. Sakura Sanctuary Trees (around Wayfarer Shrine & Sakura Mirror Lake)
    const sakuraColors = [0xff9ec4, 0xffb8d4, 0xff7eb3, 0xffe0ec];
    for (let i = 0; i < 68; i++) {
      const ang = (i / 68) * Math.PI * 2 + Math.random() * 0.3;
      const rad = 22 + Math.random() * 240;
      const x = WORLD_LANDMARKS.shrine.x + Math.cos(ang) * rad;
      const z = WORLD_LANDMARKS.shrine.z + Math.sin(ang) * rad;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, sakuraColors, 0.95 + Math.random() * 0.5);
    }

    // 2. Crimson Maple Ruins Forest (around North & Kurogane)
    const mapleColors = [0xd92a24, 0xe84824, 0xf26b26, 0xb81c20, 0xff9436];
    for (let i = 0; i < 96; i++) {
      const x = (Math.random() - 0.5) * 1800;
      const z = -620 - Math.random() * 2400;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, mapleColors, 1.05 + Math.random() * 0.6);
    }

    // 3. Golden Ginkgo & Evergreen Pine Summit (West & Cloud-Mist Highlands)
    const ginkgoColors = [0xf5be28, 0xffd645, 0xe59c1c, 0xffe678];
    for (let i = 0; i < 104; i++) {
      const x = -980 - Math.random() * 2200;
      const z = -2200 + Math.random() * 2400;
      if (!isClearForTree(x, z)) continue;
      if (i % 2 === 0) addBroadleafTree(x, z, ginkgoColors, 1.0 + Math.random() * 0.55);
      else addPineTree(x, z, 1.05 + Math.random() * 0.6);
    }

    // 4. Indigo Wisteria & Foothill Trees (SW around Blossom-Creek, Broken Hut & Gorge)
    const wisteriaColors = [0x9262f5, 0xb28aff, 0x7344d8, 0xd4baff];
    for (let i = 0; i < 92; i++) {
      const x = -850 - Math.random() * 2200;
      const z = 520 + Math.random() * 1450;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, wisteriaColors, 0.95 + Math.random() * 0.55);
    }

    // 5. Emerald Bamboo Sea & Foothill Groves (East + Lush Bamboo Belt around Starting Clearing!)
    const bambooStalkMat = new THREE.MeshStandardMaterial({ color: 0x267542, roughness: 0.52 });
    const bambooLeafColors = [0x2ea652, 0x3dc462, 0x1e803e, 0x56d474];
    const bambooPositions = [];
    for (let i = 0; i < 180; i++) {
      const x = 680 + Math.random() * 2200;
      const z = -1250 + Math.random() * 2800;
      if (isClearForTree(x, z)) {
        bambooPositions.push({ x, z, h: 10.5 + Math.random() * 7.5 });
      }
    }
    // Extra dense bamboo forest ring between Broken Hut (-1400, 1500) and Blossom-Creek / Sakura Lake!
    for (let i = 0; i < 120; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 46 + Math.random() * 195;
      const x = BROKEN_HUT_POS.x + Math.cos(ang) * rad;
      const z = BROKEN_HUT_POS.z + Math.sin(ang) * rad;
      if (isClearForTree(x, z)) {
        bambooPositions.push({ x, z, h: 10.0 + Math.random() * 7.0 });
      }
    }
    const bambooGeo = new THREE.CylinderGeometry(0.11, 0.16, 1, 7);
    bambooGeo.translate(0, 0.5, 0);
    const bambooMesh = new THREE.InstancedMesh(bambooGeo, bambooStalkMat, bambooPositions.length);
    bambooMesh.castShadow = true;
    bambooMesh.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const colTmp = new THREE.Color();

    bambooPositions.forEach((bp, idx) => {
      const y = getGroundOnlyHeight(bp.x, bp.z);
      dummy.position.set(bp.x, y - 0.3, bp.z); // Foundation-snapped cleanly onto slopes!
      dummy.rotation.set((Math.random() - 0.5) * 0.08, 0, (Math.random() - 0.5) * 0.08);
      dummy.scale.set(1, bp.h, 1);
      dummy.updateMatrix();
      bambooMesh.setMatrixAt(idx, dummy.matrix);
      colTmp.setHex(idx % 3 === 0 ? 0x1f6838 : idx % 3 === 1 ? 0x2f8c4c : 0x389c52);
      bambooMesh.setColorAt(idx, colTmp);

      if (idx % 2 === 0) {
        this._registerCylinderCollider(bp.x, bp.z, 0.24, bp.h * 0.8, { baseY: y, tag: 'bamboo' });
        canopyClusters.push({
          x: bp.x,
          y: y + bp.h * 0.88,
          z: bp.z,
          sx: 2.4 + Math.random() * 1.1,
          sy: 0.95 + Math.random() * 0.45,
          sz: 2.4 + Math.random() * 1.1,
          colorHex: bambooLeafColors[idx % bambooLeafColors.length],
        });
      }
    });
    bambooMesh.instanceMatrix.needsUpdate = true;
    if (bambooMesh.instanceColor) bambooMesh.instanceColor.needsUpdate = true;
    this.group.add(bambooMesh);

    // Instanced Sculpted Bark Trunks (sunk -0.35m so nothing ever floats on slopes!)
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x332824, roughness: 0.9 });
    const trunkGeo = new THREE.CylinderGeometry(0.55, 1.0, 1, 7);
    trunkGeo.translate(0, 0.5, 0);
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, barkMat, trunkData.length);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    trunkData.forEach((t, i) => {
      dummy.position.set(t.x, t.y - 0.35, t.z);
      dummy.rotation.set(t.leanX, i * 0.9, t.leanZ);
      dummy.scale.set(t.r, t.h + 0.35, t.r);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix);
    });
    trunkMesh.instanceMatrix.needsUpdate = true;
    this.group.add(trunkMesh);

    const branchMesh = new THREE.InstancedMesh(trunkGeo, barkMat, branchData.length);
    branchMesh.castShadow = true;
    branchData.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(b.tilt, b.yaw, 0);
      dummy.scale.set(0.11, b.len, 0.11);
      dummy.updateMatrix();
      branchMesh.setMatrixAt(i, dummy.matrix);
    });
    branchMesh.instanceMatrix.needsUpdate = true;
    this.group.add(branchMesh);

    const leafGeo = new THREE.DodecahedronGeometry(1.0, 1);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.78,
      metalness: 0.02,
      flatShading: true,
    });
    const canopyMesh = new THREE.InstancedMesh(leafGeo, leafMat, canopyClusters.length);
    canopyMesh.castShadow = true;
    canopyMesh.receiveShadow = true;
    canopyClusters.forEach((c, i) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(i * 0.4, i * 1.1, i * 0.25);
      dummy.scale.set(c.sx, c.sy, c.sz);
      dummy.updateMatrix();
      canopyMesh.setMatrixAt(i, dummy.matrix);
      colTmp.setHex(c.colorHex);
      canopyMesh.setColorAt(i, colTmp);
    });
    canopyMesh.instanceMatrix.needsUpdate = true;
    if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    this.group.add(canopyMesh);

    const pineGeo = new THREE.ConeGeometry(1, 1, 7);
    const pineMesh = new THREE.InstancedMesh(pineGeo, leafMat, pineTiers.length);
    pineMesh.castShadow = true;
    pineMesh.receiveShadow = true;
    pineTiers.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, i * 0.8, 0);
      dummy.scale.set(p.r, p.h, p.r);
      dummy.updateMatrix();
      pineMesh.setMatrixAt(i, dummy.matrix);
      colTmp.setHex(p.colorHex);
      pineMesh.setColorAt(i, colTmp);
    });
    pineMesh.instanceMatrix.needsUpdate = true;
    if (pineMesh.instanceColor) pineMesh.instanceColor.needsUpdate = true;
    this.group.add(pineMesh);
  }

  _buildEmeraldSunbeams() {
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff0b2,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const spots = [
      { x: -232, z: 248 },
      { x: -214, z: 230 },
      { x: 162, z: 36 },
      { x: 224, z: 62 },
      { x: 262, z: 18 },
      { x: 196, z: -32 },
      { x: 248, z: 82 },
    ];
    spots.forEach((s, idx) => {
      const y = getGroundOnlyHeight(s.x, s.z);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 3.6, 22, 10, 1, true), beamMat);
      shaft.position.set(s.x, y + 10.5, s.z);
      shaft.rotation.z = 0.24;
      shaft.rotation.x = 0.12;
      this.group.add(shaft);
      this.sunbeams.push({ mesh: shaft, phase: idx * 1.2 });
    });
  }

  _buildWisteriaArchesAndWisps() {
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x343248, roughness: 0.9 });
    const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x2a283c, roughness: 0.88 });
    const deadwoodMat = new THREE.MeshStandardMaterial({ color: 0x25202e, roughness: 0.92 });
    const wisteriaMat = new THREE.MeshBasicMaterial({ color: 0xb788ff });
    const lanternCoreMat = new THREE.MeshBasicMaterial({ color: 0xcaa4ff });
    const gx = WORLD_LANDMARKS.shadowGorge.x;
    const gz = WORLD_LANDMARKS.shadowGorge.z;

    // Grand Wisteria Rock Arch framing the NE entry corridor strictly outside 28m perimeter
    const archX = gx + 29.0;
    const archZ = gz - 12.0;
    const archYaw = Math.atan2(archX - gx, archZ - gz);
    const legOffX = Math.cos(archYaw) * 9.2;
    const legOffZ = -Math.sin(archYaw) * 9.2;
    const archBaseY = Math.min(
      getGroundOnlyHeight(archX + legOffX, archZ + legOffZ),
      getGroundOnlyHeight(archX - legOffX, archZ - legOffZ),
      getGroundOnlyHeight(archX, archZ)
    );
    const archGroup = new THREE.Group();
    archGroup.position.set(archX, archBaseY, archZ);
    archGroup.rotation.y = archYaw;

    const arch = new THREE.Mesh(new THREE.TorusGeometry(9.2, 1.3, 8, 22, Math.PI), rockMat);
    arch.position.y = 1.4;
    arch.castShadow = true;
    arch.receiveShadow = true;
    archGroup.add(arch);

    [-9.2, 9.2].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 2.0, 5.4, 7), rockMat);
      leg.position.set(lx, -0.7, 0);
      leg.castShadow = true;
      leg.receiveShadow = true;
      archGroup.add(leg);
    });
    // Register solid colliders on both arch footings!
    this._registerCylinderCollider(archX + legOffX, archZ + legOffZ, 1.75, 5.5, { baseY: archBaseY, climbable: true, tag: 'arch' });
    this._registerCylinderCollider(archX - legOffX, archZ - legOffZ, 1.75, 5.5, { baseY: archBaseY, climbable: true, tag: 'arch' });

    for (let i = 0; i < 12; i++) {
      const t = (i + 1) / 13;
      const a = t * Math.PI;
      const lx = Math.cos(a) * 8.5;
      const ly = Math.sin(a) * 8.5 + 1.4;
      const chain = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.2 + (i % 3) * 0.75, 5), wisteriaMat);
      chain.rotation.x = Math.PI;
      chain.position.set(lx, ly - 1.15, 0);
      archGroup.add(chain);
    }
    this.group.add(archGroup);

    // Perimeter Gorge Boulders & Deadwood strictly outside 30m..36m with solid colliders
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      let dAng = ang - (-0.42);
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      if (Math.abs(dAng) < 0.44) continue;

      const rad = 30.8 + (i % 3) * 2.4;
      const rx = gx + Math.cos(ang) * rad;
      const rz = gz + Math.sin(ang) * rad;
      const ry = getGroundOnlyHeight(rx, rz);
      const bRad = 1.7 + (i % 3) * 0.55;

      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(bRad, 0), rockMat);
      boulder.scale.set(1.25, 0.85 + (i % 2) * 0.35, 1.15);
      boulder.position.set(rx, ry + 0.35, rz);
      boulder.rotation.set(i * 0.3, i * 0.9, 0);
      boulder.castShadow = true;
      boulder.receiveShadow = true;
      this.group.add(boulder);
      this._registerCylinderCollider(rx, rz, bRad * 1.05, bRad * 1.4, {
        baseY: ry,
        climbable: true,
        tag: 'boulder',
      });

      if (i % 3 === 0) {
        const tx = gx + Math.cos(ang + 0.14) * (rad + 2.4);
        const tz = gz + Math.sin(ang + 0.14) * (rad + 2.4);
        const ty = getGroundOnlyHeight(tx, tz);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.44, 5.8, 6), deadwoodMat);
        trunk.position.set(tx, ty + 2.3, tz);
        trunk.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.14;
        trunk.castShadow = true;
        this.group.add(trunk);
        this._registerCylinderCollider(tx, tz, 0.48, 5.2, { baseY: ty, tag: 'tree' });

        const drape = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.6, 6), wisteriaMat);
        drape.rotation.x = Math.PI;
        drape.position.set(tx, ty + 4.4, tz);
        this.group.add(drape);
      }
    }

    // 6 Gorge Stone Lanterns encircling Kageyama's basin at r = 29.2m
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.25;
      const lx = gx + Math.cos(ang) * 29.2;
      const lz = gz + Math.sin(ang) * 29.2;
      const ly = getGroundOnlyHeight(lx, lz);
      const l = new THREE.Group();
      l.position.set(lx, ly - 0.12, lz);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 2.0, 6), darkStoneMat);
      shaft.position.y = 0.9;
      shaft.castShadow = true;
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.42), lanternCoreMat);
      core.position.y = 2.05;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.48, 6), darkStoneMat);
      roof.position.y = 2.5;
      l.add(shaft, core, roof);
      this.group.add(l);
      this._registerCylinderCollider(lx, lz, 0.44, 2.8, { baseY: ly, tag: 'lantern' });
    }

    // Glowing cyan/gold shrine wisps & fireflies
    const wispCount = 72;
    const pos = new Float32Array(wispCount * 3);
    const cols = new Float32Array(wispCount * 3);
    this._fireflySeeds = [];
    const cGold = new THREE.Color(0xffd978);
    const cCyan = new THREE.Color(0x78f0ff);

    for (let i = 0; i < wispCount; i++) {
      const inGorge = i >= 38;
      const cx = inGorge ? gx : WORLD_LANDMARKS.shrine.x;
      const cz = inGorge ? gz : WORLD_LANDMARKS.shrine.z;
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.5 + Math.random() * 20;
      const bx = cx + Math.cos(ang) * rad;
      const bz = cz + Math.sin(ang) * rad;
      const by = getGroundOnlyHeight(bx, bz) + 1.0 + Math.random() * 3.0;
      pos[i * 3] = bx;
      pos[i * 3 + 1] = by;
      pos[i * 3 + 2] = bz;
      const c = inGorge ? cCyan : cGold;
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
      this._fireflySeeds.push({ bx, by, bz, phase: Math.random() * Math.PI * 2, spd: 0.7 + Math.random() * 0.8 });
    }

    this.fireflyGeo = new THREE.BufferGeometry();
    this.fireflyGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.fireflyGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    this.fireflyMat = new THREE.PointsMaterial({
      size: 0.34,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.fireflyPoints = new THREE.Points(this.fireflyGeo, this.fireflyMat);
    this.group.add(this.fireflyPoints);
  }

  _buildWindFoliage() {
    const count = 1750;
    const bladeGeo = new THREE.ConeGeometry(0.075, 1.1, 4);
    bladeGeo.translate(0, 0.55, 0);

    this._foliageUniforms = {
      uTime: { value: 0 },
      uWind: { value: 1.0 },
    };

    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.84,
      metalness: 0.02,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this._foliageUniforms.uTime;
      shader.uniforms.uWind = this._foliageUniforms.uWind;
      shader.vertexShader =
        'uniform float uTime;\nuniform float uWind;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float bend = transformed.y * transformed.y;
          vec4 wp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float gust = sin(uTime * 2.4 + wp.x * 0.18 + wp.z * 0.16) * 0.24 * uWind;
          transformed.x += gust * bend;
          transformed.z += cos(uTime * 1.9 + wp.z * 0.22) * 0.12 * uWind * bend;`
        );
    };

    const mesh = new THREE.InstancedMesh(bladeGeo, mat, count);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let placed = 0;
    let tries = 0;

    while (placed < count && tries < count * 5) {
      tries += 1;
      const isReed = placed < 750;
      const x = (Math.random() - 0.5) * 860;
      let z;
      if (isReed) {
        const side = Math.random() < 0.5 ? -1 : 1;
        z = getRiverCenterZ(x) + side * (RIVER_HALF_WIDTH + 1.2 + Math.random() * 7.5);
      } else {
        z = (Math.random() - 0.5) * 840;
      }

      if (Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z) < 16.0) continue;
      if (Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z) < 15.0) continue;
      if (Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z) < 14.0) continue;
      if (Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z) < 25.0) continue;
      if (Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z) < 25.0) continue;
      if (Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z) < 25.0) continue;
      if (Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z) < 28.0) continue;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH + 0.4) continue;

      const y = getGroundOnlyHeight(x, z);
      if (y < WATER_LEVEL + 0.15) continue; // Keep dry reeds/grass strictly above water!

      dummy.position.set(x, y - 0.08, z);
      dummy.rotation.set(0, Math.random() * Math.PI * 2, 0);
      const hScale = isReed ? 0.95 + Math.random() * 1.2 : 0.5 + Math.random() * 0.8;
      dummy.scale.set(0.85 + Math.random() * 0.5, hScale, 0.85 + Math.random() * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(placed, dummy.matrix);

      const biome = getBiomeAt(x, z);
      const hex =
        biome === 'maple'
          ? 0x9e3b2e
          : biome === 'ginkgo'
            ? 0x9e8c34
            : biome === 'wisteria'
              ? 0x4b4e78
              : biome === 'bamboo'
                ? 0x2f7d48
                : 0x4e8a58;
      color.setHex(hex);
      mesh.setColorAt(placed, color);
      placed += 1;
    }

    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.group.add(mesh);
  }

  _buildWaterfalls() {
    this.waterfallUniforms = { uTime: { value: 0 } };
    const wfMat = new THREE.ShaderMaterial({
      uniforms: this.waterfallUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float flow = vUv.y * 5.0 + uTime * 2.4;
          float streaks = sin(vUv.x * 26.0) * 0.5 + 0.5;
          float foam = smoothstep(0.25, 0.85, sin(flow * 4.5 + streaks * 3.0) * 0.5 + 0.5);
          float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          float topBotFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
          vec3 col = mix(vec3(0.32, 0.78, 0.82), vec3(0.95, 0.99, 0.98), foam);
          float alpha = edgeFade * topBotFade * (0.58 + foam * 0.36);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const falls = [
      { x: -1350, z: -2992, w: 14.0, h: 32, rotY: 0.0 },
      { x: -2420, z: -610, w: 10.0, h: 28, rotY: 0.45 },
      { x: 2210, z: -990, w: 10.0, h: 26, rotY: -0.65 },
    ];
    falls.forEach((f) => {
      const y = getGroundOnlyHeight(f.x, f.z);
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(f.w, f.h), wfMat);
      sheet.position.set(f.x, y + f.h * 0.42, f.z);
      sheet.rotation.y = f.rotY;
      this.group.add(sheet);

      const pool = new THREE.Mesh(
        new THREE.CircleGeometry(f.w * 0.92, 24),
        new THREE.MeshBasicMaterial({
          color: 0x4ad2c8,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        })
      );
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(f.x, Math.max(WATER_LEVEL + 0.08, y + 0.16), f.z);
      this.group.add(pool);
    });
  }

  _buildPerimeterMountainsAndClouds() {
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0x62738a,
      roughness: 0.95,
      flatShading: true,
    });
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2;
      const r = 4920 + (i % 3) * 140;
      const h = 360 + (i % 4) * 130;
      const w = 320 + (i % 3) * 110;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(w, h, 5), peakMat);
      cone.position.set(Math.cos(a) * r, h * 0.36 - 10, Math.sin(a) * r);
      cone.rotation.y = i * 0.7;
      this.group.add(cone);
    }

    this.clouds = [];
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xfff8ee,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    for (let i = 0; i < 20; i++) {
      const cGroup = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(8 + p * 2.5, 10, 8), cloudMat);
        puff.scale.set(2.4, 0.55, 1.3);
        puff.position.set((p - 1) * 10.5, p === 1 ? 1.8 : 0, (p - 1) * 2.5);
        cGroup.add(puff);
      }
      const bx = (Math.random() - 0.5) * 6400;
      const by = 180 + Math.random() * 120;
      const bz = (Math.random() - 0.5) * 6400;
      cGroup.position.set(bx, by, bz);
      this.group.add(cGroup);
      this.clouds.push({ group: cGroup, speed: 1.8 + Math.random() * 2.0 });
    }
  }

  _buildAmbientPetals() {
    this.totalLeafCount = 150;
    const leafGeo = new THREE.PlaneGeometry(0.28, 0.22);
    this.leafMat = new THREE.MeshBasicMaterial({
      color: 0xffa6ca,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    this.leafMesh = new THREE.InstancedMesh(leafGeo, this.leafMat, this.totalLeafCount);
    this.leafMesh.frustumCulled = false;

    this.leafData = [];
    this._leafDummy = new THREE.Object3D();
    for (let i = 0; i < this.totalLeafCount; i++) {
      this.leafData.push({
        ox: (Math.random() - 0.5) * 46,
        y: 1 + Math.random() * 14,
        oz: (Math.random() - 0.5) * 46,
        vx: 1.1 + Math.random() * 1.4,
        vy: -(0.55 + Math.random() * 0.7),
        vz: 0.6 + Math.random() * 0.9,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 3.8,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.65,
      });
    }
    this.group.add(this.leafMesh);
  }

  _buildRain() {
    const count = this.totalRainCount;
    const radius = 44;
    const height = 28;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const speedScales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(Math.random()) * radius;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.random() * height;
      positions[i * 3 + 2] = Math.sin(theta) * r;
      phases[i] = Math.random();
      speedScales[i] = 0.8 + Math.random() * 0.45;
    }

    this.rainGeometry = new THREE.BufferGeometry();
    this.rainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainGeometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    this.rainGeometry.setAttribute('aSpeedScale', new THREE.BufferAttribute(speedScales, 1));

    this.rainMaterial = new THREE.ShaderMaterial({
      vertexShader: rainVert,
      fragmentShader: rainFrag,
      uniforms: {
        uTime: { value: 0 },
        uHeight: { value: height },
        uRadius: { value: radius },
        uSpeed: { value: 19.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.rainPoints = new THREE.Points(this.rainGeometry, this.rainMaterial);
    this.rainPoints.frustumCulled = false;
    this.group.add(this.rainPoints);
  }

  _updateBiomeAtmosphere(dt, fx, fz) {
    const w = getBiomeWeights(fx, fz);

    const blendPalette = (field, target) => {
      target.setRGB(0, 0, 0);
      for (const [k, weight] of Object.entries(w)) {
        const c = BIOME_PALETTES[k][field];
        target.r += c.r * weight;
        target.g += c.g * weight;
        target.b += c.b * weight;
      }
      return target;
    };

    const tFog = blendPalette('fog', new THREE.Color());
    const tSkyTop = blendPalette('skyTop', new THREE.Color());
    const tSkyHor = blendPalette('skyHorizon', new THREE.Color());
    const tSun = blendPalette('sun', new THREE.Color());
    const tHemiSky = blendPalette('hemiSky', new THREE.Color());
    const tHemiGnd = blendPalette('hemiGround', new THREE.Color());

    const dominant = getBiomeAt(fx, fz);
    const tPetal = new THREE.Color(BIOME_PALETTES[dominant].petalHex);

    if (this.phase2Blend > 0.001) {
      tFog.lerp(this._fogP2, this.phase2Blend * 0.72);
      tSkyTop.lerp(this._skyTopP2, this.phase2Blend * 0.72);
      tSkyHor.lerp(this._fogP2, this.phase2Blend * 0.72);
      tSun.lerp(this._sunP2, this.phase2Blend * 0.72);
    }
    if (this.phase3Blend > 0.001) {
      tFog.lerp(this._fogP3, this.phase3Blend * 0.88);
      tSkyTop.lerp(this._skyTopP3, this.phase3Blend * 0.92);
      tSkyHor.lerp(this._fogP3, this.phase3Blend * 0.88);
      tSun.lerp(this._sunP3, this.phase3Blend * 0.9);
    }

    const rate = 1 - Math.exp(-2.0 * dt);
    this._curFog.lerp(tFog, rate);
    this._curSkyTop.lerp(tSkyTop, rate);
    this._curSkyHorizon.lerp(tSkyHor, rate);
    this._curSun.lerp(tSun, rate);
    this._curHemiSky.lerp(tHemiSky, rate);
    this._curHemiGround.lerp(tHemiGnd, rate);
    this._curPetalCol.lerp(tPetal, rate);

    this.scene.background.copy(this._curFog);
    this.scene.fog.color.copy(this._curFog);
    this.scene.fog.density = THREE.MathUtils.lerp(0.0038, 0.0088, Math.max(this.phase2Blend, this.phase3Blend));

    this.keyLight.color.copy(this._curSun);
    this.hemiLight.color.copy(this._curHemiSky);
    this.hemiLight.groundColor.copy(this._curHemiGround);

    if (this.skyUniforms) {
      this.skyUniforms.uTopColor.value.copy(this._curSkyTop);
      this.skyUniforms.uHorizonColor.value.copy(this._curSkyHorizon);
      this.skyUniforms.uSunColor.value.copy(this._curSun);
    }
    if (this.leafMat) {
      this.leafMat.color.copy(this._curPetalCol);
    }
    if (this.waterMaterial) {
      this.waterMaterial.uniforms.uFogColor.value.copy(this._curFog);
      this.waterMaterial.uniforms.uFogDensity.value = this.scene.fog.density;
    }
    syncInkOutlineFog(this.scene);
  }

  update(elapsedTime, dt = 1 / 60, focusPos = null) {
    if (Math.abs(this.phase2Blend - this.targetPhase2) > 0.001) {
      this.phase2Blend = THREE.MathUtils.lerp(this.phase2Blend, this.targetPhase2, 1 - Math.exp(-2.2 * dt));
    }
    if (Math.abs(this.phase3Blend - this.targetPhase3) > 0.001) {
      this.phase3Blend = THREE.MathUtils.lerp(this.phase3Blend, this.targetPhase3, 1 - Math.exp(-2.2 * dt));
    }

    const fx = focusPos ? focusPos.x : SPAWN_TERRACE_POS.x;
    const fz = focusPos ? focusPos.z : SPAWN_TERRACE_POS.z;

    this._updateBiomeAtmosphere(dt, fx, fz);
    // M22: Keep high-detail 900x900m terrain patch smoothly centered on the player across 10000x10000!
    this._recenterDetailTerrain(fx, fz, false);

    if (this.skyDome) {
      this.skyDome.position.set(fx, 0, fz);
    }
    if (this.rainPoints) {
      this.rainPoints.position.set(fx, 0, fz);
      const inRainyZone = fz < -50 || fx < -70 || this.phase2Blend > 0.1;
      this.rainPoints.visible = inRainyZone;
    }
    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uTime.value = elapsedTime;
    }
    if (this.waterMaterial) {
      this.waterMaterial.uniforms.uTime.value = elapsedTime;
    }
    if (this._foliageUniforms) {
      this._foliageUniforms.uTime.value = elapsedTime;
      this._foliageUniforms.uWind.value = 1.0 + this.phase2Blend * 0.8;
    }
    if (this.waterfallUniforms) {
      this.waterfallUniforms.uTime.value = elapsedTime;
    }

    // Dynamically center directional sunlight shadow frustum around player across the 640x640 world
    this.keyLight.position.set(fx - 28, 52, fz - 32);
    this.keyLight.target.position.set(fx, 0, fz);

    if (this.sealAltar) {
      this.sealAltar.scrollGroup.position.y = 2.15 + Math.sin(elapsedTime * 2.4) * 0.15;
      this.sealAltar.scrollGroup.rotation.y += dt * (this.sealAltar.unlocked ? 1.15 : 0.35);
      if (this.sealAltar.unlocked) {
        this.sealAltar.beaconMat.opacity = 0.24 + 0.14 * Math.sin(elapsedTime * 4.2);
      }
    }

    for (let i = 0; i < this.lanternCores.length; i++) {
      const core = this.lanternCores[i];
      const pulse = 0.9 + Math.sin(elapsedTime * 6.4 + core.phase) * 0.1;
      core.material.color.setRGB(Math.min(1, 1.0 * pulse), Math.min(1, 0.68 * pulse), Math.min(1, 0.28 * pulse));
    }

    for (let i = 0; i < this.lanternLights.length; i++) {
      const ll = this.lanternLights[i];
      const base = ll.baseIntensity || 1.8;
      ll.light.intensity = base * (0.9 + Math.sin(elapsedTime * 6.5 + ll.phase) * 0.12);
    }

    for (let i = 0; i < this.clothBanners.length; i++) {
      const cb = this.clothBanners[i];
      cb.pivot.rotation.x = 0.14 + Math.sin(elapsedTime * 2.8 + cb.phase) * 0.16;
      cb.pivot.rotation.z = Math.cos(elapsedTime * 2.1 + cb.phase) * 0.08;
    }

    if (this.clouds) {
      for (let i = 0; i < this.clouds.length; i++) {
        const c = this.clouds[i];
        c.group.position.x += c.speed * dt;
        if (c.group.position.x > 3400) c.group.position.x = -3400;
      }
    }

    if (this.fireflyGeo && this._fireflySeeds) {
      const attr = this.fireflyGeo.attributes.position;
      for (let i = 0; i < this._fireflySeeds.length; i++) {
        const s = this._fireflySeeds[i];
        attr.setXYZ(
          i,
          s.bx + Math.sin(elapsedTime * s.spd + s.phase) * 0.9,
          s.by + Math.sin(elapsedTime * (s.spd * 1.4) + s.phase) * 0.45,
          s.bz + Math.cos(elapsedTime * s.spd + s.phase) * 0.9
        );
      }
      attr.needsUpdate = true;
    }

    for (let i = 0; i < this.chests.length; i++) {
      const c = this.chests[i];
      if (c.opened && c.lidAngle > -1.44) {
        c.lidAngle = THREE.MathUtils.lerp(c.lidAngle, -1.45, 1 - Math.exp(-8 * dt));
        c.lidPivot.rotation.x = c.lidAngle;
      }
      if (!c.opened && c.beacon.visible) {
        c.beaconMat.opacity = 0.26 + 0.14 * Math.sin(elapsedTime * 3.4 + i);
        c.beacon.rotation.y += dt * 0.8;
      }
    }

    if (this.leafMesh) {
      const activeLeaves = this.leafMesh.count;
      const windMult = 1 + this.phase2Blend * 0.55;
      for (let i = 0; i < activeLeaves; i++) {
        const l = this.leafData[i];
        l.ox += (l.vx * windMult + Math.sin(elapsedTime * 2.2 + l.swayPhase) * 0.5) * dt;
        l.y += l.vy * dt;
        l.oz += (l.vz * windMult + Math.cos(elapsedTime * 1.9 + l.swayPhase) * 0.4) * dt;
        l.rx += l.spin * dt;
        l.ry += l.spin * 0.75 * dt;
        l.rz += l.spin * 0.5 * dt;

        if (l.y < 0.2 || l.ox > 26 || l.oz > 26) {
          l.ox = -24 + Math.random() * 44;
          l.y = 8 + Math.random() * 8;
          l.oz = -24 + Math.random() * 44;
        }

        this._leafDummy.position.set(fx + l.ox, l.y, fz + l.oz);
        this._leafDummy.rotation.set(l.rx, l.ry, l.rz);
        this._leafDummy.scale.setScalar(l.scale);
        this._leafDummy.updateMatrix();
        this.leafMesh.setMatrixAt(i, this._leafDummy.matrix);
      }
      this.leafMesh.instanceMatrix.needsUpdate = true;
    }
  }
}
