# best-spot-the-difference-game-20261216-0400-entry

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gemarizkyu/best-spot-the-difference-game-20261216-0400-entry/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/gemarizkyu/best-spot-the-difference-game-20261216-0400-entry/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Double Take — The Twinlight Rooms.** A spot-the-difference game with six
hand-painted canvas rooms — a clockmaker's workshop, a rainy bookshop, a
balloon festival, a glass greenhouse, a lantern night market and a village
ice rink. Each room is painted twice, side by side, with seven quiet lies
hidden in the twin: a cuckoo flown, a sign reworded, a lantern gone dark.

Find all seven before the light runs out. A big counter and pips track how
many remain; found differences get a double ring and check badge on both
panels. Misses cost 5 seconds and reset your streak, streaks multiply the
score (×1–×5), three hints send an amber ring shrinking onto a hiding spot,
and a magnifier lens (L) zooms either picture. Full keyboard play (arrows,
Tab to switch panels, Enter to mark, H/P/M), WebAudio chimes that climb with
your streak, particles, confetti, star ratings and room unlocks saved in
localStorage. Static files, no network, no libraries.

## Run it

```sh
python3 -m http.server --directory game 8000
# then open http://127.0.0.1:8000/
```

Source is split one job per file under `game/src/`: `paint.js` (shared
canvas helpers), one `scene-*.js` painter per room, `scenes.js` (room
order), `effects.js` (rings, particles, confetti), `audio.js` (chimes) and
`main.js` (game flow, timer, scoring, lens, keyboard). Screenshots in
`screenshots/` are real browser renders staged with `?shot=cover|lens|rooms|solved`;
`?room=0..5` jumps straight into a room.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yyra59b6&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
