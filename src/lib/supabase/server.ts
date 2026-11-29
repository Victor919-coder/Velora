import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";

type CookieToSet = { name: string; value: string; options: CookieOptions };

const EMPTY = { data: null, error: null } as const;

interface DemoChain {
  select: () => DemoChain;
  eq: () => DemoChain;
  or: () => DemoChain;
  in: () => DemoChain;
  gte: () => DemoChain;
  lte: () => DemoChain;
  limit: () => DemoChain;
  order: () => DemoChain;
  maybeSingle: () => Promise<typeof EMPTY>;
  then: (resolve: (value: typeof EMPTY) => unknown) => unknown;
}

function createDemoClient(): SupabaseClient {
  const chain: DemoChain = {
    select: () => chain,
    eq: () => chain,
    or: () => chain,
    in: () => chain,
    gte: () => chain,
    lte: () => chain,
    limit: () => chain,
    order: () => chain,
    maybeSingle: () => Promise.resolve(EMPTY),
    then: (resolve) => resolve(EMPTY),
  };
  return {
    auth: { getUser: async () => ({ data: { user: null } }) },
    from: () => chain,
  } as unknown as SupabaseClient;
}

export async function createClient() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "1") {
    return createDemoClient();
  }

  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component where cookies are read-only.
          }
        },
      },
    },
  );
}