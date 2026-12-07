import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { BILLING_ENABLED, PADDLE_ENVIRONMENT } from "@/lib/billing/config";

/**
 * Opens Paddle's customer portal for the signed-in user, where they can
 * update their card, download invoices, switch plans or cancel. Returns the
 * portal URL; the page redirects to it.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API_BASE = PADDLE_ENVIRONMENT === "production"
  ? "https://api.paddle.com"
  : "https://sandbox-api.paddle.com";

export async function POST() {
  if (!BILLING_ENABLED) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const apiKey = process.env.PADDLE_API_KEY ?? "";
  if (!apiKey) {
    console.error("[billing] PADDLE_API_KEY is not set");
    return NextResponse.json({ error: "Billing isn't set up yet." }, { status: 500 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });

  // Row-level security limits this to the user's own subscriptions.
  const { data: sub } = await supabase
    .from("subscriptions")
    .select("paddle_customer_id, paddle_subscription_id")
    .eq("user_id", user.id)
    .not("paddle_customer_id", "is", null)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (!sub?.paddle_customer_id) {
    return NextResponse.json({ error: "No subscription found for this account." }, { status: 404 });
  }

  const res = await fetch(`${API_BASE}/customers/${encodeURIComponent(sub.paddle_customer_id)}/portal-sessions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ subscription_ids: [sub.paddle_subscription_id] }),
  });
  if (!res.ok) {
    console.error("[billing] portal session failed", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "Couldn't open the billing portal. Try again." }, { status: 502 });
  }
  const body = (await res.json()) as { data?: { urls?: { general?: { overview?: string } } } };
  const url = body.data?.urls?.general?.overview;
  if (!url) return NextResponse.json({ error: "Couldn't open the billing portal." }, { status: 502 });
  return NextResponse.json({ url });
}
