import * as THREE from 'three';

const MAX_PARTICLES = 180;

export class ImpactVFX {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];

    const sparkGeo = new THREE.BoxGeometry(0.032, 0.032, 0.24);
    const inkGeo = new THREE.OctahedronGeometry(0.065, 0);

    this.sparkMat = new THREE.MeshBasicMaterial({
      color: 0xffd678,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.inkDarkMat = new THREE.MeshBasicMaterial({
      color: 0x0b0c10,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });

    this.inkCrimsonMat = new THREE.MeshBasicMaterial({
      color: 0xc9262e,
      transparent: true,
      opacity: 0.9,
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

    // Dynamic impact flash light (sparks / posture breaks)
    this.flashLight = new THREE.PointLight(0xffcb6b, 0, 10, 2);
    this.scene.add(this.flashLight);
    this.flashTimer = 0;
    this.flashDuration = 0.14;
    this.flashMaxIntensity = 0;

    // Expanding shockwave ring for deflects & posture breaks
    const ringGeo = new THREE.RingGeometry(0.2, 0.36, 32);
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd275,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ringMesh = new THREE.Mesh(ringGeo, this.ringMat);
    this.ringMesh.visible = false;
    this.scene.add(this.ringMesh);
    this.ringTimer = 0;
    this.ringDuration = 0.28;
    this.ringMaxScale = 5.5;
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
    this.ringMesh.scale.setScalar(0.5);
    if (horizontal) {
      this.ringMesh.rotation.set(-Math.PI / 2, 0, 0);
    } else {
      this.ringMesh.rotation.set(Math.random() * 0.4, Math.random() * Math.PI, 0);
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

  spawnSparks(pos, direction, isDeflect = false) {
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
      const color = isDeflect
        ? i % 3 === 0
          ? 0xffffff
          : 0xffcf5a
        : 0xe6b45c;
      this._spawn('spark', pos, vel, 0.22 + Math.random() * 0.2, scale, color);
    }

    this._triggerFlash(pos, isDeflect ? 0xffe08a : 0xffb347, isDeflect ? 13 : 6.5, isDeflect ? 0.16 : 0.1);
    if (isDeflect) {
      this._triggerRing(pos, 0xffd76e, 4.8, 0.24, false);
    }
  }

  spawnPostureBreak(pos, colorHex = 0xe83238) {
    const up = new THREE.Vector3(0, 1, 0);
    this.spawnSparks(pos, up, true);
    this.spawnInkHit(pos, up, true);
    this._triggerFlash(pos, colorHex, 16, 0.24);
    this._triggerRing(
      new THREE.Vector3(pos.x, 0.18, pos.z),
      colorHex,
      8.5,
      0.38,
      true
    );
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
        // Align spark streak along velocity vector
        lookTarget.copy(p.mesh.position).add(p.vel);
        p.mesh.lookAt(lookTarget);
        const stretch = 0.6 + p.vel.length() * 0.12;
        p.mesh.scale.set(p.baseScale * (1 - t * 0.5), p.baseScale * (1 - t * 0.5), p.baseScale * stretch);
      } else {
        p.mesh.rotation.x += dt * 7;
        p.mesh.rotation.y += dt * 5;
        p.mesh.scale.setScalar(p.baseScale * (1 - t * 0.65));
      }
    }

    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      const f = this.flashTimer / this.flashDuration;
      this.flashLight.intensity = this.flashMaxIntensity * f * f;
    }

    if (this.ringTimer > 0) {
      this.ringTimer = Math.max(0, this.ringTimer - dt);
      const t = 1 - this.ringTimer / this.ringDuration;
      const scale = 0.5 + t * this.ringMaxScale;
      this.ringMesh.scale.setScalar(scale);
      this.ringMat.opacity = (1 - t) * 0.85;
      if (this.ringTimer <= 0) {
        this.ringMesh.visible = false;
      }
    }
  }
}
