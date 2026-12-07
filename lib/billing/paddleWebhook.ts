import { createHmac, timingSafeEqual } from "node:crypto";
import { planForPriceId } from "./config";
import type { BillingInterval, PaidPlanId } from "./plans";

/**
 * Paddle Billing webhooks: signature check and turning a subscription event
 * into the row we store. Server only (uses node:crypto). Pure, so it's tested
 * without a network.
 *
 * Signature format (Paddle-Signature header): `ts=<unix seconds>;h1=<hex>`,
 * where h1 = HMAC-SHA256(secret, `${ts}:${raw body}`). During a secret
 * rotation Paddle sends one h1 per active secret.
 */

/** Signatures older than this are rejected, so a captured request can't be replayed later. */
export const SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

export function verifyPaddleSignature(
  rawBody: string,
  header: string | null,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): boolean {
  if (!header || !secret) return false;
  let ts = "";
  const signatures: string[] = [];
  for (const part of header.split(";")) {
    const [key, value] = part.split("=", 2).map((s) => s?.trim() ?? "");
    if (key === "ts") ts = value;
    else if (key === "h1" && value) signatures.push(value);
  }
  if (!/^\d+$/.test(ts) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - Number(ts)) > SIGNATURE_TOLERANCE_SECONDS) return false;

  const expected = createHmac("sha256", secret).update(`${ts}:${rawBody}`).digest();
  return signatures.some((sig) => {
    if (!/^[0-9a-f]+$/i.test(sig)) return false;
    const given = Buffer.from(sig, "hex");
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

/** The parts of a Paddle event we read. */
export interface PaddleEvent {
  event_type?: string;
  occurred_at?: string;
  data?: {
    id?: string;
    status?: string;
    customer_id?: string | null;
    custom_data?: Record<string, unknown> | null;
    items?: { price?: { id?: string } | null; status?: string }[];
    current_billing_period?: { ends_at?: string | null } | null;
    scheduled_change?: { action?: string | null } | null;
  };
}

export interface SubscriptionRecord {
  subscriptionId: string;
  /** From the checkout's custom data; null when the event doesn't carry it. */
  userId: string | null;
  customerId: string | null;
  plan: PaidPlanId;
  interval: BillingInterval;
  status: string;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  occurredAt: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ParseResult =
  | { kind: "subscription"; record: SubscriptionRecord }
  | { kind: "ignored"; reason: string };

/** Turn a `subscription.*` event into the row to store, or say why it's ignored. */
export function subscriptionFromEvent(
  event: PaddleEvent,
  priceIds?: Parameters<typeof planForPriceId>[1],
): ParseResult {
  if (!event.event_type?.startsWith("subscription.")) {
    return { kind: "ignored", reason: `not a subscription event (${event.event_type ?? "none"})` };
  }
  const d = event.data;
  if (!d?.id || !d.status || !event.occurred_at || Number.isNaN(Date.parse(event.occurred_at))) {
    return { kind: "ignored", reason: "event is missing its id, status or time" };
  }

  // Our plans are single-item subscriptions; take the first item we recognise.
  let match: ReturnType<typeof planForPriceId> = null;
  for (const item of d.items ?? []) {
    match = planForPriceId(item.price?.id ?? "", priceIds);
    if (match) break;
  }
  if (!match) return { kind: "ignored", reason: "no item matches a configured price ID" };

  const rawUser = d.custom_data?.user_id;
  const userId = typeof rawUser === "string" && UUID.test(rawUser) ? rawUser : null;

  return {
    kind: "subscription",
    record: {
      subscriptionId: d.id,
      userId,
      customerId: d.customer_id ?? null,
      plan: match.plan,
      interval: match.interval,
      status: d.status,
      currentPeriodEnd: d.current_billing_period?.ends_at ?? null,
      cancelAtPeriodEnd: d.scheduled_change?.action === "cancel",
      occurredAt: event.occurred_at,
    },
  };
}
