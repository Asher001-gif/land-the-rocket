import * as THREE from '../vendor/three.module.js';

const PALETTE = [0xf3f3f3, 0xe0403a, 0x555b66, 0x3b7be0];   // body, nose+fins, engine, band
export const ROCKET_SCALE = 0.2;

export async function loadRocketGeometry(url) {
  const d = await (await fetch(url)).json();
  const pos = new Float32Array(d.t.length * 3), col = new Float32Array(d.t.length * 3), c = new THREE.Color();
  d.t.forEach((vi, n) => {
    pos.set([d.v[vi * 3], d.v[vi * 3 + 1], d.v[vi * 3 + 2]], n * 3);
    c.set(PALETTE[d.c[Math.floor(n / 3)]]); col.set([c.r, c.g, c.b], n * 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();             // non-indexed -> flat, low-poly shading
  return g;
}

export class RocketView {
  constructor(geometry, ghost = false, tint = null) {
    this.group = new THREE.Group();
    // ghost = the pale "mirror" rocket (level 16): same model, washed out and see-through
    const mat = ghost
      ? new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, transparent: true, opacity: 0.55, emissive: 0x9fc4ff, emissiveIntensity: 0.55 })
      : new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    if (tint !== null) mat.color.setHex(tint);       // level 20: the second rocket is tinted so you can tell them apart
    this.model = new THREE.Mesh(geometry, mat);
    this.model.scale.setScalar(ROCKET_SCALE);
    this.model.castShadow = !ghost;
    this.group.add(this.model);

    // Low-poly flame: orange outer cone, yellow inner cone
    this.flame = new THREE.Group();
    const cone = (r, h, color) => {
      const g = new THREE.ConeGeometry(r, h, 5); g.rotateX(Math.PI); g.translate(0, -h / 2, 0);
      return new THREE.Mesh(g, new THREE.MeshBasicMaterial(ghost ? { color, transparent: true, opacity: 0.45 } : { color }));
    };
    this.outer = cone(0.3, 1.5, 0xff7a18); this.inner = cone(0.17, 0.95, 0xffe14a);
    this.flame.add(this.outer, this.inner);
    this.flame.position.y = -1.3;
    this.group.add(this.flame);
  }

  sync(l, t) {
    const sh = l.charging ? l.charge * 0.1 : 0;   // slingshot: the rocket trembles as power builds
    this.group.position.set(l.x + (Math.random() - 0.5) * sh, l.y + (Math.random() - 0.5) * sh, 0);
    this.group.rotation.z = -l.a;
    const on = l.thrusting && l.state === 'flying';
    this.flame.visible = on;
    if (on) {
      const f = 0.85 + Math.random() * 0.4;
      this.outer.scale.set(1 + Math.random() * 0.2, f, 1 + Math.random() * 0.2);
      this.inner.scale.set(1, 0.9 + Math.random() * 0.45, 1);
      this.flame.rotation.y = t * 9;
    }
  }
}
