// Level definitions. Heights are in blocks, one entry per column along X (0 = open water).
// NEVER add a level without the author's permission. Add new levels here; each can set its own camera (offset / roll) for angle tricks.
function fromSegments(width, segments) {
  const h = new Array(width).fill(0);
  for (const [a, b, v] of segments) for (let i = a; i < b && i < width; i++) h[i] = v;
  return h;
}


// Kitchen map shared by levels 24 and 25: three ceramic plates standing on a gingham tablecloth (the "water"), a cake on the last plate (the goal),
// and pots of boiling water whose steam columns push the rocket UP (level.steam). The cake is 2 blocks taller than its plate (`cake.h`).
const KITCHEN = {
  width: 76,
  halfDepth: 4,
  theme: 'kitchen',
  heights: fromSegments(76, [[0, 1, 1], [1, 17, 2], [17, 18, 1], [28, 29, 1], [29, 43, 2], [43, 44, 1], [54, 55, 1], [55, 73, 2], [73, 74, 1], [62, 66, 4]]),
  cake: { x0: 62, x1: 66, h: 2 },
  start: { x0: 5, x1: 8 },
  goal: { x0: 62, x1: 66 },             // the top of the cake
  // Steam columns: `cx`/`w` = centre and width, `base` = floor under the pot, `top` = where the steam gives out, `lift` = upward push in blocks/s^2
  // (gravity is 9, so inside a column you float up), `phase` = where the gentle pulse starts. Physics: `Lander.steamAccel`; puffs drawn in world.js.
  steam: [
    { cx: 23, w: 3.2, base: 0, top: 30, lift: 15, phase: 0 },
    { cx: 49, w: 3.2, base: 0, top: 30, lift: 15, phase: 2.1 },
    { cx: 70, w: 3.0, base: 2, top: 30, lift: 15, phase: 4.0 },
  ],
  trees: [],
  bounds: { minX: -40, maxX: 110, maxY: 26 },   // the kitchen ceiling: the steam can push you up into it
  camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
};

