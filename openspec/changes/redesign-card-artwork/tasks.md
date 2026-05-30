## 1. Number Card Artwork

- [x] 1.1 Replace simplified number-card SVG pips with larger vector suit marks tuned to the `playingcards1.png` proportions.
- [x] 1.2 Adjust A, 3, and 7 pip layouts first, then apply the same spacing system to 2, 4, 5, 6, 8, 9, and 10.
- [x] 1.3 Tighten top-left and bottom-right corner indices so rank and suit resemble the compact reference style.

## 2. Court Card Artwork

- [x] 2.1 Expand the J/Q/K court panel to occupy most of the card face height while preserving corner indices.
- [x] 2.2 Replace simplified court shapes with mirrored portrait halves containing face, crown or hat, robe geometry, diagonal sash, suit marks, and dense black linework.
- [x] 2.3 Tune red/yellow/blue/black/white color usage so court cards visually align with the reference sheet.

## 3. Integration and Verification

- [x] 3.1 Keep `PlayingCard` props and existing card data usage unchanged.
- [x] 3.2 Run `npm run lint` and fix any JSX or SVG issues.
- [x] 3.3 Run `npm run build` and fix any production build issues.
- [x] 3.4 Review the app in browser at desktop and mobile widths to confirm A/3/7 and J/Q/K cards resemble `playingcards1.png` and remain readable in gameplay screens.
