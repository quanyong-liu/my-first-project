# my-first-project
image editor clone

## Supabase Google Login

The Sign In button in the header now initiates a Supabase Google OAuth flow via
`GET /api/auth/google` and finishes on `app/auth/callback`.

1. Add the following environment variables before running the app:
   - `NEXT_PUBLIC_SITE_URL` (e.g., `http://localhost:3000`)
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_URL` (can be the same as `NEXT_PUBLIC_SUPABASE_URL`)
   - `SUPABASE_SERVICE_ROLE_KEY` (keep this value private; it is only used on the server)
2. Configure the Google provider inside the Supabase dashboard so that the redirect URL
   includes `NEXT_PUBLIC_SITE_URL/auth/callback`.
3. Start the app with `corepack pnpm install` (if you have not already) and `corepack pnpm dev`,
   then click **Sign In** to begin the OAuth dance.

The callback page finalizes the session using the Supabase browser client, so no private
keys are leaked to the frontend while still keeping the server logic in your control.
