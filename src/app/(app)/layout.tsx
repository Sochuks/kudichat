'use client';

import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/onboarding-1');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-deep-obsidian">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-naira-mint border-t-transparent" />
      </div>
    );
  }

  if (!user) return null; // redirect already in progress

  return <>{children}</>;
}