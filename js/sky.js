import * as THREE from '../vendor/three.module.js';

export const HORIZON = 0xcfeaff;

export function createSky(scene) {
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(900, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(0x3d8fe6) }, bottom: { value: new THREE.Color(HORIZON) } },
      vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 bottom; varying vec3 p; void main(){ float h = clamp(normalize(p).y, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, pow(h, 0.55)), 1.0); }',
    }));
  dome.renderOrder = -10;
  scene.add(dome);

  // Blocky clouds. They just drift slowly - nothing in the game reacts to them.
  const clouds = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const geo = new THREE.BoxGeometry(1, 1, 1);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 22; c++) {
    const cloud = new THREE.Group();
    const parts = 4 + Math.floor(rnd() * 4);
    for (let p = 0; p < parts; p++) {
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(3 + rnd() * 5, 1.5 + rnd() * 1.5, 3 + rnd() * 3);
      m.position.set((p - parts / 2) * 3.2 + rnd() * 2, rnd() * 1.2, rnd() * 3);
      cloud.add(m);
    }
    cloud.position.set(-60 + rnd() * 220, 24 + rnd() * 18, -(25 + rnd() * 70));
    cloud.userData.speed = 0.3 + rnd() * 0.5;
    clouds.add(cloud);
  }
  scene.add(clouds);

  const top = dome.material.uniforms.top.value, bottom = dome.material.uniforms.bottom.value;
  const DAY = [top.getHex(), bottom.getHex()];
  const STORM = [0x1c212d, 0x59606e], LIGHT = new THREE.Color(0xdbe6ff);
  let stormOn = false;
  return {
    horizon: bottom,                     // live colour of the horizon (the fog follows it during lightning flashes)
    // Storm levels: a dark grey sky and no white clouds (the level draws its own dark ones). Call after setNight.
    setStorm(on) { stormOn = on; if (on) { top.setHex(STORM[0]); bottom.setHex(STORM[1]); clouds.visible = false; } },
    setFlash(v) { if (!stormOn) return; top.setHex(STORM[0]).lerp(LIGHT, v * 0.7); bottom.setHex(STORM[1]).lerp(LIGHT, v * 0.9); },
    setNight(on) {
      top.setHex(on ? 0x010208 : DAY[0]); bottom.setHex(on ? 0x04060c : DAY[1]);
      clouds.visible = !on;
    },
    update(dt, camPos) {
      dome.position.copy(camPos);
      for (const c of clouds.children) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 170) c.position.x = -70;
      }
    },
  };
}
