import * as THREE from 'three';
import {
  WATER_LEVEL,
  WORLD_BOUND,
  getGroundOnlyHeight,
  getTerrainHeight,
  getWaterSurfaceAt,
  queryNearbyColliders,
  resolveWorldCollision,
} from './OpenWorld.js';

const SWIM_ENTER_DEPTH = 1.05;
const SWIM_EXIT_DEPTH = 0.82;
const CLIMB_SLOPE_THRESHOLD = 0.72;
const CLIMB_SLOPE_RELEASE = 0.38;
const MAX_RIPPLES = 12;

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

/**
 * Dedicated Milestone 15 Traversal System:
 * - Cliff Climbing (steep terrain faces & climbable rock ledges)
 * - Automatic Ledge-Mantle Vault onto cliff plateaus
 * - Wall-Jump Kick-Off (Space while climbing)
 * - Deep River & Lake Swimming (buoyancy, breaststroke/freestyle, Shift dash, expanding water ripples)
 *
 * Strictly isolated from Fighter.js: applies defensive limb pose overrides ONLY while active.
 */
export class TraversalSystem {
  constructor({ scene, world }) {
    this.scene = scene;
    this.world = world;

    this.mode = 'grounded'; // 'grounded' | 'climbing' | 'mantling' | 'swimming'
    this.prevMode = 'grounded';

    // Climbing state
    this.wallNormal = new THREE.Vector3(0, 0, 1); // Points OUT of cliff toward player
    this.climbPhase = 0;
    this.climbDustTimer = 0;
    this.climbCooldown = 0;
    this.climbCollider = null;
    this.activeClimbTarget = null; // { kind, x, z, radius, halfW, halfD, baseY, topY, height }

    // Ledge-Mantle Vault state
    this.mantleTimer = 0;
    this.mantleDuration = 0.36;
    this.mantleStart = new THREE.Vector3();
    this.mantleEnd = new THREE.Vector3();
    this.mantleYaw = 0;

    // Swimming state
    this.swimPhase = 0;
    this.swimBobTime = 0;
    this.swimRippleTimer = 0;
    this.swimSplashTimer = 0;
    this.swimFast = false;
    this.waterSurfaceY = WATER_LEVEL;
    this.waterDepth = 0;

    // Track whether we need a one-shot neutral reset on returning to grounded
    this._needsNeutralRestore = false;

    this._buildWaterRipplePool();
  }

  get isClimbing() {
    return this.mode === 'climbing';
  }

  get isMantling() {
    return this.mode === 'mantling';
  }

  get isSwimming() {
    return this.mode === 'swimming';
  }

  get isActive() {
    return this.mode !== 'grounded';
  }

  getStatusLabel() {
    if (this.mode === 'climbing') return 'CLIMBING';
    if (this.mode === 'mantling') return 'MANTLING';
    if (this.mode === 'swimming') return this.swimFast ? 'FAST SWIM' : 'SWIMMING';
    return null;
  }

