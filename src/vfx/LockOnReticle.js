import * as THREE from 'three';

function createCalligraphyRingTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size * 0.5;

  ctx.clearRect(0, 0, size, size);

  // Outer brushed Enso ink arc with tapered bristle ends
  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = 6 - i * 1.1;
    ctx.beginPath();
    ctx.arc(half, half, 102 + (i - 1.5) * 2.2, 0.25 + i * 0.05, Math.PI * 1.82 - i * 0.04);
    ctx.stroke();
  }

  // 4 cardinal calligraphy brush ticks
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2;
    ctx.save();
    ctx.translate(half + Math.cos(a) * 86, half + Math.sin(a) * 86);
    ctx.rotate(a);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-10, -2.5, 20, 5);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Diegetic 3D World-Space Sumi-e Lock-On Reticle projected beneath/around the locked enemy.
 * Pulses crimson when target posture is near breaking (<= 32%) and gold when staggered.
 */
export class LockOnReticle {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.visible = false;

    const ringTex = createCalligraphyRingTexture();

    this.outerMat = new THREE.MeshBasicMaterial({
      map: ringTex,
      color: 0xf4ead6,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.outerRing = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), this.outerMat);
    this.outerRing.rotation.x = -Math.PI / 2;
    this.outerRing.position.y = 0.09;
    this.group.add(this.outerRing);

    this.innerMat = new THREE.MeshBasicMaterial({
      map: ringTex,
      color: 0xdba33b,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.innerRing = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), this.innerMat);
    this.innerRing.rotation.x = -Math.PI / 2;
    this.innerRing.position.y = 0.11;
    this.group.add(this.innerRing);

    this.time = 0;
    scene.add(this.group);
  }

  update(dt, targetEntity = null, mode = 'hard') {
    if (!targetEntity || targetEntity.isDead) {
      this.group.visible = false;
      return;
    }

    this.time += dt;
    this.group.visible = true;
    this.group.position.set(
      targetEntity.position.x,
      targetEntity.position.y + 0.04,
      targetEntity.position.z
    );

    const posRatio =
      targetEntity.maxPosture > 0 ? targetEntity.posture / targetEntity.maxPosture : 1;
    const nearBreak = !targetEntity.isStaggered && posRatio <= 0.32;

    if (mode === 'soft') {
      // Subtle, crisp Soft-Target Ground Ring (distinct from bold Hard Lock-On ring)
      const breathe = 0.88 + Math.sin(this.time * 4.2) * 0.04;
      this.outerMat.color.setHex(nearBreak ? 0xff4c54 : 0xf4ead6);
      this.outerMat.opacity = nearBreak ? 0.65 : 0.46;
      this.outerRing.scale.setScalar(breathe);
      this.innerRing.visible = false;
      this.outerRing.rotation.z += dt * 0.55;
      return;
    }

    this.innerRing.visible = true;
    this.outerMat.opacity = 0.9;

    if (targetEntity.isStaggered) {
      const pulse = 1.0 + Math.sin(this.time * 12) * 0.12;
      this.outerMat.color.setHex(0xffd24d);
      this.innerMat.color.setHex(0xff3842);
      this.outerRing.scale.setScalar(1.18 * pulse);
      this.innerRing.scale.setScalar(1.1 * pulse);
    } else if (nearBreak) {
      const pulse = 1.0 + Math.sin(this.time * 14) * 0.14;
      this.outerMat.color.setHex(0xff2a36);
      this.innerMat.color.setHex(0xff7452);
      this.outerRing.scale.setScalar(1.06 * pulse);
      this.innerRing.scale.setScalar(1.02 * pulse);
    } else {
      const breathe = 1.0 + Math.sin(this.time * 3.4) * 0.04;
      this.outerMat.color.setHex(0x161922);
      this.innerMat.color.setHex(0xe6b347);
      this.outerRing.scale.setScalar(breathe);
      this.innerRing.scale.setScalar(1 / breathe);
    }

    const rotSpeed = nearBreak || targetEntity.isStaggered ? 2.4 : 0.95;
    this.outerRing.rotation.z += dt * rotSpeed;
    this.innerRing.rotation.z -= dt * (rotSpeed * 1.45);
  }
}
