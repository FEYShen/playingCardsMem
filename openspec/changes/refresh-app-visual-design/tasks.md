## 1. Theme Foundation

- [x] 1.1 Replace global neon arcade background, scanline, and glow styling with cozy family game-night theme tokens in `src/styles/index.css`
- [x] 1.2 Update typography usage so headings, labels, and body text feel polished and readable without relying on arcade styling
- [x] 1.3 Define reusable surface, table, border, focus, and semantic feedback styles needed by all phase screens

## 2. Shared UI Components

- [x] 2.1 Restyle `ArcadeButton` variants to match the refreshed command-button system while preserving its existing props
- [x] 2.2 Update countdown and shared control styling so timer, inputs, selected states, disabled states, and focus states are visually consistent
- [x] 2.3 Remove or intentionally remap stale neon class names so old visual effects do not leak into the refreshed interface

## 3. Phase Screen Refresh

- [x] 3.1 Refresh `SetupScreen` layout, controls, and action area using the new theme and responsive spacing
- [x] 3.2 Refresh `MemorizeScreen` header, timer area, and subtle tabletop/play surface while preserving card density
- [x] 3.3 Refresh `RecallScreen` active card area, value selector, suit selector, submit action, progress header, and recent-call panel
- [x] 3.4 Refresh `ResultsScreen` rank display, stat summaries, result table, and row-level outcome treatments
- [x] 3.5 Update `App.jsx` page shell and transition wrapper so all phases share the refreshed background and page chrome

## 4. Verification

- [x] 4.1 Run lint/build checks and fix regressions introduced by the visual refresh
- [x] 4.2 Verify setup, memorize, recall, and results at narrow mobile and desktop widths for readable text and non-overlapping controls
- [x] 4.3 Confirm gameplay behavior remains unchanged by completing a short run from setup through results
