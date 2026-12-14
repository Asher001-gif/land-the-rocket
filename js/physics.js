// 2D lander physics on the X/Y plane (gameplay is strictly side-scrolling).
export const FOOT = [[-0.66, -1.26], [0.66, -1.26]];
const BODY = [[0, 1.36], [-0.3, 0.8], [0.3, 0.8], [-0.3, -0.4], [0.3, -0.4]];
export const FOOT_Y = 1.26;

export const GRAVITY = 9;
export const THRUST = 17;
export const TURN_SPEED = 2.3;           // rad/s
export const SAFE_VY = 15, SAFE_VX = 6, SAFE_ANGLE = 0.35;

// Windy levels (level.wind = { dir, a0, a1, y0, y1, thrustMin }): a steady sideways push that grows with altitude, from a0 (near the
// ground, y <= y0) up to a1 (y >= y1), in blocks/s^2 along X (dir = -1 pushes left, +1 pushes right). The engine also gets weaker the
// higher you go: thrust falls linearly from 100% at y0 down to thrustMin at y1.
const wk = (W, y) => Math.max(0, Math.min(1, (y - W.y0) / (W.y1 - W.y0)));
export function windStrength(level, y) { const W = level.wind; return W ? W.a0 + (W.a1 - W.a0) * wk(W, y) : 0; }   // magnitude only
export function windAccel(level, y) { const W = level.wind; return W ? W.dir * windStrength(level, y) : 0; }
export function thrustFactor(level, y) { const W = level.wind; return W ? 1 - (1 - W.thrustMin) * wk(W, y) : 1; }

// Kitchen levels (level.steam = [{ cx, w, base, top, lift, phase }]): columns of steam that push the rocket UP. The push is full strength low down and fades out over the
// last 6 blocks below `top`, fades at the column's sides, and pulses gently (shared with the puffs drawn in world.js).
export const steamPulse = (S, t) => 0.78 + 0.22 * Math.sin(t * 1.7 + S.phase);
const HOOP_PTS = [...FOOT, ...BODY, [0, 0.3], [-0.3, 0.2], [0.3, 0.2], [0, -1.2]];   // points of the rocket that must not touch the hoop's rim or net
const norm = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

export class Lander {
  constructor(level) { this.level = level; this.reset(); }

  H(x) {
    const sh = this.level.ship;                                   // boat level: the ship deck (and its island) bobs on the waves, so its height changes every frame
    if (sh) { const j = Math.floor(x - sh.bx); if (j >= 0 && j < sh.cols.length) return this.sy + sh.cols[j]; }
    const m = this.level.mover;                                   // moving-island levels: the island is checked first, at its current offset
    if (m) { const j = Math.floor(x - m.bx - this.off); if (j >= 0 && j < m.heights.length) return m.heights[j]; }
    const i = Math.floor(x); return i < 0 || i >= this.level.width ? 0 : this.level.heights[i];
  }

  // Moving-island levels: sideways speed of the island under x (0 if x is not over it).
  V(x) {
    const m = this.level.mover; if (!m) return 0;
    const j = Math.floor(x - m.bx - this.off); return j >= 0 && j < m.heights.length ? this.moverV : 0;
  }

  // Boat level (level.ship = { bx, cols, base, waves }): `cols` = surface height above the deck for each block along the ship (0 = flat deck).
  // The deck rides at `sy` = base + a sum of sine waves [amp, period, phase]; `sv` is its vertical speed and `sRise` how far it rose this frame.
  shipLevel(t) { const S = this.level.ship; if (!S) return 0; let d = S.base; for (const [a, T, ph] of S.waves) d += a * Math.sin((Math.PI * 2 * t) / T + ph); return d; }
  onShip(x) { const s = this.level.ship; if (!s) return false; const j = Math.floor(x - s.bx); return j >= 0 && j < s.cols.length; }
  VY(x) { return this.onShip(x) ? this.sv : 0; }                  // vertical speed of the ship under x (0 if x is not over it)
  R(x) { return this.onShip(x) ? this.sRise : 0; }                // how far the deck under x rose this frame (so a rising deck is not mistaken for a wall)

