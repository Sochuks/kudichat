'use client';

import {Onboarding1} from '@/components/auth/Onboarding1';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Onboarding1Page() {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/'); // already logged in → go to dashboard
  }, [user]);

  return <Onboarding1 />;
}