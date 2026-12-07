import * as THREE from 'three';
import { getTerrainHeight } from '../world/OpenWorld.js';

const MIN_PITCH = THREE.MathUtils.degToRad(-12);
const MAX_PITCH = THREE.MathUtils.degToRad(58);

export class LockOnCamera {
  constructor(aspect) {
    this.baseFov = 46;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, aspect, 0.1, 240);

    this.isLockedOn = false;

    // Damped target & current Free Exploration angles (weighty Elden Ring / Sekiro feel)
    this.targetFreeYaw = Math.PI;
    this.targetFreePitch = 0.26;
    this.freeYaw = Math.PI;
    this.freePitch = 0.26;

    // Subtle mouse framing nudge while locked on (springs smoothly back to 0)
    this.lockNudgeX = 0;
    this.lockNudgeY = 0;

    this._orbitDir = new THREE.Vector3(0, 0, -1);
    this._currentPos = new THREE.Vector3(0, 4.0, 28);
    this._currentLookAt = new THREE.Vector3(0, 1.5, 20);

    this._tempToBoss = new THREE.Vector3();
    this._tempRight = new THREE.Vector3();
    this._tempDesiredPos = new THREE.Vector3();
    this._tempDesiredLook = new THREE.Vector3();
    this._shakeOffset = new THREE.Vector3();
    this._recoilOffset = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);

    this.trauma = 0;
    this.shakeTime = 0;

    this.motionFovBoost = 0;
    this.fovPunchTimer = 0;
    this.fovPunchDuration = 0.22;
    this.fovPunchDelta = 0;

    this.execZoomTimer = 0;
    this.execZoomDuration = 0.65;

    this.creatorAngle = 0.35;
    this.initialized = false;
  }

  resize(aspect) {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  setLockedOn(locked) {
    if (this.isLockedOn === locked) return;
    this.isLockedOn = locked;
    this.lockNudgeX = 0;
    this.lockNudgeY = 0;
    if (!locked) {
      const currentYaw = Math.atan2(this._orbitDir.x, this._orbitDir.z);
      this.targetFreeYaw = currentYaw;
      this.freeYaw = currentYaw;
    }
  }

  addOrbitDelta(deltaYaw, deltaPitch = 0) {
    if (this.isLockedOn) {
      // Subtle framing nudge during Lock-On without breaking target lock
      this.lockNudgeX = THREE.MathUtils.clamp(this.lockNudgeX + deltaYaw * 1.4, -0.75, 0.75);
      this.lockNudgeY = THREE.MathUtils.clamp(this.lockNudgeY - deltaPitch * 1.1, -0.45, 0.55);
      return;
    }

    this.targetFreeYaw -= deltaYaw;
    this.targetFreePitch = THREE.MathUtils.clamp(
      this.targetFreePitch + deltaPitch,
      MIN_PITCH,
      MAX_PITCH
    );
  }

  addTrauma(amount) {
    this.trauma = Math.min(1.0, this.trauma + amount);
  }

  addDirectionalRecoil(worldDir, strength = 0.24) {
    if (!worldDir) return;
    this._recoilOffset.addScaledVector(worldDir, strength);
    if (this._recoilOffset.length() > 0.45) {
      this._recoilOffset.setLength(0.45);
    }
  }

  setMotionFov(isFast = false) {
    this.motionFovBoost = isFast ? 4.0 : 0.0;
  }

  triggerFovPunch(delta = -3.0, duration = 0.22) {
    this.fovPunchDelta = delta;
    this.fovPunchDuration = duration;
    this.fovPunchTimer = duration;
  }

  triggerExecutionZoom(duration = 0.72) {
    this.execZoomDuration = duration;
    this.execZoomTimer = duration;
  }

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
    this._recoilOffset.lerp(new THREE.Vector3(), 1 - Math.exp(-18 * dt));

    let targetFov = this.baseFov + this.motionFovBoost;
    if (this.fovPunchTimer > 0) {
      this.fovPunchTimer = Math.max(0, this.fovPunchTimer - dt);
      const fp = this.fovPunchTimer / Math.max(0.01, this.fovPunchDuration);
      targetFov += Math.sin(fp * Math.PI) * this.fovPunchDelta;
    }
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

    this.camera.position.copy(this._currentPos).add(this._shakeOffset).add(this._recoilOffset);
    this.camera.lookAt(
      this._currentLookAt.x + this._shakeOffset.x * 0.45 + this._recoilOffset.x * 0.35,
      this._currentLookAt.y + this._shakeOffset.y * 0.45 + this._recoilOffset.y * 0.35,
      this._currentLookAt.z + this._recoilOffset.z * 0.35
    );
  }

  updateShakeOnly(dt) {
    this._applyCameraTransform(dt);
  }

  updateCreatorPreview(dt, playerPos) {
    this.creatorAngle += dt * 0.55;
    const radius = 3.6;
    const desiredPos = new THREE.Vector3(
      playerPos.x + Math.sin(this.creatorAngle) * radius,
      playerPos.y + 1.55,
      playerPos.z + Math.cos(this.creatorAngle) * radius
    );
    const right = new THREE.Vector3(
      Math.cos(this.creatorAngle),
      0,
      -Math.sin(this.creatorAngle)
    );
    const desiredLook = new THREE.Vector3(
      playerPos.x + right.x * 0.65,
      playerPos.y + 1.18,
      playerPos.z + right.z * 0.65
    );

    this._currentPos.lerp(desiredPos, 1 - Math.exp(-8 * dt));
    this._currentLookAt.lerp(desiredLook, 1 - Math.exp(-8 * dt));
    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLookAt);
  }

  update(dt, playerPos, bossPos = null) {
    if (this.isLockedOn && bossPos) {
      // Gently decay lock-on mouse framing nudge back to center
      const nudgeDecay = 1 - Math.exp(-4.5 * dt);
      this.lockNudgeX = THREE.MathUtils.lerp(this.lockNudgeX, 0, nudgeDecay);
      this.lockNudgeY = THREE.MathUtils.lerp(this.lockNudgeY, 0, nudgeDecay);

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
      const shoulderOffset = 1.1 + this.lockNudgeX;

      this._tempDesiredPos
        .copy(playerPos)
        .addScaledVector(this._orbitDir, -pullback)
        .addScaledVector(this._tempRight, shoulderOffset);
      this._tempDesiredPos.y = playerPos.y + height + this.lockNudgeY;

      const bossWeight = THREE.MathUtils.clamp(0.58 - dist * 0.012, 0.42, 0.6);
      this._tempDesiredLook.lerpVectors(playerPos, bossPos, bossWeight);
      this._tempDesiredLook.y = Math.max(playerPos.y, bossPos.y) + 1.38;
    } else {
      // Exponential angular damping for buttery 360-degree Free Exploration camera
      const angleBlend = 1 - Math.exp(-16 * dt);
      this.freeYaw += (this.targetFreeYaw - this.freeYaw) * angleBlend;
      this.freePitch += (this.targetFreePitch - this.freePitch) * angleBlend;

      const dist = 6.6;
      const horiz = Math.cos(this.freePitch) * dist;
      const vert = Math.sin(this.freePitch) * dist + 1.65;

      const fwdX = Math.sin(this.freeYaw);
      const fwdZ = Math.cos(this.freeYaw);
      this._orbitDir.set(fwdX, 0, fwdZ);

      this._tempDesiredPos.set(
        playerPos.x - fwdX * horiz,
        playerPos.y + vert,
        playerPos.z - fwdZ * horiz
      );
      this._tempDesiredLook.set(
        playerPos.x + fwdX * 1.4,
        playerPos.y + 1.5,
        playerPos.z + fwdZ * 1.4
      );
    }

    // Ground-collision height clamp so camera never clips underground on slopes or bridges
    const minCamY = getTerrainHeight(this._tempDesiredPos.x, this._tempDesiredPos.z) + 1.2;
    if (this._tempDesiredPos.y < minCamY) {
      this._tempDesiredPos.y = minCamY;
    }

    if (!this.initialized) {
      this._currentPos.copy(this._tempDesiredPos);
      this._currentLookAt.copy(this._tempDesiredLook);
      this.initialized = true;
    } else {
      const posBlend = 1 - Math.exp(-8.5 * dt);
      const lookBlend = 1 - Math.exp(-10.5 * dt);
      this._currentPos.lerp(this._tempDesiredPos, posBlend);
      this._currentLookAt.lerp(this._tempDesiredLook, lookBlend);
    }

    this._applyCameraTransform(dt);
  }
}
