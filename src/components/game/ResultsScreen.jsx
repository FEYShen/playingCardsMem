import { motion } from 'framer-motion';
import { Check, RotateCcw, X } from 'lucide-react';
import { ArcadeButton } from '../ui/ArcadeButton';
import { PlayingCard } from '../cards/PlayingCard';
import { calculateResults } from '../../utils/results';

const MotionH2 = motion.h2;

export function ResultsScreen({ cards, recalls, onReset }) {
  const results = calculateResults(cards, recalls);

  return (
    <section className="min-h-screen px-3 py-5 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-sm font-extrabold uppercase tracking-[0.14em] text-amber-800">Final rank</p>
            <MotionH2
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-arcade text-7xl font-black text-amber-950 drop-shadow"
            >
              {results.rank}
            </MotionH2>
          </div>
          <ArcadeButton onClick={onReset} variant="primary">
            <RotateCcw size={18} /> New Run
          </ArcadeButton>
        </div>

        <div className="mb-5 grid gap-3 sm:grid-cols-4">
          <Stat label="Accuracy" value={`${results.accuracy}%`} />
          <Stat label="Correct" value={results.correctCount} />
          <Stat label="Incorrect" value={results.incorrectCount} />
          <Stat label="Missing" value={results.missingCount} />
        </div>

        <ResultCardRow title="Loaded cards">
          {results.rows.map((row) => (
            <div key={row.expected.id} className="flex justify-center">
              <PlayingCard card={row.expected} index={row.index} />
            </div>
          ))}
        </ResultCardRow>

        <ResultCardRow title="Your results">
          {results.rows.map((row) => (
            <div key={row.expected.id} className="relative flex justify-center">
              <PlayingCard card={row.recalled} index={row.index} />
              <span
                aria-label={row.correct ? 'Correct' : 'Incorrect'}
                className={`absolute -right-1 -top-1 z-10 grid h-8 w-8 place-items-center rounded-full border-2 border-white text-white shadow-md ${
                  row.correct ? 'bg-green-700' : 'bg-red-600'
                }`}
              >
                {row.correct ? <Check size={21} strokeWidth={3} /> : <X size={21} strokeWidth={3} />}
              </span>
            </div>
          ))}
        </ResultCardRow>
      </div>
    </section>
  );
}

function ResultCardRow({ title, children }) {
  return (
    <div className="mb-5">
      <h3 className="mb-2 font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-800">{title}</h3>
      <div className="table-felt grid grid-cols-3 gap-3 rounded-2xl border border-green-900/15 p-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-12">
        {children}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="paper-panel rounded-xl p-4">
      <div className="font-body text-xs font-extrabold uppercase tracking-[0.12em] text-amber-800/75">{label}</div>
      <div className="mt-1 font-arcade text-3xl font-extrabold text-amber-950">{value}</div>
    </div>
  );
}
