"use client";

import { useState } from "react";
import AuthModal, { type AuthMode } from "./AuthModal";

type Tier = {
  name: string;
  priceMonthly: number;
  blurb: string;
  features: string[];
  highlighted: boolean;
  cta: string;
};

const TIERS: Tier[] = [
  {
    name: "Starter",
    priceMonthly: 0,
    blurb: "For traders sizing up the market.",
    features: [
      "Real-time quotes on 1 watchlist",
      "5 price & volume alerts",
      "End-of-day summary email",
      "Community signal feed",
    ],
    highlighted: false,
    cta: "Start free",
  },
  {
    name: "Pro",
    priceMonthly: 29,
    blurb: "For active traders who act on the move.",
    features: [
      "Unlimited real-time watchlists",
      "Unlimited smart alerts",
      "Intraday momentum & anomaly signals",
      "Portfolio risk & exposure dashboard",
      "API access",
    ],
    highlighted: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Desk",
    priceMonthly: 99,
    blurb: "For teams running a trading desk.",
    features: [
      "Everything in Pro",
      "Shared team watchlists & alerts",
      "Backtesting & strategy replay",
      "Priority data feeds & SLAs",
      "SSO and audit log",
    ],
    highlighted: false,
    cta: "Talk to sales",
  },
];

const FEATURES = [
  {
    title: "Live trade signals",
    body: "Sub-second tick data distilled into momentum, breakout, and anomaly signals — so you see the setup forming, not the candle after it closed.",
    icon: "M3 17l5-5 4 4 8-8",
  },
  {
    title: "Alerts that reach you",
    body: "Set conditions on price, volume, or volatility once. StockSense pings you on web, email, and mobile the instant they trigger.",
    icon: "M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM9 19a3 3 0 0 0 6 0",
  },
  {
    title: "Portfolio in context",
    body: "Track exposure, sector concentration, and drawdown live. Know your risk before the market reminds you of it.",
    icon: "M4 19V5m0 14h16M8 15l3-4 3 2 4-6",
  },
  {
    title: "Built for speed",
    body: "A keyboard-first interface and a streaming API that keeps your charts, alerts, and watchlists in lockstep across every device.",
    icon: "M13 2L3 14h7l-1 8 10-12h-7l1-8z",
  },
];

