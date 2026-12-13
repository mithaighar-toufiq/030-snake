# #030 Snake — Intermediate

The classic snake game on a 24x24 canvas grid, with levels, speed control, and touch support.

## Features
- Steer with arrow keys, WASD, swipe on the board, or the on-screen direction pad.
- Food spawns only on free cells; eating grows the snake and scores 10 x current level.
- Level up every 5 foods — the snake gets faster each level (on top of a Slow/Normal/Fast base-speed choice).
- Wall collision or self-bite ends the game; optional "Wrap walls" mode passes through edges instead.
- Input queue (up to 3 turns) so fast key presses register correctly, and reversing into yourself is blocked.
- Pause/resume (button, Space, or P), persistent high score in `localStorage`, live score/level/length stats, game-over overlay with final score.
- Error message if you pause before starting.

## How to run
Open `index.html` in any browser (works from `file://`). No server or internet needed.

## Tech
One self-contained HTML file: inline CSS, vanilla JavaScript, canvas rendering, inline SVG logo, `localStorage` only. No CDN, external assets, APIs, or network calls.

## Honest limits
- Single player, one board size, no obstacles or bonus foods — deliberately classic.
- High score is per-browser (`localStorage`), not a leaderboard.
- Timing uses `setInterval`, so on a very busy tab the game can stutter slightly rather than catch up.

Built by MITHAIGHAR TOUFIQ
