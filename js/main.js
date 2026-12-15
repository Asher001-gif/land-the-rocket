import * as THREE from '../vendor/three.module.js';
import { LEVELS } from './levels.js';
import { buildWorld } from './world.js';
import { createSky, HORIZON } from './sky.js';
import { loadRocketGeometry, RocketView } from './rocket.js';
import { Lander, rocketsTouch } from './physics.js';
import { Effects } from './effects.js';
import { WindStreaks } from './wind.js';
import { RainWindow } from './rain.js';
import { Sfx } from './audio.js';
import { LOSE_LINES, WIN_LINES, randomLine } from './lines.js';

const $ = (id) => document.getElementById(id);
const screens = { menu: $('menu'), levels: $('levels'), result: $('result'), pause: $('pause') };

/* ---------- progress ---------- */
let progress = { completed: [], best: {} };
try { progress = Object.assign(progress, JSON.parse(localStorage.getItem('ltr_progress') || '{}')); } catch (e) { /* storage unavailable */ }
const save = () => { try { localStorage.setItem('ltr_progress', JSON.stringify(progress)); } catch (e) { /* ignore */ } };

/* ---------- device detection (phone/tablet vs desktop) ---------- */
let isTouch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(hover: hover)').matches);
function applyDevice() {
  document.body.classList.toggle('touch', isTouch);
  const portrait = innerHeight > innerWidth;
  const custom = typeof level !== 'undefined' && level && level.howto;
  if (custom) $('howto').innerHTML = isTouch ? level.howto.touch : level.howto.desktop;
  else $('howto').innerHTML = isTouch
    ? 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Land on the black &amp; white block' + (portrait ? '<br>Turn your phone sideways (landscape) for the best view' : '')
    : 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Land on the black &amp; white block';
  if (!isTouch) $('touch').classList.add('hidden');
}
addEventListener('touchstart', () => { if (!isTouch) { isTouch = true; applyDevice(); } }, { once: true, passive: true });
addEventListener('contextmenu', (e) => e.preventDefault());

/* ---------- three.js setup ---------- */
const renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth > 1600 ? 1 : 2));   // big screens / TVs: render at 1x so it stays smooth
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(HORIZON, 80, 320);
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1500);
const hemi = new THREE.HemisphereLight(0xffffff, 0x7a9cc0, 1.5);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d6, 2.4);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 90 });
sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const sky = createSky(scene);
const rain = new RainWindow($('rain'));   // level 33: raindrops on the window glass, drawn on a canvas over the game
// Night levels: the rocket's flame is the only light. A warm point light follows it (bright while thrusting, a flash on crash/win).
const glow = new THREE.PointLight(0xff9a3c, 0, 26, 2); glow.position.set(0, 0, 2); scene.add(glow);
let night = false, glowLevel = 0, flashT = 0, flashPos = null;
let hemiBase = 1.5, stormFlashT = -1, seenStrikes = 0, lastFlash = 0;   // storm levels: base light, lightning flash clock (-1 = none), strikes already shown, last flash strength
function applyMood(on, stormy, auroraOn, rainy) {
  night = on; effects.night = on; stormy = !!stormy && !on; auroraOn = !!auroraOn && !on; rainy = !!rainy && !on;
  hemiBase = on ? 0.008 : stormy ? 0.8 : auroraOn ? 0.95 : rainy ? 1.0 : 1.5; hemi.intensity = hemiBase;
  hemi.color.setHex(auroraOn ? 0x8fe3cf : 0xffffff); hemi.groundColor.setHex(auroraOn ? 0x4a3d9a : 0x7a9cc0);       // level 32: cool green sky light, violet bounce light
  sun.visible = !on; sun.intensity = stormy ? 0.9 : auroraOn ? 0.55 : rainy ? 1.1 : 2.4; sun.color.setHex(auroraOn ? 0xa9bcff : rainy ? 0xdde5f0 : 0xfff0d6);   // (aurora: faint moonlight)
  sky.setNight(on); sky.setStorm(stormy); sky.setAurora(auroraOn); sky.setRain(rainy);
  scene.fog.color.setHex(on ? 0x03050a : stormy ? 0x59606e : auroraOn ? 0x0e2c3f : rainy ? 0x848d9b : HORIZON);
  scene.fog.near = on ? 25 : stormy ? 55 : rainy ? 55 : 80; scene.fog.far = on ? 130 : stormy ? 260 : rainy ? 240 : 320;
  glowLevel = 0; flashT = 0; flashPos = null; glow.intensity = 0;
  stormFlashT = -1; seenStrikes = 0; setStormFlash(0);
}
// Lightning: 0..1 strength lights the whole scene, the clouds and a white overlay for a moment.
function setStormFlash(v) {
  if (v === 0 && lastFlash === 0) return;
  lastFlash = v; hemi.intensity = hemiBase + v * 4; world && world.setFlash(v); sky.setFlash(v);
  if (v > 0) scene.fog.color.copy(sky.horizon);
  $('stormFlash').style.opacity = (v * 0.55).toFixed(3);
}
const effects = new Effects(scene);
const sfx = new Sfx();

