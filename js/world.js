import * as THREE from '../vendor/three.module.js';
import { SHIP_MESH } from './shipmesh.js';

const C = {
  grass: [0x6cc04a, 0x62b643, 0x74c853], dirt: [0x8a5a35, 0x7f522f], sand: [0xe8d89a, 0xe2d08c],
  stone: [0x8e9aaf], pad: [0xff9f1c, 0xffc15a], white: [0xf5f5f5], black: [0x1b1b1f],
  plate: [0xf6f3ec, 0xeae6dc], plateRim: [0x4f86f7, 0x6a9cff], cakeTop: [0xff8fb8, 0xffffff], cream: [0xffe7b0, 0xf7d48a], choc: [0x6b3a24], pot: [0x3b404d, 0x454b59], potDark: [0x2a2d36], soup: [0xd9552b],
  trunk: [0x7a4e2b], blue: [0x2e6bff, 0x5aa2ff], leaf: [0x2f9e44, 0x37b24d], shallow: [0xe8d89a],
};

export function buildWorld(level) {
  const group = new THREE.Group();
  const W = level.width, K = level.halfDepth, blocks = [];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const add = (x, y, z, col) => blocks.push([x, y, z, col]);
  const { start: s, goal: g } = level;
  const moving = !!level.goalMoves, tw = level.twin;   // `twin` (level 20): a second start pad and a second goal block
  const kit = level.theme === 'kitchen';
  const night = !!level.night;       // night levels: start pad looks like plain grass; the black & white goal IS drawn (on the third island) but no beacon, so it only shows in the flame glow   // goal pad is a separate, slidable object on these levels

  for (let i = 0; i < W; i++) {
    const h = level.heights[i]; if (!h) continue;
    if (level.tall && level.tall[i]) {   // free-standing stone pillar: full height down to the seabed, only 3 blocks deep and BEHIND the flight plane so it never hides the rocket
      const tk = level.tallK || [-3, -1], onGoal = i >= g.x0 && i < g.x1;   // `tallK` = Z rows the pillar fills; a pillar can carry the goal (level 17)
      for (let k = tk[0]; k <= tk[1]; k++) for (let j = -2; j < h; j++) add(i + 0.5, j + 0.5, k, j === h - 1 ? (onGoal ? ((i + k) % 2 === 0 ? C.white[0] : C.black[0]) : C.pad[0]) : pick(C.stone));
      continue;
    }
    if (kit) {   // kitchen levels: ceramic plates (blue rim) standing on the tablecloth, and a layered cake (pink-and-white top) on the goal plate
      const cakeCol = level.cake && i >= level.cake.x0 && i < level.cake.x1, ph = cakeCol ? h - level.cake.h : h;
      for (let k = -K; k <= K; k++) {
        const onCake = cakeCol && Math.abs(k) <= 2, hh = onCake ? h : ph, edge = Math.abs(k) === K || level.heights[i - 1] === 0 || level.heights[i + 1] === 0 || level.heights[i - 1] === undefined;
        for (let j = 0; j < hh; j++) {
          const top = j === hh - 1; let col;
          if (onCake && j >= ph) col = top ? C.cakeTop[(i + k) % 2 === 0 ? 0 : 1] : (j === ph ? C.cream[(i + k) % 2 === 0 ? 0 : 1] : C.choc[0]);
          else if (top && !onCake && ((i >= s.x0 && i < s.x1) && Math.abs(k) <= 1)) col = (i + k) % 2 === 0 ? C.pad[0] : C.pad[1];
          else if (top && edge) col = pick(C.plateRim);
          else col = pick(C.plate);
          add(i + 0.5, j + 0.5, k, col);
        }
      }
      if (cakeCol && i === Math.floor((level.cake.x0 + level.cake.x1) / 2)) add(i + 0.5, h + 0.4, -2, 0xe02b3a);   // a cherry on top, at the back so it never gets in the way
      continue;
    }
    for (let k = -K; k <= K; k++) {
      const W2 = level.wall, inWall = W2 && i >= W2.x0 && i < W2.x1;
      if (inWall && Math.abs(k) > 1) { for (let j = Math.max(-2, W2.ground - 4); j < W2.ground; j++) add(i + 0.5, j + 0.5, k, j === W2.ground - 1 ? pick(C.grass) : pick(C.dirt)); continue; }   // island ground beside the wall
      for (let j = inWall ? -2 : Math.max(-2, h - 4); j <= h - 1; j++) {
        const top = j === h - 1; let col;
        if (inWall) col = top ? C.pad[0] : pick(C.stone);                    // wall: stone, gold edge under the hole
        else if (top) {
          if (!night && ((i >= s.x0 && i < s.x1) || (tw && i >= tw.start.x0 && i < tw.start.x1)) && Math.abs(k) <= 1) col = (i + k) % 2 === 0 ? C.pad[0] : C.pad[1];
          else if (level.fuelPads && level.fuelPads.some((p) => i >= p.x0 && i < p.x1) && Math.abs(k) <= 1) col = (i + k) % 2 === 0 ? C.blue[0] : C.blue[1];
          else if (!moving && ((i >= g.x0 && i < g.x1) || (tw && i >= tw.goal.x0 && i < tw.goal.x1)) && Math.abs(k) <= 2) col = (i + k) % 2 === 0 ? C.white[0] : C.black[0];
          else col = h <= 1 ? pick(C.sand) : pick(C.grass);
        } else col = h <= 1 || j < 0 ? pick(C.sand) : (j === h - 2 ? pick(C.dirt) : pick(C.stone.concat(C.dirt)));
        if (!top && j >= 0 && h > 1 && !inWall) col = pick(C.dirt);
        add(i + 0.5, j + 0.5, k, col);
      }
    }
  }
  // Tunnel levels: a slab of rock (3 blocks deep, so the open tunnel is visible from the front) with the corridor carved out.
  if (level.grid) {
    const G = level.grid, ROCK = [0x8e9aaf, 0x838fa6, 0x98a4b8], DARK = [0x6f7a90, 0x667186];
    for (let j = 0; j < G.h; j++) for (let i = 0; i < G.w; i++) {
      add(i + 0.5, j + 0.5, -2, pick(DARK));      // back wall of the whole block, so the carved corridor reads as a tunnel
      if (!G.solid(i, j)) continue;
      const exposed = !G.solid(i, j + 1) && j + 1 < G.h;
      for (let k = -1; k <= 1; k++) {
        let col;
        if (exposed && j + 1 === s.y && i >= s.x0 && i < s.x1) col = (i + k) % 2 === 0 ? C.pad[0] : C.pad[1];
        else if (exposed && j + 1 === g.y && i >= g.x0 && i < g.x1) col = (i + k) % 2 === 0 ? C.white[0] : C.black[0];
        else col = exposed ? pick(ROCK) : pick(ROCK.concat(DARK));
        add(i + 0.5, j + 0.5, k, col);
      }
    }
  }
  // Stone gate (levels with `ceil`): solid stone from the door's top edge up to `wallTop`, only 3 blocks deep so the
  // rocket stays visible. Open underneath = the door. A gold lintel row marks the door's top edge.
  if (level.ceil) {
    for (let i = 0; i < W; i++) {
      const c = level.ceil[i]; if (!c) continue;
      for (let k = (level.ceilK || [-1, 1])[0]; k <= (level.ceilK || [-1, 1])[1]; k++) for (let j = c; j < (level.wallTop || 36); j++) add(i + 0.5, j + 0.5, k, j === c ? C.pad[0] : pick(C.stone));
    }
  }
  // Slingshot ring (level.sling): a metal ring around the rocket's start position on a short pillar, with tick marks like a dial.
  if (level.sling) {
    const cx = (s.x0 + s.x1) / 2, base = level.heights[Math.floor(cx)], cy = base + level.sling.h, R = 2.1;
    const metal = new THREE.MeshLambertMaterial({ color: 0x9aa7bd }), gold = new THREE.MeshLambertMaterial({ color: 0xff9f1c });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.16, 8, 40), metal); ring.position.set(cx, cy, 0); ring.castShadow = true;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(R, 0.1, 8, 40), metal); ring2.position.set(cx, cy, -0.55);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.8, cy - R - base, 0.8), metal); pillar.position.set(cx, base + (cy - R - base) / 2, -0.3); pillar.castShadow = true;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.35, 1.6), gold); foot.position.set(cx, base + 0.17, -0.3);
    group.add(ring, ring2, pillar, foot);
    for (let n = 0; n < 12; n++) {
      const a = (n / 12) * Math.PI * 2, tick = new THREE.Mesh(new THREE.BoxGeometry(0.22, n % 3 === 0 ? 0.6 : 0.35, 0.3), gold);
      tick.position.set(cx + Math.sin(a) * (R + 0.35), cy + Math.cos(a) * (R + 0.35), 0); tick.rotation.z = -a; group.add(tick);
    }
  }
  // Pale shallows under the water around the island
  const land = (i, k) => i >= 0 && i < W && Math.abs(k) <= K && level.heights[i] > 0;
  for (let i = -2; i < W + 2; i++) for (let k = -K - 2; k <= K + 2; k++) {
    if (land(i, k)) continue;
    let near = false;
    for (let di = -1; di <= 1; di++) for (let dk = -1; dk <= 1; dk++) if (land(i + di, k + dk)) near = true;
    if (near) add(i + 0.5, -1.1, k, C.shallow[0]);
  }
  // Voxel trees (decoration). IMPORTANT: trees must NEVER block the player's view of the rocket,
  // so they are always forced onto the far side of the flight plane (behind the rocket, away from the camera).
  const far = level.camera.offset[2] >= 0 ? -1 : 1;
  for (const [tx, tk0] of level.trees || []) {
    const tk = far * Math.max(2, Math.abs(tk0));
    const base = level.heights[tx]; if (!base) continue;
    for (let t = 0; t < 3; t++) add(tx + 0.5, base + t + 0.5, tk, C.trunk[0]);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
      add(tx + 0.5 + dx, base + 3.5, tk + dz, pick(C.leaf));
      if (!dx || !dz) add(tx + 0.5 + dx, base + 4.5, tk + dz, pick(C.leaf));
    }
    add(tx + 0.5, base + 5.5, tk, pick(C.leaf));
  }

  // Kitchen: a pot of boiling water under each steam column, standing behind the flight plane (so it never hides the rocket).
  for (const S of level.steam || []) {
    for (let dx = -1; dx <= 1; dx++) for (let dz = -3; dz <= -1; dz++) for (let j = 0; j < 3; j++) {
      const hole = dx === 0 && dz === -2;
      if (j === 2 && hole) { add(S.cx + dx, S.base + j + 0.2, dz, C.soup[0]); continue; }   // the boiling water inside
      add(S.cx + dx, S.base + j + 0.5, dz, hole ? C.potDark[0] : pick(C.pot));
    }
    add(S.cx - 2, S.base + 1.5, -2, C.potDark[0]); add(S.cx + 2, S.base + 1.5, -2, C.potDark[0]);   // handles
  }

  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), blocks.length);
  const d = new THREE.Object3D(), col = new THREE.Color();
  blocks.forEach(([x, y, z, c], n) => {
    d.position.set(x, y, z); d.updateMatrix(); mesh.setMatrixAt(n, d.matrix);
    col.set(c); const v = 0.94 + rnd() * 0.1; col.multiplyScalar(v); mesh.setColorAt(n, col);
  });
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);

  // Moving island (level.mover): its own block mesh in a group that main.js slides left and right every frame (world.setMover).
  let moverGroup = null, moverMesh = null;
  if (level.mover) {
    const M = level.mover, mb = [], gl = g.x0 - M.bx, gr = g.x1 - M.bx, len = M.heights.length;
    for (let i = 0; i < len; i++) {
      const h = M.heights[i];
      for (let k = -K; k <= K; k++) for (let j = Math.max(-2, h - 4); j <= h - 1; j++) {
        const top = j === h - 1; let col;
        if (top) col = i >= gl && i < gr && Math.abs(k) <= 2 ? ((i + k) % 2 === 0 ? C.white[0] : C.black[0]) : (h <= 1 ? pick(C.sand) : pick(C.grass));
        else col = h <= 1 || j < 0 ? pick(C.sand) : (j === h - 2 ? pick(C.dirt) : pick(C.stone.concat(C.dirt)));
        if (!top && j >= 0 && h > 1) col = pick(C.dirt);
        mb.push([i + 0.5, j + 0.5, k, col]);
      }
    }
    const isLand = (i, k) => i >= 0 && i < len && Math.abs(k) <= K && M.heights[i] > 0;
    for (let i = -2; i < len + 2; i++) for (let k = -K - 2; k <= K + 2; k++) {
      if (isLand(i, k)) continue;
      let near = false;
      for (let di = -1; di <= 1; di++) for (let dk = -1; dk <= 1; dk++) if (isLand(i + di, k + dk)) near = true;
      if (near) mb.push([i + 0.5, -1.1, k, C.shallow[0]]);
    }
    moverMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), mb.length);
    const md = new THREE.Object3D(), mc = new THREE.Color();
    mb.forEach(([x, y, z, c], n) => { md.position.set(x, y, z); md.updateMatrix(); moverMesh.setMatrixAt(n, md.matrix); mc.set(c); mc.multiplyScalar(0.94 + rnd() * 0.1); moverMesh.setColorAt(n, mc); });
    moverMesh.castShadow = moverMesh.receiveShadow = true;
    moverGroup = new THREE.Group(); moverGroup.add(moverMesh); moverGroup.position.x = M.bx; group.add(moverGroup);
  }

  // Boat level (level.ship): the carrier mesh (js/shipmesh.js) in a group that main.js lifts up and down with the waves (world.setShip). The deck top sits
  // at the group's y = 0, so the black & white pad and the goal beam are children of the same group and ride along.
  let shipGroup = null, shipGeo = null, shipMat = null, padGeo = null, padMat2 = null;
  if (level.ship) {
    const S = level.ship, pal = [0x7c8798, 0x454b55, 0x8f3a34, 0xe8e8ec], m = SHIP_MESH, c3 = new THREE.Color();
    const pos = new Float32Array(m.t.length * 3), cl = new Float32Array(m.t.length * 3);
    m.t.forEach((vi, n) => {
      pos.set([m.v[vi * 3], m.v[vi * 3 + 1], m.v[vi * 3 + 2]], n * 3);
      c3.set(pal[m.c[Math.floor(n / 3)]]); cl.set([c3.r, c3.g, c3.b], n * 3);
    });
    shipGeo = new THREE.BufferGeometry();
    shipGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); shipGeo.setAttribute('color', new THREE.BufferAttribute(cl, 3));
    shipGeo.computeVertexNormals();                                   // non-indexed -> flat, low-poly shading
    shipMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const hull = new THREE.Mesh(shipGeo, shipMat); hull.castShadow = hull.receiveShadow = true;
    shipGroup = new THREE.Group(); shipGroup.add(hull);
    const gw2 = g.x1 - g.x0; padGeo = new THREE.BoxGeometry(1, 0.12, 1); padMat2 = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const pad = new THREE.InstancedMesh(padGeo, padMat2, gw2 * 3), pd = new THREE.Object3D(), pc = new THREE.Color(); let pn = 0;
    for (let i = 0; i < gw2; i++) for (let k = -1; k <= 1; k++) {
      pd.position.set(g.x0 - S.bx + i + 0.5, 0.06, k); pd.updateMatrix(); pad.setMatrixAt(pn, pd.matrix);
      pc.set((i + k) % 2 === 0 ? C.white[0] : C.black[0]); pad.setColorAt(pn++, pc);
    }
    pad.receiveShadow = true; shipGroup.add(pad);
    const bm = new THREE.Mesh(new THREE.BoxGeometry(gw2 - 0.4, level.beamH || 16, 3.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false }));
    bm.position.set((g.x0 + g.x1) / 2 - S.bx, (level.beamH || 16) / 2, 0); shipGroup.add(bm);
    shipGroup.position.set(S.bx, S.base, 0); group.add(shipGroup);
  }

  // Goal beacon: a soft light beam so the winning block is easy to spot. On `goalMoves` levels the beam and the
  // black & white pad live in their own group so the whole goal can slide to a new place.
  const gw = g.x1 - g.x0, goalY = g.y !== undefined ? g.y : level.heights[g.x0], beamH = level.beamH || 16;
  const goalGroup = new THREE.Group(); group.add(goalGroup);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(gw - 0.4, beamH, 3.6),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false }));
  beam.position.set((g.x0 + g.x1) / 2, goalY + beamH / 2, 0);
  if (moverGroup) {      // moving island: the beam rides on it too
    const M = level.mover; beam.position.set((g.x0 + g.x1) / 2 - M.bx, M.heights[Math.floor(g.x0 - M.bx)] + beamH / 2, 0); moverGroup.add(beam);
  } else if (!night && !level.ship) goalGroup.add(beam);
  if (moving) {
    const slab = new THREE.BoxGeometry(1, 0.12, 1), wm = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const pad = new THREE.InstancedMesh(slab, wm, gw * 5); let n = 0; const d2 = new THREE.Object3D(), c2 = new THREE.Color();
    for (let i = g.x0; i < g.x1; i++) for (let k = -2; k <= 2; k++) {
      d2.position.set(i + 0.5, goalY + 0.06, k); d2.updateMatrix(); pad.setMatrixAt(n, d2.matrix);
      c2.set((i + k) % 2 === 0 ? C.white[0] : C.black[0]); pad.setColorAt(n++, c2);
    }
    pad.receiveShadow = true; goalGroup.add(pad);
  }
  if (tw) {      // level 20: a beam over the second goal too (light green, to match the green-tinted second rocket)
    const h2 = level.heights[tw.goal.x0], b2 = new THREE.Mesh(new THREE.BoxGeometry(tw.goal.x1 - tw.goal.x0 - 0.4, beamH, 3.6),
      new THREE.MeshBasicMaterial({ color: 0x9dffb4, transparent: true, opacity: 0.16, depthWrite: false }));
    b2.position.set((tw.goal.x0 + tw.goal.x1) / 2, h2 + beamH / 2, 0); group.add(b2);
  }
  // Fuel pads (level.fuelPads): a soft blue beam over each blue pad so it is easy to spot from afar.
  for (const p of level.fuelPads || []) {
    const h = level.heights[p.x0], m = new THREE.Mesh(new THREE.BoxGeometry(p.x1 - p.x0 - 0.4, 6, 2.6),
      new THREE.MeshBasicMaterial({ color: 0x3d8bff, transparent: true, opacity: 0.16, depthWrite: false }));
    m.position.set((p.x0 + p.x1) / 2, h + 3, 0); group.add(m);
  }
  let goalCur = 0, goalTarget = 0, lastT = null;

  // Switch gate (level.gate): a tall slab that rises while the pad is pressed, plus the red/green pad itself.
  let gateGroup = null, padMat = null;
  if (level.gate) {
    const G = level.gate, base = level.heights[G.x0], h = G.top - base;
    gateGroup = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.BoxGeometry(G.x1 - G.x0, h, 3), new THREE.MeshLambertMaterial({ color: 0x8e9aaf }));
    wall.position.set((G.x0 + G.x1) / 2, base + h / 2, 0); wall.castShadow = wall.receiveShadow = true;
    const edge = new THREE.Mesh(new THREE.BoxGeometry(G.x1 - G.x0 + 0.2, 0.6, 3.2), new THREE.MeshLambertMaterial({ color: 0xff9f1c }));
    edge.position.set((G.x0 + G.x1) / 2, base + 0.3, 0);          // gold strip along the bottom edge
    gateGroup.add(wall, edge); group.add(gateGroup);
    padMat = new THREE.MeshLambertMaterial({ color: 0xe03a3a });
    const pad = new THREE.Mesh(new THREE.BoxGeometry(G.pad.x1 - G.pad.x0, 0.12, 3), padMat);
    pad.position.set((G.pad.x0 + G.pad.x1) / 2, base + 0.06, 0); pad.receiveShadow = true; group.add(pad);
  }

  // Direction arrow lying flat on the ground (level.arrow) pointing towards +X, i.e. towards the goal island.
  let arrowMat = null;
  if (level.arrow) {
    arrowMat = new THREE.MeshBasicMaterial({ color: 0xffd23f });
    const ay = level.heights[Math.floor(level.arrow.x)] + 0.07, cells = [];
    for (let dx = 0; dx < 5; dx++) cells.push([dx, 0]);                        // shaft
    for (let dz = -2; dz <= 2; dz++) cells.push([5, dz]);                      // head, widest part
    for (let dz = -1; dz <= 1; dz++) cells.push([6, dz]);
    cells.push([7, 0]);                                                        // tip
    const geo = new THREE.BoxGeometry(1, 0.14, 1);
    for (const [dx, dz] of cells) {
      const m = new THREE.Mesh(geo, arrowMat); m.position.set(level.arrow.x + dx, ay, level.arrow.z + dz); group.add(m);
    }
  }

  // Storm levels (level.storm): dark block clouds drifting around behind the flight plane (so they never hide the rocket). They light up
  // when lightning strikes (`setFlash`), and `strike(x)` draws a jagged bolt from the clouds down to the water near x.
  let stormGroup = null, cloudMat = null, cloudGeo = null, boltGroup = null, boltMat = null, boltT = 0, flashV = 0;
  const cloudList = [], cloudSpan = W + 140;
  if (level.storm) {
    stormGroup = new THREE.Group(); group.add(stormGroup);
    cloudMat = new THREE.MeshLambertMaterial({ color: 0x2b2f3a, emissive: 0x000000 }); cloudGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let c = 0; c < 20; c++) {
      const cloud = new THREE.Group(), parts = 5 + Math.floor(rnd() * 4);
      for (let p = 0; p < parts; p++) {
        const m = new THREE.Mesh(cloudGeo, cloudMat);
        m.scale.set(4 + rnd() * 6, 2 + rnd() * 2.2, 3 + rnd() * 4); m.position.set((p - parts / 2) * 3.6 + rnd() * 2, rnd() * 1.6, rnd() * 3);
        cloud.add(m);
      }
      cloud.position.set(-70 + rnd() * cloudSpan, 12 + rnd() * 9, -(7 + rnd() * 14));
      cloudList.push({ cloud, by: cloud.position.y, sp: (0.5 + rnd() * 1.3) * (rnd() < 0.35 ? -1 : 1), ph: rnd() * 6.28 });
      stormGroup.add(cloud);
    }
    boltMat = new THREE.MeshBasicMaterial({ color: 0xf2f6ff, transparent: true, opacity: 1, depthWrite: false, fog: false });
    boltGroup = new THREE.Group(); boltGroup.visible = false; group.add(boltGroup);
  }

  // Basketball hoop (level.hoop): backboard, pole, orange rim and a diamond-pattern net, all around the flight plane. The backboard and pole are BEHIND the rocket
  // (so they never hide it); the rim is a flat ring and the net hangs from it, narrowing towards the bottom - the same shape `Lander.hoopHit` uses for collisions.
  const hoopParts = [];
  if (level.hoop) {
    const P = level.hoop, gy = level.heights[Math.floor(P.cx)], std = (c) => { const m = new THREE.MeshLambertMaterial({ color: c }); hoopParts.push(m); return m; };
    const box = (w, h, d, x, y, z, c) => { const g = new THREE.BoxGeometry(w, h, d), m = new THREE.Mesh(g, std(c)); m.position.set(x, y, z); m.castShadow = true; hoopParts.push(g); group.add(m); return m; };
    const bz = -(P.r0 + 0.14) - 0.2;                                   // the backboard touches the back of the rim
    box(5.4, 3.3, 0.2, P.cx, P.rimY + 1.15, bz, 0xffffff);              // backboard
    const ry = P.rimY + 0.75;                                            // red target square + frame
    box(2.4, 0.12, 0.08, P.cx, ry + 0.75, bz + 0.12, 0xff3b2e); box(2.4, 0.12, 0.08, P.cx, ry - 0.45, bz + 0.12, 0xff3b2e);
    box(0.12, 1.32, 0.08, P.cx - 1.2, ry + 0.15, bz + 0.12, 0xff3b2e); box(0.12, 1.32, 0.08, P.cx + 1.2, ry + 0.15, bz + 0.12, 0xff3b2e);
    box(0.5, 0.14, 0.5, P.cx, P.rimY, bz + 0.3, 0xcfd3da);               // bracket joining rim and board
    box(0.5, P.rimY + 0.4 - gy, 0.5, P.cx, gy + (P.rimY + 0.4 - gy) / 2, bz - 0.5, 0x6b7280);   // pole, standing on the island behind the board
    box(1.6, 0.25, 1.6, P.cx, gy + 0.12, bz - 0.5, 0x4b5160);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(P.r0 + 0.14, 0.14, 8, 40), std(0xff5a1f)); rim.rotation.x = Math.PI / 2; rim.position.set(P.cx, P.rimY, 0); rim.castShadow = true;
    hoopParts.push(rim.geometry); group.add(rim);
    const N = 12, ROWS = 4, node = (r, i) => {                           // net node: row r (0 = rim), index i around the ring (odd rows are half a step round)
      const a = (i + (r % 2) * 0.5) * (Math.PI * 2 / N), u = r / ROWS, rad = P.r0 + 0.02 + (P.r1 - P.r0 - 0.02) * u;
      return new THREE.Vector3(P.cx + Math.cos(a) * rad, P.rimY - 0.05 - (P.depth - 0.05) * u, Math.sin(a) * rad);
    };
    const strand = new THREE.CylinderGeometry(0.035, 0.035, 1, 4), netMat = new THREE.MeshBasicMaterial({ color: 0xffffff }), net = new THREE.InstancedMesh(strand, netMat, N * ROWS * 2);
    hoopParts.push(strand, netMat);
    const dm = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(); let n = 0;
    const link = (a, b) => { const d = b.clone().sub(a), len = d.length(); q.setFromUnitVectors(up, d.normalize()); dm.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, len, 1)); net.setMatrixAt(n++, dm); };
    for (let r = 0; r < ROWS; r++) for (let i = 0; i < N; i++) {
      const a = node(r, i); link(a, node(r + 1, i)); link(a, node(r + 1, r % 2 === 0 ? (i + N - 1) % N : (i + 1) % N));
    }
    group.add(net);
  }

  // Steam puffs (level.steam): little white cubes rising out of each pot, growing then shrinking, always moving; their size breathes with the same pulse as the push.
  let steamMesh = null; const puffs = [];
  if (level.steam) {
    const PUFFS = 18;
    steamMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }), level.steam.length * PUFFS);
    level.steam.forEach((S, ci) => { for (let p = 0; p < PUFFS; p++) puffs.push({ S, ci, off: p / PUFFS, rx: rnd() * 2 - 1, rz: rnd() * 2 - 1, sp: 0.8 + rnd() * 0.4, spin: rnd() * 3 }); });
    group.add(steamMesh);
  }
  const sd = new THREE.Object3D();

  // Water: a lively low-poly inner sea plus a huge flat ocean to the horizon (kitchen levels: a gingham tablecloth instead, flat and opaque)
  let waterMat = new THREE.MeshLambertMaterial({ color: 0x2f86dc, flatShading: true, transparent: true, opacity: 0.86 }), clothTex = null;
  if (kit) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx2 = cv.getContext('2d');
    cx2.fillStyle = '#ffffff'; cx2.fillRect(0, 0, 64, 64); cx2.fillStyle = 'rgba(214,56,64,0.55)'; cx2.fillRect(0, 0, 64, 32); cx2.fillRect(0, 0, 32, 64);   // gingham check
    clothTex = new THREE.CanvasTexture(cv); clothTex.wrapS = clothTex.wrapT = THREE.RepeatWrapping; clothTex.repeat.set(40, 40); if (THREE.SRGBColorSpace) clothTex.colorSpace = THREE.SRGBColorSpace;
    waterMat = new THREE.MeshLambertMaterial({ map: clothTex });
  }
  const inner = new THREE.PlaneGeometry(240, 240, 80, 80); inner.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(inner, waterMat); sea.position.set(W / 2, 0, 0); sea.receiveShadow = true;
  const base = inner.attributes.position.array.slice();
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: kit ? 0xe9a9a3 : 0x2f86dc }));
  ocean.position.set(W / 2, -0.15, 0);
  group.add(sea, ocean);

  return {
    group,
    setGate(lift, pressed) { if (gateGroup) { gateGroup.position.y = lift; padMat.color.set(pressed ? 0x3ad05a : 0xe03a3a); } },
    setShip(y) { if (shipGroup) shipGroup.position.y = y; },          // boat level: lift the ship to the current wave height
    setSteam(t, kt) {      // kitchen levels: animate the steam puffs (t = wall clock, kt = the lander's steam clock for the pulse)
      if (!steamMesh) return;
      puffs.forEach((p, n) => {
        const S = p.S, u = (t * 0.3 * p.sp + p.off) % 1, y0 = S.base + 3, y1 = Math.min(S.top, 24), pulse = 0.55 + 0.45 * ((0.78 + 0.22 * Math.sin(kt * 1.7 + S.phase)) - 0.56) / 0.44;
        const sz = (0.5 + 1.7 * Math.sin(Math.PI * Math.min(1, u * 1.04))) * (0.65 + 0.35 * pulse);
        sd.position.set(S.cx + p.rx * S.w * 0.28 * (0.3 + u) + Math.sin(u * 7 + p.spin) * 0.25, y0 + u * (y1 - y0), Math.min(0.3, -1.9 + u * 2.2 + p.rz * 0.3));
        sd.rotation.set(u * 2 + p.spin, u * 3, 0); sd.scale.setScalar(Math.max(0.01, sz)); sd.updateMatrix(); steamMesh.setMatrixAt(n, sd.matrix);
      });
      steamMesh.instanceMatrix.needsUpdate = true;
    },
    setMover(off) { if (moverGroup) moverGroup.position.x = level.mover.bx + off; },   // moving-island levels
    setFlash(v) { flashV = v; if (cloudMat) cloudMat.emissive.setRGB(v * 0.75, v * 0.8, v * 0.95); },   // storm levels: clouds glow during a flash
    strike(x) {          // storm levels: a jagged white bolt from the clouds down to the sea, close to x, just behind the flight plane
      if (!boltGroup) return;
      while (boltGroup.children.length) { const m = boltGroup.children.pop(); m.geometry.dispose(); }
      let bx = x + (Math.random() * 2 - 1) * 7, y = 26;
      while (y > 0) {
        const seg = 2 + Math.random() * 2.5, nx = bx + (Math.random() * 2 - 1) * 2.2, len = Math.hypot(nx - bx, seg);
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, len, 0.34), boltMat);
        m.position.set((bx + nx) / 2, y - seg / 2, -2); m.rotation.z = Math.atan2(nx - bx, seg);
        boltGroup.add(m); bx = nx; y -= seg;
      }
      boltT = 0.55; boltGroup.visible = true; boltMat.opacity = 1;
    },
    moveGoal(to) { goalTarget = to.x0 - g.x0; },          // slide the goal to a new spot
    resetGoal() { goalCur = goalTarget = 0; goalGroup.position.x = 0; },
    update(t) {
      const dt = lastT === null ? 0 : Math.min(0.05, t - lastT); lastT = t;
      if (goalCur !== goalTarget) { goalCur += (goalTarget - goalCur) * Math.min(1, dt * 3.5); if (Math.abs(goalTarget - goalCur) < 0.01) goalCur = goalTarget; goalGroup.position.x = goalCur; }
      if (stormGroup) {
        for (const c of cloudList) {
          c.cloud.position.x += c.sp * dt;
          if (c.cloud.position.x > cloudSpan - 70) c.cloud.position.x = -70; else if (c.cloud.position.x < -70) c.cloud.position.x = cloudSpan - 70;
          c.cloud.position.y = c.by + Math.sin(t * 0.35 + c.ph) * 0.9;
        }
        if (boltT > 0) { boltT -= dt; boltMat.opacity = Math.max(0, Math.min(1, boltT / 0.3)); if (boltT <= 0) boltGroup.visible = false; }
      }
      if (arrowMat) arrowMat.color.setHSL(0.13, 1, 0.5 + 0.12 * Math.sin(t * 5));   // gentle pulse
      const p = inner.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) p[i + 1] = kit ? 0 : Math.sin(base[i] * 0.45 + t * 1.4) * 0.07 + Math.cos(base[i + 2] * 0.5 + t * 1.1) * 0.07;
      inner.attributes.position.needsUpdate = true;
    },
    dispose() { hoopParts.forEach((o) => o.dispose()); if (steamMesh) { steamMesh.geometry.dispose(); steamMesh.material.dispose(); } if (clothTex) clothTex.dispose(); if (shipGeo) { shipGeo.dispose(); shipMat.dispose(); padGeo.dispose(); padMat2.dispose(); } if (cloudMat) { cloudMat.dispose(); cloudGeo.dispose(); boltMat.dispose(); } if (moverMesh) { moverMesh.geometry.dispose(); moverMesh.material.dispose(); } mesh.geometry.dispose(); mesh.material.dispose(); inner.dispose(); waterMat.dispose(); },
  };
}
