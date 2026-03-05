"use client"

import { useState, type FormEvent } from "react";
import { Mail, ArrowRight, Shield, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { useRouter } from 'next/navigation';

const router = useRouter();

export function Onboarding1(){
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)

      async function handleSubmit(e: FormEvent<HTMLFormElement>) {
            e.preventDefault();
            if (!email) return;

            setIsLoading(true);

            try {
            const { error } = await supabase.auth.signInWithOtp({
                email,
                options: {
                // After clicking the magic link, user lands here
                emailRedirectTo: `${window.location.origin}/onboarding-2`,
                },
            });

            if (error) throw error;

            localStorage.setItem("pendingEmail", email);
            toast.success("Magic link sent! ✅", {
                description: "Check your email (including spam). It expires in 1 hour.",
                duration: 6000,
            });
            router.push('/onboarding-2');

            } catch (err: any) {
            toast.error("Something went wrong", {
                description: err.message || "Please try again.",
            });
            } finally {
            setIsLoading(false);
            }
        }
    
    return(
        <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-cloud-white px-4 py-8">
      {/* Subtle radial glow (using our Naira Mint) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(125,218,87,0.25) 0%, transparent 70%)",
        }}
      />

      {/* Glassmorphism Card – uses our .glass utility from globals.css */}
      <div className="glass relative z-10 w-full max-w-md rounded-3xl border border-white/60 px-6 py-10 shadow-xl backdrop-blur-xl sm:px-10 sm:py-12">
        {/* Logo + Brand */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-naira-mint text-4xl shadow-inner">
            🐚
          </div>
          <span className="text-2xl font-bold tracking-tight text-deep-obsidian">
            KudiChat
          </span>
        </div>

        {/* Greeting */}
        <div className="mt-8 text-center">
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-deep-obsidian">
            Ek&apos;abo, let&apos;s look at the numbers.
          </h1>
          <p className="mt-3 text-base text-muted">
            Enter your email to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 flex w-full flex-col gap-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={20} />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input h-14 w-full pl-12 text-base"
              aria-label="Email address"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !email}
            className="btn-primary group relative flex h-14 w-full items-center justify-center gap-2 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending link...
              </span>
            ) : (
              <>
                Send Magic Link
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </form>

        {/* Trust divider */}
        <div className="mt-8 flex w-full items-center gap-3">
          <div className="h-px flex-1 bg-border-color" />
          <span className="text-xs uppercase tracking-widest text-muted">Trust</span>
          <div className="h-px flex-1 bg-border-color" />
        </div>

        {/* Trust badges */}
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:gap-6">
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Shield size={14} className="text-abuja-clay" />
            Your data stays with you
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Lock size={14} className="text-abuja-clay" />
            No bank login needed
          </div>
        </div>
      </div>
    </main>
    )
}