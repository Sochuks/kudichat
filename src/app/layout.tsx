import type { Metadata } from "next";
import { Toaster } from 'sonner';
import '@/styles/globals.css';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';


export const metadata: Metadata = {
  title: "KudiChat",
  description: "Money talks, but does it make sense?",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);
  
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
