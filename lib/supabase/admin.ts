import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Supabase with the service-role key: bypasses row-level security. Only for
 * server routes that must write rows users can't (the billing webhook). Never
 * import this from client code; the key must never reach a browser.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
