const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const IS_DEMO =
  process.env.NEXT_PUBLIC_DEMO_MODE === "1" || !supabaseUrl || !supabaseKey;

export const DEMO_USER_ID = "demo-me";