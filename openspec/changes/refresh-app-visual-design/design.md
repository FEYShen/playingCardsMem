## Context

The app is a React/Vite card-memory trainer with four phases: setup, memorize, recall, and results. The current UI uses arcade fonts, neon shadows, scanline overlays, cyan-heavy borders, and high-contrast black panels. That treatment reads as cold, mechanical, and shooting-game-like, which conflicts with the intended family setting.

The refreshed direction is a clean illustrated family game-night interface with subtle tabletop cues. It should feel warm, familiar, and approachable without becoming childish, casino-coded, or visually noisy. The change should keep the existing component structure and Tailwind-first styling approach.

## Goals / Non-Goals

**Goals:**
- Establish a cozy family game-night visual direction that feels warm, low-pressure, and inviting.
- Make cards, recall controls, timer information, and results easy to scan without aggressive visual effects.
- Use consistent tokens for warm backgrounds, soft surfaces, readable typography, friendly controls, focus states, and semantic feedback colors.
- Make setup, memorize, recall, and results feel like one coherent product across mobile and desktop.
- Preserve accessibility basics: readable contrast, visible focus, stable control sizing, and non-overlapping responsive layouts.

**Non-Goals:**
- Do not change game rules, scoring, timer semantics, shuffle behavior, card data, or recall validation.
- Do not redesign playing-card faces; this change only redesigns the surrounding app shell and presentation.
- Do not make the app look like a casino, poker room, arcade cabinet, shooter HUD, or toy-like children-only game.
- Do not add a new component library, routing layer, persistence model, or animation framework.

## Decisions

1. Use a clean illustrated family-app style with subtle tabletop cues.

The interface should suggest a shared game-night setting through warm surfaces, soft light, gentle shadows, and table-inspired areas. Use tabletop cues as supporting context, not realistic casino simulation. This keeps the app family-friendly while still clearly connected to cards.

Alternative considered: realistic card table or casino-room styling. That would connect strongly to cards, but it risks feeling adult, gambling-coded, or too serious for the family setting.

2. Replace cold neon effects with a warm, varied palette.

Use cream, warm paper, soft wood tones, muted green, soft red, and gentle blue/yellow accents. Avoid large areas of black, hard cyan glows, scanlines, and one-note dark green styling. Semantic states should still be clear: success, error, missing, selected, disabled, and focus states need distinct visual treatment.

Alternative considered: keep the existing dark base and only swap accent colors. That would not fully remove the cold mechanical feeling.

3. Move away from arcade typography.

Use friendly, readable typography for headings, labels, controls, and result tables. Headings can have personality, but they should feel like a family board-game app rather than an arcade cabinet. Body text and dense controls should prioritize legibility.

Alternative considered: keep the arcade font for brand continuity. That would preserve one of the strongest sources of the current action-game feel.

4. Keep React components and Tailwind utilities, backed by a small CSS token layer.

Define core colors, shadows, surface treatments, and focus states in `src/styles/index.css`, then consume them through existing classes or small utility classes. This fits the current project and avoids dependency churn.

Alternative considered: introduce a design-system package or CSS-in-JS. That is unnecessary for the current app size and would increase implementation risk.

5. Rework shared UI primitives before phase screens.

Update `ArcadeButton`, timer presentation, panel styles, control states, and page-level surfaces first so setup, memorize, recall, and results inherit the same visual language. The button component can keep its public API even if its visual role is no longer arcade-themed.

Alternative considered: restyle each screen independently. That would move quickly at first, but it risks inconsistent controls and duplicated styling.

6. Keep phase-specific layouts while standardizing page chrome.

Each screen should retain its workflow-specific layout: setup for choosing a run, memorize for scanning cards, recall for input, and results for review. Shared spacing, surfaces, headings, controls, and feedback styles should make the screens feel connected.

Alternative considered: create one large shared shell component immediately. That may be useful later, but a first implementation can stay simpler by standardizing styles and extracting only if duplication becomes meaningful.

## Risks / Trade-offs

- Warm family styling could become too childish -> Use soft, polished illustration cues and readable controls rather than cartoon-heavy decoration.
- Tabletop cues could become casino-coded -> Keep felt and card-table references subtle, avoid gambling imagery, chips, dramatic dark rooms, and poker-room styling.
- A lighter interface could reduce card contrast -> Verify cards remain visually dominant on memorize and recall screens.
- Visual refresh may accidentally affect card-grid density -> Check realistic card counts on mobile and desktop before finishing.
- Existing class names such as `font-arcade` and `shadow-neon` may remain in markup during transition -> Replace or intentionally remap them so stale neon treatment does not leak through.
- Touch controls may become too compact while improving density -> Preserve comfortable hit areas and clear selected states for family/shared use.
