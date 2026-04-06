export interface SupabaseEnv {
  anonKey: string;
  url: string;
}

export function readSupabaseEnv(
  source: Record<string, string | undefined> = process.env
): SupabaseEnv {
  const url = source.EXPO_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = source.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url) {
    throw new Error("Missing EXPO_PUBLIC_SUPABASE_URL");
  }

  if (!anonKey) {
    throw new Error("Missing EXPO_PUBLIC_SUPABASE_ANON_KEY");
  }

  return {
    anonKey,
    url
  };
}
