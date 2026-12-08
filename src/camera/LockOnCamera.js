import * as THREE from 'three';
import { getTerrainHeight } from '../world/OpenWorld.js';

const MIN_PITCH = THREE.MathUtils.degToRad(-8);
const MAX_PITCH = THREE.MathUtils.degToRad(52);

export class LockOnCamera {
  constructor(aspect) {
    this.baseFov = 48;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, aspect, 0.12, 2600);

    this.isLockedOn = false;

    // Damped target & current Free Exploration angles (facing NE across Sakura Sanctuary, Shrine framed beside)
    this.targetFreeYaw = Math.PI - 0.34;
    this.targetFreePitch = 0.24;
    this.freeYaw = Math.PI - 0.34;
    this.freePitch = 0.24;
    this.currentBoomDist = 6.8;
    this._orbitIdleTimer = 0;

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

  setFreeOrientation(yaw, pitch = 0.24) {
    this.targetFreeYaw = yaw;
    this.freeYaw = yaw;
    this.targetFreePitch = pitch;
    this.freePitch = pitch;
    this.initialized = false;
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
    this._orbitIdleTimer = 0;
    if (this.isLockedOn) {
      // Subtle framing nudge during manual Hard Lock-On without breaking target lock
      this.lockNudgeX = THREE.MathUtils.clamp(this.lockNudgeX + deltaYaw * 1.2, -0.75, 0.75);
      this.lockNudgeY = THREE.MathUtils.clamp(this.lockNudgeY - deltaPitch * 0.9, -0.45, 0.55);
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

  /**
   * M19: Dedicated Sparring Dojo Face-Off Showcase Framing.
   * Keeps BOTH the player warrior AND the selected boss/opponent clearly visible side-by-side
   * in the unobstructed right-center viewport without ever panning away from the boss!
   */
  setDojoShowcaseView(dt, playerPos, opponentPos, instant = false) {
    if (!playerPos) return;
    const opp = opponentPos || playerPos;
    const midX = (playerPos.x + opp.x) * 0.5;
    const midY = Math.max(playerPos.y, opp.y) + 1.45;
    const midZ = (playerPos.z + opp.z) * 0.5;

    const toOppX = opp.x - playerPos.x;
    const toOppZ = opp.z - playerPos.z;
    const sep = Math.max(3.5, Math.hypot(toOppX, toOppZ));
    const dirX = sep > 0.01 ? toOppX / sep : 0;
    const dirZ = sep > 0.01 ? toOppZ / sep : -1;
    // Perpendicular flank vector facing cleanly from the right side of the duel axis
    const flankX = -dirZ;
    const flankZ = dirX;

    this.creatorAngle += dt * 0.45;
    const gentleSway = Math.sin(this.creatorAngle) * 0.55;
    const dist = THREE.MathUtils.clamp(sep * 0.92 + 4.2, 7.6, 11.4);

    // Offset look target slightly toward the left so both fighters appear clearly right of the Dojo card!
    const desiredPos = new THREE.Vector3(
      midX + flankX * dist + dirX * (gentleSway - 0.85),
      midY + 1.55 + Math.sin(this.creatorAngle * 0.7) * 0.12,
      midZ + flankZ * dist + dirZ * (gentleSway - 0.85)
    );
    const desiredLook = new THREE.Vector3(
      midX - dirX * 1.15,
      midY + 0.15,
      midZ - dirZ * 1.15
    );

    if (instant) {
      this._currentPos.copy(desiredPos);
      this._currentLookAt.copy(desiredLook);
    } else {
      const k = 1 - Math.exp(-7.5 * dt);
      this._currentPos.lerp(desiredPos, k);
      this._currentLookAt.lerp(desiredLook, k);
    }
    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLookAt);
  }

  /**
   * M25: Dramatic skippable Boss Intro Camera Sweep (2.4s low-to-heroic orbit around the boss).
   */
  updateBossIntroSweep(dt, bossPos, playerPos, progress01) {
    if (!bossPos) return;
    const t = THREE.MathUtils.clamp(progress01, 0, 1);
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const toPlayerX = playerPos ? playerPos.x - bossPos.x : 0;
    const toPlayerZ = playerPos ? playerPos.z - bossPos.z : 1;
    const baseYaw = Math.atan2(toPlayerX, toPlayerZ);

    // Sweeps from low left-flank (-0.95 rad) across the boss's face to right-high (+0.65 rad)
    const sweepYaw = baseYaw - 0.95 + ease * 1.6;
    const radius = THREE.MathUtils.lerp(7.6, 5.4, Math.sin(ease * Math.PI));
    const camHeight = THREE.MathUtils.lerp(1.45, 3.35, ease);

    const desiredX = bossPos.x + Math.sin(sweepYaw) * radius;
    const desiredZ = bossPos.z + Math.cos(sweepYaw) * radius;
    const groundY = getTerrainHeight(desiredX, desiredZ);
    const desiredY = Math.max(bossPos.y + camHeight, groundY + 1.05);

    this._tempDesiredPos.set(desiredX, desiredY, desiredZ);
    this._tempDesiredLook.set(bossPos.x, bossPos.y + THREE.MathUtils.lerp(1.85, 2.35, ease), bossPos.z);

    const k = 1 - Math.exp(-9.5 * Math.max(0.008, dt));
    this._currentPos.lerp(this._tempDesiredPos, k);
    this._currentLookAt.lerp(this._tempDesiredLook, k);

    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLookAt);
  }