export default function Landing() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("signup");

  function openAuth(next: AuthMode) {
    setMode(next);
    setOpen(true);
  }

  return (
    <>
      {/* Ambient gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_70%_-10%,rgba(99,102,241,0.18),transparent),radial-gradient(50rem_30rem_at_0%_10%,rgba(56,189,248,0.10),transparent)]"
      />

      {/* ---------------------------------------------------------------- */}
      {/* Header */}
      {/* ---------------------------------------------------------------- */}
      <header
        data-testid="site-header"
        className="sticky top-0 z-40 border-b border-ink-800/70 bg-ink-950/70 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#hero" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white">
              S
            </span>
            <span className="text-base font-semibold tracking-tight text-white">
              StockSense
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a
              data-testid="nav-link-features"
              href="#features"
              className="transition-colors hover:text-white"
            >
              Features
            </a>
            <a
              data-testid="nav-link-pricing"
              href="#pricing"
              className="transition-colors hover:text-white"
            >
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              data-testid="nav-login"
              onClick={() => openAuth("login")}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-ink-800 hover:text-white"
            >
              Log in
            </button>
            <button
              data-testid="nav-signup"
              onClick={() => openAuth("signup")}
              className="rounded-lg bg-brand-600 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
            >
              Sign up
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* -------------------------------------------------------------- */}
        {/* Hero */}
        {/* -------------------------------------------------------------- */}
        <section id="hero" className="relative">
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-850 px-3 py-1 text-xs font-medium text-brand-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live market data, streaming now
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
                Real-time market intelligence for{" "}
                <span className="text-gradient">active traders</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
                StockSense turns raw tick data into signals, alerts, and
                portfolio insight — so you act before the move, not after the
                candle closes.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  data-testid="hero-signup"
                  onClick={() => openAuth("signup")}
                  className="w-full rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500 sm:w-auto"
                >
                  Start free trial
                </button>
                <a
                  href="#features"
                  className="w-full rounded-lg border border-ink-700 px-6 py-3 text-center text-sm font-semibold text-slate-200 transition-colors hover:border-brand-500 hover:text-white sm:w-auto"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">
                No credit card required · 14-day Pro trial · Cancel anytime
              </p>
            </div>

            {/* Faux dashboard preview */}
            <div className="mx-auto mt-14 max-w-4xl rounded-2xl border border-ink-700 bg-ink-900/80 p-4 shadow-2xl shadow-black/40 sm:p-6">
              <div className="flex items-center justify-between border-b border-ink-800 pb-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="text-xs text-slate-500">
                  watchlist · momentum
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                {[
                  { t: "NVDA", p: "+3.18%", up: true },
                  { t: "AAPL", p: "+0.74%", up: true },
                  { t: "TSLA", p: "-1.92%", up: false },
                  { t: "SPY", p: "+0.41%", up: true },
                ].map((row) => (
                  <div
                    key={row.t}
                    className="rounded-xl border border-ink-800 bg-ink-850 p-3"
                  >
                    <div className="text-sm font-semibold text-white">
                      {row.t}
                    </div>
                    <div
                      className={`mt-1 text-sm font-medium ${
                        row.up ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {row.p}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------------- */}
        {/* Features */}
        {/* -------------------------------------------------------------- */}
        <section id="features" className="scroll-mt-20 border-t border-ink-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Everything you need to trade with conviction
              </h2>
              <p className="mt-4 text-slate-300">
                One streaming workspace for the data, the signals, and the
                risk picture — no spreadsheet gymnastics required.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  data-testid="feature-card"
                  className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6 transition-colors hover:border-brand-500/60"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600/15 text-brand-400">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d={f.icon}
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------------- */}
        {/* Pricing */}
        {/* -------------------------------------------------------------- */}
        <section id="pricing" className="scroll-mt-20 border-t border-ink-800/60">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Pricing that scales with your edge
              </h2>
              <p className="mt-4 text-slate-300">
                Start free. Upgrade when the signals start paying for
                themselves.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {TIERS.map((tier) => (
                <div
                  key={tier.name}
                  data-testid="pricing-card"
                  data-highlighted={tier.highlighted ? "true" : "false"}
                  className={`relative flex flex-col rounded-2xl border p-7 ${
                    tier.highlighted
                      ? "border-brand-500 bg-ink-900 shadow-2xl shadow-brand-600/20 lg:-translate-y-2"
                      : "border-ink-800 bg-ink-900/50"
                  }`}
                >
                  {tier.highlighted && (
                    <span
                      data-testid="pricing-card-highlighted"
                      className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white"
                    >
                      Most popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{tier.blurb}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      ${tier.priceMonthly}
                    </span>
                    <span className="text-sm text-slate-400">/mo</span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 shrink-0 text-brand-400"
                          width="18"
                          height="18"
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M4 10l4 4 8-9"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openAuth("signup")}
                    className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                      tier.highlighted
                        ? "bg-brand-600 text-white hover:bg-brand-500"
                        : "border border-ink-700 text-slate-200 hover:border-brand-500 hover:text-white"
                    }`}
                  >
                    {tier.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------------------------------------------------------------- */}
      {/* Footer */}
      {/* ---------------------------------------------------------------- */}
      <footer className="border-t border-ink-800/60">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                  S
                </span>
                <span className="text-base font-semibold text-white">
                  StockSense
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-400">
                Real-time market intelligence for active traders.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
              <div>
                <div className="font-semibold text-white">Product</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li><a href="#features" className="hover:text-white">Features</a></li>
                  <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                  <li><a href="#hero" className="hover:text-white">Overview</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white">Company</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li><a href="#hero" className="hover:text-white">About</a></li>
                  <li><a href="#hero" className="hover:text-white">Careers</a></li>
                  <li><a href="#hero" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-white">Legal</div>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li><a href="#hero" className="hover:text-white">Privacy</a></li>
                  <li><a href="#hero" className="hover:text-white">Terms</a></li>
                  <li><a href="#hero" className="hover:text-white">Disclosures</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-ink-800/60 pt-6 text-xs text-slate-500">
            © 2026 StockSense. Market data shown is illustrative. Not
            investment advice.
          </div>
        </div>
      </footer>

      <AuthModal open={open} mode={mode} onClose={() => setOpen(false)} />
    </>
  );
}
