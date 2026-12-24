# best-open-world-game-20261224-0000

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Zaianlpfp/best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Zaianlpfp/best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**EMBERVALE — The Sunken Bell.** One valley, crossed three ways. You are Wren,
bell-ringer of Lantern Village, and the Sunken Bell has slept for a hundred
years. Cross a 96×96-tile isometric open world **on foot, by solar cart and by
river skiff** to wake it — then climb Ember Peak so the shrine can answer.

## The crossing

Six linked quests carry you across the whole map, each leg teaching a new way
to travel:

1. **The Elder's Request** — speak with Elder Mara in Lantern Village
2. **Sunpetals for the Road** — gather 3 sunpetals in the meadow
3. **The Solar Delivery** — drive the solar cart over the river bridge to the Sky Dock
4. **Crystal of the Falls** — take the bell-crystal at Crystal Falls, past the thorn sprites
5. **Sail to the Sunken Bell** — sail the skiff from Ember Harbor and ring the isle bell
6. **The Peak Answers** — climb Ember Peak at night and ring the shrine bell

Eight named landmarks (Lantern Village, Mistwood, Sky Dock, Crystal Falls,
Ember Harbor, Sunken Bell Isle, Ember Peak Shrine, Sunpetal Meadow) are
discovered as you reach them, drawn on a live minimap and a full-screen map
(**M**) with the golden quest route, and connected by lamp-lit roads and
bridges over a river that flows into Ember Lake.

## A living vale

- **Three ways to travel** — walk/run with stamina, drive the solar cart
  (boost with Shift), sail the skiff up the river and across the lake; each
  vehicle has its own physics, wake/dust trail and terrain rules
- **Eight villagers** with names, homes and dialogue — each recognisable at a
  glance: Tomas in chef hat and flour apron, Elder Mara with grey bun and
  glowing staff, little Pip in a red cap, Captain Rho, goggled Jun, hooded
  Warden Ash… Wren carries the village lantern everywhere
- **Thorn-sprite combat** — sword swings with arcs and knockback, hearts,
  coins, breakable clay pots, and a lantern-carried rescue if you fall;
  sprites differ by zone (mist, frost) and the Crystal Falls nest guards a
  hulking violet Bramble with a thorny crown
- **12 hidden star shards**, sunpetals, coins and a saved progress file
- **A full day in four minutes** — dawn, noon, golden dusk, lamp-lit night
  with fireflies and aurora ribbons over Ember Peak; weather rolls in
  (breeze, rain), butterflies drift over the flowers, a bird flock crosses
  the vale, and snow falls on the high peak
- **Procedural everything** — terrain blended on smooth noise patches (no
  checkerboard), a depth-graded river and lake with foam shorelines, cobbled
  roads, autumn and blossom trees among the green, snow-capped pines and
  rocks, and Ember Peak itself: a sleeping volcano whose geothermal cracks
  glow orange through the snowfield at night. Houses with timber beams,
  striped awnings and flower boxes, a turning windmill, a moored
  sky-balloon, a waterfall, crystals, prayer flags and braziers; the solar
  cart's sail bears a sun emblem, the skiff's a golden bell; synthesized
  WebAudio bells, pickups and splashes
- Title screen, quest tracker with distance, golden route dots and an
  objective beacon, dialogue boxes, landmark banners, pause/help/map
  overlays and a Festival of Embers ending with your run stats

## Controls

| Key | Action |
|---|---|
| WASD / arrows | walk, drive, sail (screen-relative) |
| Shift | run / cart boost / catch the wind |
| E | talk · drive the cart · sail the skiff · ring a bell |
| Space / J | swing your blade |
| M | full map with the golden route |
| H / P | help / pause (R restarts from pause) |

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome.
`MAKEFUN_OUTPUT_DIR=out node main.ts` writes the hand-in bundle
(game + screenshots + dossier) exactly as the grader receives it.
Screenshot scenes: `game/index.html?shot=cover|cart|skiff|peak`.

One self-contained HTML file (~1,000 lines), zero assets, zero dependencies.
MIT licensed.
