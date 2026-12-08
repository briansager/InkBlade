import * as THREE from 'three';
import { applyInkOutline } from '../vfx/InkStyle.js';
import {
  FACTION_STRONGHOLDS,
  getTerrainHeight,
  resolveWorldCollision,
} from '../world/OpenWorld.js';
import { FACTIONS } from '../progression/FactionSystem.js';
import { RoamingEnemy } from './RoamingEnemy.js';

const MAX_ACTIVE_PROMOTED_FIGHTERS = 6;

const FACTION_PALETTES = {
  orthodox: {
    outer: { robe: 0xdce6f0, sash: 0x4ea8e6, hat: 0xc2d4e2, weapon: 0xd6e6f5 },
    inner: { robe: 0xf0f5f8, sash: 0x2688d8, hat: 0x2c6e68, weapon: 0x72dcff },
    elder: { robe: 0xf7f4ea, sash: 0xe6b842, hat: 0xe6b842, weapon: 0xffe484 },
    lieutenantOrb: 0x62d8ff,
    skin: 0xe8c4a6,
    archetypes: {
      outer: 'orthodoxSwordsman',
      inner: 'orthodoxSwordsman',
      elder: 'orthodoxElder',
    },
  },
  unorthodox: {
    // Blood-Scarlet + Tarnished Bronze + Bone-Ivory / Wolf-Pelt (ZERO violet/obsidian!)
    outer: { robe: 0x7c221c, sash: 0xc28a3e, hat: 0xd6cbb2, weapon: 0xb88642 },
    inner: { robe: 0x9c1e1a, sash: 0xd89c42, hat: 0x7a624a, weapon: 0xd69e4a },
    elder: { robe: 0xb4241c, sash: 0xe6a83e, hat: 0xe2d6be, weapon: 0xff7b28 },
    lieutenantOrb: 0xff7824,
    skin: 0xdcb492,
    archetypes: {
      outer: 'unorthodoxBandit',
      inner: 'unorthodoxBandit',
      elder: 'crimsonRavineRaider',
    },
  },
  demon: {
    // Pitch Obsidian Black + Luminous Amethyst/Royal Violet + Molten Gold (ZERO red/crimson!)
    outer: { robe: 0x140f20, sash: 0x9b38f0, hat: 0x100b1a, weapon: 0x8c52d4 },
    inner: { robe: 0x180f2a, sash: 0xc248ff, hat: 0x361466, weapon: 0xd268ff },
    elder: { robe: 0x0e0918, sash: 0xf2c242, hat: 0xf2c242, weapon: 0xe078ff },
    lieutenantOrb: 0xc84eff,
    skin: 0xdfc0ac,
    archetypes: {
      outer: 'demonBloodAcolyte',
      inner: 'demonSabreDisciple',
      elder: 'demonSabreDisciple',
    },
  },
};

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

/**
 * M20: GPU-Instanced Murim Faction Crowd System
 * ---------------------------------------------
 * - 300 Total Sect Members (100 per Faction Stronghold):
 *     * 55 Outer Disciples (instanced)
 *     * 32 Inner Core Disciples (instanced)
 *     * 10 Law-Enforcement Elders & Palace Guardians (instanced)
 *     *  3 Named Interactive [E] Sect Lieutenants / Envoys (heroic sculpted meshes)
 * - Batched into only 5 THREE.InstancedMesh draw calls for rock-solid 60 FPS!
 * - Smooth Dynamic Crowd-to-Combat Promotion (up to 6 simultaneous active RoamingEnemy fighters)
 *   when a faction is Hostile or provoked by an attack!
 */
export class FactionCrowdSystem {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.disciples = []; // 291 instanced disciples (97 per faction)
    this.lieutenants = []; // 9 named interactive [E] lieutenants (3 per faction)
    this.activeFighters = []; // Up to 6 live promoted RoamingEnemy fighters
    this.gauntletGuardians = []; // M23: 18 Elite Gate Guardians (3 Tier-1 + 3 Tier-2 per Citadel!)
    this._strongholdDirty = { orthodox: true, unorthodox: true, demon: true };
    this._promoteCooldown = 0;
    this._provokeCooldown = 0;
    this._animTime = 0;

