"use client";

import { useState, useEffect } from "react";
import { Mail, RotateCcw, ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function Onboarding2() {
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const router = useRouter();

  // Countdown logic
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const handleResend = async () => {
    // In real app, you'd get the email from localStorage/session or pass via redirect state
    // For MVP, we'll assume user can enter it again or we store it temporarily
    // Here we just simulate / use a placeholder — improve in production

    setIsResending(true);

    try {
      // Placeholder: In real flow, retrieve email from somewhere (e.g. localStorage)
      const email = localStorage.getItem("pendingEmail") || "user@example.com";

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/onboarding-2`,
        },
      });

      if (error) throw error;

      toast.success("Magic link resent!", {
        description: "Check your inbox again (and spam folder).",
      });

      setCountdown(60); // restart countdown
    } catch (err: any) {
      toast.error("Failed to resend", {
        description: err.message || "Try again in a moment.",
      });
    } finally {
      setIsResending(false);
    }
  };

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center bg-deep-obsidian px-4 py-8">
      {/* Subtle top glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[480px] -translate-x-1/2 rounded-full opacity-20 blur-[100px] bg-naira-mint"
        aria-hidden="true"
      />

      {/* Main card – glassmorphism on dark bg */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-cloud-white/10 bg-deep-obsidian/80 px-6 py-10 backdrop-blur-xl shadow-2xl sm:px-10 sm:py-12">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-naira-mint/20 text-naira-mint">
            🐚
          </div>
          <span className="text-xl font-bold tracking-tight text-cloud-white">
            KudiChat
          </span>
        </div>

        {/* Custom envelope-style icon (Lucide Mail with styling) */}
        <div className="mt-10 flex justify-center">
          <div className="relative rounded-2xl bg-naira-mint/10 p-8 shadow-inner">
            <Mail className="h-24 w-32 text-naira-mint opacity-90" strokeWidth={1.5} />
            {/* Subtle checkmark overlay */}
            <div className="absolute bottom-6 right-6">
              <div className="rounded-full bg-naira-mint/20 p-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Heading & Body */}
        <div className="mt-8 text-center">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-cloud-white">
            Check your email
          </h1>
          <p className="mt-3 text-base text-gray-500">
            We just sent a magic link to your inbox. Click it to continue.
          </p>
        </div>

        {/* Resend section */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            onClick={handleResend}
            disabled={countdown > 0 || isResending}
            className="btn-primary group flex h-12 w-full max-w-xs items-center justify-center gap-2 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="h-4 w-4" />
            {isResending ? "Resending..." : "Resend link"}
          </button>

          {countdown > 0 && (
            <p className="text-sm text-muted tabular-nums">
              You can resend in <span className="text-naira-mint font-medium">{countdown}s</span>
            </p>
          )}

          {countdown === 0 && (
            <p className="text-sm text-naira-mint">Ready to resend!</p>
          )}
        </div>

        {/* Helper text */}
        <p className="mt-8 text-center text-xs text-white">
          Didn&apos;t receive it? Check spam or{" "}
          <button
            onClick={() => router.push("/onboarding-1")}
            className="text-naira-mint underline underline-offset-2 hover:text-naira-mint/80 transition-colors"
          >
            try another email
          </button>
        </p>
      </div>

      {/* Bottom glow */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[360px] -translate-x-1/2 rounded-full opacity-10 blur-[80px] bg-abuja-clay"
        aria-hidden="true"
      />
    </main>
  );
}