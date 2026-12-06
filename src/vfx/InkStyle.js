import * as THREE from 'three';
import inkOutlineVert from '../shaders/inkOutline.vert.glsl?raw';
import inkOutlineFrag from '../shaders/inkOutline.frag.glsl?raw';

const outlineMaterials = new Set();

export function createInkOutlineMaterial({
  thickness = 0.018,
  color = 0x05070b,
  fogColor = 0x16202e,
  fogDensity = 0.0145,
} = {}) {
  const mat = new THREE.ShaderMaterial({
    vertexShader: inkOutlineVert,
    fragmentShader: inkOutlineFrag,
    uniforms: {
      uThickness: { value: thickness },
      uColor: { value: new THREE.Color(color) },
      uFogColor: { value: new THREE.Color(fogColor) },
      uFogDensity: { value: fogDensity },
    },
    side: THREE.BackSide,
    depthWrite: true,
  });

  outlineMaterials.add(mat);
  return mat;
}

/**
 * Syncs all ink-outline shader fog uniforms with the live scene FogExp2
 * (keeps outlines seamlessly blended during Phase 1 -> Phase 2 transitions).
 */
export function syncInkOutlineFog(scene) {
  if (!scene || !scene.fog) return;
  for (const mat of outlineMaterials) {
    mat.uniforms.uFogColor.value.copy(scene.fog.color);
    mat.uniforms.uFogDensity.value = scene.fog.density;
  }
}

/**
 * Attaches inverted-hull sumi-e ink-outline child meshes to eligible opaque meshes
 * under `rootObject`, skipping blades/emissive VFX/transparent helpers so weapon glints
 * and Fresnel rim highlights stay sharp.
 */
export function applyInkOutline(
  rootObject,
  { thickness = 0.018, color = 0x05070b, skipPredicate = null } = {}
) {
  const outlineMat = createInkOutlineMaterial({ thickness, color });
  const targets = [];

  rootObject.traverse((obj) => {
    if (!obj.isMesh || obj.userData.isInkOutline || obj.userData.skipInkOutline) return;
    if (obj.material && obj.material.transparent) return;
    if (skipPredicate && skipPredicate(obj)) return;
    targets.push(obj);
  });

  const created = [];
  for (const mesh of targets) {
    const outlineMesh = new THREE.Mesh(mesh.geometry, outlineMat);
    outlineMesh.userData.isInkOutline = true;
    outlineMesh.castShadow = false;
    outlineMesh.receiveShadow = false;
    outlineMesh.frustumCulled = mesh.frustumCulled;
    mesh.add(outlineMesh);
    created.push(outlineMesh);
  }

  return created;
}

/**
 * Toggles visibility of all sumi-e ink-outline meshes across a scene or subtree.
 */
export function setInkOutlinesEnabled(rootObject, enabled) {
  rootObject.traverse((obj) => {
    if (obj.userData && obj.userData.isInkOutline) {
      obj.visible = enabled;
    }
  });
}
