## Why

The app currently feels cold, mechanical, and closer to a shooting-game interface than a family card game. Since the game is intended for a family setting, the visual experience should feel warmer, more inviting, and more like a cozy game night around a familiar table.

## What Changes

- Replace the global neon arcade look with a cozy family game-night interface using warm surfaces, soft lighting, friendly typography, and familiar card-table cues.
- Update shared page layout, background treatment, buttons, controls, panels, timers, recall inputs, and results presentation to follow the warmer visual direction.
- Improve responsive spacing and information density so setup, memorization, recall, and results screens feel comfortable and consistent across mobile and desktop.
- Preserve the existing phase flow, gameplay state, scoring, timer behavior, card generation, and recall validation.
- Keep playing-card face artwork out of scope; this change only redesigns the surrounding app experience.

## Capabilities

### New Capabilities
- `app-visual-design`: Defines the app-wide visual design requirements for layout, theme, controls, responsive behavior, and game-state presentation.

### Modified Capabilities
- None.

## Impact

- Affects global CSS, layout composition in `App.jsx`, shared UI primitives, and all game screen components.
- May adjust Tailwind utility usage and CSS custom properties, but should not require new runtime dependencies.
- No changes to public routes, persisted data, game logic, card data, card-face artwork, scoring algorithms, or timer semantics.
