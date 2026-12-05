// Level definitions. Heights are in blocks, one entry per column along X (0 = open water).
// Add new levels here; each can set its own camera (offset / roll) for angle tricks.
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
    width: 60,
    halfDepth: 4,                       // island is (2*halfDepth+1) blocks deep in Z
    heights: fromSegments(60, [
      [0, 2, 1], [2, 12, 3], [12, 15, 2], [15, 17, 1], [17, 22, 0],
      [22, 28, 2], [28, 34, 4], [34, 40, 7], [40, 44, 5], [44, 46, 0],
      [46, 56, 5], [56, 58, 2], [58, 60, 1],
    ]),
    start: { x0: 5, x1: 8 },            // start pad covers X in [5, 8)
    goal: { x0: 49, x1: 53 },           // black & white landing block covers X in [49, 53)
    trees: [[3, -3], [8, -4], [10, -3], [24, -2], [25, -4], [30, -3], [36, -4], [41, -3], [47, -4], [54, -3], [55, -4]],
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
];
