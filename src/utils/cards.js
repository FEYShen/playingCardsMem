export const SUITS = [
  { id: 'spades', label: 'Spades', symbol: '♠', color: 'black' },
  { id: 'hearts', label: 'Hearts', symbol: '♥', color: 'red' },
  { id: 'diamonds', label: 'Diamonds', symbol: '♦', color: 'red' },
  { id: 'clubs', label: 'Clubs', symbol: '♣', color: 'black' },
];

export const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export function buildDeck(deckNumber = 1) {
  const cards = SUITS.flatMap((suit) =>
    VALUES.map((value) => ({
      id: `${deckNumber}-${value}-${suit.id}`,
      value,
      suit: suit.id,
      suitLabel: suit.label,
      symbol: suit.symbol,
      color: suit.color,
      deckNumber,
    })),
  );

  cards.push(
    {
      id: `${deckNumber}-joker-red`,
      value: 'Joker',
      suit: null,
      suitLabel: '',
      symbol: '★',
      color: 'red',
      deckNumber,
    },
    {
      id: `${deckNumber}-joker-black`,
      value: 'Joker',
      suit: null,
      suitLabel: '',
      symbol: '★',
      color: 'black',
      deckNumber,
    },
  );

  return cards;
}

export function generateShuffledCards(deckCount) {
  const cards = Array.from({ length: deckCount }, (_, index) => buildDeck(index + 1)).flat();

  for (let i = cards.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards.map((card, index) => ({ ...card, sequence: index + 1 }));
}

export function cardsMatch(expected, recalled) {
  return expected?.value === recalled?.value && expected?.suit === recalled?.suit;
}

export function formatCard(card) {
  if (!card) return 'Missing';
  return card.value === 'Joker' ? 'Joker' : `${card.value}${card.symbol}`;
}
