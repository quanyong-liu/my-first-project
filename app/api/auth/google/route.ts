import { NextRequest, NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

const getCallbackUrl = (request: NextRequest) => {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin
  return `${baseUrl}/auth/callback`
}

const errorResponse = (message: string, status = 500) => {
  return NextResponse.json({ error: message }, { status })
}

export async function GET(request: NextRequest) {
  const redirectTo = getCallbackUrl(request)

  let supabaseClient
  try {
    supabaseClient = getSupabaseServerClient()
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Missing Supabase server environment variables"

    return errorResponse(message, 500)
  }

  const { data, error } = await supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo,
      scopes: "openid email profile",
    },
  })

  if (error) {
    return errorResponse(error.message ?? "Failed to initiate Google sign in")
  }

  if (!data?.url) {
    return errorResponse("Unable to compute the Google login URL")
  }

  return NextResponse.redirect(data.url)
}