/* ---------- game state ---------- */
let mode = 'menu', levelIdx = 0, level, world, lander, view, rocketGeo, windFx = null;
let duo = null, duoView = null, duoDead = false, wonShown = false, camZoom = 1;   // level 20: the second rocket (a second Lander fed the SAME inputs), its view, 'already exploded/frozen', 'win already declared', camera zoom
let ghost = null, ghostView = null;   // level 16: the pale mirror rocket (a second Lander fed reversed inputs)
const keys = { left: false, right: false, up: false }, touch = { left: false, right: false, up: false };
const camTarget = new THREE.Vector3(), camLook = new THREE.Vector3();
let blindOn = false;   // level 15: camera parked on the goal island until the rocket arrives
let clock = 0, resultTimer = 0, photo = null, photoDue = -1, photoNow = false;

function show(name) {
  for (const k in screens) screens[k].classList.toggle('hidden', k !== name);
  const corner = name === 'menu' || name === 'game';
  $('howto').classList.toggle('hidden', !corner); $('levelTag').classList.toggle('hidden', !corner);
  if (name !== 'game') $('intro').classList.add('hidden');
  $('btnPause').classList.toggle('hidden', name !== 'game');      // ☰ only while playing
  $('btnResume').classList.toggle('hidden', name !== 'pause');    // ← Back only while paused
}


// Rebuild terrain after the architect level mutates heights / goal / pirate (keeps the same lander).
function rebuildWorld() {
  if (world) { scene.remove(world.group); world.dispose(); }
  world = buildWorld(level); scene.add(world.group);
  if (level.wind) {
    if (windFx) { windFx.dispose(scene); windFx = null; }
    windFx = new WindStreaks(scene, level);
  } else if (windFx) { windFx.dispose(scene); windFx = null; }
  applyMood(!!level.night, !!level.storm, !!level.aurora, !!level.rain);
  document.body.classList.toggle('rainy', !!level.rain); rain.setOn(!!level.rain);
}


// Architect weather step: preview the selected sky/mood live (no block in the sky).
let archWeatherPreview = null;
function archPreviewWeather() {
  if (!lander || !lander.arch || lander.arch.done || !level.architect) {
    if (archWeatherPreview !== null) { archWeatherPreview = null; }
    return;
  }
  const kind = level.architect.steps[lander.arch.step];
  if (kind !== 'weather') {
    if (archWeatherPreview !== null) {
      archWeatherPreview = null;
      applyMood(!!level.night, !!level.storm, !!level.aurora, !!level.rain);
      if (windFx) { windFx.dispose(scene); windFx = null; }
      if (level.wind) windFx = new WindStreaks(scene, level);
    }
    return;
  }
  const id = level.architect.weathers[lander.arch.weather].id;
  if (archWeatherPreview === id) return;
  archWeatherPreview = id;
  const nightOn = id === 'night', cloudy = id === 'cloudy', windy = id === 'wind';
  applyMood(nightOn, cloudy, false, false);
  if (windFx) { windFx.dispose(scene); windFx = null; }
  if (windy) windFx = new WindStreaks(scene, { wind: level.architect.wind });
}

function archHowTo() {
  if (!level.architect || !lander || !lander.arch || lander.arch.done) return null;
  const A = level.architect, kind = A.steps[lander.arch.step];
  const labels = { ship: 'cannon ship', wall: 'wall pillar', goal: 'winning pad island', weather: 'weather' };
  if (kind === 'weather') {
    const w = A.weathers[lander.arch.weather];
    return {
      desktop: `← → change weather (${w.label}) &nbsp;·&nbsp; ↑ start the flight`,
      touch: `◀ ▶ change weather (${w.label}) &nbsp;·&nbsp; Hold to start`,
    };
  }
  const ok = lander.archValid(kind, lander.arch.cursor);
  const tip = ok ? '↑ to place' : '↑ blocked — move clear of other pieces';
  return {
    desktop: `← → move the ${labels[kind]} &nbsp;·&nbsp; ${tip}`,
    touch: `◀ ▶ move the ${labels[kind]} &nbsp;·&nbsp; ${tip}`,
  };
}

function loadLevel(i) {
  levelIdx = i; level = JSON.parse(JSON.stringify(LEVELS[i]));   // deep clone so architect / runner edits never stick on the template
  // restore non-JSON bits
  if (LEVELS[i].camera && LEVELS[i].camera.roll === Math.PI) level.camera.roll = Math.PI;
  if (world) { scene.remove(world.group); world.dispose(); }
  world = buildWorld(level); scene.add(world.group);
  camera.fov = level.camera.fov; camera.updateProjectionMatrix();
  applyMood(!!level.night, !!level.storm, !!level.aurora, !!level.rain); applyDevice(); applyRetro();
  document.body.classList.toggle('rainy', !!level.rain); rain.setOn(!!level.rain);   // level 33: the window overlay + a slight blur
  if (windFx) { windFx.dispose(scene); windFx = null; }
  if (level.wind) windFx = new WindStreaks(scene, level);
  effects.clear(); resetLevel();
  $('levelTag').textContent = 'Level ' + level.id + ' · ' + level.name;
}

