'use client';

import { useAuthStore } from '@/store/authStore';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { user, setLanguage } = useAuthStore();

  if (!user) return null;

  const current = user.language || 'en';

  return (
    <button
      onClick={() => setLanguage(current === 'en' ? 'yo' : 'en')}
      className="flex items-center gap-2 rounded-full bg-naira-mint/10 px-4 py-2 text-sm font-medium text-naira-mint hover:bg-naira-mint/20 transition-colors"
      aria-label="Toggle language"
    >
      <Globe size={16} />
      {current === 'en' ? 'English' : 'Yorùbá'}
    </button>
  );
}