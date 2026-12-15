import * as THREE from '../vendor/three.module.js';
import { SHIP_MESH } from './shipmesh.js';

const C = {
  grass: [0x6cc04a, 0x62b643, 0x74c853], dirt: [0x8a5a35, 0x7f522f], sand: [0xe8d89a, 0xe2d08c],
  stone: [0x8e9aaf], pad: [0xff9f1c, 0xffc15a], white: [0xf5f5f5], black: [0x1b1b1f],
  plate: [0xf6f3ec, 0xeae6dc], plateRim: [0x4f86f7, 0x6a9cff], cakeTop: [0xff8fb8, 0xffffff], cream: [0xffe7b0, 0xf7d48a], choc: [0x6b3a24], pot: [0x3b404d, 0x454b59], potDark: [0x2a2d36], soup: [0xd9552b],
  conc: [0x6b7a5a, 0x5f6e50, 0x748363], roof: [0x4f5a44, 0x56624a], parapet: [0x3d4634],
  trunk: [0x7a4e2b], blue: [0x2e6bff, 0x5aa2ff], leaf: [0x2f9e44, 0x37b24d], shallow: [0xe8d89a],
};

export function buildWorld(level) {
  const group = new THREE.Group();
  const W = level.width, K = level.halfDepth, blocks = [];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const add = (x, y, z, col) => blocks.push([x, y, z, col]);
  const { start: s, goal: g } = level;
  const moving = !!level.goalMoves || !!level.runner, tw = level.twin;   // `twin` (level 20): a second start pad and a second goal block
  const kit = level.theme === 'kitchen';
  const aurora = !!level.aurora;     // level 32: starry sky with northern lights; the islands, the sea and everything glow softly (emissive colour cycles green/purple in `update`)
  const night = !!level.night;       // night levels: start pad looks like plain grass; the black & white goal IS drawn (on the third island) but no beacon, so it only shows in the flame glow   // goal pad is a separate, slidable object on these levels

  // Simon Says platforms (level 28): green / yellow checker pads flush with the ground, 5 rows deep.
  const SIMON_COL = { green: [0x2ecc40, 0x3bd650], yellow: [0xffd23f, 0xffe066] };
  const simonPlat = (i, k) => { if (!level.simon || Math.abs(k) > 2) return null; const q = level.simon.platforms.find((p) => i >= p.x0 && i < p.x1); return q ? SIMON_COL[q.id][(i + k) % 2 === 0 ? 0 : 1] : null; };

  for (let i = 0; i < W; i++) {
    const h = level.heights[i]; if (!h) continue;
    if (level.tall && level.tall[i]) {   // free-standing stone pillar: full height down to the seabed, only 3 blocks deep and BEHIND the flight plane so it never hides the rocket
      const tk = level.tallK || [-3, -1], onGoal = i >= g.x0 && i < g.x1;   // `tallK` = Z rows the pillar fills; a pillar can carry the goal (level 17)
      for (let k = tk[0]; k <= tk[1]; k++) for (let j = -2; j < h; j++) add(i + 0.5, j + 0.5, k, j === h - 1 ? (onGoal ? ((i + k) % 2 === 0 ? C.white[0] : C.black[0]) : C.pad[0]) : pick(C.stone));
      continue;
    }
    if (kit) {   // kitchen levels: ceramic plates (blue rim) standing on the tablecloth, and a layered cake (pink-and-white top) on the goal plate
      const cakeCol = level.cake && i >= level.cake.x0 && i < level.cake.x1, tb = level.toast && i >= level.toast.x0 && i < level.toast.x1, ph = cakeCol ? h - level.cake.h : (tb ? h - level.toast.thick : h);   // tb: under the slice of bread (level 30), which is drawn separately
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
    if (level.bunker && i >= level.bunker.x0 && i < level.bunker.x1) {   // level 27: the military bunker (the base): olive concrete, dark door and slits on the front, flat roof with a low parapet
      const B = level.bunker;
      for (let k = -K; k <= K; k++) for (let j = -2; j <= h - 1; j++) {
        const top = j === h - 1; let col;
        if (j < B.base) col = j < 0 ? pick(C.sand) : pick(C.dirt);
        else if (top) col = (i >= s.x0 && i < s.x1) && Math.abs(k) <= 1 ? ((i + k) % 2 === 0 ? C.pad[0] : C.pad[1]) : (Math.abs(k) === K || i === B.x0 || i === B.x1 - 1 ? pick(C.parapet) : pick(C.roof));
        else if (k === K && i >= B.door && i < B.door + 2 && j < B.base + 2) col = C.black[0];                                  // the door
        else if (k === K && j === B.base + 1 && (i === B.x0 + 1 || i === B.x1 - 2)) col = 0x2a2f3a;                              // narrow windows
        else col = pick(C.conc);
        add(i + 0.5, j + 0.5, k, col);
      }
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
          else if (simonPlat(i, k) !== null) col = simonPlat(i, k);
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

  // Level 27: a radio mast with a red lamp and a little flag on the bunker roof, behind the flight plane so it never hides the rocket.
  if (level.bunker) {
    const B = level.bunker, top = level.heights[B.x0], ax = B.x1 - 0.5;
    for (let t = 0; t < 4; t++) add(ax, top + t + 0.5, -3, 0x9aa3ad);
    add(ax, top + 4.5, -3, 0xff3b2e);
    for (let dx = 1; dx <= 2; dx++) for (let dy = 0; dy < 2; dy++) add(ax - dx, top + 2.5 + dy, -3, dy ? 0xf5f5f5 : 0x6b7a5a);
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

  const blockMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), blockMat, blocks.length);
  const d = new THREE.Object3D(), col = new THREE.Color();
  blocks.forEach(([x, y, z, c], n) => {
    d.position.set(x, y, z); d.updateMatrix(); mesh.setMatrixAt(n, d.matrix);
    col.set(c); const v = 0.94 + rnd() * 0.1; col.multiplyScalar(v); mesh.setColorAt(n, col);
  });
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);

  // Level 30: the slice of bread. Cells are 1 block (`thick` layers, rounded corners, darker crust around the edge); each column's colour follows its toast level (cream -> golden -> brown -> black), see `setToast`.
  // The slice drops onto the plate when the level (re)starts and bounces once. It sits exactly on top of the solid columns `level.toast.x0..x1` (the plate under it is one block lower).
  let toastGroup = null, toastMesh = null, toastCells = [], toastGeo = null, toastMat = null, toastT0 = null, toastKey = '';
  const TOAST_STOPS = [[0, 0xf7d98a, 0xa8642a], [0.3, 0xe6b54e, 0x8f511f], [0.6, 0xbf7a2c, 0x70401a], [0.85, 0x6e4018, 0x432610], [1, 0x16100a, 0x16100a]];   // [toast level, crumb colour, crust colour]
  const toastColor = (h, crust, out) => {
    const k = crust ? 2 : 1; h = Math.max(0, Math.min(1, h));
    let a = TOAST_STOPS[0], b = TOAST_STOPS[1];
    for (let n = 1; n < TOAST_STOPS.length; n++) if (h <= TOAST_STOPS[n][0]) { a = TOAST_STOPS[n - 1]; b = TOAST_STOPS[n]; break; }
    return out.setHex(a[k]).lerp(new THREE.Color(b[k]), (h - a[0]) / (b[0] - a[0] || 1));
  };
  if (level.toast) {
    const T = level.toast, n = T.x1 - T.x0;
    for (let j = 0; j < T.thick; j++) for (let i = 0; i < n; i++) for (let k = -2; k <= 2; k++) {
      if ((i === 0 || i === n - 1) && Math.abs(k) === 2) continue;           // rounded corners
      toastCells.push({ i, k, j, crust: i === 0 || i === n - 1 || Math.abs(k) === 2 });
    }
    toastGeo = new THREE.BoxGeometry(1, 1, 1); toastMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    toastMesh = new THREE.InstancedMesh(toastGeo, toastMat, toastCells.length); toastMesh.castShadow = toastMesh.receiveShadow = true;
    const td = new THREE.Object3D(), tc = new THREE.Color();
    toastCells.forEach((c, q) => { td.position.set(T.x0 + c.i + 0.5, T.top - T.thick + c.j + 0.5, c.k); td.updateMatrix(); toastMesh.setMatrixAt(q, td.matrix); toastMesh.setColorAt(q, toastColor(0, c.crust, tc)); });
    toastGroup = new THREE.Group(); toastGroup.add(toastMesh); toastGroup.position.y = 30; group.add(toastGroup);
  }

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

  // Pirate ship (levels 26 and 27, `level.pirate`): the carrier mesh again, in wooden colours, with a cannon for every `cannons[]` entry (the barrels pivot: `setPirate` swings them to the
  // elevations in `aim`), a mast and a Jolly Roger. `setPirate(x, show, sunk, aim)` places it every frame (level 27: hidden until the raid starts, sinks when you ram it).
  // `setBalls(list)` draws the cannonballs.
  let pirate = null, barrels = [], flag = null, flagTex = null, pGeo = [], pMat = [], ballMesh = null, sinkT = 0, pSunk = false;
  if (level.pirate) {
    const P = level.pirate, pal = [0x6b4423, 0x9a7040, 0x3f2814, 0x7a5430], m = SHIP_MESH, c3 = new THREE.Color();
    const pos = new Float32Array(m.t.length * 3), cl = new Float32Array(m.t.length * 3);
    m.t.forEach((vi, n) => {
      pos.set([m.v[vi * 3], m.v[vi * 3 + 1], m.v[vi * 3 + 2]], n * 3);
      c3.set(pal[m.c[Math.floor(n / 3)]]); cl.set([c3.r, c3.g, c3.b], n * 3);
    });
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); hg.setAttribute('color', new THREE.BufferAttribute(cl, 3)); hg.computeVertexNormals();
    const hm = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }); pGeo.push(hg); pMat.push(hm);
    const hull = new THREE.Mesh(hg, hm); hull.castShadow = hull.receiveShadow = true;
    pirate = new THREE.Group(); pirate.add(hull);
    const mk = (w, h, d, col) => { const gg = new THREE.BoxGeometry(w, h, d), mm = new THREE.MeshLambertMaterial({ color: col }); pGeo.push(gg); pMat.push(mm); const me = new THREE.Mesh(gg, mm); me.castShadow = true; return me; };
    for (const c of P.cannons) {
      const car = mk(1.0, 0.5, 1.0, 0x4a2f1a); car.position.set(c.x + 0.1, 0.25, 0); pirate.add(car);
      const pv = new THREE.Group(); pv.position.set(c.x, 0.5, 0);                                   // the barrel points towards -X (the islands) and pivots here
      const bar = mk(1.5, 0.46, 0.46, 0x2b2e36); bar.position.set(-0.75, 0, 0);
      const lip = mk(0.28, 0.64, 0.64, 0x1a1c22); lip.position.set(-1.4, 0, 0);
      pv.add(bar, lip); pirate.add(pv); barrels.push(pv);
    }
    const mast = mk(0.28, 5.2, 0.28, 0x3b2a1a); mast.position.set(11.4, 4.0, 0); pirate.add(mast);
    const fc = document.createElement('canvas'); fc.width = 96; fc.height = 60; const f = fc.getContext('2d');
    f.fillStyle = '#111'; f.fillRect(0, 0, 96, 60);
    f.strokeStyle = '#f2f2f2'; f.lineWidth = 6; f.lineCap = 'round'; f.beginPath(); f.moveTo(18, 10); f.lineTo(78, 52); f.moveTo(78, 10); f.lineTo(18, 52); f.stroke();   // crossbones
    f.fillStyle = '#f2f2f2'; f.beginPath(); f.arc(48, 25, 15, 0, Math.PI * 2); f.fill(); f.fillRect(39, 34, 18, 11);                                                            // skull
    f.fillStyle = '#111'; f.beginPath(); f.arc(42, 25, 4.5, 0, Math.PI * 2); f.arc(54, 25, 4.5, 0, Math.PI * 2); f.fill(); f.fillRect(47, 31, 2, 5);
    flagTex = new THREE.CanvasTexture(fc); if (THREE.SRGBColorSpace) flagTex.colorSpace = THREE.SRGBColorSpace;
    flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.9), new THREE.MeshBasicMaterial({ map: flagTex, side: THREE.DoubleSide })); flag.position.set(13.05, 5.6, 0); pirate.add(flag);
    pirate.position.set(P.bx, P.y, 0); pirate.visible = !level.raid; group.add(pirate);
    const bg = new THREE.SphereGeometry(0.42, 10, 8), bm = new THREE.MeshLambertMaterial({ color: 0x23262e }); pGeo.push(bg); pMat.push(bm);
    ballMesh = new THREE.InstancedMesh(bg, bm, 40); ballMesh.count = 0; ballMesh.frustumCulled = false; ballMesh.castShadow = true; group.add(ballMesh);
  }
  const bd = new THREE.Object3D();

  // Simon Says screen (level 28): a big black screen on two posts at the BACK of the island (behind the flight plane, so nothing blocks the view), drawn from a canvas.
  let screenCtx = null, screenTex = null, screenV = -1, screenGeo = [], screenMat = [];
  const SW = 512, SH = 256;
  const drawThumb = (c, cx, cy, size, color, down) => {
    c.save(); c.translate(cx, cy); if (down) c.rotate(Math.PI); c.scale(size / 100, size / 100); c.translate(-50, -50);
    c.fillStyle = color; c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 3; c.lineJoin = 'round';
    const rb = (x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); c.fill(); c.stroke(); };
    rb(2, 46, 20, 50, 4); rb(28, 42, 66, 54, 12); rb(30, 6, 22, 46, 10);       // cuff, fist, thumb
    c.beginPath(); for (let n = 1; n < 4; n++) { c.moveTo(70, 42 + n * 13.5); c.lineTo(94, 42 + n * 13.5); } c.stroke();
    c.restore();
  };
  const drawScreen = (sm) => {
    const c = screenCtx, G = '#2ecc40', Y = '#ffd23f', font = (px) => { c.font = px + 'px "Lilita One", system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; };
    c.fillStyle = '#000'; c.fillRect(0, 0, SW, SH);
    if (!sm || sm.phase === 'idle' || sm.phase === 'pause') return;
    const S = level.simon, col = (id) => (id === 'green' ? G : Y);
    if (sm.phase === 'intro') { font(70); c.fillStyle = '#fff'; c.fillText('SIMON SAYS', SW / 2, SH * 0.42); font(30); c.fillStyle = '#9aa3b2'; c.fillText('watch carefully...', SW / 2, SH * 0.72); return; }
    if (sm.phase === 'show') {
      if (sm.lit) { c.fillStyle = col(sm.lit); c.fillRect(0, 0, SW, SH); font(92); c.fillStyle = 'rgba(0,0,0,0.75)'; c.fillText(sm.lit.toUpperCase(), SW / 2, SH / 2); }
      font(26); c.fillStyle = sm.lit ? 'rgba(0,0,0,0.6)' : '#556'; c.fillText('ROUND ' + sm.round + ' / ' + S.rounds, SW / 2, 26); return;
    }
    if (sm.phase === 'input') {
      c.fillStyle = '#0d1630'; c.fillRect(0, 0, SW, SH); font(66); c.fillStyle = '#fff'; c.fillText('YOUR TURN', SW / 2, SH * 0.38);
      for (let n = 0; n < sm.round; n++) { c.beginPath(); c.arc(SW / 2 + (n - (sm.round - 1) / 2) * 56, SH * 0.72, 17, 0, Math.PI * 2); c.fillStyle = n < sm.inIdx ? '#fff' : '#33405f'; c.fill(); }
      font(24); c.fillStyle = '#9aa3b2'; c.fillText('ROUND ' + sm.round + ' / ' + S.rounds, SW / 2, 26); return;
    }
    if (sm.phase === 'ok' || sm.phase === 'done') { c.fillStyle = '#0b2a14'; c.fillRect(0, 0, SW, SH); drawThumb(c, SW * 0.3, SH / 2, 190, G, false); font(sm.phase === 'done' ? 56 : 64); c.fillStyle = '#fff'; c.fillText(sm.phase === 'done' ? 'SIMON IS PROUD!' : 'CORRECT!', SW * 0.64, SH / 2); return; }
    if (sm.phase === 'fail') { c.fillStyle = '#2a0b0b'; c.fillRect(0, 0, SW, SH); drawThumb(c, SW * 0.3, SH / 2, 190, '#ff4b3e', true); font(64); c.fillStyle = '#fff'; c.fillText('WRONG!', SW * 0.64, SH / 2); }
  };
  if (level.simon) {
    const S = level.simon, sc = S.screen, gy = level.heights[Math.floor(sc.cx)], cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; screenCtx = cv.getContext('2d');
    screenTex = new THREE.CanvasTexture(cv); if (THREE.SRGBColorSpace) screenTex.colorSpace = THREE.SRGBColorSpace; drawScreen(null); screenTex.needsUpdate = true;
    const frame = new THREE.BoxGeometry(sc.w + 0.9, sc.h + 0.9, 0.5), fm = new THREE.MeshLambertMaterial({ color: 0x23262e });
    const fr = new THREE.Mesh(frame, fm); fr.position.set(sc.cx, sc.y + sc.h / 2, sc.z - 0.3); fr.castShadow = true; group.add(fr);
    const pm = new THREE.MeshBasicMaterial({ map: screenTex }), pg = new THREE.PlaneGeometry(sc.w, sc.h), pl = new THREE.Mesh(pg, pm); pl.position.set(sc.cx, sc.y + sc.h / 2, sc.z - 0.02); group.add(pl);
    const post = new THREE.BoxGeometry(0.8, sc.y - gy + 0.3, 0.8);
    for (const dx of [-sc.w / 2 + 2, sc.w / 2 - 2]) { const po = new THREE.Mesh(post, fm); po.position.set(sc.cx + dx, gy + (sc.y - gy + 0.3) / 2 - 0.15, sc.z - 0.3); po.castShadow = true; group.add(po); }
    screenGeo.push(frame, pg, post); screenMat.push(fm, pm);
    for (const p of S.platforms) {      // a soft beam over each coloured platform, like the fuel pads
      const bm2 = new THREE.Mesh(new THREE.BoxGeometry(p.x1 - p.x0 - 0.4, 6, 4.4), new THREE.MeshBasicMaterial({ color: p.id === 'green' ? 0x2ecc40 : 0xffd23f, transparent: true, opacity: 0.16, depthWrite: false }));
      bm2.position.set((p.x0 + p.x1) / 2, level.heights[p.x0] + 3, 0); group.add(bm2); screenGeo.push(bm2.geometry); screenMat.push(bm2.material);
    }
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
  } else if (!night && !level.ship && !level.noGoal) goalGroup.add(beam);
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
  // Coins (level.coins): flat gold discs that spin about the vertical axis (face-on, then edge-on), bobbing a little. A picked-up coin pops (grows, shrinks) and disappears.
  const coinMeshes = [], coinGeo = [], coinMat = [];
  if (level.coins) {
    const cg = new THREE.CylinderGeometry(0.62, 0.62, 0.16, 20).rotateX(Math.PI / 2), ig = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 20).rotateX(Math.PI / 2);
    const cm = new THREE.MeshLambertMaterial({ color: 0xffd23f, emissive: 0x6b4a00 }), im = new THREE.MeshLambertMaterial({ color: 0xe0a100, emissive: 0x4a3200 });
    coinGeo.push(cg, ig); coinMat.push(cm, im);
    level.coins.forEach((c, i) => {
      const m = new THREE.Group(); m.add(new THREE.Mesh(cg, cm), new THREE.Mesh(ig, im));
      m.position.set(c.x, c.y, 0); m.userData = { i, t0: -1 }; group.add(m); coinMeshes.push(m);
    });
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
  if (level.rain) waterMat.color.setHex(0x4f7a9c);   // rainy window: a duller, greyer sea
  if (aurora) { waterMat.color.setHex(0x12406a); waterMat.emissive = new THREE.Color(0x06222a); }   // aurora night: dark teal sea that picks up the glow
  const inner = new THREE.PlaneGeometry(240, 240, 80, 80); inner.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(inner, waterMat); sea.position.set(W / 2, 0, 0); sea.receiveShadow = true;
  const base = inner.attributes.position.array.slice();
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: kit ? 0xe9a9a3 : aurora ? 0x0d2a45 : level.rain ? 0x4f7a9c : 0x2f86dc }));
  ocean.position.set(W / 2, -0.15, 0);
  group.add(sea, ocean);


  // Architect ghosts (level 33): light-green (or red if invalid) previews of the ship / wall / goal island. Weather step shows nothing.
  const archRoot = new THREE.Group(); archRoot.visible = false; group.add(archRoot);
  const archMatOk = new THREE.MeshLambertMaterial({ color: 0x7dff9a, transparent: true, opacity: 0.42, depthWrite: false, flatShading: true });
  const archMatBad = new THREE.MeshLambertMaterial({ color: 0xff6a6a, transparent: true, opacity: 0.42, depthWrite: false, flatShading: true });
  const archMatOkPad = new THREE.MeshLambertMaterial({ color: 0xb8ffc8, transparent: true, opacity: 0.5, depthWrite: false, flatShading: true });
  const archMatBadPad = new THREE.MeshLambertMaterial({ color: 0xffb0b0, transparent: true, opacity: 0.5, depthWrite: false, flatShading: true });
  // Ghost ship from the same carrier mesh, tinted.
  const archShip = new THREE.Group();
  {
    // SHIP_MESH is plain data ({v: verts, t: tri indices, c: per-tri colour idx}), not a BufferGeometry: build the geometry the same way the real ship does.
    const m = SHIP_MESH;
    const pos = new Float32Array(m.t.length * 3), arr = new Float32Array(m.t.length * 3);
    m.t.forEach((vi, n) => {
      pos.set([m.v[vi * 3], m.v[vi * 3 + 1], m.v[vi * 3 + 2]], n * 3);
      // mint-green wash, slightly darker on the lower hull so the ghost still reads as a ship
      const k = m.c[Math.floor(n / 3)] === 2 ? 0.8 : 1;
      arr.set([0.49 * k, 0.88 * k, 0.55 * k], n * 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    g.computeVertexNormals();
    const col = true;
    const hull = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: !!col, color: 0x7dff9a, transparent: true, opacity: 0.4, depthWrite: false, flatShading: true }));
    archShip.add(hull);
    // simple ghost barrels
    for (const c of (level.architect && level.architect.ship ? level.architect.ship.cannons : [{ x: 1 }, { x: 3 }, { x: 5 }])) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.4, 0.4), archMatOk);
      bar.position.set(c.x - 0.75, 0.7, 0); archShip.add(bar);
    }
    archShip.visible = false; archRoot.add(archShip);
  }
  // Ghost wall pillar (stack of blocks)
  const archWall = new THREE.Group(); archWall.visible = false; archRoot.add(archWall);
  // Ghost goal island + checker pad
  const archGoal = new THREE.Group(); archGoal.visible = false; archRoot.add(archGoal);

  function archRebuildWall(w, h, mat) {
    while (archWall.children.length) archWall.remove(archWall.children[0]);
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) for (const k of [-1, 0, 1]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.96, 0.96), mat);
      b.position.set(i + 0.5, j + 0.5, k); archWall.add(b);
    }
  }
  function archRebuildGoal(iw, pw, h, mat, padMat) {
    while (archGoal.children.length) archGoal.remove(archGoal.children[0]);
    const g0 = Math.floor((iw - pw) / 2);
    for (let i = 0; i < iw; i++) {
      const hh = (i === 0 || i === iw - 1) ? Math.max(1, h - 1) : h;
      for (let j = 0; j < hh; j++) for (const k of [-2, -1, 0, 1, 2]) {
        const onPad = j === hh - 1 && i >= g0 && i < g0 + pw && Math.abs(k) <= 2;
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.96, 0.96), onPad ? padMat : mat);
        b.position.set(i + 0.5, j + 0.5, k); archGoal.add(b);
      }
    }
  }
  if (level.architect) {
    const A = level.architect;
    archRebuildWall(A.wall.w, A.wall.h, archMatOk);
    archRebuildGoal(A.goal.islandW, A.goal.padW, A.goal.h, archMatOk, archMatOkPad);
  }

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
    setCoins(got, t) {                   // coin levels: spin / bob the coins, pop the ones that were picked up
      for (const m of coinMeshes) {
        const i = m.userData.i;
        if (got[i]) {
          if (m.userData.t0 < 0) m.userData.t0 = t;
          const u = (t - m.userData.t0) / 0.3; m.visible = u < 1; m.scale.setScalar(1 + Math.sin(Math.min(1, u) * Math.PI) * 0.6);
        } else { m.userData.t0 = -1; m.visible = true; m.scale.setScalar(1); }
        m.rotation.y = t * 3.2 + i * 0.7; m.position.y = level.coins[i].y + Math.sin(t * 2.2 + i) * 0.18;
      }
    },
    setMover(off) { if (moverGroup) moverGroup.position.x = level.mover.bx + off; },   // moving-island levels
    setArchMarker(kind, x, valid, pulse) {
      // Weather selection: show nothing in the sky — mood is previewed by main.js instead.
      if (!kind || kind === 'weather') { archRoot.visible = false; return; }
      archRoot.visible = true;
      const A = level.architect;
      const mat = valid ? archMatOk : archMatBad;
      const padMat = valid ? archMatOkPad : archMatBadPad;
      const bob = 0.06 * Math.sin((pulse || 0) * 5);
      archShip.visible = kind === 'ship';
      archWall.visible = kind === 'wall';
      archGoal.visible = kind === 'goal';
      // recolour all meshes in the active ghost
      const tint = (root, usePad) => {
        root.traverse((o) => {
          if (!o.isMesh) return;
          if (usePad && (o.material === archMatOkPad || o.material === archMatBadPad)) o.material = padMat;
          else if (o.material && o.material.transparent) {
            if (o.material.vertexColors) { o.material.opacity = valid ? 0.4 : 0.38; o.material.color.setHex(valid ? 0x7dff9a : 0xff6a6a); }
            else o.material = mat;
          }
        });
      };
      if (kind === 'ship') {
        tint(archShip, false);
        archShip.position.set(x, (A.ship.y || 1.5) + bob, 0);
      } else if (kind === 'wall') {
        // rebuild if materials swapped for valid/invalid contrast on blocks
        archRebuildWall(A.wall.w, A.wall.h, mat);
        archWall.position.set(x, bob, 0);
      } else if (kind === 'goal') {
        archRebuildGoal(A.goal.islandW, A.goal.padW, A.goal.h, mat, padMat);
        archGoal.position.set(x, bob, 0);
      }
    },
    setPirate(x, show, sunk, aim) {      // pirate levels: where the ship is, is it there yet, has it been rammed, and each barrel's elevation
      if (!pirate) return;
      pirate.visible = show; pirate.position.x = x;
      if (!sunk && pSunk) sinkT = 0;
      pSunk = !!sunk;
      for (let n = 0; n < barrels.length; n++) barrels[n].rotation.z += (-aim[n] - barrels[n].rotation.z) * 0.3;
    },
    setBalls(list) {                     // pirate levels: draw the cannonballs in the air
      if (!ballMesh) return;
      const n = Math.min(list.length, 40);
      for (let q = 0; q < n; q++) { bd.position.set(list[q].x, list[q].y, 0); bd.updateMatrix(); ballMesh.setMatrixAt(q, bd.matrix); }
      ballMesh.count = n; ballMesh.instanceMatrix.needsUpdate = true;
    },
    setScreen(sm) { if (!screenCtx || !sm || sm.v === screenV) return; screenV = sm.v; drawScreen(sm); screenTex.needsUpdate = true; },   // Simon Says: redraw the screen only when it changed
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
    setGoalX(x0) { goalGroup.position.x = x0 - g.x0; },   // runaway-goal level (31): put the pad exactly where the physics says it is
    resetGoal() { goalCur = goalTarget = 0; goalGroup.position.x = 0; toastT0 = null; },
    // Level 30: drop the bread in (a quick fall and one bounce after each (re)start) and colour every column by its toast level.
    setToast(heat, t) {
      if (!toastMesh) return;
      if (toastT0 === null) toastT0 = t;
      const u = t - toastT0, tf = Math.sqrt((2 * 24) / 45);                    // falls 24 blocks with g = 45
      let y = 0;
      if (u < tf) y = 24 - 0.5 * 45 * u * u; else if (u < tf + 0.8) { const b = u - tf; y = 0.9 * Math.abs(Math.sin(Math.PI * b / 0.4)) * Math.exp(-b * 4.5); }
      toastGroup.position.y = y; toastGroup.rotation.z = u < tf ? 0.35 * (1 - u / tf) : 0;
      const key = heat.map((v) => v.toFixed(2)).join();
      if (key === toastKey) return; toastKey = key;
      const tc = new THREE.Color();
      toastCells.forEach((c, q) => toastMesh.setColorAt(q, toastColor(heat[c.i], c.crust, tc)));
      toastMesh.instanceColor.needsUpdate = true;
    },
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
      if (aurora) {                // everything glows softly: the glow colour drifts between teal-green and violet, and breathes
        const k = 0.5 + 0.5 * Math.sin(t * 0.35), breathe = 0.85 + 0.15 * Math.sin(t * 0.9);
        blockMat.emissive.setHSL(0.42 + 0.26 * k, 0.75, 0.16 * breathe); waterMat.emissive.setHSL(0.45 + 0.2 * k, 0.7, 0.09 * breathe);
      }
      if (pirate) {
        flag.rotation.y = Math.sin(t * 3.2) * 0.3; flag.position.z = Math.sin(t * 2.1) * 0.15;
        if (pSunk) { sinkT += dt; pirate.position.y = level.pirate.y - Math.min(sinkT * 0.9, 3.4); pirate.rotation.z = -Math.min(sinkT * 0.22, 0.5); }
        else { pirate.position.y = level.pirate.y + Math.sin(t * 1.3) * 0.06; pirate.rotation.z = 0; }     // bobs gently on the sea
      }
      const p = inner.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) p[i + 1] = kit ? 0 : Math.sin(base[i] * 0.45 + t * 1.4) * 0.07 + Math.cos(base[i + 2] * 0.5 + t * 1.1) * 0.07;
      inner.attributes.position.needsUpdate = true;
    },
    dispose() { if (toastGeo) { toastGeo.dispose(); toastMat.dispose(); } coinGeo.forEach((o) => o.dispose()); coinMat.forEach((o) => o.dispose()); pGeo.forEach((o) => o.dispose()); pMat.forEach((o) => o.dispose()); if (flagTex) flagTex.dispose(); if (ballMesh) ballMesh.dispose(); screenGeo.forEach((o) => o.dispose()); screenMat.forEach((o) => o.dispose()); if (screenTex) screenTex.dispose(); hoopParts.forEach((o) => o.dispose()); if (steamMesh) { steamMesh.geometry.dispose(); steamMesh.material.dispose(); } if (clothTex) clothTex.dispose(); if (shipGeo) { shipGeo.dispose(); shipMat.dispose(); padGeo.dispose(); padMat2.dispose(); } if (cloudMat) { cloudMat.dispose(); cloudGeo.dispose(); boltMat.dispose(); } if (moverMesh) { moverMesh.geometry.dispose(); moverMesh.material.dispose(); } mesh.geometry.dispose(); mesh.material.dispose(); inner.dispose(); waterMat.dispose(); },
  };
}