function resetLevel() {
  // Architect levels mutate `level` while placing; always restart from a clean template clone.
  if (LEVELS[levelIdx].architect) {
    level = JSON.parse(JSON.stringify(LEVELS[levelIdx]));
    if (LEVELS[levelIdx].camera && LEVELS[levelIdx].camera.roll === Math.PI) level.camera.roll = Math.PI;
    if (world) { scene.remove(world.group); world.dispose(); }
    world = buildWorld(level); scene.add(world.group);
    applyMood(!!level.night, !!level.storm, !!level.aurora, !!level.rain);
    document.body.classList.toggle('rainy', !!level.rain); rain.setOn(!!level.rain);
    if (windFx) { windFx.dispose(scene); windFx = null; }
  }
  lander = new Lander(level); blindOn = !!level.blind;
  if (view) { view.group.visible = true; view.sync(lander, 0); }
  if (level.mirror) {      // the ghost starts where the player's start pad reflects across the mirror line, never wins, and has no goal
    const ax = level.mirror.axis, s = level.start;
    ghost = new Lander({ ...level, start: { x0: 2 * ax - s.x1, x1: 2 * ax - s.x0 }, goal: { x0: -999, x1: -998 } });
    if (ghostView) { ghostView.group.visible = true; ghostView.sync(ghost, 0); }
  } else { ghost = null; if (ghostView) ghostView.group.visible = false; }
  if (level.twin) {        // level 20: rocket 2 has its own start pad and goal block but listens to the same keys
    duo = new Lander({ ...level, start: level.twin.start, goal: level.twin.goal });
    if (duoView) { duoView.group.visible = true; duoView.sync(duo, 0); }
  } else { duo = null; if (duoView) duoView.group.visible = false; }
  duoDead = false; wonShown = false; camZoom = 1;
  effects.clear(); resultTimer = 0; stormFlashT = -1; seenStrikes = 0; setStormFlash(0);
  if (world && world.resetGoal) world.resetGoal();
  snapCamera();
}

/* ---------- camera ---------- */
function baseOffset() {
  const o = level.camera.offset, k = Math.max(1, 1.5 - camera.aspect * 0.5 + (camera.aspect < 1 ? (1 - camera.aspect) * 0.8 : 0));
  return new THREE.Vector3(o[0] * k, o[1] * k, o[2] * k);
}
// Fixed-camera levels (level.camera.fixed, level 29): square-on 2D view that always shows the whole level (width `halfW`, height `halfH` blocks each side of the centre).
function fixedDist() { const f = level.camera.fixed, t = Math.tan((camera.fov * Math.PI) / 360); return Math.max(f.halfW / (t * camera.aspect), f.halfH / t); }
const camOffset = () => level.camera.fixed ? new THREE.Vector3(0, 0, fixedDist()) : baseOffset().multiplyScalar(camZoom);
// Level 20: how far to pull the camera back so both rockets stay on screen (1 = normal distance).
function zoomTarget() {
  if (lander && lander.arch && !lander.arch.done) return 1.55;   // level 33: zoom out a little while placing
  if (!duo) return 1;
  const halfW = baseOffset().length() * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
  return Math.max(1, (Math.abs(lander.x - duo.x) / 2 + 9) / (halfW * 0.9));
}
const ghostAlive = () => !!ghost && ghost.state !== 'crashed';
function followTarget() {
  if (level.camera.fixed) return new THREE.Vector3(level.camera.fixed.cx, level.camera.fixed.cy, 0);
  if (lander && lander.arch && !lander.arch.done) {
    const A = level.architect;
    const kind = A.steps[lander.arch.step];
    // Follow the piece being moved (ship / wall / island). Weather: frame the built course.
    if (kind === 'weather') {
      const xs = [lander.x, A.minX, A.maxX];
      if (lander.arch.placed.ship != null) xs.push(lander.arch.placed.ship + A.ship.w / 2);
      if (lander.arch.placed.goal != null) xs.push(lander.arch.placed.goal + A.goal.islandW / 2);
      const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
      return new THREE.Vector3(cx, 9, 0);
    }
    let cx = lander.arch.cursor;
    if (kind === 'ship') cx += A.ship.w / 2;
    else if (kind === 'wall') cx += A.wall.w / 2;
    else if (kind === 'goal') cx += A.goal.islandW / 2;
    return new THREE.Vector3(cx, kind === 'wall' ? 10 : 7, 0);
  }
  if (duo) return new THREE.Vector3((lander.x + duo.x) / 2 + 1.5, Math.max(lander.y, duo.y, 4) + 1, 0);   // level 20: frame both rockets
  if (blindOn) return new THREE.Vector3(level.blind.camX, 5, 0);       // level 15: parked on the goal island, the rocket is off screen
  if (ghostAlive()) {       // level 16: keep the mirror line centred so both rockets stay in view, but never let the player leave the screen
    const o = camOffset(), halfW = Math.hypot(o.x, o.y, o.z) * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect * 0.95;
    const cx = Math.max(lander.x - halfW, Math.min(lander.x + halfW, level.mirror.axis));
    return new THREE.Vector3(cx, Math.max(lander.y, ghost.y, 4) + 1, 0);
  }
  return new THREE.Vector3(lander.x + 1.5, Math.max(lander.y, 4) + 1, 0);
}
function applyCamera(dt) {
  if (mode === 'menu' || mode === 'levels') {
    const c = new THREE.Vector3(level.blind ? level.blind.camX : (level.start.x0 + level.start.x1) / 2 + 3, 4.5, 0);
    const a = Math.sin(clock * 0.25) * 0.55;
    camera.position.set(c.x + Math.sin(a) * 19, c.y + 6, Math.cos(a) * 19);
    camera.up.set(0, 1, 0); camera.lookAt(c.x - (camera.aspect > 1 ? 5 : 0), c.y, 0); return;
  }
  const t = followTarget(), f = dt ? 1 - Math.exp(-4 * dt) : 1;
  camZoom += (zoomTarget() - camZoom) * f;
  camTarget.lerp(t, f);
  camera.position.copy(camTarget).add(camOffset());
  const r = level.camera.roll || 0;
  camera.up.set(Math.sin(r), Math.cos(r), 0);
  camera.lookAt(camTarget);
}
function snapCamera() { camZoom = zoomTarget(); camTarget.copy(followTarget()); applyCamera(0); }

