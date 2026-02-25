import { create } from 'zustand'; 
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const initialState = {
  user: null,
  isLoggedIn: false,
  isLoading: false,
  error: null,
};

const useAuthStore = create<AuthState>()((set) => ({
  ...initialState,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      if (email === 'admin@test.com' && password === '1234') {
        const user: User = { id: 1, name: 'Admin User', email };
        set({ user, isLoggedIn: true, isLoading: false });
      } else {
        set({ error: 'Invalid email or password', isLoading: false });
      }
    } catch (err) { 
      set({ error: 'Something went wrong. Try again', isLoading: false });
    }
  },

  logout: () => set(initialState),
  clearError: () => set({ error: null }),
}));

export default useAuthStore;