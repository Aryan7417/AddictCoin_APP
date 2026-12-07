import { create } from 'zustand';
import type { IconName } from '@/components/common/IconBox';

export type Txn = { id: string; title: string; sub: string; amount: number; icon: IconName; day: string };

type WalletState = {
  balance: number;
  totalEarned: number;
  totalSpent: number;
  transactions: Txn[];
  addEarning: (title: string, sub: string, amount: number, icon: IconName) => void;
};

// MOCK: baad mein GET /wallet aur GET /wallet/transactions se aayega.
export const useWalletStore = create<WalletState>((set) => ({
  balance: 1250,
  totalEarned: 2310,
  totalSpent: 1060,
  transactions: [
    { id: '1', title: 'Study session', sub: '25 minutes · 09:15', amount: 50, icon: 'book-outline', day: 'TODAY · 24 AUG' },
    { id: '2', title: 'Phone-free challenge', sub: '2 hours · 08:40', amount: 120, icon: 'phone-portrait-outline', day: 'TODAY · 24 AUG' },
    { id: '3', title: 'Snake Game', sub: 'Reward claimed · 08:30', amount: 10, icon: 'game-controller-outline', day: 'TODAY · 24 AUG' },
    { id: '4', title: 'Instagram', sub: '12 minutes · 08:10', amount: -48, icon: 'arrow-down-outline', day: 'TODAY · 24 AUG' },
    { id: '5', title: 'YouTube', sub: '4 minutes · 07:45', amount: -12, icon: 'arrow-down-outline', day: 'TODAY · 24 AUG' },
    { id: '6', title: 'Daily step goal', sub: '8,000 steps · 19:20', amount: 80, icon: 'footsteps-outline', day: 'YESTERDAY · 23 AUG' },
  ],
  addEarning: (title, sub, amount, icon) =>
    set((s) => ({
      balance: s.balance + amount,
      totalEarned: s.totalEarned + amount,
      transactions: [
        { id: String(Date.now()), title, sub, amount, icon, day: 'TODAY · 24 AUG' },
        ...s.transactions,
      ],
    })),
}));