  ceilReason() {
    const L = this.level;
    return L.wall ? 'Crashed into the wall! Turn the rocket sideways to fit through the hole.' : L.roof ? 'Hit the stone ceiling! Stay low and skim along it.' : 'Crashed into the stone gate! Use the low door.';
  }

  // Bottom of the solid stone overhead at column x (0 = nothing overhead). Used by levels with a gate/door.
  C(x) { const i = Math.floor(x), c = this.level.ceil; return !c || i < 0 || i >= this.level.width ? 0 : c[i]; }

  S(x, y) { return this.level.grid.solid(Math.floor(x), Math.floor(y)) === 1; }   // tunnel levels: is this point rock?

  reset() {
    const L = this.level;
    this.goal = { ...L.goal };                                  // can move on levels with `goalMoves`
    this.goalMoves = (L.goalMoves || []).map((g) => ({ ...g }));
    this.shiftTimer = 0; this.shiftTo = null; this.shifted = null;
    this.heat = 0; this.kt = 0;                                  // heat levels: temperature 0..1 (1 = burnt up); kitchen levels: steam clock
    this.fuel = L.fuel ? L.fuel.max : 0;                        // fuel levels: remaining fuel (0..max)
    this.refueling = false;
    this.padDrain = this.rollPads();                            // gamble level: which fuel pads drain instead of refill (re-rolled every restart)
    this.st = 0; this.sy = this.shipLevel(0); this.sv = 0; this.sRise = 0;   // boat level: clock, deck height, deck speed, rise this frame
    this.mt = 0; this.off = 0; this.moverV = 0;                 // moving-island levels: clock, current offset, current speed
    this.stormT = 0; this.strikes = 0;                          // storm levels: seconds since the last strike, number of strikes so far
    this.lift = 0; this.padOn = false;                          // switch-gate levels: how far the gate is raised / is the pad pressed
    this.x = (L.start.x0 + L.start.x1) / 2;
    this.y = L.sling ? this.H(this.x) + L.sling.h : (L.grid ? L.start.y : this.H(this.x)) + FOOT_Y;   // sling levels: rocket sits in a ring above the ground
    this.charge = 0; this.charging = false; this.armed = false;   // sling levels: launch power 0..1
    this.vx = 0; this.vy = 0; this.a = L.sling ? Math.random() * Math.PI * 2 : 0; this.w = 0;   // sling: random start angle in the spinning ring
    this.state = 'ready';               // ready | flying | landed | crashed | won
    this.thrusting = false;
    this.time = 0;
    this.crash = null;
  }

  angle() { return norm(this.a); }
  safe() { return this.vy > -SAFE_VY && Math.abs(this.vx) < SAFE_VX && Math.abs(this.angle()) < SAFE_ANGLE; }
  grounded() { return this.state === 'ready' || this.state === 'landed' || this.state === 'won'; }

  pts(list, x, y, a) {
    const s = Math.sin(a), c = Math.cos(a);
    return list.map(([px, py]) => [x + px * c + py * s, y - px * s + py * c]);
  }

