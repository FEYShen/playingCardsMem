## Why

The current card faces are readable but still look like simplified generated artwork rather than traditional printed playing cards. The game depends on quick visual memorisation, so the cards need to look closer to real cards using the selected `/home/shen/shared/playingcards1.png` blueprint.

## What Changes

- Redesign the in-game standard card faces as richer SVG artwork inspired by `playingcards1.png`.
- Improve number cards with larger, bolder vector pips, tighter corner indices, and reference-like pip spacing.
- Improve J/Q/K court cards with larger mirrored portrait panels, denser linework, robe geometry, crowns or hats, face details, suit marks, and red/yellow/blue/black printed accents.
- Preserve existing gameplay behavior, card data, scoring, recall input, timer, and setup controls.
- Keep Jokers outside this change unless a separate Joker blueprint is selected.

## Capabilities

### New Capabilities
- `card-artwork`: Defines visual requirements for digitally recreated playing-card faces used by the memory game.

### Modified Capabilities
- None.

## Impact

- Affects the `PlayingCard` renderer and any card-face styling it depends on.
- No changes to public app routes, game state shape, card generation, recall validation, or scoring.
- No new runtime dependencies are expected.
