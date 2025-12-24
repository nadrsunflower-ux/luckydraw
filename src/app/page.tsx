'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Prize } from '@/types/prize';
import { getPrizes, drawPrize } from '@/lib/storage';
import DrawButton from '@/components/DrawButton';
import ResultModal from '@/components/ResultModal';

const FloatingDecoration = () => {
  const decorations = [
    { emoji: '✧', x: '10%', y: '20%', delay: 0, color: '#FF6B9D' },
    { emoji: '♡', x: '85%', y: '15%', delay: 0.5, color: '#B388FF' },
    { emoji: '☆', x: '15%', y: '75%', delay: 1, color: '#FFE082' },
    { emoji: '✦', x: '90%', y: '70%', delay: 1.5, color: '#80DEEA' },
    { emoji: '♪', x: '5%', y: '45%', delay: 2, color: '#B388FF' },
    { emoji: '✿', x: '95%', y: '40%', delay: 2.5, color: '#FF6B9D' },
    { emoji: '❀', x: '20%', y: '90%', delay: 0.3, color: '#FFCCBC' },
    { emoji: '✧', x: '80%', y: '85%', delay: 0.8, color: '#80DEEA' },
  ];

  return (
    <>
      {decorations.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none"
          style={{ left: item.x, top: item.y, color: item.color, opacity: 0.5 }}
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </>
  );
};

export default function Home() {
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [result, setResult] = useState<Prize | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setPrizes(getPrizes());
  }, []);

  const handleDraw = () => {
    const prize = drawPrize();
    setResult(prize);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-soft-gradient relative overflow-hidden">
      <FloatingDecoration />

      {/* Header */}
      <motion.header
        className="pt-12 pb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold">
          <span className="text-[#FF6B9D]">✧</span>
          <span className="bg-gradient-to-r from-[#FF6B9D] via-[#B388FF] to-[#80DEEA] bg-clip-text text-transparent px-2">
            Lucky Draw
          </span>
          <span className="text-[#80DEEA]">✧</span>
        </h1>
        <motion.p
          className="mt-4 text-lg text-[#888888] font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          행운을 시험해 보세요!
        </motion.p>
      </motion.header>

      {/* Main content */}
      <main className="flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <DrawButton onDraw={handleDraw} disabled={prizes.length === 0} />
        </motion.div>

        {prizes.length === 0 && (
          <motion.div
            className="mt-20 glass rounded-2xl px-6 py-4 shadow-cute"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-[#FF6B9D] text-center font-medium">
              ✧ 등록된 상품이 없습니다 ✧
            </p>
            <p className="text-sm text-[#888888] text-center mt-1">
              관리자 페이지에서 상품을 추가해주세요
            </p>
          </motion.div>
        )}

        {/* Prize list preview */}
        {prizes.length > 0 && (
          <motion.div
            className="mt-20 w-full max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-center text-[#B388FF] font-semibold mb-4 text-lg">
              ♡ 경품 목록 ♡
            </h2>
            <div className="glass rounded-2xl p-4 shadow-cute">
              <div className="space-y-2">
                {prizes
                  .sort((a, b) => a.rank - b.rank)
                  .slice(0, 5)
                  .map((prize, index) => (
                    <motion.div
                      key={prize.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/70"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <span className="min-w-[50px] h-8 flex items-center justify-center bg-[#FF6B9D] text-white text-sm font-bold rounded-full shadow-sm">
                        {prize.rank}등
                      </span>
                      <span className="text-[#555555] font-medium">{prize.name}</span>
                      <span className="ml-auto text-sm text-[#999999] font-medium">
                        {prize.probability}%
                      </span>
                    </motion.div>
                  ))}
                {prizes.length > 5 && (
                  <p className="text-center text-sm text-[#999999] pt-2">
                    외 {prizes.length - 5}개 상품
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <motion.footer
        className="fixed bottom-0 left-0 py-6 pl-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-[#B388FF] hover:text-[#7C4DFF] transition-colors font-medium"
        >
          <span>⚙️</span>
          <span>관리자 페이지</span>
        </Link>
      </motion.footer>

      <ResultModal prize={result} onClose={handleCloseModal} isOpen={showModal} />
    </div>
  );
}
