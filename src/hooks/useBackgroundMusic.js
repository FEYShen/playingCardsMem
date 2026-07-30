import { useCallback, useEffect, useRef } from 'react';

const BACKGROUND_MUSIC_SRC = '/audio/bach-cello-sarabande.ogg';
const TARGET_VOLUME = 0.16;
const FADE_STEP_MS = 60;
const FADE_IN_SECONDS = 1.2;
const FADE_OUT_SECONDS = 0.45;

function fadeVolume(audio, from, to, durationSeconds, onComplete) {
  const startedAt = performance.now();
  const durationMs = durationSeconds * 1000;

  audio.volume = from;

  const intervalId = window.setInterval(() => {
    const elapsed = performance.now() - startedAt;
    const progress = Math.min(elapsed / durationMs, 1);
    audio.volume = from + (to - from) * progress;

    if (progress >= 1) {
      window.clearInterval(intervalId);
      onComplete?.();
    }
  }, FADE_STEP_MS);

  return intervalId;
}

export function useBackgroundMusic(enabled) {
  const sessionRef = useRef(null);

  const stopMusic = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;

    window.clearInterval(session.fadeId);

    const fadeId = fadeVolume(session.audio, session.audio.volume, 0, FADE_OUT_SECONDS, () => {
      session.audio.pause();
      session.audio.currentTime = 0;
    });

    sessionRef.current = { ...session, fadeId };
  }, []);

  const startMusic = useCallback(() => {
    const existingSession = sessionRef.current;

    if (existingSession) {
      window.clearInterval(existingSession.fadeId);
      existingSession.audio.loop = true;
      const fadeId = fadeVolume(existingSession.audio, existingSession.audio.volume, TARGET_VOLUME, FADE_IN_SECONDS);
      sessionRef.current = { ...existingSession, fadeId };
      void existingSession.audio.play();
      return;
    }

    const audio = new Audio(BACKGROUND_MUSIC_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    const fadeId = fadeVolume(audio, 0, TARGET_VOLUME, FADE_IN_SECONDS);
    sessionRef.current = { audio, fadeId };
    void audio.play();
  }, []);

  useEffect(() => {
    if (!enabled) stopMusic();
  }, [enabled, stopMusic]);

  useEffect(() => stopMusic, [stopMusic]);

  return startMusic;
}
