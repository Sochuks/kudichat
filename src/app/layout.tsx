'use client';

import { Toaster } from 'sonner';
import '@/styles/globals.css';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';


export default function RootLayout({ children }: { children: React.ReactNode }) {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}