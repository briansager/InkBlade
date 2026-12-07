import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';
import waterVert from '../shaders/water.vert.glsl?raw';
import waterFrag from '../shaders/water.frag.glsl?raw';
import { applyInkOutline, syncInkOutlineFog } from '../vfx/InkStyle.js';
import { TREASURE_CHESTS } from '../progression/Inventory.js';

export const WORLD_SIZE = 420;
export const WORLD_BOUND = 186;
export const RIVER_HALF_WIDTH = 8.2;
export const BLACKSMITH_POS = { x: 6.2, z: 29.0 };
export const SEAL_ALTAR_POS = { x: 0, z: -34 };

export function getRiverCenterZ(x) {
  return -16 + Math.sin(x * 0.028) * 14.0;
}

export const WORLD_LANDMARKS = {
  shrine: { name: 'Wayfarer Sakura Sanctuary', x: 0, z: 32, radius: 13 },
  sealAltar: { name: 'Ancient Ink Seal Altar', x: 0, z: -34, radius: 10 },
  bossArena: { name: 'Crimson Maple Ruins', x: 0, z: -96, radius: 16.5 },
  bambooGrove: { name: 'Emerald Bamboo Sea', x: 92, z: 22, radius: 16 },
  mountainSummit: { name: 'Golden Ginkgo Summit', x: -96, z: -24, radius: 15 },
  shadowGorge: { name: 'Indigo Wisteria Gorge', x: -78, z: 56, radius: 22.5 },
};

export const BRIDGES = [
  {
    name: 'Ink-Span Bridge',
    x: 0,
    zCenter: getRiverCenterZ(0),
    halfWidth: 3.4,
    halfLength: 11.2,
    archHeight: 2.35,
  },
  {
    name: 'Emerald Crossing Bridge',
    x: 74,
    zCenter: getRiverCenterZ(74),
    halfWidth: 3.1,
    halfLength: 11.2,
    archHeight: 2.15,
  },
  {
    name: 'Wisteria Span Bridge',
    x: -68,
    zCenter: getRiverCenterZ(-68),
    halfWidth: 3.1,
    halfLength: 11.2,
    archHeight: 2.15,
  },
];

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
 * Returns normalized blend weights across the 5 colorful biomes at (x, z).
 */
export function getBiomeWeights(x, z) {
  const centers = {
    sakura: { x: 0, z: 32, r: 58 },
    bamboo: { x: 96, z: 22, r: 72 },
    maple: { x: 0, z: -96, r: 76 },
    ginkgo: { x: -96, z: -26, r: 72 },
    wisteria: { x: -80, z: 62, r: 68 },
  };
  const weights = {};
  let sum = 0;
  for (const [key, c] of Object.entries(centers)) {
    const d = Math.hypot(x - c.x, z - c.z);
    const w = Math.exp(-(d * d) / (2 * c.r * c.r));
    weights[key] = w;
    sum += w;
  }
  if (sum < 0.0001) {
    weights.sakura = 1;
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
 * Pure ground height (excluding bridge decks) for the expanded 420x420 multi-biome terrain.
 */
export function getGroundOnlyHeight(x, z) {
  const dShrine = Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z);
  const dAltar = Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z);
  const dBoss = Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z);
  const dBamboo = Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z);
  const dSummit = Math.hypot(x - WORLD_LANDMARKS.mountainSummit.x, z - WORLD_LANDMARKS.mountainSummit.z);
  const dGorge = Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z);

  const flatMask =
    smoothstep(13, 25, dShrine) *
    smoothstep(9.5, 17, dAltar) *
    smoothstep(21, 34, dBoss) *
    smoothstep(21, 34, dBamboo) *
    smoothstep(20, 34, dSummit) *
    smoothstep(26.5, 42, dGorge);

  // Rolling terraced hills & valley undulation
  let h =
    (Math.sin(x * 0.032) * Math.cos(z * 0.034) * 2.1 +
      Math.sin((x + z) * 0.02) * 1.35 +
      Math.cos(x * 0.065 - z * 0.045) * 0.55) *
    flatMask;

  // Golden Ginkgo & Pine Summit terraced alpine elevation (-96, -24) — flat 20m plateau
  const summitLift = (1 - smoothstep(20, 50, dSummit)) * 8.6;
  // Gentle stepped eastern approach ramp toward the summit
  const dRamp = Math.hypot(x - (-60), z - (-4));
  const rampLift = (1 - smoothstep(8, 30, dRamp)) * 3.8;
  h += Math.max(summitLift, rampLift);

  // Elevated terraced northern approach to Crimson Maple Ruins — flat 21m plateau
  const dMapleTerrace = Math.hypot(x - 0, z - (-96));
  h += (1 - smoothstep(21, 48, dMapleTerrace)) * 2.2;

  // Indigo Wisteria Gorge sculpted perimeter rim strictly outside 29.5m (with open NE entry path)
  if (dGorge > 29.5 && dGorge < 64) {
    const ang = Math.atan2(
      z - WORLD_LANDMARKS.shadowGorge.z,
      x - WORLD_LANDMARKS.shadowGorge.x
    );
    let dAng = ang - (-0.35);
    while (dAng > Math.PI) dAng -= Math.PI * 2;
    while (dAng < -Math.PI) dAng += Math.PI * 2;
    const entryOpen = smoothstep(0.42, 0.95, Math.abs(dAng));
    const rimRing = smoothstep(29.5, 40, dGorge) * (1 - smoothstep(48, 64, dGorge));
    h += rimRing * entryOpen * 5.6;
  }

  // Enforce a 100% flat, spacious dry combat basin (radius 26.5m) centered on Kageyama's arena
  if (dGorge < 38) {
    const gorgeFloorBlend = smoothstep(26.5, 38.0, dGorge);
    h = THREE.MathUtils.lerp(0.25, h, gorgeFloorBlend);
  }

  // Perimeter Shan Shui rising cliffs near world edges
  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > 165) {
    h += smoothstep(165, 208, edgeDist) * 22.0;
  }

  // Carve winding river channel
  const riverZ = getRiverCenterZ(x);
  const dRiver = Math.abs(z - riverZ);
  if (dRiver < RIVER_HALF_WIDTH + 5.5) {
    const carve = 1 - smoothstep(RIVER_HALF_WIDTH - 1.5, RIVER_HALF_WIDTH + 5.5, dRiver);
    h = THREE.MathUtils.lerp(h, -2.4, carve);
  }

  return h;
}

