"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { initializePaddle, type Paddle } from "@paddle/paddle-js";
import {
  BILLING_ENABLED,
  PADDLE_CLIENT_TOKEN,
  PADDLE_ENVIRONMENT,
  PADDLE_PRICE_IDS,
  checkoutConfigured,
} from "@/lib/billing/config";
import type { BillingInterval, PaidPlanId } from "@/lib/billing/plans";
import { useProjectStore } from "@/store/useProjectStore";
import { toast } from "@/lib/toast";

/** How long to wait for the webhook to record a new subscription. */
const PLAN_POLL_MS = 2000;
const PLAN_POLL_TRIES = 15;

/**
 * Paddle's overlay checkout. Loads Paddle.js once billing is switched on and
 * configured. After a payment the webhook records the plan; this polls the
 * user's plan until it changes so the page updates by itself.
 */
export function usePaddleCheckout() {
  const [paddle, setPaddle] = useState<Paddle | null>(null);
  const [waitingForPlan, setWaitingForPlan] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const available = BILLING_ENABLED && checkoutConfigured();

  const waitForPlanChange = useCallback(() => {
    const store = useProjectStore.getState();
    const before = store.plan;
    let tries = 0;
    setWaitingForPlan(true);
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = setInterval(async () => {
      tries++;
      await useProjectStore.getState().loadPlan();
      const now = useProjectStore.getState().plan;
      if (now !== before || tries >= PLAN_POLL_TRIES) {
        if (pollRef.current) clearInterval(pollRef.current);
        pollRef.current = null;
        setWaitingForPlan(false);
        if (now !== before) toast.success("You're on the new plan. Thank you!");
        else toast.info("Payment received. Your plan will update in a minute; refresh if it doesn't.");
      }
    }, PLAN_POLL_MS);
  }, []);

  useEffect(() => {
    if (!available) return;
    let cancelled = false;
    initializePaddle({
      environment: PADDLE_ENVIRONMENT,
      token: PADDLE_CLIENT_TOKEN,
      eventCallback: (event) => {
        if (event.name === "checkout.completed") waitForPlanChange();
      },
    })
      .then((instance) => { if (!cancelled && instance) setPaddle(instance); })
      .catch(() => { if (!cancelled) toast.error("Couldn't load checkout. Check your connection."); });
    return () => {
      cancelled = true;
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [available, waitForPlanChange]);

  const openCheckout = useCallback((plan: PaidPlanId, interval: BillingInterval) => {
    const { user } = useProjectStore.getState();
    if (!paddle || !user) return;
    paddle.Checkout.open({
      items: [{ priceId: PADDLE_PRICE_IDS[plan][interval], quantity: 1 }],
      // The webhook reads user_id to know whose plan this is.
      customData: { user_id: user.id },
      ...(user.email ? { customer: { email: user.email } } : {}),
      settings: { displayMode: "overlay", allowLogout: false },
    });
  }, [paddle]);

  return { available, ready: !!paddle, openCheckout, waitingForPlan };
}