  update(dt, inp) {
    if (this.shiftTimer > 0 && this.state !== 'crashed') {      // the goal slides away shortly after a fake "win"
      this.shiftTimer -= dt;
      if (this.shiftTimer <= 0) { this.shifted = { from: this.goal, to: this.shiftTo }; this.goal = this.shiftTo; this.shiftTo = null; this.shiftTimer = 0; }
    }
    if (this.level.gate && this.state !== 'crashed') this.updateGate(dt);
    if (this.level.fuel && this.state !== 'crashed') {
      const F = this.level.fuel;
      this.refueling = false;
      if (this.state === 'landed' && !inp.up && this.onFuelPad()) {
        this.refueling = true;                                   // (the bar looks the same on every pad, so nothing gives away a draining one)
        if (this.padDrain && this.padDrain[this.fuelPadIndex()]) this.fuel = Math.max(0, this.fuel - F.drain * dt);
        else this.fuel = Math.min(F.max, this.fuel + F.refill * dt);
      }
      if (this.fuel <= 0) { this.fuel = 0; inp = { ...inp, up: false }; }   // out of fuel: the engine is dead
      else if (inp.up && !this.grounded0()) this.fuel = Math.max(0, this.fuel - F.burn * dt);
    }
    if (this.level.steam && this.state !== 'crashed') this.kt += dt;
    if (this.level.heat && this.state !== 'crashed' && this.state !== 'won') this.updateHeat(dt, inp);
    if (this.level.storm && this.state !== 'crashed' && this.state !== 'won') this.updateStorm(dt);
    if (this.state === 'crashed') return;
    if (this.level.mover) this.updateMover(dt);
    if (this.level.ship) this.updateShip(dt);
    if (this.state === 'toppling') return this.topple(dt);
    if (this.state === 'won') { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.thrusting = false; return; }

    if (this.level.sling) { if (this.state === 'ready') return this.updateSling(dt, inp); inp = { ...inp, up: false }; }   // sling levels: one shot, no engine in flight
    this.thrusting = !!inp.up;
    if (this.grounded()) {
      if (inp.up || this.steamAccel(this.x, this.y) > GRAVITY) { this.state = 'flying'; this.vy = 0.5 + this.VY(this.x); this.vx = this.V(this.x); }   // (steam strong enough to float the rocket lifts it off too)   // taking off from the moving island keeps its sideways speed
      else { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.w = 0; return; }
    }
    this.time += dt;

    const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
    for (let s = 0; s < n && this.state === 'flying'; s++) this.sub(h, inp);

    this.checkBounds();
    this.checkNearGoal();
  }

  // Heat levels (level.heat = { up, down }): thrusting heats the rocket, any time the engine is off it cools slowly. Full heat = the rocket burns up.
  updateHeat(dt, inp) {
    const H = this.level.heat, burning = !!inp.up && (this.state === 'ready' || this.state === 'landed' || this.state === 'flying');
    this.heat = Math.max(0, Math.min(1, this.heat + (burning ? H.up : -H.down) * dt));
    if (this.heat >= 1) this.doCrash('The cheap rocket overheated and burned up! Let the engine cool down.');
  }

  // Kitchen levels: total upward push (blocks/s^2) of the steam columns at this point.
  steamAccel(x, y) {
    const L = this.level.steam; if (!L) return 0;
    let a = 0;
    for (const S of L) {
      const e = Math.max(0, Math.min(1, (S.w / 2 - Math.abs(x - S.cx)) / 0.7)); if (!e || y < S.base) continue;
      a += S.lift * e * Math.max(0, Math.min(1, (S.top - y) / 6)) * steamPulse(S, this.kt);
    }
    return a;
  }

  // Basketball level (level.hoop = { cx, rimY, r0, r1, depth, thick }): the rim and the net form a solid ring-shaped wall around the hole: clear radius r0 at the rim,
  // narrowing to r1 `depth` blocks lower. Only the way in from above (between the walls) is open.
  hoopHit(x, y) {
    const P = this.level.hoop; if (!P) return false;
    const lo = P.rimY - P.depth; if (y < lo || y > P.rimY + 0.25) return false;
    const r = P.r1 + (P.r0 - P.r1) * (Math.min(y, P.rimY) - lo) / P.depth, d = Math.abs(x - P.cx);
    return d >= r && d < r + P.thick;
  }

  // Storm levels (level.storm = { period, warn }): every `period` seconds lightning strikes (main.js flashes the sky and plays thunder when
  // `strikes` goes up). A rocket that is in the air at that moment is destroyed; one resting on the ground is safe.
  updateStorm(dt) {
    this.stormT += dt;
    if (this.stormT < this.level.storm.period) return;
    this.stormT -= this.level.storm.period; this.strikes++;
    if (this.state === 'flying') this.doCrash('Struck by lightning! Be on the ground when the clouds flash.');
  }

