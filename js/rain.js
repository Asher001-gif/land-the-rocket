// Level 33 (level.rain): the rainy window. A 2D canvas is laid over the game and draws what you would see on the glass:
//  - raindrops sliding down (stop-and-go, leaving a thin wet trail). Each big drop is a tiny UPSIDE-DOWN lens of the scene behind it (copied from the game canvas), which is what a real drop does,
//  - many small droplets that appear, sit there and slowly fade,
//  - faint rain streaks outside, a little condensation fog in the corners and a dark window frame with a sill.
// The game picture itself is also blurred a little with CSS (`body.rainy #c`, style.css), so raindrops and fog make you land "by feel".
export class RainWindow {
  constructor(canvas) {
    this.cv = canvas; this.ctx = canvas.getContext('2d'); this.on = false; this.t = 0;
    this.drops = []; this.dots = []; this.streaks = []; this.w = 1; this.h = 1; this.S = 1;
    this.resize();
  }

  setOn(on) {
    if (on === this.on) return;
    this.on = on; this.cv.classList.toggle('hidden', !on);
    if (on) this.seed(); else this.ctx.clearRect(0, 0, this.w, this.h);
  }

  resize() {                                   // the overlay is drawn at ~60% resolution (soft, and cheap)
    const q = 0.6; this.w = this.cv.width = Math.max(2, Math.round(innerWidth * q)); this.h = this.cv.height = Math.max(2, Math.round(innerHeight * q));
    if (this.on) this.seed();
  }

  seed() {
    const { w, h } = this, u = Math.min(w, h) / 360;     // unit that scales sizes with the screen
    this.u = u; this.drops = []; this.dots = []; this.streaks = [];
    for (let i = 0; i < 26; i++) this.drops.push(this.newDrop(Math.random() * h));
    for (let i = 0; i < 160; i++) this.dots.push(this.newDot(true));
    for (let i = 0; i < 70; i++) this.streaks.push({ x: Math.random() * w, y: Math.random() * h, l: (14 + Math.random() * 26) * u, v: (500 + Math.random() * 400) * u, a: 0.05 + Math.random() * 0.08 });
  }

  newDrop(y) {
    const u = this.u, r = (5 + Math.random() * 9) * u;
    return { x: Math.random() * this.w, y, r, vy: 0, wait: Math.random() * 3, run: 0, trail: [], sway: Math.random() * 6 };
  }
  newDot(anywhere) { const u = this.u; return { x: Math.random() * this.w, y: Math.random() * this.h, r: (1.2 + Math.random() * 2.4) * u, life: anywhere ? Math.random() * 12 : 0, max: 8 + Math.random() * 10 }; }

  update(dt) {
    if (!this.on || dt <= 0) return;
    const { w, h, u } = this; this.t += dt;
    for (let n = 0; n < this.drops.length; n++) {
      const d = this.drops[n];
      if (d.run > 0) {                                           // sliding: speeds up, wobbles a little, then stops again
        d.run -= dt; d.vy = Math.min(d.vy + 260 * u * dt, (70 + d.r * 7) * u);
        d.x += Math.sin(this.t * 2 + d.sway) * 6 * u * dt; d.y += d.vy * dt;
        d.trail.push([d.x, d.y]); if (d.trail.length > 28) d.trail.shift();
        if (d.run <= 0) d.vy = 0;
      } else {                                                   // sitting: waits, then slides again
        d.wait -= dt; d.vy = 0; if (d.trail.length) d.trail.shift();
        if (d.wait <= 0) { d.run = 0.6 + Math.random() * 1.6; d.wait = 1 + Math.random() * 4; }
      }
      if (d.y - d.r > h) this.drops[n] = this.newDrop(-d.r - Math.random() * 40 * u);   // off the bottom: a new drop forms at the top
    }
    for (let n = 0; n < this.dots.length; n++) { const q = this.dots[n]; q.life += dt; if (q.life > q.max) this.dots[n] = this.newDot(false); }
    for (const s of this.streaks) { s.y += s.v * dt; s.x -= s.v * 0.12 * dt; if (s.y > h) { s.y = -s.l; s.x = Math.random() * w + h * 0.1; } }
  }

  // Draw the overlay. `src` is the game's canvas, freshly rendered in this same frame (so the lens drops can copy from it).
  draw(src) {
    if (!this.on) return;
    const c = this.ctx, { w, h, u } = this, S = src.width / w;
    c.clearRect(0, 0, w, h);
    c.lineCap = 'round';
    for (const s of this.streaks) { c.strokeStyle = `rgba(220,232,255,${s.a})`; c.lineWidth = Math.max(1, u * 0.9); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + s.l * 0.12, s.y + s.l); c.stroke(); }
    for (const q of this.dots) {                                 // small droplets: a dark rim, a clear middle and a white glint
      const k = Math.min(1, q.life / 0.6, (q.max - q.life) / 2);
      c.globalAlpha = Math.max(0, k) * 0.9;
      c.fillStyle = 'rgba(20,30,48,0.35)'; c.beginPath(); c.arc(q.x, q.y + q.r * 0.2, q.r, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.65)'; c.beginPath(); c.arc(q.x - q.r * 0.3, q.y - q.r * 0.35, q.r * 0.3, 0, 7); c.fill();
    }
    c.globalAlpha = 1;
    for (const d of this.drops) {
      if (d.trail.length > 1) {                                  // the wet trail the drop leaves behind
        c.strokeStyle = 'rgba(210,225,245,0.16)'; c.lineWidth = d.r * 0.5; c.beginPath(); c.moveTo(d.trail[0][0], d.trail[0][1]);
        for (const [x, y] of d.trail) c.lineTo(x, y); c.stroke();
      }
      const r = d.r, hs = r * S * 1.9;                           // lens: the scene around the drop, upside down and squeezed into it
      c.save(); c.beginPath(); c.ellipse(d.x, d.y, r * 0.86, r, 0, 0, 7); c.clip();
      c.translate(d.x, d.y); c.scale(-1, -1);
      try { c.drawImage(src, d.x * S - hs, d.y * S - hs, hs * 2, hs * 2, -r, -r, r * 2, r * 2); } catch (e) { /* canvas not ready */ }
      c.restore();
      const g = c.createRadialGradient(d.x - r * 0.25, d.y - r * 0.3, r * 0.1, d.x, d.y, r);    // darker rim, soft shine
      g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(0.7, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(10,20,40,0.5)');
      c.fillStyle = g; c.beginPath(); c.ellipse(d.x, d.y, r * 0.86, r, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.arc(d.x - r * 0.3, d.y - r * 0.4, r * 0.18, 0, 7); c.fill();
    }
    // condensation in the corners, then the window frame and sill
    for (const [x, y] of [[0, h], [w, h], [0, 0], [w, 0]]) {
      const g = c.createRadialGradient(x, y, 0, x, y, Math.min(w, h) * 0.55); g.addColorStop(0, 'rgba(225,235,248,0.28)'); g.addColorStop(1, 'rgba(225,235,248,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    }
    const f = Math.max(6, u * 14), sill = f * 1.8;
    c.fillStyle = '#2b2118'; c.fillRect(0, 0, w, f); c.fillRect(0, 0, f, h); c.fillRect(w - f, 0, f, h); c.fillRect(0, h - sill, w, sill);
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(f, f, w - f * 2, 2); c.fillRect(f, f, 2, h - f - sill);    // bevel on the inside of the frame
    c.fillStyle = '#3d2f22'; c.fillRect(0, h - sill, w, f * 0.45);
  }
}
