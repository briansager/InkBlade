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

  const baseGrad = cCtx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, '#1e222b');
  baseGrad.addColorStop(0.62, '#161920');
  baseGrad.addColorStop(1, '#0d1015');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#5c5c5c';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 42; i++) {
    const angle = (i * 2.39996) % (Math.PI * 2);
    const dist = (0.08 + ((i * 37) % 100) / 120) * (size * 0.44);
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 26 + ((i * 53) % 78);

    const pGrad = rCtx.createRadialGradient(px, py, 2, px, py, pr);
    pGrad.addColorStop(0, '#161616');
    pGrad.addColorStop(0.65, '#262626');
    pGrad.addColorStop(1, 'rgba(92, 92, 92, 0)');
    rCtx.fillStyle = pGrad;
    rCtx.beginPath();
    rCtx.arc(px, py, pr, 0, Math.PI * 2);
    rCtx.fill();

    const cPuddle = cCtx.createRadialGradient(px, py, 2, px, py, pr);
    cPuddle.addColorStop(0, 'rgba(6, 9, 14, 0.35)');
    cPuddle.addColorStop(1, 'rgba(6, 9, 14, 0)');
    cCtx.fillStyle = cPuddle;
    cCtx.beginPath();
    cCtx.arc(px, py, pr, 0, Math.PI * 2);
    cCtx.fill();
  }

  const ringRadii = [85, 165, 250, 335, 420, 488];
  ringRadii.forEach((r, idx) => {
    cCtx.strokeStyle = 'rgba(5, 7, 10, 0.78)';
    cCtx.lineWidth = idx === ringRadii.length - 1 ? 5 : 3;
    cCtx.beginPath();
    cCtx.arc(cx, cy, r, 0, Math.PI * 2);
    cCtx.stroke();

    rCtx.strokeStyle = '#9a9a9a';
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

      cCtx.strokeStyle = 'rgba(5, 7, 10, 0.65)';
      cCtx.lineWidth = 2;
      cCtx.beginPath();
      cCtx.moveTo(x1, y1);
      cCtx.lineTo(x2, y2);
      cCtx.stroke();
    }
  });

  const drawEngravedRing = (radius, color, width) => {
    cCtx.strokeStyle = color;
    cCtx.lineWidth = width;
    cCtx.beginPath();
    cCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    cCtx.stroke();
  };

  drawEngravedRing(118, 'rgba(186, 166, 130, 0.24)', 2.2);
  drawEngravedRing(130, 'rgba(186, 166, 130, 0.14)', 1.2);
  drawEngravedRing(442, 'rgba(186, 166, 130, 0.30)', 2.6);
  drawEngravedRing(456, 'rgba(176, 56, 56, 0.22)', 1.6);

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.rotate(angle);
    cCtx.strokeStyle = 'rgba(198, 178, 142, 0.28)';
    cCtx.lineWidth = 2.5;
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

  cCtx.strokeStyle = 'rgba(186, 166, 130, 0.22)';
  cCtx.lineWidth = 2;
  cCtx.beginPath();
  cCtx.arc(cx, cy, 46, 0, Math.PI * 2);
  cCtx.stroke();

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 8;

  return { colorMap, roughnessMap };
}

export class Arena {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.lanternLights = [];
    this.lanternCores = [];
    this.rainMaterial = null;

    // Phase 1 -> Phase 2 atmosphere interpolation
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._fogColorP1 = new THREE.Color(0x090c11);
    this._fogColorP2 = new THREE.Color(0x180a0e);
    this._moonColorP1 = new THREE.Color(0xd4e2f2);
    this._moonColorP2 = new THREE.Color(0xe67c6b);
    this._keyColorP1 = new THREE.Color(0xa9c4e6);
    this._keyColorP2 = new THREE.Color(0xd99082);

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

  reset() {
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._applyPhaseAtmosphere(0);
  }

