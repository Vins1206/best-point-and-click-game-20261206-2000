# The Lantern Keeper's Last Night

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Vins1206/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Vins1206/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). One painted dusk scene, one apprentice keeper, one dying beacon — and a fog fleet on the rocks.

**The story:** Mara, apprentice to Old Bram, keeper of the Greyhook light, must relight the beacon before the fog fleet reaches the rocks. Talk to Bram (he remembers everything you do), find the brass lantern, oil it, and carry the flame to the lighthouse door.

**Puzzles, solved from the story, not by combining everything with everything:** Bram tells you what the beacon needs; the oil can only helps the lantern; the lantern only belongs in the lamp room. Wrong pairings get story answers, not silence.

## How to play

Serve `game/` with any static server and open `game/index.html` in desktop Chrome — no network, no build step:

```sh
node serve.ts
# open http://localhost:8080
```

- **Mouse:** click a hotspot to walk Mara there and use it. Hovering a hotspot changes the cursor (eye / hand / talk) and names it. Click an inventory object to select it, then click a hotspot to use it there.
- **Keyboard:** `Tab` / `Shift+Tab` cycle hotspots, `Enter` uses the highlighted one, `1` / `2` select an inventory object, `I` toggles the inventory strip, `Esc` closes dialogue.
- **Goal:** light the beacon. Bram, the telescope and the cottage all carry hints.

## Layout

- `main.ts` — Node 22 hand-in program: copies `game/` + `screenshots/` to `/output` and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.
- `game/index.html` — the page; loads the game sources below, nothing else.
- `game/styles.css` — page chrome, dialogue box, inventory strip, hotspot labels.
- `game/src/main.js` — boot, game loop, click / keyboard routing.
- `game/src/scene.js` — the painted scene: dusk sky, sea, cliff, lighthouse, cottage.
- `game/src/characters.js` — Mara and Bram: drawn, walking, idle.
- `game/src/hotspots.js` — hotspot shapes, hover glow, cursor names.
- `game/src/dialogue.js` — dialogue lines; Bram remembers your milestones.
- `game/src/inventory.js` — inventory strip, selecting and combining objects.
- `game/src/puzzles.js` — puzzle state machine and the win condition.
- `game/src/audio.js` — tiny WebAudio bleeps (no audio files).
- `game/src/shots.js` — screenshot states (`?shot=1..4`): the same states play reaches.
- `screenshots/` — 4 real renders of the game's own code in desktop Chrome.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## Screenshots

1. `1-cover.jpg` — the cove at dusk, Bram's warning, lantern and oil in hand.
2. `2-dialogue.jpg` — Bram remembers: the lantern is already oiled.
3. `3-puzzle.jpg` — the oiled lantern at the lighthouse door.
4. `4-finale.jpg` — the beacon burns again; the fog fleet turns away.
