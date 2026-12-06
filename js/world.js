import * as THREE from '../vendor/three.module.js';

const C = {
  grass: [0x6cc04a, 0x62b643, 0x74c853], dirt: [0x8a5a35, 0x7f522f], sand: [0xe8d89a, 0xe2d08c],
  stone: [0x8e9aaf], pad: [0xff9f1c, 0xffc15a], white: [0xf5f5f5], black: [0x1b1b1f],
  trunk: [0x7a4e2b], leaf: [0x2f9e44, 0x37b24d], shallow: [0xe8d89a],
};

export function buildWorld(level) {
  const group = new THREE.Group();
  const W = level.width, K = level.halfDepth, blocks = [];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const add = (x, y, z, col) => blocks.push([x, y, z, col]);
  const { start: s, goal: g } = level;

  for (let i = 0; i < W; i++) {
    const h = level.heights[i]; if (!h) continue;
    for (let k = -K; k <= K; k++) {
      for (let j = Math.max(-2, h - 4); j <= h - 1; j++) {
        const top = j === h - 1; let col;
        if (top) {
          if (i >= s.x0 && i < s.x1 && Math.abs(k) <= 1) col = (i + k) % 2 === 0 ? C.pad[0] : C.pad[1];
          else if (i >= g.x0 && i < g.x1 && Math.abs(k) <= 2) col = (i + k) % 2 === 0 ? C.white[0] : C.black[0];
          else col = h <= 1 ? pick(C.sand) : pick(C.grass);
        } else col = h <= 1 || j < 0 ? pick(C.sand) : (j === h - 2 ? pick(C.dirt) : pick(C.stone.concat(C.dirt)));
        if (!top && j >= 0 && h > 1) col = pick(C.dirt);
        add(i + 0.5, j + 0.5, k, col);
      }
    }
  }
  // Stone gate (levels with `ceil`): solid stone from the door's top edge up to `wallTop`, only 3 blocks deep so the
  // rocket stays visible. Open underneath = the door. A gold lintel row marks the door's top edge.
  if (level.ceil) {
    for (let i = 0; i < W; i++) {
      const c = level.ceil[i]; if (!c) continue;
      for (let k = -1; k <= 1; k++) for (let j = c; j < (level.wallTop || 36); j++) add(i + 0.5, j + 0.5, k, j === c ? C.pad[0] : pick(C.stone));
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

  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0xffffff }), blocks.length);
  const d = new THREE.Object3D(), col = new THREE.Color();
  blocks.forEach(([x, y, z, c], n) => {
    d.position.set(x, y, z); d.updateMatrix(); mesh.setMatrixAt(n, d.matrix);
    col.set(c); const v = 0.94 + rnd() * 0.1; col.multiplyScalar(v); mesh.setColorAt(n, col);
  });
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);

  // Goal beacon: a soft light beam so the winning block is easy to spot
  const gw = g.x1 - g.x0;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(gw - 0.4, 16, 3.6),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false }));
  beam.position.set((g.x0 + g.x1) / 2, level.heights[g.x0] + 8, 0);
  group.add(beam);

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

  // Water: a lively low-poly inner sea plus a huge flat ocean to the horizon
  const waterMat = new THREE.MeshLambertMaterial({ color: 0x2f86dc, flatShading: true, transparent: true, opacity: 0.86 });
  const inner = new THREE.PlaneGeometry(240, 240, 80, 80); inner.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(inner, waterMat); sea.position.set(W / 2, 0, 0); sea.receiveShadow = true;
  const base = inner.attributes.position.array.slice();
  const ocean = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x2f86dc }));
  ocean.position.set(W / 2, -0.15, 0);
  group.add(sea, ocean);

  return {
    group,
    update(t) {
      if (arrowMat) arrowMat.color.setHSL(0.13, 1, 0.5 + 0.12 * Math.sin(t * 5));   // gentle pulse
      const p = inner.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) p[i + 1] = Math.sin(base[i] * 0.45 + t * 1.4) * 0.07 + Math.cos(base[i + 2] * 0.5 + t * 1.1) * 0.07;
      inner.attributes.position.needsUpdate = true;
    },
    dispose() { mesh.geometry.dispose(); mesh.material.dispose(); inner.dispose(); waterMat.dispose(); },
  };
}
