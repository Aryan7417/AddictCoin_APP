import { create } from 'zustand';


type User = { name: string; email: string };

type AuthState = {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};


export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,

  login: async (email, password) => {
    await new Promise((r) => setTimeout(r, 500));
    if (email.includes('@') && password === 'Password@123') {
      set({ isLoggedIn: true, user: { name: 'Alex Morgan', email } });
      return true;
    }
    return false;
  },
  logout: () => set({ isLoggedIn: false, user: null }),
}));