# Land the Rocket

A low-poly, voxel-style 2.5D side-scroller. Fly the rocket from the start pad and land it on the **black & white block**.

## Controls
| Key | Action |
|---|---|
| `A` / `D` or `←` / `→` | Rotate |
| `↑` (or `W` / `Space`) | Thrust (unlimited) |
| `R` | Restart · `Esc` back to menu |

Phones and tablets are detected automatically: ◀ ▶ buttons appear on screen and you press and hold the rocket itself to thrust (clicking and holding the rocket with a mouse works too). Best played in landscape. There is no HUD: only a how-to-play line on the home screen, and a "Level 1 / Try to land!" intro when you press Play. Crashing snaps a Polaroid-style photo captioned "Mission failed!".

## Landing rules
Touch down on both fins, upright (< 20° tilt), with vertical speed < 5.5 and sideways speed < 3.5. The HUD shows **SAFE TO LAND** when you're within limits. Water, walls and the rocket body hitting the ground = crash.

## Run it
It uses ES modules, so serve the folder (opening `index.html` directly won't work):

    python3 -m http.server 8000   # then open http://localhost:8000

or enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Project layout
- `js/levels.js` – level data (column heights, start/goal blocks, camera angle/roll per level)
- `js/world.js` – builds voxel terrain, water, trees, goal beacon
- `js/physics.js` – lander physics and landing rules
- `js/rocket.js`, `js/effects.js` – rocket model + flame, particles/explosions
- `js/sky.js` – sky gradient and drifting block clouds
- `assets/Space_rocket.blend` – source rocket; `assets/rocket.json` is the mesh converted for the web
- `vendor/` – three.js (MIT)

## Adding a level
Add an entry to `LEVELS` in `js/levels.js`. Set `camera.roll` (radians) or a different `offset` for tricks like the "Disoriented" level.
