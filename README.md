# AFTERIMAGE ATLAS: Twin Restoration — every find seals both pictures — 7 worlds, 28 scenes, 196 hidden changes

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg) ![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/hlm428/spot-the-difference-game-2/rank.svg) ![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/hlm428/spot-the-difference-game-2/reward.svg)

Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?ref=400yns85) on make.fun: two near-identical pictures side by side, markers on the differences found, several still unfound, and a counter of how many remain.


An original, offline-first illustrated **spot-the-difference** browser game built with pure HTML5 Canvas, ES modules, and WebAudio synthesis (zero external assets, zero network requests).

## How to Play

1. Compare the **ORIGINAL** and **AFTERIMAGE** illustrated plates side by side (or stacked full-width on portrait mobile).
2. Click or tap a difference on **either** picture to trigger **Twin Restoration**: a hollow golden ring locks onto the exact same spot on **both** pictures simultaneously so the revealed change stays clearly visible inside the ring.
3. Seal all **7 differences** within **90 seconds** to restore the plate and earn up to **3 stars** (`★★★`).
4. Beware of hasty clicks: a wrong spot flashes a red `×`, costs **-8 seconds**, increments mistakes, and resets your combo multiplier.
5. Use up to **3 Hints** per plate to pulse a luminous cyan-gold target ring around a remaining hidden change.

## Atlas Structure — 7 Worlds, 28 Scenes, 196 Hidden Changes

Each of the 7 worlds features its own palette, architectural lighting, procedural landmarks, and **4 named scenes**, with **7 explicit clickable differences** per scene (`7 × 4 × 7 = 196`) spanning five difference-type modules (`missing`, `color`, `shape`, `size_count`, `position`):

1. **World I — Sunken Kingdom** (*Coral Archway Market · Triton Bell Plaza · Pearl Lantern Reef · Sunken Crown Vault*)
2. **World II — Glass Gardens** (*Sunlit Orchid Atrium · Stained-Glass Fountain · Monarch Terrarium · Emerald Bell Conservatory*)
3. **World III — Last Platform** (*Sunset Express Bay · Clocktower Overpass · Brass Ticket Concourse · Viaduct Signal Yard*)
4. **World IV — Dust of Stars** (*Astrolabe Dune Dome · Comet Mirror Oasis · Ringed Horizon Terrace · Nebula Sundial Court*)
5. **World V — Skyborne** (*Balloon Harbor Spire · Windmill Cloud Bridge · Zeppelin Lighthouse · Stratosphere Regatta*)
6. **World VI — Crystal Veins** (*Prism Geode Bridge · Amethyst Rail Junction · Quartz Lantern Falls · Diamond Heart Spire*)
7. **World VII — Clockwork Eclipse** (*Grand Orrery Courtyard · Pendulum Gear Gallery · Eclipse Dial Citadel · Chronometer Crown Hall*)

Progress, stars, best scores, and Atlas badges persist automatically in `localStorage`.

## Controls

- **Mouse / Touch**: Click or tap a difference on either the Original or Afterimage plate.
- **`H`**: Trigger Hint (up to 3 per plate).
- **`N`**: Advance to the next scene.
- **`R`**: Restart the current scene.
- **`A` / `Esc`**: Toggle the 7-World Atlas Archive view.
- **`M`**: Toggle synthesized WebAudio sound effects.

## Local Run

```bash
node serve.ts
# Open http://localhost:8080
```

Deterministic screenshot preset views (used for `shots.json`):
- `?shot=cover` — Sunken Kingdom active plate (3 sealed, 4 left)
- `?shot=perfect` — Last Platform 7/7 `PERFECTLY RESTORED` stamp & stats overlay
- `?shot=archive` — 7-World Atlas Archive chapter cards (89/196 progress)
- `?shot=mobile` — Skyborne portrait stacked full-width mobile layout
