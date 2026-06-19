const SHEET_SRC = '/cards.png?v=20260616-diamond-corner-fix';
const SHEET_WIDTH = 1536;
const SHEET_HEIGHT = 1024;
const CARD_WIDTH = 111;
const CARD_HEIGHT = 178;

const STANDARD_CARD_BOXES = [
  { x: 10, y: 10, w: 111, h: 178 },
  { x: 129, y: 10, w: 111, h: 178 },
  { x: 248, y: 10, w: 111, h: 178 },
  { x: 365, y: 10, w: 111, h: 178 },
  { x: 482, y: 10, w: 111, h: 178 },
  { x: 596, y: 10, w: 111, h: 178 },
  { x: 707, y: 10, w: 111, h: 178 },
  { x: 818, y: 10, w: 111, h: 178 },
  { x: 931, y: 10, w: 111, h: 178 },
  { x: 1048, y: 10, w: 111, h: 178 },
  { x: 1166, y: 10, w: 111, h: 178 },
  { x: 1284, y: 10, w: 111, h: 178 },
  { x: 1404, y: 10, w: 111, h: 178 },
];

const SUIT_ROWS = {
  clubs: 0,
  hearts: 1,
  spades: 2,
  diamonds: 3,
};

const RANK_COLUMNS = {
  A: 0,
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 7,
  9: 8,
  10: 9,
  J: 10,
  Q: 11,
  K: 12,
};

const JOKER_BOXES = {
  black: { x: 590, y: 787, w: 146, h: 219 },
  red: { x: 758, y: 787, w: 146, h: 219 },
};

const NUMBER_PIP_LAYOUTS = {
  A: [{ x: 55.5, y: 89, size: 34 }],
  2: [
    { x: 55.5, y: 39 },
    { x: 55.5, y: 139, rotate: true },
  ],
  3: [
    { x: 55.5, y: 39 },
    { x: 55.5, y: 89 },
    { x: 55.5, y: 139, rotate: true },
  ],
  4: [
    { x: 32, y: 39 },
    { x: 79, y: 39 },
    { x: 32, y: 139, rotate: true },
    { x: 79, y: 139, rotate: true },
  ],
  5: [
    { x: 32, y: 39 },
    { x: 79, y: 39 },
    { x: 55.5, y: 89 },
    { x: 32, y: 139, rotate: true },
    { x: 79, y: 139, rotate: true },
  ],
  6: [
    { x: 32, y: 36 },
    { x: 79, y: 36 },
    { x: 32, y: 89 },
    { x: 79, y: 89 },
    { x: 32, y: 142, rotate: true },
    { x: 79, y: 142, rotate: true },
  ],
  7: [
    { x: 32, y: 34 },
    { x: 79, y: 34 },
    { x: 55.5, y: 62 },
    { x: 32, y: 89 },
    { x: 79, y: 89 },
    { x: 32, y: 144, rotate: true },
    { x: 79, y: 144, rotate: true },
  ],
  8: [
    { x: 32, y: 34 },
    { x: 79, y: 34 },
    { x: 55.5, y: 62 },
    { x: 32, y: 89 },
    { x: 79, y: 89 },
    { x: 55.5, y: 116, rotate: true },
    { x: 32, y: 144, rotate: true },
    { x: 79, y: 144, rotate: true },
  ],
  9: [
    { x: 32, y: 30 },
    { x: 79, y: 30 },
    { x: 32, y: 62 },
    { x: 79, y: 62 },
    { x: 55.5, y: 89 },
    { x: 32, y: 116, rotate: true },
    { x: 79, y: 116, rotate: true },
    { x: 32, y: 148, rotate: true },
    { x: 79, y: 148, rotate: true },
  ],
  10: [
    { x: 32, y: 28 },
    { x: 79, y: 28 },
    { x: 55.5, y: 52 },
    { x: 32, y: 70 },
    { x: 79, y: 70 },
    { x: 32, y: 108, rotate: true },
    { x: 79, y: 108, rotate: true },
    { x: 55.5, y: 126, rotate: true },
    { x: 32, y: 150, rotate: true },
    { x: 79, y: 150, rotate: true },
  ],
};

export function CardArtwork({ card }) {
  if (card.value === 'Joker') {
    const box = JOKER_BOXES[card.color === 'red' ? 'red' : 'black'];
    return <SpriteCard box={box} label="Joker" />;
  }

  if (NUMBER_PIP_LAYOUTS[card.value]) {
    return <NumberCard card={card} />;
  }

  const column = RANK_COLUMNS[card.value];
  const row = SUIT_ROWS[card.suit];
  const box = STANDARD_CARD_BOXES[column];
  const crop = {
    x: box.x,
    y: row === 0 ? 10 : row === 1 ? 200 : row === 2 ? 393 : 588,
    w: box.w,
    h: row === 0 ? 178 : row === 1 ? 181 : row === 2 ? 180 : 185,
  };

  return <SpriteCard box={crop} label={`${card.value} of ${card.suitLabel}`} />;
}

function NumberCard({ card }) {
  const color = card.color === 'red' ? '#d50000' : '#111827';
  const pips = NUMBER_PIP_LAYOUTS[card.value];

  return (
    <svg
      aria-label={`${card.value} of ${card.suitLabel}`}
      className="h-full w-full overflow-hidden rounded-md shadow-xl"
      role="img"
      viewBox={`0 0 ${CARD_WIDTH} ${CARD_HEIGHT}`}
    >
      <rect width={CARD_WIDTH} height={CARD_HEIGHT} rx="5" fill="#fffefa" />
      <rect x="0.5" y="0.5" width={CARD_WIDTH - 1} height={CARD_HEIGHT - 1} rx="4.5" fill="none" stroke="#111827" strokeOpacity="0.72" />
      <CornerIndex card={card} color={color} />
      <g fill={color}>
        {pips.map((pip, index) => (
          <SuitPip key={`${pip.x}-${pip.y}-${index}`} symbol={card.symbol} {...pip} />
        ))}
      </g>
      <g transform={`rotate(180 ${CARD_WIDTH / 2} ${CARD_HEIGHT / 2})`}>
        <CornerIndex card={card} color={color} />
      </g>
    </svg>
  );
}

function CornerIndex({ card, color }) {
  return (
    <g fill={color} fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" textAnchor="middle">
      <text x="13" y="20" fontSize={card.value === '10' ? 15 : 18}>
        {card.value}
      </text>
      <text x="13" y="35" fontSize="16">
        {card.symbol}
      </text>
    </g>
  );
}

function SuitPip({ symbol, x, y, size = 24, rotate = false }) {
  return (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      fontFamily="Georgia, 'Times New Roman', serif"
      fontSize={size}
      fontWeight="700"
      textAnchor="middle"
      transform={rotate ? `rotate(180 ${x} ${y})` : undefined}
    >
      {symbol}
    </text>
  );
}

function SpriteCard({ box, label }) {
  return (
    <svg
      aria-label={label}
      className="h-full w-full overflow-hidden rounded-md shadow-xl"
      role="img"
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
    >
      <image href={SHEET_SRC} width={SHEET_WIDTH} height={SHEET_HEIGHT} />
    </svg>
  );
}
