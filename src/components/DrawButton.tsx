'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface DrawButtonProps {
  onDraw: () => void;
  disabled: boolean;
}

export default function DrawButton({ onDraw, disabled }: DrawButtonProps) {
  const [isSpinning, setIsSpinning] = useState(false);

  const handleClick = () => {
    if (disabled || isSpinning) return;
    setIsSpinning(true);
    setTimeout(() => {
      onDraw();
      setIsSpinning(false);
    }, 2000);
  };

  return (
    <div className="relative">
      {/* Decorative elements - 회전 없이 부드러운 움직임만 */}
      <motion.div
        className="absolute -top-8 -left-8 text-4xl text-[#FF6B9D]"
        animate={{ y: [0, -10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        ✧
      </motion.div>
      <motion.div
        className="absolute -top-4 -right-12 text-3xl text-[#B388FF]"
        animate={{ y: [0, -8, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        ✦
      </motion.div>
      <motion.div
        className="absolute -bottom-6 -left-10 text-2xl text-[#80DEEA]"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        ♡
      </motion.div>
      <motion.div
        className="absolute -bottom-4 -right-8 text-3xl text-[#FFE082]"
        animate={{ y: [0, -8, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        ☆
      </motion.div>

      <motion.button
        onClick={handleClick}
        disabled={disabled || isSpinning}
        className={`
          relative w-56 h-56 rounded-full font-bold text-xl
          transition-all duration-300
          ${
            disabled
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-br from-[#FF6B9D] via-[#B388FF] to-[#80DEEA] cursor-pointer'
          }
          shadow-cute-lg
        `}
        whileHover={!disabled && !isSpinning ? { scale: 1.05 } : {}}
        whileTap={!disabled && !isSpinning ? { scale: 0.95 } : {}}
        animate={
          isSpinning
            ? { scale: [1, 1.1, 1] }
            : {}
        }
        transition={
          isSpinning
            ? { scale: { duration: 0.5, repeat: 3, ease: 'easeInOut' } }
            : {}
        }
      >
        {/* Inner glow effect */}
        <div className="absolute inset-3 rounded-full bg-white/30" />

        {/* Button content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          {isSpinning ? (
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="text-5xl"
            >
              ✨
            </motion.div>
          ) : (
            <>
              <span className="text-5xl mb-3">🎀</span>
              <span className="text-white text-2xl font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                LUCKY DRAW
              </span>
            </>
          )}
        </div>

        {/* Animated pulse border */}
        {!disabled && !isSpinning && (
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-white/60"
            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </motion.button>

      {!disabled && !isSpinning && (
        <motion.p
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-sm text-[#FF6B9D] font-semibold whitespace-nowrap"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✧ 터치해서 행운을 뽑아보세요! ✧
        </motion.p>
      )}
    </div>
  );
}
