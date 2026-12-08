# Land the Rocket

A low-poly, voxel-style 2.5D side-scroller. Fly the rocket from the start pad and land it on the **black & white block**.

## Controls
| Key | Action |
|---|---|
| `A` / `D` or `←` / `→` | Rotate |
| `↑` (or `W` / `Space`) | Thrust (unlimited) |
| `R` | Restart · `Esc` pause / resume |

Phones and tablets are detected automatically: ◀ ▶ buttons appear on screen and you press and hold **anywhere else on the screen** to thrust (on desktop with a mouse, clicking and holding the rocket works too). Best played in landscape. There is no HUD: only a how-to-play line on the home screen, and a "Level 1 / Try to land!" intro when you press Play. Crashing snaps a Polaroid-style photo captioned "Mission failed!" and winning snaps one captioned "Perfect Victory!" (photo on the left, buttons on the right), plus a random humor line.

## Pause
The ☰ button (top right) pauses the game and opens a menu with **Retry** and **Menu**; the **← Back** button (top right) or `Esc` resumes.

## Landing rules
Land upright on both fins. If the rocket leans too far (more than ~20°) or only one fin is on solid ground, it loses balance and tips over; if the top of the rocket touches the ground it is destroyed. Falling faster than ~15 units per second also crashes it. Water and walls crash it too.

## ⚠️ Important rules (read before changing anything)
1. **Trees must NEVER block the player's view of the rocket.** They are decoration only and always sit on the far side of the flight plane (behind the rocket, away from the camera). `world.js` enforces this automatically, but keep it in mind for every level and camera angle.
2. **Never make a new level without the author's permission.**
3. **Humor lines are written only by the author.** `js/lines.js` holds the random lose/win lines; never invent or edit them without being given them.

