import * as THREE from '../vendor/three.module.js';
import { windStrength } from './physics.js';

// Wind streaks: thin white lines drifting in the wind's direction. Near the ground they are few, short and slow; the higher up,
// the longer, brighter and faster they get - so you can read the wind strength at a glance. Purely visual.
export class WindStreaks {
  constructor(scene, level, count = 90) {
    this.level = level; this.dir = level.wind.dir; this.group = new THREE.Group(); scene.add(this.group);
    const geo = new THREE.BoxGeometry(1, 0.06, 0.06);
    this.items = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false }));
      this.group.add(m); this.items.push({ m, k: 0.8 + Math.random() * 0.4, y: 0, x: 0 });
    }
    this.cx = 0; this.cy = 6; this.items.forEach((p) => this.respawn(p, true));
  }

  respawn(p, anywhere) {
    p.y = Math.max(1, this.cy + (Math.random() * 2 - 1) * 15);
    p.x = this.cx + (anywhere ? (Math.random() * 2 - 1) * 32 : -this.dir * 32);
    p.m.position.z = -3 + Math.random() * 7;
  }

  update(dt, camX, camY) {
    this.cx = camX; this.cy = camY;
    for (const p of this.items) {
      const s = windStrength(this.level, p.y), t = Math.min(1, s / this.level.wind.a1);   // t: 0 (calm) .. 1 (full gale)
      p.x += this.dir * (2 + s * 4) * p.k * dt;
      if (Math.abs(p.x - camX) > 32 || Math.abs(p.y - camY) > 16) this.respawn(p, false);
      p.m.position.x = p.x; p.m.position.y = p.y;
      p.m.scale.x = 0.8 + t * 5 * p.k;
      p.m.material.opacity = 0.08 + t * 0.5;
    }
  }

  dispose(scene) { scene.remove(this.group); for (const p of this.items) p.m.material.dispose(); this.items[0].m.geometry.dispose(); }
}
