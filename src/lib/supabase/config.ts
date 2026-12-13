/**
 * Supabase configuration state. The site ships in "setup mode": until
 * the project's public URL and anon key exist as env vars, every auth
 * surface falls back to its pre-accounts behavior (login explains,
 * guest preview available) instead of breaking. The anon key is safe
 * to expose in the browser by design; Row Level Security is what
 * protects the data. The service-role key is server-only and is never
 * referenced from client code.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
}