  // Moving-island levels (level.mover = { bx, heights, amp, period }): the island swings left and right in a sine wave. A rocket that is
  // standing on it (or tipping over on it) is carried along.
  updateMover(dt) {
    const M = this.level.mover, was = this.onMover(this.x);
    this.mt += dt;
    const w = (Math.PI * 2) / M.period, no = M.amp * Math.sin(w * this.mt), dx = no - this.off;
    this.off = no; this.moverV = M.amp * w * Math.cos(w * this.mt);
    if (was && (this.grounded() || this.state === 'toppling')) {
      this.x += dx; if (this.pivot && this.state === 'toppling') this.pivot.wx += dx;
    }
  }
  // Boat level: the deck follows its waves; a rocket standing (or tipping over) on it rides up and down with it.
  updateShip(dt) {
    if (dt <= 0) return;
    this.st += dt;
    const ny = this.shipLevel(this.st), d = ny - this.sy;
    this.sy = ny; this.sv = d / dt; this.sRise = Math.max(0, d);
    if (this.onShip(this.x) && (this.grounded() || this.state === 'toppling')) { this.y += d; if (this.pivot && this.state === 'toppling') this.pivot.wy += d; }
  }
  onMover(x) { const m = this.level.mover; if (!m) return false; const j = Math.floor(x - m.bx - this.off); return j >= 0 && j < m.heights.length; }

  // Slingshot levels (level.sling = { h, spin, chargeTime, vMin, vMax }): the rocket spins automatically inside a ring. Holding thrust freezes
  // the spin and charges the launch power; releasing fires the rocket along its nose with speed vMin..vMax. After that there is no engine.
  updateSling(dt, inp) {
    const S = this.level.sling; this.thrusting = false; this.w = 0;
    if (!inp.up) this.armed = true;                       // a button held from before the level began does not count
    if (inp.up && this.armed) { this.charging = true; this.charge = Math.min(1, this.charge + dt / S.chargeTime); return; }
    if (this.charging) {                                  // released: launch
      const v = S.vMin + this.charge * (S.vMax - S.vMin);
      this.vx = Math.sin(this.a) * v; this.vy = Math.cos(this.a) * v;
      this.charging = false; this.state = 'flying'; return;
    }
    this.a += S.spin * dt;                                // still spinning, waiting for the player
  }

  // Invisible walls around the level (set per level in levels.js `bounds`).
  checkBounds() {
    if (this.state !== 'flying') return;
    const b = this.level.bounds || { minX: -40, maxX: this.level.width + 40, maxY: 60 };
    if (this.y > b.maxY) this.doCrash('Flew too high! The rocket left the safe airspace.');
    else if (this.x < b.minX || this.x > b.maxX) this.doCrash('Flew out of the map!');
  }

  sub(h, inp) {
    const px = this.x, py = this.y, pa = this.a;
    let target = ((inp.right ? 1 : 0) - (inp.left ? 1 : 0)) * TURN_SPEED;
    const Wb = this.level.wobble;       // wobbly levels: tilt feeds on itself, plus a slow nudge that keeps knocking the rocket off balance
    if (Wb) target += Wb.k * norm(this.a) + Wb.bias * Math.sin(this.time * Wb.freq);
    this.w += (target - this.w) * Math.min(1, h * 10);
    this.a += this.w * h;

    const t = inp.up ? THRUST * thrustFactor(this.level, this.y) : 0;
    this.vx += Math.sin(this.a) * t * h + windAccel(this.level, this.y) * h;
    this.vy += (Math.cos(this.a) * t - GRAVITY + this.steamAccel(this.x, this.y)) * h;
    const damp = 1 - 0.08 * h; this.vx *= damp; this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy); if (sp > 22) { this.vx *= 22 / sp; this.vy *= 22 / sp; }
    this.x += this.vx * h; this.y += this.vy * h;

