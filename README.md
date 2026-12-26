# best-open-world-game-20261224-0000

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/Zaianlpfp/best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/Zaianlpfp/best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**SPORELIGHT — The Forest That Woke at Dusk.** A bioluminescent mushroom
forest, crossed three ways. You are Noa, spore-keeper of Glowcap Hollow, and
the Heartcap — the great chimecap on its isle — has slept for a hundred years,
and the forest with it. Cross a 96×96-tile isometric open world **on foot, by
firefly beetle-cart and by lily skiff** to wake it — then climb Mooncap Spire
so the spire chime can answer, and a thousand caps bloom at once.

## The crossing

Six linked quests carry you across the whole map, each leg teaching a new way
to travel:

1. **The Elder's Request** — speak with Elder Yara in Glowcap Hollow
2. **Glowpetals for the Road** — gather 3 glowpetals in the clearing
3. **The Firefly Delivery** — drive the beetle-cart over the river bridge to the Firefly Dock
4. **Heart of the Falls** — take the prism-heart at Prism Falls, past the bramble imps
5. **Sail to the Heartcap** — sail the lily skiff from Moonmilk Harbor and wake the chimecap
6. **The Spire Answers** — climb Mooncap Spire at night and ring the spire chime

Eight named landmarks (Glowcap Hollow, Velvet Understory, Firefly Dock, Prism
Falls, Moonmilk Harbor, Heartcap Isle, Mooncap Spire, Glowpetal Clearing) are
discovered as you reach them, drawn on a live minimap and a full-screen map
(**M**) with the golden quest route, and connected by glowcap-lit paths and
plank bridges over a river that flows into Moonmilk Lake.

## A forest that glows back

- **Giant glowcap mushrooms** tower over the understory — magenta, violet,
  teal and coral caps with luminous gills and pulsing spots — among
  violet-teal conifers, while **spore motes drift through the air** day and
  night and fireflies rise at dusk. Eight **colossal elder caps**, three
  storeys tall with a lantern-lit door and round window in the stem and
  glow-orbs hung from the rim, give every valley a skyline; the
  **Heartcap herself** — a colossal rose cap with a pulsing heart spot —
  towers over her isle pavilion, and **Mooncap Spire** is a violet crystal
  fang with cyan-lit facets and moon shards orbiting its tip
- The **beetle-cart is a beetle**: an iridescent teal-to-violet shell with
  firefly spots, six paddling legs, gauze wings, and lantern antennae,
  harnessed ahead of its bed and wing-sail. The **lily skiff** rides a
  living lily pad under a pink petal sail, a lotus in full bloom on her bow
- **Three ways to travel** — walk/run with stamina, drive the firefly
  beetle-cart (boost with Shift), sail the lily skiff up the river and across
  the lake; each vehicle has its own physics, wake/dust trail and terrain rules
- **Eight forest folk** with names, homes and dialogue — each recognisable at
  a glance: Bram in cap-baker's hat and flour apron, Elder Yara with grey bun
  and glowing staff, little Moth in a red cap, Captain Luma, goggled Jun,
  hooded Warden Vesper… Noa carries a spore lantern everywhere
- **Bramble-imp combat** — sword swings with arcs and knockback, hearts,
  coins, breakable clay pots, and a glowcap-carried rescue if you fall; imps
  differ by zone (mist, frost) and the Prism Falls nest guards a hulking
  violet King Bramblecap with a spore crown
- **12 hidden moon spores**, glowpetals, coins and a saved progress file
- **A full day in four minutes** — violet dawn, teal noon, pink dusk, a night
  of aurora ribbons over Mooncap Spire; weather rolls in (breeze, rain),
  butterflies drift over the flowers, a bird flock crosses the forest, and
  sporefall drifts on the high spire, whose cyan-and-pink spore veins glow
  through its pale crown
- **Procedural everything** — terrain blended on smooth noise patches (no
  checkerboard), a depth-graded river and lake with foam shorelines, cobbled
  paths, jewel-roofed cottages with striped awnings and flower boxes, a
  turning windmill, a moored sky-balloon, a waterfall, prisms, prayer flags
  and braziers; the beetle-cart's sail bears a firefly emblem, the skiff's a
  pink cap; synthesized WebAudio chimes, pickups and splashes
- Title screen, quest tracker with distance, golden route dots and an
  objective beacon, dialogue boxes, landmark banners, pause/help/map
  overlays and a Night of a Thousand Caps ending with your run stats

## Controls

| Key | Action |
|---|---|
| WASD / arrows | walk, drive, sail (screen-relative) |
| Shift | run / cart boost / catch the wind |
| E | talk · drive the beetle-cart · sail the skiff · wake the Heartcap |
| Space / J | swing your blade |
| M | full map with the golden route |
| H / P | help / pause (R restarts from pause) |

## Run it

Static files, no build step, no network: serve `game/` with any static
server (or open `game/index.html`) in desktop Chrome.
`MAKEFUN_OUTPUT_DIR=out node main.ts` writes the hand-in bundle
(game + screenshots + dossier) exactly as the grader receives it.
Screenshot scenes: `game/index.html?shot=cover|cart|skiff|peak`.

One self-contained HTML file (~1,300 lines), zero assets, zero dependencies.
MIT licensed.
