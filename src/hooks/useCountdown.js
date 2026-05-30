import { useEffect, useState } from 'react';

export function useCountdown(durationSeconds, active, onComplete) {
  const [remaining, setRemaining] = useState(durationSeconds);

  useEffect(() => {
    setRemaining(durationSeconds);
  }, [durationSeconds]);

  useEffect(() => {
    if (!active) return undefined;
    if (remaining <= 0) {
      onComplete?.();
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [active, onComplete, remaining]);

  return remaining;
}
