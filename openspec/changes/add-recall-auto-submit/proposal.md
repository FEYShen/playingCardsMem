## Why

Recall entry currently requires selecting a rank, selecting a suit, and pressing Submit Card. That extra submit step slows down repeated recall and adds an avoidable action after the player has already identified the card.

## What Changes

- Remove the Submit Card button from recall mode.
- Submit normal cards automatically when the player selects a rank and then selects a suit.
- Submit Joker immediately when the player taps Joker.
- Clear rank and suit selections after each submitted answer.
- Preserve repeated Undo, Results gating, scoring, timer, card generation, and result calculation behavior.

## Capabilities

### New Capabilities
- `recall-auto-submit`: Defines requirements for auto-submitting recall answers from rank/suit selections and one-click Joker input.

### Modified Capabilities
- None.

## Impact

- Affects `RecallScreen` recall-input state and controls.
- No changes to card data, scoring, result calculation, timer behavior, routes, or persisted data.
