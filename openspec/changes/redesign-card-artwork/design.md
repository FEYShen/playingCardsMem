## Context

The app currently renders card faces in `PlayingCard` using inline SVG. The result is functional but still too simplified compared with `/home/shen/shared/playingcards1.png`, especially for court cards. The redesign must improve artwork fidelity without changing gameplay state, card data, recall validation, or scoring.

## Goals / Non-Goals

**Goals:**
- Make standard cards visually closer to the `playingcards1.png` blueprint.
- Keep card faces generated digitally with SVG/vector markup.
- Improve number-card pip scale and court-card illustration density while preserving small-grid readability.
- Keep `PlayingCard` props and the existing card object shape unchanged.

**Non-Goals:**
- Do not crop, sprite, or directly embed bitmap cards from the reference image.
- Do not change deck generation, recall rules, timer behavior, ranking, or setup controls.
- Do not redesign Jokers in this change.
- Do not add a card-art dependency.

## Decisions

- Use inline SVG for all standard card faces. This keeps crisp scaling in the memorisation grid and allows deterministic generation from existing card data.
- Centralize suit drawing as reusable vector shapes. This avoids browser-font suit glyph inconsistencies and keeps red/black marks visually consistent.
- Treat number cards and court cards as separate render paths. Number cards need precise pip layout, while J/Q/K need a dense portrait panel modeled after the sample.
- Build court cards from reusable mirrored half-panels. Each half will include a face, crown or hat, robe blocks, diagonal sash, suit marks, and black linework, then mirror for the lower half.
- Keep Joker rendering unchanged for this pass because the selected standard-card blueprint does not include Jokers.

## Risks / Trade-offs

- SVG court art may still be less detailed than a bitmap scan → Mitigate with denser geometric layers, linework, and color blocks modeled on the sample.
- More SVG elements can increase DOM size for large card counts → Mitigate by keeping the artwork procedural and compact, with no external dependencies.
- Small cards can become visually noisy → Mitigate by testing in the memorisation grid at default card sizes and tuning stroke widths and details for readability.
