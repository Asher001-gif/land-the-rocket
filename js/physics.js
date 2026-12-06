// 2D lander physics on the X/Y plane (gameplay is strictly side-scrolling).
export const FOOT = [[-0.66, -1.26], [0.66, -1.26]];
const BODY = [[0, 1.36], [-0.3, 0.8], [0.3, 0.8], [-0.3, -0.4], [0.3, -0.4]];
export const FOOT_Y = 1.26;

export const GRAVITY = 9;
export const THRUST = 17;
export const TURN_SPEED = 2.3;           // rad/s
export const SAFE_VY = 15, SAFE_VX = 6, SAFE_ANGLE = 0.35;

const norm = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };

export class Lander {
  constructor(level) { this.level = level; this.reset(); }

  H(x) { const i = Math.floor(x); return i < 0 || i >= this.level.width ? 0 : this.level.heights[i]; }

  // Bottom of the solid stone overhead at column x (0 = nothing overhead). Used by levels with a gate/door.
  C(x) { const i = Math.floor(x), c = this.level.ceil; return !c || i < 0 || i >= this.level.width ? 0 : c[i]; }

  reset() {
    const L = this.level;
    this.x = (L.start.x0 + L.start.x1) / 2;
    this.y = this.H(this.x) + FOOT_Y;
    this.vx = 0; this.vy = 0; this.a = 0; this.w = 0;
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
    if (this.state === 'crashed') return;
    if (this.state === 'toppling') return this.topple(dt);
    if (this.state === 'won') { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.thrusting = false; return; }

    this.thrusting = !!inp.up;
    if (this.grounded()) {
      if (inp.up) { this.state = 'flying'; this.vy = 0.5; }
      else { this.a += (0 - norm(this.a)) * Math.min(1, dt * 10); this.w = 0; return; }
    }
    this.time += dt;

    const n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n;
    for (let s = 0; s < n && this.state === 'flying'; s++) this.sub(h, inp);

    this.checkBounds();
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
    const target = ((inp.right ? 1 : 0) - (inp.left ? 1 : 0)) * TURN_SPEED;
    this.w += (target - this.w) * Math.min(1, h * 10);
    this.a += this.w * h;

    const t = inp.up ? THRUST : 0;
    this.vx += Math.sin(this.a) * t * h;
    this.vy += (Math.cos(this.a) * t - GRAVITY) * h;
    const damp = 1 - 0.08 * h; this.vx *= damp; this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy); if (sp > 22) { this.vx *= 22 / sp; this.vy *= 22 / sp; }
    this.x += this.vx * h; this.y += this.vy * h;

    this.collide(px, py, pa);
  }

  collide(px, py, pa) {
    const feet = this.pts(FOOT, this.x, this.y, this.a), pfeet = this.pts(FOOT, px, py, pa);
    let touch = false;
    for (let i = 0; i < 2; i++) {
      const [fx, fy] = feet[i], h = this.H(fx);
      { const c = this.C(fx); if (c && fy > c) return this.doCrash('Crashed into the stone gate! Use the low door.'); }
      if (h === 0) { if (fy < 0) return this.doCrash('Splashdown! The rocket fell into the water.', true); continue; }
      if (fy < h) {
        if (pfeet[i][1] >= h - 0.001) touch = true;                 // came down onto the top of a block
        else if (Math.abs(this.vx) > 2.5) return this.doCrash('Crashed into the side of a block.');
        else { this.x = px; this.vx = 0; }                          // gentle bump against a wall
      }
    }
    for (const [bx, by] of this.pts(BODY, this.x, this.y, this.a)) {
      const h = this.H(bx);
      { const c = this.C(bx); if (c && by > c) return this.doCrash('Crashed into the stone gate! Use the low door.'); }
      if (h === 0) { if (by < 0) return this.doCrash('Splashdown! The rocket fell into the water.', true); continue; }
      if (by < h) return this.doCrash('The rocket body hit the ground. Land on the engine fins!');
    }
    if (touch) this.touchdown();
  }

  touchdown() {
    const ang = this.angle();
    if (this.vy <= -SAFE_VY || Math.abs(this.vx) >= SAFE_VX) return this.doCrash('Too fast! Slow down before touchdown.');
    // Leaning too far, or only one fin on the ground: the rocket loses balance and tips over.
    if (Math.abs(ang) >= SAFE_ANGLE) return this.startTopple(ang > 0 ? 1 : -1);
    const hl = this.H(this.x - 0.66), hr = this.H(this.x + 0.66);
    if (hl !== hr || hl === 0) return this.startTopple(hl > hr ? -1 : 1, hl > hr ? 0 : 1);
    this.y = hl + FOOT_Y; this.vx = 0; this.vy = 0; this.w = 0;
    this.state = 'landed';
    const g = this.level.goal;
    if (this.x - 0.66 >= g.x0 - 0.05 && this.x + 0.66 <= g.x1 + 0.05 && hl === this.H(g.x0)) this.state = 'won';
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
    this.state = 'crashed';
    this.crash = { reason, water, x: this.x, y: Math.max(this.y, water ? 0 : this.y), vx: this.vx, vy: this.vy };
  }
}
