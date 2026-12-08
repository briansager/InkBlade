import * as THREE from 'three';
import { getBiomeAt, FACTION_STRONGHOLDS, getRiverCenterZ } from './OpenWorld.js';

/**
 * InkBlade — Milestone 25: Dynamic Day/Night Cycle & Pooled GPU Biome Weather Atmosphere
 * --------------------------------------------------------------------------------------
 * Smoothly blends Morning Mist -> Sunlit Noon -> Amber Dusk -> Moonlit Night
 * (plus Crimson Eclipse during Sovereign / Heavenly Demon Phase 2-3), with manual
 * Time-of-Day control from Pause Menu & Photo Mode, and 260 pooled GPU weather particles
 * dynamically tuned to Sakura petals, Bamboo mist, Maple leaves, Ginkgo snow, or Ash embers.
 */

export const TIME_PRESETS = {
  auto: { id: 'auto', label: 'AUTO CYCLE', t: null },
  morning: { id: 'morning', label: 'MORNING MIST', t: 0.08 },
  noon: { id: 'noon', label: 'SUNLIT NOON', t: 0.3 },
  dusk: { id: 'dusk', label: 'AMBER DUSK', t: 0.6 },
  night: { id: 'night', label: 'MOONLIT NIGHT', t: 0.86 },
};

const KEYFRAMES = [
  {
    t: 0.0, // Bright Sunlit Morning
    skyTop: new THREE.Color(0x64a2dc),
    skyHor: new THREE.Color(0xfae2cc),
    fogTint: new THREE.Color(0xf2e4d6),
    sunColor: new THREE.Color(0xffe4b8),
    sunIntensity: 2.38,
    hemiIntensity: 1.48,
    ambientIntensity: 0.82,
    fogMult: 1.05,
    lanternBoost: 1.0,
    sunDir: new THREE.Vector3(0.68, 0.44, -0.58).normalize(),
    isNight: 0.08,
  },
  {
    t: 0.28, // Golden Sunlit Noon
    skyTop: new THREE.Color(0x58a0e6),
    skyHor: new THREE.Color(0xf4f6ee),
    fogTint: new THREE.Color(0xedf2ea),
    sunColor: new THREE.Color(0xfff6dc),
    sunIntensity: 2.65,
    hemiIntensity: 1.62,
    ambientIntensity: 0.88,
    fogMult: 0.86,
    lanternBoost: 0.72,
    sunDir: new THREE.Vector3(-0.34, 0.76, -0.56).normalize(),
    isNight: 0.0,
  },
  {
    t: 0.58, // Amber Dusk
    skyTop: new THREE.Color(0x463d76),
    skyHor: new THREE.Color(0xf8a46c),
    fogTint: new THREE.Color(0xe4aa8a),
    sunColor: new THREE.Color(0xffac6c),
    sunIntensity: 1.98,
    hemiIntensity: 1.28,
    ambientIntensity: 0.78,
    fogMult: 1.12,
    lanternBoost: 1.45,
    sunDir: new THREE.Vector3(-0.82, 0.28, 0.5).normalize(),
    isNight: 0.28,
  },
  {
    t: 0.84, // Bright Moonlit Night (clear terrain & road readability!)
    skyTop: new THREE.Color(0x14203c),
    skyHor: new THREE.Color(0x3a4f78),
    fogTint: new THREE.Color(0x2f4062),
    sunColor: new THREE.Color(0xc4dcff),
    sunIntensity: 1.32,
    hemiIntensity: 0.94,
    ambientIntensity: 0.74,
    fogMult: 1.15,
    lanternBoost: 2.15,
    sunDir: new THREE.Vector3(0.42, 0.62, 0.66).normalize(),
    isNight: 1.0,
  },
];

