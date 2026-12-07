import type { BillingInterval, PaidPlanId } from "./plans";

/**
 * Billing switches and Paddle identifiers, all from environment variables
 * (see docs/billing.md). Everything here is public: Paddle client tokens and
 * price IDs are meant to be used in the browser. Secrets (the webhook secret,
 * the API key, the Supabase service-role key) are read only in server routes.
 */

/**
 * Master switch. Off (the default), the pricing and refund pages 404 and no
 * upgrade buttons show. Plan limits from the database still apply either way,
 * so manual grants (Founding Forgers) work without it.
 */
export const BILLING_ENABLED = process.env.NEXT_PUBLIC_BILLING_ENABLED === "1";

export type PaddleEnvironment = "sandbox" | "production";

export const PADDLE_ENVIRONMENT: PaddleEnvironment =
  process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? "production" : "sandbox";

export const PADDLE_CLIENT_TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN ?? "";

/**
 * Paddle price IDs (`pri_…`), one per plan and interval. Written out in full
 * so Next.js inlines each variable at build time.
 */
export const PADDLE_PRICE_IDS: Record<PaidPlanId, Record<BillingInterval, string>> = {
  pro: {
    month: process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY ?? "",
    year: process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_YEARLY ?? "",
  },
  premium: {
    month: process.env.NEXT_PUBLIC_PADDLE_PRICE_PREMIUM_MONTHLY ?? "",
    year: process.env.NEXT_PUBLIC_PADDLE_PRICE_PREMIUM_YEARLY ?? "",
  },
};

/** The plan and interval a Paddle price ID stands for, or null if it isn't one of ours. */
export function planForPriceId(
  priceId: string,
  ids: Record<PaidPlanId, Record<BillingInterval, string>> = PADDLE_PRICE_IDS,
): { plan: PaidPlanId; interval: BillingInterval } | null {
  if (!priceId) return null;
  for (const plan of Object.keys(ids) as PaidPlanId[]) {
    for (const interval of ["month", "year"] as const) {
      if (ids[plan][interval] === priceId) return { plan, interval };
    }
  }
  return null;
}

/** Checkout needs a client token and every price ID. */
export function checkoutConfigured(): boolean {
  return (
    !!PADDLE_CLIENT_TOKEN &&
    Object.values(PADDLE_PRICE_IDS).every((p) => !!p.month && !!p.year)
  );
}
