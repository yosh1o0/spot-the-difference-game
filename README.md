# spot-the-difference-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yosh1o0/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yosh1o0/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Pictures** — a spot-the-difference game. Two near-identical
hand-painted scenes sit side by side; find every deliberate lie before the
clock runs out. Three levels — Harbor Morning (8 differences), The Corner
Bakery (9) and Garden Party (10) — each painted entirely in code on a
canvas, twice, with a handful of details quietly changed.

- Found differences get a green ring and check on **both** pictures, with a
  big counter of how many are still hiding
- Timer bar, score with streak bonuses, time bonus for finishing early
- Three hints per level pulse a ring around one hiding difference
- Wrong clicks cost 5 seconds and 25 points; misses are counted
- Mouse (hover magnifier, click either twin) and keyboard (arrow-key
  crosshair, Tab switches picture, Enter guesses, H/P/R/M)
- Generated sound effects, pause, restart, level unlocks, best-score memory
- One self-contained `game/index.html`, no network, no external assets

## Run it

```sh
# play: open game/index.html in a desktop browser (or: node serve.ts)
# hand in / verify the dossier:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