  /**
   * M25: Free Orbit / Pan / Zoom / FOV Sumi-e Photo Mode Camera.
   */
  updatePhotoModeCamera(dt, state, anchorPos) {
    if (!state || !anchorPos) return;
    const cosP = Math.cos(state.pitch);
    const sinP = Math.sin(state.pitch);
    const lookX = anchorPos.x + state.panX;
    const lookY = anchorPos.y + 1.45 + state.panY;
    const lookZ = anchorPos.z + state.panZ;

    const camX = lookX + Math.sin(state.yaw) * cosP * state.dist;
    const camY = lookY + sinP * state.dist;
    const camZ = lookZ + Math.cos(state.yaw) * cosP * state.dist;
    const groundY = getTerrainHeight(camX, camZ) + 0.45;

    this._tempDesiredPos.set(camX, Math.max(camY, groundY), camZ);
    this._tempDesiredLook.set(lookX, lookY, lookZ);

    const k = 1 - Math.exp(-16 * Math.max(0.008, dt));
    this._currentPos.lerp(this._tempDesiredPos, k);
    this._currentLookAt.lerp(this._tempDesiredLook, k);

    if (Math.abs(this.camera.fov - state.fov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, state.fov, k);
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLookAt);
  }

  update(dt, playerPos, bossPos = null, { isSprintingForward = false } = {}) {
    this._orbitIdleTimer += dt;

    if (this.isLockedOn && bossPos) {
      // Optional manual Hard Lock-On: smooth, non-disorienting framing of both player & target
      const nudgeDecay = 1 - Math.exp(-4.0 * dt);
      this.lockNudgeX = THREE.MathUtils.lerp(this.lockNudgeX, 0, nudgeDecay);
      this.lockNudgeY = THREE.MathUtils.lerp(this.lockNudgeY, 0, nudgeDecay);

      this._tempToBoss.subVectors(bossPos, playerPos);
      this._tempToBoss.y = 0;
      const dist = this._tempToBoss.length();

      if (dist > 0.2) {
        this._tempToBoss.divideScalar(dist);
      } else {
        this._tempToBoss.copy(this._orbitDir);
      }

      if (!this.initialized) {
        this._orbitDir.copy(this._tempToBoss);
      } else {
        // Gentle angular tracking so close strafing never violently whips the camera
        const orbitBlend = 1 - Math.exp(-3.6 * dt);
        this._orbitDir.lerp(this._tempToBoss, orbitBlend).normalize();
      }

      this._tempRight.crossVectors(this._orbitDir, this._up).normalize();

      const zoomPull = this.execZoomTimer > 0 ? 1.1 : 0;
      const pullback = THREE.MathUtils.clamp(5.8 + dist * 0.16 - zoomPull, 4.6, 8.2);
      const height = THREE.MathUtils.clamp(2.65 + dist * 0.06 - zoomPull * 0.25, 2.2, 3.8);
      const shoulderOffset = 1.05 + this.lockNudgeX;

      this._tempDesiredPos
        .copy(playerPos)
        .addScaledVector(this._orbitDir, -pullback)
        .addScaledVector(this._tempRight, shoulderOffset);
      this._tempDesiredPos.y = playerPos.y + height + this.lockNudgeY;

      const bossWeight = THREE.MathUtils.clamp(0.46 - dist * 0.008, 0.34, 0.5);
      this._tempDesiredLook.lerpVectors(playerPos, bossPos, bossWeight);
      this._tempDesiredLook.y = Math.max(playerPos.y, bossPos.y) + 1.55;
    } else {
      // Default Free Third-Person Camera: smooth critically-damped follow + gentle sprint pitch level
      if (isSprintingForward && this._orbitIdleTimer > 0.65) {
        this.targetFreePitch = THREE.MathUtils.lerp(
          this.targetFreePitch,
          0.24,
          1 - Math.exp(-1.6 * dt)
        );
      }

      const angleBlend = 1 - Math.exp(-14 * dt);
      this.freeYaw += (this.targetFreeYaw - this.freeYaw) * angleBlend;
      this.freePitch += (this.targetFreePitch - this.freePitch) * angleBlend;

      const fwdX = Math.sin(this.freeYaw);
      const fwdZ = Math.cos(this.freeYaw);
      this._orbitDir.set(fwdX, 0, fwdZ);

      const pivotX = playerPos.x;
      const pivotY = playerPos.y + 1.68;
      const pivotZ = playerPos.z;

      // Smooth spherical terrain pull-in along the camera boom so slopes never cause jarring snaps
      const maxBoom = 6.8;
      let safeBoom = maxBoom;
      const cosP = Math.cos(this.freePitch);
      const sinP = Math.sin(this.freePitch);

      for (let s = 1; s <= 4; s++) {
        const frac = s / 4;
        const testDist = maxBoom * frac;
        const tx = pivotX - fwdX * cosP * testDist;
        const tz = pivotZ - fwdZ * cosP * testDist;
        const ty = pivotY + sinP * testDist;
        const groundY = getTerrainHeight(tx, tz) + 0.95;
        if (ty < groundY) {
          safeBoom = Math.min(safeBoom, Math.max(2.6, testDist * 0.82));
        }
      }

      const boomSpeed = safeBoom < this.currentBoomDist ? 14 : 5.5;
      this.currentBoomDist = THREE.MathUtils.lerp(
        this.currentBoomDist,
        safeBoom,
        1 - Math.exp(-boomSpeed * dt)
      );

      const horiz = cosP * this.currentBoomDist;
      const vert = sinP * this.currentBoomDist;

      this._tempDesiredPos.set(
        pivotX - fwdX * horiz,
        pivotY + vert,
        pivotZ - fwdZ * horiz
      );
      // Look slightly above upper torso & forward so incoming enemies and vistas stay framed cleanly
      this._tempDesiredLook.set(
        pivotX + fwdX * 1.9,
        pivotY + 0.12,
        pivotZ + fwdZ * 1.9
      );
    }

    // Final gentle ground safety lift
    const minCamY = getTerrainHeight(this._tempDesiredPos.x, this._tempDesiredPos.z) + 0.95;
    if (this._tempDesiredPos.y < minCamY) {
      this._tempDesiredPos.y = minCamY;
    }

    if (!this.initialized) {
      this._currentPos.copy(this._tempDesiredPos);
      this._currentLookAt.copy(this._tempDesiredLook);
      this.initialized = true;
    } else {
      const posBlend = 1 - Math.exp(-10.5 * dt);
      const lookBlend = 1 - Math.exp(-12.5 * dt);
      this._currentPos.lerp(this._tempDesiredPos, posBlend);
      this._currentLookAt.lerp(this._tempDesiredLook, lookBlend);
    }

    this._applyCameraTransform(dt);
  }
}
