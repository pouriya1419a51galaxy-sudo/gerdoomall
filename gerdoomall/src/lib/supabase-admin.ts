import { createClient } from '@supabase/supabase-js'

// ADMIN CLIENT — uses the service role key, which bypasses Row Level Security.
// NEVER import this file in a client component or expose this key to the browser.
// Only use inside: app/api/** route handlers, or server actions.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})
