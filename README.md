# project-best-point-and-click-game-20261206-2000

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/argaromit-lab/project-best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/argaromit-lab/project-best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original illustrated point-and-click mystery about an undeliverable letter, a stopped coastal clock and a lighthouse keeper waiting in the tide's reflections.

## Play

Serve the `game/` directory with any static HTTP server, then open its local address in a desktop browser. For example:

```sh
python -m http.server 8000 --directory game
```

The game makes no network requests. Click a place to inspect it; select an object before clicking a place to use it. The journal, hints and pause controls stay available throughout the route.

All active visual assets were rebuilt from original local drawings, without taking
images from reference material. See `art-src/ASSETS.md` for the reproducible art
pipeline. Puzzle solutions, inventory IDs and saved-route format are preserved.

## Build the hand-in dossier

With Node.js 22.18 or later, run `node main.ts`. Set `MAKEFUN_OUTPUT_DIR` to an empty writable directory to prepare the same output locally that the competition grader expects.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e1sxrf3n&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