    if (this.level.grid) this.collideGrid(px, py, pa); else this.collide(px, py, pa);
  }

  collide(px, py, pa) {
    const feet = this.pts(FOOT, this.x, this.y, this.a), pfeet = this.pts(FOOT, px, py, pa);
    let touch = false;
    for (let i = 0; i < 2; i++) {
      const [fx, fy] = feet[i], h = this.H(fx);
      if (this.gateHit(fx, fy)) return this.doCrash('Crashed into the gate!');
      { const c = this.C(fx); if (c && fy > c) return this.doCrash(this.ceilReason()); }
      if (h === 0) { if (fy < 0) return this.doCrash('Splashdown! The rocket fell into the water.', true); continue; }
      if (fy < h) {
        if (pfeet[i][1] >= h - 0.001 - this.R(fx)) touch = true;                 // came down onto the top of a block
        else if (Math.abs(this.vx - this.V(fx)) > 2.5) return this.doCrash('Crashed into the side of a block.');
        else { this.x = px; this.vx = this.V(fx); }                          // gentle bump against a wall
      }
    }
    for (const [bx, by] of this.pts(BODY, this.x, this.y, this.a)) {
      const h = this.H(bx);
      if (this.gateHit(bx, by)) return this.doCrash('Crashed into the gate!');
      { const c = this.C(bx); if (c && by > c) return this.doCrash(this.ceilReason()); }
      if (h === 0) { if (by < 0) return this.doCrash('Splashdown! The rocket fell into the water.', true); continue; }
      if (by < h) return this.doCrash('The rocket body hit the ground. Land on the engine fins!');
    }
    if (this.level.hoop) for (const [hx, hy] of this.pts(HOOP_PTS, this.x, this.y, this.a)) {
      if (this.hoopHit(hx, hy)) return this.doCrash(hy > this.level.hoop.rimY - 0.5 ? 'Clank! The rocket hit the rim of the hoop.' : 'Tangled in the net! Come in from above and drop straight through the hoop.');
    }
    if (touch) this.touchdown();
  }

  // ---- fuel levels ----
  // Gamble level (level.gamble = { groups }): the blue pads look identical but some DRAIN fuel (`fuel.drain` units/s) instead of refilling it.
  // `groups` = pad indices per refuel island. Every restart rolls again, with one rule per island: at least one pad drains AND at least one pad
  // refills (so it is a real gamble, but the level can always be won).
  rollPads() {
    const G = this.level.gamble; if (!G) return null;
    const n = (this.level.fuelPads || []).length;
    for (let tries = 0; tries < 200; tries++) {
      const d = Array.from({ length: n }, () => Math.random() < 0.5);
      if (G.groups.every((g) => g.some((i) => d[i]) && g.some((i) => !d[i]))) return d;
    }
    return Array.from({ length: n }, (_, i) => i % 2 === 0);        // (unreachable in practice) safe fallback that satisfies the rule
  }
  fuelPadIndex() { return (this.level.fuelPads || []).findIndex((p) => this.x - 0.66 >= p.x0 - 0.05 && this.x + 0.66 <= p.x1 + 0.05); }
  onFuelPad() { return (this.level.fuelPads || []).some((p) => this.x - 0.66 >= p.x0 - 0.05 && this.x + 0.66 <= p.x1 + 0.05); }
  grounded0() { return this.state === 'toppling' || this.state === 'won'; }

  // ---- switch-gate levels ----
  // The pad counts as pressed only while the rocket stands (landed) on it; the gate then rises. Leave it and the gate drops.
  updateGate(dt) {
    const G = this.level.gate;
    this.padOn = this.state === 'landed' && this.x >= G.pad.x0 - 0.05 && this.x <= G.pad.x1 + 0.05;
    this.lift = Math.max(0, Math.min(G.openH, this.lift + (this.padOn ? G.openSpeed : -G.closeSpeed) * dt));
  }
  gateHit(x, y) {   // is this point inside the (moving) gate slab?
    const G = this.level.gate;
    if (!G || x < G.x0 || x >= G.x1) return false;
    return y > this.H(G.x0) + this.lift && y < G.top + this.lift;
  }

  // ---- tunnel levels (cell grid) ----
  collideGrid(px, py, pa) {
    const feet = this.pts(FOOT, this.x, this.y, this.a), pfeet = this.pts(FOOT, px, py, pa);
    let touch = false;
    for (let i = 0; i < 2; i++) {
      const [fx, fy] = feet[i];
      if (!this.S(fx, fy)) continue;
      const top = Math.floor(fy) + 1;
      if (pfeet[i][1] >= top - 0.001 && !this.S(fx, top + 0.01)) touch = true;       // came down onto a floor
      else if (Math.abs(this.vx) > 2.5 || this.vy > 2.5) return this.doCrash('Crashed into the tunnel wall.');
      else { this.x = px; this.vx = 0; }                                              // gentle bump
    }
    for (const [bx, by] of this.pts(BODY, this.x, this.y, this.a)) {
      if (this.S(bx, by)) return this.doCrash('The rocket hit the tunnel wall. Stay in the middle!');
    }
    if (touch) this.touchdownGrid();
  }

  touchdownGrid() {
    const ang = this.angle();
    if (this.vy <= -SAFE_VY || Math.abs(this.vx) >= SAFE_VX) return this.doCrash('Too fast! Slow down before touchdown.');
    if (Math.abs(ang) >= SAFE_ANGLE) return this.doCrash('Lost balance! Land flat on both fins.');
    const surf = (x) => { let j = Math.floor(this.y - FOOT_Y + 0.3); while (!this.S(x, j) && j > 0) j--; while (this.S(x, j + 1)) j++; return j + 1; };
    const hl = surf(this.x - 0.66), hr = surf(this.x + 0.66);
    if (hl !== hr) return this.doCrash('Lost balance! Land flat on both fins.');
    this.y = hl + FOOT_Y; this.vx = 0; this.vy = 0; this.w = 0;
    this.state = 'landed';
    this.checkGoal(hl);
  }

  // Levels with `goalMoves`: the moment the rocket is about to touch down on the goal (close above it, descending),
  // the goal slips away before the player can land - so nobody can relax thinking they've won.
  checkNearGoal() {
    if (this.state !== 'flying' || !this.goalMoves.length || this.shiftTimer) return;
    const g = this.goal, surf = g.y !== undefined ? g.y : this.H(g.x0);
    const above = this.y - FOOT_Y - surf;
    if (this.vy < 0 && above < 2.5 && above > -0.5 && this.x > g.x0 - 0.5 && this.x < g.x1 + 0.5) {
      this.shiftTo = this.goalMoves.shift(); this.shiftTimer = 0.12;
    }
  }

  // Landed on the goal block? Normal levels: win. Levels with `goalMoves`: the goal slides away instead (a fake win).
  checkGoal(surfaceY) {
    const M = this.level.mover, g = M ? { x0: this.goal.x0 + this.off, x1: this.goal.x1 + this.off } : this.goal;   // the goal pad rides on the moving island
    if (!(this.x - 0.66 >= g.x0 - 0.05 && this.x + 0.66 <= g.x1 + 0.05 && surfaceY === (g.y !== undefined ? g.y : this.H(g.x0)))) return;
    if (this.goalMoves.length && !this.shiftTimer) { this.shiftTo = this.goalMoves.shift(); this.shiftTimer = 0.55; }
    else if (!this.shiftTimer) this.state = 'won';
  }

  touchdown() {
    const ang = this.angle(), LD = this.level.landing || {};   // level.landing = { vy, vx } widens the safe landing speeds (no engine to brake with)
    if (this.vy - this.VY(this.x) <= -(LD.vy || SAFE_VY) || Math.abs(this.vx - (this.V(this.x - 0.66) || this.V(this.x + 0.66))) >= (LD.vx || SAFE_VX)) return this.doCrash('Too fast! Slow down before touchdown.');
    // Leaning too far, or only one fin on the ground: the rocket loses balance and tips over.
    if (Math.abs(ang) >= SAFE_ANGLE) return this.startTopple(ang > 0 ? 1 : -1);
    const hl = this.H(this.x - 0.66), hr = this.H(this.x + 0.66);
    if (hl !== hr || hl === 0) return this.startTopple(hl > hr ? -1 : 1, hl > hr ? 0 : 1);
    this.y = hl + FOOT_Y; this.vx = 0; this.vy = 0; this.w = 0;
    this.state = 'landed';
    this.checkGoal(hl);
  }

  // Pivot on one fin and fall over; if the nose/body touches the ground the rocket is destroyed.
  startTopple(dir, pivotIdx) {
    const feet = this.pts(FOOT, this.x, this.y, this.a);
    if (pivotIdx === undefined) pivotIdx = feet[0][1] < feet[1][1] ? 0 : 1;
    const [wx] = feet[pivotIdx];
    this.pivot = { wx, wy: Math.max(this.H(wx), 0), lx: FOOT[pivotIdx][0], ly: FOOT[pivotIdx][1] };
    this.state = 'toppling'; this.vx = this.vy = 0; this.w = dir * 0.5; this.thrusting = false;
  }

  topple(dt) {
    this.thrusting = false;
    const dir = Math.sign(this.w) || 1;
    this.w += dir * 7 * dt; this.a += this.w * dt;
    const s = Math.sin(this.a), c = Math.cos(this.a), pv = this.pivot;
    this.x = pv.wx - (pv.lx * c + pv.ly * s);
    this.y = pv.wy - (-pv.lx * s + pv.ly * c);
    for (const [bx, by] of this.pts(BODY, this.x, this.y, this.a)) {
      const h = this.H(bx);
      if (by < h || (h === 0 && by < 0)) return this.doCrash('Tipped over! The top of the rocket hit the ground.', h === 0);
    }
    if (Math.abs(this.a) > 1.6) this.doCrash('Tipped over! The top of the rocket hit the ground.');
  }

  doCrash(reason, water = false) {
    if (this.level.fuel && this.fuel <= 0 && water) reason = 'Out of fuel! The rocket dropped into the water. Refill on a blue pad.';
    if (this.level.theme === 'kitchen') {
      if (water) reason = 'Splat! The rocket fell off the plate.';
      else if (/Flew too high/.test(reason)) reason = 'Bonk! The steam pushed the rocket into the kitchen ceiling.';
    }
    const Wl = this.level.wall;
    if (Wl && !water && /side of a block|body hit the ground/.test(reason) && this.x > Wl.x0 - 2 && this.x < Wl.x1 + 2) reason = 'Crashed into the wall! Turn the rocket sideways to fit through the hole.';
    this.state = 'crashed';
    this.crash = { reason, water, x: this.x, y: Math.max(this.y, water ? 0 : this.y), vx: this.vx, vy: this.vy };
  }
}

