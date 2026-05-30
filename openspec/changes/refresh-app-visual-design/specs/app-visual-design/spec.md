## ADDED Requirements

### Requirement: Cohesive Family Game-Night Theme
The app SHALL present a cohesive family game-night visual theme across setup, memorize, recall, and results screens, using warm surfaces, friendly typography, soft borders, and approachable accent colors instead of the prior neon arcade treatment.

#### Scenario: Setup screen uses refreshed theme
- **WHEN** the user opens the app on the setup phase
- **THEN** the page, heading, controls, and start actions use a warm family-friendly theme without scanline, neon glow, shooter-HUD, cold mechanical, or arcade-cabinet visual effects

#### Scenario: Phase transition preserves theme
- **WHEN** the user moves from setup to memorize, recall, or results
- **THEN** the destination screen uses the same refreshed theme tokens and visual hierarchy

#### Scenario: Kids can comfortably use the interface
- **WHEN** a child or family member uses any game phase
- **THEN** the interface feels appropriate for a family setting without casino, poker-room, gambling, or intense action-game cues

### Requirement: Card-Focused Memorization Layout
The memorize phase SHALL prioritize the card sequence by keeping cards visually dominant, page chrome restrained, and timer controls readable without obscuring the card grid.

#### Scenario: Memorize card grid remains primary
- **WHEN** a memorization run displays a generated card sequence
- **THEN** cards appear on a subtle tabletop or play surface with enough spacing and contrast for quick scanning

#### Scenario: Timer and recall action remain visible
- **WHEN** the user scrolls or views the memorize phase on supported screen sizes
- **THEN** the timer and recall action remain readable and do not overlap card content

### Requirement: Clear Recall Controls
The recall phase SHALL provide visually distinct value, suit, submit, progress, and recent-call controls that are easy to scan and operate with mouse, keyboard, or touch input.

#### Scenario: Selected value and suit are distinguishable
- **WHEN** the user selects a card value or suit during recall
- **THEN** the selected option has a clear visual state distinct from unselected and disabled options

#### Scenario: Recent calls remain secondary
- **WHEN** the user submits recalled cards
- **THEN** recent-call history is visible as supporting context without drawing stronger attention than the active recall controls

### Requirement: Results Presentation
The results phase SHALL present rank, accuracy, counts, and row-level outcomes with clear hierarchy and semantic feedback colors that match the refreshed theme.

#### Scenario: Summary metrics are scannable
- **WHEN** the results screen is shown
- **THEN** rank and summary stats are prominent and visually grouped before the detailed row list

#### Scenario: Row outcomes use semantic colors
- **WHEN** result rows are rendered
- **THEN** correct, incorrect, and missing outcomes use distinct accessible visual treatment

### Requirement: Responsive Visual Quality
The refreshed interface SHALL maintain stable spacing, readable text, and non-overlapping controls across mobile and desktop viewports.

#### Scenario: Mobile layout fits controls
- **WHEN** the app is viewed at a 320px wide viewport
- **THEN** headings, controls, buttons, cards, and result rows fit their containers without incoherent overlap

#### Scenario: Desktop layout uses available space
- **WHEN** the app is viewed at a desktop viewport
- **THEN** layouts use available width for card grids, controls, and results without excessive empty framing or decorative card nesting
