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
    this.got = (L.coins || []).map(() => false); this.coinCount = 0;   // coin levels: which coins are picked up, and how many
    this.padDrain = this.rollPads();                            // gamble level: which fuel pads drain instead of refill (re-rolled every restart)
    this.st = 0; this.sy = this.shipLevel(0); this.sv = 0; this.sRise = 0;   // boat level: clock, deck height, deck speed, rise this frame
    this.mt = 0; this.off = 0; this.moverV = 0;                 // moving-island levels: clock, current offset, current speed
    this.stormT = 0; this.strikes = 0;                          // storm levels: seconds since the last strike, number of strikes so far
    this.lift = 0; this.padOn = false;                          // switch-gate levels: how far the gate is raised / is the pad pressed
    this.balls = []; this.ev = []; this.shots = []; this.cT = 0;  // pirate levels: cannonballs in the air, events for main.js (fire / impact), scheduled shots, clock
    this.aim = L.pirate ? L.pirate.cannons.map(() => 0.3) : [];  // current barrel elevation (rad) of each cannon (drawn in world.js)
    this.nextAt = L.volleys ? L.volleys.first : 0; this.lastPat = -1; this.lastSig = -99;   // level 26: when the next volley starts, last pattern id / signature (so it never repeats)
    this.sx = L.pirate ? L.pirate.bx + (L.raid ? L.raid.slide : 0) : 0;   // x of the pirate ship's bow (level 27: it sails in from the right)
    this.raidOn = false; this.raidT = 0; this.fired = false; this.rammed = false;   // level 27: ship triggered / seconds since / cannons have fired / you rammed it
    this.toast = L.toast ? { heat: new Array(L.toast.x1 - L.toast.x0).fill(0), hit: null } : null;   // level 30: toast level (0..1) of every column of the bread, and where the flame is hitting it this frame
    this.runV = 0; this.runDir = 1;                             // level 31: speed / last direction of the runaway goal pad
    this.simon = L.simon ? this.simonInit() : null;             // level 28: the Simon Says screen state
    this.arch = L.architect ? this.archInit() : null;           // level 33: place ship / wall / goal, then pick weather
    this.archPulse = 0;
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
    if (this.level.coins && this.state !== 'crashed') this.collect();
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
    if (this.level.pirate && !(this.arch && !this.arch.done)) this.updatePirate(dt);  // no volleys while placing
    if (this.level.simon && this.state !== 'crashed' && this.state !== 'won') this.updateSimon(dt);
    if (this.level.runner && this.state !== 'crashed' && this.state !== 'won') this.updateRunner(dt);
    if (this.state === 'crashed') return;
    if (this.level.mover) this.updateMover(dt);
    if (this.level.ship) this.updateShip(dt);
    if (this.state === 'toppling') return this.topple(dt);
    if (this.state === 'won') { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.thrusting = false; return; }

    if (this.arch && !this.arch.done) return this.updateArchitect(dt, inp);   // level 33: placement / weather before flight
    if (this.level.sling) { if (this.state === 'ready') return this.updateSling(dt, inp); inp = { ...inp, up: false }; }   // sling levels: one shot, no engine in flight
    this.thrusting = !!inp.up;
    if (this.grounded()) {
      if (inp.up || this.steamAccel(this.x, this.y) > GRAVITY) { this.state = 'flying'; this.vy = 0.5 + this.VY(this.x); this.vx = this.V(this.x); }   // (steam strong enough to float the rocket lifts it off too)   // taking off from the moving island keeps its sideways speed
      else { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.w = 0; return; }
    }
    this.time += dt;

    const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
    for (let s = 0; s < n && this.state === 'flying'; s++) this.sub(h, inp);

    if (this.toast && this.state === 'flying') this.updateToast(dt);
    this.checkBounds();
    this.checkNearGoal();
    this.checkShip();
  }

  // Level 31 (level.runner = { min, max, flee, speed }): the goal pad runs away from the rocket by itself. Whenever the rocket is within `flee` blocks (sideways) the pad
  // scurries away from it along the island - faster the closer you are - and it stops dead at `min` / `max` (the island's edges), where you can trap it and land on it.
  updateRunner(dt) {
    const R = this.level.runner, g = this.goal, w = g.x1 - g.x0, cx = (g.x0 + g.x1) / 2, dx = cx - this.x, d = Math.abs(dx);
    let target = 0;
    if (d < R.flee) {
      if (d > 0.4) this.runDir = Math.sign(dx);                               // directly underneath you: keep running the way it was going
      target = this.runDir * R.speed * (0.55 + 0.9 * (1 - d / R.flee));
    }
    this.runV += (target - this.runV) * Math.min(1, dt * 8);
    let x0 = g.x0 + this.runV * dt;
    if (x0 < R.min) { x0 = R.min; this.runV = 0; } else if (x0 > R.max - w) { x0 = R.max - w; this.runV = 0; }   // cornered at the edge of the island
    g.x0 = x0; g.x1 = x0 + w;
  }

  // Level 30 (level.toast = { x0, x1, top, reach, rate, sigma, end, win }): the rocket's flame toasts the slice of bread. The flame leaves the nozzle along the rocket's axis
  // (pointing down), hits the bread's surface `t` blocks away (only if t < reach) and heats the columns around that spot (a bell curve `sigma` wide), more the closer it is.
  // `toast.hit` = where it hit this frame (for smoke). Any column at 1 = burnt (fail). Both ends (the first / last `end` columns) at `win` on average = win.
  updateToast(dt) {
    const T = this.level.toast, ts = this.toast; ts.hit = null;
    if (!this.thrusting) return;
    const s = Math.sin(this.a), c = Math.cos(this.a);
    if (c < 0.25) return;                                       // the flame is not pointing down at the bread
    const nx = this.x - 1.26 * s, ny = this.y - 1.26 * c, t = (ny - T.top) / c;
    if (t < 0 || t > T.reach) return;
    const hx = nx - s * t, power = Math.pow(1 - t / T.reach, 1.5) * Math.min(1, (c - 0.25) / 0.4);
    if (hx < T.x0 - 2 || hx > T.x1 + 2) return;
    ts.hit = { x: hx, y: T.top };
    for (let i = 0; i < ts.heat.length; i++) {
      const d = T.x0 + i + 0.5 - hx;
      ts.heat[i] = Math.min(1.2, ts.heat[i] + T.rate * power * Math.exp(-(d * d) / (2 * T.sigma * T.sigma)) * dt);
    }
    if (ts.heat.some((v) => v >= 1)) {
      this.doCrash('You burnt the toast! Use short, gentle bursts.');
      this.crash = { ...this.crash, x: hx, y: T.top + 0.5, water: false };   // the explosion (and the photo) is at the bread
      return;
    }
    const n = ts.heat.length, e = T.end, mean = (a, b) => ts.heat.slice(a, b).reduce((u, v) => u + v, 0) / (b - a);
    if (mean(0, e) >= T.win && mean(n - e, n) >= T.win) { this.state = 'won'; this.vx = this.vy = 0; this.thrusting = false; }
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

  // ---------------------------------------------------------------------------------------------------------------------------------------------
  // Pirate levels (level.pirate = { bx, y, gravity, cannons: [{ x }] }): a pirate ship lies in the water with cannons along its deck. `sx` = its bow x, `aim[i]` = barrel elevation.
  // Level 26 (level.volleys): random volleys of cannonballs. Level 27 (level.raid): the ship sails in, then fires three balls at the base. Balls live in `this.balls`.
  // main.js reads `this.ev` ({ t: 'fire' | 'impact' | 'alarm' }) for sound and effects.
  muzzleAt(c, e) { const P = this.level.pirate; return [this.sx + P.cannons[c].x - Math.cos(e) * 1.5, P.y + 0.5 + Math.sin(e) * 1.5]; }   // barrel tip (the barrel is 1.5 long, pivoting at the cannon)

  updatePirate(dt) {
    const L = this.level, P = L.pirate, alive = this.state !== 'crashed' && this.state !== 'won';
    this.cT += dt;
    if (L.volleys && alive) this.runVolleys();
    if (L.raid && alive) this.runRaid(dt);
    for (const b of this.balls) {
      b.vy -= P.gravity * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.age += dt;
      if (alive && L.raid && !b.dead && b.x > L.raid.base.x0 && b.x < L.raid.base.x1 && b.y < L.raid.base.top) { this.baseHit(b); continue; }
      if (alive && !b.dead) {                                   // a ball touching the rocket (in the air or standing on an island) destroys it
        const [p1, p2] = spine(this);
        if (ptSegDist(b.x, b.y, p1, p2) < 1.0) { b.dead = true; this.ev.push({ t: 'impact', x: b.x, y: b.y, water: false }); this.doCrash('Hit by a cannonball! Dodge the volleys.'); continue; }
      }
      if (b.dead) continue;
      const h = this.H(b.x);
      if (b.y < h) { b.dead = true; this.ev.push({ t: 'impact', x: b.x, y: h, water: false }); }
      else if (b.y < -0.2) { b.dead = true; this.ev.push({ t: 'impact', x: b.x, y: 0, water: true }); }
      else if ((L.volleys && b.x < L.volleys.safeX) || b.age > 14) b.dead = true;   // level 26: the start island is out of range, balls just drop into the sea before it
    }
    if (this.balls.some((b) => b.dead)) this.balls = this.balls.filter((b) => !b.dead);
  }

  // Level 26: wait `gap` seconds, pick a NEW pattern (never the same as the last), swing the barrels round (telegraph), and `aim` seconds later fire the shots.
  runVolleys() {
    const V = this.level.volleys, P = this.level.pirate;
    if (!this.shots.length) {
      if (this.cT < this.nextAt) return;
      const v = makeVolley(this.lastPat, this.lastSig, P.cannons.length, P.gravity);
      this.lastPat = v.pat; this.lastSig = v.sig; this.shots = v.shots;
      const seen = {};
      for (const s of this.shots) { s.at = this.cT + V.aim + s.d; if (!seen[s.c]) { seen[s.c] = 1; this.aim[s.c] = s.e; const [mx, my] = this.muzzleAt(s.c, s.e); this.ev.push({ t: 'aim', x: mx, y: my }); } }
      return;
    }
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i]; if (this.cT < s.at) continue;
      this.shots.splice(i, 1); this.aim[s.c] = s.e;
      const [mx, my] = this.muzzleAt(s.c, s.e);
      this.balls.push({ x: mx, y: my, vx: -Math.cos(s.e) * s.v, vy: Math.sin(s.e) * s.v, age: 0, dead: false });
      this.ev.push({ t: 'fire', x: mx, y: my, e: s.e });
    }
    if (!this.shots.length) this.nextAt = this.cT + V.gap[0] + Math.random() * (V.gap[1] - V.gap[0]);
  }

  // Level 27: where must cannon c point (and how fast must the ball go) to hit (tx, ty) after `raid.flight` seconds? The muzzle depends on the elevation, so iterate.
  raidSolve(c, tx, ty) {
    const R = this.level.raid, P = this.level.pirate, T = R.flight; let e = 0.6, mx = 0, my = 0, vx = 0, vy = 0;
    for (let k = 0; k < 4; k++) {
      [mx, my] = this.muzzleAt(c, e);
      vx = (tx - mx) / T; vy = (ty - my + 0.5 * P.gravity * T * T) / T; e = Math.atan2(vy, -vx);
    }
    return { e, mx, my, vx, vy };
  }

  runRaid(dt) {
    const R = this.level.raid, P = this.level.pirate;
    if (!this.raidOn) {
      if (this.x < R.triggerX) return;
      this.raidOn = true; this.raidT = 0; this.ev.push({ t: 'alarm' });
    }
    this.raidT += dt;
    const u = Math.min(1, this.raidT / R.arrive);
    this.sx = P.bx + R.slide * (1 - u) * (1 - u);               // sails in from the right and slows down as it arrives
    if (!this.fired) {
      for (let i = 0; i < P.cannons.length; i++) this.aim[i] = this.raidSolve(i, R.target.x, R.target.y).e;   // the barrels follow the base as the ship moves
      if (this.raidT >= R.fuse && u >= 1) { this.fired = true; this.shots = R.shots.map((c, i) => ({ c, at: this.raidT + i * R.gapT, k: i })); }
    }
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const s = this.shots[i]; if (this.raidT < s.at) continue;
      this.shots.splice(i, 1);
      const sol = this.raidSolve(s.c, R.target.x + (s.k - 1) * 1.3, R.target.y);
      this.aim[s.c] = sol.e;
      this.balls.push({ x: sol.mx, y: sol.my, vx: sol.vx, vy: sol.vy, age: 0, dead: false });
      this.ev.push({ t: 'fire', x: sol.mx, y: sol.my, e: sol.e });
    }
  }

  baseHit(b) {
    const B = this.level.raid.base; b.dead = true;
    this.ev.push({ t: 'impact', x: b.x, y: b.y, water: false });
    this.doCrash('The pirates blew up the base! Sink their ship before it fires.');
    this.crash = { ...this.crash, x: (B.x0 + B.x1) / 2, y: B.top, water: false, base: true };   // the explosion (and the photo) is at the base, not where the rocket was
  }

  // Touching the pirate ship. The hull is the carrier mesh: a flat deck for its first 9 blocks, the 1.4-high superstructure after that.
  checkShip() {
    const L = this.level, P = L.pirate;
    if (!P || this.state !== 'flying' || (L.raid && !this.raidOn)) return;
    for (const [px, py] of [...this.pts(FOOT, this.x, this.y, this.a), ...this.pts(BODY, this.x, this.y, this.a)]) {
      const j = Math.floor(px - this.sx); if (j < 0 || j >= 15) continue;
      if (py < P.y + (j >= 9 && j < 14 ? 1.4 : 0.05) && py > -2) return this.hitShip();
    }
  }
  hitShip() {
    if (this.level.raid && !this.fired) {                        // level 27: crashing into the ship before it has fired is the WIN
      this.rammed = true; this.state = 'crashed';
      this.crash = { reason: 'You sank the pirate ship!', water: false, x: this.x, y: this.y, vx: this.vx, vy: this.vy };
    } else this.doCrash(this.level.raid ? 'Too late! The cannons had already fired.' : 'Rammed the pirate ship! Fly over it... or rather, stay away from it.');
  }

  // ---------------------------------------------------------------------------------------------------------------------------------------------
  // Simon Says (level.simon = { platforms: [{ id, x0, x1 }], screen: { cx, ... }, near, rounds }). `simon.phase`: idle (screen black) -> intro -> show (colours one by one) ->
  // input (your turn: land on the platforms in order) -> ok (thumbs up) -> pause -> show (the pattern, one colour longer) ... -> done (win) / fail (wrong platform).
  // `simon.v` goes up whenever what the screen shows changes (world.setScreen redraws only then).
  simonInit() {
    const S = this.level.simon; let seq;
    do { seq = []; for (let i = 0; i < S.rounds; i++) seq.push(S.platforms[Math.floor(Math.random() * S.platforms.length)].id); } while (new Set(seq).size < 2);   // never one colour three times
    return { seq, phase: 'idle', round: 1, t: 0, inIdx: 0, lit: null, v: 0, key: '' };
  }
  updateSimon(dt) {
    const S = this.level.simon, sm = this.simon, STEP = 1.45, LIT = 1.0;
    if (sm.phase === 'idle') { if (this.x >= S.screen.cx - S.near) { sm.phase = 'intro'; sm.t = 0; } }
    else if (sm.phase === 'intro') { sm.t += dt; if (sm.t >= 1.6) { sm.phase = 'show'; sm.t = 0; } }
    else if (sm.phase === 'show') {
      sm.t += dt; const idx = Math.floor(sm.t / STEP);
      if (idx >= sm.round) { sm.phase = 'input'; sm.inIdx = 0; sm.lit = null; }
      else sm.lit = (sm.t - idx * STEP) < LIT ? sm.seq[idx] : null;
    }
    else if (sm.phase === 'ok') { sm.t += dt; if (sm.t >= 1.7) { sm.round++; sm.phase = 'pause'; sm.t = 0; } }
    else if (sm.phase === 'pause') { sm.t += dt; if (sm.t >= 0.7) { sm.phase = 'show'; sm.t = 0; } }
    const key = sm.phase + '|' + sm.lit + '|' + sm.round + '|' + sm.inIdx;
    if (key !== sm.key) { sm.key = key; sm.v++; }
  }
  // Called after every touchdown: during YOUR TURN a landing on a platform must be the next colour in the pattern.
  checkSimon() {
    const S = this.level.simon, sm = this.simon; if (!sm || sm.phase !== 'input') return;
    const p = S.platforms.find((q) => this.x - 0.66 >= q.x0 - 0.05 && this.x + 0.66 <= q.x1 + 0.05);
    if (!p) return;                                              // standing on plain ground: nothing happens
    if (p.id !== sm.seq[sm.inIdx]) { sm.phase = 'fail'; sm.v++; this.doCrash("Simon didn't say that! Wrong platform."); return; }
    sm.inIdx++; sm.v++;
    if (sm.inIdx >= sm.round) {
      sm.t = 0;
      if (sm.round >= S.rounds) { sm.phase = 'done'; this.state = 'won'; } else sm.phase = 'ok';
    }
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

  // ---- coin levels ----
  // Level 29: touch a spinning coin (within 1.35 blocks of the rocket's centre) to pick it up. Sends a 'coin' event for the sound.
  collect() {
    const C = this.level.coins;
    for (let i = 0; i < C.length; i++) {
      if (!this.got[i] && Math.hypot(C[i].x - this.x, C[i].y - this.y) < 1.35) { this.got[i] = true; this.coinCount++; this.ev.push({ t: 'coin' }); }
    }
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
    this.checkSimon();
  }

  // Pivot on one fin and fall over; if the nose/body touches the ground the rocket is destroyed.
  startTopple(dir, pivotIdx) {
    const feet = this.pts(FOOT, this.x, this.y, this.a);
    if (pivotIdx === undefined) pivotIdx = feet[0][1] < feet[1][1] ? 0 : 1;
    const [wx] = feet[pivotIdx];
    this.pivot = { wx, wy: Math.max(this.H(wx), 0), lx: FOOT[pivotIdx][0], ly: FOOT[pivotIdx][1] };
    this.state = 'toppling'; this.vx = this.vy = 0; this.w = dir * 0.5; this.thrusting = false;
  }


  // ---------------------------------------------------------------------------------------------------------------------------------------------
  // Architect level (level.architect): place a cannon ship, a wall pillar and the winning-pad island, then pick weather, then fly.
  // Left/right moves a snapped cursor; thrust places the current piece (or selects weather). Pieces may not overlap the start island or each other.
  archInit() {
    const A = this.level.architect;
    return {
      step: 0,
      cursor: A.minX,
      weather: 0,
      placed: { ship: null, wall: null, goal: null },
      upWas: true,
      leftWas: false,
      rightWas: false,
      done: false,
    };
  }
  archStepName() { return this.level.architect.steps[this.arch.step]; }
  archSnap(x) {
    const A = this.level.architect, s = A.snap || 2;
    return Math.round(x / s) * s;
  }
  archSpan(kind, cursor) {
    const A = this.level.architect;
    if (kind === 'ship') return [cursor, cursor + A.ship.w];
    if (kind === 'wall') return [cursor, cursor + A.wall.w];
    if (kind === 'goal') return [cursor, cursor + A.goal.islandW];
    return [cursor, cursor + 1];
  }
  archOverlaps(a0, a1, b0, b1) { return a0 < b1 && b0 < a1; }
  archValid(kind, cursor) {
    const A = this.level.architect;
    if (cursor < A.minX || cursor > A.maxX) return false;
    const [lo, hi] = this.archSpan(kind, cursor);
    if (this.archOverlaps(lo, hi, 0, 24)) return false;
    const P = this.arch.placed;
    if (P.ship != null) {
      const [s0, s1] = this.archSpan('ship', P.ship);
      if (kind !== 'ship' && this.archOverlaps(lo, hi, s0 - 1, s1 + 1)) return false;
    }
    if (P.wall != null) {
      const [w0, w1] = this.archSpan('wall', P.wall);
      if (kind !== 'wall' && this.archOverlaps(lo, hi, w0 - 1, w1 + 1)) return false;
    }
    if (P.goal != null) {
      const [g0, g1] = this.archSpan('goal', P.goal);
      if (kind !== 'goal' && this.archOverlaps(lo, hi, g0 - 1, g1 + 1)) return false;
    }
    return true;
  }
  archCommit(kind, cursor) {
    const A = this.level.architect, L = this.level, w = L.width;
    if (kind === 'ship') {
      this.arch.placed.ship = cursor;
      L.pirate = { bx: cursor, y: A.ship.y, gravity: 7, cannons: A.ship.cannons.map((c) => ({ ...c })) };
      L.volleys = { ...A.volleys };
      this.sx = cursor;
      this.aim = L.pirate.cannons.map(() => 0.3);
      this.nextAt = L.volleys.first;
      this.balls = []; this.shots = []; this.cT = 0;
    } else if (kind === 'wall') {
      this.arch.placed.wall = cursor;
      const ww = A.wall.w, hh = A.wall.h;
      if (!L.tall) L.tall = new Array(w).fill(0);
      else L.tall = L.tall.slice();
      for (let i = cursor; i < cursor + ww && i < w; i++) {
        L.tall[i] = 1;
        L.heights[i] = Math.max(L.heights[i] || 0, hh);
      }
      L.tallK = L.tallK || [-2, 1];
    } else if (kind === 'goal') {
      this.arch.placed.goal = cursor;
      const iw = A.goal.islandW, pw = A.goal.padW, h = A.goal.h;
      const g0 = cursor + Math.floor((iw - pw) / 2);
      for (let i = cursor; i < cursor + iw && i < w; i++) {
        const edge = i === cursor || i === cursor + iw - 1;
        L.heights[i] = edge ? Math.max(1, h - 1) : h;
      }
      L.goal = { x0: g0, x1: g0 + pw };
      this.goal = { x0: g0, x1: g0 + pw };
      L.noGoal = false;
    }
  }
  archApplyWeather(id) {
    const A = this.level.architect, L = this.level;
    delete L.night; delete L.storm; delete L.rain; delete L.wind; delete L.aurora;
    if (id === 'night') L.night = true;
    else if (id === 'cloudy') L.storm = { period: 1e9, warn: 0 };
    else if (id === 'wind') L.wind = { ...A.wind };
    this.arch.done = true;
    this.ev.push({ t: 'arch-ready', weather: id });
  }
  updateArchitect(dt, inp) {
    const A = this.level.architect, ar = this.arch;
    this.thrusting = false; this.w = 0; this.vx = 0; this.vy = 0;
    this.a += (0 - this.a) * Math.min(1, dt * 8);
    this.archPulse += dt;
    const kind = A.steps[ar.step];
    if (kind === 'weather') {
      if (inp.left && !ar.leftWas) ar.weather = (ar.weather + A.weathers.length - 1) % A.weathers.length;
      if (inp.right && !ar.rightWas) ar.weather = (ar.weather + 1) % A.weathers.length;
    } else {
      const step = A.snap || 2;
      if (inp.left && !ar.leftWas) ar.cursor = this.archSnap(Math.max(A.minX, ar.cursor - step));
      if (inp.right && !ar.rightWas) ar.cursor = this.archSnap(Math.min(A.maxX, ar.cursor + step));
    }
    ar.leftWas = !!inp.left; ar.rightWas = !!inp.right;
    if (inp.up && !ar.upWas) {
      if (kind === 'weather') {
        this.archApplyWeather(A.weathers[ar.weather].id);
      } else if (this.archValid(kind, ar.cursor)) {
        this.archCommit(kind, ar.cursor);
        this.ev.push({ t: 'arch-place', kind, x: ar.cursor });
        ar.step += 1;
        if (ar.step < A.steps.length && A.steps[ar.step] !== 'weather') {
          const bump = kind === 'ship' ? A.ship.w + 4 : kind === 'wall' ? A.wall.w + 4 : 4;
          ar.cursor = this.archSnap(Math.min(A.maxX, ar.cursor + bump));
        }
      } else {
        this.ev.push({ t: 'arch-invalid' });
      }
    }
    ar.upWas = !!inp.up;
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

// Distance from point (px, py) to the segment a-b (used for cannonball vs rocket: the rocket is a thin capsule along its axis, see `spine`).
function ptSegDist(px, py, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l)) : 0;
  return Math.hypot(px - (a[0] + dx * t), py - (a[1] + dy * t));
}

