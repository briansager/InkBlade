import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';

export const ARENA_RADIUS = 13.5;

function createCourtyardTextures() {
  const size = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  // Brighter moonlit wet slate stone for crisp fighter contrast
  const baseGrad = cCtx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, '#363f4e');
  baseGrad.addColorStop(0.62, '#272e3a');
  baseGrad.addColorStop(1, '#1a202b');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  // Damp stone base roughness (more reflective for moon & lantern sheen)
  rCtx.fillStyle = '#4a4a4a';
  rCtx.fillRect(0, 0, size, size);

  // Glossy rainwater puddles
  for (let i = 0; i < 46; i++) {
    const angle = (i * 2.39996) % (Math.PI * 2);
    const dist = (0.07 + ((i * 37) % 100) / 118) * (size * 0.44);
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 28 + ((i * 53) % 82);

    const pGrad = rCtx.createRadialGradient(px, py, 2, px, py, pr);
    pGrad.addColorStop(0, '#0e0e0e');
    pGrad.addColorStop(0.65, '#1e1e1e');
    pGrad.addColorStop(1, 'rgba(74, 74, 74, 0)');
    rCtx.fillStyle = pGrad;
    rCtx.beginPath();
    rCtx.arc(px, py, pr, 0, Math.PI * 2);
    rCtx.fill();

    const cPuddle = cCtx.createRadialGradient(px, py, 2, px, py, pr);
    cPuddle.addColorStop(0, 'rgba(18, 28, 42, 0.34)');
    cPuddle.addColorStop(1, 'rgba(18, 28, 42, 0)');
    cCtx.fillStyle = cPuddle;
    cCtx.beginPath();
    cCtx.arc(px, py, pr, 0, Math.PI * 2);
    cCtx.fill();
  }

  // Concentric stone slab rings
  const ringRadii = [85, 165, 250, 335, 420, 488];
  ringRadii.forEach((r, idx) => {
    cCtx.strokeStyle = 'rgba(10, 14, 20, 0.72)';
    cCtx.lineWidth = idx === ringRadii.length - 1 ? 5 : 3;
    cCtx.beginPath();
    cCtx.arc(cx, cy, r, 0, Math.PI * 2);
    cCtx.stroke();

    rCtx.strokeStyle = '#929292';
    rCtx.lineWidth = 3;
    rCtx.beginPath();
    rCtx.arc(cx, cy, r, 0, Math.PI * 2);
    rCtx.stroke();

    const segments = 12 + idx * 6;
    const prevR = idx === 0 ? 22 : ringRadii[idx - 1];
    for (let s = 0; s < segments; s++) {
      const a = (s / segments) * Math.PI * 2 + idx * 0.21;
      const x1 = cx + Math.cos(a) * prevR;
      const y1 = cy + Math.sin(a) * prevR;
      const x2 = cx + Math.cos(a) * r;
      const y2 = cy + Math.sin(a) * r;

      cCtx.strokeStyle = 'rgba(10, 14, 20, 0.58)';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.moveTo(x1, y1);
      cCtx.lineTo(x2, y2);
      cCtx.stroke();
    }
  });

  // Brighter engraved wuxia rune rings for clear spatial landmarks
  const drawEngravedRing = (radius, color, width) => {
    cCtx.strokeStyle = color;
    cCtx.lineWidth = width;
    cCtx.beginPath();
    cCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    cCtx.stroke();
  };

  drawEngravedRing(118, 'rgba(226, 208, 170, 0.48)', 2.6);
  drawEngravedRing(132, 'rgba(226, 208, 170, 0.28)', 1.5);
  drawEngravedRing(440, 'rgba(232, 212, 172, 0.56)', 3.2);
  drawEngravedRing(456, 'rgba(218, 72, 68, 0.44)', 2.0);

  // Bagua trigrams around perimeter
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.rotate(angle);
    cCtx.strokeStyle = 'rgba(232, 214, 174, 0.54)';
    cCtx.lineWidth = 3;
    for (let bar = 0; bar < 3; bar++) {
      const y = -410 + bar * 9;
      const broken = ((i >> bar) & 1) === 1;
      cCtx.beginPath();
      if (broken) {
        cCtx.moveTo(-18, y);
        cCtx.lineTo(-4, y);
        cCtx.moveTo(4, y);
        cCtx.lineTo(18, y);
      } else {
        cCtx.moveTo(-18, y);
        cCtx.lineTo(18, y);
      }
      cCtx.stroke();
    }
    cCtx.restore();
  }

  drawEngravedRing(46, 'rgba(230, 212, 174, 0.42)', 2.4);

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 8;

  return { colorMap, roughnessMap };
}

function createWarmPoolTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 176, 86, 0.48)');
  g.addColorStop(0.45, 'rgba(255, 138, 52, 0.18)');
  g.addColorStop(1, 'rgba(255, 120, 40, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Arena {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.lanternLights = [];
    this.lanternCores = [];
    this.lanternPools = [];
    this.rainMaterial = null;
    this.rainGeometry = null;
    this.totalRainCount = 2600;

    // Phase 1 -> Phase 2 atmosphere interpolation (brighter, readable moonlit mist)
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._fogColorP1 = new THREE.Color(0x16202e);
    this._fogColorP2 = new THREE.Color(0x28131a);
    this._moonColorP1 = new THREE.Color(0xeef5ff);
    this._moonColorP2 = new THREE.Color(0xff8e78);
    this._keyColorP1 = new THREE.Color(0xd8e8ff);
    this._keyColorP2 = new THREE.Color(0xf2a596);
    this._hemiSkyP1 = new THREE.Color(0x8fb4dc);
    this._hemiSkyP2 = new THREE.Color(0xb8757d);

    this._setupAtmosphere();
    this._buildFloor();
    this._buildPerimeterLanterns();
    this._buildDistantArchitecture();
    this._buildRain();

    this.scene.add(this.group);
  }

  setPhase(phase) {
    this.targetPhase2 = phase >= 2 ? 1 : 0;
  }

  setQuality(mode) {
    const isPerf = mode === 'performance';
    if (this.rainGeometry) {
      this.rainGeometry.setDrawRange(0, isPerf ? 1100 : this.totalRainCount);
    }
    this.moonLight.castShadow = !isPerf;
  }

  reset() {
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._applyPhaseAtmosphere(0);
  }

  _setupAtmosphere() {
    this.scene.background = this._fogColorP1.clone();
    // Reduced fog density so paifang gate, pillars, and mountains remain crisp silhouettes
    this.scene.fog = new THREE.FogExp2(0x16202e, 0.0145);

    // Rich silver-blue moonlit sky + warm lantern ground bounce
    this.hemiLight = new THREE.HemisphereLight(0x8fb4dc, 0x3c2c22, 1.25);
    this.group.add(this.hemiLight);

    // Strong, crisp moonlight key light casting clear shadows across the courtyard
    this.moonLight = new THREE.DirectionalLight(0xd8e8ff, 2.35);
    this.moonLight.position.set(-14, 26, -18);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 2;
    this.moonLight.shadow.camera.far = 68;
    const d = 18;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0004;
    this.moonLight.shadow.normalBias = 0.025;
    this.group.add(this.moonLight);

    // Dedicated cool-silver rim backlight so fighters pop sharply against the floor
    this.rimLight = new THREE.DirectionalLight(0x9ec6f5, 1.35);
    this.rimLight.position.set(16, 12, 18);
    this.group.add(this.rimLight);

    // Luminous misty full moon + atmospheric halo behind the temple gate
    const moonGeo = new THREE.CircleGeometry(5.8, 36);
    this.moonMat = new THREE.MeshBasicMaterial({
      color: 0xeef5ff,
      transparent: true,
      opacity: 0.48,
      fog: false,
    });
    const moon = new THREE.Mesh(moonGeo, this.moonMat);
    moon.position.set(-14, 24, -62);
    moon.lookAt(0, 2, 0);
    this.group.add(moon);

    const haloGeo = new THREE.RingGeometry(5.7, 11.5, 36);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xaac8eb,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      fog: false,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(moon.position);
    halo.lookAt(0, 2, 0);
    this.group.add(halo);
  }

  _buildFloor() {
    const { colorMap, roughnessMap } = createCourtyardTextures();

    const ringGeo = new THREE.CircleGeometry(ARENA_RADIUS + 0.6, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      roughnessMap,
      roughness: 0.58,
      metalness: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.receiveShadow = true;
    this.group.add(ringMesh);

    const outerGeo = new THREE.RingGeometry(ARENA_RADIUS + 0.55, 72, 72);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x18202c,
      roughness: 0.34,
      metalness: 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.rotation.x = -Math.PI / 2;
    outerMesh.position.y = -0.02;
    outerMesh.receiveShadow = true;
    this.group.add(outerMesh);

    const curbGeo = new THREE.TorusGeometry(ARENA_RADIUS + 0.55, 0.17, 10, 72);
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x353c4a,
      roughness: 0.5,
      metalness: 0.18,
    });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.rotation.x = Math.PI / 2;
    curb.position.y = 0.06;
    curb.receiveShadow = true;
    curb.castShadow = true;
    this.group.add(curb);
  }

  _buildPerimeterLanterns() {
    const lanternCount = 8;
    const radius = ARENA_RADIUS + 1.35;
    const poolTex = createWarmPoolTexture();

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x363d4a,
      roughness: 0.68,
      metalness: 0.12,
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x262c38,
      roughness: 0.58,
      metalness: 0.2,
    });

    const poolGeo = new THREE.PlaneGeometry(5.6, 5.6);

    for (let i = 0; i < lanternCount; i++) {
      const angle = (i / lanternCount) * Math.PI * 2 + Math.PI / 8;
      const lx = Math.cos(angle) * radius;
      const lz = Math.sin(angle) * radius;

      const lantern = new THREE.Group();
      lantern.position.set(lx, 0, lz);
      lantern.rotation.y = -angle;

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.36, 6), stoneMat);
      base.position.y = 0.18;
      base.castShadow = true;
      base.receiveShadow = true;
      lantern.add(base);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.35, 6), stoneMat);
      shaft.position.y = 1.02;
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      lantern.add(shaft);

      const ledge = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.34, 0.18, 6), stoneMat);
      ledge.position.y = 1.76;
      ledge.castShadow = true;
      lantern.add(ledge);

      // Glowing paper-lantern core
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffbc68 });
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.46, 6), coreMat);
      core.position.y = 2.06;
      lantern.add(core);
      this.lanternCores.push({ mesh: core, material: coreMat, phase: i * 1.73 });

      for (let c = 0; c < 4; c++) {
        const ca = (c / 4) * Math.PI * 2 + Math.PI / 4;
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.06), stoneMat);
        strut.position.set(Math.cos(ca) * 0.29, 2.08, Math.sin(ca) * 0.29);
        lantern.add(strut);
      }

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.42, 6), roofMat);
      roof.position.y = 2.52;
      roof.castShadow = true;
      lantern.add(roof);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), stoneMat);
      finial.position.y = 2.76;
      lantern.add(finial);

      // Warm ground bounce pool beneath each lantern
      const poolMat = new THREE.MeshBasicMaterial({
        map: poolTex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pool = new THREE.Mesh(poolGeo, poolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(-0.6, 0.03, 0);
      lantern.add(pool);
      this.lanternPools.push({ material: poolMat, phase: i * 1.73 });

      // Boosted warm flickering point light
      const light = new THREE.PointLight(0xff9e44, 8.5, 22, 1.45);
      light.position.set(0, 2.15, 0);
      lantern.add(light);
      this.lanternLights.push({
        light,
        baseIntensity: 8.5,
        phase: i * 1.73,
      });

      this.group.add(lantern);
    }
  }

  _buildDistantArchitecture() {
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x262e3c,
      roughness: 0.8,
      metalness: 0.12,
    });

    const silhouetteMat = new THREE.MeshStandardMaterial({
      color: 0x1d2533,
      roughness: 0.9,
      metalness: 0.08,
    });

    const pillarCount = 14;
    for (let i = 0; i < pillarCount; i++) {
      const angle = (i / pillarCount) * Math.PI * 2;
      if (Math.abs(Math.sin(angle + Math.PI / 2)) < 0.25 && Math.cos(angle) < 0) continue;

      const dist = 21 + (i % 3) * 3.2;
      const height = 5.5 + (i % 4) * 1.9;
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.54, height, 8), pillarMat);
      pillar.position.set(Math.cos(angle) * dist, height * 0.5, Math.sin(angle) * dist);
      this.group.add(pillar);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.26, 1.3), pillarMat);
      cap.position.set(pillar.position.x, height + 0.12, pillar.position.z);
      this.group.add(cap);
    }

    // Grand misty Wuxia paifang gate behind the boss
    const gate = new THREE.Group();
    gate.position.set(0, 0, -24);

    const postGeo = new THREE.CylinderGeometry(0.48, 0.6, 10.5, 10);
    const leftPost = new THREE.Mesh(postGeo, silhouetteMat);
    leftPost.position.set(-5.2, 5.25, 0);
    const rightPost = new THREE.Mesh(postGeo, silhouetteMat);
    rightPost.position.set(5.2, 5.25, 0);
    gate.add(leftPost, rightPost);

    const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.72, 0.85), silhouetteMat);
    lowerBeam.position.set(0, 8.2, 0);
    const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.9, 1.15), silhouetteMat);
    upperBeam.position.set(0, 10.2, 0);
    gate.add(lowerBeam, upperBeam);

    const eaveLeft = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.45, 1.3), silhouetteMat);
    eaveLeft.position.set(-8.6, 10.65, 0);
    eaveLeft.rotation.z = -0.24;
    const eaveRight = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.45, 1.3), silhouetteMat);
    eaveRight.position.set(8.6, 10.65, 0);
    eaveRight.rotation.z = 0.24;
    gate.add(eaveLeft, eaveRight);

    this.group.add(gate);

    // Distant misty mountains / pagodas
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.12;
      const dist = 42 + (i % 3) * 6;
      const h = 15 + (i % 5) * 6.5;
      const r = 6.0 + (i % 3) * 2.5;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), silhouetteMat);
      spire.position.set(Math.cos(a) * dist, h * 0.45, Math.sin(a) * dist);
      spire.rotation.y = i * 0.9;
      this.group.add(spire);
    }
  }

  _buildRain() {
    const count = this.totalRainCount;
    const height = 24;
    const radius = 26;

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
      blending: THREE.AdditiveBlending,
    });

    const rainPoints = new THREE.Points(this.rainGeometry, this.rainMaterial);
    rainPoints.frustumCulled = false;
    this.group.add(rainPoints);
  }

  _applyPhaseAtmosphere(b) {
    this.scene.background.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.color.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.density = THREE.MathUtils.lerp(0.0145, 0.019, b);

    this.moonMat.color.lerpColors(this._moonColorP1, this._moonColorP2, b);
    this.moonMat.opacity = THREE.MathUtils.lerp(0.48, 0.56, b);

    this.moonLight.color.lerpColors(this._keyColorP1, this._keyColorP2, b);
    this.hemiLight.color.lerpColors(this._hemiSkyP1, this._hemiSkyP2, b);

    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uSpeed.value = THREE.MathUtils.lerp(21.0, 27.5, b);
    }
  }

  update(elapsedTime, dt = 1 / 60) {
    if (Math.abs(this.phase2Blend - this.targetPhase2) > 0.001) {
      this.phase2Blend = THREE.MathUtils.lerp(
        this.phase2Blend,
        this.targetPhase2,
        1 - Math.exp(-2.2 * dt)
      );
      this._applyPhaseAtmosphere(this.phase2Blend);
    }

    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uTime.value = elapsedTime;
    }

    const lanternBoost = 1 + this.phase2Blend * 0.45;
    for (let i = 0; i < this.lanternLights.length; i++) {
      const item = this.lanternLights[i];
      const flicker =
        Math.sin(elapsedTime * 7.3 + item.phase) * 0.45 +
        Math.sin(elapsedTime * 13.7 + item.phase * 1.9) * 0.25 +
        Math.sin(elapsedTime * 23.1 + item.phase * 0.7) * 0.12;
      item.light.intensity = (item.baseIntensity + flicker) * lanternBoost;

      const core = this.lanternCores[i];
      const glow = (0.95 + flicker * 0.08) * (1 + this.phase2Blend * 0.18);
      core.material.color.setRGB(
        Math.min(1, 1.0 * glow),
        Math.min(1, (0.72 - this.phase2Blend * 0.12) * glow),
        Math.min(1, (0.38 - this.phase2Blend * 0.1) * glow)
      );

      const pool = this.lanternPools[i];
      if (pool) {
        pool.material.opacity = (0.68 + flicker * 0.06) * lanternBoost;
      }
    }
  }
}
