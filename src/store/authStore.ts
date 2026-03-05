import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import { useEffect } from 'react';

type User = {
  id: string;
  email: string | undefined;
  language: 'en' | 'yo';
};

interface AuthState {
  user: User | null;
  loading: boolean;
  initialize: () => void;
  signOut: () => Promise<void>;
  setLanguage: (lang: 'en' | 'yo') => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  initialize: () => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        set({
          user: {
            id: session.user.id,
            email: session.user.email ?? undefined,
            language: 'en', 
          },
          loading: false,
        });
      } else {
        set({ loading: false });
      }
    });

    // Listen for changes (magic link login, sign out, etc.)
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        set({
          user: {
            id: session.user.id,
            email: session.user.email ?? undefined,
            language: 'en',
          },
          loading: false,
        });
      } else if (event === 'SIGNED_OUT') {
        set({ user: null, loading: false });
      }
    });

    // Cleanup listener on unmount (we'll call this in layout)
    return () => listener.subscription.unsubscribe();
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  setLanguage: (lang) => set((state) => ({
    user: state.user ? { ...state.user, language: lang } : null,
  })),
}));