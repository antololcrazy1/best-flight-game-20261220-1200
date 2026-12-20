# Sky Courier: Golden Ring Run

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/antololcrazy1/best-flight-game-20261220-1200/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/antololcrazy1/best-flight-game-20261220-1200/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

A golden-hour parcel-delivery flight game. Pilot a little red courier plane
over island seas at sunset and thread every parcel through the golden rings
before the sun goes down. Single self-contained `game/index.html` — vanilla
canvas pseudo-3D, no external assets, no CDN, works fully offline.

![Sky Courier gameplay](screenshots/1-hero-ring-run.jpg)

## How to play

Open `game/index.html` in any browser (or `node serve.ts`), pick a mission,
and press **TAKE OFF**.

- Fly through the glowing **golden ring** (the next gate, numbered, with a
  guide arrow + distance readout). Blue rings are upcoming gates.
- Dead-centre passes are **PERFECT** (+300 × combo, +3.2s). Normal
  deliveries score +150 × combo and +2.2s. Missing a ring resets your combo.
- Boosting through a ring adds up to +120 speed bonus. Boost meter refills
  over time and on every delivery.
- **Hot-air balloons** are obstacles: a strike costs 1 of 3 hull hearts and
  your combo. Lose all hearts — or let the sunset timer hit zero — and the
  route ends.
- Finish a mission by delivering enough rings before time runs out.

## Controls

| Input | Action |
|---|---|
| `W A S D` / arrow keys | Steer (climb, dive, bank left/right) |
| `Shift` or `Space` (hold) | Boost |
| Mouse drag | Steer toward the pointer |
| `P` / `Esc` / pause button | Pause |
| Left virtual joystick | Steer on touch screens |
| Hold **BOOST** button | Boost on touch screens |

## Content / depth

- **4 missions**: Dawn Delivery (12 rings), Island Slalom (16 drifting
  rings + crosswind + 7 balloons), Sunset Sprint (20 tight rings, full
  throttle, 11 balloons), and Endless Sky (infinite rings, time bought per
  gate).
- **Systems**: combo multiplier (up to ×9), PERFECT accuracy tiers, boost
  meter + speed bonus, 3-heart hull, crosswind gusts (missions 2+),
  drifting rings (missions 2+), sunset countdown with time refunds.
- **HUD**: mission + ring progress pips, score/combo, timer bar, route
  minimap (rings, balloons, plane, wind), speed (kt) / altitude (ft) /
  boost gauges, next-ring guide arrow with distance in metres.
- **Presentation**: golden-hour gradient sky with sun glitter on the sea,
  parallax islands with palms, drifting clouds, banking plane with spinning
  prop, parcel crate, wingtip trails, boost flame, particles, screen shake,
  WebAudio bleeps. Smooth vector style — no pixel art.
