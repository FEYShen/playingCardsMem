## ADDED Requirements

### Requirement: Rank-Then-Suit Auto Submit
The recall phase SHALL submit a normal card automatically when the player selects a rank and then selects a suit.

#### Scenario: Rank alone does not submit
- **WHEN** the player selects a non-Joker rank
- **THEN** no recall answer is submitted yet
- **AND** the selected rank is visually distinct

#### Scenario: Suit submits selected rank
- **WHEN** the player has selected a non-Joker rank
- **AND** the player selects a suit
- **THEN** the recall answer is submitted with that rank and suit
- **AND** recall progress advances by one card

#### Scenario: Suit disabled before rank
- **WHEN** no non-Joker rank is selected
- **THEN** suit controls are disabled

#### Scenario: Recall rank order
- **WHEN** rank controls are displayed
- **THEN** ranks are ordered from 2 through 10, then J, Q, K, A, followed by Joker

### Requirement: One-Click Joker Submit
The recall phase SHALL submit Joker immediately when the player selects Joker.

#### Scenario: Joker submits without suit
- **WHEN** the player selects Joker
- **THEN** a Joker recall answer is submitted immediately
- **AND** no suit selection is required

### Requirement: Selection Reset After Submit
The recall phase SHALL clear pending rank and suit selections after each submitted answer.

#### Scenario: Normal card clears selections
- **WHEN** a normal card answer is auto-submitted
- **THEN** no rank or suit remains selected for the next answer

#### Scenario: Joker clears selections
- **WHEN** a Joker answer is auto-submitted
- **THEN** no rank or suit remains selected for the next answer

### Requirement: Auto Submit Completion Behavior
The recall phase SHALL preserve existing completion, Results, and Undo behavior after auto-submitted answers.

#### Scenario: Controls disable when complete
- **WHEN** all cards have been submitted
- **THEN** rank, suit, and Joker controls are disabled
- **AND** Results is enabled

#### Scenario: Undo after completion
- **WHEN** all cards have been submitted
- **AND** the player activates Undo
- **THEN** the latest answer is removed
- **AND** Results becomes disabled until the run is complete again
