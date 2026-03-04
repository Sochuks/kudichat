import { create } from 'zustand';
import { supabase } from '@/lib/supabase';

type User = {
  id: string;
  email: string;
  language: 'en' | 'yo';
};

interface AuthState {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  setLanguage: (lang: 'en' | 'yo') => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  setLanguage: (lang) => set((state) => ({
    user: state.user ? { ...state.user, language: lang } : null
  })),
}));