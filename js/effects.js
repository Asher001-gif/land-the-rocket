import * as THREE from '../vendor/three.module.js';

// Pooled voxel cubes used for exhaust, smoke, explosions, splashes and confetti.
export class Effects {
  constructor(scene, count = 260) {
    const geo = new THREE.BoxGeometry(1, 1, 1);
    this.items = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
      m.visible = false; scene.add(m);
      this.items.push({ m, vx: 0, vy: 0, vz: 0, life: 0, max: 1, size: 0.2, g: 0, spin: 0 });
    }
    this.next = 0;
    this.night = false;   // night levels: no grey smoke (only glowing sparks are visible)
  }

  emit(x, y, z, vx, vy, vz, life, size, color, g = 0) {
    const p = this.items[this.next]; this.next = (this.next + 1) % this.items.length;
    p.m.position.set(x, y, z); p.m.material.color.set(color); p.m.visible = true;
    p.m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    Object.assign(p, { vx, vy, vz, life, max: life, size, g, spin: (Math.random() - 0.5) * 8 });
  }

  exhaust(l) {
    const dx = -Math.sin(l.a), dy = -Math.cos(l.a);
    for (let n = 0; n < 2; n++) {
      const sp = 5 + Math.random() * 4, j = () => (Math.random() - 0.5) * 1.6;
      this.emit(l.x + dx * 1.5 + j() * 0.15, l.y + dy * 1.5, j() * 0.15,
        dx * sp + l.vx * 0.4 + j(), dy * sp + l.vy * 0.4 + j(), j() * 0.6,
        0.3 + Math.random() * 0.25, 0.16 + Math.random() * 0.14, Math.random() < 0.5 ? 0xff8a1f : 0xffd93b);
    }
    if (!this.night && Math.random() < 0.35) this.emit(l.x + dx * 1.7, l.y + dy * 1.7, 0, dx * 3 + (Math.random() - 0.5), dy * 3, (Math.random() - 0.5), 0.8, 0.28, 0x9aa3ad);
  }

  // Slingshot launch: a burst of sparks out of the back of the rocket (power 0..1 sets how big).
  launch(l, power) {
    const dx = -Math.sin(l.a), dy = -Math.cos(l.a), n = 14 + Math.round(power * 26);
    for (let i = 0; i < n; i++) {
      const sp = 4 + Math.random() * (6 + power * 10), j = () => (Math.random() - 0.5) * 3;
      this.emit(l.x + dx * 1.4, l.y + dy * 1.4, 0, dx * sp + j(), dy * sp + j(), j() * 0.6, 0.35 + Math.random() * 0.4,
        0.16 + Math.random() * 0.2, i % 3 === 0 ? 0xffffff : (i % 2 ? 0xff8a1f : 0xffd93b));
    }
  }

  explode(x, y, water) {
    const cols = [0xf3f3f3, 0xe0403a, 0x555b66, 0x3b7be0];
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 7;
      this.emit(x, y, 0, Math.cos(a) * s, Math.sin(a) * s + 3, (Math.random() - 0.5) * 6, 1.6 + Math.random(), 0.2 + Math.random() * 0.25, cols[i % 4], 14);
    }
    for (let i = 0; i < 45; i++) {
      const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 8;
      this.emit(x, y, 0, Math.cos(a) * s, Math.sin(a) * s, (Math.random() - 0.5) * 6, 0.5 + Math.random() * 0.5, 0.25 + Math.random() * 0.3,
        water ? (i % 2 ? 0xbfe6ff : 0x4fa8f0) : (i % 2 ? 0xff7a18 : 0xffd93b), water ? 12 : 2);
    }
  }

  // Cannon fired (pirate levels): a flash of sparks and a puff of smoke at the muzzle, pointing the way the barrel points (e = elevation, the barrel aims towards -X).
  cannon(x, y, e) {
    const dx = -Math.cos(e), dy = Math.sin(e);
    for (let i = 0; i < 12; i++) { const sp = 3 + Math.random() * 6, j = () => (Math.random() - 0.5) * 2.5; this.emit(x, y, 0, dx * sp + j(), dy * sp + j(), j() * 0.5, 0.25 + Math.random() * 0.2, 0.16 + Math.random() * 0.14, i % 2 ? 0xffd93b : 0xff8a1f); }
    for (let i = 0; i < 6; i++) this.emit(x + dx * 0.3, y + dy * 0.3, (Math.random() - 0.5) * 0.8, dx * (1 + Math.random() * 2), dy * (1 + Math.random() * 2) + 0.6, (Math.random() - 0.5), 0.9 + Math.random() * 0.4, 0.4 + Math.random() * 0.3, 0x8a8f99);
  }

  // The barrel swinging round to aim: just a little puff of smoke so you can see which cannons are about to fire.
  aimPuff(x, y) { for (let i = 0; i < 2; i++) this.emit(x, y, 0, (Math.random() - 0.5), 0.6 + Math.random(), (Math.random() - 0.5) * 0.5, 0.7, 0.3, 0xb9bec7); }

  // A cannonball landing: earth and sparks on an island, a splash in the sea.
  impact(x, y, water) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI, s = 2 + Math.random() * 5;
      this.emit(x, y, 0, Math.cos(a) * s, Math.sin(a) * s + 2, (Math.random() - 0.5) * 3, 0.5 + Math.random() * 0.4, 0.18 + Math.random() * 0.2, water ? (i % 2 ? 0xbfe6ff : 0x4fa8f0) : (i % 3 === 0 ? 0xffb02e : (i % 2 ? 0x7f522f : 0x8a8f99)), 12);
    }
  }

  confetti(x, y) {
    const cols = [0xff5d5d, 0xffd93b, 0x4fc3ff, 0x7ee081, 0xffffff];
    for (let i = 0; i < 70; i++) {
      this.emit(x, y + 1, 0, (Math.random() - 0.5) * 9, 5 + Math.random() * 8, (Math.random() - 0.5) * 6, 1.6 + Math.random(), 0.18, cols[i % 5], 9);
    }
  }

  clear() { for (const p of this.items) { p.life = 0; p.m.visible = false; } }

  update(dt) {
    for (const p of this.items) {
      if (p.life <= 0) continue;
      p.life -= dt; if (p.life <= 0) { p.m.visible = false; continue; }
      p.vy -= p.g * dt;
      p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
      p.m.rotation.x += p.spin * dt; p.m.rotation.y += p.spin * dt;
      p.m.scale.setScalar(p.size * Math.max(0.05, p.life / p.max));
    }
  }
}
