import * as THREE from 'three';
import rainVert from '../shaders/rain.vert.glsl?raw';
import rainFrag from '../shaders/rain.frag.glsl?raw';
import { applyInkOutline, syncInkOutlineFog } from '../vfx/InkStyle.js';

export const ARENA_RADIUS = 13.5;

function createRicePaperFloorTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  // Pale weathered rice-paper / warm alabaster stone base
  const baseGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  baseGrad.addColorStop(0, '#ebe6dc');
  baseGrad.addColorStop(0.68, '#dfd9cc');
  baseGrad.addColorStop(1, '#cfc8b9');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle rice-paper fiber & sumi-e ink-wash speckles
  for (let i = 0; i < 650; i++) {
    const x = (i * 197.3) % size;
    const y = (i * 353.7) % size;
    const r = 0.8 + (i % 4) * 0.6;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(20, 22, 28, 0.06)' : 'rgba(130, 120, 102, 0.08)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft ink-wash clouds on the floor
  for (let i = 0; i < 18; i++) {
    const angle = (i * 2.39996) % (Math.PI * 2);
    const dist = (0.12 + ((i * 41) % 75) / 100) * (size * 0.42);
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const pr = 40 + ((i * 53) % 85);
    const wash = ctx.createRadialGradient(px, py, 2, px, py, pr);
    wash.addColorStop(0, 'rgba(28, 32, 40, 0.075)');
    wash.addColorStop(1, 'rgba(28, 32, 40, 0)');
    ctx.fillStyle = wash;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle flagstone ring seams
  const seamRadii = [160, 305, 420];
  seamRadii.forEach((r) => {
    ctx.strokeStyle = 'rgba(34, 36, 42, 0.14)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Bold hand-brushed black ink Ensō / Calligraphy combat ring
  for (let pass = 0; pass < 3; pass++) {
    ctx.strokeStyle =
      pass === 0 ? 'rgba(14, 16, 22, 0.84)' : 'rgba(18, 20, 26, 0.32)';
    ctx.lineWidth = pass === 0 ? 12 : 4 + pass * 3;
    ctx.beginPath();
    ctx.arc(cx + (pass - 1) * 2, cy + (pass - 1) * 1.5, 462 - pass * 4, 0.08, Math.PI * 1.94);
    ctx.stroke();
  }

  // Inner ink calligraphy ring + subtle crimson vermilion accent ring
  ctx.strokeStyle = 'rgba(16, 18, 24, 0.55)';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 128, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(206, 42, 48, 0.48)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 444, 0, Math.PI * 2);
  ctx.stroke();

  // Hand-brushed bagua trigrams in sumi-e ink
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.strokeStyle = 'rgba(16, 18, 24, 0.58)';
    ctx.lineWidth = 3.8;
    for (let bar = 0; bar < 3; bar++) {
      const y = -408 + bar * 10;
      const broken = ((i >> bar) & 1) === 1;
      ctx.beginPath();
      if (broken) {
        ctx.moveTo(-20, y);
        ctx.lineTo(-4, y);
        ctx.moveTo(4, y);
        ctx.lineTo(20, y);
      } else {
        ctx.moveTo(-20, y);
        ctx.lineTo(20, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Center ink-wash circle
  ctx.strokeStyle = 'rgba(18, 20, 26, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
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
  ctx.clearRect(0, 0, size, size);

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

export class Arena {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.lanternCores = [];
    this.bambooStalks = [];
    this.mistPlanes = [];
    this.ripples = [];
    this.leafMesh = null;
    this.leafData = [];
    this.totalLeafCount = 96;
    this._leafDummy = new THREE.Object3D();
    this.rainMaterial = null;
    this.rainGeometry = null;
    this.totalRainCount = 2200;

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

    this._setupAtmosphere();
    this._buildFloor();
    this._buildCrimsonLanterns();
    this._buildBambooGroves();
    this._buildInkBackdrop();
    this._buildGroundMist();
    this._buildMapleLeaves();
    this._buildRainRipples();
    this._buildRain();

    syncInkOutlineFog(this.scene);
    this.scene.add(this.group);
  }

  setPhase(phase) {
    this.targetPhase2 = phase >= 2 ? 1 : 0;
  }

  setQuality(mode) {
    const isPerf = mode === 'performance';
    if (this.rainGeometry) {
      this.rainGeometry.setDrawRange(0, isPerf ? 900 : this.totalRainCount);
    }
    if (this.leafMesh) {
      this.leafMesh.count = isPerf ? 40 : this.totalLeafCount;
    }
    this.keyLight.castShadow = !isPerf;
  }

  reset() {
    this.targetPhase2 = 0;
    this.phase2Blend = 0;
    this._applyPhaseAtmosphere(0);
  }

  _setupAtmosphere() {
    this.scene.background = this._fogColorP1.clone();
    this.scene.fog = new THREE.FogExp2(0xe6e1d6, 0.0155);

    // Bright, even parchment overcast lighting so pitch-black stickmen pop with 100% clarity
    this.hemiLight = new THREE.HemisphereLight(0xfffcf5, 0xc7bfb0, 1.38);
    this.group.add(this.hemiLight);

    // Crisp soft-shadow directional sun casting clean ground shadows under fighters
    this.keyLight = new THREE.DirectionalLight(0xfffaf0, 1.45);
    this.keyLight.position.set(-14, 28, -16);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 68;
    const d = 18;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0004;
    this.keyLight.shadow.normalBias = 0.025;
    this.group.add(this.keyLight);

    // Iconic vermilion seal sun/moon disc hanging in the misty parchment sky
    const sunGeo = new THREE.CircleGeometry(7.2, 40);
    this.sunMat = new THREE.MeshBasicMaterial({
      color: 0xd43832,
      transparent: true,
      opacity: 0.72,
      fog: false,
    });
    const sun = new THREE.Mesh(sunGeo, this.sunMat);
    sun.position.set(-12, 22, -62);
    sun.lookAt(0, 2, 0);
    this.group.add(sun);
  }

  _buildFloor() {
    const floorMap = createRicePaperFloorTexture();

    const ringGeo = new THREE.CircleGeometry(ARENA_RADIUS + 0.7, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      map: floorMap,
      roughness: 0.88,
      metalness: 0.04,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.receiveShadow = true;
    this.group.add(ringMesh);

    // Outer rice-paper expanse blending seamlessly into horizon fog
    const outerGeo = new THREE.RingGeometry(ARENA_RADIUS + 0.65, 80, 72);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xdcd6c9,
      roughness: 0.94,
      metalness: 0.02,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.rotation.x = -Math.PI / 2;
    outerMesh.position.y = -0.02;
    outerMesh.receiveShadow = true;
    this.group.add(outerMesh);

    // Minimalist dark-ink stone ring border
    const curbGeo = new THREE.TorusGeometry(ARENA_RADIUS + 0.65, 0.12, 8, 72);
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e26,
      roughness: 0.85,
      metalness: 0.05,
    });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.rotation.x = Math.PI / 2;
    curb.position.y = 0.04;
    curb.receiveShadow = true;
    this.group.add(curb);
  }

  _buildCrimsonLanterns() {
    const lanternCount = 8;
    const radius = ARENA_RADIUS + 1.45;

    const inkMat = new THREE.MeshStandardMaterial({
      color: 0x14171e,
      roughness: 0.88,
      metalness: 0.06,
    });

    for (let i = 0; i < lanternCount; i++) {
      const angle = (i / lanternCount) * Math.PI * 2 + Math.PI / 8;
      const lx = Math.cos(angle) * radius;
      const lz = Math.sin(angle) * radius;

      const lantern = new THREE.Group();
      lantern.position.set(lx, 0, lz);
      lantern.rotation.y = -angle;

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.44, 0.3, 6), inkMat);
      base.position.y = 0.15;
      base.castShadow = true;
      lantern.add(base);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 1.5, 6), inkMat);
      shaft.position.y = 1.05;
      shaft.castShadow = true;
      lantern.add(shaft);

      // Glowing crimson paper lantern core
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xe63a32 });
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.52, 8), coreMat);
      core.position.y = 2.08;
      core.userData.skipInkOutline = true;
      lantern.add(core);
      this.lanternCores.push({ material: coreMat, phase: i * 1.73 });

      const roof = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.36, 6), inkMat);
      roof.position.y = 2.52;
      roof.castShadow = true;
      lantern.add(roof);

      applyInkOutline(lantern, { thickness: 0.02 });
      this.group.add(lantern);
    }
  }

  _buildBambooGroves() {
    const bambooMat = new THREE.MeshStandardMaterial({
      color: 0x1a1e26,
      roughness: 0.88,
      metalness: 0.04,
    });

    const leafMat = new THREE.MeshBasicMaterial({
      color: 0x181c24,
      side: THREE.DoubleSide,
    });

    // Place 28 ink-wash bamboo stalks in clusters around the courtyard perimeter
    const clusterAngles = [0.22, 0.95, 1.65, 2.35, 3.05, 3.75, 4.45, 5.2, 5.85];
    clusterAngles.forEach((baseAngle, cIdx) => {
      const stalksInCluster = 3 + (cIdx % 2);
      for (let s = 0; s < stalksInCluster; s++) {
        const angle = baseAngle + (s - 1) * 0.09 + (cIdx % 3) * 0.02;
        const dist = 16.5 + (s % 3) * 2.2 + (cIdx % 2) * 1.4;
        const height = 6.5 + ((cIdx * 3 + s * 2) % 5) * 1.4;

        const pivot = new THREE.Group();
        pivot.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);

        const stalk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.1, height, 6),
          bambooMat
        );
        stalk.position.y = height * 0.5;
        stalk.castShadow = true;
        pivot.add(stalk);

        // Bamboo node rings & ink leaf tufts near upper half
        const nodes = 4;
        for (let n = 1; n <= nodes; n++) {
          const ny = (n / (nodes + 0.5)) * height;
          const nodeRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.095, 0.018, 5, 8),
            bambooMat
          );
          nodeRing.rotation.x = Math.PI / 2;
          nodeRing.position.y = ny;
          pivot.add(nodeRing);

          if (n >= 2) {
            for (let l = 0; l < 2; l++) {
              const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.65), leafMat);
              const la = n * 2.1 + l * Math.PI + s;
              leaf.position.set(Math.cos(la) * 0.25, ny + 0.12, Math.sin(la) * 0.25);
              leaf.rotation.set(0.65, la, 0.45);
              leaf.userData.skipInkOutline = true;
              pivot.add(leaf);
            }
          }
        }

        this.group.add(pivot);
        this.bambooStalks.push({
          pivot,
          phase: cIdx * 1.1 + s * 0.7,
          baseLeanX: (Math.random() - 0.5) * 0.06,
          baseLeanZ: (Math.random() - 0.5) * 0.06,
        });
      }
    });
  }

  _buildInkBackdrop() {
    const gateMat = new THREE.MeshStandardMaterial({
      color: 0x14171e,
      roughness: 0.92,
      metalness: 0.04,
    });

    // Minimalist ink-silhouette Paifang temple gate behind the Boss
    const gate = new THREE.Group();
    gate.position.set(0, 0, -24);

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

    // Distant layered Shan Shui ink-wash mountain ridges
    const nearMtnMat = new THREE.MeshStandardMaterial({
      color: 0x3b404c,
      roughness: 0.96,
      metalness: 0.02,
    });
    const farMtnMat = new THREE.MeshStandardMaterial({
      color: 0x6f747f,
      roughness: 0.98,
      metalness: 0.01,
    });

    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + 0.14;
      const isFar = i % 2 === 1;
      const dist = isFar ? 48 + (i % 3) * 6 : 36 + (i % 3) * 5;
      const h = isFar ? 20 + (i % 5) * 6 : 12 + (i % 4) * 5;
      const r = isFar ? 10 + (i % 3) * 3 : 6.5 + (i % 3) * 2.5;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), isFar ? farMtnMat : nearMtnMat);
      peak.position.set(Math.cos(a) * dist, h * 0.44, Math.sin(a) * dist);
      peak.rotation.y = i * 0.85;
      this.group.add(peak);
    }
  }

  _buildGroundMist() {
    const mistTex = createMistTexture();
    const mistGeo = new THREE.PlaneGeometry(15, 15);

    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: mistTex,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(mistGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      const angle = (i / 8) * Math.PI * 2;
      const dist = 4.2 + (i % 3) * 4.5;
      mesh.position.set(Math.cos(angle) * dist, 0.2 + (i % 3) * 0.22, Math.sin(angle) * dist);
      mesh.rotation.z = i * 0.9;
      this.group.add(mesh);

      this.mistPlanes.push({
        mesh,
        mat,
        baseX: mesh.position.x,
        baseZ: mesh.position.z,
        speed: 0.18 + (i % 4) * 0.05,
        phase: i * 1.37,
      });
    }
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

    // Vivid crimson maple + vermilion + ink-black accent leaves popping on rice-paper
    const leafPalette = [
      new THREE.Color(0xd6242c),
      new THREE.Color(0xe64632),
      new THREE.Color(0xb81a24),
      new THREE.Color(0x181a20),
    ];

    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(Math.random()) * 20;
      const theta = Math.random() * Math.PI * 2;
      this.leafData.push({
        x: Math.cos(theta) * r,
        y: 0.4 + Math.random() * 11,
        z: Math.sin(theta) * r,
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

  _buildRainRipples() {
    const rippleGeo = new THREE.RingGeometry(0.14, 0.18, 24);
    const count = 24;

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x242832,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(rippleGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.025;
      this.group.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * (ARENA_RADIUS - 0.6);
      mesh.position.x = Math.cos(angle) * dist;
      mesh.position.z = Math.sin(angle) * dist;

      this.ripples.push({
        mesh,
        mat,
        age: Math.random(),
        duration: 0.65 + Math.random() * 0.55,
      });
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
      blending: THREE.NormalBlending,
    });

    const rainPoints = new THREE.Points(this.rainGeometry, this.rainMaterial);
    rainPoints.frustumCulled = false;
    this.group.add(rainPoints);
  }

  _applyPhaseAtmosphere(b) {
    this.scene.background.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.color.lerpColors(this._fogColorP1, this._fogColorP2, b);
    this.scene.fog.density = THREE.MathUtils.lerp(0.0155, 0.0195, b);

    this.sunMat.color.lerpColors(this._sunColorP1, this._sunColorP2, b);
    this.sunMat.opacity = THREE.MathUtils.lerp(0.72, 0.86, b);

    this.keyLight.color.lerpColors(this._keyColorP1, this._keyColorP2, b);
    this.hemiLight.color.lerpColors(this._hemiSkyP1, this._hemiSkyP2, b);
    syncInkOutlineFog(this.scene);

    if (this.rainMaterial) {
      this.rainMaterial.uniforms.uSpeed.value = THREE.MathUtils.lerp(21.0, 28.0, b);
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

    // Subtle flicker on crimson paper lanterns
    for (let i = 0; i < this.lanternCores.length; i++) {
      const core = this.lanternCores[i];
      const pulse = 0.9 + Math.sin(elapsedTime * 6.4 + core.phase) * 0.1;
      core.material.color.setRGB(
        Math.min(1, 0.92 * pulse),
        Math.min(1, 0.22 * pulse),
        Math.min(1, 0.19 * pulse)
      );
    }

    // Gentle wind sway on perimeter bamboo stalks
    const windStrength = 1 + this.phase2Blend * 0.75;
    for (let i = 0; i < this.bambooStalks.length; i++) {
      const b = this.bambooStalks[i];
      b.pivot.rotation.z =
        b.baseLeanZ + Math.sin(elapsedTime * 1.8 * windStrength + b.phase) * 0.055 * windStrength;
      b.pivot.rotation.x =
        b.baseLeanX + Math.cos(elapsedTime * 1.4 * windStrength + b.phase) * 0.035 * windStrength;
    }

    // Drift courtyard ground mist
    for (let i = 0; i < this.mistPlanes.length; i++) {
      const m = this.mistPlanes[i];
      m.mesh.position.x = m.baseX + Math.sin(elapsedTime * m.speed + m.phase) * 2.8;
      m.mesh.position.z = m.baseZ + Math.cos(elapsedTime * m.speed * 0.8 + m.phase) * 2.2;
      m.mesh.rotation.z += dt * 0.03 * (i % 2 === 0 ? 1 : -1);
      m.mat.opacity = 0.36 + 0.12 * Math.sin(elapsedTime * 0.6 + m.phase);
    }

    // Animate wind-blown crimson maple leaves
    if (this.leafMesh) {
      const activeLeaves = this.leafMesh.count;
      const windMult = 1 + this.phase2Blend * 0.55;
      for (let i = 0; i < activeLeaves; i++) {
        const l = this.leafData[i];
        l.x += (l.vx * windMult + Math.sin(elapsedTime * 2.2 + l.swayPhase) * 0.45) * dt;
        l.y += l.vy * dt;
        l.z += (l.vz * windMult + Math.cos(elapsedTime * 1.9 + l.swayPhase) * 0.35) * dt;

        l.rx += l.spin * dt;
        l.ry += l.spin * 0.75 * dt;
        l.rz += l.spin * 0.5 * dt;

        if (l.y < 0.08 || l.x > 21 || l.z > 21) {
          l.x = -18 + Math.random() * 28;
          l.y = 7 + Math.random() * 6;
          l.z = -18 + Math.random() * 28;
        }

        this._leafDummy.position.set(l.x, l.y, l.z);
        this._leafDummy.rotation.set(l.rx, l.ry, l.rz);
        this._leafDummy.scale.setScalar(l.scale);
        this._leafDummy.updateMatrix();
        this.leafMesh.setMatrixAt(i, this._leafDummy.matrix);
      }
      this.leafMesh.instanceMatrix.needsUpdate = true;
    }

    // Expanding ink-wash rain ripples on rice-paper courtyard floor
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      r.age += dt / r.duration;
      if (r.age >= 1) {
        r.age -= 1;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * (ARENA_RADIUS - 0.6);
        r.mesh.position.x = Math.cos(angle) * dist;
        r.mesh.position.z = Math.sin(angle) * dist;
      }
      const scale = 0.25 + r.age * 3.1;
      r.mesh.scale.setScalar(scale);
      r.mat.opacity = (1 - r.age) * (1 - r.age) * 0.24;
    }
  }
}
