import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';
import waterVert from '../shaders/water.vert.glsl?raw';
import waterFrag from '../shaders/water.frag.glsl?raw';
import { applyInkOutline, syncInkOutlineFog } from '../vfx/InkStyle.js';
import { TREASURE_CHESTS } from '../progression/Inventory.js';

export const WORLD_SIZE = 260;
export const WORLD_BOUND = 108;
export const RIVER_HALF_WIDTH = 7.2;
export const BLACKSMITH_POS = { x: 4.8, z: 19.5 };
export const SEAL_ALTAR_POS = { x: 0, z: -24 };

export function getRiverCenterZ(x) {
  return -12 + Math.sin(x * 0.045) * 9.0;
}

export const WORLD_LANDMARKS = {
  shrine: { name: 'Wayfarer Shrine', x: 0, z: 22, radius: 11 },
  sealAltar: { name: 'Ancient Ink Seal Altar', x: 0, z: -24, radius: 10 },
  bossArena: { name: 'Misty Courtyard Ruins', x: 0, z: -48, radius: 14.5 },
  mountainSummit: { name: 'Shan Shui Mountain Summit', x: -52, z: -12, radius: 13.5 },
  bambooGrove: { name: 'Autumn Bamboo Crossing', x: 50, z: 14, radius: 14.5 },
  shadowGorge: { name: 'Shadow River Gorge', x: -42, z: 28, radius: 14 },
};

export const BRIDGES = [
  {
    name: 'Ink-Span Bridge',
    x: 0,
    zCenter: getRiverCenterZ(0),
    halfWidth: 3.1,
    halfLength: 9.8,
    archHeight: 2.15,
  },
  {
    name: 'Autumn Crossing Bridge',
    x: 46,
    zCenter: getRiverCenterZ(46),
    halfWidth: 2.8,
    halfLength: 9.8,
    archHeight: 1.95,
  },
];

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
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
 * Pure ground height (excluding bridge decks) used for terrain mesh generation & riverbanks.
 */
export function getGroundOnlyHeight(x, z) {
  // Flatten Central Wayfarer Shrine, Seal Altar & all 4 Regional Boss Landmarks
  const dShrine = Math.hypot(x - WORLD_LANDMARKS.shrine.x, z - WORLD_LANDMARKS.shrine.z);
  const dAltar = Math.hypot(x - SEAL_ALTAR_POS.x, z - SEAL_ALTAR_POS.z);
  const dBoss = Math.hypot(x - WORLD_LANDMARKS.bossArena.x, z - WORLD_LANDMARKS.bossArena.z);
  const dBamboo = Math.hypot(x - WORLD_LANDMARKS.bambooGrove.x, z - WORLD_LANDMARKS.bambooGrove.z);
  const dGorge = Math.hypot(x - WORLD_LANDMARKS.shadowGorge.x, z - WORLD_LANDMARKS.shadowGorge.z);
  const flatMask =
    smoothstep(9.5, 19, dShrine) *
    smoothstep(6.5, 13, dAltar) *
    smoothstep(14.5, 24, dBoss) *
    smoothstep(13.5, 22, dBamboo) *
    smoothstep(13.0, 21, dGorge);

  // Subtle rolling ink-wash valley undulation
  let h =
    (Math.sin(x * 0.055) * Math.cos(z * 0.055) * 1.15 +
      Math.sin((x + z) * 0.032) * 0.85) *
    flatMask;

  // West Elevated Mountain Trail & Summit Plateau (-52, -12)
  const dSummit = Math.hypot(x - (-52), z - (-12));
  const summitLift = (1 - smoothstep(10, 32, dSummit)) * 6.8;
  // Walkable gentle south-east ramp leading up toward the summit
  const dRamp = Math.hypot(x - (-34), z - 6);
  const rampLift = (1 - smoothstep(6, 22, dRamp)) * 2.8;
  h += Math.max(summitLift, rampLift);

  // Perimeter rising Shan Shui cliff walls near edges
  const edgeDist = Math.max(Math.abs(x), Math.abs(z));
  if (edgeDist > 92) {
    h += smoothstep(92, 128, edgeDist) * 14.0;
  }

  // Carve flowing river channel
  const riverZ = getRiverCenterZ(x);
  const dRiver = Math.abs(z - riverZ);
  if (dRiver < RIVER_HALF_WIDTH + 4.5) {
    const carve = 1 - smoothstep(RIVER_HALF_WIDTH - 1.5, RIVER_HALF_WIDTH + 4.5, dRiver);
    h = THREE.MathUtils.lerp(h, -2.25, carve);
  }

  return h;
}

/**
 * Returns exact walkable height at (x, z), seamlessly supporting arched bridges & mountain ramps.
 */
export function getTerrainHeight(x, z) {
  const bridgeY = sampleBridgeHeight(x, z);
  if (bridgeY !== null) return bridgeY;
  return getGroundOnlyHeight(x, z);
}

/**
 * Enforces solid world bounds, bridge railings, and riverbank boundaries.
 */
