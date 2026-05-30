## ADDED Requirements

### Requirement: Standard Cards Use Recreated Vector Artwork
The system SHALL render standard non-Joker card faces as digitally recreated vector artwork inspired by `/home/shen/shared/playingcards1.png`, without cropping or displaying bitmap card faces from the reference image.

#### Scenario: Rendering a standard number card
- **WHEN** a standard A-10 card is displayed in memorisation or recall UI
- **THEN** the card face uses vector suit pips, corner indices, and a white printed-card face rather than bitmap card art

### Requirement: Number Cards Match Reference Proportions
The system SHALL use bold vector pips and reference-like pip placement for number cards, including larger center pips for aces and mirrored lower pips where applicable.

#### Scenario: Rendering representative number cards
- **WHEN** A, 3, or 7 cards are displayed
- **THEN** their pip count, pip color, pip scale, and pip spacing visually resemble the corresponding samples in `playingcards1.png`

### Requirement: Court Cards Use Detailed Mirrored Panels
The system SHALL render J, Q, and K cards with detailed mirrored court panels that include face details, crown or hat elements, robe geometry, diagonal sash elements, suit marks, dense black linework, and red/yellow/blue/black printed accents.

#### Scenario: Rendering court cards
- **WHEN** J, Q, or K cards are displayed
- **THEN** each card reads as a traditional illustrated court card rather than as abstract blocks or plain text

### Requirement: Existing Gameplay Behavior Is Preserved
The system SHALL preserve existing card data, card selection, memorisation, recall, comparison, and results behavior while changing only card artwork rendering.

#### Scenario: Completing a recall run
- **WHEN** a player starts a run, recalls cards, and views results
- **THEN** scoring and card matching continue to use the existing card value, suit, and position rules
