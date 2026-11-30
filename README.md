# Velora

Inclusive dating for people open to connecting across every racial, ethnic, and cultural background — with real compatibility depth, a genuinely usable free tier, and safety that is never paywalled.

> 18+ only. This repository is an original implementation; it reproduces common dating-app mechanics and UX patterns, not any third party's code, assets, or trademarks.

## Features

- **Marketing site** — landing page, about, safety, terms, privacy.
- **Auth** — email + password signup with 18+ birthdate gate, login, logout, session refresh in middleware.
- **Discovery** — swipe deck with like/pass/rewind, compatibility percentage, daily shortlist, match modal.
- **Matching** — prompt answers + weighted compatibility questions + interests + an *open to every background* signal. Race is never a ranking input.
- **Messaging** — match list, per-match threads, send with rate limiting.
- **Profile** — prompts, bio, intent, background, interests, openness toggle.
- **Settings** — discovery filters, premium upgrade, blocked accounts, data export/delete, logout.
- **Onboarding** — weighted compatibility questions that feed the match score.
- **Safety** — report, block/unmatch, photo-verified badge, EXIF stripping on upload, in-memory rate limiting, moderation queue at `/admin/moderation`.
- **Premium** — single tier (unlimited likes, see who liked you, advanced filters, weekly boost) behind `STRIPE_SECRET_KEY`; stubbed in demo mode.
- **PWA** — installable manifest, standalone display, theme color, icon.
- **Theming** — four themes (`rose-glow`, `midnight-orchid`, `sunset`, `aurora`) with a pre-paint script and reduced-motion support.

## Stack

Next.js 15 (App Router, RSC) · React 19 · TypeScript (strict) · Tailwind CSS + shadcn-style primitives · Framer Motion · Supabase (Postgres + RLS, Auth, Storage, Realtime) · Zod · pnpm.

## Shared package

`packages/shared` (`@velora/shared`) is a pnpm workspace package holding the framework-agnostic core: domain types, Zod validators, matching/scoring rules, and a typed `createApiClient()` fetch wrapper. The Next.js app consumes it via `transpilePackages`; a future Expo React Native app can depend on the same package without rewrites. No other languages or frameworks are introduced.

## Quick start

```bash
pnpm install
cp .env.example .env.local   # optional: leave Supabase vars empty for demo mode
pnpm dev
```

Open http://localhost:3000.

**Demo mode** is automatic when `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` is missing (or `NEXT_PUBLIC_DEMO_MODE=1`). It uses in-memory data so the whole app runs with zero configuration.

### Real backend

1. Create a Supabase project and set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
2. Apply the schema and seed questions:

```bash
pnpm db:push     # applies supabase/migrations
pnpm db:reset    # local reset (destructive)
```

3. For payments, set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PREMIUM_PRICE_ID`.

## Scripts

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build / server |
| `pnpm lint` | ESLint (`next lint`) |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm smoke` | Playwright route smoke test against `BASE_URL` |
| `pnpm audit` | Responsive overflow + labeling audit (360px and 1280px) |
| `pnpm shots` | Capture route screenshots into `artifacts/screens` |
| `pnpm db:push` / `pnpm db:reset` | Supabase schema apply / reset |

## Project structure

```
packages/shared/      @velora/shared — types, Zod validators, matching rules, typed API client
src/
  app/
    (marketing)/      landing, about, safety, terms, privacy
    (auth)/           login, signup, verify-age
    (app)/            discover, matches, messages, profile, settings, onboarding
    admin/moderation/ report review queue
    api/              auth, likes, messages, profile, preferences, answers, safety, billing
  components/         UI primitives, swipe deck, thread, editors, nav
  lib/                demo data, data access, billing, safety, demo mode
  supabase/           client, server, middleware, admin
supabase/
  migrations/0001_init.sql   tables, indexes, RLS policies
  seed.sql                   compatibility questions
scripts/              smoke, audit, capture
```

## Data model

`profiles`, `preferences`, `likes`, `matches`, `messages`, `blocks`, `reports`, `entitlements`, `questions`, `answers` — all row-level secured. Users can read active profiles, mutate only their own rows, and participants can read/write only their own matches and messages.

## Deployment

Deploy to Vercel with a Supabase Cloud project. Set the public Supabase URL/anon key, the service-role key, and the Stripe variables in the project settings, then apply `supabase/migrations/0001_init.sql`.

## License

Original code in this repository. Third-party dependencies retain their own licenses.