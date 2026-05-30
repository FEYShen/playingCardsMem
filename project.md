# Arcade Card Memory Trainer – Development Plan

## Project Overview

Develop a browser-based arcade-style card memory training game.

The application helps players memorise cards from one or more shuffled card stacks, then recall them after a timer expires.

The game should feel like an arcade challenge game rather than a business or educational application.

---

# Core Gameplay

## Gameplay Flow

1. Player selects:
   - Number of stacks/decks (1–3)
   - Memorisation timer (1–60 minutes)

2. Game generates shuffled cards.

3. Cards are displayed for memorisation.

4. Timer counts down.

5. When timer expires:
   - Cards are hidden
   - Recall mode begins

6. Player recalls cards one-by-one.

7. System compares answers against generated cards.

8. Results screen displays:
   - Accuracy
   - Correct cards
   - Incorrect cards
   - Final rank

---

# Technical Requirements

## Frontend Stack

### Required

- React
- Tailwind CSS
- Framer Motion

### Optional

- Zustand or Redux for state management
- Howler.js for sound effects
- Phaser.js for future arcade expansion

---

# Design Requirements

## Visual Style

The UI must resemble:

- Arcade game
- Casino card game
- Neon cyberpunk interface

### Design Goals

- Dark background
- Neon glow effects
- Animated transitions
- Realistic playing cards
- Responsive layout
- Mobile-friendly

---

# Card Requirements

## Card Appearance

Cards should mimic real playing cards.

### Include

- Rounded corners
- Suit symbols
- Red/black colours
- Card shadows
- Large centre suit
- Traditional corner labels

---

# Functional Requirements

# 1. Setup Screen

## Features

### Stack Selection

- Default: 1 stack
- Maximum: 3 stacks

### Timer Selection

- Minimum: 1 minute
- Maximum: 60 minutes

### Buttons

- Start Game
- Settings
- Sound Toggle

---

# 2. Card Generation System

## Requirements

Generate shuffled cards.

### Card Counts

| Deck Count | Total Cards |
|---|---|
| 1 | 54 |
| 2 | 108 |
| 3 | 162 |

### Include

- Standard 52 cards
- 2 Jokers per deck

---

# 3. Memorisation Phase

## Requirements

Display generated cards visually.

### UI Features

- Animated card entrance
- Shuffle effect
- Countdown timer
- Neon glow effects

### Timer Behaviour

- Large arcade-style timer
- Colour changes near timeout
- Pulsing below 10 seconds

---

# 4. Recall Phase

## Requirements

Hide original cards.

Player recalls cards manually.

---

## Recall Input

### Card Value Input

Support:

- A
- 2–10
- J
- Q
- K
- Joker

### Suit Input

Support:

- Spades
- Hearts
- Diamonds
- Clubs

### Validation Rules

- Joker has no suit
- Standard cards require suit
- Prevent empty submission

---

# 5. Result System

## Compare

Compare player recall against generated cards.

### Matching Rules

Correct card requires:

- Correct value
- Correct suit
- Correct position

---

## Statistics

Display:

- Correct count
- Incorrect count
- Missing count
- Accuracy percentage

---

## Ranking System

| Accuracy | Rank |
|---|---|
| 100% | SSS |
| 95%+ | SS |
| 90%+ | S |
| 80%+ | A |
| 70%+ | B |
| Below 70% | C |

---

# UI/UX Requirements

# Visual Effects

## Animations

### Use Framer Motion

Implement:

- Card flip
- Fade transitions
- Slide transitions
- Glow effects
- Score animations

---

# Sound Effects

## Include

- Card shuffle
- Button click
- Correct answer sound
- Wrong answer sound
- Timer warning sound

## Requirements

- Global mute toggle
- Volume control optional

---

# Responsive Design

## Desktop

- Poker-table layout
- Wide card grid

## Mobile

- Vertical layout
- Large touch controls
- Easy recall buttons

---

# Suggested Project Structure

```text
src/
├── assets/
├── components/
│   ├── cards/
│   ├── ui/
│   ├── timer/
│   └── game/
├── pages/
├── hooks/
├── store/
├── utils/
├── styles/
├── data/
└── App.jsx
