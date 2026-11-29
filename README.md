# Velora

Dating, considered. A production-quality dating web app built with Next.js 15
(App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Framer Motion, and
Supabase.

## Stack

- **Framework:** Next.js 15 (App Router, RSC)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS + shadcn/ui (new-york) + Framer Motion
- **Backend:** Supabase (Auth, Postgres, RLS, Storage, Realtime)
- **Validation:** Zod
- **Images:** next/image
- **Package manager:** pnpm

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in Supabase keys
pnpm dev
```

## Scripts

| Command            | Description                          |
| ------------------ | ------------------------------------ |
| `pnpm dev`         | Start the dev server                 |
| `pnpm build`       | Production build                     |
| `pnpm start`       | Serve the production build           |
| `pnpm lint`        | ESLint                               |
| `pnpm typecheck`   | `tsc --noEmit`                       |
| `pnpm db:push`     | Apply migrations to the linked project |
| `pnpm db:seed`     | Reset and seed the local database    |

## Project structure

```
src/
  app/
    (marketing)/   public marketing pages
    (auth)/        login, signup, age verification
    (app)/         authenticated app (discover, matches, messages, profile, settings)
  components/      UI + feature components
  hooks/           client hooks
  lib/             supabase clients, matching, validators, images
supabase/
  migrations/      SQL schema + RLS
  seed.sql         seed data
```

## Environment

Copy `.env.example` to `.env.local` and fill in your Supabase project values.
Never expose the service-role key to the browser.

## Themes

Four switchable themes live in `styles/tokens.css` and are applied via
`data-theme` on `<html>`: **Rose Glow**, **Midnight Orchid**, **Sunset**, and
**Aurora**. The choice is persisted in `localStorage` and defaults to the system
preference (dark → Midnight Orchid, light → Rose Glow). Switch themes in
**Settings → Appearance**. An `.aurora-bg` blurred-orb layer sits behind the app
and marketing shells.

## 3D & motion

- **Hero:** `HeroHeart3D` — an extruded heart with `MeshTransmissionMaterial`,
  auto-rotation and pointer tilt, lazy-loaded with `next/dynamic (ssr: false)`.
  A static WebP fallback is shown while loading, for `prefers-reduced-motion`,
  and on low-end devices (`navigator.hardwareConcurrency <= 4`).
- **Match moment:** `MatchModal` flies both photos together, then bursts 3D heart
  sprites + `canvas-confetti` in brand colors, with a soft `navigator.vibrate`.
- **Floating objects:** `FloatingObjects` parallax 3D sprites on landing and
  onboarding.
- **Tilt cards:** `TiltCard` adds ≤8° pointer tilt + glare on desktop only.
- **Badges & empty states:** `Badge3D` renders 3D assets from
  `public/icons/3d` with a line-icon fallback.

The 3D bundle is code-split and totals ~247 KB gzipped, loaded only where used;
the landing First Load JS stays ~159 KB.

## Demo mode

Set `NEXT_PUBLIC_DEMO_MODE=1` to run without Supabase: server and browser
clients return inert stubs and the middleware skips auth redirects. Used by the
screenshot/QA scripts.

## QA scripts

```bash
node scripts/capture-screens.ts   # Playwright screenshots → public/showcase
node scripts/smoke.mjs            # route + console-error smoke test
node scripts/gen-3d-assets.mjs    # regenerate /public/icons/{3d,intent} WebP
```