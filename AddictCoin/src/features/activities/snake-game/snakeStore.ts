import { create } from 'zustand';

type SnakeState = {
  best: number;
  claimedToday: number;
  recordScore: (score: number) => void;
  claim: (coins: number) => void;
};

// MOCK: asli daily cap backend par check hoga (POST /games/snake/sessions/:id/submit)
export const useSnakeStore = create<SnakeState>((set) => ({
  best: 240,
  claimedToday: 0,
  recordScore: (score) => set((s) => ({ best: Math.max(s.best, score) })),
  claim: (coins) => set((s) => ({ claimedToday: s.claimedToday + coins })),
}));