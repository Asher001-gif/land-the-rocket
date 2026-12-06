// Level definitions. Heights are in blocks, one entry per column along X (0 = open water).
// NEVER add a level without the author's permission. Add new levels here; each can set its own camera (offset / roll) for angle tricks.
function fromSegments(width, segments) {
  const h = new Array(width).fill(0);
  for (const [a, b, v] of segments) for (let i = a; i < b && i < width; i++) h[i] = v;
  return h;
}

// Square ring tunnel carved into a block of rock (level 4). Cells are 1x1 in the X/Y plane; solid(i, j) = rock.
// Corridor is `corr` blocks wide all the way round, with a solid `inner` block in the middle.
function ringTunnel(border, corr, inner) {
  const n = 2 * border + 2 * corr + inner, a = border + corr, b = a + inner;
  const rows = [];
  for (let j = 0; j < n; j++) {
    const row = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const inOuter = i >= border && i < n - border && j >= border && j < n - border;
      const inInner = i >= a && i < b && j >= a && j < b;
      row[i] = inOuter && !inInner ? 0 : 1;
    }
    rows.push(row);
  }
  return { w: n, h: n, innerTop: b, solid: (i, j) => (i < 0 || j < 0 || i >= n || j >= n ? 1 : rows[j][i]) };
}
const RING = ringTunnel(3, 5, 16);   // 32 x 32 blocks; floor of the bottom corridor is at y=3, top of the inner block at y=24

export const LEVELS = [
  {
    id: 1,
    name: 'First Flight',
    tagline: 'Try to land!',
    width: 30,
    halfDepth: 4,                       // island is (2*halfDepth+1) blocks deep in Z
    heights: fromSegments(30, [[0, 2, 1], [2, 24, 3], [24, 26, 2], [26, 28, 1]]),
    start: { x0: 5, x1: 8 },            // start pad covers X in [5, 8)
    goal: { x0: 16, x1: 20 },           // black & white landing block covers X in [16, 20) - same island as the start
    trees: [[3, -3], [9, -4], [12, -3], [22, -4], [23, -3], [10, -2], [21, -2]],
    // Invisible limits: crossing any of them destroys the rocket. Tune per level.
    bounds: { minX: -40, maxX: 70, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 2,
    name: 'Island Hop',
    tagline: 'Warm up!',
    width: 58,
    halfDepth: 4,
    // Start island (x 0-20), open water, then the goal island (x 32-56).
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },           // on the OTHER island
    arrow: { x: 10.5, z: 0.4 },          // flat glowing arrow on the start island pointing (+X) towards the goal island
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 3,
    name: 'The Gate',
    tagline: 'Adjusting Piece',
    width: 62,
    halfDepth: 4,
    // Start island (x 0-20) -> water -> a small rock islet carrying a TALL stone gate (x 26-30) -> water -> goal island (x 38-60).
    heights: fromSegments(62, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [26, 30, 3], [38, 40, 2], [40, 58, 3], [58, 60, 1]]),
    // The gate: solid stone from `ceil` upwards to `wallTop` over these columns. The ONLY way through is the low door
    // underneath (between the islet's ground and the stone above). Flying over the top is impossible: the wall is taller
    // than the airspace limit (bounds.maxY), so going high crashes the rocket.
    ceil: fromSegments(62, [[26, 30, 10]]),
    wallTop: 36,
    start: { x0: 5, x1: 8 },
    goal: { x0: 46, x1: 50 },
    trees: [[3, -3], [12, -4], [16, -3], [41, -4], [43, -3], [54, -4], [56, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 33 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 4,
    name: 'Tight Squeeze',
    tagline: 'Ring of Rocket',
    width: RING.w,
    halfDepth: 4,
    heights: new Array(RING.w).fill(0),
    grid: RING,                          // tunnel levels use a cell grid instead of column heights
    // Start on the floor of the bottom corridor, land on top of the inner block (floor of the top corridor).
    // The ring has two ways round - left or right - and both are 5 blocks wide: use tiny tilt corrections.
    start: { x0: 14, x1: 17, y: 3 },
    goal: { x0: 14, x1: 18, y: RING.innerTop },
    beamH: 4.5,
    trees: [],
    bounds: { minX: -40, maxX: 100, maxY: 80 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 5,
    name: 'Trust Issues',
    tagline: "Don't trust everything!",
    width: 30,
    halfDepth: 4,
    heights: fromSegments(30, [[0, 2, 1], [2, 24, 3], [24, 26, 2], [26, 28, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 16, x1: 20 },           // looks like level 1... but the first time you land on it, it slides away
    goalMoves: [{ x0: 10, x1: 14 }],    // where the goal slides to (in order); the LAST position is the real one
    trees: [[3, -3], [9, -4], [12, -3], [22, -4], [23, -3], [10, -2], [21, -2]],
    bounds: { minX: -40, maxX: 70, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 6,
    name: 'Hungry Rocket',
    tagline: 'Run-Eat-Run',
    width: 106,
    halfDepth: 4,
    // Four islands in a row: start island -> two refuel islands (blue pads) -> goal island.
    heights: fromSegments(106, [[0, 2, 1], [2, 16, 3], [16, 18, 2], [28, 30, 2], [30, 44, 3], [44, 46, 2], [56, 58, 2], [58, 72, 3], [72, 74, 2], [84, 86, 2], [86, 104, 3], [104, 106, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 94, x1: 98 },           // on the FOURTH island
    // Fuel: the yellow bar at the top of the screen. Thrusting burns `burn` units/s (fast!); at 0 the engine dies.
    // Stand (landed) on a blue pad to refill `refill` units/s - not instant, but fast enough to be worth the stop.
    fuel: { max: 100, burn: 14, refill: 22 },
    fuelPads: [{ x0: 34, x1: 38 }, { x0: 62, x1: 66 }],
    trees: [[3, -3], [12, -4], [31, -4], [42, -3], [59, -4], [70, -3], [87, -4], [100, -3]],
    bounds: { minX: -40, maxX: 150, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 7,
    name: 'Pressure Plate',
    tagline: 'Think outside the box!',
    width: 42,
    halfDepth: 4,
    heights: fromSegments(42, [[0, 2, 1], [2, 38, 3], [38, 40, 2], [40, 42, 1]]),
    start: { x0: 4, x1: 7 },
    goal: { x0: 25, x1: 29 },           // beyond the gate
    // Switch gate: land on the pad (x 9-12) and the gate rises while you STAY landed on it (openSpeed blocks/s, up to openH).
    // Take off and the pad turns red and the gate drops (closeSpeed blocks/s). The gate is `top` blocks tall (way off-screen),
    // but the airspace is higher still (bounds.maxY), so you can also fly OVER it - the intended "outside the box" solution.
    gate: { x0: 16, x1: 18, top: 50, openH: 7, openSpeed: 1.5, closeSpeed: 2.5, pad: { x0: 9, x1: 12 } },
    trees: [[3, -3], [14, -4], [21, -3], [23, -4], [33, -4], [35, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 90 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
];