const BIOME_WEATHER = {
  sakura: { color: 0xffb2d2, vy: -0.75, drift: 1.25, size: 0.34 },
  bamboo: { color: 0xc2f5dc, vy: -2.2, drift: 0.65, size: 0.26 },
  maple: { color: 0xf05828, vy: -1.1, drift: 1.65, size: 0.38 },
  ginkgo: { color: 0xf4f8ff, vy: -1.35, drift: 1.05, size: 0.32 }, // Alpine Summit Snow Flurries
  wisteria: { color: 0xc688ff, vy: 0.65, drift: 0.85, size: 0.34 }, // Rising Wisteria Wisps
  demonAsh: { color: 0xc258ff, vy: 1.25, drift: 1.15, size: 0.38 }, // Rising Violet Obsidian Embers
};

export class AtmosphereSystem {
  constructor(scene) {
    this.scene = scene;
    this.mode = 'auto'; // 'auto' | 'morning' | 'noon' | 'dusk' | 'night'
    this.timeOfDay = 0.28; // Start in bright sunlit Golden Noon!
    this.cycleDurationSec = 420; // Full 7-minute serene Day/Night cycle
    this.isNightFactor = 0;

    this._skyTop = new THREE.Color();
    this._skyHor = new THREE.Color();
    this._fogCol = new THREE.Color();
    this._sunCol = new THREE.Color();
    this._sunDir = new THREE.Vector3();
    this._weatherCol = new THREE.Color(0xffb2d2);

    this._buildWeatherParticles();
    this._buildGroundMist();
  }

  setMode(mode) {
    if (!TIME_PRESETS[mode]) return;
    this.mode = mode;
    if (TIME_PRESETS[mode].t !== null) {
      this.timeOfDay = TIME_PRESETS[mode].t;
    }
  }

  setTimeOfDay(t01) {
    this.mode = 'manual';
    this.timeOfDay = ((t01 % 1) + 1) % 1;
  }

  getTimeLabel() {
    if (this.timeOfDay < 0.2) return 'MORNING MIST';
    if (this.timeOfDay < 0.48) return 'SUNLIT NOON';
    if (this.timeOfDay < 0.72) return 'AMBER DUSK';
    return 'MOONLIT NIGHT';
  }

