import "server-only";

import { createClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./config";

/**
 * Service-role client. Bypasses Row Level Security, so it is used
 * ONLY in server route handlers for the two jobs that genuinely need
 * it: 2FA challenge bookkeeping (a table with no user-facing policies
 * at all) and account deletion. The key comes from a server-only env
 * var and must never reach the browser.
 */
export function createAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!SUPABASE_URL || !serviceKey) {
    throw new Error("Supabase admin is not configured on the server.");
  }
  return createClient(SUPABASE_URL, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
