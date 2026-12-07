import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  subscriptionFromEvent,
  verifyPaddleSignature,
  type PaddleEvent,
} from "@/lib/billing/paddleWebhook";

/**
 * Paddle Billing webhook. Paddle calls this on every subscription change;
 * we store the subscription so the database can enforce the right plan.
 *
 * Responses: 401 for a bad signature, 500 when our database write fails (so
 * Paddle retries), 200 for everything else, including events we ignore.
 * Setup: docs/billing.md.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const secret = process.env.PADDLE_WEBHOOK_SECRET ?? "";
  if (!secret) {
    console.error("[billing] PADDLE_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  // The signature covers the exact bytes Paddle sent, so read the raw text.
  const rawBody = await req.text();
  if (!verifyPaddleSignature(rawBody, req.headers.get("paddle-signature"), secret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: PaddleEvent;
  try {
    event = JSON.parse(rawBody) as PaddleEvent;
  } catch {
    return NextResponse.json({ error: "Malformed body" }, { status: 400 });
  }

  const parsed = subscriptionFromEvent(event);
  if (parsed.kind === "ignored") {
    return NextResponse.json({ ok: true, ignored: parsed.reason });
  }
  const r = parsed.record;

  try {
    const supabase = createAdminClient();

    // Later events for a subscription may not repeat the checkout's custom
    // data; fall back to the user we stored for it.
    let userId = r.userId;
    if (!userId) {
      const { data } = await supabase
        .from("subscriptions")
        .select("user_id")
        .eq("paddle_subscription_id", r.subscriptionId)
        .maybeSingle();
      userId = data?.user_id ?? null;
    }
    if (!userId) {
      console.warn(`[billing] ${event.event_type} for ${r.subscriptionId} has no user; ignored`);
      return NextResponse.json({ ok: true, ignored: "no user for this subscription" });
    }

    const { data: applied, error } = await supabase.rpc("upsert_paddle_subscription", {
      p_subscription_id: r.subscriptionId,
      p_user_id: userId,
      p_customer_id: r.customerId,
      p_plan: r.plan,
      p_interval: r.interval,
      p_status: r.status,
      p_current_period_end: r.currentPeriodEnd,
      p_cancel_at_period_end: r.cancelAtPeriodEnd,
      p_occurred_at: r.occurredAt,
    });

    if (error) {
      // 23503: the user id doesn't exist (deleted account). Retrying won't help.
      if (error.code === "23503") {
        console.warn(`[billing] ${r.subscriptionId}: user ${userId} not found; ignored`);
        return NextResponse.json({ ok: true, ignored: "unknown user" });
      }
      throw error;
    }

    return NextResponse.json({ ok: true, applied: !!applied });
  } catch (e) {
    console.error("[billing] webhook write failed", e);
    return NextResponse.json({ error: "Write failed" }, { status: 500 });
  }
}
