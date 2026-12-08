import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';
import waterVert from '../shaders/water.vert.glsl?raw';
import waterFrag from '../shaders/water.frag.glsl?raw';
import { applyInkOutline, syncInkOutlineFog } from '../vfx/InkStyle.js';
import { getPbrTextureSet, getGroundContactShadowTexture } from '../vfx/PBRTextures.js';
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
  bambooHut: { name: 'Ruined Bamboo Hut (Regressor Awakening)', x: -1400, z: 1500, radius: 52 },
  shrine: { name: 'Wayfarer Sakura Sanctuary', x: -520, z: 920, radius: 22 },
  sealAltar: { name: 'Ancient Ink Seal Altar', x: 0, z: -280, radius: 24 },
  bossArena: { name: 'Crimson Maple Ruins', x: 0, z: -2250, radius: 28 },
  bambooGrove: { name: 'Emerald Bamboo Sea', x: 1950, z: 420, radius: 28 },
  mountainSummit: { name: 'Golden Ginkgo Summit', x: -2350, z: -560, radius: 28 },
  shadowGorge: { name: 'Indigo Wisteria Gorge', x: -2550, z: 1180, radius: 30 },
  // M23: Faction Leader Summit Boss Arenas perched atop Tier 3 of each colossal 3-tiered Citadel!
  skyPavilion: { name: 'Orthodox Sky-Pavilion Summit', x: 3150, z: -2954, radius: 30 },
  crimsonRavine: { name: 'Unorthodox Crimson Keep Summit', x: 3050, z: 2854, radius: 30 },
  lotusPavilion: { name: 'Moonlit Lotus Pavilion', x: 1250, z: 2050, radius: 28 },
  dragonCataract: { name: 'Jade Dragon Cataract Basin', x: -1350, z: -2950, radius: 32 },
  demonAltar: { name: 'Obsidian Demon Summit Altar', x: -3250, z: -3054, radius: 30 },
  // M23: Two Monumental Scaled Rectangular Grid-Planned Murim Towns (184m x 156m, 48 Grand Buildings!)
  blossomTown: { name: 'Blossom-Creek Market Town', x: -1180, z: 1290, radius: 98, safeRadius: 108, halfW: 92, halfD: 78 },
  cloudMistOutpost: { name: 'Cloud-Mist Ridge Outpost', x: -1280, z: -820, radius: 98, safeRadius: 108, halfW: 92, halfD: 78 },
};

// M22/M23: Bright Sandy/Dirt Forkroads & Wide Regional Highways across the 10000x10000 realm!
export const WORLD_ROADS = [
  // 1. Broken Hut Clearing -> Natural Forkroad Signpost
  {
    id: 'hut_exit',
    width: 5.8,
    points: [
      [-1400, 1500],
      [-1386, 1486],
      [-1372, 1472],
    ],
  },
  // 2. Left / North-East Fork: Forkroad -> Blossom-Creek Town -> Wisteria Bridge -> Cloud-Mist Town -> Heavenly Demon Citadel Gate
  {
    id: 'left_fork_village',
    width: 6.8,
    points: [
      [-1372, 1472],
      [-1295, 1412],
      [-1180, 1372],
      [-1180, 1290],
      [-1180, 1208],
      [-1240, 620],
      [-1280, 60],
      [-1280, -340],
      [-1280, -738],
      [-1280, -820],
      [-1280, -902],
      [-2150, -1720],
      [-3250, -2790],
    ],
  },
  // 3. Right / East Fork: Forkroad -> Sakura Mirror Lake -> Wayfarer Sakura Sanctuary
  {
    id: 'right_fork_shrine',
    width: 6.2,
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
    width: 7.2,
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
    width: 6.8,
    points: [
      [-520, 920],
      [680, 660],
      [1950, 420],
      [1850, 60],
      [1850, -480],
      [2520, -1620],
      [3150, -2690],
    ],
  },
  // 6. Southeastern Ravine Highway: Sakura Mirror Lake -> Moonlit Lotus Pavilion -> Unorthodox Fortress Gate
  {
    id: 'south_unorthodox',
    width: 6.6,
    points: [
      [-1080, 1432],
      [-80, 1780],
      [1250, 2050],
      [2180, 2380],
      [3050, 2590],
    ],
  },
  // 7. Western Gorge, Golden Ginkgo Summit & Jade Dragon Spurs
  {
    id: 'west_gorge_spur',
    width: 6.0,
    points: [
      [-1274, 1290],
      [-1880, 1235],
      [-2550, 1180],
    ],
  },
  {
    id: 'west_summit_spur',
    width: 6.0,
    points: [
      [-1374, -820],
      [-1860, -690],
      [-2350, -560],
    ],
  },
  {
    id: 'north_dragon_spur',
    width: 6.0,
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
    radius: 98,
    safeRadius: 108,
    halfW: 92,
    halfD: 78,
    elevation: 0.55,
    fastTravelPos: { x: -1180, z: 1362 },
  },
  {
    id: 'cloudMistOutpost',
    name: 'Cloud-Mist Ridge Outpost',
    shortName: 'CLOUD-MIST OUTPOST',
    seal: '雲霧',
    x: -1280,
    z: -820,
    radius: 98,
    safeRadius: 108,
    halfW: 92,
    halfD: 78,
    elevation: 4.1,
    fastTravelPos: { x: -1280, z: -748 },
  },
];

export function isInVillageSafeZone(x, z) {
  for (let i = 0; i < VILLAGES.length; i++) {
    const v = VILLAGES[i];
    if (Math.abs(x - v.x) <= (v.halfW || v.safeRadius) + 12 && Math.abs(z - v.z) <= (v.halfD || v.safeRadius) + 12) {
      return v;
    }
  }
  return null;
}

// M23: Colossal 3-Tiered Manhwa-Style Murim Faction Citadels (~240m x 320m compounds!)
// gateDir: +1 means outer gate is at +Z and terraces ascend toward -Z (Demon & Orthodox);
//          -1 means outer gate is at -Z and terraces ascend toward +Z (Unorthodox).
export const FACTION_STRONGHOLDS = [
  {
    id: 'demon',
    name: 'Nine-Nether Obsidian Citadel',
    factionName: 'Heavenly Demon Cult',
    shortName: 'HEAVENLY DEMON CITADEL',
    seal: '天魔',
    leaderId: 'heavenly-demon',
    leaderName: 'Mo Tianxuan',
    x: -3250,
    z: -2950,
    halfW: 120,
    halfD: 160,
    radius: 158,
    gateDir: 1,
    elevation: 6.0,
    tier2Rise: 7.0,
    tier3Rise: 15.0,
    gatePos: { x: -3250, z: -2790 },
    bossPos: { x: -3250, z: -3054 },
    tier1BarrierZ: -2950 + 63,
    tier2BarrierZ: -2950 - 45,
    mapColor: '#a836ff',
    fillColor: 'rgba(154, 48, 224, 0.24)',
    scenicTrack: 'scenic-10.mp3',
    battleTrack: 'battle-10.mp3',
  },
  {
    id: 'orthodox',
    name: 'Ten-Thousand-Sword White-Jade Citadel',
    factionName: 'Orthodox Alliance',
    shortName: 'ORTHODOX SKY CITADEL',
    seal: '正派',
    leaderId: 'sword-saint',
    leaderName: 'Sword Saint Qingfeng',
    x: 3150,
    z: -2850,
    halfW: 120,
    halfD: 160,
    radius: 158,
    gateDir: 1,
    elevation: 5.0,
    tier2Rise: 7.0,
    tier3Rise: 15.0,
    gatePos: { x: 3150, z: -2690 },
    bossPos: { x: 3150, z: -2954 },
    tier1BarrierZ: -2850 + 63,
    tier2BarrierZ: -2850 - 45,
    mapColor: '#48b8f0',
    fillColor: 'rgba(72, 184, 240, 0.22)',
    scenicTrack: 'scenic-8.mp3',
    battleTrack: 'battle-8.mp3',
  },
  {
    id: 'unorthodox',
    name: 'Black-Iron Ravine Crimson Fortress',
    factionName: 'Unorthodox Alliance',
    shortName: 'UNORTHODOX FORTRESS',
    seal: '邪派',
    leaderId: 'blood-warlord',
    leaderName: 'Scarlet Cleaver Baoshan',
    x: 3050,
    z: 2750,
    halfW: 120,
    halfD: 160,
    radius: 158,
    gateDir: -1,
    elevation: 2.0,
    tier2Rise: 7.0,
    tier3Rise: 15.0,
    gatePos: { x: 3050, z: 2590 },
    bossPos: { x: 3050, z: 2854 },
    tier1BarrierZ: 2750 - 63,
    tier2BarrierZ: 2750 + 45,
    mapColor: '#e63238',
    fillColor: 'rgba(230, 50, 56, 0.22)',
    scenicTrack: 'scenic-9.mp3',
    battleTrack: 'battle-9.mp3',
  },
];

export function getFactionStrongholdAt(x, z) {
  for (let i = 0; i < FACTION_STRONGHOLDS.length; i++) {
    const s = FACTION_STRONGHOLDS[i];
    if (Math.abs(x - s.x) <= s.halfW + 14 && Math.abs(z - s.z) <= s.halfD + 14) {
      return s;
    }
  }
  return null;
}

/**
 * M23: Samples exact stepped 3-tiered terrace + linear staircase ramp heights for all 3 Faction Citadels.
 * Returns { inside, height, blend } where blend=1 inside compound and smoothly tapers to 0 over 35m outside.
 */
