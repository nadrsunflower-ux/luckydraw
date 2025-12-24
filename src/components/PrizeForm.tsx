'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Prize } from '@/types/prize';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PrizeFormProps {
  onSubmit: (prize: Omit<Prize, 'id'>) => void;
  initialData?: Prize;
  onCancel?: () => void;
}

export default function PrizeForm({ onSubmit, initialData, onCancel }: PrizeFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [rank, setRank] = useState(initialData?.rank || 1);
  const [probability, setProbability] = useState(initialData?.probability || 10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), rank, probability });
    if (!initialData) {
      setName('');
      setRank(1);
      setProbability(10);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-2 border-[#F8BBD9] shadow-cute bg-white/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl text-center bg-gradient-to-r from-[#FF6B9D] to-[#B388FF] bg-clip-text text-transparent">
            {initialData ? '✏️ 상품 수정' : '✨ 새 상품 추가'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                🎁 상품명
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-[#F8BBD9] focus:border-[#FF6B9D] focus:ring-[#FF6B9D]/20 rounded-xl"
                placeholder="상품명을 입력하세요"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  🏆 순위
                </label>
                <Input
                  type="number"
                  value={rank}
                  onChange={(e) => setRank(Number(e.target.value))}
                  min={1}
                  className="border-[#F8BBD9] focus:border-[#FF6B9D] focus:ring-[#FF6B9D]/20 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  🎯 확률 (%)
                </label>
                <Input
                  type="number"
                  value={probability}
                  onChange={(e) => setProbability(Number(e.target.value))}
                  min={0}
                  max={100}
                  step={0.1}
                  className="border-[#F8BBD9] focus:border-[#FF6B9D] focus:ring-[#FF6B9D]/20 rounded-xl"
                  required
                />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#FF6B9D] to-[#B388FF] hover:from-[#E91E63] hover:to-[#7C4DFF] text-white rounded-xl py-5 font-medium"
              >
                {initialData ? '수정하기 ♡' : '추가하기 ♡'}
              </Button>
              {onCancel && (
                <Button
                  type="button"
                  onClick={onCancel}
                  variant="outline"
                  className="flex-1 border-[#F8BBD9] text-[#FF6B9D] hover:bg-[#FCE4EC] rounded-xl py-5"
                >
                  취소
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