// Retro levels (level.retro): draw at a low resolution (~288 px tall) and let the browser scale it up with hard pixel edges.
const basePR = renderer.getPixelRatio();
function applyRetro() {
  const on = !!(level && level.retro);
  renderer.setPixelRatio(on ? Math.min(basePR, 288 / innerHeight) : basePR);
  renderer.domElement.style.imageRendering = on ? 'pixelated' : '';
  renderer.setSize(innerWidth, innerHeight, false);
}
function resize() {
  const w = innerWidth, h = innerHeight;
  applyRetro(); camera.aspect = w / h; camera.updateProjectionMatrix(); applyDevice(); rain.resize();
}
addEventListener('resize', resize);

/* ---------- UI flow ---------- */
function goMenu() { mode = 'menu'; resetLevel(); show('menu'); $('touch').classList.add('hidden'); }
function startPlay() {
  resetLevel(); mode = 'playing'; show('game');
  $('introLevel').textContent = 'Level ' + level.id; $('introTag').textContent = level.tagline || '';
  const it = $('intro'); it.classList.remove('hidden'); it.style.animation = 'none'; void it.offsetWidth; it.style.animation = '';
  if (isTouch) $('touch').classList.remove('hidden');
}
function buildLevelGrid() {
  const grid = $('grid'); grid.innerHTML = '';
  const maxId = Math.max(6, ...LEVELS.map((l) => l.id)), cols = maxId > 6 ? 4 : 3, slots = Math.ceil(maxId / cols) * cols;   // 2 rows always fit small screens
  grid.style.gridTemplateColumns = `repeat(${cols}, 130px)`;
  for (let id = 1; id <= slots; id++) {
    const i = LEVELS.findIndex((l) => l.id === id), L = LEVELS[i], card = document.createElement('button');   // slot N = level with id N
    card.className = 'card' + (L ? '' : ' locked') + (L && i === levelIdx ? ' selected' : '');
    if (L) {
      const done = progress.completed.includes(L.id);
      card.innerHTML = `<b>${L.id}</b><span>${L.name}</span><i>${done ? '★ Cleared' : 'Ready'}</i>`;
      card.onclick = () => { loadLevel(i); mode = 'menu'; show('menu'); };
    } else { card.innerHTML = `<b>${id}</b><span>Coming soon</span><i>🔒</i>`; card.disabled = true; }
    grid.appendChild(card);
  }
}
function pauseGame() {
  if (mode !== 'playing') return;
  mode = 'paused'; touch.up = false; rocketPointer = null; show('pause'); $('touch').classList.add('hidden');
}
function resumeGame() {
  if (mode !== 'paused') return;
  mode = 'playing'; show('game'); if (isTouch) $('touch').classList.remove('hidden');
}
$('btnPause').onclick = pauseGame; $('btnResume').onclick = resumeGame;
$('btnPauseRetry').onclick = startPlay; $('btnPauseMenu').onclick = goMenu;
$('btnPlay').onclick = startPlay;
$('btnLevels').onclick = () => { buildLevelGrid(); mode = 'levels'; show('levels'); };
$('btnBack').onclick = goMenu;
$('btnRetry').onclick = () => { startPlay(); };
$('btnNext').onclick = () => { loadLevel(levelIdx + 1); startPlay(); };
$('btnResultLevels').onclick = () => { buildLevelGrid(); mode = 'levels'; resetLevel(); show('levels'); };

