"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import type { Session } from "@supabase/supabase-js"

type AuthState = "loading" | "error"

export default function AuthCallbackPage() {
  const router = useRouter()
  const [status, setStatus] = useState<AuthState>("loading")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const supabase = getSupabaseBrowserClient()
    let isMounted = true
    let redirecting = false

    const finishWithSession = (session: Session | null) => {
      if (redirecting || !session) return
      redirecting = true

      if (typeof window !== "undefined" && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname)
      }

      router.replace("/")
    }

    const { data: authState } = supabase.auth.onAuthStateChange((_, session) => {
      finishWithSession(session)
    })

    const finalizeSession = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (!isMounted) return

      if (error) {
        setErrorMessage(error.message ?? "Unable to finalize Google sign-in.")
        setStatus("error")
        return
      }

      finishWithSession(data.session ?? null)
    }

    finalizeSession().catch((error) => {
      if (!isMounted) return
      const message =
        error instanceof Error
          ? error.message
          : "Unable to finalize Google sign-in."
      setErrorMessage(message)
      setStatus("error")
    })

    return () => {
      isMounted = false
      authState?.subscription.unsubscribe()
    }
  }, [router])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <div className="w-full max-w-md rounded-2xl border border-border/20 bg-card/80 p-8 shadow-xl backdrop-blur">
        {status === "loading" && (
          <>
            <p className="text-2xl font-semibold text-foreground">Finishing Google sign in…</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Redirecting you back to the editor as soon as the session is ready.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <p className="text-2xl font-semibold text-destructive">
              {errorMessage ?? "Unable to complete Google sign in."}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Once the issue is resolved, try signing in again.
            </p>
            <Button
              variant="ghost"
              className="mt-6"
              onClick={() => router.replace("/")}
            >
              Return to home
            </Button>
          </>
        )}
      </div>
    </main>
  )
}
