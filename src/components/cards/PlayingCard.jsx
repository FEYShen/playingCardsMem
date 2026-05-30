import { motion } from 'framer-motion';
import { CardArtwork } from './cardArtwork.jsx';

const MotionDiv = motion.div;

export function PlayingCard({ card, hidden = false, index = 0 }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, rotateY: -80, y: 18 }}
      animate={{ opacity: 1, rotateY: 0, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.01, 0.35) }}
      className="relative aspect-[111/178] min-h-[124px] w-full max-w-[98px] rounded-md"
      style={{ perspective: '900px' }}
    >
      {hidden ? <CardBack /> : <CardArtwork card={card} />}
    </MotionDiv>
  );
}

function CardBack() {
  return (
    <div className="card-back grid h-full w-full place-items-center overflow-hidden rounded-md border border-green-900/20 shadow-xl">
      <div className="m-2 grid h-[calc(100%-1rem)] w-[calc(100%-1rem)] place-items-center rounded-md border border-white/45">
        <span className="font-arcade text-lg text-white">?</span>
      </div>
    </div>
  );
}