  _buildWeatherParticles() {
    const count = 260;
    this._wCount = count;
    const positions = new Float32Array(count * 3);
    this._wSeeds = [];
    for (let i = 0; i < count; i++) {
      const ox = (Math.random() - 0.5) * 58;
      const oy = Math.random() * 20;
      const oz = (Math.random() - 0.5) * 58;
      positions[i * 3] = ox;
      positions[i * 3 + 1] = oy;
      positions[i * 3 + 2] = oz;
      this._wSeeds.push({
        ox,
        oy,
        oz,
        phase: Math.random() * Math.PI * 2,
        spd: 0.75 + Math.random() * 0.65,
      });
    }
    this._wGeo = new THREE.BufferGeometry();
    this._wGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this._wMat = new THREE.PointsMaterial({
      color: 0xffb2d2,
      size: 0.34,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this._wPoints = new THREE.Points(this._wGeo, this._wMat);
    this._wPoints.frustumCulled = false;
    this.scene.add(this._wPoints);
  }

  _buildGroundMist() {
    // Soft procedural radial mist texture for low-lying bamboo & riverbank ground mist
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    g.addColorStop(0, 'rgba(232, 240, 236, 0.34)');
    g.addColorStop(0.5, 'rgba(220, 232, 228, 0.14)');
    g.addColorStop(1, 'rgba(220, 232, 228, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const mistTex = new THREE.CanvasTexture(c);

    const count = 44;
    this._mistCount = count;
    const positions = new Float32Array(count * 3);
    this._mistSeeds = [];
    for (let i = 0; i < count; i++) {
      const ox = (Math.random() - 0.5) * 68;
      const oy = 0.55 + Math.random() * 1.65;
      const oz = (Math.random() - 0.5) * 68;
      positions[i * 3] = ox;
      positions[i * 3 + 1] = oy;
      positions[i * 3 + 2] = oz;
      this._mistSeeds.push({ ox, oy, oz, phase: Math.random() * Math.PI * 2, spd: 0.45 + Math.random() * 0.55 });
    }
    this._mistGeo = new THREE.BufferGeometry();
    this._mistGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this._mistMat = new THREE.PointsMaterial({
      map: mistTex,
      color: 0xe6efe9,
      size: 10.5,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this._mistPoints = new THREE.Points(this._mistGeo, this._mistMat);
    this._mistPoints.frustumCulled = false;
    this.scene.add(this._mistPoints);
  }

  _sampleKeyframe(t) {
    const wrapped = ((t % 1) + 1) % 1;
    let a = KEYFRAMES[KEYFRAMES.length - 1];
    let b = KEYFRAMES[0];
    let span = 1.0 - a.t + b.t;
    let local = wrapped >= a.t ? wrapped - a.t : 1.0 - a.t + wrapped;

    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (wrapped >= KEYFRAMES[i].t && wrapped <= KEYFRAMES[i + 1].t) {
        a = KEYFRAMES[i];
        b = KEYFRAMES[i + 1];
        span = b.t - a.t;
        local = wrapped - a.t;
        break;
      }
    }
    const u = Math.max(0, Math.min(1, local / Math.max(0.001, span)));
    const s = u * u * (3 - 2 * u);

    this._skyTop.copy(a.skyTop).lerp(b.skyTop, s);
    this._skyHor.copy(a.skyHor).lerp(b.skyHor, s);
    this._fogCol.copy(a.fogTint).lerp(b.fogTint, s);
    this._sunCol.copy(a.sunColor).lerp(b.sunColor, s);
    this._sunDir.copy(a.sunDir).lerp(b.sunDir, s).normalize();
    return {
      sunIntensity: THREE.MathUtils.lerp(a.sunIntensity, b.sunIntensity, s),
      hemiIntensity: THREE.MathUtils.lerp(a.hemiIntensity, b.hemiIntensity, s),
      ambientIntensity: THREE.MathUtils.lerp(a.ambientIntensity, b.ambientIntensity, s),
      fogMult: THREE.MathUtils.lerp(a.fogMult, b.fogMult, s),
      lanternBoost: THREE.MathUtils.lerp(a.lanternBoost, b.lanternBoost, s),
      isNight: THREE.MathUtils.lerp(a.isNight, b.isNight, s),
    };
  }

  update(dt, elapsedTime, { world, playerPos, player }) {
    if (this.mode === 'auto') {
      this.timeOfDay = (this.timeOfDay + dt / this.cycleDurationSec) % 1.0;
    }

    const k = this._sampleKeyframe(this.timeOfDay);
    this.isNightFactor = k.isNight;

    // Blend Day/Night lighting cleanly with OpenWorld's biome & Crimson Eclipse Boss Phases!
    if (world) {
      const eclipse = Math.max(world.phase2Blend || 0, world.phase3Blend || 0);
      const todWeight = Math.max(0.15, (1 - eclipse * 0.85) * 0.72);

      if (world.scene.fog) {
        world.scene.fog.color.lerp(this._fogCol, todWeight);
        world.scene.background.copy(world.scene.fog.color);
        world.scene.fog.density *= k.fogMult;
      }
      if (world.skyUniforms) {
        world.skyUniforms.uTopColor.value.lerp(this._skyTop, todWeight);
        world.skyUniforms.uHorizonColor.value.lerp(this._skyHor, todWeight);
        world.skyUniforms.uSunColor.value.lerp(this._sunCol, todWeight);
        world.skyUniforms.uSunDir.value.copy(this._sunDir);
      }
      if (world.keyLight) {
        world.keyLight.color.lerp(this._sunCol, todWeight);
        world.keyLight.intensity = THREE.MathUtils.lerp(k.sunIntensity, 1.45, eclipse);
      }
      if (world.hemiLight) {
        world.hemiLight.intensity = THREE.MathUtils.lerp(k.hemiIntensity, 1.05, eclipse);
      }
      if (world.ambientLight) {
        world.ambientLight.intensity = THREE.MathUtils.lerp(k.ambientIntensity, 0.72, eclipse);
      }
      if (world.lanternLights) {
        for (let i = 0; i < world.lanternLights.length; i++) {
          const ll = world.lanternLights[i];
          ll.light.intensity *= k.lanternBoost;
        }
      }
      if (world.waterMaterial && world.scene.fog) {
        world.waterMaterial.uniforms.uFogColor.value.copy(world.scene.fog.color);
      }
    }

    // Subtle Qi meridian & eye glow boost at Night!
    if (player && player.meridianMat && k.isNight > 0.25) {
      player.meridianMat.opacity = Math.max(player.meridianMat.opacity || 0.2, 0.25 + k.isNight * 0.35);
    }

    // Update 260 Pooled GPU Biome Weather Particles around playerPos
    if (this._wGeo && playerPos) {
      const fx = playerPos.x;
      const fy = playerPos.y;
      const fz = playerPos.z;
      const demonSh = FACTION_STRONGHOLDS[0];
      const nearDemon = Math.hypot(fx - demonSh.x, fz - demonSh.z) < 260;
      const wKey = nearDemon ? 'demonAsh' : getBiomeAt(fx, fz);
      const wCfg = BIOME_WEATHER[wKey] || BIOME_WEATHER.sakura;

      this._weatherCol.setHex(wCfg.color);
      this._wMat.color.lerp(this._weatherCol, Math.min(1, dt * 2.5));
      this._wMat.size = THREE.MathUtils.lerp(this._wMat.size, wCfg.size, Math.min(1, dt * 3));

      const attr = this._wGeo.attributes.position;
      for (let i = 0; i < this._wCount; i++) {
        const s = this._wSeeds[i];
        s.ox += (Math.sin(elapsedTime * 0.9 + s.phase) * wCfg.drift) * dt;
        s.oy += wCfg.vy * s.spd * dt;
        s.oz += (Math.cos(elapsedTime * 0.8 + s.phase) * wCfg.drift * 0.7) * dt;
        if (s.oy < -1.0) s.oy = 19.0;
        if (s.oy > 20.0) s.oy = 0.2;
        if (s.ox > 29) s.ox = -29;
        if (s.ox < -29) s.ox = 29;
        if (s.oz > 29) s.oz = -29;
        if (s.oz < -29) s.oz = 29;
        attr.setXYZ(i, fx + s.ox, fy + s.oy, fz + s.oz);
      }
      attr.needsUpdate = true;

      // Update low-lying bamboo & riverbank ground mist wisps
      if (this._mistGeo && this._mistMat) {
        const distRiver = Math.abs(fz - getRiverCenterZ(fx));
        const mistTarget =
          wKey === 'bamboo'
            ? 0.34
            : distRiver < 48
              ? 0.36
              : k.isNight > 0.3
                ? 0.26
                : 0.16;
        this._mistMat.opacity = THREE.MathUtils.lerp(this._mistMat.opacity, mistTarget, Math.min(1, dt * 1.8));
        this._mistMat.color.lerp(this._fogCol, Math.min(1, dt * 1.5));

        const mAttr = this._mistGeo.attributes.position;
        for (let i = 0; i < this._mistCount; i++) {
          const ms = this._mistSeeds[i];
          ms.ox += Math.sin(elapsedTime * 0.25 + ms.phase) * ms.spd * dt;
          ms.oz += Math.cos(elapsedTime * 0.2 + ms.phase) * ms.spd * 0.65 * dt;
          if (ms.ox > 34) ms.ox = -34;
          if (ms.ox < -34) ms.ox = 34;
          if (ms.oz > 34) ms.oz = -34;
          if (ms.oz < -34) ms.oz = 34;
          mAttr.setXYZ(i, fx + ms.ox, fy + ms.oy + Math.sin(elapsedTime * 0.4 + ms.phase) * 0.22, fz + ms.oz);
        }
        mAttr.needsUpdate = true;
      }
    }
  }
}
