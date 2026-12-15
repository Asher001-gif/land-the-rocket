/* Sound effects (Web Audio).
 *  - Rocket thrust: plays the whole clip from the start (the first ~1s is the engine "ignition").
 *    If the player keeps thrusting past the end of the clip, it keeps going by looping from the 1-second mark
 *    (skipping the ignition part). The next segment is started a little BEFORE the current one ends and the
 *    two overlap with an equal-power cross-fade, so the loop transition is smooth (no gap, no click).
 *  - Explosion: one-shot on crash.
 * Browsers only allow audio after a user gesture, so the context is unlocked on the first key press / tap. */

const THRUST_URL = 'assets/audio/thrust.mp3';
const EXPLOSION_URL = 'assets/audio/explosion.mp3';
const LOOP_START = 1.0;      // seconds: where the loop restarts (skips the starting part)
const XFADE = 0.45;          // seconds of overlap between consecutive segments
const THRUST_VOL = 0.6, EXPLOSION_VOL = 0.9;

export class Sfx {
  constructor() {
    this.ctx = null; this.buf = {}; this.raw = {};
    this.want = false;       // should the thrust sound be playing right now?
    this.thrust = null;      // active thrust playback { master, segs: [{src, gain, start, end}], nextStart }
    this._fetch('thrust', THRUST_URL); this._fetch('explosion', EXPLOSION_URL);
    const unlock = () => this.unlock();
    for (const ev of ['pointerdown', 'keydown', 'touchend']) addEventListener(ev, unlock, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) this.ctx.suspend(); else this.ctx.resume();
    });
  }

  _fetch(name, url) {   // download now (no gesture needed); decode once the context exists
    this.raw[name] = fetch(url).then((r) => r.arrayBuffer()).catch(() => null);
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      for (const name of Object.keys(this.raw)) {
        this.raw[name].then((ab) => ab && new Promise((res, rej) => this.ctx.decodeAudioData(ab, res, rej)))
          .then((b) => { if (b) this.buf[name] = b; }).catch(() => { /* sound just stays off */ });
      }
    }
    if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume();
    if (this.rainWant && !this.rain) this._startRain();
  }

  /* Call every frame with whether the engine is firing. */
  setThrust(on) {
    this.want = on;
    if (!this.ctx || !this.buf.thrust) return;
    if (on && !this.thrust) this._startThrust();
    else if (!on && this.thrust) this._stopThrust();
    else if (on && this.thrust) this._keepScheduled();
  }

  _segment(t, offset, fadeIn) {
    const ctx = this.ctx, b = this.buf.thrust, T = this.thrust;
    const src = ctx.createBufferSource(), gain = ctx.createGain();
    src.buffer = b; src.connect(gain); gain.connect(T.master);
    const dur = b.duration - offset, seg = { src, gain, start: t, end: t + dur };
    if (fadeIn) {   // equal-power fade in over XFADE
      const c = new Float32Array(32).map((_, i) => Math.sin((i / 31) * Math.PI / 2));
      gain.gain.setValueAtTime(0, t); gain.gain.setValueCurveAtTime(c, t, XFADE);
    }
    src.start(t, offset);
    T.segs.push(seg);
    return seg;
  }

  _fadeOutSeg(seg) {   // equal-power fade out over the last XFADE of the segment
    const c = new Float32Array(32).map((_, i) => Math.cos((i / 31) * Math.PI / 2));
    seg.gain.gain.setValueCurveAtTime(c, seg.end - XFADE, XFADE);
  }

  _startThrust() {
    const ctx = this.ctx, now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0, now); master.gain.linearRampToValueAtTime(THRUST_VOL, now + 0.02);
    master.connect(ctx.destination);
    this.thrust = { master, segs: [] };
    const first = this._segment(now + 0.005, 0, false);    // whole clip, including the start
    this._queueNext(first);    // second segment is already lined up; _keepScheduled adds more as each one starts
  }

  _queueNext(prev) {   // next segment begins XFADE before `prev` ends, from the loop point
    const t = prev.end - XFADE;
    this._fadeOutSeg(prev);
    return this._segment(t, LOOP_START, true);
  }

  _keepScheduled() {   // once the newest segment has started playing, line up the one after it
    const T = this.thrust, now = this.ctx.currentTime;
    T.segs = T.segs.filter((s) => s.end > now);
    const last = T.segs[T.segs.length - 1];
    if (last && last.start <= now) this._queueNext(last);
  }

  _stopThrust() {
    const T = this.thrust, ctx = this.ctx, now = ctx.currentTime;
    this.thrust = null;
    T.master.gain.cancelScheduledValues(now);
    T.master.gain.setValueAtTime(T.master.gain.value, now);
    T.master.gain.linearRampToValueAtTime(0, now + 0.12);
    for (const s of T.segs) { try { s.src.stop(now + 0.15); } catch (e) { /* not started yet */ } }
    setTimeout(() => { try { T.master.disconnect(); } catch (e) { /* ignore */ } }, 300);
  }

  // Rain (level 33), synthesized: a soft, steady hiss of filtered noise (the rain on the glass) plus a slower, quieter layer that swells gently, so it never sounds like a machine.
  // `setRain(true)` starts a seamless loop (fades in), `setRain(false)` fades it out; safe to call every frame. Nothing plays until the browser has unlocked audio.
  _noise() {
    const ctx = this.ctx;
    if (!this.noise) {
      const n = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 4), ctx.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = n;
    }
    return this.noise;
  }
  setRain(on) {
    this.rainWant = on;
    if (!this.ctx) return;
    if (on && !this.rain) this._startRain(); else if (!on && this.rain) this._stopRain();
  }
  _startRain() {
    const ctx = this.ctx, t = ctx.currentTime, master = ctx.createGain(), parts = [];
    master.gain.setValueAtTime(0.0001, t); master.gain.linearRampToValueAtTime(0.5, t + 1.5); master.connect(ctx.destination);
    const layer = (hp, lp, vol) => {
      const src = ctx.createBufferSource(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = this._noise(); src.loop = true; a.type = 'highpass'; a.frequency.value = hp; b.type = 'lowpass'; b.frequency.value = lp; g.gain.value = vol;
      src.connect(a); a.connect(b); b.connect(g); g.connect(master); src.start(t, Math.random() * 3); parts.push(src); return g;
    };
    layer(900, 6500, 0.16);                                   // the steady patter
    const swell = layer(300, 2200, 0.1), lfo = ctx.createOscillator(), lg = ctx.createGain();   // a softer, lower layer that breathes slowly
    lfo.frequency.value = 0.17; lg.gain.value = 0.05; lfo.connect(lg); lg.connect(swell.gain); lfo.start(t); parts.push(lfo);
    this.rain = { master, parts };
  }
  _stopRain() {
    const R = this.rain, ctx = this.ctx, t = ctx.currentTime; this.rain = null;
    R.master.gain.cancelScheduledValues(t); R.master.gain.setValueAtTime(R.master.gain.value, t); R.master.gain.linearRampToValueAtTime(0.0001, t + 0.6);
    for (const p of R.parts) { try { p.stop(t + 0.7); } catch (e) { /* ignore */ } }
    setTimeout(() => { try { R.master.disconnect(); } catch (e) { /* ignore */ } }, 900);
  }

  // Thunder (storm levels), synthesized so no extra audio file is needed: a sharp crack, then a deep rumble that rolls away.
  thunder() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!this.noise) {
      const n = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 4), ctx.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = n;
    }
    const layer = (type, f0, f1, vol, attack, dur, delay) => {
      const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain(), st = t + delay;
      src.buffer = this.noise; flt.type = type;
      flt.frequency.setValueAtTime(f0, st); flt.frequency.exponentialRampToValueAtTime(f1, st + dur);
      g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + attack); g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
      src.connect(flt); flt.connect(g); g.connect(ctx.destination);
      src.start(st, Math.random() * 0.5); src.stop(st + dur + 0.1);
    };
    layer('highpass', 3000, 500, 0.8, 0.004, 0.4, 0);        // the crack
    layer('lowpass', 1100, 70, 1.0, 0.04, 2.8, 0.06);        // main rumble
    layer('lowpass', 420, 45, 0.85, 0.45, 2.6, 0.55);        // the roll that follows
  }

  // Cannon shot (pirate levels), synthesized: a deep thump (a sine dropping in pitch) plus a short burst of low-passed noise.
  boom() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    if (!this.noise) {
      const n = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 4), ctx.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = n;
    }
    const o = ctx.createOscillator(), og = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.28);
    og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.9, t + 0.01); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.connect(og); og.connect(ctx.destination); o.start(t); o.stop(t + 0.4);
    const src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = this.noise; flt.type = 'lowpass'; flt.frequency.setValueAtTime(1600, t); flt.frequency.exponentialRampToValueAtTime(120, t + 0.4);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.7, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(flt); flt.connect(g); g.connect(ctx.destination); src.start(t, Math.random() * 0.5); src.stop(t + 0.5);
  }

  // Coin pickup (level 29), synthesized: two quick square-wave blips, the second a fifth higher (the classic arcade 'ding').
  coin() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [[988, 0], [1319, 0.07]].forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(f, t + d);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.16, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + (d ? 0.22 : 0.08));
      o.connect(g); g.connect(ctx.destination); o.start(t + d); o.stop(t + d + 0.25);
    });
  }

  // Raid alarm (level 27): two short rising beeps when the pirate ship shows up.
  alarm() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * 0.22;
      o.type = 'square'; o.frequency.setValueAtTime(i % 2 ? 520 : 740, st);
      g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.18, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.18);
      o.connect(g); g.connect(ctx.destination); o.start(st); o.stop(st + 0.2);
    }
  }

  explode() {
    if (!this.ctx || !this.buf.explosion) return;
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain();
    src.buffer = this.buf.explosion; g.gain.value = EXPLOSION_VOL;
    src.connect(g); g.connect(this.ctx.destination); src.start();
  }
}
