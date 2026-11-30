import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { IS_DEMO } from "../demo-mode";

function demoClient(): SupabaseClient {
  const noop = async () => ({ data: null, error: null });
  const auth = {
    getUser: async () => ({ data: { user: null }, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    signOut: noop,
    signInWithPassword: noop,
    signUp: noop,
    onAuthStateChange: () => ({
      data: { subscription: { unsubscribe: () => undefined } },
    }),
  };
  const builder = {
    select: () => builder,
    insert: () => builder,
    update: () => builder,
    delete: () => builder,
    eq: () => builder,
    neq: () => builder,
    in: () => builder,
    order: () => builder,
    limit: () => builder,
    single: async () => ({ data: null, error: null }),
    maybeSingle: async () => ({ data: null, error: null }),
    then: (resolve: (value: unknown) => unknown) => resolve({ data: [], error: null }),
  };
  return {
    auth,
    from: () => builder,
    storage: { from: () => ({ upload: noop, createSignedUrl: noop, remove: noop }) },
  } as unknown as SupabaseClient;
}

export function createClient(): SupabaseClient {
  if (IS_DEMO) return demoClient();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const key = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string;
  return createBrowserClient(url, key);
}