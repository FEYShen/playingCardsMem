import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { generateShuffledCards } from './utils/cards';
import { SetupScreen } from './components/game/SetupScreen';
import { MemorizeScreen } from './components/game/MemorizeScreen';
import { RecallScreen } from './components/game/RecallScreen';
import { ResultsScreen } from './components/game/ResultsScreen';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

const PHASES = {
  setup: 'setup',
  memorize: 'memorize',
  recall: 'recall',
  results: 'results',
};

const MotionDiv = motion.div;
const CARDS_PER_STACK = 54;
const DEFAULT_CARD_COUNT = 10;
const DEFAULT_MINUTES = 1;
const TIMER_MINUTES_STORAGE_KEY = 'card-memory.timer-minutes';

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getInitialMinutes() {
  let storedMinutes = 0;

  try {
    storedMinutes = Number(window.localStorage.getItem(TIMER_MINUTES_STORAGE_KEY));
  } catch {
    storedMinutes = 0;
  }

  return storedMinutes ? clamp(storedMinutes, 1, 60) : DEFAULT_MINUTES;
}

export default function App() {
  const [phase, setPhase] = useState(PHASES.setup);
  const [deckCount, setDeckCount] = useState(1);
  const [cardCount, setCardCount] = useState(DEFAULT_CARD_COUNT);
  const [minutes, setMinutes] = useState(getInitialMinutes);
  const [muted, setMuted] = useState(false);
  const [cards, setCards] = useState([]);
  const [recalls, setRecalls] = useState([]);
  const durationSeconds = useMemo(() => minutes * 60, [minutes]);
  const maxCardCount = useMemo(() => deckCount * CARDS_PER_STACK, [deckCount]);
  const startBackgroundMusic = useBackgroundMusic(!muted);

  useEffect(() => {
    try {
      window.localStorage.setItem(TIMER_MINUTES_STORAGE_KEY, String(minutes));
    } catch {
      // Browsers can deny storage access; the timer still works with in-memory state.
    }
  }, [minutes]);

  function updateDeckCount(nextDeckCount) {
    setDeckCount(nextDeckCount);
    setCardCount((currentCount) => clamp(currentCount, 1, nextDeckCount * CARDS_PER_STACK));
  }

  function updateCardCount(nextCardCount) {
    setCardCount(clamp(nextCardCount, 1, maxCardCount));
  }

  function startGame() {
    if (!muted) startBackgroundMusic();
    setCards(generateShuffledCards(deckCount).slice(0, cardCount));
    setRecalls([]);
    setPhase(PHASES.memorize);
  }

  function toggleSound() {
    if (muted) {
      setMuted(false);
      startBackgroundMusic();
      return;
    }

    setMuted(true);
  }

  function resetGame() {
    setCards([]);
    setRecalls([]);
    setPhase(PHASES.setup);
  }

  return (
    <main className="family-page relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/45 to-transparent" />
      <div className="pointer-events-none absolute -left-12 top-12 h-48 w-48 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-green-200/30 blur-3xl" />

      <AnimatePresence mode="wait">
        <MotionDiv
          key={phase}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22 }}
          className="relative z-10"
        >
          {phase === PHASES.setup && (
            <SetupScreen
              deckCount={deckCount}
              setDeckCount={updateDeckCount}
              cardCount={cardCount}
              setCardCount={updateCardCount}
              maxCardCount={maxCardCount}
              minutes={minutes}
              setMinutes={setMinutes}
              muted={muted}
              onToggleSound={toggleSound}
              onStart={startGame}
            />
          )}

          {phase === PHASES.memorize && (
            <MemorizeScreen
              cards={cards}
              durationSeconds={durationSeconds}
              onComplete={() => setPhase(PHASES.recall)}
            />
          )}

          {phase === PHASES.recall && (
            <RecallScreen
              cards={cards}
              recalls={recalls}
              setRecalls={setRecalls}
              onFinish={() => setPhase(PHASES.results)}
            />
          )}

          {phase === PHASES.results && <ResultsScreen cards={cards} recalls={recalls} onReset={resetGame} />}
        </MotionDiv>
      </AnimatePresence>
    </main>
  );
}
