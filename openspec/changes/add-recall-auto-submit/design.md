## Context

`RecallScreen` currently stores selected `value` and `suit` locally, then appends a recall entry only when Submit Card is pressed. The requested flow removes that final button: the player chooses a rank first, then the suit tap submits the card. Joker is a complete answer by itself and submits immediately.

## Goals / Non-Goals

**Goals:**
- Reduce recall entry to the minimum taps needed for each card.
- Require explicit rank selection before suit submission to avoid accidental default answers.
- Keep repeated Undo available and unchanged.
- Keep Results enabled only when the run is complete.

**Non-Goals:**
- Do not allow suit-first entry.
- Do not restore undone answers into the controls.
- Do not change scoring, timer behavior, card generation, or result calculation.

## Decisions

1. Use rank-then-suit auto-submit.

Initialize both pending rank and suit as empty. Rank buttons set the pending rank. Suit buttons submit only if a non-Joker rank is pending. This removes default `A`/`spades` behavior and prevents accidental submissions.

Alternative considered: either-order entry. That is more flexible, but it makes selected state and accidental submission rules less clear.

2. Present recall ranks in memory-entry order.

Show rank buttons as `2` through `10`, then `J`, `Q`, `K`, `A`, followed by Joker. This matches the requested entry language while leaving the underlying deck values unchanged.

Alternative considered: keep the existing `A`-first order. That would avoid UI movement, but it does not match the requested recall-entry order.

3. Submit Joker from the rank grid.

Clicking Joker appends a Joker recall immediately and clears pending selections. Suit controls remain irrelevant for Joker.

Alternative considered: require Joker plus Submit. That keeps the old control model, but contradicts the requested one-click Joker behavior.

4. Clear selections after submit.

After any normal card or Joker submission, clear pending rank and suit so the next answer requires deliberate input.

Alternative considered: keep rank or suit between answers. That could save taps in some sequences, but it increases accidental submission risk in family/shared use.

## Risks / Trade-offs

- Users may tap a suit before rank -> Keep suit buttons disabled until a non-Joker rank is selected.
- Removing Submit changes muscle memory -> Keep Undo visible near the bottom of the controls as the correction path.
- Mobile controls may crowd -> Verify rank grid, suit grid, and Undo at 320px width.
