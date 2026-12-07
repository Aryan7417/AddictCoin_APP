import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOCATION, STEPS } from '@/constants/rewards';


const today = () => new Date().toISOString().slice(0, 10);
const pickTarget = () => STEPS.targets[Math.floor(Math.random() * STEPS.targets.length)];


type State = {
  date: string;
  target: number;
  steps: number;
  stepsClaimed: boolean;
  locDone: number;          
  locDistance: number;      
  ensureToday: () => void;  
  addSteps: (n: number) => void;
  markStepsClaimed: () => void;
  markLocationDone: () => void;
  setLocDistance: (m: number) => void;
};


export const useStepsStore = create<State>()(
  persist(
    (set, get) => ({
      date: '',
      target: 5000,
      steps: 0,
      stepsClaimed: false,
      locDone: 0,
      locDistance: LOCATION.defaultDistance,
      ensureToday: () => {
        if (get().date !== today()) {
          set({ date: today(), target: pickTarget(), steps: 0, stepsClaimed: false, locDone: 0 });
        }
      },
      addSteps: (n) => set((s) => ({ steps: s.steps + n })),
      markStepsClaimed: () => set({ stepsClaimed: true }),
      markLocationDone: () => set((s) => ({ locDone: s.locDone + 1 })),
      setLocDistance: (m) => set({ locDistance: m }),
    }),
    { name: 'steps-challenge', storage: createJSONStorage(() => AsyncStorage) }
  )
);