function showResult(win, text) {
  mode = 'result'; resultTimer = 0;
  const cap = $('polaroidCap');
  cap.textContent = win ? 'Perfect Victory!' : (level.blind ? 'WHERE IS THE ROCKET!!?' : 'Mission failed!');   // level 15 has its own crash caption
  cap.className = win ? 'win' : 'lose';
  $('polaroid').classList.toggle('hidden', !photo);
  if (photo) { $('polaroidImg').src = photo; const p = $('polaroid'); p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; }
  // the random line is written in grey on the photo card; only if there is no photo does it fall back to the white line beside the buttons
  const quip = randomLine(win ? WIN_LINES : LOSE_LINES);
  $('polaroidLine').textContent = quip;
  const line = $('resLine'); line.textContent = quip; line.classList.toggle('hidden', !!photo);
  line.style.animation = 'none'; void line.offsetWidth; line.style.animation = '';
  { const ce = $('coinsWon'), show = win && !!level.coins; ce.classList.toggle('hidden', !show); if (show) ce.textContent = '🪙 Coins collected: ' + lander.coinCount + ' / ' + level.coins.length; }
  const hasNext = win && !!LEVELS[levelIdx + 1];
  $('btnNext').classList.toggle('hidden', !hasNext);
  $('btnRetry').textContent = 'Retry';
  // win: Next + Retry (Menu only appears when there is no next level, so there's always a way out); lose: Retry + Menu
  $('btnResultLevels').classList.toggle('hidden', win && hasNext);
  show('result'); $('touch').classList.add('hidden');
}

/* ---------- Polaroid photo (crash or win) ---------- */
function snapPhoto() {
  const emptyShot = !!level.blind && lander.state === 'crashed';      // level 15: a crash photo shows NO rocket and no explosion
  if (emptyShot) { effects.clear(); renderer.render(scene, camera); }
  const src = renderer.domElement, c = emptyShot ? { x: camTarget.x, y: camTarget.y } : (lander.crash || { x: lander.x, y: lander.y });
  const p = new THREE.Vector3(c.x, Math.max(c.y, 0.5), 0).project(camera);
  const side = Math.min(src.width, src.height) * 0.8;
  let sx = (p.x * 0.5 + 0.5) * src.width - side / 2, sy = (-p.y * 0.5 + 0.5) * src.height - side / 2;
  sx = Math.max(0, Math.min(src.width - side, sx)); sy = Math.max(0, Math.min(src.height - side, sy));
  const out = document.createElement('canvas'); out.width = out.height = 480;
  const oc = out.getContext('2d'); oc.drawImage(src, sx, sy, side, side, 0, 0, 480, 480);
  if (level.rain && rain.on) { const rs = rain.cv.width / src.width; oc.drawImage(rain.cv, sx * rs, sy * rs, side * rs, side * rs, 0, 0, 480, 480); }   // the photo is taken through the wet window too
  try { photo = out.toDataURL('image/jpeg', 0.9); } catch (e) { photo = null; }
  const f = $('flash'); f.classList.remove('hidden'); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
  setTimeout(() => f.classList.add('hidden'), 400);
}

/* ---------- input ---------- */
// Touch/pen: press and hold ANYWHERE on the screen to thrust (the ◀ ▶ buttons sit above the canvas, so they never trigger it).
// Mouse on desktop keeps the old behaviour: hold the rocket itself (keyboard is the main control there).
let rocketPointer = null;
function onRocket(e) {
  const r = renderer.domElement.getBoundingClientRect();
  return [lander, duo].some((l) => {
    if (!l) return false;
    const p = new THREE.Vector3(l.x, l.y, 0).project(camera);
    const sx = r.left + (p.x * 0.5 + 0.5) * r.width, sy = r.top + (-p.y * 0.5 + 0.5) * r.height;
    return Math.hypot(e.clientX - sx, e.clientY - sy) < Math.max(70, r.height * 0.14);
  });
}
renderer.domElement.addEventListener('pointerdown', (e) => {
  if (mode !== 'playing' || rocketPointer !== null) return;
  if (e.pointerType === 'mouse' && !isTouch && !onRocket(e)) return;
  rocketPointer = e.pointerId; touch.up = true; e.preventDefault();
});
const release = (e) => { if (e.pointerId === rocketPointer) { rocketPointer = null; touch.up = false; } };
addEventListener('pointerup', release); addEventListener('pointercancel', release);
const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', Space: 'up' };
// TV browsers (LG webOS) often leave e.code empty, so fall back to the numeric keyCode. Remote: arrows = rotate / thrust, OK = Enter, Back = 461 (webOS) / 10009.
const codeMap = { 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 13: 'Enter', 27: 'Escape', 461: 'Escape', 10009: 'Escape', 65: 'KeyA', 68: 'KeyD', 87: 'KeyW', 32: 'Space', 82: 'KeyR' };
const keyOf = (e) => e.code || codeMap[e.keyCode] || '';
addEventListener('keydown', (e) => {
  const c = keyOf(e);
  if (map[c]) { keys[map[c]] = true; if (mode === 'playing') e.preventDefault(); }
  if (c === 'KeyR' && (mode === 'playing' || mode === 'result' || mode === 'paused')) startPlay();
  if (c === 'Enter') {
    if (mode === 'result') { const n = $('btnNext'); (n.classList.contains('hidden') ? $('btnRetry') : n).click(); }   // OK = Next (after a win) or Retry
    else if (mode === 'menu') startPlay();                                                                              // OK on the home screen = Play
    else if (mode === 'paused') resumeGame();
  }
  if (c === 'Escape') { if (mode === 'playing') pauseGame(); else if (mode === 'paused') resumeGame(); }
});
addEventListener('keyup', (e) => { const c = keyOf(e); if (map[c]) keys[map[c]] = false; });
addEventListener('blur', () => { keys.left = keys.right = keys.up = false; });
for (const b of document.querySelectorAll('#touch button')) {
  const k = b.dataset.k, on = (v) => (e) => { e.preventDefault(); touch[k] = v; b.classList.toggle('down', v); };
  b.addEventListener('pointerdown', on(true)); b.addEventListener('pointerup', on(false));
  b.addEventListener('pointerleave', on(false)); b.addEventListener('pointercancel', on(false));
}

