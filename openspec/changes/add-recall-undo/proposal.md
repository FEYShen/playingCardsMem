## Why

During recall, a player can notice immediately that the most recently submitted answer was wrong. The app should let them correct that last submission without restarting the run or accepting an avoidable mistake.

## What Changes

- Add a repeated Undo action to recall mode so players can step backward through submitted answers.
- Place Undo near Submit Card so correction is part of the active recall workflow.
- Keep Undo available after the final card is submitted, until the user opens Results.
- Preserve existing scoring, timer, card generation, and results behavior.

## Capabilities

### New Capabilities
- `recall-undo`: Defines requirements for undoing the latest recall submission before viewing results.

### Modified Capabilities
- None.

## Impact

- Affects `RecallScreen` recall-state handling and controls.
- No changes to card data, scoring, result calculation, timer behavior, routes, or persisted data.