    // Reusable scratch transforms (zero GC pressure per frame)
    this._dummy = new THREE.Object3D();
    this._tmpVec = new THREE.Vector3();
    this._zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);

    this._buildAllStrongholdPopulations();
    this._buildGauntletGuardians();
    this._buildInstancedMeshes();
    this._buildLieutenantMeshes();
    this._updateAllInstanceMatrices(true);
  }

  _safePlacePoint(x, z, bossX, bossZ) {
    // Keep strictly outside Tier-3 summit boss combat floor (r = 30m) and push out of any building/wall collider
    let px = x;
    let pz = z;
    const dx = px - bossX;
    const dz = pz - bossZ;
    const dist = Math.hypot(dx, dz);
    if (dist < 31.0) {
      const a = Math.atan2(dz, dx);
      px = bossX + Math.cos(a) * 32.0;
      pz = bossZ + Math.sin(a) * 32.0;
    }
    const v = new THREE.Vector3(px, getTerrainHeight(px, pz), pz);
    resolveWorldCollision(v, 0.72);
    v.y = getTerrainHeight(v.x, v.z);
    return v;
  }

  _buildAllStrongholdPopulations() {
    FACTION_STRONGHOLDS.forEach((sh, shIdx) => {
      const factionId = sh.id;
      const cx = sh.x;
      const cz = sh.z;
      const dir = sh.gateDir || 1;
      const bossX = sh.bossPos ? sh.bossPos.x : cx;
      const bossZ = sh.bossPos ? sh.bossPos.z : cz - dir * 104;
      const rng = seededRandom(20260 + shIdx * 7919);

      const addDisciple = (x, z, tier, role, baseYaw, kataGroup = 0) => {
        const pos = this._safePlacePoint(x, z, bossX, bossZ);
        this.disciples.push({
          index: this.disciples.length,
          factionId,
          tier, // 'outer' | 'inner' | 'elder'
          role, // 'kata' | 'guard' | 'patrol' | 'meditate'
          homePos: pos.clone(),
          pos: pos.clone(),
          baseYaw,
          currentYaw: baseYaw,
          kataGroup,
          phase: rng() * Math.PI * 2,
          scale: tier === 'elder' ? 1.38 : tier === 'inner' ? 1.25 : 1.19 + rng() * 0.06,
          state: 'instanced', // 'instanced' | 'promoted' | 'defeated'
          respawnTimer: 0,
        });
      };

      // ---------------------------------------------------------------------
      // A. 55 OUTER DISCIPLES across TIER 1 LOWER PLAZA (lz = +148 .. +78)
      // ---------------------------------------------------------------------
      // 1. Two synchronized Martial-Arts Kata Formations flanking Tier 1 Plaza (16 + 16 = 32)
      for (const side of [-1, 1]) {
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 4; col++) {
            const x = cx + side * (22.0 + col * 4.2);
            const z = cz + dir * (132 - row * 12.0);
            const yaw = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            addDisciple(x, z, 'outer', 'kata', yaw, side > 0 ? 1 : 2);
          }
        }
      }
      // 2. Torch Avenue Honor Ranks (12)
      for (let i = 0; i < 6; i++) {
        const z = cz + dir * (142 - i * 12.0);
        addDisciple(cx - 14.5, z, 'outer', 'guard', Math.PI * 0.5, 0);
        addDisciple(cx + 14.5, z, 'outer', 'guard', -Math.PI * 0.5, 0);
      }
      // 3. Mountain Gatehouse Outer Sentries (11) -> 32 + 12 + 11 = 55 Outer Disciples!
      for (let i = 0; i < 11; i++) {
        const spread = (i - 5) * 4.2;
        const x = cx + spread + (spread >= 0 ? 6.0 : -6.0);
        const z = cz + dir * (164 + (i % 2) * 3.0);
        const yaw = dir > 0 ? 0 : Math.PI;
        addDisciple(x, z, 'outer', i % 3 === 0 ? 'kata' : 'guard', yaw, 3);
      }

      // ---------------------------------------------------------------------
      // B. 32 INNER CORE DISCIPLES across TIER 2 MIDDLE COURTYARD (lz = +26 .. -34)
      // ---------------------------------------------------------------------
      // 1. West & East Monumental Quarter Hall Veranda Ranks (10 + 10 = 20)
      for (const side of [-1, 1]) {
        for (let i = 0; i < 10; i++) {
          const row = i % 2;
          const col = Math.floor(i / 2);
          const x = cx + side * (44.0 + row * 3.2);
          const z = cz + dir * (22 - col * 13.0);
          const yaw = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          addDisciple(x, z, 'inner', row === 0 ? 'kata' : 'guard', yaw, side > 0 ? 4 : 5);
        }
      }
      // 2. Tier 2 Ceremonial Martial Ring Squads (6 + 6 = 12) -> 20 + 12 = 32 Inner!
      for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2;
          const ringCx = cx + side * 28.0;
          const ringCz = cz - dir * 6.0;
          const x = ringCx + Math.cos(ang) * 7.2;
          const z = ringCz + Math.sin(ang) * 7.2;
          const yaw = Math.atan2(ringCx - x, ringCz - z);
          addDisciple(x, z, 'inner', 'kata', yaw, 6);
        }
      }

      // ---------------------------------------------------------------------
      // C. 10 LAW-ENFORCEMENT ELDERS & PALACE GUARDIANS on TIER 3 SUMMIT TERRACE
      // ---------------------------------------------------------------------
      for (const side of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
          const x = cx + side * (36.0 + i * 3.8);
          const z = cz - dir * (92 + (i % 2) * 14.0);
          const yaw = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          addDisciple(x, z, 'elder', 'guard', yaw, 0);
        }
      }

      // ---------------------------------------------------------------------
      // D. 3 NAMED INTERACTIVE [E] SECT LIEUTENANTS / ENVOYS (Tier 1 & Tier 2!)
      // ---------------------------------------------------------------------
      const facDef = FACTIONS[factionId];
      const ltSlots = [
        { x: cx - 10.5, z: cz + dir * 138.0, yaw: Math.PI * 0.35 },
        { x: cx + 10.5, z: cz + dir * 94.0, yaw: -Math.PI * 0.35 },
        { x: cx - 26.0, z: cz + dir * 18.0, yaw: Math.PI * 0.5 },
      ];
      facDef.lieutenants.forEach((lt, idx) => {
        const slot = ltSlots[idx] || ltSlots[0];
        const pos = this._safePlacePoint(slot.x, slot.z, bossX, bossZ);
        this.lieutenants.push({
          ...lt,
          factionId,
          strongholdName: sh.name,
          pos,
          baseYaw: slot.yaw,
          currentYaw: slot.yaw,
          group: null,
          orb: null,
          phase: idx * 2.1 + shIdx,
        });
      });
    });
  }

  /**
   * M23: Spawns 18 Elite Progressive Gate Gauntlet Guardians across all 3 Faction Citadels:
   *  - 3 Tier-1 Outer Gate Guardians guarding Grand Staircase 1 (lz = +74)
   *  - 3 Tier-2 Inner Hall Elders guarding Grand Staircase 2 (lz = -34)
   */
  _buildGauntletGuardians() {
    this.gauntletGuardians = [];
    FACTION_STRONGHOLDS.forEach((sh) => {
      const pal = FACTION_PALETTES[sh.id];
      const dir = sh.gateDir || 1;
      const tierConfigs = [
        {
          tier: 1,
          lz: 74,
          xs: [-8.5, 0, 8.5],
          archetype: pal.archetypes.inner,
          labelPrefix: `${sh.shortName.split(' ')[0]} GATE GUARDIAN`,
          hpMult: 2.4,
          dmgMult: 1.25,
        },
        {
          tier: 2,
          lz: -34,
          xs: [-9.0, 0, 9.0],
          archetype: pal.archetypes.elder,
          labelPrefix: `${sh.shortName.split(' ')[0]} INNER ELDER`,
          hpMult: 3.6,
          dmgMult: 1.5,
        },
      ];

      tierConfigs.forEach((tc) => {
        tc.xs.forEach((ox, idx) => {
          const gx = sh.x + ox;
          const gz = sh.z + dir * tc.lz;
          const g = new RoamingEnemy({
            id: `gauntlet_${sh.id}_t${tc.tier}_${idx}`,
            archetype: tc.archetype,
            x: gx,
            z: gz,
          });
          g.factionId = sh.id;
          g.gauntletMeta = { factionId: sh.id, tier: tc.tier };
          g.name = `${tc.labelPrefix} ${['I', 'II', 'III'][idx]}`;
          g.maxHp = Math.round(g.maxHp * tc.hpMult);
          g.hp = g.maxHp;
          g.maxPosture = Math.round(g.maxPosture * (tc.tier === 2 ? 1.8 : 1.4));
          g.posture = g.maxPosture;
          g.attackDmg = Math.round((g.attackDmg || 18) * tc.dmgMult);
          g.facingYaw = dir > 0 ? 0 : Math.PI;
          g.root.rotation.y = g.facingYaw;
          if (g._redrawBar) g._redrawBar(false);
          this.scene.add(g.root);
          this.gauntletGuardians.push(g);
        });
      });
    });
  }

  getAllLiveFighters() {
    const out = [...this.activeFighters];
    for (let i = 0; i < this.gauntletGuardians.length; i++) {
      const g = this.gauntletGuardians[i];
      if (!g.isDead && g.root.visible) out.push(g);
    }
    return out;
  }

  /**
   * Checks if defeating an elite Gauntlet Guardian completes its Tier 1 or Tier 2 Gate Gauntlet!
   */
  onGuardianSlain(enemy, factionSystem) {
    if (!enemy || !enemy.gauntletMeta || !factionSystem) return null;
    const { factionId, tier } = enemy.gauntletMeta;
    const remaining = this.gauntletGuardians.filter(
      (g) => g.gauntletMeta.factionId === factionId && g.gauntletMeta.tier === tier && !g.isDead
    ).length;
    if (remaining > 0) {
      return { unsealed: false, remaining, factionId, tier };
    }
    const res = factionSystem.markCitadelGateCleared(factionId, tier);
    return {
      unsealed: true,
      newlyCleared: res.newlyCleared,
      faction: res.faction,
      factionId,
      tier,
    };
  }

  _buildInstancedMeshes() {
    const count = this.disciples.length;
    const matBase = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.68,
      metalness: 0.14,
    });
    // Subtle Fresnel ink-rim highlight for crisp silhouette separation across 300 instanced disciples
    matBase.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `vec3 vDir = normalize(vViewPosition);
         float rim = pow(1.0 - max(dot(normalize(normal), vDir), 0.0), 3.0);
         gl_FragColor.rgb += vec3(0.24, 0.26, 0.32) * rim * 0.45;
         #include <dithering_fragment>`
      );
    };
    const sashMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.48,
      metalness: 0.28,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.62,
    });
    const hatMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.58,
      metalness: 0.22,
    });
    const weaponMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.8,
    });

    // 1. Sculpted Lathe V-Tapered Haori + Flared Hakama Martial Silhouette (75% Player Fidelity in 1 draw call!)
    const robePts = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.22, 0.02), // Boots base
      new THREE.Vector2(0.18, 0.26), // Tapered ankles
      new THREE.Vector2(0.39, 0.42), // Flared pleated hakama hem
      new THREE.Vector2(0.29, 0.82), // Hip / waist taper
      new THREE.Vector2(0.21, 0.94), // Narrow athletic waist
      new THREE.Vector2(0.34, 1.38), // Broad V-tapered haori chest & shoulders
      new THREE.Vector2(0.14, 1.5),  // Collar / neck base
      new THREE.Vector2(0.01, 1.51),
    ];
    const robeGeo = new THREE.LatheGeometry(robePts, 9);
    // 2. Sculpted Obi Waist Sash + Shoulder Mantle Band
    const sashPts = [
      new THREE.Vector2(0.23, 0.86),
      new THREE.Vector2(0.255, 0.96),
      new THREE.Vector2(0.23, 1.02),
      new THREE.Vector2(0.365, 1.36),
      new THREE.Vector2(0.32, 1.46),
      new THREE.Vector2(0.16, 1.49),
    ];
    const sashGeo = new THREE.LatheGeometry(sashPts, 9);
    // 3. Head
    const headGeo = new THREE.SphereGeometry(0.175, 8, 7);
    headGeo.translate(0, 1.66, 0);
    // 4. Conical Kasa / Martial Crown
    const hatGeo = new THREE.ConeGeometry(0.44, 0.22, 8);
    hatGeo.translate(0, 1.84, 0);
    // 5. Carried Martial Blade (Jian / Sabre / Cleaver)
    const weaponGeo = new THREE.BoxGeometry(0.06, 1.24, 0.11);
    weaponGeo.translate(0.4, 1.2, 0.24);

    this.robeMesh = new THREE.InstancedMesh(robeGeo, matBase, count);
    this.sashMesh = new THREE.InstancedMesh(sashGeo, sashMat, count);
    this.headMesh = new THREE.InstancedMesh(headGeo, skinMat, count);
    this.hatMesh = new THREE.InstancedMesh(hatGeo, hatMat, count);
    this.weaponMesh = new THREE.InstancedMesh(weaponGeo, weaponMat, count);

    const meshes = [this.robeMesh, this.sashMesh, this.headMesh, this.hatMesh, this.weaponMesh];
    meshes.forEach((m) => {
      m.castShadow = false;
      m.receiveShadow = true;
      m.frustumCulled = false;
      m.userData.skipInkOutline = true;
      this.group.add(m);
    });
    this.robeMesh.castShadow = true;

    const c = new THREE.Color();
    this.disciples.forEach((d, i) => {
      const pal = FACTION_PALETTES[d.factionId];
      const tierPal = pal[d.tier];
      this.robeMesh.setColorAt(i, c.setHex(tierPal.robe));
      this.sashMesh.setColorAt(i, c.setHex(tierPal.sash));
      this.headMesh.setColorAt(i, c.setHex(pal.skin));
      this.hatMesh.setColorAt(i, c.setHex(tierPal.hat));
      this.weaponMesh.setColorAt(i, c.setHex(tierPal.weapon));
    });
    meshes.forEach((m) => {
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });
  }

  _buildLieutenantMeshes() {
    this.lieutenants.forEach((lt) => {
      const pal = FACTION_PALETTES[lt.factionId];
      const root = new THREE.Group();
      root.position.copy(lt.pos);
      root.rotation.y = lt.baseYaw;
      // M21: Player-Height Heroic Lieutenant Scale (1.26x!)
      root.scale.setScalar(1.26);

      const robeMat = new THREE.MeshStandardMaterial({
        color: pal.elder.robe,
        roughness: 0.65,
        metalness: 0.18,
      });
      const sashMat = new THREE.MeshStandardMaterial({
        color: pal.elder.sash,
        roughness: 0.42,
        metalness: 0.45,
      });
      const skinMat = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.65 });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xe8bc4c,
        roughness: 0.35,
        metalness: 0.72,
      });

      // Lower pleated hakama robe
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.48, 0.92, 8), robeMat);
      lower.position.y = 0.46;
      lower.castShadow = true;
      root.add(lower);

      // Upper martial haori torso
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.28, 0.68, 8), robeMat);
      upper.position.y = 1.24;
      upper.castShadow = true;
      root.add(upper);

      // High-rank Lieutenant shoulder pauldrons & sash
      const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.33, 0.24, 8), sashMat);
      sash.position.y = 0.94;
      root.add(sash);
      [-0.4, 0.4].forEach((sx) => {
        const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.3), sashMat);
        pauldron.position.set(sx, 1.5, 0);
        root.add(pauldron);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.64, 6), robeMat);
        arm.position.set(sx * 0.95, 1.15, 0.08);
        arm.rotation.x = -0.22;
        root.add(arm);
      });

      // Head & Officer Crown
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), skinMat);
      head.position.y = 1.78;
      root.add(head);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.22, 6), goldMat);
      crown.position.y = 2.02;
      root.add(crown);

      // Ceremonial Banner Staff / Sword
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 1.45, 0.11),
        new THREE.MeshStandardMaterial({ color: pal.elder.weapon, roughness: 0.28, metalness: 0.8 })
      );
      blade.position.set(0.46, 1.28, 0.26);
      blade.rotation.z = -0.14;
      root.add(blade);

      // Floating Faction Service Indicator Ring + Glowing Orb (signals [E] Interaction!)
      const orbMat = new THREE.MeshBasicMaterial({ color: pal.lieutenantOrb });
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), orbMat);
      orb.position.y = 2.68;
      orb.userData.skipInkOutline = true;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.03, 6, 16),
        new THREE.MeshBasicMaterial({ color: 0xffe488 })
      );
      ring.position.y = 2.68;
      ring.rotation.x = Math.PI * 0.5;
      ring.userData.skipInkOutline = true;
      root.add(orb, ring);

      applyInkOutline(root, { thickness: 0.02 });
      this.group.add(root);
      lt.group = root;
      lt.orb = orb;
      lt.ring = ring;
    });
  }

  _writeDiscipleMatrix(d, time, playerPos, isHostile) {
    const i = d.index;
    if (d.state !== 'instanced') {
      this.robeMesh.setMatrixAt(i, this._zeroMat);
      this.sashMesh.setMatrixAt(i, this._zeroMat);
      this.headMesh.setMatrixAt(i, this._zeroMat);
      this.hatMesh.setMatrixAt(i, this._zeroMat);
      this.weaponMesh.setMatrixAt(i, this._zeroMat);
      return;
    }

    const breathe = Math.sin(time * 2.1 + d.phase) * 0.025;
    let kataTwist = 0;
    let kataBob = 0;
    let weaponTilt = -0.18;

    if (d.role === 'kata') {
      const kWave = Math.sin(time * 2.8 + d.kataGroup * 1.15);
      kataTwist = kWave * 0.28;
      kataBob = Math.abs(kWave) * 0.07;
      weaponTilt = -0.35 + kWave * 0.55;
    } else if (isHostile) {
      // Combat-ready watch stance encircling a hostile battle
      kataBob = Math.abs(Math.sin(time * 4.0 + d.phase)) * 0.04;
      weaponTilt = -0.62;
    }

    // Smooth gaze/body turn toward player when nearby
    let targetYaw = d.baseYaw;
    if (playerPos) {
      const dx = playerPos.x - d.pos.x;
      const dz = playerPos.z - d.pos.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < (isHostile ? 28 * 28 : 14 * 14)) {
        targetYaw = Math.atan2(dx, dz);
      }
    }
    d.currentYaw = wrapAngle(d.currentYaw + wrapAngle(targetYaw - d.currentYaw) * 0.12);

    const s = d.scale;
    const dummy = this._dummy;
    dummy.position.set(d.pos.x, d.pos.y - kataBob, d.pos.z);
    dummy.rotation.set(0, d.currentYaw + kataTwist, 0);
    dummy.scale.set(s, s * (1 + breathe), s);
    dummy.updateMatrix();
    this.robeMesh.setMatrixAt(i, dummy.matrix);
    this.sashMesh.setMatrixAt(i, dummy.matrix);

    // Head & Hat track slightly more directly without kata torso twist
    dummy.rotation.set(0, d.currentYaw, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    this.headMesh.setMatrixAt(i, dummy.matrix);
    this.hatMesh.setMatrixAt(i, dummy.matrix);

    // Weapon swings dynamically during courtyard martial katas!
    dummy.rotation.set(weaponTilt, d.currentYaw + kataTwist * 1.35, 0);
    dummy.updateMatrix();
    this.weaponMesh.setMatrixAt(i, dummy.matrix);
  }

  _updateAllInstanceMatrices(forceAll = false, playerPos = null, factionSystem = null) {
    const activeStrongholds = new Set();
    if (!forceAll && playerPos) {
      for (const sh of FACTION_STRONGHOLDS) {
        if (Math.abs(playerPos.x - sh.x) < 220 && Math.abs(playerPos.z - sh.z) < 240) {
          activeStrongholds.add(sh.id);
        }
      }
    }

    let touched = false;
    for (let i = 0; i < this.disciples.length; i++) {
      const d = this.disciples[i];
      if (!forceAll && !activeStrongholds.has(d.factionId) && !this._strongholdDirty[d.factionId]) {
        continue;
      }
      const hostile = factionSystem ? factionSystem.isHostile(d.factionId) : false;
      this._writeDiscipleMatrix(d, this._animTime, playerPos, hostile);
      touched = true;
    }

    if (forceAll || touched) {
      this._strongholdDirty.orthodox = false;
      this._strongholdDirty.unorthodox = false;
      this._strongholdDirty.demon = false;
      this.robeMesh.instanceMatrix.needsUpdate = true;
      this.sashMesh.instanceMatrix.needsUpdate = true;
      this.headMesh.instanceMatrix.needsUpdate = true;
      this.hatMesh.instanceMatrix.needsUpdate = true;
      this.weaponMesh.instanceMatrix.needsUpdate = true;
    }
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
    this.activeFighters.forEach((f) => {
      if (f.root) f.root.visible = Boolean(visible) && !f.isDead;
    });
    this.gauntletGuardians.forEach((g) => {
      if (g.root) g.root.visible = Boolean(visible) && !g.isDead;
    });
  }

  getNearestLieutenant(playerPos, maxDist = 4.2) {
    if (!playerPos) return null;
    let best = null;
    let bestD = maxDist;
    for (let i = 0; i < this.lieutenants.length; i++) {
      const lt = this.lieutenants[i];
      const d = Math.hypot(playerPos.x - lt.pos.x, playerPos.z - lt.pos.z);
      if (d < bestD) {
        bestD = d;
        best = lt;
      }
    }
    return best;
  }

  /**
   * Checks if a player attack swing hits any nearby non-hostile (or hostile) instanced disciple.
   * Returns provocation result when a disciple is struck!
   */
  checkPlayerAttackProvocation(player, factionSystem, ngPlusCycle = 0) {
    if (!player || !factionSystem || this._provokeCooldown > 0) return null;
    if (!player.attack || player.attack.phase !== 'active') return null;
    const pPos = player.position;

    let hitDisciple = null;
    let bestDist = 3.6;
    for (let i = 0; i < this.disciples.length; i++) {
      const d = this.disciples[i];
      if (d.state !== 'instanced') continue;
      const dist = Math.hypot(d.pos.x - pPos.x, d.pos.z - pPos.z);
      if (dist < bestDist) {
        bestDist = dist;
        hitDisciple = d;
      }
    }
    if (!hitDisciple) return null;

    this._provokeCooldown = 0.65;
    const result = factionSystem.provokeFaction(hitDisciple.factionId);
    // Immediately promote the struck disciple (and nearby comrades) into live combat!
    this._promoteDisciple(hitDisciple, ngPlusCycle);
    this._promoteNearestInStronghold(hitDisciple.factionId, pPos, 2, ngPlusCycle);
    return result;
  }

  _promoteDisciple(d, ngPlusCycle = 0) {
    if (!d || d.state !== 'instanced') return null;
    if (this.activeFighters.length >= MAX_ACTIVE_PROMOTED_FIGHTERS) return null;

    const pal = FACTION_PALETTES[d.factionId];
    const archetype = pal.archetypes[d.tier] || pal.archetypes.outer;
    const spawnDef = {
      id: `faction_${d.factionId}_${d.index}_${Date.now()}`,
      archetype,
      x: d.pos.x,
      z: d.pos.z,
    };
    const fighter = new RoamingEnemy(spawnDef);
    fighter.factionId = d.factionId;
    fighter.crowdIndex = d.index;
    fighter.facingYaw = d.currentYaw;
    fighter.aiState = 'chase';
    if (ngPlusCycle > 0 && fighter.applyNgPlusScaling) {
      fighter.applyNgPlusScaling(ngPlusCycle);
    }
    this.scene.add(fighter.root);
    this.activeFighters.push(fighter);

    d.state = 'promoted';
    this._strongholdDirty[d.factionId] = true;
    return fighter;
  }

  _promoteNearestInStronghold(factionId, playerPos, maxToAdd, ngPlusCycle = 0) {
    let added = 0;
    const candidates = [];
    for (let i = 0; i < this.disciples.length; i++) {
      const d = this.disciples[i];
      if (d.factionId !== factionId || d.state !== 'instanced') continue;
      const dist = Math.hypot(d.pos.x - playerPos.x, d.pos.z - playerPos.z);
      if (dist < 34) {
        candidates.push({ d, dist });
      }
    }
    candidates.sort((a, b) => a.dist - b.dist);
    for (let i = 0; i < candidates.length && added < maxToAdd; i++) {
      if (this.activeFighters.length >= MAX_ACTIVE_PROMOTED_FIGHTERS) break;
      this._promoteDisciple(candidates[i].d, ngPlusCycle);
      added++;
    }
  }

  /**
   * Pacifies a stronghold after paying Tribute or changing standing back to Neutral+.
   */
  pacifyFaction(factionId) {
    for (let i = this.activeFighters.length - 1; i >= 0; i--) {
      const f = this.activeFighters[i];
      if (f.factionId !== factionId) continue;
      if (f.root && f.root.parent) f.root.parent.remove(f.root);
      const d = this.disciples[f.crowdIndex];
      if (d && d.state === 'promoted') {
        d.state = 'instanced';
      }
      this.activeFighters.splice(i, 1);
    }
    this._strongholdDirty[factionId] = true;
  }

  resetAll(resetGauntlets = false) {
    for (let i = this.activeFighters.length - 1; i >= 0; i--) {
      const f = this.activeFighters[i];
      if (f.root && f.root.parent) f.root.parent.remove(f.root);
    }
    this.activeFighters = [];
    for (let i = 0; i < this.disciples.length; i++) {
      this.disciples[i].state = 'instanced';
      this.disciples[i].respawnTimer = 0;
    }
    if (resetGauntlets) {
      for (let i = 0; i < this.gauntletGuardians.length; i++) {
        this.gauntletGuardians[i].respawn();
      }
    }
    this._strongholdDirty = { orthodox: true, unorthodox: true, demon: true };
    this._updateAllInstanceMatrices(true);
  }

  update(dt, { player = null, factionSystem = null, ngPlusCycle = 0, engagedBoss = null } = {}) {
    this._animTime += dt;
    if (this._promoteCooldown > 0) this._promoteCooldown = Math.max(0, this._promoteCooldown - dt);
    if (this._provokeCooldown > 0) this._provokeCooldown = Math.max(0, this._provokeCooldown - dt);

    const playerPos = player ? player.position : null;

    // 1. Animate 9 Named Interactive Lieutenants (with M25 distance LOD culling > 150m)
    for (let i = 0; i < this.lieutenants.length; i++) {
      const lt = this.lieutenants[i];
      let dist = 0;
      if (playerPos) {
        dist = Math.hypot(playerPos.x - lt.pos.x, playerPos.z - lt.pos.z);
        if (lt.group) lt.group.visible = dist < 170;
        if (dist >= 150) continue;
      }
      if (lt.orb) {
        lt.orb.position.y = 2.68 + Math.sin(this._animTime * 2.8 + lt.phase) * 0.1;
        lt.orb.rotation.y += dt * 1.8;
      }
      if (lt.ring) {
        lt.ring.position.y = 2.68 + Math.sin(this._animTime * 2.8 + lt.phase) * 0.1;
        lt.ring.rotation.z += dt * 1.1;
      }
      if (lt.group && playerPos) {
        const dx = playerPos.x - lt.pos.x;
        const dz = playerPos.z - lt.pos.z;
        const targetYaw = dist < 12 ? Math.atan2(dx, dz) : lt.baseYaw;
        lt.currentYaw = wrapAngle(lt.currentYaw + wrapAngle(targetYaw - lt.currentYaw) * Math.min(1, dt * 6));
        lt.group.rotation.y = lt.currentYaw;
      }
    }

    // 2. Tick respawn timers for defeated instanced disciples
    for (let i = 0; i < this.disciples.length; i++) {
      const d = this.disciples[i];
      if (d.state === 'defeated') {
        d.respawnTimer -= dt;
        if (d.respawnTimer <= 0) {
          d.state = 'instanced';
          this._strongholdDirty[d.factionId] = true;
        }
      }
    }

    // 3. Clean up dead or far-leashed promoted fighters & update live ones
    for (let i = this.activeFighters.length - 1; i >= 0; i--) {
      const f = this.activeFighters[i];
      if (f.isDead) {
        // Wait briefly so death/reward processing completes in main.js (handled by _crowdCleanupTimer)
        f._crowdCleanupTimer = (f._crowdCleanupTimer || 0) + dt;
        if (f._crowdCleanupTimer > 2.2) {
          if (f.root && f.root.parent) f.root.parent.remove(f.root);
          const d = this.disciples[f.crowdIndex];
          if (d) {
            d.state = 'defeated';
            d.respawnTimer = 45;
            this._strongholdDirty[d.factionId] = true;
          }
          this.activeFighters.splice(i, 1);
        }
        continue;
      }

      // Despawn gracefully back into instanced rank if player fled far from stronghold
      if (playerPos) {
        const distHome = Math.hypot(playerPos.x - f.spawnPos.x, playerPos.z - f.spawnPos.z);
        if (distHome > 68 || (factionSystem && !factionSystem.isHostile(f.factionId))) {
          if (f.root && f.root.parent) f.root.parent.remove(f.root);
          const d = this.disciples[f.crowdIndex];
          if (d) {
            d.state = 'instanced';
            this._strongholdDirty[d.factionId] = true;
          }
          this.activeFighters.splice(i, 1);
          continue;
        }
      }

      f.update(dt, player);
    }

    // 3.5. Update M23 Progressive Citadel Gate Gauntlet Guardians!
    for (let i = 0; i < this.gauntletGuardians.length; i++) {
      const g = this.gauntletGuardians[i];
      if (g.isDead || !g.root.visible) continue;
      const meta = g.gauntletMeta;
      // Stand down peacefully if player holds Respected/Honored standing OR gate already cleared
      const gateAlreadyOpen = factionSystem && factionSystem.isCitadelGateOpen(meta.factionId, meta.tier);
      const isFriendly = factionSystem && factionSystem.hasRankAtLeast(meta.factionId, 'respected');
      if (isFriendly || gateAlreadyOpen) {
        g.attack = null;
        g.aiState = 'idle';
        if (g.barSprite) g.barSprite.visible = false;
        continue;
      }
      if (playerPos) {
        const dist = Math.hypot(playerPos.x - g.position.x, playerPos.z - g.position.z);
        if (dist < 42) {
          g.update(dt, player, false, this.gauntletGuardians);
        }
      }
    }

    // 4. Dynamic Hostile Promotion (don't flood boss duel arena while player is actively dueling the Boss!)
    if (playerPos && factionSystem && this._promoteCooldown <= 0 && !engagedBoss) {
      for (const sh of FACTION_STRONGHOLDS) {
        if (!factionSystem.isHostile(sh.id)) continue;
        const inCompound = Math.abs(playerPos.x - sh.x) < sh.halfW + 12 && Math.abs(playerPos.z - sh.z) < sh.halfD + 12;
        const distBoss = sh.bossPos ? Math.hypot(playerPos.x - sh.bossPos.x, playerPos.z - sh.bossPos.z) : 999;
        if (inCompound && distBoss > 30.0) {
          if (this.activeFighters.length < MAX_ACTIVE_PROMOTED_FIGHTERS) {
            this._promoteNearestInStronghold(sh.id, playerPos, 2, ngPlusCycle);
            this._promoteCooldown = 1.4;
          }
          break;
        }
      }
    }

    // 5. Update GPU-instanced matrices for nearby strongholds
    this._updateAllInstanceMatrices(false, playerPos, factionSystem);
  }
}