  _setupAtmosphere() {
    this.scene.background = this._fogColorP1.clone();
    this.scene.fog = new THREE.FogExp2(0x090c11, 0.025);

    this.hemiLight = new THREE.HemisphereLight(0x526987, 0x111218, 0.85);
    this.group.add(this.hemiLight);

    this.moonLight = new THREE.DirectionalLight(0xa9c4e6, 1.65);
    this.moonLight.position.set(-14, 24, -18);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 2;
    this.moonLight.shadow.camera.far = 65;
    const d = 18;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0004;
    this.moonLight.shadow.normalBias = 0.025;
    this.group.add(this.moonLight);

    this.rimLight = new THREE.DirectionalLight(0x5d7ca4, 0.65);
    this.rimLight.position.set(16, 11, 16);
    this.group.add(this.rimLight);

    const moonGeo = new THREE.CircleGeometry(5.2, 32);
    this.moonMat = new THREE.MeshBasicMaterial({
      color: 0xd4e2f2,
      transparent: true,
      opacity: 0.24,
      fog: false,
    });
    const moon = new THREE.Mesh(moonGeo, this.moonMat);
    moon.position.set(-16, 25, -62);
    moon.lookAt(0, 2, 0);
    this.group.add(moon);
  }

  _buildFloor() {
    const { colorMap, roughnessMap } = createCourtyardTextures();

    const ringGeo = new THREE.CircleGeometry(ARENA_RADIUS + 0.6, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      roughnessMap,
      roughness: 0.72,
      metalness: 0.22,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.receiveShadow = true;
    this.group.add(ringMesh);

    const outerGeo = new THREE.RingGeometry(ARENA_RADIUS + 0.55, 68, 72);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x0d1016,
      roughness: 0.35,
      metalness: 0.18,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.rotation.x = -Math.PI / 2;
    outerMesh.position.y = -0.02;
    outerMesh.receiveShadow = true;
    this.group.add(outerMesh);

    const curbGeo = new THREE.TorusGeometry(ARENA_RADIUS + 0.55, 0.16, 10, 72);
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x22262f,
      roughness: 0.55,
      metalness: 0.15,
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

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x252a33,
      roughness: 0.72,
      metalness: 0.12,
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e26,
      roughness: 0.6,
      metalness: 0.2,
    });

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

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffa44a });
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.44, 6), coreMat);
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

      const light = new THREE.PointLight(0xff8c38, 5.2, 15.5, 1.75);
      light.position.set(0, 2.1, 0);
      lantern.add(light);
      this.lanternLights.push({
        light,
        baseIntensity: 5.2,
        phase: i * 1.73,
      });

      this.group.add(lantern);
    }
  }

  _buildDistantArchitecture() {
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x161a22,
      roughness: 0.85,
      metalness: 0.1,
    });

    const silhouetteMat = new THREE.MeshStandardMaterial({
      color: 0x0f131a,
      roughness: 0.95,
      metalness: 0.05,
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

    const gate = new THREE.Group();
    gate.position.set(0, 0, -25);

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

    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.12;
      const dist = 42 + (i % 3) * 6;
      const h = 14 + (i % 5) * 6.5;
      const r = 5.5 + (i % 3) * 2.5;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), silhouetteMat);
      spire.position.set(Math.cos(a) * dist, h * 0.45, Math.sin(a) * dist);
      spire.rotation.y = i * 0.9;
      this.group.add(spire);
    }
  }

  _buildRain() {
    const count = 2600;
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

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('aSpeedScale', new THREE.BufferAttribute(speedScales, 1));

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

    const rainPoints = new THREE.Points(geometry, this.rainMaterial);
    rainPoints.frustumCulled = false;
    this.group.add(rainPoints);
  }

  _applyPhaseAtmosphere(b) {
    this.scene.background.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.color.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.density = THREE.MathUtils.lerp(0.025, 0.031, b);

    this.moonMat.color.lerpColors(this._moonColorP1, this._moonColorP2, b);
    this.moonMat.opacity = THREE.MathUtils.lerp(0.24, 0.36, b);

    this.moonLight.color.lerpColors(this._keyColorP1, this._keyColorP2, b);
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

    const lanternBoost = 1 + this.phase2Blend * 0.58;
    for (let i = 0; i < this.lanternLights.length; i++) {
      const item = this.lanternLights[i];
      const flicker =
        Math.sin(elapsedTime * 7.3 + item.phase) * 0.35 +
        Math.sin(elapsedTime * 13.7 + item.phase * 1.9) * 0.22 +
        Math.sin(elapsedTime * 23.1 + item.phase * 0.7) * 0.1;
      item.light.intensity = (item.baseIntensity + flicker) * lanternBoost;

      const core = this.lanternCores[i];
      const glow = (0.88 + flicker * 0.14) * (1 + this.phase2Blend * 0.25);
      core.material.color.setRGB(
        Math.min(1, 1.0 * glow),
        Math.min(1, (0.62 - this.phase2Blend * 0.12) * glow),
        Math.min(1, (0.28 - this.phase2Blend * 0.1) * glow)
      );
    }
  }
}
