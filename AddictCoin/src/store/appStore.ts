import { create } from 'zustand';
import type { IconName } from '@/components/common/IconBox';

export type ControlledApp = {
  id: string;
  name: string;
  icon: IconName;
  iconColor: string;
  iconBg: string;
  rate: number; // coins per minute
  minutesToday: number;
  spentToday: number;
  enabled: boolean;
};

type AppState = {
  apps: ControlledApp[];
  toggleApp: (id: string) => void;
};

// MOCK: replace with GET /apps later.
export const useAppStore = create<AppState>((set) => ({
  apps: [
    { id: 'ig', name: 'Instagram', icon: 'logo-instagram', iconColor: '#C13584', iconBg: '#FBEAF2', rate: 4, minutesToday: 12, spentToday: 48, enabled: true },
    { id: 'yt', name: 'YouTube', icon: 'logo-youtube', iconColor: '#E53935', iconBg: '#FDECEA', rate: 3, minutesToday: 4, spentToday: 12, enabled: true },
    { id: 'fb', name: 'Facebook', icon: 'logo-facebook', iconColor: '#1877F2', iconBg: '#E8F0FD', rate: 2, minutesToday: 0, spentToday: 0, enabled: true },
    { id: 'wa', name: 'WhatsApp', icon: 'logo-whatsapp', iconColor: '#25D366', iconBg: '#E6F8EE', rate: 1, minutesToday: 18, spentToday: 0, enabled: false },
  ],
  toggleApp: (id) =>
    set((s) => ({ apps: s.apps.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)) })),
}));