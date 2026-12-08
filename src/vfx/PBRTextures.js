import * as THREE from 'three';

/**
 * InkBlade — Procedural Gritty Wuxia PBR Texture Generator (100% Client-Side)
 * ---------------------------------------------------------------------------
 * Generates cached, tileable offscreen-canvas `normalMap` and `roughnessMap`
 * THREE.CanvasTexture pairs from deterministic procedural heightfields so blades,
 * armor, woven robes, weathered citadel stone, aged timber, and damp riverbank
 * boulders have tactile Phantom Blade Zero-style micro-detail with zero assets.
 */

const _cache = new Map();

function hash2D(x, y, seed) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function tileableValueNoise(u, v, period, seed) {
  const x = u * period;
  const y = v * period;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const ix0 = ((x0 % period) + period) % period;
  const iy0 = ((y0 % period) + period) % period;
  const ix1 = (ix0 + 1) % period;
  const iy1 = (iy0 + 1) % period;

  const n00 = hash2D(ix0, iy0, seed);
  const n10 = hash2D(ix1, iy0, seed);
  const n01 = hash2D(ix0, iy1, seed);
  const n11 = hash2D(ix1, iy1, seed);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function fbmTileable(u, v, basePeriod, octaves, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o++) {
    sum += amp * tileableValueNoise(u, v, period, seed + o * 31);
    norm += amp;
    amp *= 0.5;
    period *= 2;
  }
  return sum / norm;
}

/**
 * Convert a float heightfield [0..1] into a tangent-space normalMap and roughnessMap.
 */
function buildMapsFromHeightfield(size, heightFn, roughFn, normalStrength, repeatX = 1, repeatY = 1) {
  const heights = new Float32Array(size * size);
  const roughs = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const idx = y * size + x;
      const h = heightFn(u, v);
      heights[idx] = h;
      roughs[idx] = roughFn(u, v, h);
    }
  }

  // Normal canvas
  const nCanvas = document.createElement('canvas');
  nCanvas.width = size;
  nCanvas.height = size;
  const nCtx = nCanvas.getContext('2d');
  const nImg = nCtx.createImageData(size, size);
  const nData = nImg.data;

  // Roughness canvas (grayscale)
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d');
  const rImg = rCtx.createImageData(size, size);
  const rData = rImg.data;

  const sampleH = (x, y) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heights[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // 3x3 Sobel gradient for crisp tangent-space normals
      const tl = sampleH(x - 1, y - 1);
      const t = sampleH(x, y - 1);
      const tr = sampleH(x + 1, y - 1);
      const l = sampleH(x - 1, y);
      const r = sampleH(x + 1, y);
      const bl = sampleH(x - 1, y + 1);
      const b = sampleH(x, y + 1);
      const br = sampleH(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * normalStrength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * normalStrength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);

      const p = (y * size + x) * 4;
      nData[p] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      nData[p + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      nData[p + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      nData[p + 3] = 255;

      const rv = Math.max(0, Math.min(255, Math.round(roughs[y * size + x] * 255)));
      rData[p] = rv;
      rData[p + 1] = rv;
      rData[p + 2] = rv;
      rData[p + 3] = 255;
    }
  }

  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(nCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeatX, repeatY);
  normalMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = 4;

  return { normalMap, roughnessMap };
}

/**
 * Retrieve a cached procedural PBR texture set:
 * 'steel' | 'leather' | 'fabric' | 'stone' | 'timber' | 'rock'
 */
