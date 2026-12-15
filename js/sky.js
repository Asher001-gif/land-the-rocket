import * as THREE from '../vendor/three.module.js';

export const HORIZON = 0xcfeaff;

export function createSky(scene) {
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(900, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(0x3d8fe6) }, bottom: { value: new THREE.Color(HORIZON) }, time: { value: 0 }, aurora: { value: 0 } },
      vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: [
        'uniform vec3 top; uniform vec3 bottom; uniform float time; uniform float aurora; varying vec3 p;',
        'float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }',
        'float noise(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }',
        // one aurora curtain: a wavy bottom edge that is sharp, rays that flicker slowly, and a glow that fades upwards; green low down, purple higher up
        'vec3 curtain(float az, float e, float seed, float speed, float lift){',
        '  float wave = noise(vec2(az * 2.2 + time * 0.05 * speed, seed)) * 0.32 + noise(vec2(az * 5.5 - time * 0.07 * speed, seed + 7.0)) * 0.12;',
        '  float rel = e - (0.10 + lift + wave * 0.55);',
        '  float body = smoothstep(0.0, 0.035, rel) * exp(-rel * 3.0);',
        '  float rays = 0.5 + 0.5 * noise(vec2(az * 38.0 + time * 0.25 * speed, e * 2.5 - time * 0.08));',
        '  float flow = noise(vec2(az * 7.0 + time * 0.1 * speed, e * 2.0 + seed));',
        '  vec3 g = vec3(0.12, 1.0, 0.5), v = vec3(0.64, 0.26, 0.96);',
        '  return mix(g, v, smoothstep(0.02, 0.28, rel + flow * 0.22)) * body * rays * (0.45 + flow);',
        '}',
        'void main(){',
        '  vec3 n = normalize(p); float h = clamp(n.y, 0.0, 1.0);',
        '  vec3 col = mix(bottom, top, pow(h, 0.55));',
        '  if (aurora > 0.5) {',
        '    float az = atan(n.x, -n.z), e = n.y;',
        '    col += (curtain(az, e, 3.0, 1.0, 0.0) * 1.2 + curtain(az * 1.3 + 1.7, e, 11.0, 0.7, 0.07) * 0.8) * smoothstep(0.0, 0.05, e);',
        '    vec2 g = vec2(az * 120.0, e * 120.0), id = floor(g), f = fract(g) - 0.5; float r = hash(id);',   // twinkling stars
        '    float star = step(0.965, r) * smoothstep(0.2, 0.0, length(f)) * (0.55 + 0.45 * sin(time * (1.5 + r * 3.0) + r * 60.0)) * smoothstep(0.01, 0.08, e);',
        '    col += vec3(0.85, 0.92, 1.0) * star * 1.2;',
        '  }',
        '  gl_FragColor = vec4(col, 1.0);',
        '}',
      ].join('\n'),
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
  const STORM = [0x1c212d, 0x59606e], LIGHT = new THREE.Color(0xdbe6ff), RAIN = [0x3d4553, 0x848d9b], AURORA = [0x03061a, 0x0e2c3f];
  let clock = 0;
  let stormOn = false;
  return {
    horizon: bottom,                     // live colour of the horizon (the fog follows it during lightning flashes)
    // Storm levels: a dark grey sky and no white clouds (the level draws its own dark ones). Call after setNight.
    setStorm(on) { stormOn = on; if (on) { top.setHex(STORM[0]); bottom.setHex(STORM[1]); clouds.visible = false; } },
    setFlash(v) { if (!stormOn) return; top.setHex(STORM[0]).lerp(LIGHT, v * 0.7); bottom.setHex(STORM[1]).lerp(LIGHT, v * 0.9); },
    // Level 33: a soft grey rainy sky, no white clouds. Call after setNight.
    setRain(on) { if (on) { top.setHex(RAIN[0]); bottom.setHex(RAIN[1]); clouds.visible = false; } },
    // Level 32: a starry night with northern lights (drawn by the dome's shader). Call after setNight.
    setAurora(on) { dome.material.uniforms.aurora.value = on ? 1 : 0; if (on) { top.setHex(AURORA[0]); bottom.setHex(AURORA[1]); clouds.visible = false; } },
    setNight(on) {
      top.setHex(on ? 0x010208 : DAY[0]); bottom.setHex(on ? 0x04060c : DAY[1]);
      clouds.visible = !on;
    },
    update(dt, camPos) {
      clock += dt; dome.material.uniforms.time.value = clock;
      dome.position.copy(camPos);
      for (const c of clouds.children) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 170) c.position.x = -70;
      }
    },
  };
}