  _buildWaterRipplePool() {
    this.ripples = [];
    if (!this.scene) return;
    this.rippleGroup = new THREE.Group();
    this.scene.add(this.rippleGroup);

    const ringGeo = new THREE.RingGeometry(0.28, 0.42, 28);
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xd8f4fa,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      this.rippleGroup.add(mesh);
      this.ripples.push({
        mesh,
        mat,
        active: false,
        age: 0,
        life: 0.9,
        maxScale: 3.6,
      });
    }
  }

  _spawnRipple(x, y, z, maxScale = 3.8, life = 0.95) {
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) {
        r.active = true;
        r.age = 0;
        r.life = life;
        r.maxScale = maxScale;
        r.mesh.position.set(x, y + 0.035, z);
        r.mesh.scale.setScalar(0.45);
        r.mat.opacity = 0.72;
        r.mesh.visible = true;
        return;
      }
    }
  }

  _updateRipples(dt) {
    for (let i = 0; i < this.ripples.length; i++) {
      const r = this.ripples[i];
      if (!r.active) continue;
      r.age += dt;
      if (r.age >= r.life) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      const t = r.age / r.life;
      const eased = 1 - (1 - t) * (1 - t);
      r.mesh.scale.setScalar(0.45 + eased * r.maxScale);
      r.mat.opacity = (1 - t) * 0.68;
    }
  }

  reset(player = null) {
    this.mode = 'grounded';
    this.prevMode = 'grounded';
    this.climbCooldown = 0;
    this.climbCollider = null;
    this.activeClimbTarget = null;
    this.mantleTimer = 0;
    this.swimFast = false;
    this._needsNeutralRestore = Boolean(player);
    if (player) {
      this._restoreNeutralPose(player);
      this._needsNeutralRestore = false;
    }
  }

  /**
   * Computes ground gradient & outward slope normal at (x, z).
   */
  _sampleTerrainSlope(x, z) {
    const eps = 0.55;
    const hC = getGroundOnlyHeight(x, z);
    const hPX = getGroundOnlyHeight(x + eps, z);
    const hMX = getGroundOnlyHeight(x - eps, z);
    const hPZ = getGroundOnlyHeight(x, z + eps);
    const hMZ = getGroundOnlyHeight(x, z - eps);
    const gx = (hPX - hMX) / (2 * eps);
    const gz = (hPZ - hMZ) / (2 * eps);
    const slope = Math.hypot(gx, gz);
    // Outward normal (downhill direction, pointing away from the cliff face toward the player)
    const nx = slope > 0.001 ? -gx / slope : 0;
    const nz = slope > 0.001 ? -gz / slope : 1;
    return { height: hC, slope, gx, gz, nx, nz };
  }

  /**
   * Detects whether the player is pushing into a steep climbable cliff face or climbable rock collider.
   */
  _detectClimbSurface(player, moveWorldDir, explicitClimb = false) {
    if (this.climbCooldown > 0) return null;

    const hasMove = moveWorldDir && moveWorldDir.lengthSq() > 0.04;
    const dirX = hasMove ? moveWorldDir.x : Math.sin(player.facingYaw || 0);
    const dirZ = hasMove ? moveWorldDir.z : Math.cos(player.facingYaw || 0);
    const dirLen = Math.hypot(dirX, dirZ) || 1;
    const fx = dirX / dirLen;
    const fz = dirZ / dirLen;

    const px = player.position.x;
    const pz = player.position.z;
    const py = player.position.y + (player.airHeight || 0);

    // 1. Check solid climbable rock/cliff colliders right in front of the player
    // Strictly ignore low decorative props (< 1.35m height, lanterns, fences, posts, trees, hay)
    const NON_CLIMB_TAGS = new Set([
      'lantern',
      'fence',
      'post',
      'hay',
      'dummy',
      'anvil',
      'tree',
      'bamboo',
      'villageWell',
      'shrineApothecary',
      'chest',
    ]);
    const nearby = queryNearbyColliders(px + fx * 0.7, pz + fz * 0.7, 2.4);
    for (let i = 0; i < nearby.length; i++) {
      const c = nearby[i];
      if (!c.climbable || NON_CLIMB_TAGS.has(c.tag)) continue;
      const baseY = c.minY !== undefined ? c.minY : getGroundOnlyHeight(c.x, c.z);
      const topY = c.topY !== undefined ? c.topY : c.maxY !== undefined ? c.maxY : baseY;
      const height = topY - baseY;
      if (height < 1.35) continue; // Step over / slide past low props
      if (py > topY - 0.55) continue;
      if (c.type === 'cylinder') {
        const dx = px - c.x;
        const dz = pz - c.z;
        const dist = Math.hypot(dx, dz);
        const reach = c.radius + (player.radius || 0.5) + (explicitClimb ? 0.95 : 0.42);
        if (dist <= reach && dist > 0.05) {
          const nx = dx / dist;
          const nz = dz / dist;
          const pushInto = -(fx * nx + fz * nz);
          if (pushInto > 0.32 || explicitClimb) {
            return {
              kind: 'collider',
              collider: c,
              nx,
              nz,
              x: c.x,
              z: c.z,
              radius: c.radius,
              halfW: c.radius,
              halfD: c.radius,
              baseY,
              topY,
              height,
              anchorX: c.x + nx * (c.radius + (player.radius || 0.5) + 0.14),
              anchorZ: c.z + nz * (c.radius + (player.radius || 0.5) + 0.14),
            };
          }
        }
      } else if (c.type === 'box') {
        const dx = px - c.x;
        const dz = pz - c.z;
        const reachX = c.halfW + (player.radius || 0.5) + (explicitClimb ? 0.9 : 0.42);
        const reachZ = c.halfD + (player.radius || 0.5) + (explicitClimb ? 0.9 : 0.42);
        if (Math.abs(dx) <= reachX && Math.abs(dz) <= reachZ) {
          const penX = reachX - Math.abs(dx);
          const penZ = reachZ - Math.abs(dz);
          const nx = penX < penZ ? Math.sign(dx || 1) : 0;
          const nz = penX < penZ ? 0 : Math.sign(dz || 1);
          const pushInto = -(fx * nx + fz * nz);
          if (pushInto > 0.32 || explicitClimb) {
            return {
              kind: 'collider',
              collider: c,
              nx,
              nz,
              x: c.x,
              z: c.z,
              radius: Math.max(c.halfW, c.halfD),
              halfW: c.halfW,
              halfD: c.halfD,
              baseY,
              topY,
              height,
              anchorX: nx !== 0 ? c.x + nx * (c.halfW + (player.radius || 0.5) + 0.14) : px,
              anchorZ: nz !== 0 ? c.z + nz * (c.halfD + (player.radius || 0.5) + 0.14) : pz,
            };
          }
        }
      }
    }

    // 2. Check steep terrain cliff slope ahead (stepped plateaus, gorge walls, mountain bluffs)
    const probeDists = explicitClimb ? [0.65, 1.35, 2.05] : [0.75, 1.45];
    const hHere = getGroundOnlyHeight(px, pz);
    for (let i = 0; i < probeDists.length; i++) {
      const d = probeDists[i];
      const tx = px + fx * d;
      const tz = pz + fz * d;
      const sample = this._sampleTerrainSlope(tx, tz);
      const rise = sample.height - hHere;
      const effectiveSlope = Math.max(sample.slope, rise / Math.max(0.4, d));
      const threshold = explicitClimb ? 0.58 : CLIMB_SLOPE_THRESHOLD;

      if (effectiveSlope >= threshold && rise >= (explicitClimb ? 0.42 : 0.62)) {
        // Ensure we are actually pushing uphill into the cliff face
        const pushInto = -(fx * sample.nx + fz * sample.nz);
        if (pushInto > 0.25 || explicitClimb) {
          // Sample inward crest along -wallNormal to capture exact finite topY (prevents endless sky climb!)
          const inX = -sample.nx;
          const inZ = -sample.nz;
          let crestY = sample.height;
          for (let step = 1.0; step <= 6.0; step += 0.8) {
            const hs = getGroundOnlyHeight(px + inX * step, pz + inZ * step);
            if (hs > crestY) crestY = hs;
          }
          const cliffHeight = crestY - hHere;
          if (cliffHeight >= 1.35) {
            return {
              kind: 'terrain',
              collider: null,
              nx: sample.nx,
              nz: sample.nz,
              x: tx,
              z: tz,
              radius: 8.0,
              halfW: 8.0,
              halfD: 8.0,
              baseY: hHere,
              topY: crestY,
              height: cliffHeight,
              anchorX: px + fx * 0.12,
              anchorZ: pz + fz * 0.12,
            };
          }
        }
      }
    }

    return null;
  }

  /**
   * Main fixed-step traversal update. Call BEFORE player.update() in main.js.
   * Returns `{ handledJump, handledDodge, skipPlayerMove }` flags for main.js.
   */
  update(
    dt,
    {
      player,
      moveWorldDir,
      axes,
      sprintHeld = false,
      jumpPressed = false,
      dodgePressed = false,
      audio = null,
      impactVfx = null,
      onCallout = null,
    }
  ) {
    this._updateRipples(dt);
    if (this.climbCooldown > 0) {
      this.climbCooldown = Math.max(0, this.climbCooldown - dt);
    }

    const result = {
      handledJump: false,
      handledDodge: false,
      skipPlayerMove: false,
    };

    if (!player || player.isDead) {
      this.mode = 'grounded';
      return result;
    }

    // --- 1. LEDGE-MANTLE VAULT STATE ---
    if (this.mode === 'mantling') {
      result.skipPlayerMove = true;
      result.handledJump = jumpPressed;
      result.handledDodge = dodgePressed;
      this._updateMantling(dt, player, audio, impactVfx);
      return result;
    }

    // --- 2. DEEP WATER CHECK (Enter / Maintain Swimming) ---
    const water = getWaterSurfaceAt(player.position.x, player.position.z);
    this.waterSurfaceY = water.waterLevel;
    this.waterDepth = water.depth;

    if (this.mode === 'swimming') {
      result.skipPlayerMove = true;
      // Allow vaulting out onto a nearby steep bank or shallow shore with V (Jump)
      if (jumpPressed && water.depth < 1.55) {
        this._exitSwimmingToShore(player, moveWorldDir, audio, impactVfx, true);
        result.handledJump = true;
        return result;
      }
      // Allow latching straight from water onto a steep riverside cliff if pressing V / moving into cliff
      if (jumpPressed || (moveWorldDir && moveWorldDir.lengthSq() > 0.2 && water.depth < 1.35)) {
        const cliff = this._detectClimbSurface(player, moveWorldDir, jumpPressed);
        if (cliff) {
          this._enterClimbing(player, cliff, audio, impactVfx, onCallout);
          result.handledJump = jumpPressed;
          return result;
        }
      }
      result.handledDodge = dodgePressed;
      this._updateSwimming(dt, {
        player,
        moveWorldDir,
        sprintHeld: sprintHeld || dodgePressed,
        water,
        audio,
        impactVfx,
      });
      return result;
    }

    // --- 3. CLIFF CLIMBING STATE ---
    if (this.mode === 'climbing') {
      result.skipPlayerMove = true;
      // Wall-Jump Kick-Off on Space (dodgePressed)
      if (dodgePressed) {
        this._performWallJump(player, audio, impactVfx, onCallout);
        result.handledDodge = true;
        return result;
      }
      // Pressing V while climbing also performs a quick upward/outward wall hop or mantle check
      if (jumpPressed) {
        const mantled = this._tryStartMantle(player, audio, impactVfx, onCallout, true);
        if (!mantled) {
          this._performWallJump(player, audio, impactVfx, onCallout);
        }
        result.handledJump = true;
        return result;
      }
      this._updateClimbing(dt, { player, axes, audio, impactVfx, onCallout });
      return result;
    }

    // --- 4. GROUNDED / AIRBORNE -> CHECK TRANSITIONS INTO SWIMMING OR CLIMBING ---
    const airH = player.airHeight || 0;
    if (water.inWater && water.depth >= SWIM_ENTER_DEPTH && airH <= 0.38) {
      this._enterSwimming(player, water, audio, impactVfx, onCallout);
      result.skipPlayerMove = true;
      return result;
    }

    // Auto-latch onto steep cliff when walking into it or pressing V near a cliff face
    const movingIntoWall = moveWorldDir && moveWorldDir.lengthSq() > 0.16;
    const wantsLatch = (movingIntoWall && !player.attack && !player.isDodging) || jumpPressed;
    if (wantsLatch && (player.posture || 100) > 8) {
      const cliff = this._detectClimbSurface(player, moveWorldDir, jumpPressed);
      if (cliff) {
        this._enterClimbing(player, cliff, audio, impactVfx, onCallout);
        result.skipPlayerMove = true;
        result.handledJump = jumpPressed;
        return result;
      }
    }

    return result;
  }

  _enterClimbing(player, cliff, audio, impactVfx, onCallout) {
    this.mode = 'climbing';
    this.prevMode = 'climbing';
    this._needsNeutralRestore = true;
    this.climbCollider = cliff.collider || null;
    this.activeClimbTarget = {
      kind: cliff.kind,
      x: cliff.x,
      z: cliff.z,
      radius: cliff.radius || 1.2,
      halfW: cliff.halfW || 1.2,
      halfD: cliff.halfD || 1.2,
      baseY: cliff.baseY !== undefined ? cliff.baseY : getGroundOnlyHeight(cliff.anchorX, cliff.anchorZ),
      topY: cliff.topY,
      height: cliff.height || 2.0,
    };
    this.wallNormal.set(cliff.nx, 0, cliff.nz).normalize();
    this.climbPhase = 0;
    this.climbDustTimer = 0.08;

    // Combine ground + airHeight smoothly into world Y so mid-air cliff catches feel seamless
    const worldY = player.position.y + (player.airHeight || 0);
    player.position.x = cliff.anchorX;
    player.position.z = cliff.anchorZ;
    player.position.y = Math.max(worldY, getGroundOnlyHeight(player.position.x, player.position.z) + 0.12);
    if ('airHeight' in player) player.airHeight = 0;
    if ('verticalVel' in player) player.verticalVel = 0;
    if ('jumpsUsed' in player) player.jumpsUsed = 0;
    if (player.velocity) player.velocity.set(0, 0, 0);
    if ('isDodging' in player) player.isDodging = false;
    if ('isSliding' in player) player.isSliding = false;
    if ('attack' in player) player.attack = null;

    // Face directly into the cliff face (-wallNormal)
    player.facingYaw = Math.atan2(-this.wallNormal.x, -this.wallNormal.z);

    if (impactVfx) impactVfx.spawnFootstepDust(player.position, false);
    if (audio && audio.playFootstep) audio.playFootstep('stone');
    if (onCallout) onCallout('CLIFF CLIMB', 'gold');
  }

  _tryStartMantle(player, audio, impactVfx, onCallout, generous = false) {
    const inX = -this.wallNormal.x;
    const inZ = -this.wallNormal.z;

    // Case A: Solid climbable rock collider top
    if (this.climbCollider && this.climbCollider.topY !== undefined) {
      if (player.position.y >= this.climbCollider.topY - (generous ? 1.65 : 1.15)) {
        const destX = player.position.x + inX * 1.15;
        const destZ = player.position.z + inZ * 1.15;
        const destY = Math.max(this.climbCollider.topY, getTerrainHeight(destX, destZ));
        this._beginMantle(player, destX, destY, destZ, audio, impactVfx, onCallout);
        return true;
      }
      return false;
    }

    // Case B: Terrain cliff lip -> check plateau top 1.15m–1.75m inward
    const probeIn = 1.45;
    const destX = clamp(player.position.x + inX * probeIn, -WORLD_BOUND, WORLD_BOUND);
    const destZ = clamp(player.position.z + inZ * probeIn, -WORLD_BOUND, WORLD_BOUND);
    const topSample = this._sampleTerrainSlope(destX, destZ);
    const heightDiff = topSample.height - player.position.y;

    const flatEnough = topSample.slope < (generous ? 0.58 : 0.48);
    const withinLip = heightDiff <= (generous ? 1.65 : 1.18) && heightDiff >= -0.65;

    if (flatEnough && withinLip) {
      // Push a touch further onto the flat lip so the player lands securely on top
      const safeX = clamp(player.position.x + inX * 1.85, -WORLD_BOUND, WORLD_BOUND);
      const safeZ = clamp(player.position.z + inZ * 1.85, -WORLD_BOUND, WORLD_BOUND);
      const safeY = getTerrainHeight(safeX, safeZ);
      this._beginMantle(player, safeX, safeY, safeZ, audio, impactVfx, onCallout);
      return true;
    }
    return false;
  }

  _beginMantle(player, destX, destY, destZ, audio, impactVfx, onCallout) {
    this.mode = 'mantling';
    this.mantleTimer = 0;
    this.mantleDuration = 0.36;
    this.mantleStart.copy(player.position);
    this.mantleEnd.set(destX, destY, destZ);
    this.mantleYaw = Math.atan2(-this.wallNormal.x, -this.wallNormal.z);
    this.climbCollider = null;
    this.activeClimbTarget = null;

    if (impactVfx) impactVfx.spawnFootstepDust(player.position, true);
    if (audio && audio.playCloudJump) audio.playCloudJump(1);
    if (onCallout) onCallout('LEDGE MANTLE', 'gold');
  }

  _updateMantling(dt, player, audio, impactVfx) {
    this.mantleTimer += dt;
    const t = clamp(this.mantleTimer / this.mantleDuration, 0, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const arcY = Math.sin(t * Math.PI) * 0.45;

    player.position.x = THREE.MathUtils.lerp(this.mantleStart.x, this.mantleEnd.x, ease);
    player.position.z = THREE.MathUtils.lerp(this.mantleStart.z, this.mantleEnd.z, ease);
    player.position.y = THREE.MathUtils.lerp(this.mantleStart.y, this.mantleEnd.y, ease) + arcY;
    player.facingYaw = this.mantleYaw;
    if (player.velocity) player.velocity.set(0, 0, 0);

    if (t >= 1) {
      player.position.copy(this.mantleEnd);
      player.position.y = getTerrainHeight(player.position.x, player.position.z);
      this.mode = 'grounded';
      this.climbCooldown = 0.42;
      if (impactVfx) impactVfx.spawnFootstepDust(player.position, true);
      if (audio && audio.playFootstep) audio.playFootstep('stone');
    }
  }

  _performWallJump(player, audio, impactVfx, onCallout) {
    this.mode = 'grounded';
    this.climbCollider = null;
    this.activeClimbTarget = null;
    this.climbCooldown = 0.45;

    const kickX = this.wallNormal.x;
    const kickZ = this.wallNormal.z;

    // Push slightly away from the rock wall and launch into an athletic backward aerial leap
    player.position.x = clamp(player.position.x + kickX * 0.72, -WORLD_BOUND, WORLD_BOUND);
    player.position.z = clamp(player.position.z + kickZ * 0.72, -WORLD_BOUND, WORLD_BOUND);

    const groundY = getTerrainHeight(player.position.x, player.position.z);
    const launchAir = Math.max(0.18, player.position.y - groundY);
    player.position.y = groundY;

    if ('airHeight' in player) player.airHeight = launchAir;
    if ('verticalVel' in player) player.verticalVel = 8.4;
    if ('jumpsUsed' in player) player.jumpsUsed = 1;
    if (player.velocity) {
      player.velocity.set(kickX * 7.2, 0, kickZ * 7.2);
    }
    player.facingYaw = Math.atan2(kickX, kickZ);

    if (impactVfx) {
      impactVfx.spawnFootstepDust(
        new THREE.Vector3(player.position.x, groundY + launchAir, player.position.z),
        true
      );
    }
    if (audio && audio.playCloudJump) audio.playCloudJump(2);
    if (onCallout) onCallout('WALL JUMP', 'blue');
  }

  _updateClimbing(dt, { player, axes, audio, impactVfx, onCallout }) {
    const moveUp = axes ? axes.y : 0; // W = +1 (up), S = -1 (down)
    const moveSide = axes ? axes.x : 0; // D = +1 (right), A = -1 (left)
    const isMoving = Math.abs(moveUp) > 0.08 || Math.abs(moveSide) > 0.08;

    const pillSpeedMult = player.pillBuffs && player.pillBuffs.qingfeng > 0 ? 1.3 : 1.0;
    const climbVertSpeed = 3.65 * pillSpeedMult;
    const climbLatSpeed = 2.95 * pillSpeedMult;

    // Tangent vector pointing RIGHT when facing the cliff (-wallNormal)
    // If facing (-nx, -nz), right vector is (-nz, nx)
    const rightX = -this.wallNormal.z;
    const rightZ = this.wallNormal.x;

    // Vertical & lateral climb displacement
    if (isMoving) {
      this.climbPhase += dt * (Math.abs(moveUp) * 7.8 + Math.abs(moveSide) * 6.4);
      player.position.y += moveUp * climbVertSpeed * dt;
      player.position.x = clamp(
        player.position.x + rightX * moveSide * climbLatSpeed * dt,
        -WORLD_BOUND,
        WORLD_BOUND
      );
      player.position.z = clamp(
        player.position.z + rightZ * moveSide * climbLatSpeed * dt,
        -WORLD_BOUND,
        WORLD_BOUND
      );
    }

    // Keep player hugged neatly to the rock face & update surface normal dynamically
    if (this.climbCollider && this.climbCollider.type === 'cylinder') {
      const dx = player.position.x - this.climbCollider.x;
      const dz = player.position.z - this.climbCollider.z;
      const dist = Math.hypot(dx, dz) || 1;
      this.wallNormal.set(dx / dist, 0, dz / dist);
      const targetR = this.climbCollider.radius + (player.radius || 0.5) + 0.14;
      player.position.x = this.climbCollider.x + this.wallNormal.x * targetR;
      player.position.z = this.climbCollider.z + this.wallNormal.z * targetR;
    } else {
      // Terrain cliff hugging: probe slightly inward toward cliff and track the contour smoothly
      const inX = -this.wallNormal.x;
      const inZ = -this.wallNormal.z;
      const probeSample = this._sampleTerrainSlope(
        player.position.x + inX * 0.65,
        player.position.z + inZ * 0.65
      );
      if (probeSample.slope >= CLIMB_SLOPE_RELEASE) {
        this.wallNormal.x = THREE.MathUtils.lerp(this.wallNormal.x, probeSample.nx, 1 - Math.exp(-8 * dt));
        this.wallNormal.z = THREE.MathUtils.lerp(this.wallNormal.z, probeSample.nz, 1 - Math.exp(-8 * dt));
        this.wallNormal.normalize();
      }
      // Keep hugging the slope contour as we rise so we follow sloped rock faces cleanly
      const groundHere = getGroundOnlyHeight(player.position.x, player.position.z);
      if (moveUp > 0.08 && player.position.y > groundHere + 0.45) {
        // Nudge gently inward along cliff contour so player stays flush with angled rock faces
        const hAhead = getGroundOnlyHeight(
          player.position.x + inX * 0.35,
          player.position.z + inZ * 0.35
        );
        if (hAhead >= player.position.y - 0.55) {
          player.position.x += inX * Math.min(0.45, moveUp * 1.45 * dt);
          player.position.z += inZ * Math.min(0.45, moveUp * 1.45 * dt);
        }
      }
      // Prevent sinking underground
      const floorY = getGroundOnlyHeight(player.position.x, player.position.z);
      if (player.position.y < floorY) {
        player.position.y = floorY;
      }
    }

    // Face smoothly into the rock face
    const targetYaw = Math.atan2(-this.wallNormal.x, -this.wallNormal.z);
    player.facingYaw = wrapAngle(
      player.facingYaw + wrapAngle(targetYaw - player.facingYaw) * Math.min(1, dt * 14)
    );
    if (player.velocity) player.velocity.set(0, 0, 0);

    // Gentle Sha-Chi stamina drain while climbing (zero drain under Gale-Step Qinggong Pill!)
    const zeroClimbDrain = Boolean(player.pillBuffs && player.pillBuffs.qingfeng > 0);
    if (!zeroClimbDrain && typeof player.posture === 'number' && typeof player.maxPosture === 'number') {
      const drain = isMoving ? (moveUp > 0 ? 7.2 : 4.2) : 1.2;
      player.posture = Math.max(0, player.posture - drain * dt);
      if (player.posture <= 1.0 && moveUp > 0) {
        // Out of stamina -> graceful release off wall
        this.mode = 'grounded';
        this.climbCollider = null;
        this.climbCooldown = 0.6;
        const gY = getTerrainHeight(player.position.x, player.position.z);
        if ('airHeight' in player) player.airHeight = Math.max(0, player.position.y - gY);
        player.position.y = gY;
        if (onCallout) onCallout('SHA-CHI DEPLETED', 'crimson');
        return;
      }
    }

    // Climbing rock dust puffs & stone grip sounds
    this.climbDustTimer -= dt;
    if (isMoving && this.climbDustTimer <= 0) {
      this.climbDustTimer = 0.32;
      if (impactVfx) {
        impactVfx.spawnFootstepDust(
          new THREE.Vector3(player.position.x, player.position.y + 0.9, player.position.z),
          false
        );
      }
      if (audio && audio.playFootstep) audio.playFootstep('stone');
    }

    // M19: Strict finite climb target bounds — ZERO invisible sky-wall climbing!
    const target = this.activeClimbTarget;
    const detachCleanly = () => {
      this.mode = 'grounded';
      this.climbCollider = null;
      this.activeClimbTarget = null;
      this.climbCooldown = 0.35;
      const gY = getTerrainHeight(player.position.x, player.position.z);
      if ('airHeight' in player) player.airHeight = Math.max(0, player.position.y - gY);
      player.position.y = gY;
    };

    if (target) {
      // Refresh terrain crest dynamically if traversing laterally along a cliff
      if (target.kind === 'terrain') {
        const inX = -this.wallNormal.x;
        const inZ = -this.wallNormal.z;
        let localCrest = getGroundOnlyHeight(player.position.x, player.position.z);
        for (let step = 0.8; step <= 5.2; step += 0.8) {
          const hs = getGroundOnlyHeight(player.position.x + inX * step, player.position.z + inZ * step);
          if (hs > localCrest) localCrest = hs;
        }
        target.topY = localCrest;
      }

      // 1. Horizontal footprint exit on collider -> cleanly step off!
      if (target.kind === 'collider' && this.climbCollider) {
        if (this.climbCollider.type === 'box') {
          const outX = Math.abs(player.position.x - target.x) > target.halfW + (player.radius || 0.5) + 0.65;
          const outZ = Math.abs(player.position.z - target.z) > target.halfD + (player.radius || 0.5) + 0.65;
          if (outX || outZ) {
            detachCleanly();
            return;
          }
        } else {
          const distC = Math.hypot(player.position.x - target.x, player.position.z - target.z);
          if (distC > target.radius + (player.radius || 0.5) + 0.95) {
            detachCleanly();
            return;
          }
        }
      }

      // 2. Clamp strictly to activeClimbTarget.topY & auto-mantle at top lip!
      const maxClimbY = target.topY - 0.35;
      if (player.position.y >= maxClimbY) {
        player.position.y = maxClimbY;
        const localGround = getGroundOnlyHeight(player.position.x, player.position.z);
        if (moveUp >= 0) {
          if (target.topY - localGround <= 8.2) {
            const inX = -this.wallNormal.x;
            const inZ = -this.wallNormal.z;
            const destX = clamp(player.position.x + inX * 1.45, -WORLD_BOUND, WORLD_BOUND);
            const destZ = clamp(player.position.z + inZ * 1.45, -WORLD_BOUND, WORLD_BOUND);
            const destY = Math.max(target.topY, getTerrainHeight(destX, destZ));
            this._beginMantle(player, destX, destY, destZ, audio, impactVfx, onCallout);
            return;
          }
          detachCleanly();
          return;
        }
      }
    }

    // Check 1: Reaching top lip -> automatic smooth Ledge-Mantle Vault!
    if (moveUp > 0.12) {
      if (this._tryStartMantle(player, audio, impactVfx, onCallout, false)) {
        return;
      }
    }

    // Check 2: Climbing down back to flat ground -> dismount cleanly
    const groundNow = getGroundOnlyHeight(player.position.x, player.position.z);
    if (moveUp < -0.15 && player.position.y <= groundNow + 0.28) {
      this.mode = 'grounded';
      this.climbCollider = null;
      this.climbCooldown = 0.3;
      player.position.y = groundNow;
      return;
    }

    // Check 3: Lateral traversal moved off the cliff onto flat ground
    if (!this.climbCollider) {
      const inX = -this.wallNormal.x;
      const inZ = -this.wallNormal.z;
      const aheadSlope = this._sampleTerrainSlope(
        player.position.x + inX * 0.9,
        player.position.z + inZ * 0.9
      );
      if (aheadSlope.slope < CLIMB_SLOPE_RELEASE && player.position.y <= groundNow + 0.55) {
        this.mode = 'grounded';
        this.climbCooldown = 0.25;
        player.position.y = groundNow;
      }
    }
  }

  _enterSwimming(player, water, audio, impactVfx, onCallout) {
    this.mode = 'swimming';
    this.prevMode = 'swimming';
    this._needsNeutralRestore = true;
    this.swimPhase = 0;
    this.swimBobTime = 0;
    this.swimRippleTimer = 0.05;
    this.swimSplashTimer = 0.1;
    this.swimFast = false;

    if ('airHeight' in player) player.airHeight = 0;
    if ('verticalVel' in player) player.verticalVel = 0;
    if ('jumpsUsed' in player) player.jumpsUsed = 0;
    if ('isDodging' in player) player.isDodging = false;
    if ('isSliding' in player) player.isSliding = false;
    if ('attack' in player) player.attack = null;

    player.position.y = water.waterLevel - 1.08;
    const surfacePos = new THREE.Vector3(player.position.x, water.waterLevel, player.position.z);
    if (impactVfx) impactVfx.spawnWaterSplash(surfacePos);
    this._spawnRipple(player.position.x, water.waterLevel, player.position.z, 4.4, 1.0);
    if (audio && audio.playFootstep) audio.playFootstep('water');
    if (onCallout) onCallout('SWIMMING', 'blue');
  }

  _exitSwimmingToShore(player, moveWorldDir, audio, impactVfx, withVault = false) {
    this.mode = 'grounded';
    this.swimFast = false;
    const gY = getTerrainHeight(player.position.x, player.position.z);
    player.position.y = gY;

    if (withVault) {
      if ('airHeight' in player) player.airHeight = 0.15;
      if ('verticalVel' in player) player.verticalVel = 7.2;
      if ('jumpsUsed' in player) player.jumpsUsed = 1;
      if (moveWorldDir && moveWorldDir.lengthSq() > 0.01 && player.velocity) {
        player.velocity.set(moveWorldDir.x * 5.6, 0, moveWorldDir.z * 5.6);
      }
    }
    if (impactVfx) {
      impactVfx.spawnWaterSplash(
        new THREE.Vector3(player.position.x, this.waterSurfaceY, player.position.z)
      );
    }
    if (audio && audio.playFootstep) audio.playFootstep('water');
  }

  _updateSwimming(dt, { player, moveWorldDir, sprintHeld, water, audio, impactVfx }) {
    // Exit smoothly onto shallow river/lake bank when depth drops below threshold
    if (!water.inWater || water.depth < SWIM_EXIT_DEPTH) {
      this._exitSwimmingToShore(player, moveWorldDir, audio, impactVfx, false);
      return;
    }

    this.swimBobTime += dt;
    const hasMove = moveWorldDir && moveWorldDir.lengthSq() > 0.002;
    const canFastSwim =
      sprintHeld && hasMove && (typeof player.posture !== 'number' || player.posture > 6);
    this.swimFast = canFastSwim;

    const pillSwimMult = player.pillBuffs && player.pillBuffs.qingfeng > 0 ? 1.3 : 1.0;
    const swimSpeed = (canFastSwim ? 6.25 : 3.95) * pillSwimMult;

    if (hasMove) {
      player.position.x = clamp(
        player.position.x + moveWorldDir.x * swimSpeed * dt,
        -WORLD_BOUND,
        WORLD_BOUND
      );
      player.position.z = clamp(
        player.position.z + moveWorldDir.z * swimSpeed * dt,
        -WORLD_BOUND,
        WORLD_BOUND
      );
      if (player.velocity) {
        player.velocity.set(moveWorldDir.x * swimSpeed, 0, moveWorldDir.z * swimSpeed);
      }

      const targetYaw = Math.atan2(moveWorldDir.x, moveWorldDir.z);
      player.facingYaw = wrapAngle(
        player.facingYaw + wrapAngle(targetYaw - player.facingYaw) * Math.min(1, dt * 8.5)
      );
      this.swimPhase += dt * (canFastSwim ? 8.8 : 5.4);

      if (canFastSwim && typeof player.posture === 'number') {
        player.posture = Math.max(0, player.posture - 9.5 * dt);
      }
    } else {
      if (player.velocity) player.velocity.multiplyScalar(Math.exp(-8 * dt));
      this.swimPhase += dt * 2.2;
      if (typeof player.posture === 'number' && typeof player.maxPosture === 'number') {
        player.posture = Math.min(player.maxPosture, player.posture + 14 * dt);
      }
    }

    // Respect all solid colliders (bridge stone piers, shoreline boulders, etc.) while staying buoyant!
    resolveWorldCollision(player.position, player.radius || 0.5, {
      allowWater: true,
      skipGroundSnap: true,
    });

    // Buoyant surface float so head/shoulders stay crisply above the water plane
    const bob = Math.sin(this.swimBobTime * (hasMove ? 4.4 : 2.8)) * (hasMove ? 0.065 : 0.045);
    const targetY = water.waterLevel - (hasMove ? 1.02 : 1.1) + bob;
    player.position.y = THREE.MathUtils.lerp(player.position.y, targetY, 1 - Math.exp(-10 * dt));

    // Expanding concentric water-ripple rings
    this.swimRippleTimer -= dt;
    if (this.swimRippleTimer <= 0) {
      this.swimRippleTimer = canFastSwim ? 0.16 : hasMove ? 0.28 : 0.58;
      this._spawnRipple(
        player.position.x,
        water.waterLevel,
        player.position.z,
        canFastSwim ? 4.5 : hasMove ? 3.4 : 2.4,
        canFastSwim ? 0.85 : 1.05
      );
    }

    // Wake splashes & rhythmic water strokes while swimming
    this.swimSplashTimer -= dt;
    if (hasMove && this.swimSplashTimer <= 0) {
      this.swimSplashTimer = canFastSwim ? 0.24 : 0.44;
      const wakePos = new THREE.Vector3(player.position.x, water.waterLevel, player.position.z);
      if (impactVfx) impactVfx.spawnWaterSplash(wakePos);
      if (audio && audio.playFootstep) audio.playFootstep('water');
    }
  }

  /**
   * Restores neutral rotations on body/root once right after exiting climbing/mantling/swimming.
   */
  _restoreNeutralPose(player) {
    if (!player) return;
    if (player.body) {
      player.body.rotation.x = 0;
      player.body.rotation.z = 0;
      player.body.position.y = 0;
    }
    if (player.pelvis) {
      player.pelvis.rotation.x = 0;
      player.pelvis.rotation.z = 0;
    }
    if (player.upperChest) {
      player.upperChest.rotation.x = 0;
      player.upperChest.rotation.z = 0;
    }
    if (player.neck) {
      player.neck.rotation.x = 0;
    }
  }

  /**
   * Call IMMEDIATELY AFTER player.update(...) in main.js!
   * Defensively overrides limb & torso pose ONLY while climbing, mantling, or swimming.
   */
  applyPoseOverride(player) {
    if (!player) return;

    if (this.mode === 'grounded') {
      if (this._needsNeutralRestore) {
        this._restoreNeutralPose(player);
        this._needsNeutralRestore = false;
      }
      return;
    }

    // Keep root synced directly to traversal world coordinates & facing yaw
    if (player.root) {
      player.root.position.set(player.position.x, player.position.y, player.position.z);
      player.root.rotation.y = player.facingYaw;
    }

    if (this.mode === 'climbing') {
      const s = Math.sin(this.climbPhase);
      const c = Math.cos(this.climbPhase);

      if (player.body) {
        player.body.rotation.x = -0.14; // Hugged upright against rock face
        player.body.rotation.z = s * 0.08;
        player.body.position.y = Math.abs(c) * 0.04;
      }
      if (player.upperChest) {
        player.upperChest.rotation.x = -0.08;
        player.upperChest.rotation.y = s * 0.16;
      }
      if (player.neck) {
        player.neck.rotation.x = -0.32; // Look up along the cliff face
      }

      // Alternating hand-over-hand reaching climb arms
      if (player.leftArm && player.leftArm.shoulder) {
        player.leftArm.shoulder.rotation.x = -2.15 + s * 0.65;
        player.leftArm.shoulder.rotation.z = 0.28;
        if (player.leftArm.elbow) player.leftArm.elbow.rotation.x = -0.65 - s * 0.35;
      }
      if (player.rightArm && player.rightArm.shoulder) {
        player.rightArm.shoulder.rotation.x = -2.15 - s * 0.65;
        player.rightArm.shoulder.rotation.z = -0.28;
        if (player.rightArm.elbow) player.rightArm.elbow.rotation.x = -0.65 + s * 0.35;
      }

      // Alternating footholds (knees bent outward against rock, never crossed!)
      if (player.leftLeg && player.leftLeg.hip) {
        player.leftLeg.hip.rotation.x = -0.55 - s * 0.55;
        player.leftLeg.hip.rotation.z = -0.18;
        if (player.leftLeg.knee) player.leftLeg.knee.rotation.x = 0.72 + s * 0.42;
      }
      if (player.rightLeg && player.rightLeg.hip) {
        player.rightLeg.hip.rotation.x = -0.55 + s * 0.55;
        player.rightLeg.hip.rotation.z = 0.18;
        if (player.rightLeg.knee) player.rightLeg.knee.rotation.x = 0.72 - s * 0.42;
      }
    } else if (this.mode === 'mantling') {
      const t = clamp(this.mantleTimer / this.mantleDuration, 0, 1);
      const vaultPitch = Math.sin(t * Math.PI) * 0.68;

      if (player.body) {
        player.body.rotation.x = vaultPitch;
        player.body.rotation.z = 0;
      }
      if (player.leftArm && player.leftArm.shoulder) {
        player.leftArm.shoulder.rotation.x = -1.6 + t * 1.4;
        if (player.leftArm.elbow) player.leftArm.elbow.rotation.x = -0.55;
      }
      if (player.rightArm && player.rightArm.shoulder) {
        player.rightArm.shoulder.rotation.x = -1.6 + t * 1.4;
        if (player.rightArm.elbow) player.rightArm.elbow.rotation.x = -0.55;
      }
      if (player.leftLeg && player.leftLeg.hip) {
        player.leftLeg.hip.rotation.x = -0.95 * (1 - t);
        if (player.leftLeg.knee) player.leftLeg.knee.rotation.x = 1.05 * (1 - t);
      }
      if (player.rightLeg && player.rightLeg.hip) {
        player.rightLeg.hip.rotation.x = -0.45 * (1 - t);
        if (player.rightLeg.knee) player.rightLeg.knee.rotation.x = 0.65 * (1 - t);
      }
    } else if (this.mode === 'swimming') {
      const moving =
        player.velocity && Math.hypot(player.velocity.x, player.velocity.z) > 0.35;
      const s = Math.sin(this.swimPhase);
      const c = Math.cos(this.swimPhase);

      if (player.body) {
        // Horizontal prone swimming posture when moving; upright treading water when idle
        player.body.rotation.x = moving ? (this.swimFast ? 1.12 : 0.92) : 0.24;
        player.body.rotation.z = moving && this.swimFast ? s * 0.16 : 0;
        player.body.position.y = moving ? 0.32 : 0.08;
      }
      if (player.neck) {
        // Keep head/hat lifted comfortably above the waterline!
        player.neck.rotation.x = moving ? (this.swimFast ? -0.92 : -0.76) : -0.18;
      }

      if (moving && this.swimFast) {
        // Fast Freestyle alternating overhead strokes & flutter kick
        if (player.leftArm && player.leftArm.shoulder) {
          player.leftArm.shoulder.rotation.x = -1.55 + s * 1.25;
          player.leftArm.shoulder.rotation.z = 0.24;
          if (player.leftArm.elbow) player.leftArm.elbow.rotation.x = -0.45;
        }
        if (player.rightArm && player.rightArm.shoulder) {
          player.rightArm.shoulder.rotation.x = -1.55 - s * 1.25;
          player.rightArm.shoulder.rotation.z = -0.24;
          if (player.rightArm.elbow) player.rightArm.elbow.rotation.x = -0.45;
        }
        if (player.leftLeg && player.leftLeg.hip) {
          player.leftLeg.hip.rotation.x = s * 0.42;
          player.leftLeg.hip.rotation.z = -0.1;
          if (player.leftLeg.knee) player.leftLeg.knee.rotation.x = 0.28 + Math.max(0, -s) * 0.35;
        }
        if (player.rightLeg && player.rightLeg.hip) {
          player.rightLeg.hip.rotation.x = -s * 0.42;
          player.rightLeg.hip.rotation.z = 0.1;
          if (player.rightLeg.knee) player.rightLeg.knee.rotation.x = 0.28 + Math.max(0, s) * 0.35;
        }
      } else {
        // Smooth symmetric breaststroke / calm treading water
        const sweep = moving ? 0.85 : 0.42;
        if (player.leftArm && player.leftArm.shoulder) {
          player.leftArm.shoulder.rotation.x = -1.15 - c * 0.52;
          player.leftArm.shoulder.rotation.z = 0.35 + (s * 0.5 + 0.5) * sweep;
          if (player.leftArm.elbow) player.leftArm.elbow.rotation.x = -0.55;
        }
        if (player.rightArm && player.rightArm.shoulder) {
          player.rightArm.shoulder.rotation.x = -1.15 - c * 0.52;
          player.rightArm.shoulder.rotation.z = -0.35 - (s * 0.5 + 0.5) * sweep;
          if (player.rightArm.elbow) player.rightArm.elbow.rotation.x = -0.55;
        }
        if (player.leftLeg && player.leftLeg.hip) {
          player.leftLeg.hip.rotation.x = -0.22 - c * 0.36;
          player.leftLeg.hip.rotation.z = -0.14 - (s * 0.5 + 0.5) * 0.24;
          if (player.leftLeg.knee) player.leftLeg.knee.rotation.x = 0.48 + c * 0.38;
        }
        if (player.rightLeg && player.rightLeg.hip) {
          player.rightLeg.hip.rotation.x = -0.22 - c * 0.36;
          player.rightLeg.hip.rotation.z = 0.14 + (s * 0.5 + 0.5) * 0.24;
          if (player.rightLeg.knee) player.rightLeg.knee.rotation.x = 0.48 + c * 0.38;
        }
      }
    }
  }
}
