'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Prize } from '@/types/prize';
import { getPrizes, addPrize, updatePrize, deletePrize } from '@/lib/storage';
import PrizeForm from '@/components/PrizeForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setPrizes(getPrizes());
  }, []);

  const handleAdd = (prize: Omit<Prize, 'id'>) => {
    const newPrize = addPrize(prize);
    setPrizes([...prizes, newPrize]);
  };

  const handleUpdate = (prize: Omit<Prize, 'id'>) => {
    if (!editingId) return;
    updatePrize(editingId, prize);
    setPrizes(getPrizes());
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      deletePrize(id);
      setPrizes(getPrizes());
    }
  };

  const totalProbability = prizes.reduce((sum, p) => sum + p.probability, 0);

  const getRankEmoji = (rank: number) => {
    switch (rank) {
      case 1: return '👑';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🎁';
    }
  };

  return (
    <div className="min-h-screen bg-soft-gradient py-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-4xl text-[#FF6B9D]/20 animate-float">✧</div>
      <div className="absolute top-20 right-20 text-3xl text-[#B388FF]/20 animate-float" style={{ animationDelay: '1s' }}>♡</div>
      <div className="absolute bottom-20 left-20 text-3xl text-[#80DEEA]/20 animate-float" style={{ animationDelay: '2s' }}>☆</div>

      <div className="max-w-5xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#FF6B9D] via-[#B388FF] to-[#80DEEA] bg-clip-text text-transparent">
            ⚙️ 관리자 페이지
          </h1>
          <Link href="/">
            <Button className="bg-[#FF6B9D] hover:bg-[#E91E63] text-white rounded-full px-6">
              🎀 참여 페이지로 이동
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <PrizeForm
              onSubmit={editingId ? handleUpdate : handleAdd}
              initialData={prizes.find((p) => p.id === editingId)}
              onCancel={editingId ? () => setEditingId(null) : undefined}
            />
          </motion.div>

          {/* Prize list section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-2 border-[#F8BBD9] shadow-cute bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-center">
                  <span className="bg-gradient-to-r from-[#FF6B9D] to-[#B388FF] bg-clip-text text-transparent">
                    🎁 상품 목록
                  </span>
                  <span className="block text-sm font-normal text-[#9E9E9E] mt-1">
                    총 확률: {totalProbability.toFixed(1)}%
                    {totalProbability !== 100 && totalProbability > 0 && (
                      <span className="text-[#FF6B9D] ml-2">
                        (100%가 되도록 조정하세요)
                      </span>
                    )}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {prizes.length === 0 ? (
                  <motion.div
                    className="text-center py-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-4xl">📦</span>
                    <p className="text-[#9E9E9E] mt-2">등록된 상품이 없습니다</p>
                    <p className="text-sm text-[#B388FF]">위에서 상품을 추가해주세요!</p>
                  </motion.div>
                ) : (
                  <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                    <AnimatePresence>
                      {prizes
                        .sort((a, b) => a.rank - b.rank)
                        .map((prize, index) => (
                          <motion.div
                            key={prize.id}
                            className="bg-gradient-to-r from-white to-[#FCE4EC]/50 p-4 rounded-2xl border border-[#F8BBD9] flex justify-between items-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{getRankEmoji(prize.rank)}</span>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="inline-block bg-[#FF6B9D] text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {prize.rank}등
                                  </span>
                                  <span className="font-medium text-gray-700">
                                    {prize.name}
                                  </span>
                                </div>
                                <span className="text-sm text-[#9E9E9E]">
                                  확률: {prize.probability}%
                                </span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setEditingId(prize.id)}
                                className="text-[#B388FF] hover:text-[#7C4DFF] hover:bg-[#E1BEE7]/30"
                              >
                                ✏️
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDelete(prize.id)}
                                className="text-[#EF5350] hover:text-[#D32F2F] hover:bg-[#FFCDD2]/30"
                              >
                                🗑️
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                    </AnimatePresence>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
