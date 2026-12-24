import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from "@/lib/supabase/config";

/**
 * Refreshes the Supabase session cookie on the routes where sign-in matters
 * (the editor, projects and the auth callback). It runs only there: public
 * pages are static and served straight from Vercel's cache, so a crawler
 * visit to them never starts a function. The rules that used to live here
 * for every page (noindex on non-production hosts, forwarding a stray OAuth
 * `?code=` to /auth/callback) are routing rules in next.config.ts now.
 */

/** A Supabase session cookie: sb-<project>-auth-token, or one of its chunks (.0, .1…). */
function hasSessionCookie(request: NextRequest): boolean {
  return request.cookies.getAll().some((c) => /^sb-.+-auth-token(\.\d+)?$/.test(c.name));
}

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  // No session cookie means signed out: nothing to refresh, so skip the
  // Supabase client and its Auth API call (most visits, and every crawler).
  // A copy run without Supabase keys has nothing to refresh either, even if
  // another app on localhost left an sb-… cookie behind (issue #1).
  if (!isSupabaseConfigured() || !hasSessionCookie(request)) return supabaseResponse;

  const { createServerClient } = await import("@supabase/ssr");
  const supabase = createServerClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Refresh the session, so the access token in the cookie stays valid.
  await supabase.auth.getUser();

  return supabaseResponse;
}

// Link prefetches are skipped: the visit that follows refreshes the session
// anyway, and a landing page prefetches /editor on every view. The lists are
// written out because Next reads this config without running it.
export const config = {
  matcher: [
    {
      source: "/editor",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
    {
      source: "/projects",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
    {
      source: "/projects/:path*",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
    "/auth/:path*",
  ],
};
