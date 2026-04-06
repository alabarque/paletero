import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { SupabaseEnv } from "../config/supabase-env";

export function createSupabaseClient(env: SupabaseEnv): SupabaseClient {
  return createClient(env.url, env.anonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false
    }
  });
}
