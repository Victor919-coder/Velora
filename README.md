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