// Level 26: build one volley. A shot = { c: cannon, d: delay (s), e: barrel elevation (rad), v: muzzle speed }. We choose WHERE the ball should come down (`D` blocks from the muzzle)
// and the elevation, then work out the speed (v^2 sin(2e) / g = D). Seven different patterns; the next one is never the same as the last, and a volley whose overall "signature"
// is too close to the previous one is rerolled, so no two volleys in a row ever look alike.
const rr = (a, b) => a + Math.random() * (b - a);
function makeVolley(lastPat, lastSig, n, G) {
  const mk = (c, d, D, e) => ({ c: c % n, d, e, v: Math.max(12, Math.min(30, Math.sqrt(D * G / Math.sin(2 * e)))), D });
  const PAT = [
    () => { const D = rr(26, 56), base = rr(0.2, 0.32), st = rr(0.16, 0.24); return [0, 1, 2, 3].map((i) => mk(i, 0, D + rr(-2, 2), base + i * st)); },                          // fan: four arcs to the same spot, low to high
    () => { const D0 = rr(14, 24), st = rr(8, 13), e = rr(0.35, 0.6); return [0, 1, 2, 3].map((i) => mk(i, i * 0.32, D0 + i * st, e)); },                                         // ripple, impacts sweeping away from the ship
    () => { const D0 = rr(46, 58), st = rr(8, 13), e = rr(0.35, 0.6); return [0, 1, 2, 3].map((i) => mk(i, i * 0.32, D0 - i * st, e)); },                                        // ripple, impacts sweeping towards the ship
    () => [0, 1, 2].map((i) => mk(i + 1, i * 0.22, rr(12, 56), rr(0.95, 1.2))),                                                                                                   // high lobs
    () => [0, 1, 2].map((i) => mk(i, i * 0.4, rr(24, 34), rr(0.12, 0.2))),                                                                                                        // low flat skimmers over the islands
    () => { const D1 = rr(14, 30), D2 = D1 + rr(14, 26); return [mk(0, 0, D1, rr(0.3, 0.5)), mk(2, 0, D1 + rr(3, 6), rr(0.6, 0.8)), mk(1, 0.9, D2, rr(0.3, 0.5)), mk(3, 0.9, D2 + rr(3, 6), rr(0.6, 0.8))]; },   // double tap
    () => Array.from({ length: 5 }, (_, i) => mk(Math.floor(rr(0, n)), rr(0, 1.4), rr(12, 58), rr(0.18, 1.05))),                                                                  // chaos
  ];
  let pat, shots, sig;
  for (let tries = 0; tries < 30; tries++) {
    pat = Math.floor(Math.random() * PAT.length); if (pat === lastPat) continue;
    shots = PAT[pat](); sig = shots.reduce((a, s) => a + s.D + 20 * s.e, 0) / shots.length;
    if (Math.abs(sig - lastSig) >= 5) break;
  }
  shots.sort((a, b) => a.d - b.d);
  return { pat, sig, shots };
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
