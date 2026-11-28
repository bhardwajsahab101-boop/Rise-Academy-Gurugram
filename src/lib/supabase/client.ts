import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
);

if (!isSupabaseConfigured && typeof window !== "undefined") {
  console.info(
    "Rise Academy: Supabase environment variables not configured. Falling back to local data service layer."
  );
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder-academy.supabase.co",
  supabaseKey || "placeholder-anon-key"
);
