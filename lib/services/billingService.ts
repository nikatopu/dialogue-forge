"use client";

import { createClient } from "@/lib/supabase/client";
import { isPlanId, type PlanId } from "@/lib/billing/plans";

/** Reads the signed-in user's plan. Writes happen only in the billing webhook. */
export const billingService = {
  /** The user's plan; "free" when signed out, on error, or before billing is set up. */
  async currentPlan(): Promise<PlanId> {
    const { data, error } = await createClient().rpc("current_plan");
    if (error || !isPlanId(data)) return "free";
    return data;
  },

  /** Whether the user pays through Paddle (as opposed to free, or a granted plan). */
  async hasSubscription(): Promise<boolean> {
    const { data, error } = await createClient()
      .from("subscriptions")
      .select("paddle_subscription_id")
      .in("status", ["active", "trialing", "past_due", "paused"])
      .limit(1);
    return !error && (data?.length ?? 0) > 0;
  },

  /** Open Paddle's customer portal (payment method, invoices, cancelling). */
  async openPortal(): Promise<void> {
    const res = await fetch("/api/billing/portal", { method: "POST" });
    const body = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    if (!res.ok || !body.url) throw new Error(body.error ?? "Couldn't open the billing portal.");
    window.location.assign(body.url);
  },
};
