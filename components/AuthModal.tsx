"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export type AuthMode = "signup" | "login";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthModal({
  open,
  mode,
  onClose,
}: {
  open: boolean;
  mode: AuthMode;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // Reset transient state whenever the modal (re)opens or switches mode.
  useEffect(() => {
    if (open) {
      setEmail("");
      setPassword("");
      setEmailError(null);
      setPasswordError(null);
      setSubmitting(false);
      setDone(false);
      // Focus the first field once mounted.
      const id = window.setTimeout(() => firstFieldRef.current?.focus(), 0);
      return () => window.clearTimeout(id);
    }
  }, [open, mode]);

  // ESC to close + focus trap on Tab.
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose]
  );

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const isSignup = mode === "signup";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let valid = true;

    if (!EMAIL_RE.test(email)) {
      setEmailError("Enter a valid email address.");
      valid = false;
    } else {
      setEmailError(null);
    }

    if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      valid = false;
    } else {
      setPasswordError(null);
    }

    if (!valid) return;

    // Demo: no backend. Show a loading state, then a success message.
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setDone(true);
    }, 1200);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onKeyDown={onKeyDown}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
        onClick={onClose}
        data-testid="modal-backdrop"
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        data-testid="auth-modal"
        className="relative z-10 w-full max-w-md animate-scale-in rounded-2xl border border-ink-700 bg-ink-900 p-7 shadow-2xl shadow-black/50"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          data-testid="modal-close"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-ink-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h2
          id="auth-modal-title"
          className="text-xl font-semibold text-white"
        >
          {isSignup ? "Create your account" : "Welcome back"}
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {isSignup
            ? "Start your 14-day StockSense trial — no card required."
            : "Sign in to pick up your watchlists and alerts."}
        </p>

        {done ? (
          <div
            data-testid="auth-success"
            className="mt-6 rounded-xl border border-brand-500/40 bg-brand-500/10 p-4 text-sm text-brand-50"
          >
            {isSignup
              ? "You're in — check your inbox to confirm your StockSense account."
              : "Signed in. Redirecting you to your dashboard…"}
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                ref={firstFieldRef}
                id="auth-email"
                type="email"
                data-testid="email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="trader@stocksense.io"
                aria-invalid={!!emailError}
                className="w-full rounded-lg border border-ink-700 bg-ink-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
              {emailError && (
                <p
                  data-testid="email-error"
                  role="alert"
                  className="mt-1.5 text-sm text-rose-400"
                >
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                data-testid="password-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                aria-invalid={!!passwordError}
                className="w-full rounded-lg border border-ink-700 bg-ink-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
              {passwordError && (
                <p
                  data-testid="password-error"
                  role="alert"
                  className="mt-1.5 text-sm text-rose-400"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-testid="auth-submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-400 disabled:cursor-not-allowed disabled:opacity-80"
            >
              {submitting && (
                <span
                  data-testid="auth-spinner"
                  role="status"
                  aria-label="Submitting"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                />
              )}
              {submitting
                ? "Working…"
                : isSignup
                ? "Create account"
                : "Sign in"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
