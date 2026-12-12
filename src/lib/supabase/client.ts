import { createBrowserClient } from "@supabase/ssr";

// Browser-side Supabase client. Reads the public URL/key set once a
// Supabase project is provisioned and its env vars are added in Vercel.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
