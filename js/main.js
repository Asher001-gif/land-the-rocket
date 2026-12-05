import * as THREE from '../vendor/three.module.js';
import { LEVELS } from './levels.js';
import { buildWorld } from './world.js';
import { createSky, HORIZON } from './sky.js';
import { loadRocketGeometry, RocketView } from './rocket.js';
import { Lander, SAFE_VX, SAFE_VY } from './physics.js';
import { Effects } from './effects.js';

const $ = (id) => document.getElementById(id);
const screens = { menu: $('menu'), levels: $('levels'), hud: $('hud'), result: $('result') };

/* ---------- progress ---------- */
let progress = { completed: [], best: {} };
try { progress = Object.assign(progress, JSON.parse(localStorage.getItem('ltr_progress') || '{}')); } catch (e) { /* storage unavailable */ }
const save = () => { try { localStorage.setItem('ltr_progress', JSON.stringify(progress)); } catch (e) { /* ignore */ } };

/* ---------- three.js setup ---------- */
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(HORIZON, 80, 320);
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1500);
scene.add(new THREE.HemisphereLight(0xffffff, 0x7a9cc0, 1.5));
const sun = new THREE.DirectionalLight(0xfff0d6, 2.4);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 90 });
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const sky = createSky(scene);
const effects = new Effects(scene);

/* ---------- game state ---------- */
let mode = 'menu', levelIdx = 0, level, world, lander, view, rocketGeo;
const keys = { left: false, right: false, up: false }, touch = { left: false, right: false, up: false };
const camTarget = new THREE.Vector3(), camLook = new THREE.Vector3();
let clock = 0, resultTimer = 0;

function show(name) { for (const k in screens) screens[k].classList.toggle('hidden', k !== name); }

function loadLevel(i) {
  levelIdx = i; level = LEVELS[i];
  if (world) { scene.remove(world.group); world.dispose(); }
  world = buildWorld(level); scene.add(world.group);
  camera.fov = level.camera.fov; camera.updateProjectionMatrix();
  effects.clear(); resetLevel();
  $('curLevelNum').textContent = 'Level ' + level.id; $('curLevelName').textContent = level.name;
}

function resetLevel() {
  lander = new Lander(level);
  if (view) { view.group.visible = true; view.sync(lander, 0); }
  effects.clear(); resultTimer = 0;
  snapCamera();
}

/* ---------- camera ---------- */
function camOffset() {
  const o = level.camera.offset, k = Math.max(1, 1.5 - camera.aspect * 0.5 + (camera.aspect < 1 ? (1 - camera.aspect) * 0.8 : 0));
  return new THREE.Vector3(o[0] * k, o[1] * k, o[2] * k);
}
function followTarget() { return new THREE.Vector3(lander.x + 1.5, Math.max(lander.y, 4) + 1, 0); }
function applyCamera(dt) {
  if (mode === 'menu' || mode === 'levels') {
    const c = new THREE.Vector3((level.start.x0 + level.start.x1) / 2 + 3, 4.5, 0);
    const a = Math.sin(clock * 0.25) * 0.55;
    camera.position.set(c.x + Math.sin(a) * 19, c.y + 6, Math.cos(a) * 19);
    camera.up.set(0, 1, 0); camera.lookAt(c.x - (camera.aspect > 1 ? 5 : 0), c.y, 0); return;
  }
  const t = followTarget(), f = dt ? 1 - Math.exp(-4 * dt) : 1;
  camTarget.lerp(t, f);
  camera.position.copy(camTarget).add(camOffset());
  const r = level.camera.roll || 0;
  camera.up.set(Math.sin(r), Math.cos(r), 0);
  camera.lookAt(camTarget);
}
function snapCamera() { camTarget.copy(followTarget()); applyCamera(0); }

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
}
addEventListener('resize', resize);

/* ---------- UI flow ---------- */
function goMenu() { mode = 'menu'; resetLevel(); show('menu'); $('touch').classList.add('hidden'); }
function startPlay() {
  resetLevel(); mode = 'playing'; show('hud');
  if (matchMedia('(pointer: coarse)').matches) $('touch').classList.remove('hidden');
}
function buildLevelGrid() {
  const grid = $('grid'); grid.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const L = LEVELS[i], card = document.createElement('button');
    card.className = 'card' + (L ? '' : ' locked') + (L && i === levelIdx ? ' selected' : '');
    if (L) {
      const done = progress.completed.includes(L.id);
      card.innerHTML = `<b>${L.id}</b><span>${L.name}</span><i>${done ? '★ Cleared' : 'Ready'}</i>`;
      card.onclick = () => { loadLevel(i); mode = 'menu'; show('menu'); };
    } else { card.innerHTML = `<b>${i + 1}</b><span>Coming soon</span><i>🔒</i>`; card.disabled = true; }
    grid.appendChild(card);
  }
}
$('btnPlay').onclick = startPlay;
$('btnLevels').onclick = () => { buildLevelGrid(); mode = 'levels'; show('levels'); };
$('btnBack').onclick = goMenu;
$('btnRetry').onclick = () => { startPlay(); };
$('btnNext').onclick = () => { loadLevel(levelIdx + 1); startPlay(); };
$('btnResultLevels').onclick = () => { buildLevelGrid(); mode = 'levels'; resetLevel(); show('levels'); };

