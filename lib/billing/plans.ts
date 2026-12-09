/**
 * Plans and prices: the one place they're defined in the app.
 *
 * The pricing page, the Terms and Settings all read from here. Prices and
 * limits match the Pricing sheet in docs/planning/release-roadmap.xlsx; change
 * the sheet first (CLAUDE.md §2), then this file.
 *
 * Paid plans aren't on sale yet: checkout, webhooks and the database side of
 * paid limits live on the `feature/payments` branch (docs/billing.md there).
 * Once checkout opens, what a buyer is charged comes from Paddle's catalog, so
 * a price change has to be made in Paddle too. Free's limits are what the
 * database enforces today (lib/supabase/schema.sql).
 */

export type PlanId = "free" | "pro" | "premium";
export type PaidPlanId = Exclude<PlanId, "free">;
export type BillingInterval = "month" | "year";

export const BILLING_CURRENCY = "USD";

/** Months free when paying yearly ("2 months free"). */
export const MONTHS_FREE_YEARLY = 2;

const MB = 1024 * 1024;
const GB = 1024 * MB;

export interface PlanLimits {
  /** Cloud projects; null means unlimited. */
  cloudProjects: number | null;
  /** Largest saved size of one cloud project, in bytes. */
  projectBytes: number;
  /** Portrait storage across all cloud projects, in bytes. */
  portraitBytes: number;
}

export interface Plan {
  id: PlanId;
  name: string;
  /** Who it's for, one line. */
  tagline: string;
  /** USD per month when paying monthly; 0 for Free. */
  monthlyPrice: number;
  limits: PlanLimits;
  /** What the plan adds, for the pricing page. Only features that exist today. */
  features: string[];
  /** Planned features that come after the plan opens, shown as "later". */
  comingSoon?: string[];
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    tagline: "Everything you need to write, test and export dialogue.",
    monthlyPrice: 0,
    limits: { cloudProjects: 5, projectBytes: 5 * MB, portraitBytes: 100 * MB },
    features: [
      "The whole editor, with no cap on nodes",
      "Character library, portraits and voice metadata",
      "Preview, validation and JSON export, commercial use included",
      "Unlimited local projects, no account needed",
      "5 cloud projects, 5 MB each",
      "100 MB of portrait storage",
    ],
  },
  pro: {
    id: "pro",
    name: "Pro",
    tagline: "For a solo developer or writer shipping a game.",
    monthlyPrice: 6.99,
    limits: { cloudProjects: null, projectBytes: 20 * MB, portraitBytes: 5 * GB },
    features: [
      "Everything in Free",
      "Unlimited cloud projects",
      "20 MB per cloud project",
      "5 GB of portrait storage",
    ],
    comingSoon: ["Path analysis and coverage heatmap", "Comments and review mode", "90 days of version history"],
  },
  premium: {
    id: "premium",
    name: "Premium",
    tagline: "For a small team of up to 5 people writing one game together.",
    monthlyPrice: 21.99,
    limits: { cloudProjects: null, projectBytes: 20 * MB, portraitBytes: 25 * GB },
    features: [
      "Everything in Pro",
      "25 GB of portrait storage",
      "Priority support: a reply within one working day",
    ],
    comingSoon: ["Shared team workspace for up to 5 people", "Real-time co-editing", "1 year of version history"],
  },
};

export const PAID_PLANS: PaidPlanId[] = ["pro", "premium"];

/** Price for a year, with the months-free discount: 6.99 → 69.90. */
export function yearlyPrice(plan: Plan): number {
  return Math.round(plan.monthlyPrice * (12 - MONTHS_FREE_YEARLY) * 100) / 100;
}

export function priceFor(plan: Plan, interval: BillingInterval): number {
  return interval === "year" ? yearlyPrice(plan) : plan.monthlyPrice;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: BILLING_CURRENCY }).format(amount);
}

export function formatBytes(bytes: number): string {
  return bytes >= GB ? `${bytes / GB} GB` : `${Math.round(bytes / MB)} MB`;
}

export function isPlanId(value: unknown): value is PlanId {
  return value === "free" || value === "pro" || value === "premium";
}

/** Higher is more: premium > pro > free. */
export function planRank(plan: PlanId): number {
  return plan === "premium" ? 2 : plan === "pro" ? 1 : 0;
}
