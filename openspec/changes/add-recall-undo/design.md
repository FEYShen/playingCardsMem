## Context

Recall submissions are stored as an ordered `recalls` array in app state. `RecallScreen` derives the current card number from `recalls.length + 1`, and Results becomes available when `recalls.length >= cards.length`. This makes undoing the latest answer a small state update: remove the final item from `recalls`.

## Goals / Non-Goals

**Goals:**
- Let the player undo the most recent recall answer and resubmit a corrected answer.
- Keep the correction action close to Submit Card.
- Preserve the existing append-only scoring model once the user opens Results.

**Non-Goals:**
- Do not support editing arbitrary earlier answers.
- Do not support undo from the Results screen.
- Do not change card generation, timer behavior, scoring, or result calculation.

## Decisions

1. Implement repeated latest-answer undo in `RecallScreen`.

Derive Undo availability from `recalls.length > 0`. Each Undo click removes the last recall, which moves progress back one card through the existing `recalls.length + 1` calculation. This allows the player to step back all the way to the first card without introducing a separate history stack or app-level state changes.

Alternative considered: add a separate Clear All action. That would be faster for large mistakes, but it adds another destructive control and is unnecessary for the requested step-by-step correction workflow.

2. Keep the current selector values unchanged after undo.

Undo should only remove the submitted answer and move the progress back one card. The player can then adjust the current value/suit before resubmitting.

Alternative considered: restore the undone answer into the selectors. That could be convenient, but it adds state coupling and is unnecessary for the correction workflow.

## Risks / Trade-offs

- Undo could be confusing after completion -> Keep it next to Submit Card and disable Results automatically through the existing incomplete-run logic after undo.
- Mobile controls could crowd -> Use a compact two-column action layout that stacks naturally on narrow screens.
