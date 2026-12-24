/**
 * The Supabase settings, read once. Written out in full so Next inlines them
 * into the browser bundle.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * False on a copy run without Supabase keys, such as a fresh clone with no
 * .env.local. The editor then works locally only: nothing creates a Supabase
 * client, sign-in explains why it's unavailable, and cloud features stay off
 * (GitHub issue #1).
 */
export function isSupabaseConfigured(): boolean {
  return SUPABASE_URL !== "" && SUPABASE_ANON_KEY !== "";
}
