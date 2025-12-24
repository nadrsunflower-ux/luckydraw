import { Prize } from '@/types/prize';

const STORAGE_KEY = 'luckydraw_prizes';

export function getPrizes(): Prize[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function savePrizes(prizes: Prize[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prizes));
}

export function addPrize(prize: Omit<Prize, 'id'>): Prize {
  const prizes = getPrizes();
  const newPrize: Prize = {
    ...prize,
    id: crypto.randomUUID(),
  };
  prizes.push(newPrize);
  savePrizes(prizes);
  return newPrize;
}

export function updatePrize(id: string, updates: Partial<Omit<Prize, 'id'>>): void {
  const prizes = getPrizes();
  const index = prizes.findIndex((p) => p.id === id);
  if (index !== -1) {
    prizes[index] = { ...prizes[index], ...updates };
    savePrizes(prizes);
  }
}

export function deletePrize(id: string): void {
  const prizes = getPrizes().filter((p) => p.id !== id);
  savePrizes(prizes);
}

export function drawPrize(): Prize | null {
  const prizes = getPrizes();
  if (prizes.length === 0) return null;

  const totalProbability = prizes.reduce((sum, p) => sum + p.probability, 0);
  if (totalProbability === 0) return null;

  const random = Math.random() * totalProbability;
  let cumulative = 0;

  for (const prize of prizes) {
    cumulative += prize.probability;
    if (random <= cumulative) {
      return prize;
    }
  }

  return prizes[prizes.length - 1];
}
