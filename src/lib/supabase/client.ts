/* eslint-disable @typescript-eslint/no-explicit-any */
import { createBrowserClient } from "@supabase/ssr";

type BrowserClient = ReturnType<typeof createBrowserClient>;

/** Chainable no-op query builder used when Supabase env is absent (demo mode). */
function demoClient(): BrowserClient {
  const result = { data: null, error: null, count: 0 };
  const chain: any = new Proxy(function () {} as unknown as object, {
    get: () => () => chain,
    apply: () => chain,
  });
  chain.then = (resolve: (v: unknown) => unknown) => resolve(result);
  const auth = {
    getUser: async () => ({ data: { user: null }, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: null }),
    signUp: async () => ({ data: { user: null, session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
  };
  return { auth, from: () => chain } as unknown as BrowserClient;
}

export function createClient(): BrowserClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || process.env.NEXT_PUBLIC_DEMO_MODE === "1") {
    return demoClient();
  }
  return createBrowserClient(url, key);
}