/* ---------- win / fail for the finished run (shared by one- and two-rocket levels) ---------- */
function winRun() {
  wonShown = true;
  effects.confetti(lander.x, lander.y); flashT = 1.6; flashPos = [lander.x, lander.y + 1]; resultTimer = 1.1; photo = null; photoDue = 0.45;
  const t = duo ? Math.max(lander.time, duo.time) : lander.time; lander.pending = ['win', `Landed in ${t.toFixed(1)} seconds.`];
  if (!progress.completed.includes(level.id)) progress.completed.push(level.id);
  if (!progress.best[level.id] || t < progress.best[level.id]) progress.best[level.id] = t;
  save();
}

/* ---------- main loop ---------- */
let last = performance.now();
function frame(now) {
  let dt = Math.min(0.033, (now - last) / 1000); last = now;
  if (mode === 'paused') dt = 0;                                   // paused: the whole world freezes
  clock += dt;
  if (mode === 'playing' || mode === 'result') {
    const prev = lander.state;
    const inp = { left: keys.left || touch.left, right: keys.right || touch.right, up: keys.up || touch.up };
    lander.update(dt, inp);
    if (lander.ev.length) for (const e of lander.ev.splice(0)) {   // pirate levels: cannons firing, balls landing, the raid alarm
      if (e.t === 'fire') { sfx.boom(); effects.cannon(e.x, e.y, e.e); }
      else if (e.t === 'aim') effects.aimPuff(e.x, e.y);
      else if (e.t === 'impact') effects.impact(e.x, e.y, e.water);
      else if (e.t === 'alarm') sfx.alarm();
      else if (e.t === 'coin') sfx.coin();
      else if (e.t === 'arch-place') { sfx.coin(); rebuildWorld(); }
      else if (e.t === 'arch-invalid') { /* soft reject */ }
      else if (e.t === 'arch-ready') {
        rebuildWorld();
        applyDevice();
        $('introLevel').textContent = 'Level ' + level.id;
        $('introTag').textContent = 'Fly and land on the pad!';
        const it = $('intro'); it.classList.remove('hidden'); it.style.animation = 'none'; void it.offsetWidth; it.style.animation = '';
      }
    }
    for (const b of lander.balls) if (Math.random() < 0.5) effects.emit(b.x, b.y, 0, 0, 0.3, 0, 0.35, 0.2, 0x8a8f99);   // smoke trail behind each cannonball
    if (lander.toast && lander.toast.hit && Math.random() < 0.55) {      // level 30: the flame is toasting the bread: white wisps, dark smoke once it is nearly burnt
      const T = level.toast, hx = lander.toast.hit.x, col = Math.max(0, Math.min(lander.toast.heat.length - 1, Math.floor(hx - T.x0)));
      effects.emit(hx + (Math.random() - 0.5) * 0.9, T.top + 0.3, (Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 0.6, 1.3 + Math.random(), 0, 0.8, 0.22 + Math.random() * 0.16, lander.toast.heat[col] > 0.75 ? 0x2a2a2a : 0xe8e8e8);
    }
    const dprev = duo ? duo.state : '';
    if (duo) duo.update(dt, inp);                      // level 20: the second rocket gets exactly the same keys (a rocket that has won ignores them)
    if (ghost && ghost.state !== 'crashed') {          // level 16: the mirror copies you, left and right swapped
      ghost.update(dt, { left: inp.right, right: inp.left, up: inp.up });
      if (ghost.thrusting && ghost.state === 'flying') effects.exhaust(ghost);
      if (mode === 'playing' && (lander.state === 'flying' || lander.state === 'toppling') && rocketsTouch(lander, ghost)) {
        ghost.doCrash('Hit the player.'); lander.doCrash('Smashed into your own reflection!');
      }
      if (ghost.state === 'crashed') { ghostView.group.visible = false; sfx.explode(); effects.explode(ghost.crash.x, ghost.crash.y, ghost.crash.water); }
    }
    if (level.storm && lander.strikes !== seenStrikes) { seenStrikes = lander.strikes; stormFlashT = 0; sfx.thunder(); world.strike(lander.x); }   // lightning!
    if (lander.shifted) { world.moveGoal(lander.shifted.to); lander.shifted = null; }   // fake win: the goal slides away
    const firing = lander.thrusting && lander.state === 'flying';
    if (prev === 'ready' && lander.state === 'flying' && level.sling) effects.launch(lander, (Math.hypot(lander.vx, lander.vy) - level.sling.vMin) / (level.sling.vMax - level.sling.vMin));
    const duoFiring = !!duo && duo.thrusting && duo.state === 'flying';
    sfx.setThrust(mode === 'playing' && (firing || duoFiring || lander.charging));
    if (firing) effects.exhaust(lander);
    if (duoFiring) effects.exhaust(duo);
    if (mode === 'playing' && prev !== lander.state) {
      if (lander.state === 'crashed') {
        view.group.visible = false; sfx.explode(); effects.explode(lander.crash.x, lander.crash.y, lander.crash.water); flashT = 0.9; flashPos = [lander.crash.x, Math.max(lander.crash.y, 1)];
        resultTimer = 0.45; photo = null; photoDue = 0.3; lander.pending = ['crash', lander.crash.reason];
        if (lander.rammed) { sfx.explode(); effects.explode(lander.crash.x + 1.5, lander.crash.y + 0.5, false); winRun(); }   // level 27: crashing into the pirate ship IS the win (the ship sinks)
      } else if (lander.state === 'won') {
        if (!duo || duo.state === 'won') winRun(); else effects.confetti(lander.x, lander.y);   // two-rocket level: rocket 1 is parked, rocket 2 still has to land
      }
    }
    if (duo && mode === 'playing') {                   // level 20: rocket 2 events
      if (duo.state === 'crashed' && !duoDead) {       // it crashed: explosion, and the whole mission fails
        duoDead = true; duoView.group.visible = false; sfx.explode(); effects.explode(duo.crash.x, duo.crash.y, duo.crash.water);
        if (lander.state !== 'crashed' && !lander.pending) {
          flashT = 0.9; flashPos = [duo.crash.x, Math.max(duo.crash.y, 1)]; resultTimer = 0.45; photo = null; photoDue = 0.3;
          lander.crash = duo.crash; lander.pending = ['crash', duo.crash.reason];
          if (lander.state !== 'won') lander.state = 'crashed';   // freeze rocket 1 where it is (no second explosion)
        }
      }
      if (lander.state === 'crashed' && duo.state !== 'crashed' && duo.state !== 'won') {   // rocket 1 crashed: freeze rocket 2
        duoDead = true; duo.state = 'crashed'; duo.crash = { x: duo.x, y: duo.y, water: false, reason: '', vx: 0, vy: 0 };
      }
      if (duo.state === 'won' && dprev !== 'won') { if (lander.state === 'won' && !wonShown) winRun(); else effects.confetti(duo.x, duo.y); }
    }
    if (lander.pending && mode === 'playing') { resultTimer -= dt; if (resultTimer <= 0) { const [t, s] = lander.pending; lander.pending = null; showResult(t === 'win', s); } }
  }
  if (mode !== 'playing') sfx.setThrust(false);   // menus / result screen: engine off
  { // architect level: live howto while placing / picking weather
    const ah = (mode === 'playing' || mode === 'result') ? archHowTo() : null;
    if (ah) $('howto').innerHTML = isTouch ? ah.touch : ah.desktop;
  }
  { const showFuel = !!level.fuel && mode !== 'menu' && mode !== 'levels', f = $('fuel');
    f.classList.toggle('hidden', !showFuel);
    if (showFuel) {
      const pct = Math.max(0, Math.min(1, lander.fuel / level.fuel.max));
      $('fuelBar').style.width = (pct * 100).toFixed(1) + '%';
      f.classList.toggle('low', pct < 0.25); f.classList.toggle('empty', pct <= 0); f.classList.toggle('refill', lander.refueling);
    } }
  { const showPow = !!level.sling && mode !== 'menu' && mode !== 'levels', pw = $('power');
    pw.classList.toggle('hidden', !showPow);
    if (showPow) $('powerBar').style.clipPath = `inset(0 ${(100 - Math.max(0, Math.min(1, lander.charge)) * 100).toFixed(1)}% 0 0)`; }
  { const showHeat = !!level.heat && mode !== 'menu' && mode !== 'levels', tm = $('temp');       // heat level: temperature meter (green -> yellow -> orange -> red)
    tm.classList.toggle('hidden', !showHeat);
    if (showHeat) { const hp = Math.max(0, Math.min(1, lander.heat)); $('tempBar').style.clipPath = `inset(0 ${(100 - hp * 100).toFixed(1)}% 0 0)`; tm.classList.toggle('hot', hp > 0.8); } }
  if (lander.toast) world.setToast(lander.toast.heat, clock);       // level 30: the falling bread and its colours
  if (level.runner) world.setGoalX(lander.goal.x0);                  // level 31: the runaway goal pad
  sfx.setRain(!!level.rain && mode !== 'menu' && mode !== 'levels'); // level 33: soft rain loop
  if (world.setCoins) world.setCoins(lander.got, clock);            // coin level: spinning coins
  if (world.setSteam) world.setSteam(clock, lander.kt);        // kitchen levels: steam puffs
  if (world.setGate) world.setGate(lander.lift, lander.padOn);   // switch-gate level: raise/lower gate, red/green pad
  if (blindOn && lander.x >= level.blind.revealX) blindOn = false;     // level 15: the rocket arrived, the camera follows it again
  if (level.storm && mode !== 'menu' && mode !== 'levels') {
    let fl = 0;
    if (stormFlashT >= 0) {            // the strike: two quick flickers, then a fade
      stormFlashT += dt; const t = stormFlashT;
      fl = t < 0.09 ? 1 : t < 0.16 ? 0.12 : t < 0.3 ? 1 : Math.max(0, 1 - (t - 0.3) / 0.5);
      if (t > 0.8) { stormFlashT = -1; fl = 0; }
    } else if (lander.state !== 'crashed' && lander.state !== 'won') {   // warning: the clouds flicker faintly just before the next strike
      const left = level.storm.period - lander.stormT, w = level.storm.warn || 0.8;
      if (left < w && ((left < w && left > w - 0.08) || (left < w * 0.62 && left > w * 0.62 - 0.08) || (left < w * 0.25 && left > w * 0.25 - 0.08))) fl = 0.3;
    }
    setStormFlash(mode === 'paused' ? 0 : fl);
  }
  if (world.setArchMarker) {
    if (lander.arch && !lander.arch.done) {
      const kind = level.architect.steps[lander.arch.step];
      if (kind === 'weather') world.setArchMarker(null);   // no sky block — mood preview only
      else world.setArchMarker(kind, lander.arch.cursor, lander.archValid(kind, lander.arch.cursor), lander.archPulse);
    } else world.setArchMarker(null);
  }
  archPreviewWeather();
  if (world.setPirate) world.setPirate(lander.sx, level.raid ? lander.raidOn : true, lander.rammed, lander.aim);   // pirate levels: ship position, barrels
  if (world.setBalls) world.setBalls(lander.balls);                  // pirate levels: cannonballs
  if (world.setScreen) world.setScreen(lander.simon);                // level 28: the Simon Says screen
  { const showCannon = !!level.raid && lander.raidOn && mode !== 'menu' && mode !== 'levels', cn = $('cannon');      // level 27: countdown to the pirates' volley
    cn.classList.toggle('hidden', !showCannon);
    if (showCannon) { const cp = Math.max(0, Math.min(1, lander.fired ? 1 : lander.raidT / level.raid.fuse)); $('cannonBar').style.clipPath = `inset(0 ${(100 - cp * 100).toFixed(1)}% 0 0)`; cn.classList.toggle('hot', cp > 0.75); } }
  if (world.setShip) world.setShip(lander.sy);                       // boat level: lift the ship to the current wave height
  if (world.setMover) world.setMover(lander.off);                    // moving-island level: slide the island
  view.sync(lander, clock);
  if (duo && duoView.group.visible) duoView.sync(duo, clock);
  if (ghost && ghostView.group.visible) ghostView.sync(ghost, clock);
  if (night) {
    const firing2 = lander.thrusting && lander.state === 'flying';
    glowLevel += ((firing2 ? 1 : 0) - glowLevel) * Math.min(1, dt * (firing2 ? 18 : 9));
    flashT = Math.max(0, flashT - dt);
    const dx = -Math.sin(lander.a), dy = -Math.cos(lander.a);
    if (flashT > 0 && flashPos) glow.position.set(flashPos[0], flashPos[1], 3);
    else glow.position.set(lander.x + dx * 1.6, lander.y + dy * 1.6, 2);
    glow.intensity = glowLevel * (24 + Math.random() * 5) + (flashT > 0 ? 110 * Math.min(1, flashT / 0.5) : 0);
  }
  effects.update(dt); world.update(clock);
  if (windFx) windFx.update(dt, camTarget.x, camTarget.y);
  applyCamera(dt);
  sun.position.set(camTarget.x - 14, camTarget.y + 26, 16); sun.target.position.copy(camTarget);
  sky.update(dt, camera.position);
  renderer.render(scene, camera);
  if (level.rain) { rain.update(dt); rain.draw(renderer.domElement); }   // level 33: raindrops on the glass (copies the picture we just drew)
  if (photoDue > 0) { photoDue -= dt; if (photoDue <= 0) { photoDue = -1; snapPhoto(); } }
  requestAnimationFrame(frame);
}

/* ---------- boot ---------- */
(async function init() {
  resize();
  rocketGeo = await loadRocketGeometry('assets/rocket.json');
  view = new RocketView(rocketGeo); scene.add(view.group);
  duoView = new RocketView(rocketGeo, false, 0x9dffb4); duoView.group.visible = false; scene.add(duoView.group);
  ghostView = new RocketView(rocketGeo, true); ghostView.group.visible = false; scene.add(ghostView.group);
  loadLevel(0); show('menu');
  $('loading').classList.add('hidden');
  window.__game = { get lander() { return lander; }, get mode() { return mode; }, get scene() { return scene; }, get camera() { return camera; }, startPlay, keys };   // handy for debugging
  requestAnimationFrame(frame);
})();
