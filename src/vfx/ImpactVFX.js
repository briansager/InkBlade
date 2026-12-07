import * as THREE from 'three';

const MAX_PARTICLES = 200;
const MAX_AFTERIMAGES = 8;

export class ImpactVFX {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.afterimages = [];

    const sparkGeo = new THREE.BoxGeometry(0.032, 0.032, 0.24);
    const inkGeo = new THREE.OctahedronGeometry(0.065, 0);

    this.sparkMat = new THREE.MeshBasicMaterial({
      color: 0xe69c1c,
      transparent: true,
      opacity: 1,
      depthWrite: false,
    });

    this.inkDarkMat = new THREE.MeshBasicMaterial({
      color: 0x08090d,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    });

    this.inkCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xd92028,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });

    this.group = new THREE.Group();
    this.scene.add(this.group);

    // Pre-allocate particle pool
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const isSpark = i < MAX_PARTICLES * 0.5;
      const mat = isSpark
        ? this.sparkMat.clone()
        : i % 3 === 0
          ? this.inkCrimsonMat.clone()
          : this.inkDarkMat.clone();
      const mesh = new THREE.Mesh(isSpark ? sparkGeo : inkGeo, mat);
      mesh.visible = false;
      this.group.add(mesh);

      this.particles.push({
        mesh,
        mat,
        kind: isSpark ? 'spark' : 'ink',
        active: false,
        vel: new THREE.Vector3(),
        age: 0,
        life: 0.35,
        gravity: isSpark ? 14 : 11,
        baseScale: 1,
      });
    }

    // Dynamic impact / flash tell light
    this.flashLight = new THREE.PointLight(0xffcb6b, 0, 12, 2);
    this.scene.add(this.flashLight);
    this.flashTimer = 0;
    this.flashDuration = 0.14;
    this.flashMaxIntensity = 0;

    // Expanding shockwave / Blue Flash calligraphy ring (NormalBlending for crisp parchment contrast)
    const ringGeo = new THREE.RingGeometry(0.24, 0.42, 36);
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xd99b26,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, this.ringMat);
    this.ringMesh.visible = false;
    this.scene.add(this.ringMesh);
    this.ringTimer = 0;
    this.ringDuration = 0.28;
    this.ringMaxScale = 5.5;

    // Red Flash pulsing ground warning arc (sector in front of Boss)
    const arcGeo = new THREE.RingGeometry(0.6, 3.55, 32, 1, -Math.PI * 0.42, Math.PI * 0.84);
    this.redArcMat = new THREE.MeshBasicMaterial({
      color: 0xe61c24,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.redArcMesh = new THREE.Mesh(arcGeo, this.redArcMat);
    this.redArcMesh.rotation.x = -Math.PI / 2;
    this.redArcMesh.visible = false;
    this.scene.add(this.redArcMesh);
    this.redArcTimer = 0;
    this.redArcDuration = 0.55;

    // Pre-allocate Ghoststep ink-silhouette afterimage pool
    this._buildAfterimagePool();
    this._buildSlashWaves();
  }

  _buildSlashWaves() {
    this.slashWaves = [];
    const geo = new THREE.RingGeometry(0.95, 1.55, 24, 1, -Math.PI * 0.36, Math.PI * 0.72);
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xd9262e,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      this.group.add(mesh);
      this.slashWaves.push({
        mesh,
        mat,
        active: false,
        vel: new THREE.Vector3(),
        age: 0,
        life: 0.42,
      });
    }
  }

  /**
   * M11: Forward crescent ink-blade energy wave for Flowing Switch & Sovereign Severance.
   */
  spawnSlashWave(pos, yaw, colorHex = 0xd9262e) {
    for (let i = 0; i < this.slashWaves.length; i++) {
      const w = this.slashWaves[i];
      if (!w.active) {
        w.active = true;
        w.age = 0;
        w.life = 0.42;
        const fwdX = Math.sin(yaw);
        const fwdZ = Math.cos(yaw);
        w.mesh.position.set(pos.x + fwdX * 0.9, pos.y + 1.05, pos.z + fwdZ * 0.9);
        w.mesh.rotation.set(-Math.PI / 2, 0, yaw - Math.PI / 2);
        w.mesh.scale.setScalar(0.95);
        w.vel.set(fwdX * 19, 0, fwdZ * 19);
        w.mat.color.setHex(colorHex);
        w.mat.opacity = 0.92;
        w.mesh.visible = true;
        return;
      }
    }
  }

  _buildAfterimagePool() {
    const torsoGeo = new THREE.CylinderGeometry(0.11, 0.08, 0.65, 8);
    const headGeo = new THREE.SphereGeometry(0.16, 10, 8);
    const hatGeo = new THREE.ConeGeometry(0.54, 0.22, 14);

    for (let i = 0; i < MAX_AFTERIMAGES; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x0084e6,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });

      const root = new THREE.Group();
      const torso = new THREE.Mesh(torsoGeo, mat);
      torso.position.y = 1.2;
      const head = new THREE.Mesh(headGeo, mat);
      head.position.y = 1.72;
      const hat = new THREE.Mesh(hatGeo, mat);
      hat.position.y = 1.88;

      root.add(torso, head, hat);
      root.visible = false;
      this.group.add(root);

      this.afterimages.push({
        root,
        mat,
        active: false,
        age: 0,
        life: 0.55,
      });
    }
  }

  _spawn(kind, pos, vel, life, scale = 1, colorHex = null) {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active && p.kind === kind) {
        p.active = true;
        p.age = 0;
        p.life = life;
        p.baseScale = scale;
        p.vel.copy(vel);
        p.mesh.position.copy(pos);
        p.mesh.scale.setScalar(scale);
        p.mesh.visible = true;
        p.mat.opacity = 1;
        if (colorHex !== null) {
          p.mat.color.setHex(colorHex);
        }
        return;
      }
    }
  }

  _triggerFlash(pos, colorHex, intensity, duration = 0.14) {
    this.flashLight.position.copy(pos);
    this.flashLight.color.setHex(colorHex);
    this.flashMaxIntensity = intensity;
    this.flashDuration = duration;
    this.flashTimer = duration;
  }

  _triggerRing(pos, colorHex, maxScale = 4.5, duration = 0.26, horizontal = false) {
    this.ringMesh.position.copy(pos);
    this.ringMat.color.setHex(colorHex);
    this.ringMesh.visible = true;
    this.ringMesh.scale.setScalar(0.4);
    if (horizontal) {
      this.ringMesh.rotation.set(-Math.PI / 2, 0, 0);
    } else {
      this.ringMesh.rotation.set(Math.random() * 0.35, Math.random() * Math.PI, 0);
    }
    this.ringMaxScale = maxScale;
    this.ringDuration = duration;
    this.ringTimer = duration;
  }

  spawnInkHit(pos, direction, heavy = false) {
    const count = heavy ? 26 : 16;
    const baseDir = direction.clone().normalize();
    const vel = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      vel.set(
        baseDir.x + (Math.random() - 0.5) * 1.4,
        0.35 + Math.random() * 0.95,
        baseDir.z + (Math.random() - 0.5) * 1.4
      );
      vel.normalize().multiplyScalar((heavy ? 5.5 : 4.0) + Math.random() * 4.5);
      const scale = (heavy ? 1.15 : 0.85) + Math.random() * 0.75;
      const color = i % 3 === 0 ? 0xd12830 : 0x0b0c10;
      this._spawn('ink', pos, vel, 0.28 + Math.random() * 0.22, scale, color);
    }

    this._triggerFlash(pos, 0xc8282f, heavy ? 7.5 : 4.2, 0.11);
  }

  spawnSparks(pos, direction, isDeflect = false, colorOverride = null) {
    const count = isDeflect ? 34 : 16;
    const baseDir = direction.clone().normalize();
    const vel = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      vel.set(
        baseDir.x * 0.5 + (Math.random() - 0.5) * 2.1,
        0.2 + Math.random() * 1.35,
        baseDir.z * 0.5 + (Math.random() - 0.5) * 2.1
      );
      vel.normalize().multiplyScalar((isDeflect ? 7.5 : 4.8) + Math.random() * 6.5);
      const scale = isDeflect ? 0.95 + Math.random() * 0.75 : 0.65 + Math.random() * 0.45;
      const color =
        colorOverride !== null
          ? i % 3 === 0
            ? 0xffffff
            : colorOverride
          : isDeflect
            ? i % 3 === 0
              ? 0xffffff
              : 0xffcf5a
            : 0xe6b45c;
      this._spawn('spark', pos, vel, 0.22 + Math.random() * 0.2, scale, color);
    }

    const flashColor = colorOverride !== null ? colorOverride : isDeflect ? 0xffe08a : 0xffb347;
    this._triggerFlash(pos, flashColor, isDeflect ? 13 : 6.5, isDeflect ? 0.16 : 0.1);
    if (isDeflect) {
      this._triggerRing(pos, flashColor, 4.8, 0.24, false);
    }
  }

  spawnFootstepDust(pos, heavy = false) {
    const count = heavy ? 10 : 5;
    const base = new THREE.Vector3(pos.x, pos.y + 0.08, pos.z);
    const vel = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (heavy ? 2.4 : 1.3) + Math.random() * 1.4;
      vel.set(Math.cos(a) * spd, 0.55 + Math.random() * 0.85, Math.sin(a) * spd);
      this._spawn('ink', base, vel, 0.22 + Math.random() * 0.14, heavy ? 0.8 : 0.52, 0x1a1e26);
    }
  }

  spawnWaterSplash(pos) {
    const base = new THREE.Vector3(pos.x, pos.y + 0.06, pos.z);
    const vel = new THREE.Vector3();
    for (let i = 0; i < 9; i++) {
      const a = Math.random() * Math.PI * 2;
      vel.set(Math.cos(a) * 2.0, 1.8 + Math.random() * 1.4, Math.sin(a) * 2.0);
      this._spawn('spark', base, vel, 0.24 + Math.random() * 0.14, 0.62, 0x8cc6d8);
    }
    this._triggerRing(new THREE.Vector3(pos.x, pos.y + 0.06, pos.z), 0x8cc6d8, 2.2, 0.28, true);
  }

  spawnGroundScrapeSparks(pos) {
    const base = new THREE.Vector3(pos.x, pos.y + 0.12, pos.z);
    const vel = new THREE.Vector3();
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      vel.set(Math.cos(a) * 2.6, 1.4 + Math.random() * 2.2, Math.sin(a) * 2.6);
      this._spawn('spark', base, vel, 0.18 + Math.random() * 0.12, 0.65, i % 2 === 0 ? 0xffb838 : 0xff6e28);
    }
  }

  spawnSwingDroplet(pos, dir, colorHex = 0x0b0c10) {
    const vel = dir.clone().multiplyScalar(3.5 + Math.random() * 3.0);
    vel.y += 0.8 + Math.random() * 1.2;
    this._spawn('ink', pos, vel, 0.24 + Math.random() * 0.16, 0.55 + Math.random() * 0.35, colorHex);
  }

  spawnHealSwirl(pos) {
    const center = new THREE.Vector3(pos.x, pos.y + 0.9, pos.z);
    const vel = new THREE.Vector3();
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      vel.set(Math.cos(a) * 2.2, 2.2 + Math.random() * 2.4, Math.sin(a) * 2.2);
      const color = i % 3 === 0 ? 0xffd778 : 0x26d48a;
      this._spawn('spark', center, vel, 0.38 + Math.random() * 0.22, 0.9 + Math.random() * 0.6, color);
    }
    this._triggerFlash(center, 0x28d68e, 11, 0.28);
    this._triggerRing(new THREE.Vector3(pos.x, pos.y + 0.22, pos.z), 0x36e098, 4.4, 0.36, true);
  }

  spawnPostureBreak(pos, colorHex = 0xe83238) {
    const up = new THREE.Vector3(0, 1, 0);
    this.spawnSparks(pos, up, true);
    this.spawnInkHit(pos, up, true);
    this._triggerFlash(pos, colorHex, 16, 0.24);
    this._triggerRing(new THREE.Vector3(pos.x, Math.max(0.18, pos.y), pos.z), colorHex, 8.5, 0.38, true);
  }

  /**
   * Pass A: Mid-air Cloud-Step calligraphy ink ring right beneath the jumping warrior's feet.
   */
  spawnCloudStepRing(pos) {
    const vel = new THREE.Vector3();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      vel.set(Math.cos(a) * 3.1, -0.35 + Math.random() * 0.65, Math.sin(a) * 3.1);
      this._spawn('spark', pos, vel, 0.28 + Math.random() * 0.12, 0.72, i % 2 === 0 ? 0xe6f4ff : 0x4cc9ff);
    }
    this._triggerFlash(pos, 0x7fd4ff, 8, 0.18);
    this._triggerRing(pos.clone(), 0x80d8ff, 4.2, 0.28, true);
  }

  /**
   * M3: Expanding electric-blue calligraphy ring around Boss's blade for Blue Flash tell.
   */
  spawnBlueFlashTell(pos) {
    this._triggerFlash(pos, 0x38b6ff, 15, 0.36);
    this._triggerRing(pos, 0x4cc9ff, 6.4, 0.38, false);
    this.spawnSparks(pos, new THREE.Vector3(0, 1, 0), false, 0x52ccff);
  }

  /**
   * M3: Pulsing crimson ground warning arc for Red Flash unblockable Killer Move.
   */
  spawnRedFlashTell(bossPos, bossYaw, duration = 0.56) {
    this.redArcMesh.position.set(bossPos.x, 0.08, bossPos.z);
    // Align sector center with boss facing direction (+Z in local fighter space)
    this.redArcMesh.rotation.set(-Math.PI / 2, 0, bossYaw - Math.PI / 2);
    this.redArcMesh.visible = true;
    this.redArcDuration = duration;
    this.redArcTimer = duration;
    this._triggerFlash(
      new THREE.Vector3(bossPos.x, 1.8, bossPos.z),
      0xff2630,
      16,
      duration * 0.85
    );
  }

  /**
   * M3: Spawns 3-4 fading ink-silhouette afterimages along Ghoststep dash path.
   */
  spawnAfterimages(startPos, endPos, yaw, count = 4) {
    let spawned = 0;
    for (let i = 0; i < this.afterimages.length && spawned < count; i++) {
      const img = this.afterimages[i];
      if (!img.active) {
        const t = spawned / Math.max(1, count - 1);
        img.active = true;
        img.age = 0;
        img.life = 0.45 + t * 0.18;
        img.root.position.lerpVectors(startPos, endPos, t * 0.85);
        img.root.rotation.y = yaw;
        img.root.visible = true;
        img.mat.color.setHex(spawned % 2 === 0 ? 0x38b6ff : 0x16293d);
        img.mat.opacity = 0.72;
        spawned++;
      }
    }

    this._triggerFlash(endPos.clone().setY(1.2), 0x4cc9ff, 14, 0.25);
    this._triggerRing(endPos.clone().setY(0.16), 0x4cc9ff, 6.2, 0.34, true);
  }

  /**
   * M3: Golden ink burst for Perfect Dodge against Red Flash.
   */
  spawnPerfectDodgeBurst(pos) {
    const center = pos.clone().setY(1.1);
    this.spawnSparks(center, new THREE.Vector3(0, 1, 0), true, 0xffd76e);
    this._triggerRing(pos.clone().setY(0.14), 0xffd76e, 5.8, 0.32, true);
  }

  update(dt) {
    const lookTarget = new THREE.Vector3();

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;

      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }

      p.vel.y -= p.gravity * dt;
      p.vel.multiplyScalar(1 - 1.8 * dt);
      p.mesh.position.addScaledVector(p.vel, dt);

      if (p.mesh.position.y < 0.03) {
        p.mesh.position.y = 0.03;
        p.vel.y *= -0.3;
        p.vel.x *= 0.6;
        p.vel.z *= 0.6;
      }

      const t = p.age / p.life;
      p.mat.opacity = 1 - t;

      if (p.kind === 'spark') {
        lookTarget.copy(p.mesh.position).add(p.vel);
        p.mesh.lookAt(lookTarget);
        const stretch = 0.6 + p.vel.length() * 0.12;
        p.mesh.scale.set(
          p.baseScale * (1 - t * 0.5),
          p.baseScale * (1 - t * 0.5),
          p.baseScale * stretch
        );
      } else {
        p.mesh.rotation.x += dt * 7;
        p.mesh.rotation.y += dt * 5;
        p.mesh.scale.setScalar(p.baseScale * (1 - t * 0.65));
      }
    }

    // Update Ghoststep afterimages
    for (let i = 0; i < this.afterimages.length; i++) {
      const img = this.afterimages[i];
      if (!img.active) continue;
      img.age += dt;
      if (img.age >= img.life) {
        img.active = false;
        img.root.visible = false;
        continue;
      }
      const t = img.age / img.life;
      img.mat.opacity = (1 - t) * 0.72;
      img.root.scale.setScalar(1 + t * 0.08);
    }

    // Update forward crescent slash waves
    for (let i = 0; i < this.slashWaves.length; i++) {
      const w = this.slashWaves[i];
      if (!w.active) continue;
      w.age += dt;
      if (w.age >= w.life) {
        w.active = false;
        w.mesh.visible = false;
        continue;
      }
      w.mesh.position.addScaledVector(w.vel, dt);
      const t = w.age / w.life;
      w.mesh.scale.setScalar(0.95 + t * 1.1);
      w.mat.opacity = (1 - t) * 0.9;
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      const f = this.flashTimer / this.flashDuration;
      this.flashLight.intensity = this.flashMaxIntensity * f * f;
    }

    if (this.ringTimer > 0) {
      this.ringTimer = Math.max(0, this.ringTimer - dt);
      const t = 1 - this.ringTimer / this.ringDuration;
      const scale = 0.4 + t * this.ringMaxScale;
      this.ringMesh.scale.setScalar(scale);
      this.ringMat.opacity = (1 - t) * 0.88;
      if (this.ringTimer <= 0) {
        this.ringMesh.visible = false;
      }
    }

    if (this.redArcTimer > 0) {
      this.redArcTimer = Math.max(0, this.redArcTimer - dt);
      const p = 1 - this.redArcTimer / this.redArcDuration;
      const pulse = 0.55 + 0.45 * Math.sin(p * Math.PI * 6);
      this.redArcMat.opacity = (1 - p * 0.35) * pulse * 0.65;
      this.redArcMesh.scale.setScalar(0.85 + p * 0.22);
      if (this.redArcTimer <= 0) {
        this.redArcMesh.visible = false;
      }
    }
  }
}
