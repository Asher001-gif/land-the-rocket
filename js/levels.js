// Level definitions. Heights are in blocks, one entry per column along X (0 = open water).
// NEVER add a level without the author's permission. Add new levels here; each can set its own camera (offset / roll) for angle tricks.
function fromSegments(width, segments) {
  const h = new Array(width).fill(0);
  for (const [a, b, v] of segments) for (let i = a; i < b && i < width; i++) h[i] = v;
  return h;
}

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
];
