import * as THREE from 'three';

export class LockOnCamera {
  constructor(aspect) {
    this.baseFov = 46;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, aspect, 0.1, 140);

    this._orbitDir = new THREE.Vector3(0, 0, -1);
    this._currentPos = new THREE.Vector3(0, 3.2, 9.5);
    this._currentLookAt = new THREE.Vector3(0, 1.4, -1.5);

    this._tempToBoss = new THREE.Vector3();
    this._tempRight = new THREE.Vector3();
    this._tempDesiredPos = new THREE.Vector3();
    this._tempDesiredLook = new THREE.Vector3();
    this._shakeOffset = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);

    // Trauma-based camera shake
    this.trauma = 0;
    this.shakeTime = 0;

    // Dramatic execution zoom
    this.execZoomTimer = 0;
    this.execZoomDuration = 0.65;

    this.initialized = false;
  }

  resize(aspect) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  addTrauma(amount) {
    this.trauma = Math.min(1.0, this.trauma + amount);
  }

  triggerExecutionZoom(duration = 0.72) {
    this.execZoomDuration = duration;
    this.execZoomTimer = duration;
  }

  /**
   * Returns camera-relative planar forward & right vectors for WASD movement.
   */
  getPlanarBasis() {
    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 0.0001) {
      forward.set(0, 0, -1);
    } else {
      forward.normalize();
    }

    const right = new THREE.Vector3().crossVectors(forward, this._up).normalize();
    return { forward, right };
  }

  _applyCameraTransform(dt) {
    this.shakeTime += dt;
    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - dt * 2.2);
    }

    const shake = this.trauma * this.trauma;
    const maxOffset = 0.34 * shake;
    this._shakeOffset.set(
      (Math.sin(this.shakeTime * 57.3) + Math.cos(this.shakeTime * 89.1)) * 0.5 * maxOffset,
      (Math.cos(this.shakeTime * 64.7) + Math.sin(this.shakeTime * 103.5)) * 0.5 * maxOffset,
      Math.sin(this.shakeTime * 48.2) * 0.35 * maxOffset
    );

    // Execution FOV zoom
    let targetFov = this.baseFov;
    if (this.execZoomTimer > 0) {
      this.execZoomTimer = Math.max(0, this.execZoomTimer - dt);
      const p = this.execZoomTimer / this.execZoomDuration;
      const zoomCurve = Math.sin(p * Math.PI);
      targetFov = this.baseFov - zoomCurve * 11.5;
    }

    if (Math.abs(this.camera.fov - targetFov) > 0.02) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 1 - Math.exp(-14 * dt));
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this._currentPos).add(this._shakeOffset);
    this.camera.lookAt(
      this._currentLookAt.x + this._shakeOffset.x * 0.45,
      this._currentLookAt.y + this._shakeOffset.y * 0.45,
      this._currentLookAt.z
    );
  }

  /**
   * Keeps trauma shake responsive during hitstop freeze-frames.
   */
  updateShakeOnly(dt) {
    this._applyCameraTransform(dt);
  }

  update(dt, playerPos, bossPos) {
    this._tempToBoss.subVectors(bossPos, playerPos);
    this._tempToBoss.y = 0;
    const dist = this._tempToBoss.length();

    if (dist > 0.05) {
      this._tempToBoss.divideScalar(dist);
    } else {
      this._tempToBoss.copy(this._orbitDir);
    }

    if (!this.initialized) {
      this._orbitDir.copy(this._tempToBoss);
    } else {
      const orbitBlend = 1 - Math.exp(-5.5 * dt);
      this._orbitDir.lerp(this._tempToBoss, orbitBlend).normalize();
    }

    this._tempRight.crossVectors(this._orbitDir, this._up).normalize();

    const zoomPull = this.execZoomTimer > 0 ? 1.15 : 0;
    const pullback = THREE.MathUtils.clamp(5.4 + dist * 0.16 - zoomPull, 4.1, 7.6);
    const height = THREE.MathUtils.clamp(2.55 + dist * 0.07 - zoomPull * 0.3, 2.1, 3.65);
    const shoulderOffset = 1.1;

    this._tempDesiredPos
      .copy(playerPos)
      .addScaledVector(this._orbitDir, -pullback)
      .addScaledVector(this._tempRight, shoulderOffset);
    this._tempDesiredPos.y = height;

    const bossWeight = THREE.MathUtils.clamp(0.58 - dist * 0.012, 0.42, 0.6);
    this._tempDesiredLook.lerpVectors(playerPos, bossPos, bossWeight);
    this._tempDesiredLook.y = 1.38;

    if (!this.initialized) {
      this._currentPos.copy(this._tempDesiredPos);
      this._currentLookAt.copy(this._tempDesiredLook);
      this.initialized = true;
    } else {
      const posBlend = 1 - Math.exp(-6.8 * dt);
      const lookBlend = 1 - Math.exp(-8.5 * dt);
      this._currentPos.lerp(this._tempDesiredPos, posBlend);
      this._currentLookAt.lerp(this._tempDesiredLook, lookBlend);
    }

    this._applyCameraTransform(dt);
  }
}