export function getTerrainHeight(x, z) {
  const bridgeY = sampleBridgeHeight(x, z);
  if (bridgeY !== null) return bridgeY;
  return getGroundOnlyHeight(x, z);
}

export function resolveWorldCollision(pos, radius = 0.55) {
  pos.x = THREE.MathUtils.clamp(pos.x, -WORLD_BOUND + radius, WORLD_BOUND - radius);
  pos.z = THREE.MathUtils.clamp(pos.z, -WORLD_BOUND + radius, WORLD_BOUND - radius);

  // Walkable arched bridges
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    if (
      Math.abs(pos.z - b.zCenter) <= b.halfLength - 0.25 &&
      Math.abs(pos.x - b.x) <= b.halfWidth + 1.5
    ) {
      const innerHalf = b.halfWidth - radius - 0.12;
      pos.x = THREE.MathUtils.clamp(pos.x, b.x - innerHalf, b.x + innerHalf);
      pos.y = getTerrainHeight(pos.x, pos.z);
      return;
    }
  }

  // Keep player out of deep river water when not on a bridge
  const riverZ = getRiverCenterZ(pos.x);
  const dz = pos.z - riverZ;
  const minBankDist = RIVER_HALF_WIDTH - 0.35 + radius;
  if (Math.abs(dz) < minBankDist) {
    pos.z = riverZ + (dz >= 0 ? minBankDist : -minBankDist);
  }

  pos.y = getTerrainHeight(pos.x, pos.z);
}