// Level 16 (mirror ghost): do two rockets touch? Each rocket is a thin capsule along its axis (tail to nose); they touch when the two axes
// come closer than the sum of the radii.
const spine = (r) => { const s = Math.sin(r.a), c = Math.cos(r.a); return [[r.x - 1.26 * s, r.y - 1.26 * c], [r.x + 1.36 * s, r.y + 1.36 * c]]; };
function segDist(p1, p2, q1, q2) {
  const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [q2[0] - q1[0], q2[1] - q1[1]], r = [p1[0] - q1[0], p1[1] - q1[1]];
  const a = d1[0] * d1[0] + d1[1] * d1[1], e = d2[0] * d2[0] + d2[1] * d2[1], f = d2[0] * r[0] + d2[1] * r[1];
  const cl = (v) => Math.max(0, Math.min(1, v));
  const c = d1[0] * r[0] + d1[1] * r[1], b = d1[0] * d2[0] + d1[1] * d2[1], den = a * e - b * b;
  let sN = den > 1e-9 ? cl((b * f - c * e) / den) : 0, tN = (b * sN + f) / e;
  if (tN < 0) { tN = 0; sN = cl(-c / a); } else if (tN > 1) { tN = 1; sN = cl((b - c) / a); }
  const dx = p1[0] + d1[0] * sN - (q1[0] + d2[0] * tN), dy = p1[1] + d1[1] * sN - (q1[1] + d2[1] * tN);
  return Math.hypot(dx, dy);
}
export function rocketsTouch(r1, r2, radius = 0.62) { const [a1, a2] = spine(r1), [b1, b2] = spine(r2); return segDist(a1, a2, b1, b2) < radius * 2; }