## Run it
It uses ES modules, so serve the folder (opening `index.html` directly won't work):

    python3 -m http.server 8000   # then open http://localhost:8000

or enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Project layout
- `js/lines.js` – the author's random crash/win humor lines
- `js/levels.js` – level data (column heights, start/goal blocks, camera angle/roll per level)
- `js/world.js` – builds voxel terrain, water, trees, goal beacon
- `js/physics.js` – lander physics and landing rules
- `js/rocket.js`, `js/effects.js` – rocket model + flame, particles/explosions
- `js/sky.js` – sky gradient and drifting block clouds
- `assets/Space_rocket.blend` – source rocket; `assets/rocket.json` is the mesh converted for the web
- `vendor/fonts/` – Lilita One (buttons/text) and Gochi Hand (photo caption/lines), both SIL OFL, licenses included
- `vendor/` – three.js (MIT)

## Adding a level
**Only with the author's permission.** Add an entry to `LEVELS` in `js/levels.js`. Set `camera.roll` (radians) or a different `offset` for tricks like the "Disoriented" level.

## Levels
1. **First Flight** – "Try to land!" (same island).
2. **Island Hop** – "Warm up!" The goal is on another island; a glowing arrow on the start island points the way.
3. **The Gate** – "Adjusting Piece". The goal is on another island, with a tall stone gate on a rock islet in between. The only way through is the low door under the gate; going over the top is impossible (the gate is taller than the airspace limit, so flying that high crashes). Levels can use `ceil` (+ `wallTop`) in `js/levels.js` for this.
4. **Tight Squeeze** – "Ring of Rocket". Start island → water → a small rock islet carrying a thin (2-block) stone wall → water → goal island. The wall has a 2×3 hole through it, high above the islet. Standing up the rocket is ~2.6 tall (needs near-perfect height control to squeeze through), lying down it is only ~1.3 tall, so the easy way is to turn it sideways, nose first, and fly through. Touching the wall crashes the rocket. Flying over is impossible (the wall is taller than the airspace limit). Tuning (`wall`, `ceil`, `heights`, `wallTop` in `js/levels.js`): move the hole by changing `lo`/`hi`, and make it easier/harder by changing the gap between them (keep `lo` equal to the wall columns' height and `ceil` equal to `hi`).
5. **Trust Issues** – "Don't trust everything!" Same island as level 1, but when you come in to land and get close above the black & white block it slips away (`goalMoves` in `js/levels.js`), so you can never relax: keep flying and land on its new spot.
6. **Hungry Rocket** – "Run-Eat-Run". Four islands in a row; the goal is on the fourth. A yellow fuel bar sits at the top of the screen: thrusting burns it fast, and at 0 the engine dies. Blue pads on islands 2 and 3 refill it while you stay landed on them (slowly, but quickly enough to be worth it). Tuning (`fuel` / `fuelPads` in `js/levels.js`): `max`, `burn`, `refill` (burn is 19/s: a full tank is ~5.3 s of thrust, not enough to reach the goal without refuelling).
7. **Pressure Plate** – "Think outside the box!" A red pad opens a tall gate only while you stay landed on it; take off and it drops fast. The gate is far taller than the screen but not infinite: flying over the top works (nothing on screen hints at it). Tuning (`gate` in `js/levels.js`): `openH`, `openSpeed`, `closeSpeed`, `top`. Level IDs are used for the level-select slots.
8. **Night Flight** – "Grandpa session!" Pitch dark: no sun, no sky light. The only light is a short-range warm glow that follows the rocket's flame while you thrust (and a flash when you crash or win). There are four islands in a row. The start pad is plain grass and the beacon is off; the black & white goal pad is drawn on the THIRD island but the night is so dark it blends into the land until your flame lights it, so you have to land around and find it; the goal is on on the THIRD island (not the last one), so you have to land around and find it. Switched on with `night: true` in `js/levels.js`; lighting in `applyMood` in `js/main.js` (glow range/strength are the `26` and `24` there).
9. **Windy Day** – "It's cold today." Like level 2, but a steady crosswind blows away from the goal (towards the left). It is gentle at ground level and gets much stronger the higher you go, and the engine gets weaker up high too (down to 58% thrust). White streaks drifting through the sky show the wind direction and strength. Tuning (`wind` in `js/levels.js`): `dir` (-1 left / +1 right), `a0` (push near the ground), `a1` (push at the top), `y0`/`y1` (heights where the ramp starts/ends), `thrustMin` (engine power at the top). Physics in `js/physics.js` (`windAccel`, `thrustFactor`), streaks in `js/wind.js`.
10. **Gale Force** – "I SAID IT'S VERY COLD!!!" Same as level 9 but the wind blows the other way (towards the goal and past it), so climbing too high carries you far beyond the goal island.
11. **Slingshot effect** – "This is why you shouldn't skip physics class." The rocket sits in a metal ring above the start island and spins on its own (random start angle). Hold thrust: the spin freezes and a POWER meter at the top fills (green → yellow → orange → red). Release to fire the rocket along its nose (speed 4-22, set by how long you held). There is no engine after launch, only left/right rotation to land upright on the far island's black & white block.  Winning works like every other level: land upright on the black & white block (normal size). Landing on any other block just leaves you parked (no engine), so press R to retry. Tuning (`sling` / `landing` / `goal` in `js/levels.js`): `spin` (rad/s), `chargeTime` (s to full power), `vMin`/`vMax`, `h` (ring height); `landing` widens the safe landing speeds. Physics in `js/physics.js` (`updateSling`), ring in `js/world.js`, meter in `js/main.js` + `#power` in `index.html`.
12. **Upside Down** – "There's a glitch in the software." Normal physics, but the camera is rolled 180° (`camera.roll: Math.PI` in `js/levels.js`), so the world looks flipped: gravity seems to pull up the screen and the goal seems to be on the left. Three islands in a row; the black & white goal is on the third one.
13. **Moving Island** – "Why won't it stay still?" The goal island drifts left and right over the water (~7 blocks/s at its fastest) and carries the rocket with it while you stand on it. Landing speed is measured relative to the island, so match its speed to touch down softly. Set by `mover: { bx, heights, amp, period }` in `js/levels.js` (swing size and speed are `amp` and `period`); physics in `Lander.updateMover` / `H` / `V`, drawing in `world.setMover`.
14. **Low Ceiling** – "Duck!" Three islands in a row, goal on the third, with a stone roof over the whole level just above the islands (`ceil` = 7, islands are 3 high). Touching it crashes the rocket, so you can't climb: skim along under it, or turn the rocket sideways like in level 4. The roof is drawn behind the rocket (`ceilK`) so it never hides it; no trees on this level.
15. **Lost Rocket** – "The Lost rocket". Same islands as level 2, but the camera starts parked over the goal island and the rocket sits on the far island, off screen: fly blind from muscle memory. The camera starts following the rocket again when it reaches `blind.revealX` (`blind: { camX, revealX }` in `js/levels.js`). Every crash photo on this level is an empty shot of the scene captioned "WHERE IS THE ROCKET!!?" (set in `showResult` / `snapPhoto` in `js/main.js`).
16. **Mirror Mirror** – "Copycat!" (tagline is a placeholder, change it freely). Same islands as level 2 plus a 7-high stone pillar standing in the water between them. A pale, see-through ghost rocket starts on the goal pad and copies everything you do in reverse (same thrust, **left/right swapped**), so it flies towards you as you fly towards it. It uses the same physics and crash rules as you and is solid: touching it destroys your rocket. A perfect mirror would always meet you head-on over the water, so the trick is to make it crash first: fly low over the water so the ghost smashes into the pillar (it explodes and is gone), then climb over the pillar and land on the black & white block. Flying high lets the ghost clear the pillar, and you collide in mid-air. Set by `mirror: { axis }` in `js/levels.js` (the ghost starts at the player's start pad reflected across `axis`); `tall` marks the pillar columns (drawn behind the flight plane, collision height still comes from `heights`). The ghost is a second `Lander` fed reversed inputs (`main.js`), rocket-vs-rocket contact is `rocketsTouch` in `js/physics.js`, and the pale look is `RocketView(geometry, true)` in `js/rocket.js`.
17. **Tower Landing** – "Don't look down!" You start at sea level; the goal is the tiny 2-block-wide top of a very tall, thin stone tower (32 high). The wind blows back towards the start and gets stronger the higher you climb, like levels 9/10, and the engine weakens with height, so you have to fight it all the way up and then land with almost no margin (the pad is barely wider than the rocket's fins). Set by `wind` / `tall` / `tallK` / `goal` in `js/levels.js`; `tallK` is which Z rows the tower fills, and a `tall` pillar can carry the goal (checker pad drawn in `js/world.js`).
18. **Storm Cloud** – "It's a bit cloudy". Three islands in a row; the goal is on the THIRD, which drifts left and right like level 13. Dark clouds drift around behind you. Every 6 seconds (counted from when you press Play) the clouds flash and thunder rolls: if the rocket is **in the air** at that moment it is struck and destroyed; standing on the ground (any island, including the moving one) is safe. The clouds flicker faintly a few times just before each strike as a warning. Set by `storm: { period, warn }` and `mover` in `js/levels.js`; strike logic is `Lander.updateStorm` in `js/physics.js`, clouds / bolt in `js/world.js`, flash + overlay in `js/main.js` (`#stormFlash` in `index.html`), dark sky in `js/sky.js`, and the thunder is synthesized in `Sfx.thunder` (`js/audio.js`), so no extra audio file is needed.
19. **Wobbly Rocket** – "Who left the fins loose?" Same islands as level 2, but the rocket is unstable in flight: any tilt feeds on itself and a slow nudge keeps knocking it off balance, so left alone it spins out of control within about 3 seconds. You have to keep correcting it the whole way (your turning is faster than the wobble, so it is always beatable). Set by `wobble: { k, bias, freq }` in `js/levels.js` (`k` = extra spin per radian of tilt, `bias` / `freq` = size / speed of the nudge); applied in `Lander.sub` in `js/physics.js`. On the ground the rocket sits still.
20. **Two Rockets** – "Double trouble." You fly two rockets at once with one set of controls. Rocket 1 (normal colours) starts on island 1 and lands on the black & white block of island 3; rocket 2 (green tint) starts on island 2 and lands on its own block on island 4 (higher and further away; its beam is light green). Both rotate and thrust together. A rocket that lands on its own block stops listening, so the other becomes yours alone; if EITHER rocket crashes the mission fails, and you win when both are parked on their blocks. Because both fly the same moves from different spots, one often touches down first on the wrong island; thrusting again lifts it off. The camera follows the pair and zooms out as they drift apart. Set by `twin: { start, goal }` in `js/levels.js`; the second `Lander`, win/lose rules and camera are in `js/main.js` (`duo`, `winRun`, `zoomTarget`), pads and beams in `js/world.js`, and the tint is `RocketView(geometry, false, tint)` in `js/rocket.js`.

## Sound
- `assets/audio/thrust.mp3` plays while the up button / thrust is held. The first ~1s is the engine start; if thrust is held past the clip's end it keeps looping from the 1-second mark, with the next segment overlapping and cross-fading so the loop is seamless.
- `assets/audio/explosion.mp3` plays on every crash.
- Thunder (level 18) is generated with Web Audio in `Sfx.thunder`: a crack plus two layers of low rumble.
- Audio is unlocked on the first key press / tap (browser autoplay rules). Code lives in `js/audio.js`.
