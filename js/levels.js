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
];
