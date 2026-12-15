# Twin Pictures — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yosh1o0/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yosh1o0/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Three pairs of almost-identical pictures — a harbour at morning, a corner
bakery, and a sunny garden — each hiding exactly **eight differences**.
Click a spot where the twins disagree, on either picture, and it is circled
in green on both. A big counter always shows how many are still hiding.

Built for the [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
"Make the best spot the difference game" bounty.

## How to play

- **Mouse / touch:** click either picture where it differs from its twin.
  Clicking an already-circled difference costs nothing.
- **Keyboard:** arrow keys or WASD move the crosshair, Enter (or Space)
  guesses, Tab switches between the two pictures, Shift moves finely.
- **H** spends one of three hints (a dashed gold ring circles a hiding
  spot, −40 points), **P** pauses (the pictures are covered), **R**
  restarts the scene, **M** mutes, **1–3** jump between scenes.
- Each scene is timed (3:00, 3:00, 3:30). A wrong click costs 5 seconds
  and 25 points and breaks your combo; consecutive finds pay a growing
  bonus, and finishing early converts leftover time and unused hints
  into points. Clear all three scenes to win the set.

## How it is built

Everything is one self-contained `game/index.html` — no network, no
external assets, no libraries. Each scene is a single table of SVG shapes
rendered twice; the right-hand copy applies per-shape `alt` overrides, so
the two pictures are guaranteed identical except exactly where a
difference is declared. That makes every difference fair, clickable on
either side, and impossible to drift out of sync with the art. Sound is a
few WebAudio beeps; nothing is loaded from anywhere.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or just open `game/index.html` in a browser. The entry program
(`node main.ts`, Node 22+) copies `game/` and `screenshots/` to the output
directory and writes the make.fun dossier; locally that is
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

Screenshot staging: `?shot=start|play|bakery|garden` pre-marks a few finds
so a still frame shows the green markers, the remaining counter, and the
differences still hiding.

## License

MIT — see [LICENSE](LICENSE).
