import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { FastForward } from 'lucide-react';
import { PlayingCard } from '../cards/PlayingCard';
import { CountdownDisplay } from '../timer/CountdownDisplay';
import { ArcadeButton } from '../ui/ArcadeButton';
import { useCountdown } from '../../hooks/useCountdown';

const MotionDiv = motion.div;

export function MemorizeScreen({ cards, durationSeconds, onComplete }) {
  const complete = useCallback(() => onComplete(), [onComplete]);
  const remaining = useCountdown(durationSeconds, true, complete);

  return (
    <section className="min-h-screen px-3 py-4 sm:px-5">
      <div className="mx-auto max-w-7xl">
        <div className="sticky top-0 z-10 mb-4 flex flex-col gap-3 border-b border-amber-900/10 bg-amber-50/85 pb-4 pt-2 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-body text-sm font-extrabold uppercase tracking-[0.14em] text-amber-800">Memorise sequence</p>
            <h2 className="font-arcade text-2xl font-extrabold text-amber-950">{cards.length} cards loaded</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CountdownDisplay seconds={remaining} />
            <ArcadeButton onClick={onComplete} variant="danger">
              <FastForward size={18} /> Recall
            </ArcadeButton>
          </div>
        </div>

        <MotionDiv layout className="table-felt grid grid-cols-3 gap-3 rounded-2xl border border-green-900/15 p-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 xl:grid-cols-12">
          {cards.map((card, index) => (
            <div key={card.id} className="flex justify-center">
              <PlayingCard card={card} index={index} />
            </div>
          ))}
        </MotionDiv>
      </div>
    </section>
  );
}
