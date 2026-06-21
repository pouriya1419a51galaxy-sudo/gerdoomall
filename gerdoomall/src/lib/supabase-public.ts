import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Public client — used in the browser and in server components for reads.
// Respects Row Level Security (RLS), so it can only see public data
// (active products, published articles, etc.)
export const supabasePublic = createClient(supabaseUrl, supabaseAnonKey)