export function getPbrTextureSet(kind, repeatX = 1, repeatY = 1) {
  const key = `${kind}:${repeatX}x${repeatY}`;
  if (_cache.has(key)) return _cache.get(key);

  let maps;
  if (kind === 'steel') {
    // Fine directional forged-steel brush grain & micro-hamon striations
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const streak = tileableValueNoise(u * 0.25, v * 4.0, 16, 11) * 0.55;
        const fine = tileableValueNoise(u, v * 2.0, 32, 23) * 0.3;
        const forged = fbmTileable(u, v, 8, 3, 37) * 0.15;
        return streak + fine + forged;
      },
      (u, v, h) => 0.18 + (1 - h) * 0.28 + tileableValueNoise(u, v, 16, 41) * 0.12,
      1.35,
      repeatX,
      repeatY
    );
  } else if (kind === 'leather') {
    // Hammered dark leather / lacquered lamellar plate micro-pebble grain
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const pebble = fbmTileable(u, v, 16, 3, 53);
        const crease = Math.abs(Math.sin((u * 6 + pebble * 0.35) * Math.PI)) * 0.2;
        return pebble * 0.8 + crease;
      },
      (u, v, h) => 0.34 + (1 - h) * 0.36,
      1.9,
      repeatX,
      repeatY
    );
  } else if (kind === 'fabric') {
    // Crisp cross-hatched woven linen/silk weave for martial robes & haori
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const warp = Math.sin(u * Math.PI * 32) * 0.5 + 0.5;
        const weft = Math.sin(v * Math.PI * 32) * 0.5 + 0.5;
        const weave = (warp * 0.55 + weft * 0.45) * 0.65;
        const slub = fbmTileable(u, v, 8, 2, 71) * 0.35;
        return weave + slub;
      },
      (u, v, h) => 0.74 + (1 - h) * 0.2,
      1.6,
      repeatX,
      repeatY
    );
  } else if (kind === 'stone') {
    // Weathered ashlar masonry blocks & pitted stone surface for citadels & shrines
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const rows = 4;
        const cols = 2;
        const rowIdx = Math.floor(v * rows);
        const stagger = (rowIdx % 2) * 0.5;
        const fu = (u * cols + stagger) % 1;
        const fv = (v * rows) % 1;
        const mortar = fu < 0.045 || fu > 0.955 || fv < 0.06 || fv > 0.94 ? 0.08 : 1.0;
        const pitting = fbmTileable(u, v, 8, 4, 97);
        return mortar * (0.52 + pitting * 0.48);
      },
      (u, v, h) => 0.58 + (1 - h) * 0.36,
      2.6,
      repeatX,
      repeatY
    );
  } else if (kind === 'timber') {
    // Aged wood-plank grain & board seams for Murim village halls & bamboo hut
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const planks = 6;
        const fp = (u * planks) % 1;
        const seam = fp < 0.04 || fp > 0.96 ? 0.12 : 1.0;
        const grain = fbmTileable(u * 2.0, v * 0.35, 8, 3, 131);
        const ring = Math.sin((u * 14 + grain * 2.2) * Math.PI) * 0.14 + 0.5;
        return seam * (grain * 0.65 + ring * 0.35);
      },
      (u, v, h) => 0.62 + (1 - h) * 0.3,
      2.2,
      repeatX,
      repeatY
    );
  } else {
    // 'rock': damp riverbank & cliff boulder micro-relief with subtle wet specular pockets
    maps = buildMapsFromHeightfield(
      128,
      (u, v) => {
        const macro = fbmTileable(u, v, 4, 4, 173);
        const strata = Math.sin((v * 5 + macro * 1.4) * Math.PI) * 0.18 + 0.5;
        return macro * 0.72 + strata * 0.28;
      },
      (u, v, h) => 0.28 + h * 0.42, // damp darker crevices stay glossier
      2.8,
      repeatX,
      repeatY
    );
  }

  _cache.set(key, maps);
  return maps;
}

/**
 * Generates a soft dark radial contact-shadow decal texture for grounding buildings.
 */
export function getGroundContactShadowTexture() {
  const key = '__contact_shadow__';
  if (_cache.has(key)) return _cache.get(key);

  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.12, size / 2, size / 2, size * 0.48);
  g.addColorStop(0, 'rgba(10, 12, 14, 0.56)');
  g.addColorStop(0.55, 'rgba(10, 12, 14, 0.32)');
  g.addColorStop(1, 'rgba(10, 12, 14, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(c);
  _cache.set(key, tex);
  return tex;
}