function createBossRingTexture(accentHex = '#c9262e') {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Stone courtyard wash disc
  const grad = ctx.createRadialGradient(half, half, 40, half, half, half - 14);
  grad.addColorStop(0, 'rgba(240, 234, 222, 0.72)');
  grad.addColorStop(0.74, 'rgba(205, 198, 185, 0.62)');
  grad.addColorStop(1, 'rgba(180, 174, 162, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(half, half, half - 10, 0, Math.PI * 2);
  ctx.fill();

  // Hand-brushed Ensō ink battle ring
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

    this.rainMaterial = null;
    this.rainGeometry = null;
    this.rainPoints = null;
    this.totalRainCount = 1600;
    this.waterMaterial = null;

    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this.targetPhase3 = 0;
    this.phase3Blend = 0;

    // Live blended biome atmosphere state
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
    this._buildRiverWater();
    this._buildArchedBridges();
    this._buildWayfarerSanctuary();
    this._buildSealAltar();
    this._buildBlacksmithNPC();
    this._buildTreasureChests();
    this._buildRegionalLandmarks();
    this._buildFiveBiomeForests();
    this._buildEmeraldSunbeams();
    this._buildWisteriaArchesAndWisps();
    this._buildWindFoliage();
    this._buildWaterfalls();
    this._buildPerimeterMountainsAndClouds();
    this._buildAmbientPetals();
    this._buildRain();

    syncInkOutlineFog(this.scene);
    this.scene.add(this.group);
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
    this.scene.fog = new THREE.FogExp2(this._curFog.getHex(), 0.0046);

    // Rich Unity/UE4-style daylight Hemisphere + Directional Sun + Shadow Frustum
    this.hemiLight = new THREE.HemisphereLight(0xfff4ea, 0x88a47c, 1.35);
    this.group.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffdfa8, 1.85);
    this.keyLight.position.set(-28, 52, -32);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 180;
    const d = 44;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.00035;
    this.keyLight.shadow.normalBias = 0.03;
    this.group.add(this.keyLight);
    this.group.add(this.keyLight.target);

    // Stylized Painted Sky Dome Gradient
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
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(390, 28, 18), skyMat);
    this.group.add(this.skyDome);
  }

  _buildTerrainMesh() {
    const segs = 168;
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colSakura = new THREE.Color(0xdbd2be);    // Sunlit cream gravel & moss
    const colBamboo = new THREE.Color(0x527d58);    // Deep mossy jade earth
    const colMaple = new THREE.Color(0x9c5646);     // Autumn crimson-leaf forest floor
    const colGinkgo = new THREE.Color(0x8c8770);    // Alpine golden-slate meadow
    const colWisteria = new THREE.Color(0x565470);  // Twilight wet indigo gorge stone

    const colRoad = new THREE.Color(0x88847c);      // Flagstone / stone path
    const colMossBank = new THREE.Color(0x4b6e56);  // Riverbank moss
    const colCliffRock = new THREE.Color(0x4a4d58); // Steep cliff stone
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getGroundOnlyHeight(x, z);
      pos.setY(i, y);

      const hx = getGroundOnlyHeight(x + 1.8, z) - y;
      const hz = getGroundOnlyHeight(x, z + 1.8) - y;
      const slope = Math.hypot(hx, hz) / 1.8;

      // Smooth 5-biome terrain ground color blending
      const w = getBiomeWeights(x, z);
      tmp.setRGB(
        colSakura.r * w.sakura +
          colBamboo.r * w.bamboo +
          colMaple.r * w.maple +
          colGinkgo.r * w.ginkgo +
          colWisteria.r * w.wisteria,
        colSakura.g * w.sakura +
          colBamboo.g * w.bamboo +
          colMaple.g * w.maple +
          colGinkgo.g * w.ginkgo +
          colWisteria.g * w.wisteria,
        colSakura.b * w.sakura +
          colBamboo.b * w.bamboo +
          colMaple.b * w.maple +
          colGinkgo.b * w.ginkgo +
          colWisteria.b * w.wisteria
      );

      // Subtle grass/moss patches near Wayfarer Shrine courtyard edge
      const dShrine = Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z);
      if (dShrine > 13 && dShrine < 36) {
        tmp.lerp(colBamboo, 0.25);
      }

      // Main stone pilgrimage roads connecting Sanctuary -> Bridges -> All 4 Biomes
      const onNSRoad = Math.abs(x) < 3.4 && z > -98 && z < 40;
      const onEastRoad = Math.abs(z - 26) < 3.0 && x > -2 && x < 94;
      const onWestRoad = Math.abs(z - 42) < 3.0 && x > -80 && x < 2;
      const onSummitRoad = Math.abs(z + 24) < 3.2 && x > -96 && x < -4;
      if (onNSRoad || onEastRoad || onWestRoad || onSummitRoad) {
        tmp.lerp(colRoad, 0.52);
      }

      // Riverbanks
      const dRiver = Math.abs(z - getRiverCenterZ(x));
      if (dRiver < RIVER_HALF_WIDTH + 6.5) {
        const bankMask = 1 - smoothstep(RIVER_HALF_WIDTH - 0.5, RIVER_HALF_WIDTH + 6.5, dRiver);
        tmp.lerp(colMossBank, bankMask * 0.58);
      }

      // Steep slopes become dark painterly cliff stone
      if (slope > 0.25) {
        tmp.lerp(colCliffRock, smoothstep(0.25, 0.85, slope) * 0.72);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Subtle procedural rice-paper & stone grain map
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const gctx = grainCanvas.getContext('2d');
    gctx.fillStyle = '#faf8f2';
    gctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const gx = Math.random() * 256;
      const gy = Math.random() * 256;
      const len = 6 + Math.random() * 20;
      gctx.strokeStyle = i % 3 === 0 ? 'rgba(30, 34, 42, 0.055)' : 'rgba(130, 122, 108, 0.07)';
      gctx.lineWidth = 0.7 + Math.random() * 0.9;
      gctx.beginPath();
      gctx.moveTo(gx, gy);
      gctx.lineTo(gx + len, gy + (Math.random() - 0.5) * 4);
      gctx.stroke();
    }
    const grainTex = new THREE.CanvasTexture(grainCanvas);
    grainTex.wrapS = THREE.RepeatWrapping;
    grainTex.wrapT = THREE.RepeatWrapping;
    grainTex.repeat.set(42, 42);

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: grainTex,
      roughness: 0.88,
      metalness: 0.03,
    });

    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    this.group.add(terrain);
  }

  _buildRiverWater() {
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, 42, 120, 18);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const localZ = pos.getZ(i);
      pos.setZ(i, localZ + getRiverCenterZ(x));
    }
    geo.computeVertexNormals();

    this.waterMaterial = new THREE.ShaderMaterial({
      vertexShader: waterVert,
      fragmentShader: waterFrag,
      uniforms: {
        uTime: { value: 0 },
        uDeepColor: { value: new THREE.Color(0x1f566e) },
        uShallowColor: { value: new THREE.Color(0x4ca6a8) },
        uFoamColor: { value: new THREE.Color(0xf4f7f5) },
        uFogColor: { value: this._curFog.clone() },
        uFogDensity: { value: 0.0046 },
      },
      transparent: true,
      depthWrite: false,
    });

    const water = new THREE.Mesh(geo, this.waterMaterial);
    water.position.y = -0.68;
    water.renderOrder = 1;
    this.group.add(water);
  }

  _buildArchedBridges() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2c26, roughness: 0.8 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xc22a2e, roughness: 0.55 });
    const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, roughness: 0.4, metalness: 0.55 });

    BRIDGES.forEach((b) => {
      const grp = new THREE.Group();
      const planks = 22;
      const len = b.halfLength * 2;
      const stepZ = len / planks;

      for (let i = 0; i <= planks; i++) {
        const t = i / planks;
        const z = b.zCenter - b.halfLength + i * stepZ;
        const y = Math.sin(t * Math.PI) * b.archHeight;
        const nextY = Math.sin(Math.min(1, t + 1 / planks) * Math.PI) * b.archHeight;
        const pitch = Math.atan2(nextY - y, stepZ);

        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(b.halfWidth * 2, 0.22, stepZ + 0.14),
          woodMat
        );
        plank.position.set(b.x, y - 0.05, z);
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

    // Cream-stone paved sanctuary plaza
    const plazaMat = new THREE.MeshStandardMaterial({ color: 0xe6decb, roughness: 0.85 });
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 12.2, 0.26, 36), plazaMat);
    plaza.position.y = 0.12;
    plaza.receiveShadow = true;
    g.add(plaza);

    // Iconic Crimson Torii Gate facing north toward Ink-Span Bridge
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc9262e, roughness: 0.5 });
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x1b1e26, roughness: 0.72 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xefb948, roughness: 0.35, metalness: 0.6 });

    const torii = new THREE.Group();
    torii.position.set(0, 0, -9.2);
    [-3.1, 3.1].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 6.2, 12), crimsonMat);
      col.position.set(px, 3.1, 0);
      col.castShadow = true;
      torii.add(col);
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

    // Tiered Crimson & Obsidian Wayfarer Pagoda Shrine behind the player
    const pagoda = new THREE.Group();
    pagoda.position.set(0, 0, 7.6);
    const base = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.1, 4.4), new THREE.MeshStandardMaterial({ color: 0x62666e, roughness: 0.9 }));
    base.position.y = 0.55;
    base.castShadow = true;
    base.receiveShadow = true;
    pagoda.add(base);

    const hall = new THREE.Mesh(new THREE.BoxGeometry(4.0, 2.8, 3.4), crimsonMat);
    hall.position.y = 2.5;
    hall.castShadow = true;
    pagoda.add(hall);

    [0, 1, 2].forEach((tier) => {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(4.2 - tier * 0.95, 1.25, 4),
        darkRoofMat
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 4.35 + tier * 1.55;
      roof.castShadow = true;
      pagoda.add(roof);
    });
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.4, 8), goldMat);
    spire.position.y = 8.4;
    pagoda.add(spire);
    g.add(pagoda);

    // Flickering Amber Stone Lanterns casting warm light pools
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
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.75, 6), stoneMat);
      shaft.position.y = 0.88;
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

      if (idx < 2) {
        const pt = new THREE.PointLight(0xffaa44, 5.2, 18, 1.6);
        pt.position.set(sx + lx, sy + 2.3, sz + lz);
        this.group.add(pt);
        this.lanternLights.push({ light: pt, phase: idx * 1.9 });
      }
    });

    // Emerald mossy boulders around the sanctuary rim
    const mossRockMat = new THREE.MeshStandardMaterial({ color: 0x4b7054, roughness: 0.92 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.35;
      const r = 12.2 + (i % 2) * 1.8;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 + (i % 3) * 0.35, 0), mossRockMat);
      rock.scale.set(1.3, 0.65, 1.1);
      rock.position.set(Math.cos(a) * r, 0.35, Math.sin(a) * r);
      rock.castShadow = true;
      rock.receiveShadow = true;
      g.add(rock);
    }

    // Wind-animated crimson silk banners flanking north gate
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

    const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.6, 0.38, 8), stoneMat);
    dais.position.y = 0.19;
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

    // Anvil + glowing forge brazier
    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.56, 0.44), inkMat);
    anvil.position.set(0.85, 0.28, 0.3);
    anvil.castShadow = true;
    const forge = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.62, 8), inkMat);
    forge.position.set(-0.95, 0.31, 0.2);
    const coal = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), emberMat);
    coal.scale.set(1, 0.45, 1);
    coal.position.set(-0.95, 0.64, 0.2);
    g.add(anvil, forge, coal);

    // Blacksmith stickman silhouette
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
      root.position.set(def.x, y, def.z);

      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.58, 0.72), chestMat);
      base.position.y = 0.29;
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

    // 1. Boss Arena Engraved Calligraphy Rings for all 4 Regional Bosses
    const rings = [
      { lm: WORLD_LANDMARKS.bossArena, color: '#d92a24' },
      { lm: WORLD_LANDMARKS.bambooGrove, color: '#2ea65a' },
      { lm: WORLD_LANDMARKS.mountainSummit, color: '#e6b835' },
      { lm: WORLD_LANDMARKS.shadowGorge, color: '#8658e8' },
    ];
    rings.forEach(({ lm, color }) => {
      const tex = createBossRingTexture(color);
      const disc = new THREE.Mesh(
        new THREE.PlaneGeometry(lm.radius * 2.1, lm.radius * 2.1),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(lm.x, getGroundOnlyHeight(lm.x, lm.z) + 0.06, lm.z);
      this.group.add(disc);
    });

    // 2. Crimson Maple Ruins weathered stone pillars & warm glowing braziers (North, strictly outside 16.5m arena)
    const mr = WORLD_LANDMARKS.bossArena;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.25;
      const px = mr.x + Math.cos(a) * 20.2;
      const pz = mr.z + Math.sin(a) * 20.2;
      const py = getGroundOnlyHeight(px, pz);
      const h = i % 2 === 0 ? 5.2 : 3.4;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, h, 8), stoneMat);
      pillar.position.set(px, py + h * 0.5 - 0.12, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      this.group.add(pillar);

      if (i % 2 === 0) {
        const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), emberMat);
        bowl.position.set(px, py + h + 0.1, pz);
        this.group.add(bowl);
      }
    }

    // 3. Stone Stairways climbing cleanly up to the rim of Golden Ginkgo Summit (-56, -3 -> -77, -15)
    for (let s = 0; s < 13; s++) {
      const t = s / 12;
      const sx = THREE.MathUtils.lerp(-56, -77, t);
      const sz = THREE.MathUtils.lerp(-3, -15, t);
      const sy = getGroundOnlyHeight(sx, sz);
      const step = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.34, 1.3), stoneMat);
      step.position.set(sx, sy + 0.04, sz);
      step.rotation.y = Math.atan2(-21, -12);
      step.receiveShadow = true;
      this.group.add(step);
    }
  }

  /**
   * Sculpted Multi-Branch Instanced Trees across all 5 vibrant biomes:
   * Sakura (Pink), Crimson Maple (Scarlet/Orange), Golden Ginkgo (Yellow),
   * Evergreen Pine (Deep Pine), Emerald Bamboo (Jade multi-segment stalks + leafy canopies),
   * and Indigo Wisteria (Lavender hanging blossoms).
   */
  _buildFiveBiomeForests() {
    const trunkData = [];
    const branchData = [];
    const canopyClusters = []; // { x, y, z, sx, sy, sz, colorHex }
    const pineTiers = [];      // { x, y, z, r, h, colorHex }

    const isClearForTree = (x, z) => {
      if (Math.hypot(x, z - 32) < 16.0) return false;       // Shrine
      if (Math.hypot(x, z + 34) < 17.5) return false;       // Seal Altar (Sovereign Arena)
      if (Math.hypot(x, z + 96) < 23.0) return false;       // Maple Ruins (Kurogane Arena)
      if (Math.hypot(x - 92, z - 22) < 23.0) return false;  // Bamboo Arena (Lady Vermilion)
      if (Math.hypot(x + 96, z + 24) < 22.0) return false;  // Summit Arena (Master Zenkō)
      if (Math.hypot(x + 78, z - 56) < 29.5) return false;  // Gorge Arena (Kageyama — wide 28m+ perimeter)
      if (Math.abs(x) < 5.0 && z > -100 && z < 44) return false; // Main road
      if (Math.abs(z - 26) < 4.5 && x > 0 && x < 94) return false;
      if (Math.abs(z - 42) < 4.8 && x > -80 && x < 0) return false;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH + 3.2) return false;
      return true;
    };

    const addBroadleafTree = (x, z, palette, scale = 1.0) => {
      const y = getGroundOnlyHeight(x, z);
      const h = (4.2 + Math.random() * 2.2) * scale;
      const leanX = (Math.random() - 0.5) * 0.16;
      const leanZ = (Math.random() - 0.5) * 0.16;
      trunkData.push({ x, y, z, h, leanX, leanZ, r: 0.28 * scale });

      // 3 sculpted upper limbs branching outward
      for (let b = 0; b < 3; b++) {
        const ba = (b / 3) * Math.PI * 2 + Math.random() * 0.7;
        const bx = x + Math.cos(ba) * 0.9 * scale;
        const bz = z + Math.sin(ba) * 0.9 * scale;
        const by = y + h * 0.76;
        branchData.push({ x: bx, y: by, z: bz, len: 2.1 * scale, yaw: ba, tilt: 0.65 });

        // Layered organic leaf puffs crowning each branch
        const puffCount = 2;
        for (let p = 0; p < puffCount; p++) {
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
      // Central crown canopy puff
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
      const h = (5.4 + Math.random() * 2.5) * scale;
      trunkData.push({ x, y, z, h: h * 0.72, leanX: 0, leanZ: 0, r: 0.24 * scale });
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

    // 1. Sakura Sanctuary Trees (Center — vibrant pink cherry blossoms)
    const sakuraColors = [0xff9ec4, 0xffb8d4, 0xff7eb3, 0xffe0ec];
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2 + Math.random() * 0.3;
      const rad = 16.5 + Math.random() * 38;
      const x = Math.cos(ang) * rad;
      const z = 32 + Math.sin(ang) * rad;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, sakuraColors, 0.95 + Math.random() * 0.45);
    }

    // 2. Crimson Maple Ruins Forest (North — fiery scarlet, vermilion & burnt-orange maples)
    const mapleColors = [0xd92a24, 0xe84824, 0xf26b26, 0xb81c20, 0xff9436];
    for (let i = 0; i < 42; i++) {
      const x = (Math.random() - 0.5) * 145;
      const z = -42 - Math.random() * 115;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, mapleColors, 1.0 + Math.random() * 0.5);
    }

    // 3. Golden Ginkgo & Evergreen Pine Summit (South-West & West Cliffs)
    const ginkgoColors = [0xf5be28, 0xffd645, 0xe59c1c, 0xffe678];
    for (let i = 0; i < 46; i++) {
      const x = -42 - Math.random() * 118;
      const z = -88 + Math.random() * 100;
      if (!isClearForTree(x, z)) continue;
      if (i % 2 === 0) addBroadleafTree(x, z, ginkgoColors, 0.95 + Math.random() * 0.45);
      else addPineTree(x, z, 1.0 + Math.random() * 0.5);
    }

    // 4. Indigo Wisteria Gorge Trees (West/South-West — deep twilight purple/lavender blossoms)
    const wisteriaColors = [0x9262f5, 0xb28aff, 0x7344d8, 0xd4baff];
    for (let i = 0; i < 34; i++) {
      const x = -34 - Math.random() * 116;
      const z = 22 + Math.random() * 108;
      if (isClearForTree(x, z)) addBroadleafTree(x, z, wisteriaColors, 0.95 + Math.random() * 0.45);
    }

    // 5. Emerald Bamboo Sea (East — towering multi-segment emerald/jade bamboo stalks + leafy canopies)
    const bambooStalkMat = new THREE.MeshStandardMaterial({ color: 0x267542, roughness: 0.52 });
    const bambooLeafColors = [0x2ea652, 0x3dc462, 0x1e803e, 0x56d474];
    const bambooPositions = [];
    for (let i = 0; i < 110; i++) {
      const x = 36 + Math.random() * 124;
      const z = -54 + Math.random() * 144;
      if (isClearForTree(x, z)) {
        bambooPositions.push({ x, z, h: 9.0 + Math.random() * 6.5 });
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
      dummy.position.set(bp.x, y - 0.1, bp.z);
      dummy.rotation.set((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.1);
      dummy.scale.set(1, bp.h, 1);
      dummy.updateMatrix();
      bambooMesh.setMatrixAt(idx, dummy.matrix);
      colTmp.setHex(idx % 3 === 0 ? 0x1f6838 : idx % 3 === 1 ? 0x2f8c4c : 0x389c52);
      bambooMesh.setColorAt(idx, colTmp);

      // Leafy emerald upper bamboo canopy cluster
      if (idx % 2 === 0) {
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

    // Instanced Sculpted Bark Trunks
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x332824, roughness: 0.9 });
    const trunkGeo = new THREE.CylinderGeometry(0.55, 1.0, 1, 7);
    trunkGeo.translate(0, 0.5, 0);
    const trunkMesh = new THREE.InstancedMesh(trunkGeo, barkMat, trunkData.length);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    trunkData.forEach((t, i) => {
      dummy.position.set(t.x, t.y - 0.15, t.z);
      dummy.rotation.set(t.leanX, i * 0.9, t.leanZ);
      dummy.scale.set(t.r, t.h, t.r);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(i, dummy.matrix);
    });
    trunkMesh.instanceMatrix.needsUpdate = true;
    this.group.add(trunkMesh);

    // Instanced Sculpted Branches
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

    // Instanced Vibrant Layered Foliage Canopies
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

    // Instanced Evergreen Pine Tiers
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
    // Translucent golden sunbeam shafts filtering through the Emerald Bamboo Sea
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff0b2,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const spots = [
      { x: 64, z: 18 },
      { x: 82, z: 32 },
      { x: 102, z: 8 },
      { x: 78, z: -8 },
      { x: 96, z: 38 },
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
    // Hanging lavender-purple wisteria garlands + perimeter gorge rocks & lanterns strictly outside 28m
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x343248, roughness: 0.9 });
    const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x2a283c, roughness: 0.88 });
    const deadwoodMat = new THREE.MeshStandardMaterial({ color: 0x25202e, roughness: 0.92 });
    const wisteriaMat = new THREE.MeshBasicMaterial({ color: 0xb788ff });
    const lanternCoreMat = new THREE.MeshBasicMaterial({ color: 0xcaa4ff });
    const gx = WORLD_LANDMARKS.shadowGorge.x;
    const gz = WORLD_LANDMARKS.shadowGorge.z;

    // Grand Wisteria Rock Arch framing the NE entry corridor strictly outside the 28m perimeter
    const archX = gx + 28.5;
    const archZ = gz - 11.0; // distance = 30.55m from (-78, 56)
    const archYaw = Math.atan2(archX - gx, archZ - gz); // Local X tangent -> both pillars at 31.9m!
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

    // Anchored vertical rock buttress footings so neither leg floats over undulating approach slopes
    [-9.2, 9.2].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 2.0, 5.2, 7), rockMat);
      leg.position.set(lx, -0.6, 0);
      leg.castShadow = true;
      leg.receiveShadow = true;
      archGroup.add(leg);
    });

    // Draped lavender wisteria blossom chains hanging cleanly beneath the arch span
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

    // Perimeter Gorge Boulders, Deadwood Trees & Violet Stone Lanterns strictly outside 29m..36m
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      // Keep the NE entry corridor (-0.75..0.05 rad) wide open for clean arrival
      let dAng = ang - (-0.35);
      while (dAng > Math.PI) dAng -= Math.PI * 2;
      while (dAng < -Math.PI) dAng += Math.PI * 2;
      if (Math.abs(dAng) < 0.42) continue;

      const rad = 30.2 + (i % 3) * 2.4;
      const rx = gx + Math.cos(ang) * rad;
      const rz = gz + Math.sin(ang) * rad;
      const ry = getGroundOnlyHeight(rx, rz);

      const boulder = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.7 + (i % 3) * 0.55, 0),
        rockMat
      );
      boulder.scale.set(1.25, 0.85 + (i % 2) * 0.35, 1.15);
      boulder.position.set(rx, ry + 0.55, rz);
      boulder.rotation.set(i * 0.3, i * 0.9, 0);
      boulder.castShadow = true;
      boulder.receiveShadow = true;
      this.group.add(boulder);

      if (i % 3 === 0) {
        // Twisted wisteria deadwood pillar with hanging blossoms snapped cleanly to terrain
        const tx = gx + Math.cos(ang + 0.14) * (rad + 2.2);
        const tz = gz + Math.sin(ang + 0.14) * (rad + 2.2);
        const ty = getGroundOnlyHeight(tx, tz);
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.44, 5.4, 6), deadwoodMat);
        trunk.position.set(tx, ty + 2.5, tz);
        trunk.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.16;
        trunk.castShadow = true;
        this.group.add(trunk);

        const drape = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.6, 6), wisteriaMat);
        drape.rotation.x = Math.PI;
        drape.position.set(tx, ty + 4.4, tz);
        this.group.add(drape);
      }
    }

    // 6 Gorge Stone Lanterns encircling Kageyama's basin at r = 28.8m, base snapped to terrain
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.25;
      const lx = gx + Math.cos(ang) * 28.8;
      const lz = gz + Math.sin(ang) * 28.8;
      const ly = getGroundOnlyHeight(lx, lz);
      const l = new THREE.Group();
      l.position.set(lx, ly, lz);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.9, 6), darkStoneMat);
      shaft.position.y = 0.9;
      shaft.castShadow = true;
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.42), lanternCoreMat);
      core.position.y = 2.05;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.76, 0.48, 6), darkStoneMat);
      roof.position.y = 2.5;
      l.add(shaft, core, roof);
      this.group.add(l);
    }

    // Glowing cyan/gold shrine wisps & fireflies across Sakura Sanctuary & Wisteria Gorge
    const wispCount = 64;
    const pos = new Float32Array(wispCount * 3);
    const cols = new Float32Array(wispCount * 3);
    this._fireflySeeds = [];
    const cGold = new THREE.Color(0xffd978);
    const cCyan = new THREE.Color(0x78f0ff);

    for (let i = 0; i < wispCount; i++) {
      const inGorge = i >= 34;
      const cx = inGorge ? gx : WORLD_LANDMARKS.shrine.x;
      const cz = inGorge ? gz : WORLD_LANDMARKS.shrine.z;
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.5 + Math.random() * 18;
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
    const count = 1350;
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
      const isReed = placed < 620;
      const x = (Math.random() - 0.5) * 320;
      let z;
      if (isReed) {
        const side = Math.random() < 0.5 ? -1 : 1;
        z = getRiverCenterZ(x) + side * (RIVER_HALF_WIDTH + 0.6 + Math.random() * 6.0);
      } else {
        z = (Math.random() - 0.5) * 300;
      }

      if (Math.hypot(x, z - 32) < 13.0) continue;
      if (Math.hypot(x, z + 34) < 12.0) continue;
      if (Math.hypot(x, z + 96) < 20.5) continue;
      if (Math.hypot(x - 92, z - 22) < 20.5) continue;
      if (Math.hypot(x + 96, z + 24) < 19.5) continue;
      if (Math.hypot(x + 78, z - 56) < 26.0) continue;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH - 0.2) continue;

      const y = getGroundOnlyHeight(x, z);
      dummy.position.set(x, y - 0.05, z);
      dummy.rotation.set(0, Math.random() * Math.PI * 2, 0);
      const hScale = isReed ? 0.95 + Math.random() * 1.2 : 0.5 + Math.random() * 0.8;
      dummy.scale.set(0.85 + Math.random() * 0.5, hScale, 0.85 + Math.random() * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(placed, dummy.matrix);

      // Biome-colored lush grass & reeds!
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
      { x: -108, z: -42, w: 6.5, h: 18, rotY: 0.45 },
      { x: -124, z: -8, w: 8.5, h: 22, rotY: 1.15 },
    ];
    falls.forEach((f) => {
      const y = getGroundOnlyHeight(f.x, f.z);
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(f.w, f.h), wfMat);
      sheet.position.set(f.x, y + f.h * 0.42, f.z);
      sheet.rotation.y = f.rotY;
      this.group.add(sheet);

      // Turquoise-jade plunge pool at waterfall base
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
      pool.position.set(f.x, Math.max(-1.6, y + 0.16), f.z);
      this.group.add(pool);
    });
  }

  _buildPerimeterMountainsAndClouds() {
    // Distant painted mountain silhouettes encircling the 420x420 horizon
    const peakMat = new THREE.MeshStandardMaterial({
      color: 0x62738a,
      roughness: 0.95,
      flatShading: true,
    });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = 205 + (i % 3) * 18;
      const h = 42 + (i % 4) * 18;
      const w = 36 + (i % 3) * 14;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(w, h, 5), peakMat);
      cone.position.set(Math.cos(a) * r, h * 0.38 - 4, Math.sin(a) * r);
      cone.rotation.y = i * 0.7;
      this.group.add(cone);
    }

    // Stylized drifting painted clouds across the high sky
    this.clouds = [];
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xfff8ee,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    for (let i = 0; i < 16; i++) {
      const cGroup = new THREE.Group();
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(7 + p * 2.5, 10, 8),
          cloudMat
        );
        puff.scale.set(2.4, 0.55, 1.3);
        puff.position.set((p - 1) * 9.5, (p === 1 ? 1.8 : 0), (p - 1) * 2.5);
        cGroup.add(puff);
      }
      const bx = (Math.random() - 0.5) * 340;
      const by = 68 + Math.random() * 28;
      const bz = (Math.random() - 0.5) * 340;
      cGroup.position.set(bx, by, bz);
      this.group.add(cGroup);
      this.clouds.push({ group: cGroup, speed: 1.6 + Math.random() * 1.8 });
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

    // Blend dominant petal/leaf color for the current biome
    const dominant = getBiomeAt(fx, fz);
    const tPetal = new THREE.Color(BIOME_PALETTES[dominant].petalHex);

    // Boss Phase 2 & Phase 3 dramatic sky shifts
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
    this.scene.fog.density = THREE.MathUtils.lerp(0.0046, 0.0095, Math.max(this.phase2Blend, this.phase3Blend));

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

    const fx = focusPos ? focusPos.x : 0;
    const fz = focusPos ? focusPos.z : 32;

    this._updateBiomeAtmosphere(dt, fx, fz);

    if (this.skyDome) {
      this.skyDome.position.set(fx, 0, fz);
    }
    if (this.rainPoints) {
      this.rainPoints.position.set(fx, 0, fz);
      // Rain intensifies in Maple Ruins / Wisteria Gorge / Boss Phase 2+
      const inRainyZone = fz < -30 || fx < -40 || this.phase2Blend > 0.1;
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

    // Dynamically center directional sunlight shadow frustum around player everywhere on the 420x420 map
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
      ll.light.intensity = 4.8 + Math.sin(elapsedTime * 7.2 + ll.phase) * 0.8;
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
        if (c.group.position.x > 210) c.group.position.x = -210;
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
