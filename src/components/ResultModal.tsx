'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Prize } from '@/types/prize';
import { Button } from '@/components/ui/button';

interface ResultModalProps {
  prize: Prize | null;
  onClose: () => void;
  isOpen: boolean;
}

const Confetti = () => {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2,
    color: ['#FF6B9D', '#B388FF', '#80DEEA', '#FFE082', '#FFCCBC'][Math.floor(Math.random() * 5)],
    size: 8 + Math.random() * 8,
    shape: ['●', '♥', '★', '✦', '♦'][Math.floor(Math.random() * 5)],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute text-lg"
          style={{
            left: `${piece.x}%`,
            color: piece.color,
            fontSize: piece.size,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: '100vh',
            opacity: [1, 1, 0],
            rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'linear',
          }}
        >
          {piece.shape}
        </motion.div>
      ))}
    </div>
  );
};

export default function ResultModal({ prize, onClose, isOpen }: ResultModalProps) {
  if (!prize) return null;

  const getRankEmoji = (rank: number) => {
    switch (rank) {
      case 1: return '👑';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🎁';
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'from-[#FFD700] via-[#FFA500] to-[#FF6B9D]';
      case 2: return 'from-[#C0C0C0] via-[#B388FF] to-[#80DEEA]';
      case 3: return 'from-[#CD7F32] via-[#FFE082] to-[#FFCCBC]';
      default: return 'from-[#FF6B9D] via-[#B388FF] to-[#80DEEA]';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Confetti */}
          <Confetti />

          {/* Modal */}
          <motion.div
            className="relative z-10 bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-cute-lg"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: 'spring', damping: 15, stiffness: 300 }}
          >
            {/* Decorative elements */}
            <motion.div
              className="absolute -top-6 left-1/2 -translate-x-1/2 text-5xl"
              animate={{ y: [0, -10, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {getRankEmoji(prize.rank)}
            </motion.div>

            <div className="text-center pt-8">
              {/* Congratulations text */}
              <motion.h2
                className="text-2xl font-bold bg-gradient-to-r from-[#FF6B9D] to-[#B388FF] bg-clip-text text-transparent mb-4"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                ✨ 축하합니다! ✨
              </motion.h2>

              {/* Rank badge */}
              <motion.div
                className="inline-block bg-[#FF6B9D] text-white text-lg font-bold py-2 px-6 rounded-full mb-4"
                animate={{ boxShadow: ['0 0 20px rgba(255,107,157,0.5)', '0 0 40px rgba(255,107,157,0.7)', '0 0 20px rgba(255,107,157,0.5)'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                {prize.rank}등 당첨!
              </motion.div>

              {/* Prize name */}
              <motion.p
                className="text-2xl font-bold text-gray-800 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                🎀 {prize.name} 🎀
              </motion.p>

              {/* Sparkle decoration */}
              <div className="flex justify-center gap-2 mb-6">
                {['✧', '♡', '✦', '♡', '✧'].map((char, i) => (
                  <motion.span
                    key={i}
                    className="text-[#FF6B9D]"
                    animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* Close button */}
              <Button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-[#FF6B9D] to-[#B388FF] hover:from-[#E91E63] hover:to-[#7C4DFF] text-white font-medium py-6 rounded-2xl text-lg transition-all duration-300"
              >
                확인했어요! ♡
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
