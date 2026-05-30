import { motion } from 'framer-motion';
import { Play, Settings, Volume2, VolumeX } from 'lucide-react';
import { ArcadeButton } from '../ui/ArcadeButton';

const MotionSection = motion.section;

export function SetupScreen({
  deckCount,
  setDeckCount,
  cardCount,
  setCardCount,
  maxCardCount,
  minutes,
  setMinutes,
  muted,
  onToggleSound,
  onStart,
}) {
  return (
    <MotionSection
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto grid min-h-screen w-full max-w-5xl place-items-center px-4 py-8"
    >
      <div className="w-full">
        <div className="mb-8 text-center">
          <p className="font-body text-sm font-extrabold uppercase tracking-[0.16em] text-amber-800">Family game night</p>
          <h1 className="mt-3 font-arcade text-4xl font-black text-amber-950 sm:text-6xl">
            Card Memory Trainer
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-balance px-2 text-base font-semibold text-amber-900/75">
            Set up a round, gather around, and practice the deck together.
          </p>
        </div>

        <div className="table-felt rounded-2xl border border-green-900/15 p-5 sm:p-7">
          <div className="grid min-w-0 gap-5 lg:grid-cols-3">
            <label className="paper-panel min-w-0 rounded-xl p-4">
              <span className="font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-900">Stacks</span>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((count) => (
                  <button
                    key={count}
                    className={`rounded-xl border py-4 font-arcade text-2xl font-extrabold transition focus:outline-none focus:ring-4 focus:ring-blue-300/35 ${
                      deckCount === count
                        ? 'border-green-700/30 bg-green-700 text-white shadow-neon'
                        : 'border-amber-900/15 bg-white/70 text-amber-950 hover:bg-white'
                    }`}
                    onClick={() => setDeckCount(count)}
                    type="button"
                  >
                    {count}
                  </button>
                ))}
              </div>
            </label>

            <label className="paper-panel min-w-0 rounded-xl p-4">
              <span className="font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-900">Cards</span>
              <div className="mt-4 flex items-center gap-4">
                <input
                  className="h-3 min-w-0 flex-1 accent-green-700"
                  min="1"
                  max={maxCardCount}
                  type="range"
                  value={cardCount}
                  onChange={(event) => setCardCount(Number(event.target.value))}
                />
                <input
                  className="soft-field w-20 rounded-lg px-3 py-2 text-center font-arcade text-xl font-extrabold outline-none sm:w-24"
                  min="1"
                  max={maxCardCount}
                  type="number"
                  value={cardCount}
                  onChange={(event) => setCardCount(Number(event.target.value) || 1)}
                />
              </div>
              <div className="mt-3 font-body text-xs font-extrabold uppercase tracking-[0.12em] text-amber-800/75">Max {maxCardCount} cards</div>
            </label>

            <label className="paper-panel min-w-0 rounded-xl p-4">
              <span className="font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-900">Timer minutes</span>
              <div className="mt-4 flex items-center gap-4">
                <input
                  className="h-3 min-w-0 flex-1 accent-green-700"
                  min="1"
                  max="60"
                  type="range"
                  value={minutes}
                  onChange={(event) => setMinutes(Number(event.target.value))}
                />
                <input
                  className="soft-field w-16 rounded-lg px-3 py-2 text-center font-arcade text-xl font-extrabold outline-none sm:w-20"
                  min="1"
                  max="60"
                  type="number"
                  value={minutes}
                  onChange={(event) => setMinutes(Math.min(60, Math.max(1, Number(event.target.value) || 1)))}
                />
              </div>
            </label>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <ArcadeButton onClick={onStart} variant="gold">
              <Play size={18} /> Start Game
            </ArcadeButton>
            <ArcadeButton variant="quiet">
              <Settings size={18} /> Settings
            </ArcadeButton>
            <ArcadeButton onClick={onToggleSound} variant="quiet">
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              {muted ? 'Muted' : 'Sound On'}
            </ArcadeButton>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
