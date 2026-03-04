'use client';

import { supabase } from '@/lib/supabase';
import { Toaster, toast } from 'sonner';
import { useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const testConnection = async () => {
    setStatus('loading');
    try {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) throw error;

      console.log('✅ Supabase Session Response:', data);
      setStatus('success');
      toast.success('Supabase connected successfully!', {
        description: 'Session object received. You can now use auth & database.',
        duration: 5000,
      });
    } catch (err: any) {
      console.error('❌ Supabase Error:', err);
      setStatus('error');
      toast.error('Connection failed', {
        description: err.message || 'Check your .env.local keys and network',
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#F9F9F9] flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Modern Cowrie placeholder logo */}
        <div className="mx-auto mb-8 w-20 h-20 bg-gradient-to-br from-[#7DDA57] to-[#D2691E] rounded-3xl flex items-center justify-center text-white text-4xl">
          🐚
        </div>

        <h1 className="text-4xl font-bold text-[#080808] mb-2 font-['Plus_Jakarta_Sans']">
          KudiChat
        </h1>
        <p className="text-[#080808]/70 mb-10">Supabase Connection Test</p>

        <button
          onClick={testConnection}
          disabled={status === 'loading'}
          className="w-full py-4 bg-[#7DDA57] hover:bg-[#7DDA57]/90 text-[#080808] font-semibold rounded-2xl transition-all disabled:opacity-50"
        >
          {status === 'loading' ? 'Testing Connection...' : 'Test Supabase Connection'}
        </button>

        {status === 'success' && (
          <p className="mt-6 text-green-600 text-sm">✅ Everything is working. Ready for auth!</p>
        )}
        {status === 'error' && (
          <p className="mt-6 text-red-600 text-sm">Check console and .env.local</p>
        )}

        <p className="mt-12 text-xs text-[#080808]/50">
          If this works → your Supabase client is perfect.<br />
          We can delete this page later.
        </p>
      </div>

      <Toaster position="top-center" richColors closeButton />
    </main>
  );
}