function showResult(win, text) {
  mode = 'result'; resultTimer = 0;
  $('resTitle').textContent = win ? 'Perfect Landing!' : 'Rocket Crashed';
  $('resTitle').className = win ? 'win' : 'lose';
  $('resText').textContent = text;
  $('btnNext').classList.toggle('hidden', !(win && LEVELS[levelIdx + 1]));
  $('btnRetry').textContent = win ? 'Play Again' : 'Retry';
  show('result'); $('touch').classList.add('hidden');
}

/* ---------- input ---------- */
const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', Space: 'up' };
addEventListener('keydown', (e) => {
  if (map[e.code]) { keys[map[e.code]] = true; if (mode === 'playing') e.preventDefault(); }
  if (e.code === 'KeyR' && (mode === 'playing' || mode === 'result')) startPlay();
  if (e.code === 'Enter' && mode === 'result') $('btnRetry').click();
  if (e.code === 'Escape' && mode === 'playing') goMenu();
});
addEventListener('keyup', (e) => { if (map[e.code]) keys[map[e.code]] = false; });
addEventListener('blur', () => { keys.left = keys.right = keys.up = false; });
for (const b of document.querySelectorAll('#touch button')) {
  const k = b.dataset.k, on = (v) => (e) => { e.preventDefault(); touch[k] = v; b.classList.toggle('down', v); };
  b.addEventListener('pointerdown', on(true)); b.addEventListener('pointerup', on(false));
  b.addEventListener('pointerleave', on(false)); b.addEventListener('pointercancel', on(false));
}

/* ---------- HUD ---------- */
function updateHud() {
  const l = lander, ang = Math.round(l.angle() * 57.3);
  $('hAlt').textContent = Math.max(0, l.y - 1.26 - l.H(l.x)).toFixed(1);
  $('hVy').textContent = l.vy.toFixed(1); $('hVx').textContent = l.vx.toFixed(1);
  $('hTilt').textContent = ang + '°';
  $('hTime').textContent = l.time.toFixed(1) + 's';
  const g = (level.goal.x0 + level.goal.x1) / 2 - l.x;
  $('hGoal').textContent = (g > 0 ? 'Goal ' + Math.round(g) + ' m →' : '← Goal ' + Math.round(-g) + ' m');
  const ok = l.safe(), el = $('hSafe');
  el.textContent = ok ? 'SAFE TO LAND' : (l.vy <= -SAFE_VY ? 'TOO FAST ↓' : Math.abs(l.vx) >= SAFE_VX ? 'TOO FAST →' : 'TILTED');
  el.className = ok ? 'ok' : 'bad';
}

/* ---------- main loop ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000); last = now; clock += dt;
  if (mode === 'playing' || mode === 'result') {
    const prev = lander.state;
    lander.update(dt, { left: keys.left || touch.left, right: keys.right || touch.right, up: keys.up || touch.up });
    if (lander.thrusting && lander.state === 'flying') effects.exhaust(lander);
    if (mode === 'playing' && prev !== lander.state) {
      if (lander.state === 'crashed') {
        view.group.visible = false; effects.explode(lander.crash.x, lander.crash.y, lander.crash.water);
        resultTimer = 0.9; lander.pending = ['crash', lander.crash.reason];
      } else if (lander.state === 'won') {
        effects.confetti(lander.x, lander.y); resultTimer = 1.1;
        const t = lander.time; lander.pending = ['win', `Landed in ${t.toFixed(1)} seconds.`];
        if (!progress.completed.includes(level.id)) progress.completed.push(level.id);
        if (!progress.best[level.id] || t < progress.best[level.id]) progress.best[level.id] = t;
        save();
      }
    }
    if (lander.pending && mode === 'playing') { resultTimer -= dt; if (resultTimer <= 0) { const [t, s] = lander.pending; lander.pending = null; showResult(t === 'win', s); } }
    if (mode === 'playing') updateHud();
  }
  view.sync(lander, clock);
  effects.update(dt); world.update(clock);
  applyCamera(dt);
  sun.position.set(camTarget.x - 14, camTarget.y + 26, 16); sun.target.position.copy(camTarget);
  sky.update(dt, camera.position);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

/* ---------- boot ---------- */
(async function init() {
  resize();
  rocketGeo = await loadRocketGeometry('assets/rocket.json');
  view = new RocketView(rocketGeo); scene.add(view.group);
  loadLevel(0); show('menu');
  $('loading').classList.add('hidden');
  window.__game = { get lander() { return lander; }, get mode() { return mode; }, startPlay, keys };   // handy for debugging
  requestAnimationFrame(frame);
})();
