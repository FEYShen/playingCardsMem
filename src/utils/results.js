import { cardsMatch } from './cards';

export function calculateResults(cards, recalls) {
  const rows = cards.map((expected, index) => {
    const recalled = recalls[index] ?? null;
    const correct = cardsMatch(expected, recalled);
    return { expected, recalled, correct, index };
  });

  const correctCount = rows.filter((row) => row.correct).length;
  const missingCount = rows.filter((row) => row.recalled === null).length;
  const incorrectCount = rows.length - correctCount - missingCount;
  const accuracy = rows.length ? Math.round((correctCount / rows.length) * 1000) / 10 : 0;

  return {
    rows,
    correctCount,
    incorrectCount,
    missingCount,
    accuracy,
    rank: getRank(accuracy),
  };
}

export function getRank(accuracy) {
  if (accuracy === 100) return 'SSS';
  if (accuracy >= 95) return 'SS';
  if (accuracy >= 90) return 'S';
  if (accuracy >= 80) return 'A';
  if (accuracy >= 70) return 'B';
  return 'C';
}
