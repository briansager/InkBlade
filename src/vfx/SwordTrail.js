import * as THREE from 'three';
import trailVert from '../shaders/trail.vert.glsl?raw';
import trailFrag from '../shaders/trail.frag.glsl?raw';

export class SwordTrail {
  constructor(scene, { edgeColor = 0xe63238, maxSamples = 28, lifetime = 0.22 } = {}) {
    this.scene = scene;
    this.maxSamples = maxSamples;
    this.lifetime = lifetime;
    this.samples = [];

    const maxVerts = maxSamples * 2;
    this.positions = new Float32Array(maxVerts * 3);
    this.ages = new Float32Array(maxVerts);
    this.sides = new Float32Array(maxVerts);

    const indices = [];
    for (let i = 0; i < maxSamples - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('aAge', new THREE.BufferAttribute(this.ages, 1));
    this.geometry.setAttribute('aSide', new THREE.BufferAttribute(this.sides, 1));
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);

    this.material = new THREE.ShaderMaterial({
      vertexShader: trailVert,
      fragmentShader: trailFrag,
      uniforms: {
        uCoreColor: { value: new THREE.Color(0x06070a) },
        uEdgeColor: { value: new THREE.Color(edgeColor) },
        uIntensity: { value: 1.0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    this.scene.add(this.mesh);
  }

  addSample(baseWorld, tipWorld) {
    this.samples.unshift({
      base: baseWorld.clone(),
      tip: tipWorld.clone(),
      age: 0,
    });

    if (this.samples.length > this.maxSamples) {
      this.samples.pop();
    }
  }

  clear() {
    this.samples.length = 0;
    this.geometry.setDrawRange(0, 0);
  }

  update(dt, { emitting = false, baseWorld = null, tipWorld = null, intensity = 1.0 } = {}) {
    this.material.uniforms.uIntensity.value = intensity;

    for (let i = this.samples.length - 1; i >= 0; i--) {
      this.samples[i].age += dt;
      if (this.samples[i].age >= this.lifetime) {
        this.samples.splice(i, 1);
      }
    }

    if (emitting && baseWorld && tipWorld) {
      this.addSample(baseWorld, tipWorld);
    }

    const count = this.samples.length;
    if (count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }

    for (let i = 0; i < count; i++) {
      const s = this.samples[i];
      const normAge = Math.min(1, s.age / this.lifetime);
      const vi = i * 2;

      // Base vertex (vSide = 0)
      this.positions[vi * 3] = s.base.x;
      this.positions[vi * 3 + 1] = s.base.y;
      this.positions[vi * 3 + 2] = s.base.z;
      this.ages[vi] = normAge;
      this.sides[vi] = 0.0;

      // Tip vertex (vSide = 1)
      this.positions[(vi + 1) * 3] = s.tip.x;
      this.positions[(vi + 1) * 3 + 1] = s.tip.y;
      this.positions[(vi + 1) * 3 + 2] = s.tip.z;
      this.ages[vi + 1] = normAge;
      this.sides[vi + 1] = 1.0;
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aAge.needsUpdate = true;
    this.geometry.attributes.aSide.needsUpdate = true;
    this.geometry.setDrawRange(0, (count - 1) * 6);
  }
}
