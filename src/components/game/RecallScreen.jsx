import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Undo2 } from 'lucide-react';
import { PlayingCard } from '../cards/PlayingCard';
import { ArcadeButton } from '../ui/ArcadeButton';
import { SUITS, VALUES, formatCard } from '../../utils/cards';

const MotionAside = motion.aside;
const RECALL_VALUES = [...VALUES.filter((item) => item !== 'A'), 'A'];

export function RecallScreen({ cards, recalls, setRecalls, onFinish }) {
  const [value, setValue] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const currentIndex = recalls.length;
  const currentNumber = currentIndex + 1;
  const isComplete = currentIndex >= cards.length;
  const isEditing = editingIndex !== null && editingIndex < recalls.length;
  const canUsePicker = !isComplete || isEditing;
  const canChooseSuit = Boolean(value) && value !== 'Joker' && canUsePicker;
  const canUndo = recalls.length > 0;

  function buildRecalledCard(nextValue, nextSuit = null) {
    const isJoker = nextValue === 'Joker';
    const selectedSuit = isJoker ? null : SUITS.find((item) => item.id === nextSuit);

    if (!nextValue || (!isJoker && !selectedSuit)) return null;

    return {
      value: nextValue,
      suit: isJoker ? null : nextSuit,
      suitLabel: selectedSuit?.label ?? '',
      symbol: isJoker ? '★' : selectedSuit.symbol,
      color: isJoker ? 'black' : selectedSuit.color,
    };
  }

  function submitCard(nextValue, nextSuit = null) {
    if (!canUsePicker) return;
    const nextCard = buildRecalledCard(nextValue, nextSuit);
    if (!nextCard) return;

    setRecalls((items) => {
      if (isEditing) {
        return items.map((item, index) => (index === editingIndex ? nextCard : item));
      }

      if (items.length >= cards.length) return items;

      return [...items, nextCard];
    });
    setValue('');
    setEditingIndex(null);
  }

  function chooseValue(nextValue) {
    if (!canUsePicker) return;
    if (nextValue === 'Joker') {
      submitCard(nextValue);
      return;
    }
    setValue(nextValue);
  }

  function chooseSuit(nextSuit) {
    if (!canChooseSuit) return;
    submitCard(value, nextSuit);
  }

  function undoLatestCard() {
    if (!canUndo) return;
    const nextLength = recalls.length - 1;
    if (editingIndex !== null && editingIndex >= nextLength) {
      setEditingIndex(null);
      setValue('');
    }
    setRecalls((items) => items.slice(0, -1));
  }

  function editSubmittedCard(index) {
    setEditingIndex(index);
    setValue('');
  }

  return (
    <section className="min-h-screen px-3 py-4 sm:px-5">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-sm font-extrabold uppercase tracking-[0.14em] text-amber-800">Recall mode</p>
            <h2 className="font-arcade text-3xl font-extrabold text-amber-950">
              Card {Math.min(currentNumber, cards.length)} / {cards.length}
            </h2>
          </div>
          <ArcadeButton disabled={!isComplete} onClick={onFinish} variant="gold">
            <Check size={18} /> Results
          </ArcadeButton>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="table-felt rounded-2xl border border-green-900/15 p-4">
            <div className="mb-5 grid place-items-center">
              <PlayingCard card={{ value: '?', symbol: '?', color: 'black' }} hidden />
            </div>

            <div className="grid gap-4">
              <div>
                <div className="mb-2 font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-950">Value</div>
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
                  {[...RECALL_VALUES, 'Joker'].map((item) => (
                    <button
                      key={item}
                      className={`rounded-xl border py-3 font-arcade font-extrabold transition focus:outline-none focus:ring-4 focus:ring-blue-300/35 disabled:cursor-not-allowed disabled:opacity-45 ${
                        value === item ? 'border-green-700/30 bg-green-700 text-white shadow-neon' : 'border-amber-900/15 bg-white/75 text-amber-950 hover:bg-white'
                      }`}
                      disabled={!canUsePicker}
                      onClick={() => chooseValue(item)}
                      type="button"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 font-body text-sm font-extrabold uppercase tracking-[0.12em] text-amber-950">Suit</div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SUITS.map((item) => (
                    <button
                      key={item.id}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl border py-3 font-arcade font-extrabold transition focus:outline-none focus:ring-4 focus:ring-blue-300/35 disabled:opacity-30 ${
                        canChooseSuit ? 'border-amber-900/15 bg-white/75 text-amber-950 hover:bg-white' : 'border-amber-900/10 bg-white/40 text-amber-950/45'
                      }`}
                      disabled={!canChooseSuit}
                      onClick={() => chooseSuit(item.id)}
                      type="button"
                    >
                      <span className={`text-[2em] leading-none ${item.color === 'red' ? 'text-red-600' : 'text-stone-900'}`}>{item.symbol}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <ArcadeButton disabled={!canUndo} onClick={undoLatestCard} variant="quiet">
                  <Undo2 size={18} /> Undo
                </ArcadeButton>
              </div>
            </div>
          </div>

          <MotionAside layout className="paper-panel rounded-2xl p-4">
            <h3 className="font-arcade text-lg font-extrabold text-amber-950">Submitted cards</h3>
            <div className="mt-3 space-y-2">
              {recalls.length === 0 ? (
                <p className="font-semibold text-amber-900/65">No cards submitted.</p>
              ) : (
                recalls.map((card, index) => {
                  const isEditingCard = editingIndex === index;

                  return (
                    <button
                      key={`${card.value}-${card.suit}-${index}`}
                      aria-pressed={isEditingCard}
                      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition focus:outline-none focus:ring-4 focus:ring-blue-300/35 ${
                        isEditingCard
                          ? 'border-green-700/35 bg-green-700 text-white shadow-neon'
                          : 'border-amber-900/10 bg-white/65 hover:bg-white'
                      }`}
                      onClick={() => editSubmittedCard(index)}
                      type="button"
                    >
                      <span className={`font-semibold ${isEditingCard ? 'text-white/75' : 'text-amber-900/65'}`}>#{index + 1}</span>
                      <span className={`font-arcade font-extrabold ${isEditingCard ? 'text-white' : 'text-amber-950'}`}>{formatCard(card)}</span>
                    </button>
                  );
                })
              )}
            </div>
          </MotionAside>
        </div>
      </div>
    </section>
  );
}