// Toasting map (level 30): the kitchen again (plates on the gingham tablecloth), but no cake and no steam. A slice of bread drops onto the FIRST plate, right next to your start pad.
// The bread is `toast.x1 - toast.x0` columns wide and `toast.thick` (2) blocks tall (it is solid, so you can even stand on it); its surface is `toast.top` above the sea.
const TOAST_MAP = {
  ...KITCHEN,
  cake: null,
  steam: undefined,
  heights: fromSegments(76, [[0, 1, 1], [1, 17, 2], [17, 18, 1], [28, 29, 1], [29, 43, 2], [43, 44, 1], [54, 55, 1], [55, 73, 2], [73, 74, 1], [8, 16, 4]]),
  start: { x0: 3, x1: 6 },
  goal: { x0: -50, x1: -46 },           // (unused: noGoal)
  noGoal: true,
};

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
    width: 66,
    halfDepth: 4,
    // Start island (x 0-20) -> water -> a small rock islet carrying a THIN stone wall (x 29-31) -> water -> goal island (x 40-64).
    // The wall is only 2 blocks thick and has a 2x2 square hole cut through it. The rocket is ~2.6 tall standing up but only
    // ~1.3 tall lying down, so it must be turned sideways (nose first) to fit through. Touching the wall = crash.
    // Solid stone below the hole (heights = lo) and above it (ceil = hi up to wallTop).
    // Flying over the top is impossible: the wall is taller than the airspace limit (bounds.maxY).
    heights: fromSegments(66, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [26, 27, 2], [27, 29, 3], [29, 31, 9], [31, 33, 3], [33, 34, 2], [40, 42, 2], [42, 62, 3], [62, 64, 1]]),
    wall: { x0: 29, x1: 31, ground: 3, lo: 9, hi: 12 },
    ceil: fromSegments(66, [[29, 31, 12]]),
    wallTop: 34,
    start: { x0: 5, x1: 8 },
    goal: { x0: 50, x1: 54 },           // on the far island, beyond the wall
    trees: [[3, -3], [12, -4], [16, -3], [44, -4], [47, -3], [58, -4], [60, -3]],
    bounds: { minX: -40, maxX: 110, maxY: 31 },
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
    fuel: { max: 100, burn: 19, refill: 22 },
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
  {
    id: 8,
    name: 'Night Flight',
    tagline: 'Grandpa session!',
    width: 100,
    halfDepth: 4,
    night: true,                        // pitch dark: the only light is the rocket's own flame glow (see main.js applyMood)
    // Four islands in a row (start island + three more), separated by open water. At night the start pad is plain grass and the goal beacon is off;
    // the black & white goal pad is drawn on the third island but is nearly invisible until the flame lights it. The goal is on the THIRD island (not the last
    // one), so you have to land on the islands and find it by trying.
    heights: fromSegments(100, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [30, 32, 2], [32, 44, 3], [44, 46, 2], [56, 58, 2], [58, 70, 3], [70, 72, 2], [82, 84, 2], [84, 96, 3], [96, 98, 2]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 62, x1: 66 },           // third island; black & white pad is drawn but almost invisible in the dark
    trees: [[3, -3], [12, -4], [16, -3], [34, -4], [40, -3], [60, -4], [68, -3], [86, -4], [92, -3]],
    bounds: { minX: -40, maxX: 150, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 9,
    name: 'Windy Day',
    tagline: "It's cold today.",
    width: 58,
    halfDepth: 4,
    // Like level 2, but a steady crosswind blows AWAY from the goal (towards -X). It is gentle down on the ground and gets much
    // stronger the higher you fly, and the engine gets weaker up there too. White streaks in the sky show the wind.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    wind: { dir: -1, a0: 1, a1: 7.5, y0: 3, y1: 26, thrustMin: 0.58 },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 10,
    name: 'Gale Force',
    tagline: "I SAID IT'S VERY COLD!!!",
    width: 58,
    halfDepth: 4,
    // Same as level 9 but the wind blows the OTHER way (towards +X, i.e. towards the goal and past it). Climb a bit too high and the
    // gale carries you far beyond the goal island, with a weaker engine to fight back.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    wind: { dir: 1, a0: 1, a1: 7.5, y0: 3, y1: 26, thrustMin: 0.58 },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 11,
    name: 'Slingshot effect',
    tagline: "This is why you shouldn't skip physics class.",
    width: 56,
    halfDepth: 4,
    // The rocket sits in a spinning ring above the start island (it turns on its own - you can't steer it). Hold thrust: the spin
    // freezes and the POWER meter charges (green -> yellow -> orange -> red). Release to fire the rocket along its nose. After that
    // there is no engine: you can only rotate (left/right) to land upright on the black & white block on the far island.
    heights: fromSegments(56, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [30, 32, 2], [32, 52, 3], [52, 54, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 40, x1: 44 },           // on the far island, normal size (win = land on it, like every level)
    landing: { vy: 22, vx: 13 },        // wider safe landing speeds: with no engine to brake, a long lob always arrives fast
    sling: { h: 4.2, spin: 6.3, chargeTime: 1.8, vMin: 4, vMax: 22 },   // h: ring height above the ground; spin: rad/s; chargeTime: s to full power; vMin/vMax: launch speed
    howto: { desktop: 'Hold ↑ to stop the spin &amp; charge power, release to launch &nbsp;·&nbsp; ← → rotate in flight &nbsp;·&nbsp; One shot, no fuel!', touch: 'Hold anywhere to charge power, release to launch &nbsp;·&nbsp; ◀ ▶ rotate in flight' },
    trees: [[3, -3], [12, -4], [16, -3], [34, -4], [47, -3], [49, -4]],
    bounds: { minX: -40, maxX: 100, maxY: 70 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 12,
    name: 'Upside Down',
    tagline: "There's a glitch in the software.",
    width: 76,
    halfDepth: 4,
    // Normal physics, but the camera is rolled 180 degrees (camera.roll = PI): the world looks upside down, gravity seems to pull
    // "up" the screen and the goal island seems to be on the left. Three islands in a row; the goal is on the THIRD one.
    heights: fromSegments(76, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [30, 32, 2], [32, 44, 3], [44, 46, 2], [56, 58, 2], [58, 72, 3], [72, 74, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 63, x1: 67 },           // third island
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [41, -3], [60, -4], [70, -3]],
    bounds: { minX: -40, maxX: 120, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: Math.PI, fov: 45 },
  },
  {
    id: 13,
    name: 'Moving Island',
    tagline: "Why won't it stay still?",
    width: 76,
    halfDepth: 4,
    // Start island (x 0-20), open water, then the GOAL island, which drifts left and right over the water (it is NOT part of `heights`;
    // it is the `mover`). `bx` is where the mover's column 0 sits when it is centred, `amp` = how far it swings each way (blocks) and
    // `period` = seconds per full swing (peak speed = amp * 2*PI / period, ~7.3 blocks/s). Land on it and you ride along with it.
    // Landing speed is measured RELATIVE to the island, so match its speed to touch down softly.
    heights: fromSegments(76, [[0, 2, 1], [2, 18, 3], [18, 20, 2]]),
    mover: { bx: 38, heights: fromSegments(18, [[0, 2, 2], [2, 16, 3], [16, 18, 1]]), amp: 7, period: 6 },
    start: { x0: 5, x1: 8 },
    goal: { x0: 44, x1: 48 },           // on the moving island (position when it is centred; the pad moves with it)
    trees: [[3, -3], [12, -4], [16, -3]],
    bounds: { minX: -40, maxX: 110, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 14,
    name: 'Low Ceiling',
    tagline: 'Duck!',
    width: 78,
    halfDepth: 4,
    // Three islands in a row, goal on the THIRD. A stone roof covers the whole level just above the islands: touching it crashes the
    // rocket, so you can't climb. Skim along under it, or turn the rocket sideways (like level 4) and fly nose-first.
    // `ceil` = height of the roof's underside (islands are 3 high); `wallTop` = top of the stone; `ceilK` = which Z rows the roof
    // fills (kept BEHIND the rocket so it never hides it from the camera).
    heights: fromSegments(78, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [30, 32, 2], [32, 44, 3], [44, 46, 2], [56, 58, 2], [58, 74, 3], [74, 76, 1]]),
    ceil: fromSegments(78, [[0, 78, 8.5]]),   // was 7: raised 1.5 blocks to make it easier
    wallTop: 11.5,                      // was 10: raised with the roof so it stays 3 stone blocks thick
    ceilK: [-4, -1],
    roof: true,
    start: { x0: 5, x1: 8 },
    goal: { x0: 64, x1: 68 },           // third island
    trees: [],                          // the roof is only 4 blocks above the ground: no room for trees
    bounds: { minX: -1, maxX: 79, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 15,
    name: 'Lost Rocket',
    tagline: 'The Lost rocket',
    width: 58,
    halfDepth: 4,
    // Same islands as level 2, but the camera is NOT on the rocket: it starts parked over the goal island (the usual start view) while the
    // rocket sits on the far-left island, off screen. Fly blind towards the goal island; once the rocket reaches x = blind.revealX the
    // camera starts tracking it again. `camX` = the X the camera looks at while it is parked. On a crash the Polaroid is an EMPTY
    // photo of the scene, captioned "WHERE IS THE ROCKET!!?" (this level only).
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    blind: { camX: 44, revealX: 32 },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 16,
    name: 'Mirror Mirror',
    tagline: 'Copycat!',
    width: 58,
    halfDepth: 4,
    // Same islands as level 2, plus a rock pillar (x 27-30, 7 high) standing in the water between them. A pale ghost rocket (the "mirror")
    // starts on the goal pad and copies everything you do in reverse: it flies the same height, but left/right are swapped, so it comes
    // towards you as you fly towards it. It obeys the same physics and the same crash rules as you, and it is solid: touching it destroys
    // your rocket. Because it is a perfect mirror it would meet you head-on over the water, so the only way through is to make it crash
    // first (it is destroyed by anything that would destroy a rocket: the pillar, the water, a wall), then land on the black & white block.
    // `mirror.axis` = X of the invisible mirror line (the ghost's start = the player's start reflected across it, which puts it on the goal pad).
    // `tall` = columns drawn as a full-height stone pillar (behind the flight plane, so it never hides the rocket); `heights` still sets its collision height.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [27, 30, 7], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    tall: fromSegments(58, [[27, 30, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    mirror: { axis: 25.25 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; The pale rocket copies you in reverse: don\'t touch it!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; The pale rocket copies you in reverse: don\'t touch it!' },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 40 },
    camera: { offset: [9, 7, 28], roll: 0, fov: 45 },
  },
  {
    id: 17,
    name: 'Tower Landing',
    tagline: "Don't look down!",
    width: 40,
    halfDepth: 4,
    // Start at sea level (a low sandy islet, 1 high). The goal is the 2-block-wide top of a very tall, thin stone tower (32 high) on a
    // small islet further along: the black & white block is only just wider than the rocket's fins (~1.3), so there is almost no margin.
    // Wind works like levels 9/10 (blows towards -X, i.e. back towards the start): gentle near the sea, much stronger higher up, and the
    // engine weakens with height too. The ramp (`y0`..`y1`) is much longer than the tower, so the wind at the top is strong but still beatable (a headless test bot lands it).
    // `tall` marks the tower columns; `tallK` = which Z rows they fill (the tower is drawn right under the flight plane so the rocket
    // visibly stands on top of it).
    heights: fromSegments(40, [[0, 16, 1], [24, 28, 1], [30, 34, 1], [28, 30, 32]]),
    tall: fromSegments(40, [[28, 30, 1]]),
    tallK: [-1, 1],
    start: { x0: 5, x1: 8 },
    goal: { x0: 28, x1: 30 },           // top of the tower
    wind: { dir: -1, a0: 0.8, a1: 5, y0: 3, y1: 80, thrustMin: 0.6 },
    beamH: 30,
    trees: [[3, -3], [12, -4], [25, -3], [32, -4]],
    bounds: { minX: -40, maxX: 80, maxY: 70 },
    camera: { offset: [8, 7, 22], roll: 0, fov: 45 },
  },
  {
    id: 18,
    name: 'Storm Cloud',
    tagline: "It's a bit cloudy",
    width: 50,
    halfDepth: 4,
    // Three islands in a row, goal on the THIRD, which drifts left and right over the water like level 13 (`mover`; it is not part of
    // `heights`). Dark clouds drift around behind the flight plane. Every `storm.period` seconds (counted from the moment you press Play)
    // the clouds flash and thunder rolls: a rocket that is IN THE AIR at that moment is struck and destroyed, a rocket standing on the
    // ground (any island, including the moving one) is safe. The clouds flicker a few times just before each strike as a warning
    // (`storm.warn` seconds). Physics in `Lander.updateStorm`, clouds/bolt in `world.js`, flash/thunder in `main.js` / `audio.js`.
    heights: fromSegments(50, [[0, 2, 1], [2, 16, 3], [16, 18, 2], [26, 28, 2], [28, 40, 3], [40, 42, 2]]),
    mover: { bx: 54, heights: fromSegments(18, [[0, 2, 2], [2, 16, 3], [16, 18, 1]]), amp: 6, period: 7 },
    storm: { period: 6, warn: 0.8 },
    start: { x0: 5, x1: 8 },
    goal: { x0: 60, x1: 64 },           // on the moving third island (position when it is centred; the pad moves with it)
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Lightning: be on the ground when the clouds flash!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Lightning every 6 seconds: be on the ground when the clouds flash!' },
    trees: [[3, -3], [10, -4], [14, -3], [30, -4], [36, -3]],
    bounds: { minX: -40, maxX: 140, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 19,
    name: 'Wobbly Rocket',
    tagline: 'Who left the fins loose?',
    width: 58,
    halfDepth: 4,
    // Same islands as level 2, but the rocket is unstable in flight: every bit of tilt feeds on itself (`k` rad/s of extra spin per radian of
    // tilt, so a lean snowballs) and a slow back-and-forth nudge (`bias` rad/s, `freq` rad/s) keeps knocking it off balance, so it slowly
    // spins out of control and you must keep correcting it. Your own turning (2.3 rad/s) always beats the wobble, but only if you stay on it.
    // Physics in `Lander.sub` (`js/physics.js`). On the ground the rocket sits still.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    wobble: { k: 0.55, bias: 0.5, freq: 0.9 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; The rocket wobbles: keep correcting it!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; The rocket wobbles: keep correcting it!' },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 20,
    name: 'Two Rockets',
    tagline: 'Double trouble.',
    width: 98,
    halfDepth: 4,
    // Two rockets, ONE set of controls: both rotate and thrust together. Rocket 1 (normal colours) starts on island 1 and must land on the
    // black & white block of island 3; rocket 2 (green tint, `twin`) starts on island 2 and must land on its own block on island 4 (higher, and
    // a bit further away). A rocket that lands on its own block stops listening to you, then the other one is yours alone. If EITHER rocket
    // crashes the mission fails; you win when both are on their blocks. The camera follows the pair and zooms out as they drift apart.
    // `twin: { start, goal }` in `js/levels.js`; second Lander + camera + win/lose rules in `js/main.js`, pads and beams in `js/world.js`.
    heights: fromSegments(98, [[0, 2, 1], [2, 16, 3], [16, 18, 2], [24, 26, 2], [26, 40, 3], [40, 42, 2], [48, 50, 2], [50, 64, 3], [64, 66, 2], [72, 74, 3], [74, 94, 4], [94, 96, 3]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 56, x1: 60 },           // rocket 1: island 3
    twin: { start: { x0: 30, x1: 33 }, goal: { x0: 86, x1: 90 } },   // rocket 2: starts on island 2, lands on island 4
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Both rockets obey: land each on its own black &amp; white block!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Both rockets obey: land each on its own block!' },
    trees: [[3, -3], [12, -4], [28, -4], [37, -3], [52, -4], [60, -3], [78, -4], [91, -3]],
    bounds: { minX: -40, maxX: 140, maxY: 60 },
    camera: { offset: [8, 6.5, 20], roll: 0, fov: 45 },
  },
  {
    id: 21,
    name: 'Rocking Boat',
    tagline: 'Land on the boat, they said.',
    width: 58,
    halfDepth: 4,
    // Start island (x 0-20), open water, then a small aircraft carrier (the `ship`, built from Aircraft_carrier.blend) rocking on the waves. It is not
    // part of `heights`. The deck's height keeps changing: base + a sum of sine waves `waves: [amp, period s, phase]`, so it swings between roughly
    // 0.2 and 4.6 blocks above the water, up to ~5 blocks/s. `cols` is the surface height ABOVE the deck for each block along the ship (bow first): 0 = flat deck, and the
    // island superstructure at the stern is solid (1.2 above the deck), so don't clip it. The black & white pad is on the deck (`goal`, in world X).
    // Physics: `Lander.shipLevel` / `updateShip` / `H` (js/physics.js); drawing in `world.js` (`setShip`), mesh in `js/shipmesh.js`.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2]]),
    ship: { bx: 34, cols: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1.2, 1.2, 1.2, 1.2, 1.2, 0], base: 2.4, waves: [[1.3, 3.4, 0], [0.6, 2.1, 1.3], [0.3, 1.3, 0.7]] },
    landing: { vy: 5, vx: 4 },          // soft touchdown needed (relative to the deck): the normal limits are far too forgiving for a deck this lively
    start: { x0: 5, x1: 8 },
    goal: { x0: 38, x1: 41 },           // on the ship's deck (3 wide) (the pad rides up and down with it)
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; The boat rocks on the waves: time your landing!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; The boat rocks on the waves: time your landing!' },
    trees: [[3, -3], [12, -4], [16, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 22,
    name: 'Gamble',
    tagline: 'This is why you should never ignore advice from adults.',
    width: 106,
    halfDepth: 4,
    // Same four islands as level 6 (start -> two refuel islands -> goal) and the same fuel bar, but each refuel island has THREE identical blue pads and
    // some of them secretly DRAIN fuel (`fuel.drain`/s) instead of refilling it. Nothing in the UI tells them apart (the bar reacts the same way on
    // any pad; you only notice from the number going down). Every restart re-rolls which pads drain (`Lander.rollPads` in js/physics.js): each island always has at
    // least one draining pad AND at least one refilling pad, so it is a real gamble but always winnable. `gamble.groups` = pad indices per island.
    heights: fromSegments(106, [[0, 2, 1], [2, 16, 3], [16, 18, 2], [28, 30, 2], [30, 44, 3], [44, 46, 2], [56, 58, 2], [58, 72, 3], [72, 74, 2], [84, 86, 2], [86, 104, 3], [104, 106, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 94, x1: 98 },
    fuel: { max: 100, burn: 19, refill: 22, drain: 26 },
    fuelPads: [{ x0: 30, x1: 34 }, { x0: 35, x1: 39 }, { x0: 40, x1: 44 }, { x0: 58, x1: 62 }, { x0: 63, x1: 67 }, { x0: 68, x1: 72 }],
    gamble: { groups: [[0, 1, 2], [3, 4, 5]] },
    trees: [[3, -3], [12, -4], [37, -4], [70, -3], [87, -4], [100, -3]],
    bounds: { minX: -40, maxX: 150, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 23,
    name: 'Slam Dunk',
    tagline: 'Basket-rocket!',
    width: 78,
    halfDepth: 4,
    // Three islands in a row, goal on the THIRD, with a basketball hoop (`hoop`) above it. Like level 4's wall hole, but a ring: the rocket must come in
    // from ABOVE, drop through the rim and the net, and land on the black & white pad under it. The rim is `r0` wide at the top (clear radius) and the
    // net narrows to `r1` at the bottom, `depth` blocks lower; touching the rim or the net (`thick` = how thick they are) crashes the rocket, so you can't
    // slip in from the side. The rim sits `rimY` above the sea; backboard, pole and net are drawn in `world.js`, the collision is `Lander.hoopHit`.
    heights: fromSegments(78, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [30, 32, 2], [32, 44, 3], [44, 46, 2], [56, 58, 2], [58, 74, 3], [74, 76, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 64, x1: 68 },           // third island, right under the hoop
    hoop: { cx: 66, rimY: 8.6, r0: 1.9, r1: 1.45, depth: 3.6, thick: 0.4 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Drop through the hoop from above and land on the pad!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Drop through the hoop from above and land on the pad!' },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [40, -3], [60, -4], [72, -3]],
    bounds: { minX: -40, maxX: 110, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 24,
    name: 'Kitchen Chaos',
    tagline: "Don't burn dinner.",
    ...KITCHEN,
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Steam blows you up: steer through it, mind the ceiling, land on the cake!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Steam blows you up: steer through it, land on the cake!' },
  },
  {
    id: 25,
    name: 'Cheap Material',
    tagline: 'Cheap material effect:',
    ...KITCHEN,
    // Same kitchen map and steam, plus a TEMPERATURE meter on top (green -> yellow -> orange -> red). Thrusting heats the rocket at `heat.up`/s; whenever the
    // engine is off (flying or standing) it cools slowly at `heat.down`/s. Reach 1 (red) and the cheap rocket burns up. Physics: `Lander.updateHeat`.
    heat: { up: 0.25, down: 0.1 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Thrusting heats the rocket: let it cool or it burns!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Thrusting heats the rocket: let it cool or it burns!' },
  },
  {
    id: 26,
    name: 'Pirate Ship',
    tagline: 'Arr, ye be warned.',
    width: 110,
    halfDepth: 4,
    // Start island (x 0-22, always SAFE: cannonballs vanish before they get there), a middle islet, the goal island, and then a PIRATE SHIP (the carrier model from level 21 with
    // cannons, `pirate`) lying in the water behind the goal. It fires VOLLEYS of cannonballs at you (`volleys`): every `gap` seconds (random) the barrels swing round and `aim`
    // seconds later they fire. Every volley is a different pattern (`makeVolley` in js/physics.js never picks the same one twice in a row and rerolls near-copies), so you cannot
    // memorise it: dodge, and land between volleys. A cannonball that touches the rocket - in the air OR standing on an island - destroys it; balls explode on the islands and in the sea.
    // Flying into the ship crashes you too. `pirate`: bx = where the bow is, y = deck height above the sea, cannons[].x = where each cannon stands along the deck.
    heights: fromSegments(110, [[0, 2, 1], [2, 20, 3], [20, 22, 2], [32, 34, 2], [34, 48, 3], [48, 50, 2], [58, 60, 2], [60, 78, 3], [78, 80, 2]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 66, x1: 70 },
    pirate: { bx: 92, y: 1.5, gravity: 7, cannons: [{ x: 0.9 }, { x: 2.6 }, { x: 4.3 }, { x: 6.0 }] },
    volleys: { first: 3.5, gap: [2.2, 3.4], aim: 0.8, safeX: 27 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Dodge the cannonballs and land between volleys!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Dodge the cannonballs and land between volleys!' },
    trees: [[3, -3], [12, -4], [17, -3], [37, -4], [44, -3], [63, -4], [74, -3]],
    bounds: { minX: -40, maxX: 120, maxY: 60 },
    camera: { offset: [9, 7, 21], roll: 0, fov: 45 },
  },
  {
    id: 27,
    name: 'Save the Base',
    tagline: 'Save the base!',
    width: 110,
    halfDepth: 4,
    // Three islands. You start on the ROOF of a small military bunker (`bunker`, the base) on island 1. There is no goal block. The moment you fly over island 2 (`raid.triggerX`)
    // a pirate ship sails in between islands 2 and 3 and swings its cannons towards the base. After `raid.fuse` seconds (the red CANNONS bar) it fires three cannonballs aimed at the
    // bunker (`raid.target`, they take `raid.flight` seconds to arrive). If a ball hits the base - or you - you lose. To WIN you must crash the rocket into the ship BEFORE it fires
    // (after the shots leave, ramming it is too late). Physics: `Lander.runRaid` / `checkShip` in js/physics.js; ship + barrels in world.js (`setPirate`).
    heights: fromSegments(110, [[0, 2, 1], [2, 22, 3], [22, 24, 2], [5, 11, 6], [34, 36, 2], [36, 54, 3], [54, 56, 2], [78, 80, 2], [80, 98, 3], [98, 100, 2]]),
    bunker: { x0: 5, x1: 11, base: 3, door: 7 },
    start: { x0: 6, x1: 9 },            // on the bunker roof
    goal: { x0: -50, x1: -46 },         // (unused: noGoal)
    noGoal: true,
    pirate: { bx: 62, y: 1.5, gravity: 7, cannons: [{ x: 0.9 }, { x: 2.6 }, { x: 4.3 }, { x: 6.0 }] },
    raid: { triggerX: 34, slide: 46, arrive: 2.6, fuse: 9, flight: 2.6, target: { x: 8, y: 4.6 }, base: { x0: 4.6, x1: 11.4, top: 6.3 }, shots: [0, 1, 2], gapT: 0.3 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Crash into the pirate ship before it fires at the base!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Crash into the pirate ship before it fires!' },
    trees: [[3, -3], [15, -4], [19, -3], [40, -4], [50, -3], [84, -4], [93, -3]],
    bounds: { minX: -40, maxX: 135, maxY: 60 },
    camera: { offset: [9, 7, 21], roll: 0, fov: 45 },
  },
  {
    id: 28,
    name: 'Simon Says',
    tagline: 'Simon says',
    width: 100,
    halfDepth: 4,
    // Start island, then a LARGE second island with two coloured platforms (green and yellow, `simon.platforms`) and a big black SCREEN standing behind them (`simon.screen`, drawn
    // behind the flight plane so it never blocks the view). When you get near it (`simon.near`) the screen wakes up and plays a random colour pattern one colour at a time; once it
    // says "YOUR TURN" you must land on the platforms in the same order. Three rounds: 1 colour, then 2, then 3 (the pattern grows and is replayed each round). A correct round
    // shows a thumbs-up; landing on the wrong platform shows a thumbs-down and destroys the rocket. Re-rolled on every restart. No goal block: finishing round 3 wins.
    // Logic: `Lander.updateSimon` / `checkSimon` in js/physics.js; the screen (a canvas texture) in world.js (`setScreen`).
    heights: fromSegments(100, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [28, 30, 2], [30, 94, 3], [94, 96, 2]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: -50, x1: -46 },         // (unused: noGoal)
    noGoal: true,
    simon: {
      platforms: [{ id: 'green', x0: 41, x1: 45 }, { id: 'yellow', x0: 63, x1: 67 }],
      screen: { cx: 54, w: 18, h: 9, y: 4.2, z: -4 }, near: 26, rounds: 3,
    },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Watch the screen, then land on the colours in the same order!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Watch the screen, then land on the colours in the same order!' },
    trees: [[3, -3], [12, -4], [16, -3], [34, -4], [78, -4], [86, -3], [91, -4]],
    bounds: { minX: -40, maxX: 130, maxY: 60 },
    camera: { offset: [9, 7, 23], roll: 0, fov: 45 },
  },
  {
    id: 29,
    name: 'Insert a Coin',
    tagline: 'Insert a coin!',
    width: 56,
    halfDepth: 4,
    // Retro 2D side-scroller: three islands in a row, ALL visible on screen at once (the camera is fixed and square-on, `camera.fixed`, and the picture is drawn low-res and
    // pixelated, `retro`). Fly through the spinning gold coins (`coins`, each { x, y } in blocks; picked up within ~1.35 blocks of the rocket) - they are optional, the win count is
    // shown on the result screen. Fuel bar as in level 6: thrusting burns it, stand landed on a blue pad (`fuelPads`) to refill it. Land on the black & white block on island 3.
    // Logic: `Lander.collect` (js/physics.js); coins drawn by `world.setCoins` (js/world.js); fixed camera / pixel look / result text in js/main.js.
    heights: fromSegments(56, [[0, 2, 1], [2, 13, 3], [13, 15, 2], [20, 22, 2], [22, 33, 3], [33, 35, 1], [40, 42, 2], [42, 53, 3], [53, 55, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 46, x1: 50 },           // on the THIRD island
    fuel: { max: 100, burn: 19, refill: 22 },
    fuelPads: [{ x0: 9, x1: 13 }, { x0: 26, x1: 30 }],
    coins: [
      { x: 9, y: 7.5 }, { x: 11.5, y: 9.5 }, { x: 14, y: 9.5 }, { x: 16.5, y: 10.5 }, { x: 18.5, y: 9.5 },
      { x: 21.5, y: 8 }, { x: 24, y: 6.5 }, { x: 27, y: 9.5 }, { x: 30, y: 8 }, { x: 33, y: 9.5 },
      { x: 36, y: 10.5 }, { x: 38.5, y: 9.5 }, { x: 41.5, y: 8 }, { x: 44, y: 6.5 }, { x: 47, y: 9 },
    ],
    retro: true,
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Grab the coins, refuel on the blue pads, land on the black &amp; white block' },
    trees: [],
    bounds: { minX: -1, maxX: 57, maxY: 25 },    // = the edges of the screen
    camera: { offset: [0, 0, 40], roll: 0, fov: 45, fixed: { cx: 28, cy: 9, halfW: 32, halfH: 14 } },
  },
  {
    id: 30,
    name: 'Toasting',
    tagline: "Fast! I'm already late.",
    ...TOAST_MAP,
    // A slice of bread falls onto the plate next to you. Aim the rocket's FLAME at it: every column of the bread has a toast level 0..1 (cream -> golden -> brown -> black).
    // The flame heats the bread where it points (closer = hotter, `reach` = how far the flame reaches, `rate` = heat/s point-blank, `sigma` = how wide the heated spot is, in blocks).
    // Do nothing and nothing happens. Win when BOTH ends (the first/last `end` columns) are on average at `win` (golden brown); if any spot reaches 1 (black) the toast is burnt = fail.
    // Physics: `Lander.updateToast` (js/physics.js); the bread and its colours: `world.setToast` (js/world.js).
    toast: { x0: 8, x1: 16, top: 4, thick: 2, reach: 5.5, rate: 0.9, sigma: 1.3, end: 3, win: 0.6 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; Toast both ends of the bread with your flame: brown is good, black is burnt!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; Toast both ends of the bread: brown is good, black is burnt!' },
  },
  {
    id: 31,
    name: 'Ligma Gate',
    tagline: 'Nice try',
    width: 104,
    halfDepth: 4,
    // Start island, then ONE LONG goal island (x 34-98). The black & white pad runs away on its own: when you get within `flee` blocks it scurries away from you along the island
    // (`speed` blocks/s, faster the closer you are) and stops when it reaches the island's edge (`min` / `max` = the furthest left / right x it can reach). Trap it against an edge and land on it.
    // Logic: `Lander.updateRunner` (js/physics.js); the pad is drawn like a `goalMoves` pad and slid every frame with `world.setGoalX`.
    heights: fromSegments(104, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 98, 3], [98, 100, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 62, x1: 66 },           // where the pad starts (it moves)
    runner: { min: 35, max: 97, flee: 12, speed: 6.5 },
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; The landing pad runs away from you: trap it against the edge of the island!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; The landing pad runs away: trap it against the edge of the island!' },
    trees: [[3, -3], [12, -4], [16, -3], [40, -4], [52, -3], [72, -4], [84, -3], [94, -4]],
    bounds: { minX: -40, maxX: 150, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },
  {
    id: 32,
    name: 'Rainy Window',
    tagline: "Rain, it's done bro! 👍",
    width: 58,
    halfDepth: 4,
    // Same islands as level 2, but you are watching from behind a rainy window (`rain: true`): a canvas laid over the game (js/rain.js) draws raindrops that slide down the glass
    // (each one is a tiny upside-down lens of the scene), small droplets, streaks and a window frame; the whole picture is blurred a little (CSS, `body.rainy`), and a soft rain loop plays
    // (`Sfx.setRain`, synthesized). Grey rainy sky. No wind, no tricks: you just land by feel.
    heights: fromSegments(58, [[0, 2, 1], [2, 18, 3], [18, 20, 2], [32, 34, 2], [34, 54, 3], [54, 56, 1]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: 42, x1: 46 },
    rain: true,
    howto: { desktop: 'A / D or ← → to rotate &nbsp;·&nbsp; ↑ to thrust &nbsp;·&nbsp; The window is rainy: land by feel!', touch: 'Hold ◀ ▶ to rotate &nbsp;·&nbsp; Tap &amp; hold anywhere to thrust &nbsp;·&nbsp; The window is rainy: land by feel!' },
    trees: [[3, -3], [12, -4], [16, -3], [35, -4], [38, -3], [50, -4], [52, -3]],
    bounds: { minX: -40, maxX: 100, maxY: 60 },
    camera: { offset: [7, 5.5, 15], roll: 0, fov: 45 },
  },

  {
    id: 33,
    name: "I'm Tired",
    tagline: 'Build it. Weather it. Land it.',
    width: 100,
    halfDepth: 4,
    // Architect level: only the start island exists at first. The player places a cannon ship, a wall pillar and the winning-pad island
    // (left/right move the cursor, thrust places), then picks the weather the same way. After that the rocket flies with normal controls.
    // Placement must not overlap the start island or earlier pieces (`arch.overlap` / `Lander.archValid`).
    heights: fromSegments(100, [[0, 2, 1], [2, 18, 3], [18, 20, 2]]),
    start: { x0: 5, x1: 8 },
    goal: { x0: -80, x1: -76 },
    noGoal: true,
    trees: [[3, -3], [12, -4], [16, -3]],
    bounds: { minX: -40, maxX: 140, maxY: 55 },
    camera: { offset: [9, 7, 22], roll: 0, fov: 45 },
    architect: {
      minX: 28,
      maxX: 88,
      snap: 2,
      // order of pieces to place
      steps: ['ship', 'wall', 'goal', 'weather'],
      ship: { w: 8, y: 1.5, cannons: [{ x: 0.9 }, { x: 2.6 }, { x: 4.3 }, { x: 6.0 }] },
      wall: { w: 2, h: 14 },
      goal: { islandW: 14, padW: 4, h: 3 },
      weathers: [
        { id: 'day', label: 'Day time' },
        { id: 'cloudy', label: 'Cloudy time' },
        { id: 'wind', label: 'Air flowing' },
        { id: 'night', label: 'Night time' },
      ],
      // mild wind used when "Air flowing" is chosen
      wind: { dir: -1, a0: 0.8, a1: 5.5, y0: 3, y1: 24, thrustMin: 0.62 },
      // light volleys once the ship is placed and play begins
      volleys: { first: 4.0, gap: [2.8, 4.0], aim: 0.75, safeX: 24 },
    },
    howto: {
      desktop: '← → move the piece &nbsp;·&nbsp; ↑ place it &nbsp;·&nbsp; Ship → wall → winning pad → weather, then fly and land!',
      touch: '◀ ▶ move the piece &nbsp;·&nbsp; Hold to place &nbsp;·&nbsp; Ship → wall → winning pad → weather, then fly and land!',
    },
  },
];
