import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const getServerEnv = () => {
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error(
      "Missing Supabase server environment variables (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY)",
    )
  }

  return { supabaseUrl, supabaseServiceRoleKey }
}

let supabaseServerClient: SupabaseClient | null = null

export const getSupabaseServerClient = () => {
  if (!supabaseServerClient) {
    const { supabaseUrl, supabaseServiceRoleKey } = getServerEnv()
    supabaseServerClient = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        detectSessionInUrl: false,
        autoRefreshToken: false,
      },
      global: {
        headers: {
          "x-supabase-client": "nano-banana-server",
        },
      },
    })
  }

  return supabaseServerClient
}
