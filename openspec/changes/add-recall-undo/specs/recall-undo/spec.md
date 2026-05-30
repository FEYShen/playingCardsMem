## ADDED Requirements

### Requirement: Undo Latest Recall Submission
The recall phase SHALL allow the player to undo the most recently submitted answer before opening results.

#### Scenario: Undo removes latest answer
- **WHEN** the player submits an answer and then activates Undo
- **THEN** the latest submitted answer is removed from the recall list
- **AND** the current recall progress moves back by one card

#### Scenario: Undo is disabled before any answer
- **WHEN** the player has not submitted any recall answers
- **THEN** Undo is disabled

### Requirement: Repeated Undo Behavior
The recall phase SHALL allow the player to activate Undo repeatedly until no submitted answers remain.

#### Scenario: Undo multiple answers
- **WHEN** the player has submitted multiple recall answers
- **AND** the player activates Undo repeatedly
- **THEN** each activation removes the current latest submitted answer
- **AND** the current recall progress moves backward one card at a time

#### Scenario: Undo disables at first card
- **WHEN** the player undoes all submitted recall answers
- **THEN** Undo becomes disabled
- **AND** the current recall progress shows the first card

### Requirement: Undo Before Results
The recall phase SHALL keep Undo available after all cards are submitted until the player opens Results.

#### Scenario: Undo final answer before results
- **WHEN** all cards have been submitted and the player activates Undo before opening Results
- **THEN** the final submitted answer is removed
- **AND** Results becomes unavailable until the run is complete again

#### Scenario: Results screen does not offer undo
- **WHEN** the player opens Results
- **THEN** the results view does not provide a recall Undo action
