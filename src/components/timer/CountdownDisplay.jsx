import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export function CountdownDisplay({ seconds }) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  const danger = seconds <= 10;
  const warning = seconds <= 60;

  return (
    <MotionDiv
      animate={danger ? { scale: [1, 1.04, 1] } : { scale: 1 }}
      transition={danger ? { repeat: Infinity, duration: 0.7 } : undefined}
      className={`rounded-xl border px-4 py-3 text-center font-arcade text-4xl font-extrabold shadow-neon sm:text-5xl ${
        danger
          ? 'border-red-300 bg-red-100 text-red-800 shadow-danger'
          : warning
            ? 'border-amber-300 bg-amber-100 text-amber-900 shadow-gold'
            : 'border-green-700/20 bg-white/80 text-green-900'
      }`}
    >
      {minutes}:{secs}
    </MotionDiv>
  );
}
