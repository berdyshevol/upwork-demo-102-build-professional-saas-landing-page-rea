# StockSense — Landing Page Demo

## Live demo

https://upwork-demo-102-build-professional.vercel.app


A polished, responsive, dark-theme SaaS landing page for **StockSense**, a
fictional real-time market-intelligence product for active traders. Built to
demonstrate production-grade landing-page work: clean dark UI, accessible
modals, and client-side form validation.

## What this demonstrates

- **Single-page scroll** with a sticky **Header**, **Hero**, **Features**,
  **Pricing**, and **Footer**.
- **Sign Up** and **Login** modals — open/close, focus trap, ESC-to-close,
  click-outside-to-close, and body-scroll lock.
- **Client-side validation** — email format and password length (≥ 8 chars)
  with inline errors, blocked submission, and a loading spinner on valid
  input.
- **Smooth-scroll** anchor navigation from the header links.
- **Fully responsive** at 320 / 768 / 1200px with no horizontal scroll, plus
  hover states on every interactive control.

All data (pricing tiers, watchlist preview) is static/in-memory — there is no
backend, no persistence, and no API keys required.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- [Playwright](https://playwright.dev/) for behavioral acceptance tests

## Run locally

```bash
pnpm install
pnpm dev
# open http://localhost:3000
```

## Tests

Behavioral acceptance tests cover every criterion in the spec (dark theme,
responsive overflow, modal open/close + ESC, validation, smooth-scroll nav,
hover states, pricing tiers).

```bash
pnpm exec playwright install chromium   # once
pnpm test
```

## Build

```bash
pnpm build
```