export function sampleCitadelTerrain(x, z) {
  for (let i = 0; i < FACTION_STRONGHOLDS.length; i++) {
    const s = FACTION_STRONGHOLDS[i];
    const lx = x - s.x;
    const absX = Math.abs(lx);
    const lz = (z - s.z) * s.gateDir; // +160 at outer gate -> -160 at Grand Keep
    const outX = Math.max(0, absX - s.halfW);
    const outZ = Math.max(0, Math.abs(lz) - s.halfD);
    const outDist = Math.hypot(outX, outZ);
    if (outDist >= 35.0) continue;

    // 3-Tiered Elevation Profile along lz:
    //  Tier 1 (Lower Plaza):       lz >= +62   -> base
    //  Grand Staircase 1 (Ramp):   +62 -> +34  -> linear rise +7.0m on stair (|lx|<=16), crisp step off-stair
    //  Tier 2 (Middle Courtyard):  +34 -> -46  -> base + 7.0m
    //  Grand Staircase 2 (Ramp):   -46 -> -74  -> linear rise +8.0m on stair (|lx|<=16)
    //  Tier 3 (Summit Keep Plaza): lz <= -74   -> base + 15.0m
    const base = s.elevation;
    const t2 = base + s.tier2Rise;
    const t3 = base + s.tier3Rise;
    let h = base;
    if (lz >= 62) {
      h = base;
    } else if (lz > 34) {
      const t = (62 - lz) / 28.0; // 0 at bottom -> 1 at top
      if (absX <= 18.0) {
        h = base + s.tier2Rise * t;
      } else {
        // Steep terrace retaining cliff wall outside the wide central stairway
        h = base + s.tier2Rise * smoothstep(0.32, 0.52, t);
      }
    } else if (lz >= -46) {
      h = t2;
    } else if (lz > -74) {
      const t = (-46 - lz) / 28.0;
      if (absX <= 18.0) {
        h = t2 + (t3 - t2) * t;
      } else {
        h = t2 + (t3 - t2) * smoothstep(0.32, 0.52, t);
      }
    } else {
      h = t3;
    }

    const blend = 1.0 - smoothstep(0.0, 35.0, outDist);
    return { inside: true, height: h, blend, stronghold: s };
  }
  return { inside: false, height: 0, blend: 0, stronghold: null };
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
 * M23: Pure ground height (excluding bridge decks) for the 10000x10000 multi-elevation realm.
 * Guarantees wide, smooth 35m-blended flattening zones for the Bamboo Broken-Hut & Forkroad clearing,
 * both scaled rectangular Murim towns (+25m outer buffer), all 3 colossal 3-tiered Faction Citadels,
 * and all 10 Boss Arenas so ZERO terrain slopes ever bury or clip buildings/spawn/arenas!
 */
export function getGroundOnlyHeight(x, z) {
  // Center the SW Bamboo Clearing flattening zone midway between Broken Hut (-1400, 1500) & Forkroad (-1372, 1472)
  const dHutClearing = Math.hypot(x - -1388, z - 1488);
  const dShrine = Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z);
  const dAltar = Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z);
  const dBoss = Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z);
  const dBamboo = Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z);
  const dSummit = Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z);
  const dGorge = Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z);
  const dLotus = Math.hypot(x - WORLD_LANDMARKS.lotusPavilion.x, z - WORLD_LANDMARKS.lotusPavilion.z);
  const dDragon = Math.hypot(x - WORLD_LANDMARKS.dragonCataract.x, z - WORLD_LANDMARKS.dragonCataract.z);

  // Rectangular distance masks for both monumental Murim Towns (flat across entire rect + 25m outer buffer, 35m blend!)
  const rectDist = (px, pz, lm) =>
    Math.hypot(
      Math.max(0, Math.abs(px - lm.x) - (lm.halfW || 92)),
      Math.max(0, Math.abs(pz - lm.z) - (lm.halfD || 78))
    );
  const dBlossomRect = rectDist(x, z, WORLD_LANDMARKS.blossomTown);
  const dCloudMistRect = rectDist(x, z, WORLD_LANDMARKS.cloudMistOutpost);

  // Sample 3-tiered stepped Faction Citadel terrain (240m x 320m compound + 35m blend)
  const citadelSample = sampleCitadelTerrain(x, z);

  const flatMask =
    smoothstep(54, 89, dHutClearing) *
    smoothstep(24, 59, dShrine) *
    smoothstep(26, 61, dAltar) *
    smoothstep(34, 69, dBoss) *
    smoothstep(34, 69, dBamboo) *
    smoothstep(34, 69, dSummit) *
    smoothstep(34, 69, dGorge) *
    smoothstep(36, 71, dLotus) *
    smoothstep(38, 73, dDragon) *
    smoothstep(25, 60, dBlossomRect) *
    smoothstep(25, 60, dCloudMistRect) *
    (1 - citadelSample.blend);

  // Broad sweeping valleys, rolling foothills & distant mountain ridges across 10000x10000
  let h =
    (Math.sin(x * 0.0038) * Math.cos(z * 0.0041) * 9.5 +
      Math.sin((x + z) * 0.0021) * 6.5 +
      Math.sin(x * 0.014) * Math.cos(z * 0.015) * 2.4 +
      Math.cos(x * 0.032 - z * 0.025) * 0.72) *
    flatMask;

  // Keep roads gently graded for smooth mount galloping (outside strict flat zones)
  if (flatMask > 0.05) {
    const roadInfo = getRoadInfoAt(x, z);
    if (roadInfo.dist < roadInfo.width + 10) {
      const grade = (1 - smoothstep(roadInfo.width, roadInfo.width + 10, roadInfo.dist)) * flatMask;
      h = THREE.MathUtils.lerp(h, Math.max(0.8, Math.min(8.0, h * 0.52 + 1.1)), grade * 0.65);
    }
  }

  // Golden Ginkgo & Pine Summit — alpine peak (-2350, -560)
  const summitLift = (1 - smoothstep(34, 135, dSummit)) * 16.5;
  h += summitLift;

  // Elevated terraced northern approach to Crimson Maple Ruins (0, -2250)
  const mapleLift = (1 - smoothstep(34, 120, dBoss)) * 6.0;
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

  // Indigo Wisteria Gorge sculpted climbable perimeter rim strictly outside 34m (open NE entry)
  if (dGorge > 34 && dGorge < 82) {
    const ang = Math.atan2(z - WORLD_LANDMARKS.shadowGorge.z, x - WORLD_LANDMARKS.shadowGorge.x);
    let dAng = ang - (-0.42);
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    const entryOpen = smoothstep(0.42, 0.95, Math.abs(dAng));
    const rimRing = smoothstep(34, 44, dGorge) * (1 - smoothstep(60, 82, dGorge));
    h += rimRing * entryOpen * 8.4;
  }

  // Enforce exact flat target heights with wide 35m blend zones (Zero terrain burial or clipping!)
  if (dGorge < 69) h = THREE.MathUtils.lerp(0.35, h, smoothstep(34.0, 69.0, dGorge));
  if (dHutClearing < 89) h = THREE.MathUtils.lerp(1.25, h, smoothstep(54.0, 89.0, dHutClearing));
  if (dShrine < 59) h = THREE.MathUtils.lerp(0.6, h, smoothstep(24.0, 59.0, dShrine));
  if (dAltar < 61) h = THREE.MathUtils.lerp(1.1, h, smoothstep(26.0, 61.0, dAltar));
  if (dBamboo < 69) h = THREE.MathUtils.lerp(1.2, h, smoothstep(34.0, 69.0, dBamboo));
  if (dLotus < 71) h = THREE.MathUtils.lerp(0.85, h, smoothstep(36.0, 71.0, dLotus));
  if (dDragon < 73) h = THREE.MathUtils.lerp(2.4, h, smoothstep(38.0, 73.0, dDragon));
  if (dBlossomRect < 60) h = THREE.MathUtils.lerp(0.55, h, smoothstep(25.0, 60.0, dBlossomRect));
  if (dCloudMistRect < 60) h = THREE.MathUtils.lerp(4.1, h, smoothstep(25.0, 60.0, dCloudMistRect));

  // Blend in Colossal 3-Tiered Faction Citadel Terraces & Walkable Staircase Ramps!
  if (citadelSample.inside) {
    h = THREE.MathUtils.lerp(h, citadelSample.height, citadelSample.blend);
  }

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
    this.citadelBarriers = [];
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
    this._buildScenicPointsOfInterest();
    this._buildDenseInstancedNature();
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

    this.ambientLight = new THREE.AmbientLight(0xfff6e6, 0.86);
    this.group.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight(0xfcfef6, 0x8ab86e, 1.56);
    this.group.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff2d2, 2.55);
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
    // Bright Sunlit Natural Green Grasslands + High-Contrast Warm Sandy Pathways!
    const w = getBiomeWeights(x, z);
    const grassVar = Math.sin(x * 0.045) * Math.cos(z * 0.045) * 0.5 + 0.5;
    const dSpawn = Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z);
    const spawnSunBoost = dSpawn < 110 ? (1 - smoothstep(24, 110, dSpawn)) * 0.11 : 0;
    // Lifted sunlit biome-tinted greens so footing & terrain contours read brightly at spawn
    const r = Math.min(
      1,
      0.44 * w.sakura +
        0.38 * w.bamboo +
        0.56 * w.maple +
        0.54 * w.ginkgo +
        0.39 * w.wisteria +
        grassVar * 0.055 +
        spawnSunBoost
    );
    const g = Math.min(
      1,
      0.74 * w.sakura +
        0.70 * w.bamboo +
        0.59 * w.maple +
        0.70 * w.ginkgo +
        0.61 * w.wisteria +
        grassVar * 0.08 +
        spawnSunBoost * 0.9
    );
    const b = Math.min(
      1,
      0.35 * w.sakura +
        0.33 * w.bamboo +
        0.31 * w.maple +
        0.32 * w.ginkgo +
        0.44 * w.wisteria +
        grassVar * 0.025 +
        spawnSunBoost * 0.65
    );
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
    this._colRoadCenter = new THREE.Color(0xead6b0);
    this._colRoadShoulder = new THREE.Color(0xd2b688);
    this._colMossBank = new THREE.Color(0x68a05c);
    this._colCliffRock = new THREE.Color(0x646c7a);
    this._colLakeBed = new THREE.Color(0x366474);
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
    // M23 FIX: Clip outerMesh cleanly via fragment discard wherever the high-detail player patch renders!
    // This guarantees ZERO coarse outer triangles can ever slice through flat clearings, towns, or citadels.
    this._detailSize = 840;
    this._detailSegs = 210; // Exact 4.0m vertex spacing!
    this._outerClipUniforms = {
      uDetailCenter: { value: new THREE.Vector2(SPAWN_TERRACE_POS.x, SPAWN_TERRACE_POS.z) },
      uDetailClipHalf: { value: this._detailSize * 0.5 - 12.0 },
    };

    const outerGeo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, 140, 140);
    outerGeo.rotateX(-Math.PI / 2);
    const oPos = outerGeo.attributes.position;
    const oCols = new Float32Array(oPos.count * 3);
    for (let i = 0; i < oPos.count; i++) {
      const x = oPos.getX(i);
      const z = oPos.getZ(i);
      const y = getGroundOnlyHeight(x, z);
      oPos.setY(i, y - 0.35);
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
    const outerMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: outerTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    outerMat.onBeforeCompile = (shader) => {
      shader.uniforms.uDetailCenter = this._outerClipUniforms.uDetailCenter;
      shader.uniforms.uDetailClipHalf = this._outerClipUniforms.uDetailClipHalf;
      shader.vertexShader =
        'varying vec2 vOuterWorldXZ;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvec4 outerWPos = modelMatrix * vec4(transformed, 1.0);\nvOuterWorldXZ = outerWPos.xz;'
        );
      shader.fragmentShader =
        'uniform vec2 uDetailCenter;\nuniform float uDetailClipHalf;\nvarying vec2 vOuterWorldXZ;\n' +
        shader.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
          vec2 dCut = abs(vOuterWorldXZ - uDetailCenter);
          if (dCut.x < uDetailClipHalf && dCut.y < uDetailClipHalf) discard;`
        );
    };
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.receiveShadow = false;
    this.group.add(outerMesh);

    // 2. INNER PLAYER-CENTERED HIGH-DETAIL TERRAIN PATCH (840m x 840m @ 4.0m vertex spacing -> exact sync!)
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
    const snap = 20; // Exact multiple of 4.0m vertex step -> zero vertex swimming!
    const cx = Math.round(targetX / snap) * snap;
    const cz = Math.round(targetZ / snap) * snap;
    if (!force && Math.hypot(cx - this._detailCenterX, cz - this._detailCenterZ) < 60) {
      return;
    }
    this._detailCenterX = cx;
    this._detailCenterZ = cz;
    this._detailMesh.position.set(cx, 0, cz);
    if (this._outerClipUniforms) {
      this._outerClipUniforms.uDetailCenter.value.set(cx, cz);
    }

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
      // Smoothly taper outer 18m skirt down into the clipped outer horizon rim (well beyond 400m from player)
      const edge = Math.max(Math.abs(lx), Math.abs(lz));
      const skirtDrop = edge > half - 18 ? smoothstep(half - 18, half, edge) * 0.45 : 0;
      pos.setY(i, y - skirtDrop);

      const hx = getGroundOnlyHeight(wx + 2.0, wz) - y;
      const hz = getGroundOnlyHeight(wx, wz + 2.0) - y;
      const slope = Math.hypot(hx, hz) / 2.0;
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
    const timberPbr = getPbrTextureSet('timber', 2, 2);
    const stonePbr = getPbrTextureSet('stone', 2, 2);
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x3b2c26,
      roughness: 0.82,
      normalMap: timberPbr.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: timberPbr.roughnessMap,
    });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xc22a2e, roughness: 0.55 });
    const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.36, metalness: 0.68 });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x4e525c,
      roughness: 0.86,
      normalMap: stonePbr.normalMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughnessMap: stonePbr.roughnessMap,
    });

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

    // Emerald mossy boulders around sanctuary rim — damp rock PBR sheen & solid colliders!
    const dampRockPbr = getPbrTextureSet('rock', 2, 2);
    const mossRockMat = new THREE.MeshStandardMaterial({
      color: 0x4b7054,
      roughness: 0.46,
      metalness: 0.14,
      normalMap: dampRockPbr.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: dampRockPbr.roughnessMap,
    });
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
    // M24: 5 Distinct Sculpted 3D Chest Designs matched to Tier 1..5 with animated hinged lids & shimmer motes!
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0x6f8c4a, roughness: 0.78 });
    const twineMat = new THREE.MeshStandardMaterial({ color: 0xb8965c, roughness: 0.92 });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.82 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x262a32, roughness: 0.45, metalness: 0.78 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xdca83b, roughness: 0.32, metalness: 0.82 });
    const jadeMat = new THREE.MeshStandardMaterial({ color: 0x1e8c6e, roughness: 0.36, metalness: 0.25 });
    const obsidianMat = new THREE.MeshStandardMaterial({ color: 0x181124, roughness: 0.34, metalness: 0.52 });
    const demonRuneMat = new THREE.MeshBasicMaterial({ color: 0xd840ff });
    const lacquerMat = new THREE.MeshStandardMaterial({ color: 0x8e1822, roughness: 0.32, metalness: 0.36 });
    const imperialGoldMat = new THREE.MeshStandardMaterial({ color: 0xf4c44e, roughness: 0.24, metalness: 0.9 });

    const tierBeacons = {
      1: 0xf2c66d, // Warm lantern gold (Bamboo Coffer)
      2: 0x68d49c, // Earth jade-steel (Iron Strongbox)
      3: 0x42e0b4, // Luminous jade (Carved Jade Reliquary)
      4: 0xc848ff, // Crimson-violet Qi (Obsidian Demon-Seal)
      5: 0xffd248, // Radiant Sovereign Gold (Gilded Imperial Treasury)
    };

    TREASURE_CHESTS.forEach((def, idx) => {
      const root = new THREE.Group();
      const y = getGroundOnlyHeight(def.x, def.z);
      root.position.set(def.x, y - 0.04, def.z);
      const tier = Math.max(1, Math.min(5, def.tier || 1));
      const accentHex = tierBeacons[tier] || 0xf2c66d;
      const scale = tier === 5 ? 1.32 : tier === 4 ? 1.22 : tier === 3 ? 1.14 : tier === 2 ? 1.06 : 1.0;
      root.scale.setScalar(scale);

      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.58, -0.36);

      if (tier === 1) {
        // 1. WEATHERED BAMBOO COFFER (Woven slats, twine bindings & warm lantern glow)
        const core = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.58, 0.68), bambooMat);
        core.position.y = 0.29;
        core.castShadow = true;
        core.receiveShadow = true;
        root.add(core);
        for (let r = 0; r < 4; r++) {
          const slat = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.12, 6), bambooMat);
          slat.rotation.z = Math.PI * 0.5;
          slat.position.set(0, 0.12 + r * 0.14, 0.35);
          root.add(slat);
        }
        [-0.36, 0.36].forEach((bx) => {
          const twine = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.74), twineMat);
          twine.position.set(bx, 0.31, 0);
          root.add(twine);
        });
        const lidCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.1, 8, 1, false, 0, Math.PI), bambooMat);
        lidCyl.rotation.z = Math.PI * 0.5;
        lidCyl.position.set(0, 0.0, 0.36);
        lidCyl.castShadow = true;
        lidPivot.add(lidCyl);
        const clasp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 7), new THREE.MeshBasicMaterial({ color: 0xffd074 }));
        clasp.position.set(0, 0.04, 0.72);
        clasp.userData.skipInkOutline = true;
        lidPivot.add(clasp);
      } else if (tier === 2) {
        // 2. REINFORCED IRON STRONGBOX (Oak chest, dark iron straps, brass rivets & heavy lockplate)
        const base = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.62, 0.74), oakMat);
        base.position.y = 0.31;
        base.castShadow = true;
        base.receiveShadow = true;
        root.add(base);
        [-0.44, 0, 0.44].forEach((bx) => {
          const strap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.66, 0.78), ironMat);
          strap.position.set(bx, 0.32, 0);
          root.add(strap);
        });
        const lockplate = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.08), brassMat);
        lockplate.position.set(0, 0.44, 0.39);
        root.add(lockplate);
        [[-0.5, 0.16], [0.5, 0.16], [-0.5, 0.48], [0.5, 0.48]].forEach(([rx, ry]) => {
          const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), brassMat);
          rivet.position.set(rx, ry, 0.39);
          root.add(rivet);
        });
        const lid = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.26, 0.76), oakMat);
        lid.position.set(0, 0.13, 0.36);
        lid.castShadow = true;
        const lidBand = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.09, 0.8), ironMat);
        lidBand.position.set(0, 0.24, 0.36);
        lidPivot.add(lid, lidBand);
      } else if (tier === 3) {
        // 3. CARVED JADE RELIQUARY (Luminous emerald stone coffer, gold filigree & lotus finial)
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.14, 0.84), brassMat);
        plinth.position.y = 0.07;
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.56, 0.74), jadeMat);
        body.position.y = 0.38;
        body.castShadow = true;
        body.receiveShadow = true;
        const filigree = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.1, 0.8), brassMat);
        filigree.position.y = 0.54;
        const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), new THREE.MeshBasicMaterial({ color: 0x62ffd0 }));
        jewel.position.set(0, 0.42, 0.4);
        jewel.userData.skipInkOutline = true;
        root.add(plinth, body, filigree, jewel);

        const lidLow = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 0.78), jadeMat);
        lidLow.position.set(0, 0.1, 0.36);
        const lidTop = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.14, 0.54), brassMat);
        lidTop.position.set(0, 0.24, 0.36);
        const lotusFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), new THREE.MeshBasicMaterial({ color: 0x58ffd2 }));
        lotusFinial.position.set(0, 0.38, 0.36);
        lotusFinial.userData.skipInkOutline = true;
        lidPivot.add(lidLow, lidTop, lotusFinial);
      } else if (tier === 4) {
        // 4. OBSIDIAN DEMON-SEAL CHEST (Spiked obsidian coffer bound in glowing crimson-violet Qi talismans)
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.64, 0.78), obsidianMat);
        body.position.y = 0.32;
        body.castShadow = true;
        body.receiveShadow = true;
        root.add(body);
        [[-0.58, -0.38], [0.58, -0.38], [-0.58, 0.38], [0.58, 0.38]].forEach(([sx, sz]) => {
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.48, 4), ironMat);
          spike.position.set(sx, 0.66, sz);
          root.add(spike);
        });
        const sealA = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 0.82), demonRuneMat);
        sealA.position.y = 0.44;
        sealA.userData.skipInkOutline = true;
        const sealCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xff3668 }));
        sealCore.position.set(0, 0.44, 0.42);
        sealCore.userData.skipInkOutline = true;
        root.add(sealA, sealCore);

        const lid = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.28, 0.82), obsidianMat);
        lid.position.set(0, 0.14, 0.36);
        lid.castShadow = true;
        const runeCross = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.86), demonRuneMat);
        runeCross.position.set(0, 0.15, 0.36);
        runeCross.userData.skipInkOutline = true;
        lidPivot.add(lid, runeCross);
      } else {
        // 5. GILDED SOVEREIGN TREASURY (Imperial gold & crimson lacquer chest with dragon-crest relief)
        [[-0.52, -0.32], [0.52, -0.32], [-0.52, 0.32], [0.52, 0.32]].forEach(([fx, fz]) => {
          const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.16, 6), imperialGoldMat);
          foot.position.set(fx, 0.08, fz);
          root.add(foot);
        });
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.56, 0.8), lacquerMat);
        body.position.y = 0.42;
        body.castShadow = true;
        body.receiveShadow = true;
        const goldFrame = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.12, 0.86), imperialGoldMat);
        goldFrame.position.y = 0.64;
        const dragonCrest = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 7, 14), imperialGoldMat);
        dragonCrest.position.set(0, 0.44, 0.42);
        const crestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), new THREE.MeshBasicMaterial({ color: 0xffe478 }));
        crestCore.position.set(0, 0.44, 0.44);
        crestCore.userData.skipInkOutline = true;
        root.add(body, goldFrame, dragonCrest, crestCore);

        lidPivot.position.set(0, 0.68, -0.4);
        const lidBase = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.22, 0.88), lacquerMat);
        lidBase.position.set(0, 0.11, 0.4);
        lidBase.castShadow = true;
        const eaveRoof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.38, 4), imperialGoldMat);
        eaveRoof.rotation.y = Math.PI * 0.25;
        eaveRoof.scale.set(1.22, 1.0, 0.84);
        eaveRoof.position.set(0, 0.38, 0.4);
        lidPivot.add(lidBase, eaveRoof);
      }

      root.add(lidPivot);

      // Subtle orbiting tier-colored shimmer motes above unopened chests!
      const moteMat = new THREE.MeshBasicMaterial({ color: accentHex });
      const motes = [];
      const moteCount = tier >= 4 ? 4 : 3;
      for (let m = 0; m < moteCount; m++) {
        const mote = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), moteMat);
        mote.position.set(Math.cos((m / moteCount) * Math.PI * 2) * 0.72, 1.15 + m * 0.22, Math.sin((m / moteCount) * Math.PI * 2) * 0.72);
        mote.userData.skipInkOutline = true;
        root.add(mote);
        motes.push(mote);
      }

      const beaconH = tier >= 5 ? 14.0 : tier >= 4 ? 12.0 : tier >= 3 ? 9.5 : 7.5;
      const beaconMat = new THREE.MeshBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.44, beaconH, 10, 1, true), beaconMat);
      beacon.position.y = beaconH * 0.52;
      root.add(beacon);

      this._registerBoxCollider(def.x, def.z, 0.68 * scale, 0.48 * scale, 1.05 * scale, { baseY: y, tag: 'chest' });

      applyInkOutline(root, { thickness: 0.022 });
      this.group.add(root);
      this.chests.push({ def, root, lidPivot, beacon, beaconMat, motes, opened: false, lidAngle: 0, phase: idx * 1.3 });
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

    // 3. Stone Stairways climbing Golden Ginkgo Switchback & Crimson Maple Terrace (10000x10000 coords!)
    for (let s = 0; s < 24; s++) {
      const t = s / 23;
      const sx = THREE.MathUtils.lerp(-2240, -2315, t);
      const sz = THREE.MathUtils.lerp(-530, -555, t);
      const sy = getGroundOnlyHeight(sx, sz);
      const step = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.55, 1.8), stoneMat);
      step.position.set(sx, sy - 0.06, sz);
      step.rotation.y = Math.atan2(-75, -25);
      step.receiveShadow = true;
      this.group.add(step);
    }

    for (let s = 0; s < 20; s++) {
      const t = s / 19;
      const sx = 0;
      const sz = THREE.MathUtils.lerp(-2140, -2215, t);
      const sy = getGroundOnlyHeight(sx, sz);
      const step = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.5, 1.8), stoneMat);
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
    const timberPbr = getPbrTextureSet('timber', 2, 2);
    const stonePbr = getPbrTextureSet('stone', 3, 2);
    const contactShadowMat = new THREE.MeshBasicMaterial({
      map: getGroundContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x5c3a24,
      roughness: 0.82,
      normalMap: timberPbr.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: timberPbr.roughnessMap,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      color: 0x352218,
      roughness: 0.84,
      normalMap: timberPbr.normalMap,
      normalScale: new THREE.Vector2(0.9, 0.9),
      roughnessMap: timberPbr.roughnessMap,
    });
    const plasterMat = new THREE.MeshStandardMaterial({
      color: 0xefe7d6,
      roughness: 0.88,
      normalMap: stonePbr.normalMap,
      normalScale: new THREE.Vector2(0.28, 0.28),
    });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x6e7075,
      roughness: 0.84,
      normalMap: stonePbr.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: stonePbr.roughnessMap,
    });
    const roofSlateMat = new THREE.MeshStandardMaterial({ color: 0x2a3444, roughness: 0.72 });
    const roofCrimsonMat = new THREE.MeshStandardMaterial({ color: 0x8f2428, roughness: 0.68 });
    const roofJadeMat = new THREE.MeshStandardMaterial({ color: 0x265c4c, roughness: 0.68 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xdca83b, roughness: 0.35, metalness: 0.68 });
    const hayMat = new THREE.MeshStandardMaterial({ color: 0xd6b152, roughness: 0.92 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffc66e });

    const addBuilding = (parent, bx, bz, baseY, w, d, h, roofMat, yaw = 0, addSecondFloor = false) => {
      // M23: Monumental 1.95x architectural scale-up for grand, imposing Murim village silhouettes!
      const S = 1.95;
      const bw = w * S;
      const bd = d * S;
      const bh = h * S;
      const b = new THREE.Group();
      b.position.set(bx, baseY, bz);
      b.rotation.y = yaw;

      // Raised monumental stone plinth + grounded contact shadow decal
      const plinthH = 0.85;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(bw + 1.4, plinthH, bd + 1.4), stoneMat);
      plinth.position.y = plinthH * 0.5;
      plinth.receiveShadow = true;
      b.add(plinth);
      const bShadow = new THREE.Mesh(new THREE.PlaneGeometry(bw + 5.2, bd + 5.2), contactShadowMat);
      bShadow.rotation.x = -Math.PI * 0.5;
      bShadow.position.y = 0.05;
      bShadow.userData.skipInkOutline = true;
      b.add(bShadow);

      // Plaster & timber walls
      const wall = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), plasterMat);
      wall.position.y = plinthH + bh * 0.5;
      wall.castShadow = true;
      wall.receiveShadow = true;
      b.add(wall);

      // Heavy timber corner columns & eaves beams
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.46, bh + 0.25, 0.46), darkWoodMat);
        col.position.set(sx * (bw * 0.5 + 0.08), plinthH + bh * 0.5, sz * (bd * 0.5 + 0.08));
        col.castShadow = true;
        b.add(col);
      });
      const eaveBeam = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.8, 0.42, bd + 0.8), darkWoodMat);
      eaveBeam.position.y = plinthH + bh - 0.1;
      b.add(eaveBeam);

      // Grand timber double-doorway frame & threshold step
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.55, 3.85, 0.24), darkWoodMat);
      door.position.set(0, plinthH + 1.92, bd * 0.5 + 0.08);
      const step = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 0.9), stoneMat);
      step.position.set(0, 0.22, bd * 0.5 + 0.85);
      b.add(door, step);

      // Warm glowing lattice paper windows (flanking doorway & side walls)
      const winMat = new THREE.MeshBasicMaterial({ color: 0xffd992 });
      [-bw * 0.29, bw * 0.29].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.8, 0.2), winMat);
        win.position.set(wx, plinthH + bh * 0.52, bd * 0.5 + 0.09);
        win.userData.skipInkOutline = true;
        b.add(win);
      });

      // Sweeping horned pagoda-eaves lower roof
      const roofH = 3.8;
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(bw, bd) * 0.86, roofH, 4),
        roofMat
      );
      roof.position.y = plinthH + bh + roofH * 0.46;
      roof.rotation.y = Math.PI * 0.25;
      roof.scale.set((bw / Math.max(bw, bd)) * 1.15, 1.0, (bd / Math.max(bw, bd)) * 1.15);
      roof.castShadow = true;
      b.add(roof);

      let totalH = plinthH + bh + roofH;
      if (addSecondFloor) {
        const uW = bw * 0.74;
        const uD = bd * 0.74;
        const uH = bh * 0.76;
        const uBase = plinthH + bh + 1.85;
        const balcony = new THREE.Mesh(new THREE.BoxGeometry(uW + 1.5, 0.34, uD + 1.5), darkWoodMat);
        balcony.position.y = uBase;
        b.add(balcony);

        const uWall = new THREE.Mesh(new THREE.BoxGeometry(uW, uH, uD), plasterMat);
        uWall.position.y = uBase + uH * 0.5;
        uWall.castShadow = true;
        b.add(uWall);

        [-uW * 0.26, uW * 0.26].forEach((wx) => {
          const uWin = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.5, 0.18), winMat);
          uWin.position.set(wx, uBase + uH * 0.5, uD * 0.5 + 0.08);
          uWin.userData.skipInkOutline = true;
          b.add(uWin);
        });

        const uRoofH = 3.5;
        const uRoof = new THREE.Mesh(
          new THREE.ConeGeometry(Math.max(uW, uD) * 0.88, uRoofH, 4),
          roofMat
        );
        uRoof.position.y = uBase + uH + uRoofH * 0.45;
        uRoof.rotation.y = Math.PI * 0.25;
        uRoof.scale.set((uW / Math.max(uW, uD)) * 1.16, 1.0, (uD / Math.max(uW, uD)) * 1.16);
        uRoof.castShadow = true;
        b.add(uRoof);
        totalH = uBase + uH + uRoofH;
      }

      // Glowing hanging eaves lanterns
      [-2.35, 2.35].forEach((lx, lIdx) => {
        const lanMat = lanternMat.clone();
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), lanMat);
        lan.position.set(lx, plinthH + 4.3, bd * 0.5 + 0.85);
        lan.scale.set(0.85, 1.25, 0.85);
        lan.userData.skipInkOutline = true;
        b.add(lan);
        this.lanternCores.push({ material: lanMat, phase: bx * 0.1 + lIdx * 1.7 });
      });

      parent.add(b);
      const halfW = (Math.abs(Math.cos(yaw)) * bw + Math.abs(Math.sin(yaw)) * bd) * 0.5 + 0.55;
      const halfD = (Math.abs(Math.sin(yaw)) * bw + Math.abs(Math.cos(yaw)) * bd) * 0.5 + 0.55;
      this._registerBoxCollider(bx, bz, halfW, halfD, totalH + 1.0, { baseY, tag: 'villageBuilding' });
    };

    const addMarketStall = (parent, sx, sz, baseY, canopyColorHex, yaw = 0) => {
      const s = new THREE.Group();
      s.position.set(sx, baseY, sz);
      s.rotation.y = yaw;
      const counter = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.35, 2.15), woodMat);
      counter.position.y = 0.68;
      counter.castShadow = true;
      s.add(counter);
      [[-2.4, -0.92], [2.4, -0.92], [-2.4, 0.92], [2.4, 0.92]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 4.1, 6), darkWoodMat);
        post.position.set(px, 2.05, pz);
        s.add(post);
      });
      const canopyMat = new THREE.MeshStandardMaterial({
        color: canopyColorHex,
        roughness: 0.72,
        side: THREE.DoubleSide,
      });
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.24, 3.0), canopyMat);
      canopy.position.set(0, 4.15, 0);
      canopy.rotation.x = 0.16;
      canopy.castShadow = true;
      s.add(canopy);
      const lanMat = lanternMat.clone();
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), lanMat);
      lan.position.set(2.2, 3.55, 1.02);
      lan.userData.skipInkOutline = true;
      s.add(lan);
      this.lanternCores.push({ material: lanMat, phase: sx * 0.13 + sz * 0.07 });
      parent.add(s);

      const hw = (Math.abs(Math.cos(yaw)) * 5.4 + Math.abs(Math.sin(yaw)) * 2.3) * 0.5;
      const hd = (Math.abs(Math.sin(yaw)) * 5.4 + Math.abs(Math.cos(yaw)) * 2.3) * 0.5;
      this._registerBoxCollider(sx, sz, hw, hd, 4.3, { baseY, tag: 'villageStall' });
    };

    const addVillageGate = (parent, gx, gz, baseY, yaw, accentMat) => {
      // M23: Monumental 10.5m-tall Cardinal Timber Gatehouses with wide 12m mount archway!
      const g = new THREE.Group();
      g.position.set(gx, baseY, gz);
      g.rotation.y = yaw;
      [-6.4, 6.4].forEach((px) => {
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 2.6), stoneMat);
        plinth.position.set(px, 0.9, 0);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.68, 8.6, 8), accentMat);
        pillar.position.set(px, 4.5, 0);
        pillar.castShadow = true;
        g.add(plinth, pillar);
        const wx = gx + Math.cos(yaw) * px;
        const wz = gz - Math.sin(yaw) * px;
        this._registerBoxCollider(wx, wz, 1.35, 1.35, 9.2, { baseY, tag: 'villageGate' });
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(16.4, 1.15, 1.85), darkWoodMat);
      lintel.position.y = 8.4;
      lintel.castShadow = true;
      const topRoof = new THREE.Mesh(new THREE.BoxGeometry(18.6, 0.72, 3.6), roofSlateMat);
      topRoof.position.y = 9.45;
      const ridge = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.4, 4), accentMat);
      ridge.position.y = 10.8;
      ridge.rotation.y = Math.PI * 0.25;
      ridge.scale.set(2.5, 1.0, 0.7);
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.35, 0.28), goldMat);
      plaque.position.set(0, 7.6, 0.92);
      g.add(lintel, topRoof, ridge, plaque);
      parent.add(g);
    };

    const buildRectangularTown = ({ cx, cz, isHighland }) => {
      const cy = getGroundOnlyHeight(cx, cz);
      const grp = new THREE.Group();
      const halfW = 92;
      const halfD = 78;

      // 1. Rectangular Warm Sandy Street Foundation & Wide 16m Orthogonal Avenues
      const sandBaseMat = new THREE.MeshStandardMaterial({
        color: isHighland ? 0xcab999 : 0xd6c096,
        roughness: 0.88,
      });
      const avenueMat = new THREE.MeshStandardMaterial({
        color: 0xdec89f,
        roughness: 0.84,
      });
      const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.16, halfD * 2), sandBaseMat);
      baseFloor.position.set(cx, cy - 0.03, cz);
      baseFloor.receiveShadow = true;
      baseFloor.userData.skipInkOutline = true;
      grp.add(baseFloor);

      // Grand 16m-wide North-South Main Avenue & East-West Market Street
      const nsAve = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.18, halfD * 2 + 8), avenueMat);
      nsAve.position.set(cx, cy, cz);
      nsAve.receiveShadow = true;
      nsAve.userData.skipInkOutline = true;
      const ewAve = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 8, 0.18, 16.0), avenueMat);
      ewAve.position.set(cx, cy, cz);
      ewAve.receiveShadow = true;
      ewAve.userData.skipInkOutline = true;
      grp.add(nsAve, ewAve);

      // Grand Crossroads Pavilion Stone Well (2.0x Monumental Scale)
      const well = new THREE.Group();
      well.position.set(cx, cy, cz);
      const wellRim = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.85, 1.5, 14), stoneMat);
      wellRim.position.y = 0.75;
      wellRim.castShadow = true;
      const wellWater = new THREE.Mesh(
        new THREE.CircleGeometry(2.15, 14),
        new THREE.MeshBasicMaterial({ color: 0x2a7a92 })
      );
      wellWater.rotation.x = -Math.PI * 0.5;
      wellWater.position.y = 1.24;
      wellWater.userData.skipInkOutline = true;
      [[-2.2, -2.2], [2.2, -2.2], [-2.2, 2.2], [2.2, 2.2]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 4.8, 6), darkWoodMat);
        post.position.set(px, 2.4, pz);
        well.add(post);
      });
      const wellRoof = new THREE.Mesh(
        new THREE.ConeGeometry(4.4, 2.4, 4),
        isHighland ? roofSlateMat : roofCrimsonMat
      );
      wellRoof.position.y = 5.8;
      wellRoof.rotation.y = Math.PI * 0.25;
      well.add(wellRim, wellWater, wellRoof);
      grp.add(well);
      this._registerCylinderCollider(cx, cz, 3.0, 6.2, { baseY: cy, tag: 'villageWell' });

      // 2. Towering 6.2m-High Rectangular Walled Town Perimeter + 4 Cardinal Gatehouses (N/S/E/W!)
      const addWallSeg = (wx, wz, wLen, dLen) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(wLen, 6.2, dLen), stoneMat);
        wall.position.set(wx, cy + 3.1, wz);
        wall.castShadow = true;
        wall.receiveShadow = true;
        const cap = new THREE.Mesh(
          new THREE.BoxGeometry(wLen + 0.65, 0.65, dLen + 0.65),
          isHighland ? roofSlateMat : roofCrimsonMat
        );
        cap.position.set(wx, cy + 6.4, wz);
        grp.add(wall, cap);
        this._registerBoxCollider(wx, wz, wLen * 0.5 + 0.25, dLen * 0.5 + 0.25, 6.8, {
          baseY: cy,
          tag: 'townWall',
        });
      };
      const gateGap = 8.4;
      const segW = halfW - gateGap;
      [-1, 1].forEach((sz) => {
        addWallSeg(cx - (gateGap + segW * 0.5), cz + sz * halfD, segW, 2.4);
        addWallSeg(cx + (gateGap + segW * 0.5), cz + sz * halfD, segW, 2.4);
      });
      const segD = halfD - gateGap;
      [-1, 1].forEach((sx) => {
        addWallSeg(cx + sx * halfW, cz - (gateGap + segD * 0.5), 2.4, segD);
        addWallSeg(cx + sx * halfW, cz + (gateGap + segD * 0.5), 2.4, segD);
      });

      const gateMat = isHighland ? darkWoodMat : roofCrimsonMat;
      addVillageGate(grp, cx, cz - halfD, cy, 0, gateMat);
      addVillageGate(grp, cx, cz + halfD, cy, Math.PI, gateMat);
      addVillageGate(grp, cx - halfW, cz, cy, Math.PI * 0.5, gateMat);
      addVillageGate(grp, cx + halfW, cz, cy, -Math.PI * 0.5, gateMat);

      // 3. 24 Monumental Architectural Buildings Laid Out in 4 Grand Rectangular City Blocks!
      const primaryRoof = isHighland ? roofSlateMat : roofCrimsonMat;
      const altRoof = isHighland ? roofCrimsonMat : roofSlateMat;

      // === BLOCK 1 (NW — Two-Story Grand Teahouse / Inn & Artisan Studios, 6 Buildings) ===
      addBuilding(grp, cx - 24, cz - 24, cy, 8.4, 6.2, 3.6, primaryRoof, 0, true);      // 1. Two-Story Grand Teahouse / Inn
      addBuilding(grp, cx - 48, cz - 24, cy, 7.0, 5.4, 3.2, roofJadeMat, 0, false);     // 2. Silk & Brocade Shop
      addBuilding(grp, cx - 70, cz - 24, cy, 6.2, 5.2, 3.0, woodMat, 0, false);         // 3. Scroll & Calligraphy Studio
      addBuilding(grp, cx - 24, cz - 52, cy, 7.2, 5.4, 3.2, altRoof, 0, false);         // 4. Lantern & Paper Workshop
      addBuilding(grp, cx - 48, cz - 52, cy, 6.6, 5.0, 3.0, woodMat, 0, false);         // 5. NW Timber Residence I
      addBuilding(grp, cx - 70, cz - 52, cy, 6.2, 5.0, 3.0, altRoof, 0, false);         // 6. NW Timber Residence II

      // === BLOCK 2 (NE — Artisan Forge Row & Martial Garrison, 6 Buildings) ===
      addBuilding(grp, cx + 24, cz - 24, cy, 7.8, 5.8, 3.4, roofSlateMat, 0, false);    // 7. Master Blacksmith Forge Hall
      addBuilding(grp, cx + 48, cz - 24, cy, 7.0, 5.4, 3.2, primaryRoof, 0, true);      // 8. Two-Story Weapon & Armor Guild
      addBuilding(grp, cx + 70, cz - 24, cy, 6.2, 5.2, 3.0, roofSlateMat, 0, false);    // 9. Martial Disciple Dojo Hall
      addBuilding(grp, cx + 24, cz - 52, cy, 7.2, 5.2, 3.2, altRoof, 0, false);         // 10. Town Guard Barracks
      addBuilding(grp, cx + 48, cz - 52, cy, 6.6, 5.0, 3.0, woodMat, 0, false);         // 11. NE Timber Residence I
      addBuilding(grp, cx + 70, cz - 52, cy, 6.2, 5.0, 3.0, roofJadeMat, 0, false);     // 12. NE Timber Residence II

      // Glowing Blacksmith Anvil & Forge Brazier on the NE Forge Frontage
      const anvil = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.15, 0.95), stoneMat);
      anvil.position.set(cx + 18.5, cy + 0.58, cz - 14.5);
      const forgeEmber = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff6224 })
      );
      forgeEmber.position.set(cx + 21.0, cy + 0.92, cz - 14.5);
      forgeEmber.userData.skipInkOutline = true;
      grp.add(anvil, forgeEmber);
      this._registerCylinderCollider(cx + 19.6, cz - 14.5, 1.5, 1.8, { baseY: cy, tag: 'anvil' });

      // === BLOCK 3 (SW — Caravan Stables, Granary & Residential Block, 6 Buildings) ===
      addBuilding(grp, cx - 24, cz + 24, cy, 8.2, 5.6, 3.2, woodMat, Math.PI, false);   // 13. Caravan Mount Stables
      addBuilding(grp, cx - 48, cz + 24, cy, 6.8, 5.2, 3.0, primaryRoof, Math.PI, false); // 14. Steamed Bun Bakery
      addBuilding(grp, cx - 70, cz + 24, cy, 6.2, 5.2, 3.1, roofSlateMat, Math.PI, false); // 15. Pathfinder Courier Lodge
      addBuilding(grp, cx - 24, cz + 52, cy, 7.4, 5.4, 3.2, woodMat, Math.PI, true);    // 16. Two-Story Grain Storehouse
      addBuilding(grp, cx - 48, cz + 52, cy, 6.6, 5.0, 3.0, altRoof, Math.PI, false);   // 17. SW Timber Residence I
      addBuilding(grp, cx - 70, cz + 52, cy, 6.2, 5.0, 3.0, woodMat, Math.PI, false);   // 18. SW Timber Residence II

      // Hay bales beside Caravan Stables
      const hay = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.4, 1.9), hayMat);
      hay.position.set(cx - 19.5, cy + 0.7, cz + 14.5);
      grp.add(hay);
      this._registerBoxCollider(cx - 19.5, cz + 14.5, 1.5, 1.0, 1.5, { baseY: cy, tag: 'hay' });

      // === BLOCK 4 (SE — Apothecary, Village Council Hall & Residences, 6 Buildings) ===
      addBuilding(grp, cx + 24, cz + 24, cy, 7.8, 5.6, 3.4, roofJadeMat, Math.PI, false); // 19. Murim Apothecary Herb Hall
      addBuilding(grp, cx + 48, cz + 24, cy, 7.8, 5.8, 3.6, primaryRoof, Math.PI, true);  // 20. Two-Story Village Council Hall
      addBuilding(grp, cx + 70, cz + 24, cy, 6.2, 5.2, 3.0, roofJadeMat, Math.PI, false); // 21. Herbalist Drying House
      addBuilding(grp, cx + 24, cz + 52, cy, 7.2, 5.2, 3.2, woodMat, Math.PI, false);     // 22. Merchant Guild Warehouse
      addBuilding(grp, cx + 48, cz + 52, cy, 6.6, 5.0, 3.0, altRoof, Math.PI, false);     // 23. SE Timber Residence I
      addBuilding(grp, cx + 70, cz + 52, cy, 6.2, 5.0, 3.0, woodMat, Math.PI, false);     // 24. SE Timber Residence II

      // Scaled Open-Front Market Stalls lining the wide 16m central E-W Market Street
      addMarketStall(grp, cx - 13.5, cz - 11.5, cy, 0xc82e36, 0);
      addMarketStall(grp, cx + 13.5, cz + 11.5, cy, 0x26629c, Math.PI);
      addMarketStall(grp, cx - 35.5, cz + 11.5, cy, 0xd4962c, Math.PI);
      addMarketStall(grp, cx + 35.5, cz - 11.5, cy, 0x288462, 0);

      // 4 Towering 14m-Tall Corner Perimeter Watchtowers
      [[-84, -70], [84, -70], [-84, 70], [84, 70]].forEach(([tx, tz]) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(7.8, 12.6, 7.8), woodMat);
        tower.position.set(cx + tx, cy + 6.3, cz + tz);
        tower.castShadow = true;
        const tRoof = new THREE.Mesh(new THREE.ConeGeometry(7.2, 4.4, 4), primaryRoof);
        tRoof.position.set(cx + tx, cy + 14.4, cz + tz);
        tRoof.rotation.y = Math.PI * 0.25;
        grp.add(tower, tRoof);
        this._registerBoxCollider(cx + tx, cz + tz, 4.2, 4.2, 14.5, { baseY: cy, tag: 'watchtower' });
      });

      // Subtle warm crossroads town ambiance light
      const townLight = new THREE.PointLight(0xffcb78, 2.0, 68, 1.8);
      townLight.position.set(cx, cy + 11.0, cz);
      grp.add(townLight);
      this.lanternLights.push({ light: townLight, baseIntensity: 2.0, phase: isHighland ? 2.1 : 0.7 });

      applyInkOutline(grp, { thickness: 0.022 });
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
   * M23: Colossal 3-Tiered Manhwa-Style Murim Faction Citadels (~240m x 320m Stepped Compounds!)
   *  - Tier 1: Lower Plaza, Colossal Fortified Mountain Gatehouse, Bastion Walls & Qi-Barrier 1
   *  - Grand Staircase 1: Walkable 26m-wide ceremonial stone stairway rising +7.0m lined with giant braziers
   *  - Tier 2: Middle Courtyard, Monumental 2-Story Outer & Inner Disciple Quarter Halls & Qi-Barrier 2
   *  - Grand Staircase 2: Walkable 26m-wide imperial stone stairway rising +8.0m to +15.0m Summit
   *  - Tier 3: Elevated Summit Terrace (Faction Leader Boss Arena) & Colossal 3-Tiered Grand Sect Keep (~3.0x scale)
   */
  _buildFactionStrongholds() {
    this.citadelBarriers = [];

    const addMonumentalHall = (
      parent,
      x,
      z,
      baseY,
      { w = 24, d = 14, h = 8.0, tiers = 3, wallMat, roofMat, trimMat, glowHex = 0xff5a36, yaw = 0, tag = 'strongholdKeep' }
    ) => {
      const g = new THREE.Group();
      g.position.set(x, baseY, z);
      g.rotation.y = yaw;

      // Raised stepped stone foundation terrace
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 4.4, 2.2, d + 4.4), wallMat);
      plinth.position.y = 1.1;
      plinth.receiveShadow = true;
      g.add(plinth);

      let curY = 2.2;
      for (let t = 0; t < tiers; t++) {
        const s = 1 - t * 0.2;
        const tw = w * s;
        const td = d * s;
        const th = h * (t === 0 ? 1.0 : t === 1 ? 0.78 : 0.64);

        const body = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), wallMat);
        body.position.y = curY + th * 0.5;
        body.castShadow = true;
        body.receiveShadow = true;
        g.add(body);

        // Colossal corner & facade columns
        [[-1, -1], [1, -1], [-1, 1], [1, 1], [-0.4, 1], [0.4, 1]].forEach(([sx, sz]) => {
          const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, th + 0.3, 8), trimMat);
          pil.position.set(sx * (tw * 0.5 + 0.12), curY + th * 0.5, sz * (td * 0.5 + 0.12));
          g.add(pil);
        });

        // Dramatic sweeping curved pagoda roof per tier
        const roofH = Math.max(3.6, th * 0.52);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(tw, td) * 0.88, roofH, 4), roofMat);
        roof.position.y = curY + th + roofH * 0.44;
        roof.rotation.y = Math.PI * 0.25;
        roof.scale.set((tw / Math.max(tw, td)) * 1.22, 1.0, (td / Math.max(tw, td)) * 1.22);
        roof.castShadow = true;
        g.add(roof);

        curY += th + 1.65;
      }

      // Grand double-tall sect doorway & glowing calligraphy sect plaque
      const door = new THREE.Mesh(new THREE.BoxGeometry(Math.min(7.5, w * 0.22), Math.min(7.2, h * 0.78), 0.45), trimMat);
      door.position.set(0, 2.2 + Math.min(3.6, h * 0.39), d * 0.5 + 0.22);
      const glowMat = new THREE.MeshBasicMaterial({ color: glowHex });
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(Math.min(9.5, w * 0.3), 2.1, 0.35), glowMat);
      plaque.position.set(0, 2.2 + Math.min(8.2, h * 0.88), d * 0.5 + 0.32);
      plaque.userData.skipInkOutline = true;
      g.add(door, plaque);

      parent.add(g);
      const hw = (Math.abs(Math.cos(yaw)) * (w + 3.0) + Math.abs(Math.sin(yaw)) * (d + 3.0)) * 0.5;
      const hd = (Math.abs(Math.sin(yaw)) * (w + 3.0) + Math.abs(Math.cos(yaw)) * (d + 3.0)) * 0.5;
      this._registerBoxCollider(x, z, hw, hd, curY + 3.0, { baseY, tag });
    };

    const addBrazier = (parent, x, z, baseY, flameHex, scale = 1.45) => {
      const b = new THREE.Group();
      b.position.set(x, baseY, z);
      b.scale.setScalar(scale);
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.46, 1.1, 8),
        new THREE.MeshStandardMaterial({ color: 0x262830, roughness: 0.55, metalness: 0.72 })
      );
      bowl.position.y = 0.55;
      const flameMat = new THREE.MeshBasicMaterial({ color: flameHex });
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.15, 6), flameMat);
      flame.position.y = 1.45;
      flame.userData.skipInkOutline = true;
      b.add(bowl, flame);
      parent.add(b);
      this.lanternCores.push({ material: flameMat, phase: x * 0.12 + z * 0.08 });
      this._registerCylinderCollider(x, z, 0.78 * scale, 1.8 * scale, { baseY, tag: 'lantern' });
    };

    const addMountainGatehouse = (parent, gx, gz, baseY, yaw, wallMat, roofMat, trimMat, flameHex) => {
      const g = new THREE.Group();
      g.position.set(gx, baseY, gz);
      g.rotation.y = yaw;

      // Flanking colossal 19m twin watchtowers leaving a grand 15m archway!
      [-12.5, 12.5].forEach((px) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(8.5, 16.5, 8.5), wallMat);
        tower.position.set(px, 8.25, 0);
        tower.castShadow = true;
        tower.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(7.6, 5.2, 4), roofMat);
        cap.position.set(px, 18.8, 0);
        cap.rotation.y = Math.PI * 0.25;
        g.add(tower, cap);
        const wx = gx + Math.cos(yaw) * px;
        const wz = gz - Math.sin(yaw) * px;
        this._registerBoxCollider(wx, wz, 4.4, 4.4, 19.5, { baseY, tag: 'strongholdGate' });
      });

      // Massive Overhead Gatehouse Pavilion Bridge spanning the 15m entrance
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(34.0, 4.2, 7.2), wallMat);
      lintel.position.y = 11.8;
      lintel.castShadow = true;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(16.5, 5.4, 4), roofMat);
      roof.position.y = 16.4;
      roof.rotation.y = Math.PI * 0.25;
      roof.scale.set(1.65, 1.0, 0.56);
      const banner = new THREE.Mesh(
        new THREE.BoxGeometry(6.8, 2.4, 0.4),
        new THREE.MeshBasicMaterial({ color: flameHex })
      );
      banner.position.set(0, 11.6, 3.7);
      banner.userData.skipInkOutline = true;
      g.add(lintel, roof, banner);
      parent.add(g);
    };

    const addGrandStaircase = (parent, cx, startZ, endZ, startY, endY, width, stoneMat, trimMat, flameHex) => {
      const steps = 16;
      const dz = endZ - startZ;
      const stepLen = Math.abs(dz) / steps;
      for (let i = 0; i < steps; i++) {
        const t = (i + 0.5) / steps;
        const sz = startZ + dz * t;
        const sy = startY + (endY - startY) * t;
        const tread = new THREE.Mesh(new THREE.BoxGeometry(width, 0.9, stepLen + 0.4), stoneMat);
        tread.position.set(cx, sy - 0.35, sz);
        tread.receiveShadow = true;
        tread.userData.skipInkOutline = true;
        parent.add(tread);
      }
      // Flanking carved stone balustrades & ascending ceremonial braziers
      const len = Math.abs(dz);
      const rise = endY - startY;
      const slopeLen = Math.hypot(len, rise);
      const pitch = Math.atan2(rise, len) * (dz < 0 ? 1 : -1);
      [-width * 0.5 - 1.1, width * 0.5 + 1.1].forEach((sideX) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.6, slopeLen), trimMat);
        rail.position.set(cx + sideX, (startY + endY) * 0.5 + 0.9, (startZ + endZ) * 0.5);
        rail.rotation.x = pitch;
        rail.castShadow = true;
        rail.receiveShadow = true;
        parent.add(rail);
        // Solid balustrade colliders so player stays cleanly on the grand stairs
        for (let c = 0; c < 4; c++) {
          const t = (c + 0.5) / 4;
          const rz = startZ + dz * t;
          const ry = startY + rise * t;
          this._registerBoxCollider(cx + sideX, rz, 1.2, len / 8, 3.2, { baseY: ry, tag: 'stairRail' });
        }
      });
      for (let b = 0; b < 4; b++) {
        const t = (b + 0.5) / 4;
        const bz = startZ + dz * t;
        const by = startY + rise * t;
        addBrazier(parent, cx - width * 0.5 - 3.6, bz, by, flameHex, 1.35);
        addBrazier(parent, cx + width * 0.5 + 3.6, bz, by, flameHex, 1.35);
      }
    };

    const addQiBarrier = (parent, sh, tier, bx, bz, baseY, width, glowHex) => {
      const grp = new THREE.Group();
      grp.position.set(bx, baseY, bz);

      const wallMat = new THREE.MeshBasicMaterial({
        color: glowHex,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const wallMesh = new THREE.Mesh(new THREE.PlaneGeometry(width, 10.5), wallMat);
      wallMesh.position.y = 5.25;
      wallMesh.userData.skipInkOutline = true;
      grp.add(wallMesh);

      // Glowing horizontal Qi-seal bands & flanking rune totems
      for (let r = 0; r < 3; r++) {
        const band = new THREE.Mesh(
          new THREE.BoxGeometry(width, 0.24, 0.24),
          new THREE.MeshBasicMaterial({ color: glowHex })
        );
        band.position.y = 2.0 + r * 3.1;
        band.userData.skipInkOutline = true;
        grp.add(band);
      }
      const sealRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.4, 0.16, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xffe680 })
      );
      sealRing.position.y = 5.2;
      sealRing.userData.skipInkOutline = true;
      grp.add(sealRing);

      parent.add(grp);
      this.citadelBarriers.push({
        factionId: sh.id,
        tier, // 1 or 2
        x: bx,
        z: bz,
        halfW: width * 0.5 + 1.5,
        gateDir: sh.gateDir,
        group: grp,
        wallMat,
        sealRing,
        isOpen: false,
      });
    };

    const buildCitadel = (sh, cfg) => {
      const cx = sh.x;
      const cz = sh.z;
      const dir = sh.gateDir; // +1 (Demon & Orthodox: south -> north) or -1 (Unorthodox: north -> south)
      const y1 = sh.elevation;
      const y2 = sh.elevation + sh.tier2Rise;
      const y3 = sh.elevation + sh.tier3Rise;
      const yawFaceGate = dir > 0 ? 0 : Math.PI;
      const grp = new THREE.Group();

      const stonePbr = getPbrTextureSet('stone', 4, 3);
      const steelPbr = getPbrTextureSet('steel', 2, 2);
      const wallMat = new THREE.MeshStandardMaterial({
        color: cfg.wallHex,
        roughness: 0.76,
        metalness: cfg.metal,
        normalMap: stonePbr.normalMap,
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughnessMap: stonePbr.roughnessMap,
      });
      const roofMat = new THREE.MeshStandardMaterial({
        color: cfg.roofHex,
        roughness: 0.52,
        metalness: 0.28,
        normalMap: stonePbr.normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
      });
      const trimMat = new THREE.MeshStandardMaterial({
        color: cfg.trimHex,
        roughness: 0.34,
        metalness: 0.72,
        normalMap: steelPbr.normalMap,
        normalScale: new THREE.Vector2(0.6, 0.6),
        roughnessMap: steelPbr.roughnessMap,
      });
      const floorMat = new THREE.MeshStandardMaterial({
        color: cfg.floorHex,
        roughness: 0.84,
        normalMap: stonePbr.normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: stonePbr.roughnessMap,
      });
      const stairMat = new THREE.MeshStandardMaterial({
        color: cfg.stairHex,
        roughness: 0.78,
        normalMap: stonePbr.normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughnessMap: stonePbr.roughnessMap,
      });

      // --- 3 Stepped Paved Courtyard Terrace Floors ---
      const addTerracePad = (lzCenter, padW, padD, yVal) => {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(padW, 0.24, padD), floorMat);
        pad.position.set(cx, yVal - 0.04, cz + dir * lzCenter);
        pad.receiveShadow = true;
        pad.userData.skipInkOutline = true;
        grp.add(pad);
      };
      addTerracePad(108, 224, 96, y1);   // Tier 1 Lower Plaza (lz: +156 -> +60)
      addTerracePad(-6, 224, 84, y2);    // Tier 2 Middle Courtyard (lz: +36 -> -48)
      addTerracePad(-116, 224, 88, y3);  // Tier 3 Summit Keep Terrace (lz: -72 -> -160)

      // --- Towering Perimeter Fortress Walls & Corner Bastions ---
      const addWall = (wx, wz, wLen, dLen, baseY, h = 8.8) => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(wLen, h, dLen), wallMat);
        w.position.set(wx, baseY + h * 0.5, wz);
        w.castShadow = true;
        w.receiveShadow = true;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(wLen + 0.9, 0.9, dLen + 0.9), trimMat);
        cap.position.set(wx, baseY + h + 0.45, wz);
        grp.add(w, cap);
        this._registerBoxCollider(wx, wz, wLen * 0.5 + 0.3, dLen * 0.5 + 0.3, h + 1.0, { baseY, tag: 'strongholdWall' });
      };

      // Front Mountain Gate Wall (lz = +156, split around 20m wide Grand Gatehouse!)
      addWall(cx - 64, cz + dir * 156, 94, 3.8, y1);
      addWall(cx + 64, cz + dir * 156, 94, 3.8, y1);
      // Rear Summit Fortress Wall (lz = -160)
      addWall(cx, cz - dir * 160, 226, 4.2, y3, 10.5);
      // West & East Side Fortress Walls stepping cleanly up Tier 1 -> Tier 2 -> Tier 3
      [-112, 112].forEach((sx) => {
        addWall(cx + sx, cz + dir * 108, 3.8, 98, y1);
        addWall(cx + sx, cz - dir * 6, 3.8, 86, y2);
        addWall(cx + sx, cz - dir * 116, 3.8, 90, y3);
      });

      // Retaining Fortress Ramparts separating Tier 1->2 & Tier 2->3 outside the 26m central staircases!
      [-64, 64].forEach((rx) => {
        addWall(cx + rx, cz + dir * 50, 94, 4.5, y1, sh.tier2Rise + 4.8);
        addWall(cx + rx, cz - dir * 58, 94, 4.5, y2, sh.tier3Rise - sh.tier2Rise + 4.8);
      });

      // 6 Towering Corner & Tier Watch-Bastions
      [
        [-112, 156, y1],
        [112, 156, y1],
        [-112, 48, y2],
        [112, 48, y2],
        [-112, -160, y3],
        [112, -160, y3],
      ].forEach(([bx, blz, by]) => {
        const bt = new THREE.Mesh(new THREE.BoxGeometry(11.5, 16.0, 11.5), wallMat);
        bt.position.set(cx + bx, by + 8.0, cz + dir * blz);
        bt.castShadow = true;
        const br = new THREE.Mesh(new THREE.ConeGeometry(9.8, 5.6, 4), roofMat);
        br.position.set(cx + bx, by + 18.6, cz + dir * blz);
        br.rotation.y = Math.PI * 0.25;
        grp.add(bt, br);
        this._registerBoxCollider(cx + bx, cz + dir * blz, 6.0, 6.0, 19.0, { baseY: by, tag: 'strongholdBastion' });
      });

      // =========================================================================
      // TIER 1: LOWER PLAZA & COLOSSAL MOUNTAIN GATEHOUSE (lz = +156 -> +62)
      // =========================================================================
      addMountainGatehouse(grp, cx, cz + dir * 156, y1, yawFaceGate, wallMat, roofMat, trimMat, cfg.glowHex);

      // Ceremonial Torch Avenue on Tier 1
      for (let t = 0; t < 5; t++) {
        const bz = cz + dir * (142 - t * 17);
        addBrazier(grp, cx - 12.5, bz, y1, cfg.flameHex, 1.5);
        addBrazier(grp, cx + 12.5, bz, y1, cfg.flameHex, 1.5);
      }

      // Outer Gate Garrison Barracks & Guardhouses flanking Tier 1 Plaza
      [-64, 64].forEach((sideX) => {
        addMonumentalHall(grp, cx + sideX, cz + dir * 110, y1, {
          w: 24,
          d: 14,
          h: 6.4,
          tiers: 2,
          wallMat,
          roofMat,
          trimMat,
          glowHex: cfg.glowHex,
          yaw: sideX < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
          tag: 'strongholdQuarter',
        });
      });

      // Tier 1 Qi-Barrier sealing Grand Staircase 1 until Outer Gate Guardians fall (or Respected+ standing)!
      addQiBarrier(grp, sh, 1, cx, cz + dir * 63, y1, 29.0, cfg.glowHex);

      // =========================================================================
      // GRAND STAIRCASE 1 (lz = +62 -> +34, rise +7.0m)
      // =========================================================================
      addGrandStaircase(grp, cx, cz + dir * 62, cz + dir * 34, y1, y2, 26.0, stairMat, trimMat, cfg.flameHex);

      // =========================================================================
      // TIER 2: MIDDLE COURTYARD & MONUMENTAL OUTER/INNER DISCIPLE QUARTERS
      // =========================================================================
      [-68, 68].forEach((sideX) => {
        // Outer Disciple Training Hall (front of Tier 2)
        addMonumentalHall(grp, cx + sideX, cz + dir * 14, y2, {
          w: 28,
          d: 15,
          h: 7.0,
          tiers: 2,
          wallMat,
          roofMat,
          trimMat,
          glowHex: cfg.glowHex,
          yaw: sideX < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
          tag: 'strongholdQuarter',
        });
        // Inner Core Disciple & Elder Residence Hall (rear of Tier 2)
        addMonumentalHall(grp, cx + sideX, cz - dir * 24, y2, {
          w: 28,
          d: 15,
          h: 7.4,
          tiers: 2,
          wallMat,
          roofMat,
          trimMat,
          glowHex: cfg.glowHex,
          yaw: sideX < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
          tag: 'strongholdQuarter',
        });
      });

      // Tier 2 Ceremonial Martial Rings (Meditation / Brawl Pits / Demon Sigils)
      [-28, 28].forEach((rx) => {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(8.2, 9.6, 32),
          new THREE.MeshBasicMaterial({ color: cfg.glowHex, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.set(cx + rx, y2 + 0.14, cz - dir * 6);
        ring.userData.skipInkOutline = true;
        grp.add(ring);
      });

      // Tier 2 Qi-Barrier sealing Grand Staircase 2 until Inner Hall Elders fall (or Respected+ standing)!
      addQiBarrier(grp, sh, 2, cx, cz - dir * 45, y2, 29.0, cfg.glowHex);

      // =========================================================================
      // GRAND STAIRCASE 2 (lz = -46 -> -74, rise +8.0m -> Summit +15.0m)
      // =========================================================================
      addGrandStaircase(grp, cx, cz - dir * 46, cz - dir * 74, y2, y3, 26.0, stairMat, trimMat, cfg.flameHex);

      // =========================================================================
      // TIER 3: ELEVATED SUMMIT TERRACE & COLOSSAL 3-TIERED GRAND SECT KEEP (~3.0x SCALE!)
      // =========================================================================
      // Colossal 3-Tiered Main Pagoda Keep (52m wide x 30m deep x 35m tall!)
      addMonumentalHall(grp, cx, cz - dir * 142, y3, {
        w: 52,
        d: 26,
        h: 9.8,
        tiers: 3,
        wallMat,
        roofMat,
        trimMat,
        glowHex: cfg.glowHex,
        yaw: yawFaceGate,
        tag: 'strongholdKeep',
      });

      // Flanking Two-Story Grand Keep Side Wing Halls
      [-66, 66].forEach((wx) => {
        addMonumentalHall(grp, cx + wx, cz - dir * 124, y3, {
          w: 24,
          d: 16,
          h: 7.4,
          tiers: 2,
          wallMat,
          roofMat,
          trimMat,
          glowHex: cfg.glowHex,
          yaw: wx < 0 ? Math.PI * 0.42 : -Math.PI * 0.42,
          tag: 'strongholdQuarter',
        });
      });

      // Summit Atmosphere Light
      const keepLight = new THREE.PointLight(cfg.glowHex, 3.4, 118, 1.35);
      keepLight.position.set(cx, y3 + 18, cz - dir * 108);
      grp.add(keepLight);
      this.lanternLights.push({ light: keepLight, baseIntensity: 3.4, phase: cfg.phase });

      // Faction-Distinct Signature Architectural Motifs (Heavenly Demon vs Unorthodox)
      if (sh.id === 'demon') {
        // Pitch Obsidian + Molten Gold Crescent-Moon Demon Crests & Horned Spire Finials!
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c242, roughness: 0.28, metalness: 0.82, emissive: 0x3b2806 });
        const violetOrbMat = new THREE.MeshBasicMaterial({ color: 0xc858ff });
        [
          [cx, y1 + 19.5, cz + dir * 156, 3.6],
          [cx, y3 + 35.5, cz - dir * 142, 5.2],
        ].forEach(([mx, my, mz, rad]) => {
          const crescent = new THREE.Mesh(new THREE.TorusGeometry(rad, rad * 0.14, 8, 24, Math.PI * 1.25), goldMat);
          crescent.position.set(mx, my, mz);
          crescent.rotation.z = Math.PI * 0.88;
          const orb = new THREE.Mesh(new THREE.OctahedronGeometry(rad * 0.36, 0), violetOrbMat);
          orb.position.set(mx, my + rad * 0.12, mz);
          orb.userData.skipInkOutline = true;
          grp.add(crescent, orb);
        });
        // Horned obsidian eaves flanking Tier 1 & Tier 3
        [-28, 28].forEach((hx) => {
          const horn = new THREE.Mesh(new THREE.ConeGeometry(1.4, 9.5, 5), wallMat);
          horn.position.set(cx + hx, y3 + 16.0, cz - dir * 136);
          horn.rotation.z = hx < 0 ? 0.36 : -0.36;
          const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 6, 14), goldMat);
          ring.position.set(cx + hx, y3 + 13.5, cz - dir * 136);
          ring.rotation.x = Math.PI * 0.5;
          grp.add(horn, ring);
        });
      } else if (sh.id === 'unorthodox') {
        // Spiked Iron Palisade Ramparts, Bone-Ivory / Wolf-Pelt Trophy Banners & Roaring Orange-Fire Cauldrons!
        const ironSpikeMat = new THREE.MeshStandardMaterial({ color: 0x3b3532, roughness: 0.52, metalness: 0.72 });
        const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xb8823c, roughness: 0.38, metalness: 0.7 });
        const boneMat = new THREE.MeshStandardMaterial({ color: 0xded3bc, roughness: 0.72 });
        const wolfPeltMat = new THREE.MeshStandardMaterial({ color: 0x735c48, roughness: 0.92 });
        const fireMat = new THREE.MeshBasicMaterial({ color: 0xff7b22 });

        // Spiked iron palisade teeth across front Tier-1 walls
        for (let sx = -96; sx <= 96; sx += 12) {
          if (Math.abs(sx) < 18) continue;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.6, 5), ironSpikeMat);
          spike.position.set(cx + sx, y1 + 8.4, cz + dir * 156);
          grp.add(spike);
        }
        // Jagged Cleaver + Wolf-Pelt Trophy Standards & Roaring Iron Fire Cauldrons flanking Gate & Keep
        [
          [-20, 148, y1],
          [20, 148, y1],
          [-24, -108, y3],
          [24, -108, y3],
        ].forEach(([tx, tlz, ty]) => {
          const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.3, 1.7, 8), ironSpikeMat);
          bowl.position.set(cx + tx, ty + 1.1, cz + dir * tlz);
          const rim = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.18, 6, 14), bronzeMat);
          rim.rotation.x = Math.PI * 0.5;
          rim.position.set(cx + tx, ty + 1.95, cz + dir * tlz);
          const fire = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.8, 7), fireMat);
          fire.position.set(cx + tx, ty + 3.1, cz + dir * tlz);
          fire.userData.skipInkOutline = true;
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 11.5, 6), bronzeMat);
          pole.position.set(cx + tx * 1.25, ty + 5.75, cz + dir * tlz);
          const pelt = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.8, 0.25), wolfPeltMat);
          pelt.position.set(cx + tx * 1.25, ty + 8.6, cz + dir * tlz);
          const boneHornL = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.2, 5), boneMat);
          boneHornL.position.set(cx + tx * 1.25 - 1.2, ty + 11.1, cz + dir * tlz);
          boneHornL.rotation.z = 0.52;
          const boneHornR = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.2, 5), boneMat);
          boneHornR.position.set(cx + tx * 1.25 + 1.2, ty + 11.1, cz + dir * tlz);
          boneHornR.rotation.z = -0.52;
          grp.add(bowl, rim, fire, pole, pelt, boneHornL, boneHornR);
        });
      }

      applyInkOutline(grp, { thickness: 0.022 });
      this.group.add(grp);
    };

    // 1. HEAVENLY DEMON CULT GRAND CASTLE — Nine-Nether Obsidian Citadel (Obsidian Black + Royal Violet + Molten Gold, ZERO crimson!)
    buildCitadel(FACTION_STRONGHOLDS[0], {
      wallHex: 0x130f1e,
      roofHex: 0x2a1448,
      trimHex: 0xe8b83a,
      floorHex: 0x1d172c,
      stairHex: 0x2b2040,
      glowHex: 0xc248ff,
      flameHex: 0xb84aff,
      metal: 0.42,
      phase: 0.4,
    });

    // 2. ORTHODOX ALLIANCE SKY CITADEL — Ten-Thousand-Sword White-Jade Citadel
    buildCitadel(FACTION_STRONGHOLDS[1], {
      wallHex: 0xe6ecee,
      roofHex: 0x1e7468,
      trimHex: 0xe2b84a,
      floorHex: 0xdce4e6,
      stairHex: 0xeaf0f2,
      glowHex: 0x62d8ff,
      flameHex: 0x62d8ff,
      metal: 0.16,
      phase: 1.5,
    });

    // 3. UNORTHODOX ALLIANCE CRIMSON FORTRESS — Black-Iron Ravine (Blood-Scarlet + Tarnished Bronze + Wolf-Pelt / Orange Fire, ZERO violet!)
    buildCitadel(FACTION_STRONGHOLDS[2], {
      wallHex: 0x462b22,
      roofHex: 0xa4201c,
      trimHex: 0xc28a3e,
      floorHex: 0x5c3e30,
      stairHex: 0x6e4a38,
      glowHex: 0xff6e24,
      flameHex: 0xff7b22,
      metal: 0.48,
      phase: 2.6,
    });
  }

  /**
   * M23: Updates visibility of all 6 Citadel Qi-Barriers based on FactionSystem gauntlet/standing state.
   */
  syncCitadelBarriers(factionSystem) {
    if (!factionSystem || !this.citadelBarriers) return;
    for (let i = 0; i < this.citadelBarriers.length; i++) {
      const b = this.citadelBarriers[i];
      const open = factionSystem.isCitadelGateOpen(b.factionId, b.tier);
      b.isOpen = open;
      b.group.visible = !open;
    }
  }

  /**
   * M23: Enforces solid Qi-Barrier blocking on sealed citadel staircases.
   * Returns the blocking barrier if the player pushes against a sealed gate (for HUD hint).
   */
  resolveCitadelBarriers(pos, radius = 0.55) {
    if (!this.citadelBarriers) return null;
    for (let i = 0; i < this.citadelBarriers.length; i++) {
      const b = this.citadelBarriers[i];
      if (b.isOpen) continue;
      if (Math.abs(pos.x - b.x) > b.halfW + radius) continue;
      // Sealed barrier blocks ascending from the gate side (lz > barrierLz) onto the staircase (lz < barrierLz)
      const dz = (pos.z - b.z) * b.gateDir;
      if (dz < 2.2 + radius && dz > -16.0) {
        pos.z = b.z + b.gateDir * (2.2 + radius);
        return b;
      }
    }
    return null;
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
    const hutTimberPbr = getPbrTextureSet('timber', 2, 2);
    const hutStonePbr = getPbrTextureSet('stone', 2, 2);
    const oldWoodMat = new THREE.MeshStandardMaterial({
      color: 0x4b3828,
      roughness: 0.9,
      normalMap: hutTimberPbr.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: hutTimberPbr.roughnessMap,
    });
    const darkTimberMat = new THREE.MeshStandardMaterial({
      color: 0x2f231a,
      roughness: 0.88,
      normalMap: hutTimberPbr.normalMap,
      normalScale: new THREE.Vector2(1.05, 1.05),
      roughnessMap: hutTimberPbr.roughnessMap,
    });
    const crackedPlasterMat = new THREE.MeshStandardMaterial({
      color: 0xcabca4,
      roughness: 0.92,
      normalMap: hutStonePbr.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
    });
    const thatchMat = new THREE.MeshStandardMaterial({ color: 0x8a7446, roughness: 0.96 });
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x5c5e62,
      roughness: 0.86,
      normalMap: hutStonePbr.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: hutStonePbr.roughnessMap,
    });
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

  /**
   * 36 Scenic Points of Interest & Roadside Landmarks across the 10000x10000 realm:
   *  - 8 Wayside Tea-Stalls
   *  - 8 Interactive Ancient Sword-Tomb Monoliths ([E] meditate for Spirit Ink + Qi buff!)
   *  - 6 Bamboo & Stone Watchtowers
   *  - 8 Torii Waystations
   *  - 6 Lotus Hot-Springs
   * Distance-culled cleanly at 280m in OpenWorld.update() for 60 FPS!
   */
  _buildScenicPointsOfInterest() {
    this.scenicPoiGroups = [];
    this.swordMonoliths = [];

    const POIS = [
      // 8 Wayside Tea-Stalls
      { id: 'tea_1', kind: 'teaStall', name: 'Forkroad Blossom Tea-Stall', x: -1298, z: 1418 },
      { id: 'tea_2', kind: 'teaStall', name: 'Mirror-Lake Rest Pavilion', x: -835, z: 1222 },
      { id: 'tea_3', kind: 'teaStall', name: 'Ink-Span Highway Tea-Stall', x: -248, z: 505 },
      { id: 'tea_4', kind: 'teaStall', name: 'Bamboo Trail Tea-House', x: 435, z: 695 },
      { id: 'tea_5', kind: 'teaStall', name: 'Lotus Road Wayside Tea-Stall', x: 515, z: 1732 },
      { id: 'tea_6', kind: 'teaStall', name: 'Maple Pilgrimage Tea-Stall', x: -18, z: -980 },
      { id: 'tea_7', kind: 'teaStall', name: 'Ginkgo Pass Tea-Stall', x: -1690, z: -552 },
      { id: 'tea_8', kind: 'teaStall', name: 'Sky-Road Alpine Tea-Stall', x: 2210, z: -1020 },

      // 8 Interactive Ancient Sword-Tomb Monoliths ([E] meditate!)
      { id: 'tomb_1', kind: 'swordTomb', name: 'Regressor Foothill Sword-Tomb', x: -1052, z: 1444 },
      { id: 'tomb_2', kind: 'swordTomb', name: 'Emerald Sea Blade Monolith', x: 1732, z: 332 },
      { id: 'tomb_3', kind: 'swordTomb', name: 'Autumn Blade-Saint Monolith', x: -410, z: -1748 },
      { id: 'tomb_4', kind: 'swordTomb', name: 'Golden Summit Qi-Sword Tomb', x: -2060, z: -460 },
      { id: 'tomb_5', kind: 'swordTomb', name: 'Wisteria Mist Sword-Tomb', x: -2220, z: 1290 },
      { id: 'tomb_6', kind: 'swordTomb', name: 'Orthodox Sky-Sword Stele', x: 2492, z: -1566 },
      { id: 'tomb_7', kind: 'swordTomb', name: 'Unorthodox Broken-Cleaver Tomb', x: 2152, z: 2452 },
      { id: 'tomb_8', kind: 'swordTomb', name: 'Nine-Nether Demon-Blade Monolith', x: -2310, z: -1928 },

      // 6 Bamboo & Stone Watchtowers
      { id: 'tower_1', kind: 'watchtower', name: 'Blossom-Road Bamboo Watchtower', x: -1255, z: 640 },
      { id: 'tower_2', kind: 'watchtower', name: 'Emerald Canyon Watchtower', x: 1310, z: 552 },
      { id: 'tower_3', kind: 'watchtower', name: 'Wisteria Gorge Stone Tower', x: -2048, z: 1130 },
      { id: 'tower_4', kind: 'watchtower', name: 'Cloud-Mist Ridge Watchtower', x: -1110, z: -972 },
      { id: 'tower_5', kind: 'watchtower', name: 'Crimson Frontier Watchtower', x: 2660, z: 2495 },
      { id: 'tower_6', kind: 'watchtower', name: 'Cataract Valley Watchtower', x: -1590, z: -2690 },

      // 8 Torii Waystations
      { id: 'torii_1', kind: 'torii', name: 'Sanctuary South Torii', x: -520, z: 965 },
      { id: 'torii_2', kind: 'torii', name: 'Central Bridge North Torii', x: 0, z: -185 },
      { id: 'torii_3', kind: 'torii', name: 'Bamboo Highway Torii', x: 980, z: 590 },
      { id: 'torii_4', kind: 'torii', name: 'Maple Ruins Approach Torii', x: 0, z: -1520 },
      { id: 'torii_5', kind: 'torii', name: 'Ginkgo Ridge Torii', x: -1840, z: -610 },
      { id: 'torii_6', kind: 'torii', name: 'Wisteria Crossing Torii', x: -1280, z: 365 },
      { id: 'torii_7', kind: 'torii', name: 'Lotus Pavilion Torii', x: 1180, z: 1990 },
      { id: 'torii_8', kind: 'torii', name: 'Orthodox Snow-Pass Torii', x: 2820, z: -2140 },

      // 6 Lotus Hot-Springs
      { id: 'spring_1', kind: 'hotSpring', name: 'Sakura Mist Hot-Spring', x: -648, z: 748 },
      { id: 'spring_2', kind: 'hotSpring', name: 'Emerald Bamboo Thermal Pool', x: 1560, z: 820 },
      { id: 'spring_3', kind: 'hotSpring', name: 'Crimson Maple Steam Spring', x: 572, z: -1808 },
      { id: 'spring_4', kind: 'hotSpring', name: 'Golden Alpine Hot-Spring', x: -2420, z: -220 },
      { id: 'spring_5', kind: 'hotSpring', name: 'Azure Sky Hot-Spring', x: 3412, z: -2068 },
      { id: 'spring_6', kind: 'hotSpring', name: 'Wisteria Jade Hot-Spring', x: -2520, z: 1740 },
    ];

    const timberMat = new THREE.MeshStandardMaterial({ color: 0x5c3c26, roughness: 0.86 });
    const roofTileMat = new THREE.MeshStandardMaterial({ color: 0x263442, roughness: 0.72 });
    const redLacquerMat = new THREE.MeshStandardMaterial({ color: 0xb42422, roughness: 0.56 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x767c86, roughness: 0.88 });
    const bladeSteelMat = new THREE.MeshStandardMaterial({ color: 0xbac8d8, roughness: 0.28, metalness: 0.82 });
    const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffd272 });
    const springWaterMat = new THREE.MeshBasicMaterial({ color: 0x4ae0d2, transparent: true, opacity: 0.82 });
    const lotusMat = new THREE.MeshBasicMaterial({ color: 0xff9ec4 });
    const runeMat = new THREE.MeshBasicMaterial({ color: 0x62e8ff, side: THREE.DoubleSide, transparent: true, opacity: 0.72 });

    POIS.forEach((p, idx) => {
      const y = getGroundOnlyHeight(p.x, p.z);
      const grp = new THREE.Group();
      grp.position.set(p.x, y, p.z);

      if (p.kind === 'teaStall') {
        const floor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.3, 4.4), stoneMat);
        floor.position.y = 0.15;
        grp.add(floor);
        [
          [-2.3, -1.7],
          [2.3, -1.7],
          [-2.3, 1.7],
          [2.3, 1.7],
        ].forEach(([px, pz]) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 6), timberMat);
          post.position.set(px, 1.7, pz);
          grp.add(post);
        });
        const roof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.65, 4), roofTileMat);
        roof.rotation.y = Math.PI * 0.25;
        roof.position.y = 4.05;
        const table = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.72, 1.1), timberMat);
        table.position.y = 0.65;
        const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), lanternMat);
        lantern.position.set(2.3, 2.85, 1.7);
        lantern.userData.skipInkOutline = true;
        grp.add(roof, table, lantern);
        this._registerBoxCollider(p.x, p.z, 2.6, 2.0, 4.2, { baseY: y, tag: 'poi' });
      } else if (p.kind === 'swordTomb') {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.8, 0.55, 8), stoneMat);
        base.position.y = 0.28;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 5.2, 0.14), bladeSteelMat);
        blade.position.y = 2.85;
        blade.rotation.z = 0.08;
        const guard = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.28), timberMat);
        guard.position.set(0.22, 4.95, 0);
        guard.rotation.z = 0.08;
        const ring = new THREE.Mesh(new THREE.RingGeometry(2.55, 2.85, 24), runeMat.clone());
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.y = 0.14;
        ring.userData.skipInkOutline = true;
        grp.add(base, blade, guard, ring);
        this._registerCylinderCollider(p.x, p.z, 1.25, 5.2, { baseY: y, tag: 'swordTomb' });
        this.swordMonoliths.push({
          id: p.id,
          name: p.name,
          x: p.x,
          z: p.z,
          y,
          ring,
          used: false,
          phase: idx * 1.1,
        });
      } else if (p.kind === 'watchtower') {
        [
          [-1.8, -1.8],
          [1.8, -1.8],
          [-1.8, 1.8],
          [1.8, 1.8],
        ].forEach(([px, pz]) => {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 9.2, 6), timberMat);
          post.position.set(px, 4.6, pz);
          grp.add(post);
        });
        const deck = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.45, 4.8), timberMat);
        deck.position.y = 6.2;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.2, 4), roofTileMat);
        roof.rotation.y = Math.PI * 0.25;
        roof.position.y = 10.2;
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), lanternMat);
        beacon.position.y = 7.6;
        beacon.userData.skipInkOutline = true;
        grp.add(deck, roof, beacon);
        this._registerBoxCollider(p.x, p.z, 2.1, 2.1, 9.5, { baseY: y, tag: 'poi' });
      } else if (p.kind === 'torii') {
        [-2.7, 2.7].forEach((px) => {
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.4, 8), redLacquerMat);
          col.position.set(px, 3.2, 0);
          grp.add(col);
        });
        const topBeam = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.44, 0.62), redLacquerMat);
        topBeam.position.y = 6.35;
        const subBeam = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.3, 0.4), redLacquerMat);
        subBeam.position.y = 5.25;
        grp.add(topBeam, subBeam);
      } else if (p.kind === 'hotSpring') {
        const pool = new THREE.Mesh(new THREE.CircleGeometry(4.6, 20), springWaterMat);
        pool.rotation.x = -Math.PI * 0.5;
        pool.position.y = 0.14;
        pool.userData.skipInkOutline = true;
        grp.add(pool);
        for (let r = 0; r < 10; r++) {
          const a = (r / 10) * Math.PI * 2;
          const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85 + (r % 3) * 0.22, 0), stoneMat);
          rock.scale.set(1.2, 0.65, 1.0);
          rock.position.set(Math.cos(a) * 4.85, 0.35, Math.sin(a) * 4.85);
          grp.add(rock);
        }
        for (let l = 0; l < 4; l++) {
          const la = l * 1.57 + idx;
          const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.24, 6), lotusMat);
          lotus.position.set(Math.cos(la) * 2.1, 0.26, Math.sin(la) * 2.1);
          lotus.userData.skipInkOutline = true;
          grp.add(lotus);
        }
      }

      this.group.add(grp);
      this.scenicPoiGroups.push({ group: grp, x: p.x, z: p.z });
    });
  }

  getNearestSwordMonolith(pos, maxDist = 4.4) {
    if (!this.swordMonoliths || !pos) return null;
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.swordMonoliths.length; i++) {
      const m = this.swordMonoliths[i];
      const d = Math.hypot(pos.x - m.x, pos.z - m.z);
      if (d < bestD) {
        bestD = d;
        best = m;
      }
    }
    return best;
  }

  /**
   * Dense Instanced Nature & Roadside Detail across the 10000x10000 realm in 4 GPU-instanced draw calls:
   *  - 1,600 Wildflower Clusters
   *  - 900 Mossy Boulder Outcrops
   *  - 650 Roadside Stone Lanterns & Fluttering Wayfarer Banners along highways
   */
  _buildDenseInstancedNature() {
    let s = 20261208;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const dummy = new THREE.Object3D();
    const colTmp = new THREE.Color();

    // 1. 1,600 Wildflower Clusters scattered across sunlit valleys & near trails
    const flowerPositions = [];
    const flowerHexByBiome = {
      sakura: [0xff9ec8, 0xffe4f0, 0xf8d264],
      bamboo: [0xeaf8d8, 0x8ef0b4, 0xf6de74],
      maple: [0xff7b42, 0xf8b84e, 0xff5248],
      ginkgo: [0xffde58, 0xfff6c4, 0xe8b434],
      wisteria: [0xc48eff, 0xe8c8ff, 0x88b4ff],
    };
    for (let i = 0; i < 1600; i++) {
      // Bias ~35% near starting foothills/central valleys, rest across full realm
      const nearStart = i < 420;
      const x = nearStart ? -1400 + (rand() - 0.5) * 1800 : (rand() - 0.5) * 7600;
      const z = nearStart ? 1300 + (rand() - 0.5) * 1800 : (rand() - 0.5) * 7600;
      const y = getGroundOnlyHeight(x, z);
      if (y < WATER_LEVEL + 0.45) continue;
      if (getRoadInfoAt(x, z).dist < 4.5) continue;
      const b = getBiomeAt(x, z);
      const pal = flowerHexByBiome[b] || flowerHexByBiome.sakura;
      flowerPositions.push({ x, y, z, hex: pal[Math.floor(rand() * pal.length)], sc: 0.75 + rand() * 0.9 });
    }
    if (flowerPositions.length > 0) {
      const fMesh = new THREE.InstancedMesh(
        new THREE.DodecahedronGeometry(0.32, 0),
        new THREE.MeshLambertMaterial({ color: 0xffffff }),
        flowerPositions.length
      );
      fMesh.userData.skipInkOutline = true;
      flowerPositions.forEach((fp, i) => {
        dummy.position.set(fp.x, fp.y + 0.16, fp.z);
        dummy.rotation.set(0, rand() * Math.PI * 2, 0);
        dummy.scale.set(fp.sc * 1.35, fp.sc * 0.55, fp.sc * 1.35);
        dummy.updateMatrix();
        fMesh.setMatrixAt(i, dummy.matrix);
        fMesh.setColorAt(i, colTmp.setHex(fp.hex));
      });
      fMesh.instanceMatrix.needsUpdate = true;
      if (fMesh.instanceColor) fMesh.instanceColor.needsUpdate = true;
      this.group.add(fMesh);
    }

    // 2. 900 Mossy Boulder Outcrops framing hillsides & valley contours
    const rockPositions = [];
    for (let i = 0; i < 900; i++) {
      const x = (rand() - 0.5) * 7800;
      const z = (rand() - 0.5) * 7800;
      const y = getGroundOnlyHeight(x, z);
      if (y < WATER_LEVEL + 0.4) continue;
      if (getRoadInfoAt(x, z).dist < 7.5) continue;
      if (Math.hypot(x - BROKEN_HUT_POS.x, z - BROKEN_HUT_POS.z) < 55) continue;
      rockPositions.push({ x, y, z, sc: 0.9 + rand() * 2.1 });
    }
    if (rockPositions.length > 0) {
      const rockPbr = getPbrTextureSet('rock', 2, 2);
      const rMesh = new THREE.InstancedMesh(
        new THREE.DodecahedronGeometry(0.95, 0),
        new THREE.MeshStandardMaterial({
          color: 0x626b64,
          roughness: 0.44,
          metalness: 0.14,
          normalMap: rockPbr.normalMap,
          normalScale: new THREE.Vector2(1.0, 1.0),
          roughnessMap: rockPbr.roughnessMap,
        }),
        rockPositions.length
      );
      rMesh.castShadow = false;
      rMesh.receiveShadow = true;
      rockPositions.forEach((rp, i) => {
        dummy.position.set(rp.x, rp.y + rp.sc * 0.35, rp.z);
        dummy.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
        dummy.scale.set(rp.sc * 1.25, rp.sc * 0.72, rp.sc);
        dummy.updateMatrix();
        rMesh.setMatrixAt(i, dummy.matrix);
      });
      rMesh.instanceMatrix.needsUpdate = true;
      this.group.add(rMesh);
    }

    // 3. Roadside Wayfarer Banners & Stone Lantern Posts sampled along WORLD_ROADS!
    const roadProps = [];
    WORLD_ROADS.forEach((road) => {
      for (let i = 0; i < road.points.length - 1; i++) {
        const [x0, z0] = road.points[i];
        const [x1, z1] = road.points[i + 1];
        const segLen = Math.hypot(x1 - x0, z1 - z0);
        const steps = Math.max(1, Math.floor(segLen / 95));
        const dx = (x1 - x0) / segLen;
        const dz = (z1 - z0) / segLen;
        const nx = -dz;
        const nz = dx;
        for (let st = 1; st <= steps; st++) {
          const t = st / (steps + 1);
          const side = (st + i) % 2 === 0 ? 1 : -1;
          const px = x0 + (x1 - x0) * t + nx * (road.width * 0.85 + 2.4) * side;
          const pz = z0 + (z1 - z0) * t + nz * (road.width * 0.85 + 2.4) * side;
          const py = getGroundOnlyHeight(px, pz);
          if (py < WATER_LEVEL + 0.5) continue;
          roadProps.push({ x: px, y: py, z: pz, yaw: Math.atan2(dx, dz) });
        }
      }
    });
    if (roadProps.length > 0) {
      const poleMesh = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.08, 0.1, 4.2, 5),
        new THREE.MeshStandardMaterial({ color: 0x543824, roughness: 0.88 }),
        roadProps.length
      );
      const clothMesh = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.06, 1.55, 0.65),
        new THREE.MeshStandardMaterial({ color: 0xc8322b, roughness: 0.72 }),
        roadProps.length
      );
      roadProps.forEach((rp, i) => {
        dummy.position.set(rp.x, rp.y + 2.1, rp.z);
        dummy.rotation.set(0, rp.yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poleMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(rp.x, rp.y + 3.2, rp.z);
        dummy.rotation.set(0, rp.yaw + 0.25, 0);
        dummy.updateMatrix();
        clothMesh.setMatrixAt(i, dummy.matrix);
      });
      poleMesh.instanceMatrix.needsUpdate = true;
      clothMesh.instanceMatrix.needsUpdate = true;
      this.group.add(poleMesh, clothMesh);
    }
  }

  _buildFiveBiomeForests() {
    const trunkData = [];
    const branchData = [];
    const canopyClusters = [];
    const pineTiers = [];

    const isClearForTree = (x, z) => {
      if (Math.hypot(x - -1388, z - 1488) < 58.0) return false; // Broken Hut & Forkroad Clearing
      if (Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z) < 26.0) return false;
      if (Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z) < 28.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z) < 36.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z) < 36.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z) < 36.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z) < 38.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.lotusPavilion.x, z - WORLD_LANDMARKS.lotusPavilion.z) < 38.0) return false;
      if (Math.hypot(x - WORLD_LANDMARKS.dragonCataract.x, z - WORLD_LANDMARKS.dragonCataract.z) < 42.0) return false;
      // Keep monumental 184x156m Murim towns & 240x320m 3-tiered Faction Citadels 100% clear of trees!
      for (let i = 0; i < VILLAGES.length; i++) {
        const v = VILLAGES[i];
        if (Math.abs(x - v.x) < v.halfW + 18 && Math.abs(z - v.z) < v.halfD + 18) return false;
      }
      for (let i = 0; i < FACTION_STRONGHOLDS.length; i++) {
        const s = FACTION_STRONGHOLDS[i];
        if (Math.abs(x - s.x) < s.halfW + 22 && Math.abs(z - s.z) < s.halfD + 22) return false;
      }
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
    this.scene.fog.density = THREE.MathUtils.lerp(0.00145, 0.0044, Math.max(this.phase2Blend, this.phase3Blend));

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
    this._elapsedTime = elapsedTime;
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

    // M25: 60 FPS Distance LOD Culling for PointLights (disable distant lights > 125m to keep fragment shader lean!)
    for (let i = 0; i < this.lanternLights.length; i++) {
      const ll = this.lanternLights[i];
      const lp = ll.light.position;
      const distSq = (lp.x - fx) * (lp.x - fx) + (lp.z - fz) * (lp.z - fz);
      const visible = distSq < 125 * 125;
      ll.light.visible = visible;
      if (visible) {
        const base = ll.baseIntensity || 1.8;
        ll.light.intensity = base * (0.9 + Math.sin(elapsedTime * 6.5 + ll.phase) * 0.12);
      }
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
      this._lodTick = ((this._lodTick || 0) + 1) & 1;
      if (this._lodTick === 0) {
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
    }

    // M23: Animate sealed Citadel Qi-Barrier pulse & rotating calligraphy seal rings
    if (this.citadelBarriers) {
      for (let i = 0; i < this.citadelBarriers.length; i++) {
        const b = this.citadelBarriers[i];
        if (!b.isOpen && b.group.visible) {
          b.wallMat.opacity = 0.26 + 0.12 * Math.sin(elapsedTime * 3.6 + i * 1.4);
          b.sealRing.rotation.z += dt * 0.9;
        }
      }
    }

    // 60 FPS Distance LOD Culling for 36 Scenic POI Landmarks (280m radius) + Sword-Tomb Rune Rings
    if (this.scenicPoiGroups) {
      for (let i = 0; i < this.scenicPoiGroups.length; i++) {
        const pg = this.scenicPoiGroups[i];
        const dxP = pg.x - fx;
        const dzP = pg.z - fz;
        pg.group.visible = dxP * dxP + dzP * dzP < 280 * 280;
      }
    }
    if (this.swordMonoliths) {
      for (let i = 0; i < this.swordMonoliths.length; i++) {
        const m = this.swordMonoliths[i];
        if (m.ring && !m.used) {
          m.ring.material.opacity = 0.45 + 0.25 * Math.sin(elapsedTime * 3.0 + m.phase);
        }
      }
    }

    for (let i = 0; i < this.chests.length; i++) {
      const c = this.chests[i];
      const dxC = c.def.x - fx;
      const dzC = c.def.z - fz;
      const farChest = dxC * dxC + dzC * dzC > 130 * 130;
      if (farChest && !c.opened) continue;
      if (c.opened && c.lidAngle > -1.44) {
        c.lidAngle = THREE.MathUtils.lerp(c.lidAngle, -1.45, 1 - Math.exp(-8 * dt));
        c.lidPivot.rotation.x = c.lidAngle;
      }
      if (!c.opened && c.beacon.visible) {
        c.beaconMat.opacity = 0.26 + 0.14 * Math.sin(elapsedTime * 3.4 + i);
        c.beacon.rotation.y += dt * 0.8;
      }
      if (c.motes) {
        for (let m = 0; m < c.motes.length; m++) {
          const mote = c.motes[m];
          mote.visible = !c.opened;
          if (!c.opened) {
            const a = elapsedTime * 1.4 + (m / c.motes.length) * Math.PI * 2 + (c.phase || 0);
            mote.position.set(
              Math.cos(a) * 0.76,
              1.15 + Math.sin(elapsedTime * 2.5 + m * 1.6) * 0.24 + m * 0.18,
              Math.sin(a) * 0.76
            );
            mote.rotation.y += dt * 2.4;
          }
        }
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
