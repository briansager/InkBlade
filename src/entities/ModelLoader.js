import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const STATE_MATCHERS = {
  idle: ['idle', 'stand', 'breath'],
  move: ['run', 'walk', 'move', 'jog', 'strafe'],
  dodge: ['dodge', 'roll', 'evade', 'dash'],
  light: ['light', 'slash', 'combo', 'attack1', 'attack'],
  heavy: ['heavy', 'cleave', 'smash', 'attack2', 'strong'],
  guard: ['guard', 'block', 'parry', 'defend'],
  hitstun: ['hit', 'impact', 'recoil', 'damage'],
  stagger: ['stagger', 'kneel', 'stun', 'dizzy'],
  death: ['death', 'die', 'defeat'],
};

const RIGHT_HAND_BONE_NAMES = [
  'mixamorigRightHand',
  'mixamorig:RightHand',
  'RightHand',
  'hand_r',
  'Hand_R',
  'Bip01_R_Hand',
];

async function probeGlbExists(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (!res.ok) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    // Guard against Vite SPA fallback returning text/html
    if (ct.includes('text/html')) return false;
    return (
      ct.includes('model/gltf-binary') ||
      ct.includes('application/octet-stream') ||
      ct === ''
    );
  } catch {
    return false;
  }
}

function findRightHandBone(root) {
  let found = null;
  root.traverse((obj) => {
    if (found) return;
    if (!obj.isBone && !obj.name) return;
    const lower = obj.name.toLowerCase();
    for (const candidate of RIGHT_HAND_BONE_NAMES) {
      if (lower === candidate.toLowerCase() || lower.includes('righthand')) {
        found = obj;
        return;
      }
    }
  });
  return found;
}

function mapAnimations(mixer, clips) {
  const actions = {};
  if (!clips || clips.length === 0) return actions;

  for (const [state, keywords] of Object.entries(STATE_MATCHERS)) {
    const match = clips.find((clip) => {
      const name = (clip.name || '').toLowerCase();
      return keywords.some((kw) => name.includes(kw));
    });
    if (match) {
      const action = mixer.clipAction(match);
      const isOneShot = ['dodge', 'light', 'heavy', 'hitstun', 'death'].includes(state);
      if (isOneShot) {
        action.setLoop(THREE.LoopOnce, 1);
        action.clampWhenFinished = state === 'death';
      }
      actions[state] = action;
    }
  }

  // Fallback idle to first available clip if none matched by name
  if (!actions.idle && clips.length > 0) {
    actions.idle = mixer.clipAction(clips[0]);
  }

  return actions;
}

export function hasBundledModel(role) {
  const filename = `${role}.glb`.toLowerCase();
  const bundled =
    typeof __INKBLADE_MODEL_FILES__ !== 'undefined' && Array.isArray(__INKBLADE_MODEL_FILES__)
      ? __INKBLADE_MODEL_FILES__
      : [];
  return bundled.some((f) => String(f).toLowerCase() === filename);
}

/**
 * Checks `public/models/<role>.glb` against build-time `__INKBLADE_MODEL_FILES__` manifest
 * and loads a rigged Mixamo GLB with AnimationMixer and right-hand weapon socket only if present.
 * Returns `null` silently with zero network 404 requests when no `.glb` exists.
 */
export async function loadOptionalRig(role, targetHeight = 1.82) {
  if (!hasBundledModel(role)) return null;

  const url = `./models/${role}.glb`;
  const exists = await probeGlbExists(url);
  if (!exists) return null;

  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync(url);
    const model = gltf.scene;

    // Normalize model height & enable shadow casting
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    if (size.y > 0.01) {
      const scale = targetHeight / size.y;
      model.scale.setScalar(scale);
    }

    // Ground feet at y = 0
    const scaledBox = new THREE.Box3().setFromObject(model);
    model.position.y -= scaledBox.min.y;

    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    const mixer = new THREE.AnimationMixer(model);
    const actions = mapAnimations(mixer, gltf.animations);
    const rightHandBone = findRightHandBone(model);

    let activeState = null;
    let activeAction = null;

    if (actions.idle) {
      actions.idle.play();
      activeState = 'idle';
      activeAction = actions.idle;
    }

    return {
      model,
      mixer,
      actions,
      rightHandBone,
      playState(state, fadeSeconds = 0.14) {
        const resolved = actions[state] ? state : 'idle';
        if (resolved === activeState || !actions[resolved]) return;

        const nextAction = actions[resolved];
        nextAction.reset();
        nextAction.enabled = true;
        nextAction.play();

        if (activeAction) {
          activeAction.crossFadeTo(nextAction, fadeSeconds, false);
        }

        activeState = resolved;
        activeAction = nextAction;
      },
      update(dt) {
        mixer.update(dt);
      },
    };
  } catch {
    return null;
  }
}