export function resolveWorldCollision(pos, radius = 0.55) {
  // Outer world boundary
  pos.x = THREE.MathUtils.clamp(pos.x, -WORLD_BOUND + radius, WORLD_BOUND - radius);
  pos.z = THREE.MathUtils.clamp(pos.z, -WORLD_BOUND + radius, WORLD_BOUND - radius);

  // Check if crossing a bridge
  for (let i = 0; i < BRIDGES.length; i++) {
    const b = BRIDGES[i];
    if (
      Math.abs(zClampCheck(pos.z, b.zCenter, b.halfLength - 0.25)) === 0 &&
      Math.abs(pos.x - b.x) <= b.halfWidth + 1.4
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

function zClampCheck(z, center, halfLen) {
  return Math.abs(z - center) <= halfLen ? 0 : 1;
}

function createBossRingTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const baseGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, '#ebe6dc');
  baseGrad.addColorStop(0.7, '#dfd9cc');
  baseGrad.addColorStop(1, '#cfc8b9');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Bold hand-brushed black ink Ensō combat ring
  for (let pass = 0; pass < 3; pass++) {
    ctx.strokeStyle = pass === 0 ? 'rgba(14, 16, 22, 0.86)' : 'rgba(18, 20, 26, 0.32)';
    ctx.lineWidth = pass === 0 ? 12 : 4 + pass * 3;
    ctx.beginPath();
    ctx.arc(cx + (pass - 1) * 2, cy + (pass - 1) * 1.5, 462 - pass * 4, 0.08, Math.PI * 1.94);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(206, 42, 48, 0.52)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 444, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(16, 18, 24, 0.52)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createMistTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 6; i++) {
    const cx = size * (0.3 + ((i * 29) % 40) / 100);
    const cy = size * (0.3 + ((i * 47) % 40) / 100);
    const r = size * (0.28 + (i % 3) * 0.08);
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, 'rgba(248, 245, 238, 0.34)');
    g.addColorStop(0.6, 'rgba(235, 230, 220, 0.14)');
    g.addColorStop(1, 'rgba(235, 230, 220, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class OpenWorld {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.lanternCores = [];
    this.bambooStalks = [];
    this.mistPlanes = [];
    this.chests = [];
    this.leafMesh = null;
    this.leafData = [];
    this.totalLeafCount = 110;
    this._leafDummy = new THREE.Object3D();

    this.rainMaterial = null;
    this.rainGeometry = null;
    this.rainPoints = null;
    this.totalRainCount = 2200;
    this.waterMaterial = null;

    // Phase 1 (Bright Rice-Paper Parchment) -> Phase 2 (Crimson Ink Dusk)
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._fogColorP1 = new THREE.Color(0xe6e1d6);
    this._fogColorP2 = new THREE.Color(0xd9b5ac);
    this._sunColorP1 = new THREE.Color(0xd43832);
    this._sunColorP2 = new THREE.Color(0xa6161c);
    this._keyColorP1 = new THREE.Color(0xfffaf0);
    this._keyColorP2 = new THREE.Color(0xffd2c4);
    this._hemiSkyP1 = new THREE.Color(0xfffcf5);
    this._hemiSkyP2 = new THREE.Color(0xf2c5ba);
    this._fogColorP3 = new THREE.Color(0x28141a);
    this._sunColorP3 = new THREE.Color(0xffb838);
    this._keyColorP3 = new THREE.Color(0xff9c66);
    this._hemiSkyP3 = new THREE.Color(0x4a2028);
    this.targetPhase3 = 0;
    this.phase3Blend = 0;

    this._setupAtmosphere();
    this._buildTerrainMesh();
    this._buildRiverWater();
    this._buildArchedBridges();
    this._buildWayfarerShrine();
    this._buildSealAltar();
    this._buildBlacksmithNPC();
    this._buildTreasureChests();
    this._buildBossCourtyard();
    this._buildMountainSummit();
    this._buildBambooGroves();
    this._buildShadowGorge();
    this._buildPerimeterPeaks();
    this._buildWindFoliage();
    this._buildWaterfalls();
    this._buildArchitecturalPolish();
    this._buildGroundMist();
    this._buildMapleLeaves();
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

  _buildSealAltar() {
    const g = new THREE.Group();
    const y = getGroundOnlyHeight(SEAL_ALTAR_POS.x, SEAL_ALTAR_POS.z);
    g.position.set(SEAL_ALTAR_POS.x, y, SEAL_ALTAR_POS.z);

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.72, metalness: 0.15 });
    const runeMat = new THREE.MeshBasicMaterial({ color: 0x5c6472 });

    // Octagonal ceremonial dais
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.25, 0.36, 8), stoneMat);
    dais.position.y = 0.18;
    dais.receiveShadow = true;
    g.add(dais);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.06, 8, 32), runeMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.y = 0.38;
    g.add(ring);

    // Pedestal & floating Unwritten Scroll tablet
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 1.15, 6), stoneMat);
    ped.position.y = 0.92;
    ped.castShadow = true;
    g.add(ped);

    const scrollGroup = new THREE.Group();
    scrollGroup.position.set(0, 2.05, 0);
    const scrollBody = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.05, 0.08), stoneMat);
    const scrollBorder = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 24), runeMat);
    scrollGroup.add(scrollBody, scrollBorder);
    g.add(scrollGroup);

    // Vertical golden-crimson beacon when all 4 regional seals are broken
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0xffb838,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.68, 16, 12, 1, true), beaconMat);
    beacon.position.y = 8.4;
    beacon.visible = false;
    g.add(beacon);

    applyInkOutline(g, { thickness: 0.03 });
    this.group.add(g);
    this.sealAltar = { group: g, scrollGroup, runeMat, beacon, beaconMat, unlocked: false };
  }

  setQuality(mode) {
    const isPerf = mode === 'performance';
    if (this.rainGeometry) {
      this.rainGeometry.setDrawRange(0, isPerf ? 900 : this.totalRainCount);
    }
    if (this.leafMesh) {
      this.leafMesh.count = isPerf ? 44 : this.totalLeafCount;
    }
    this.keyLight.castShadow = !isPerf;
  }

  reset() {
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    // Phase 3 Sovereign Gold & Crimson Eclipse palette
    this._fogColorP3 = new THREE.Color(0x28141a);
    this._sunColorP3 = new THREE.Color(0xffb838);
    this._keyColorP3 = new THREE.Color(0xff9c66);
    this._hemiSkyP3 = new THREE.Color(0x4a2028);
    this.targetPhase3 = 0;
    this.phase3Blend = 0;

    this._applyPhaseAtmosphere(0, 0);
  }

  _setupAtmosphere() {
    this.scene.background = this._fogColorP1.clone();
    this.scene.fog = new THREE.FogExp2(0xe6e1d6, 0.0082);

    this.hemiLight = new THREE.HemisphereLight(0xfffcf5, 0xc7bfb0, 1.4);
    this.group.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfffaf0, 1.45);
    this.keyLight.position.set(-22, 42, -26);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 140;
    const d = 32;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.03;
    this.group.add(this.keyLight);
    this.group.add(this.keyLight.target);

    // Vermilion seal sun disc hanging above the northern Shan Shui horizon
    const sunGeo = new THREE.CircleGeometry(14, 40);
    this.sunMat = new THREE.MeshBasicMaterial({
      color: 0xd43832,
      transparent: true,
      opacity: 0.72,
      fog: false,
    });
    const sun = new THREE.Mesh(sunGeo, this.sunMat);
    sun.position.set(-24, 38, -145);
    sun.lookAt(0, 4, 0);
    this.group.add(sun);
  }

  _buildTerrainMesh() {
    const segs = 128;
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);

    const colParchment = new THREE.Color(0xe5dfd2);
    const colPath = new THREE.Color(0x6e727c); // Damp dark-slate brushed stone road
    const colBank = new THREE.Color(0x6c7c6e); // Mossy ink-wash riverbanks
    const colMountain = new THREE.Color(0x9c988e);
    const colCliffInk = new THREE.Color(0x3a3e48); // Steep Shan Shui ink rock slopes
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getGroundOnlyHeight(x, z);
      pos.setY(i, y);

      // Compute local slope steepness for sumi-e mountain ink wash
      const hx = getGroundOnlyHeight(x + 1.4, z) - y;
      const hz = getGroundOnlyHeight(x, z + 1.4) - y;
      const slope = Math.hypot(hx, hz) / 1.4;

      tmp.copy(colParchment);

      // Damp dark-slate brushed stone paths connecting Shrine, Bridges & Landmarks
      const onMainPath = Math.abs(x) < 3.0 && z > -50 && z < 28;
      const onEastPath = Math.abs(z - 18) < 2.8 && x > -42 && x < 54;
      if (onMainPath || onEastPath) {
        tmp.lerp(colPath, 0.42);
      }

      // Mossy ink-wash riverbanks & shallow borders
      const dRiver = Math.abs(z - getRiverCenterZ(x));
      if (dRiver < RIVER_HALF_WIDTH + 6.5) {
        const bankMask = 1 - smoothstep(RIVER_HALF_WIDTH - 0.5, RIVER_HALF_WIDTH + 6.5, dRiver);
        tmp.lerp(colBank, bankMask * 0.65);
      }

      if (y > 1.8) {
        tmp.lerp(colMountain, smoothstep(1.8, 7.2, y) * 0.65);
      }
      if (slope > 0.28) {
        tmp.lerp(colCliffInk, smoothstep(0.28, 0.95, slope) * 0.72);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    // Procedural rice-paper fiber grain texture tiled smoothly across the world
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const gctx = grainCanvas.getContext('2d');
    gctx.fillStyle = '#f8f5ee';
    gctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const gx = Math.random() * 256;
      const gy = Math.random() * 256;
      const len = 6 + Math.random() * 22;
      gctx.strokeStyle = i % 3 === 0 ? 'rgba(30, 34, 42, 0.06)' : 'rgba(130, 122, 108, 0.08)';
      gctx.lineWidth = 0.7 + Math.random() * 0.9;
      gctx.beginPath();
      gctx.moveTo(gx, gy);
      gctx.lineTo(gx + len, gy + (Math.random() - 0.5) * 4);
      gctx.stroke();
    }
    const grainTex = new THREE.CanvasTexture(grainCanvas);
    grainTex.wrapS = THREE.RepeatWrapping;
    grainTex.wrapT = THREE.RepeatWrapping;
    grainTex.repeat.set(28, 28);

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: grainTex,
      roughness: 0.9,
      metalness: 0.04,
    });

    const terrain = new THREE.Mesh(geo, mat);
    terrain.receiveShadow = true;
    this.group.add(terrain);
  }

  _buildRiverWater() {
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, 36, 96, 16);
    geo.rotateX(-Math.PI / 2);

    // Follow winding river center along X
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
        uFogColor: { value: this._fogColorP1.clone() },
        uFogDensity: { value: 0.0082 },
      },
      transparent: true,
      depthWrite: false,
    });

    const water = new THREE.Mesh(geo, this.waterMaterial);
    water.position.y = -0.52;
    this.group.add(water);
  }

  _buildArchedBridges() {
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x2a211d,
      roughness: 0.88,
      metalness: 0.05,
    });
    const crimsonRailMat = new THREE.MeshStandardMaterial({
      color: 0xb8242a,
      roughness: 0.65,
      metalness: 0.1,
    });

    BRIDGES.forEach((b) => {
      const bridgeGroup = new THREE.Group();
      const planks = 18;
      const totalLen = b.halfLength * 2;
      const plankLen = totalLen / planks;

      for (let i = 0; i < planks; i++) {
        const t = (i + 0.5) / planks;
        const z = b.zCenter - b.halfLength + t * totalLen;
        const y = Math.sin(t * Math.PI) * b.archHeight;
        const nextT = Math.min(1, (i + 1) / planks);
        const prevT = Math.max(0, i / planks);
        const slope =
          (Math.sin(nextT * Math.PI) - Math.sin(prevT * Math.PI)) *
          b.archHeight /
          plankLen;

        const plank = new THREE.Mesh(
          new THREE.BoxGeometry(b.halfWidth * 2, 0.22, plankLen + 0.08),
          woodMat
        );
        plank.position.set(b.x, y - 0.04, z);
        plank.rotation.x = -Math.atan(slope);
        plank.castShadow = true;
        plank.receiveShadow = true;
        bridgeGroup.add(plank);

        // Vermilion ink railing posts every 3 planks
        if (i % 3 === 0 || i === planks - 1) {
          [-1, 1].forEach((side) => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.15, 0.16), crimsonRailMat);
            post.position.set(b.x + side * (b.halfWidth - 0.12), y + 0.55, z);
            post.castShadow = true;
            bridgeGroup.add(post);

            const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), woodMat);
            cap.position.set(b.x + side * (b.halfWidth - 0.12), y + 1.16, z);
            bridgeGroup.add(cap);
          });
        }
      }

      // Continuous curved side handrails
      [-1, 1].forEach((side) => {
        for (let i = 0; i < planks; i++) {
          const t0 = i / planks;
          const t1 = (i + 1) / planks;
          const z0 = b.zCenter - b.halfLength + t0 * totalLen;
          const z1 = b.zCenter - b.halfLength + t1 * totalLen;
          const y0 = Math.sin(t0 * Math.PI) * b.archHeight + 0.92;
          const y1 = Math.sin(t1 * Math.PI) * b.archHeight + 0.92;

          const rail = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 0.1, Math.hypot(z1 - z0, y1 - y0) + 0.04),
            crimsonRailMat
          );
          rail.position.set(b.x + side * (b.halfWidth - 0.12), (y0 + y1) * 0.5, (z0 + z1) * 0.5);
          rail.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
          bridgeGroup.add(rail);
        }
      });

      applyInkOutline(bridgeGroup, { thickness: 0.022 });
      this.group.add(bridgeGroup);
    });
  }

  _addCrimsonLantern(x, z) {
    const y = getGroundOnlyHeight(x, z);
    const inkMat = new THREE.MeshStandardMaterial({
      color: 0x14171e,
      roughness: 0.88,
      metalness: 0.06,
    });

    const lantern = new THREE.Group();
    lantern.position.set(x, y, z);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.3, 6), inkMat);
    base.position.y = 0.15;
    base.castShadow = true;
    lantern.add(base);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 1.5, 6), inkMat);
    shaft.position.y = 1.05;
    shaft.castShadow = true;
    lantern.add(shaft);

    const coreMat = new THREE.MeshBasicMaterial({ color: 0xe63a32 });
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.52, 8), coreMat);
    core.position.y = 2.08;
    core.userData.skipInkOutline = true;
    lantern.add(core);
    this.lanternCores.push({ material: coreMat, phase: (x + z) * 0.27 });

    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.36, 6), inkMat);
    roof.position.y = 2.52;
    roof.castShadow = true;
    lantern.add(roof);

    applyInkOutline(lantern, { thickness: 0.02 });
    this.group.add(lantern);
  }

  _addMapleTree(x, z, scale = 1) {
    const y = getGroundOnlyHeight(x, z);
    const tree = new THREE.Group();
    tree.position.set(x, y, z);
    tree.scale.setScalar(scale);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x18171c, roughness: 0.92 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xc92a32, roughness: 0.85 });

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 3.2, 7), trunkMat);
    trunk.position.y = 1.6;
    trunk.rotation.z = 0.08;
    trunk.castShadow = true;
    tree.add(trunk);

    const clusters = [
      [0.15, 3.6, 0, 1.55],
      [-0.85, 3.1, 0.4, 1.15],
      [0.95, 3.2, -0.35, 1.2],
    ];
    clusters.forEach(([cx, cy, cz, r]) => {
      const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), canopyMat);
      foliage.position.set(cx, cy, cz);
      foliage.scale.set(1.25, 0.68, 1.15);
      foliage.castShadow = true;
      tree.add(foliage);
    });

    applyInkOutline(tree, { thickness: 0.025 });
    this.group.add(tree);
  }

  _buildWayfarerShrine() {
    const { x, z } = WORLD_LANDMARKS.shrine;
    const inkMat = new THREE.MeshStandardMaterial({ color: 0x161920, roughness: 0.88 });
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc2282e, roughness: 0.72 });

    // Small raised stone shrine pavilion to the west of spawn
    const shrine = new THREE.Group();
    shrine.position.set(x - 6.5, 0, z + 3.5);
    shrine.rotation.y = 0.45;

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 2.6), inkMat);
    plinth.position.y = 0.22;
    shrine.add(plinth);

    [
      [-1.3, -0.9],
      [1.3, -0.9],
      [-1.3, 0.9],
      [1.3, 0.9],
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 8), crimsonMat);
      p.position.set(px, 1.7, pz);
      p.castShadow = true;
      shrine.add(p);
    });

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.35, 4), inkMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 3.55;
    roof.castShadow = true;
    shrine.add(roof);

    applyInkOutline(shrine, { thickness: 0.022 });
    this.group.add(shrine);

    // Shrine lanterns & crimson maple trees
    this._addCrimsonLantern(x - 4.2, z - 6);
    this._addCrimsonLantern(x + 4.2, z - 6);
    this._addCrimsonLantern(x + 6.5, z + 4);
    this._addMapleTree(x + 8.5, z + 6.5, 1.15);
    this._addMapleTree(x - 9.5, z - 1.5, 0.95);
  }

  _buildBlacksmithNPC() {
    const bx = BLACKSMITH_POS.x;
    const bz = BLACKSMITH_POS.z;
    const by = getGroundOnlyHeight(bx, bz);

    const inkMat = new THREE.MeshStandardMaterial({ color: 0x0c0e14, roughness: 0.9 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdba33b,
      roughness: 0.45,
      metalness: 0.4,
      emissive: 0x4a3208,
      emissiveIntensity: 0.3,
    });

    const npc = new THREE.Group();
    npc.position.set(bx, by, bz);
    npc.rotation.y = -0.65;

    // Stickman Blacksmith silhouette
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.62, 8), inkMat);
    torso.position.y = 1.18;
    torso.castShadow = true;
    const apron = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.56, 0.14), goldMat);
    apron.position.set(0, 0.98, 0.06);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), inkMat);
    head.position.y = 1.66;
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.18, 14), inkMat);
    hat.position.y = 1.82;
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.85, 8), inkMat);
    legL.position.set(-0.11, 0.42, 0);
    const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.85, 8), inkMat);
    legR.position.set(0.11, 0.42, 0);

    // Anvil & glowing forge brazier right beside him
    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 0.42), inkMat);
    anvil.position.set(0.72, 0.26, 0.45);
    anvil.castShadow = true;
    const ember = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xff7b2e })
    );
    ember.position.set(-0.68, 0.58, 0.35);
    ember.userData.skipInkOutline = true;
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.52, 8), inkMat);
    brazier.position.set(-0.68, 0.26, 0.35);

    npc.add(torso, apron, head, hat, legL, legR, anvil, brazier, ember);
    applyInkOutline(npc, { thickness: 0.016 });
    this.group.add(npc);
  }

  _buildTreasureChests() {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.82 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdba33b,
      roughness: 0.35,
      metalness: 0.65,
      emissive: 0x4d3408,
      emissiveIntensity: 0.35,
    });

    for (const def of TREASURE_CHESTS) {
      const cy = getGroundOnlyHeight(def.x, def.z);
      const root = new THREE.Group();
      root.position.set(def.x, cy, def.z);
      root.rotation.y = Math.atan2(-def.x, -def.z);

      // Coffer base
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.56, 0.72), woodMat);
      base.position.y = 0.28;
      base.castShadow = true;
      base.receiveShadow = true;
      root.add(base);

      // Ornate gold bands & front clasp
      [-0.36, 0.36].forEach((ox) => {
        const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.58, 0.75), goldMat);
        band.position.set(ox, 0.28, 0);
        root.add(band);
      });
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.06), goldMat);
      clasp.position.set(0, 0.52, 0.37);
      root.add(clasp);

      // Hinged lid pivot at back edge
      const lidPivot = new THREE.Group();
      lidPivot.position.set(0, 0.56, -0.36);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.2, 0.74), woodMat);
      lid.position.set(0, 0.1, 0.36);
      lid.castShadow = true;
      const lidTrim = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.05, 0.76), goldMat);
      lidTrim.position.set(0, 0.02, 0.36);
      lidPivot.add(lid, lidTrim);
      root.add(lidPivot);

      // Subtle vertical golden ink-mote beacon (visible while unopened)
      const beaconMat = new THREE.MeshBasicMaterial({
        color: 0xe6b23e,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      });
      const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.28, 4.6, 8, 1, true), beaconMat);
      beacon.position.y = 2.5;
      beacon.userData.skipInkOutline = true;
      root.add(beacon);

      applyInkOutline(root, { thickness: 0.018 });
      this.group.add(root);

      this.chests.push({
        def,
        root,
        lidPivot,
        beacon,
        beaconMat,
        opened: false,
        lidAngle: 0,
      });
    }
  }

  syncChestsFromInventory(inventory) {
    for (const c of this.chests) {
      const isOpen = inventory.isChestOpened(c.def.id);
      c.opened = isOpen;
      c.lidAngle = isOpen ? -1.45 : 0;
      c.lidPivot.rotation.x = c.lidAngle;
      c.beacon.visible = !isOpen;
    }
  }

  markChestOpened(chestId) {
    const c = this.chests.find((x) => x.def.id === chestId);
    if (!c) return;
    c.opened = true;
    c.beacon.visible = false;
  }

  getNearestClosedChest(playerPos, maxDist = 3.2) {
    let nearest = null;
    let best = maxDist;
    for (const c of this.chests) {
      if (c.opened) continue;
      const d = Math.hypot(playerPos.x - c.def.x, playerPos.z - c.def.z);
      if (d < best) {
        best = d;
        nearest = c;
      }
    }
    return nearest;
  }

  _buildBossCourtyard() {
    const { x, z, radius } = WORLD_LANDMARKS.bossArena;
    const floorMap = createBossRingTexture();

    const ringMesh = new THREE.Mesh(
      new THREE.CircleGeometry(radius + 0.6, 72),
      new THREE.MeshStandardMaterial({ map: floorMap, roughness: 0.88, metalness: 0.04 })
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.set(x, 0.03, z);
    ringMesh.receiveShadow = true;
    this.group.add(ringMesh);

    // 8 perimeter crimson lanterns around Kurogane's courtyard
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      this._addCrimsonLantern(x + Math.cos(a) * (radius + 1.3), z + Math.sin(a) * (radius + 1.3));
    }

    // Grand Paifang temple gate behind Kurogane
    const gateMat = new THREE.MeshStandardMaterial({ color: 0x14171e, roughness: 0.92 });
    const gate = new THREE.Group();
    gate.position.set(x, 0, z - 19);

    const postGeo = new THREE.CylinderGeometry(0.44, 0.56, 10.6, 10);
    const leftPost = new THREE.Mesh(postGeo, gateMat);
    leftPost.position.set(-5.2, 5.3, 0);
    const rightPost = new THREE.Mesh(postGeo, gateMat);
    rightPost.position.set(5.2, 5.3, 0);
    gate.add(leftPost, rightPost);

    const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.68, 0.8), gateMat);
    lowerBeam.position.set(0, 8.2, 0);
    const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.88, 1.1), gateMat);
    upperBeam.position.set(0, 10.2, 0);
    gate.add(lowerBeam, upperBeam);

    const eaveLeft = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.42, 1.25), gateMat);
    eaveLeft.position.set(-8.7, 10.65, 0);
    eaveLeft.rotation.z = -0.24;
    const eaveRight = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.42, 1.25), gateMat);
    eaveRight.position.set(8.7, 10.65, 0);
    eaveRight.rotation.z = 0.24;
    gate.add(eaveLeft, eaveRight);

    this.group.add(gate);
  }

  _buildMountainSummit() {
    const { x, z } = WORLD_LANDMARKS.mountainSummit;
    const y = getGroundOnlyHeight(x, z);
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc4262c, roughness: 0.72 });
    const inkMat = new THREE.MeshStandardMaterial({ color: 0x14171e, roughness: 0.9 });

    // Torii gate overlooking the river valley
    const torii = new THREE.Group();
    torii.position.set(x, y, z);
    torii.rotation.y = Math.PI * 0.35;

    const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.2, 8), crimsonMat);
    pL.position.set(-2.4, 3.1, 0);
    const pR = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.2, 8), crimsonMat);
    pR.position.set(2.4, 3.1, 0);
    const beam1 = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.38, 0.42), crimsonMat);
    beam1.position.set(0, 5.1, 0);
    const beam2 = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.48, 0.55), inkMat);
    beam2.position.set(0, 6.1, 0);
    torii.add(pL, pR, beam1, beam2);

    applyInkOutline(torii, { thickness: 0.025 });
    this.group.add(torii);

    this._addCrimsonLantern(x + 4.5, z + 3.5);
    this._addMapleTree(x - 5.5, z - 4.2, 1.25);

    // Subtle ink boundary ring at Master Zenkō's summit
    this._addLandmarkRing(x, y + 0.06, z, 11.5, 0x262932);
  }

  _addLandmarkRing(x, y, z, radius, colorHex = 0x181b22) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.22, radius, 56),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.58,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, y, z);
    this.group.add(ring);
  }

  _buildShadowGorge() {
    const { x, z, radius } = WORLD_LANDMARKS.shadowGorge;
    const y = getGroundOnlyHeight(x, z);
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.9 });

    // Subtle ink-cobalt boundary ring for Kageyama's Mirage Gorge
    this._addLandmarkRing(x, y + 0.05, z, radius - 0.5, 0x243456);

    // Standing shadow monoliths around the gorge
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const px = x + Math.cos(a) * (radius + 1.2);
      const pz = z + Math.sin(a) * (radius + 1.2);
      const py = getGroundOnlyHeight(px, pz);
      const h = 4.5 + (i % 3) * 1.8;
      const mono = new THREE.Mesh(new THREE.BoxGeometry(0.95, h, 0.95), pillarMat);
      mono.position.set(px, py + h * 0.5, pz);
      mono.rotation.y = a;
      mono.castShadow = true;
      this.group.add(mono);
      applyInkOutline(mono, { thickness: 0.028 });
    }

    this._addCrimsonLantern(x + 9.5, z - 6);
    this._addCrimsonLantern(x - 9.5, z + 6);
  }

  _buildBambooGroves() {
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.88 });
    const leafMat = new THREE.MeshBasicMaterial({ color: 0x181c24, side: THREE.DoubleSide });

    const groveCenters = [
      [34, 14],
      [48, 22],
      [58, 8],
      [52, -28],
      [32, -32],
      [-22, 24],
      [-26, -34],
      [20, -48],
    ];

    groveCenters.forEach(([gx, gz], gIdx) => {
      for (let s = 0; s < 5; s++) {
        const angle = (s / 5) * Math.PI * 2 + gIdx * 0.7;
        const dist = 1.6 + (s % 3) * 1.9;
        const bx = gx + Math.cos(angle) * dist;
        const bz = gz + Math.sin(angle) * dist;
        const by = getGroundOnlyHeight(bx, bz);
        if (by < -0.2) continue;

        const height = 6.5 + ((gIdx * 3 + s * 2) % 5) * 1.4;
        const pivot = new THREE.Group();
        pivot.position.set(bx, by, bz);

        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, height, 6), bambooMat);
        stalk.position.y = height * 0.5;
        stalk.castShadow = true;
        pivot.add(stalk);

        for (let n = 2; n <= 4; n++) {
          const ny = (n / 4.5) * height;
          for (let l = 0; l < 2; l++) {
            const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.7), leafMat);
            const la = n * 2.1 + l * Math.PI + s;
            leaf.position.set(Math.cos(la) * 0.25, ny + 0.12, Math.sin(la) * 0.25);
            leaf.rotation.set(0.65, la, 0.45);
            pivot.add(leaf);
          }
        }

        this.group.add(pivot);
        this.bambooStalks.push({
          pivot,
          phase: gIdx * 1.1 + s * 0.7,
          baseLeanX: (Math.random() - 0.5) * 0.06,
          baseLeanZ: (Math.random() - 0.5) * 0.06,
        });
      }
    });

    // Extra autumn maple trees & boundary ring for Lady Vermilion's Bamboo Crossing
    this._addLandmarkRing(
      WORLD_LANDMARKS.bambooGrove.x,
      getGroundOnlyHeight(WORLD_LANDMARKS.bambooGrove.x, WORLD_LANDMARKS.bambooGrove.z) + 0.05,
      WORLD_LANDMARKS.bambooGrove.z,
      13.2,
      0xa62028
    );
    this._addMapleTree(42, 6, 1.1);
    this._addMapleTree(55, 18, 1.25);
    this._addMapleTree(40, -28, 1.05);
  }

  _buildPerimeterPeaks() {
    const nearMtnMat = new THREE.MeshStandardMaterial({ color: 0x3b404c, roughness: 0.96 });
    const farMtnMat = new THREE.MeshStandardMaterial({ color: 0x727782, roughness: 0.98 });

    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + 0.08;
      const isFar = i % 2 === 1;
      const dist = isFar ? 132 + (i % 3) * 12 : 114 + (i % 3) * 8;
      const h = isFar ? 44 + (i % 5) * 12 : 28 + (i % 4) * 9;
      const r = isFar ? 24 + (i % 3) * 6 : 16 + (i % 3) * 5;
      const peak = new THREE.Mesh(
        new THREE.ConeGeometry(r, h, 5),
        isFar ? farMtnMat : nearMtnMat
      );
      peak.position.set(Math.cos(a) * dist, h * 0.42, Math.sin(a) * dist);
      peak.rotation.y = i * 0.85;
      this.group.add(peak);
    }
  }

  _buildWindFoliage() {
    // GPU vertex-wave instanced lakeside reeds, tall ink-grass tufts & wild bamboo shoots
    const count = 920;
    const bladeGeo = new THREE.ConeGeometry(0.065, 1.15, 4);
    bladeGeo.translate(0, 0.575, 0);

    this._foliageUniforms = {
      uTime: { value: 0 },
      uWind: { value: 1.0 },
    };

    const mat = new THREE.MeshStandardMaterial({
      color: 0x1b2324,
      roughness: 0.85,
      metalness: 0.05,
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
          float gust = sin(uTime * 2.4 + wp.x * 0.22 + wp.z * 0.18) * 0.24 * uWind;
          transformed.x += gust * bend;
          transformed.z += cos(uTime * 1.9 + wp.z * 0.25) * 0.12 * uWind * bend;`
        );
    };

    const mesh = new THREE.InstancedMesh(bladeGeo, mat, count);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let placed = 0;
    let tries = 0;

    while (placed < count && tries < count * 5) {
      tries += 1;
      const isReed = placed < 460;
      const x = (Math.random() - 0.5) * 185;
      let z;
      if (isReed) {
        const side = Math.random() < 0.5 ? -1 : 1;
        z = getRiverCenterZ(x) + side * (RIVER_HALF_WIDTH + 0.6 + Math.random() * 5.2);
      } else {
        z = (Math.random() - 0.5) * 165;
      }

      // Keep clear of Shrine center, Boss rings & roads
      if (Math.hypot(x, z - 22) < 10.5) continue;
      if (Math.hypot(x, z + 48) < 15.5) continue;
      if (Math.hypot(x - 50, z - 14) < 15.0) continue;
      if (Math.hypot(x + 52, z + 12) < 13.5) continue;
      if (Math.hypot(x + 42, z - 28) < 14.5) continue;
      if (Math.abs(x) < 3.4 && z > -48 && z < 26) continue;
      if (Math.abs(z - getRiverCenterZ(x)) < RIVER_HALF_WIDTH - 0.2) continue;

      const y = getGroundOnlyHeight(x, z);
      dummy.position.set(x, y - 0.05, z);
      dummy.rotation.set(
        (Math.random() - 0.5) * 0.22,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.22
      );
      const hScale = isReed ? 0.9 + Math.random() * 1.15 : 0.55 + Math.random() * 0.85;
      dummy.scale.set(0.85 + Math.random() * 0.5, hScale, 0.85 + Math.random() * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(placed, dummy.matrix);

      color.setHex(isReed ? 0x26352e : placed % 3 === 0 ? 0x161c22 : 0x323b34);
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
          float flow = vUv.y * 5.0 + uTime * 2.2;
          float streaks = sin(vUv.x * 26.0) * 0.5 + 0.5;
          float foam = smoothstep(0.25, 0.85, sin(flow * 4.5 + streaks * 3.0) * 0.5 + 0.5);
          float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          float topBotFade = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
          vec3 col = mix(vec3(0.76, 0.84, 0.88), vec3(0.97, 0.96, 0.92), foam);
          float alpha = edgeFade * topBotFade * (0.48 + foam * 0.38);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const falls = [
      { x: -56, z: -21, w: 5.5, h: 14, rotY: 0.35 },
      { x: -68, z: -3, w: 7.2, h: 18, rotY: 1.1 },
    ];
    falls.forEach((f) => {
      const y = getGroundOnlyHeight(f.x, f.z);
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(f.w, f.h), wfMat);
      sheet.position.set(f.x, y + f.h * 0.42, f.z);
      sheet.rotation.y = f.rotY;
      this.group.add(sheet);

      // Misty splash pool at waterfall base
      const splash = new THREE.Mesh(
        new THREE.CircleGeometry(f.w * 0.72, 20),
        new THREE.MeshBasicMaterial({
          color: 0xf4f2ea,
          transparent: true,
          opacity: 0.42,
          depthWrite: false,
        })
      );
      splash.rotation.x = -Math.PI / 2;
      splash.position.set(f.x, Math.max(-1.6, y + 0.15), f.z);
      this.group.add(splash);
    });
  }

  _buildArchitecturalPolish() {
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x151820, roughness: 0.78 });
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xb8242a, roughness: 0.65 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xffd26a });

    // Tiered curved pagoda crown over Central Wayfarer Shrine
    const shrineY = getGroundOnlyHeight(WORLD_LANDMARKS.shrine.x, WORLD_LANDMARKS.shrine.z);
    const pagoda = new THREE.Group();
    pagoda.position.set(WORLD_LANDMARKS.shrine.x, shrineY, WORLD_LANDMARKS.shrine.z - 5.2);
    [0, 1].forEach((tier) => {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(3.4 - tier * 0.9, 1.15, 4),
        darkRoofMat
      );
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 4.6 + tier * 1.45;
      roof.castShadow = true;
      pagoda.add(roof);
    });
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.1, 1.1, 6), goldMat);
    spire.position.y = 7.1;
    pagoda.add(spire);
    applyInkOutline(pagoda, { thickness: 0.03 });
    this.group.add(pagoda);

    // Wind-animated cloth banners hanging near Shrine & Seal Altar
    this.clothBanners = [];
    const bannerSpots = [
      { x: -4.2, z: 16.5 },
      { x: 4.2, z: 16.5 },
      { x: -3.2, z: -22.5 },
      { x: 3.2, z: -22.5 },
    ];
    bannerSpots.forEach((pt, idx) => {
      const by = getGroundOnlyHeight(pt.x, pt.z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.6, 6), darkRoofMat);
      pole.position.set(pt.x, by + 1.8, pt.z);
      this.group.add(pole);

      const bannerPivot = new THREE.Group();
      bannerPivot.position.set(pt.x, by + 3.4, pt.z);
      const cloth = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1.55, 0.025),
        idx < 2 ? crimsonMat : darkRoofMat
      );
      cloth.position.y = -0.78;
      bannerPivot.add(cloth);
      this.group.add(bannerPivot);
      this.clothBanners.push({ pivot: bannerPivot, phase: idx * 1.3 });
    });

    // Warm flickering amber lantern light pools near Wayfarer Shrine & Seal Altar
    this.lanternLights = [];
    [
      { x: -3.8, z: 20.5 },
      { x: 3.8, z: 20.5 },
      { x: 0, z: -24 },
    ].forEach((lp, idx) => {
      const ly = getGroundOnlyHeight(lp.x, lp.z);
      const light = new THREE.PointLight(0xffa94d, 4.5, 16, 1.6);
      light.position.set(lp.x, ly + 2.4, lp.z);
      this.group.add(light);
      this.lanternLights.push({ light, phase: idx * 2.1 });
    });

    // Floating golden fireflies near Wayfarer Shrine & Seal Altar
    const ffCount = 48;
    const ffPos = new Float32Array(ffCount * 3);
    this._fireflySeeds = [];
    for (let i = 0; i < ffCount; i++) {
      const nearShrine = i < 32;
      const cx = nearShrine ? WORLD_LANDMARKS.shrine.x : SEAL_ALTAR_POS.x;
      const cz = nearShrine ? WORLD_LANDMARKS.shrine.z : SEAL_ALTAR_POS.z;
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.0 + Math.random() * 10.5;
      const bx = cx + Math.cos(ang) * rad;
      const bz = cz + Math.sin(ang) * rad;
      const by = getGroundOnlyHeight(bx, bz) + 0.8 + Math.random() * 2.6;
      ffPos[i * 3] = bx;
      ffPos[i * 3 + 1] = by;
      ffPos[i * 3 + 2] = bz;
      this._fireflySeeds.push({ bx, by, bz, phase: Math.random() * Math.PI * 2, spd: 0.7 + Math.random() * 0.8 });
    }
    this.fireflyGeo = new THREE.BufferGeometry();
    this.fireflyGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
    this.fireflyMat = new THREE.PointsMaterial({
      color: 0xffd978,
      size: 0.24,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.fireflyPoints = new THREE.Points(this.fireflyGeo, this.fireflyMat);
    this.group.add(this.fireflyPoints);
  }

  _buildGroundMist() {
    const mistTex = createMistTexture();
    const mistGeo = new THREE.PlaneGeometry(24, 24);

    const spots = [
      [0, -48],
      [-14, -40],
      [14, -42],
      [0, -12],
      [28, -14],
      [-28, -10],
      [44, 10],
      [0, 16],
    ];

    spots.forEach(([mx, mz], i) => {
      const mat = new THREE.MeshBasicMaterial({
        map: mistTex,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(mistGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      const my = Math.max(0.1, getGroundOnlyHeight(mx, mz)) + 0.35;
      mesh.position.set(mx, my, mz);
      this.group.add(mesh);

      this.mistPlanes.push({
        mesh,
        mat,
        baseX: mx,
        baseZ: mz,
        speed: 0.16 + (i % 4) * 0.04,
        phase: i * 1.37,
      });
    });
  }

  _buildMapleLeaves() {
    const count = this.totalLeafCount;
    const leafGeo = new THREE.PlaneGeometry(0.18, 0.26);
    const leafMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });

    this.leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, count);
    this.leafMesh.frustumCulled = false;

    const leafPalette = [
      new THREE.Color(0xd6242c),
      new THREE.Color(0xe64632),
      new THREE.Color(0xb81a24),
      new THREE.Color(0x181a20),
    ];

    for (let i = 0; i < count; i++) {
      this.leafData.push({
        ox: (Math.random() - 0.5) * 44,
        y: 0.6 + Math.random() * 12,
        oz: (Math.random() - 0.5) * 44,
        vx: 1.5 + Math.random() * 1.3,
        vy: -(0.7 + Math.random() * 0.75),
        vz: 0.55 + Math.random() * 0.85,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        spin: 1.8 + Math.random() * 2.4,
        swayPhase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.65,
      });
      this.leafMesh.setColorAt(i, leafPalette[i % leafPalette.length]);
    }
    this.leafMesh.instanceColor.needsUpdate = true;
    this.group.add(this.leafMesh);
  }

  _buildRain() {
    const count = this.totalRainCount;
    const height = 24;
    const radius = 30;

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
        uSpeed: { value: 21.0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    this.rainPoints = new THREE.Points(this.rainGeometry, this.rainMaterial);
    this.rainPoints.frustumCulled = false;
    this.group.add(this.rainPoints);
  }

  _applyPhaseAtmosphere(b, b3 = 0) {
    this.scene.background.lerpColors(this._fogColorP1, this._fogColorP2, b);
    if (b3 > 0) this.scene.background.lerp(this._fogColorP3, b3);
    this.scene.fog.color.copy(this.scene.background);
    this.scene.fog.density = THREE.MathUtils.lerp(
      THREE.MathUtils.lerp(0.0082, 0.0115, b),
      0.0135,
      b3
    );

    this.sunMat.color.lerpColors(this._sunColorP1, this._sunColorP2, b);
    if (b3 > 0) this.sunMat.color.lerp(this._sunColorP3, b3);
    this.sunMat.opacity = THREE.MathUtils.lerp(0.72, 0.94, Math.max(b, b3));

    this.keyLight.color.lerpColors(this._keyColorP1, this._keyColorP2, b);
    if (b3 > 0) this.keyLight.color.lerp(this._keyColorP3, b3);
    this.hemiLight.color.lerpColors(this._hemiSkyP1, this._hemiSkyP2, b);
    if (b3 > 0) this.hemiLight.color.lerp(this._hemiSkyP3, b3);

    if (this.waterMaterial) {
      this.waterMaterial.uniforms.uFogColor.value.copy(this.scene.fog.color);
      this.waterMaterial.uniforms.uFogDensity.value = this.scene.fog.density;
    }

    syncInkOutlineFog(this.scene);

    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uSpeed.value = THREE.MathUtils.lerp(21.0, 32.0, Math.max(b, b3));
    }
  }

  update(elapsedTime, dt = 1 / 60, focusPos = null) {
    let atmoDirty = false;
    if (Math.abs(this.phase2Blend - this.targetPhase2) > 0.001) {
      this.phase2Blend = THREE.MathUtils.lerp(
        this.phase2Blend,
        this.targetPhase2,
        1 - Math.exp(-2.2 * dt)
      );
      atmoDirty = true;
    }
    if (Math.abs(this.phase3Blend - this.targetPhase3) > 0.001) {
      this.phase3Blend = THREE.MathUtils.lerp(
        this.phase3Blend,
        this.targetPhase3,
        1 - Math.exp(-2.2 * dt)
      );
      atmoDirty = true;
    }
    if (atmoDirty) {
      this._applyPhaseAtmosphere(this.phase2Blend, this.phase3Blend);
    }

    if (this.sealAltar) {
      this.sealAltar.scrollGroup.position.y = 2.05 + Math.sin(elapsedTime * 2.4) * 0.14;
      this.sealAltar.scrollGroup.rotation.y += dt * (this.sealAltar.unlocked ? 1.15 : 0.35);
      if (this.sealAltar.unlocked) {
        this.sealAltar.beaconMat.opacity = 0.24 + 0.14 * Math.sin(elapsedTime * 4.2);
      }
    }

    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uTime.value = elapsedTime;
    }
    if (this.waterMaterial) {
      this.waterMaterial.uniforms.uTime.value = elapsedTime;
    }
    if (this._foliageUniforms) {
      this._foliageUniforms.uTime.value = elapsedTime;
      this._foliageUniforms.uWind.value = 1.0 + this.phase2Blend * 0.85 + this.phase3Blend * 0.6;
    }
    if (this.waterfallUniforms) {
      this.waterfallUniforms.uTime.value = elapsedTime;
    }
    if (this.clothBanners) {
      const wStr = 1 + this.phase2Blend * 0.8;
      for (let i = 0; i < this.clothBanners.length; i++) {
        const cb = this.clothBanners[i];
        cb.pivot.rotation.x = 0.14 + Math.sin(elapsedTime * 2.8 * wStr + cb.phase) * 0.16 * wStr;
        cb.pivot.rotation.z = Math.cos(elapsedTime * 2.1 + cb.phase) * 0.08 * wStr;
      }
    }
    if (this.lanternLights) {
      for (let i = 0; i < this.lanternLights.length; i++) {
        const ll = this.lanternLights[i];
        ll.light.intensity = 4.2 + Math.sin(elapsedTime * 7.2 + ll.phase) * 0.75 + this.phase2Blend * 2.2;
      }
    }
    if (this.fireflyGeo && this._fireflySeeds) {
      const attr = this.fireflyGeo.attributes.position;
      for (let i = 0; i < this._fireflySeeds.length; i++) {
        const s = this._fireflySeeds[i];
        attr.setXYZ(
          i,
          s.bx + Math.sin(elapsedTime * s.spd + s.phase) * 0.85,
          s.by + Math.sin(elapsedTime * (s.spd * 1.4) + s.phase) * 0.45,
          s.bz + Math.cos(elapsedTime * s.spd + s.phase) * 0.85
        );
      }
      attr.needsUpdate = true;
      this.fireflyMat.opacity = 0.55 + Math.max(this.phase2Blend, this.phase3Blend) * 0.42;
    }

    // Center rain & directional shadow frustum around player as they explore the 260x260 world!
    const fx = focusPos ? focusPos.x : 0;
    const fz = focusPos ? focusPos.z : 0;
    if (this.rainPoints) {
      this.rainPoints.position.set(fx, 0, fz);
    }
    this.keyLight.position.set(fx - 22, 42, fz - 26);
    this.keyLight.target.position.set(fx, 0, fz);

    for (let i = 0; i < this.lanternCores.length; i++) {
      const core = this.lanternCores[i];
      const pulse = 0.9 + Math.sin(elapsedTime * 6.4 + core.phase) * 0.1;
      core.material.color.setRGB(
        Math.min(1, 0.92 * pulse),
        Math.min(1, 0.22 * pulse),
        Math.min(1, 0.19 * pulse)
      );
    }

    // Animate treasure chest hinged lids & golden beacons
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

    const windStrength = 1 + this.phase2Blend * 0.75;
    for (let i = 0; i < this.bambooStalks.length; i++) {
      const b = this.bambooStalks[i];
      b.pivot.rotation.z =
        b.baseLeanZ + Math.sin(elapsedTime * 1.8 * windStrength + b.phase) * 0.055 * windStrength;
      b.pivot.rotation.x =
        b.baseLeanX + Math.cos(elapsedTime * 1.4 * windStrength + b.phase) * 0.035 * windStrength;
    }

    for (let i = 0; i < this.mistPlanes.length; i++) {
      const m = this.mistPlanes[i];
      m.mesh.position.x = m.baseX + Math.sin(elapsedTime * m.speed + m.phase) * 3.4;
      m.mesh.position.z = m.baseZ + Math.cos(elapsedTime * m.speed * 0.8 + m.phase) * 2.6;
      m.mesh.rotation.z += dt * 0.025 * (i % 2 === 0 ? 1 : -1);
    }

    if (this.leafMesh) {
      const activeLeaves = this.leafMesh.count;
      const windMult = 1 + this.phase2Blend * 0.55;
      for (let i = 0; i < activeLeaves; i++) {
        const l = this.leafData[i];
        l.ox += (l.vx * windMult + Math.sin(elapsedTime * 2.2 + l.swayPhase) * 0.45) * dt;
        l.y += l.vy * dt;
        l.oz += (l.vz * windMult + Math.cos(elapsedTime * 1.9 + l.swayPhase) * 0.35) * dt;
        l.rx += l.spin * dt;
        l.ry += l.spin * 0.75 * dt;
        l.rz += l.spin * 0.5 * dt;

        if (l.y < 0.1 || l.ox > 22 || l.oz > 22) {
          l.ox = -22 + Math.random() * 34;
          l.y = 7 + Math.random() * 7;
          l.oz = -22 + Math.random() * 34;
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
