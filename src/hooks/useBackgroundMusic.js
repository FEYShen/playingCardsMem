import { useCallback, useEffect, useRef } from 'react';

const LOOP_DURATION = 16;
const CHORDS = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [196, 246.94, 293.66],
];
const MELODY = [
  [1, 523.25, 0.9],
  [3, 659.25, 0.8],
  [5, 587.33, 1],
  [7, 523.25, 0.7],
  [9, 440, 0.9],
  [11, 523.25, 0.8],
  [13, 493.88, 0.9],
  [15, 392, 0.8],
];

function addTone(context, destination, frequency, startTime, duration, volume, type = 'sine') {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.12);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope).connect(destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

function scheduleLoop(context, destination, startTime) {
  CHORDS.forEach((chord, index) => {
    const chordStart = startTime + index * 4;

    chord.forEach((frequency) => {
      addTone(context, destination, frequency, chordStart, 3.7, 0.032);
    });

    addTone(context, destination, chord[0] / 2, chordStart, 3.6, 0.045, 'triangle');
  });

  MELODY.forEach(([offset, frequency, duration]) => {
    addTone(context, destination, frequency, startTime + offset, duration, 0.025);
  });
}

export function useBackgroundMusic(enabled) {
  const sessionRef = useRef(null);

  const stopMusic = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;

    window.clearInterval(session.intervalId);
    const now = session.context.currentTime;
    session.gain.gain.cancelScheduledValues(now);
    session.gain.gain.setValueAtTime(Math.max(session.gain.gain.value, 0.0001), now);
    session.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    window.setTimeout(() => void session.context.close(), 400);
    sessionRef.current = null;
  }, []);

  const startMusic = useCallback(() => {
    const existingSession = sessionRef.current;
    if (existingSession) {
      void existingSession.context.resume();
      return;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.4, context.currentTime + 1.2);
    gain.connect(context.destination);

    let nextLoopStart = context.currentTime + 0.05;
    const queueLoop = () => {
      scheduleLoop(context, gain, nextLoopStart);
      nextLoopStart += LOOP_DURATION;
    };

    queueLoop();
    const intervalId = window.setInterval(queueLoop, LOOP_DURATION * 500);
    sessionRef.current = { context, gain, intervalId };
    void context.resume();
  }, []);

  useEffect(() => {
    if (!enabled) stopMusic();
  }, [enabled, stopMusic]);

  useEffect(() => stopMusic, [stopMusic]);

  return startMusic;
}
