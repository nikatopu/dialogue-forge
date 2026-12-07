# Billing (Paddle)

Paid plans live on the `feature/payments` branch only. They are not on `staging` or `main` until we decide to launch.

Paddle is the merchant of record: it takes the payment, sends the invoice, and charges and pays sales tax and VAT. We sell to Paddle, and Paddle pays us out.

## How it fits together

| Piece | Where | What it does |
| --- | --- | --- |
| Plans and prices | `lib/billing/plans.ts` | Free, Pro ($6.99), Premium ($21.99). Yearly is 10× monthly (2 months free). The pricing page and limit displays read this file. |
| Switches and IDs | `lib/billing/config.ts` | Reads the env vars below. `BILLING_ENABLED` is off unless `NEXT_PUBLIC_BILLING_ENABLED=1`. |
| Seller details | `lib/billing/seller.ts` | Legal name, country, contact email, refund window (14 days). Shown in Terms and the refund policy. |
| Checkout | `hooks/usePaddleCheckout.ts` | Paddle.js overlay checkout. Sends `customData.user_id` so the webhook knows whose plan it is. |
| Webhook | `app/api/billing/webhook/route.ts` | Verifies Paddle's signature, then writes `subscriptions` through `upsert_paddle_subscription`. |
| Customer portal | `app/api/billing/portal/route.ts` | Opens Paddle's portal (card, invoices, cancel) for the signed-in user. |
| Enforcement | `lib/supabase/schema.sql`, "Plans & billing" | `plan_limits()` holds the real limits; triggers and storage policies apply them. |

**The database limits are what count.** `plan_limits()` in SQL and `PLANS` in `plans.ts` must say the same thing. If you change one, change the other.

A user's plan is the best of their active subscriptions and unexpired `plan_grants`. Downgrading never deletes anything:

- existing cloud projects stay;
- a project over the new size limit still saves as long as it doesn't grow;
- the project-count limit is only checked when a project moves to the cloud.

## 1. Database

In the Supabase SQL editor, run the **"Plans & billing (feature/payments branch)"** section of `lib/supabase/schema.sql`. Run it after the v1.5.0 section. It is safe to run more than once.

Do this on a staging project first. The section replaces `enforce_cloud_project_limit`, the 5 MB project check and the portrait upload policy with plan-aware versions. Free users keep the same limits (5 projects, 5 MB, 100 MB of portraits).

## 2. Paddle sandbox

Sign up at [sandbox-vendors.paddle.com](https://sandbox-vendors.paddle.com). The sandbox needs no business verification and charges no real cards.

1. **Products.** Create two products, Pro and Premium. Each needs two prices:

   | Product | Monthly | Yearly |
   | --- | --- | --- |
   | Pro | $6.99 / month | $69.90 / year |
   | Premium | $21.99 / month | $219.90 / year |

   Copy the four price IDs (`pri_…`).

2. **Client-side token.** Developer tools → Authentication → create a client-side token (`test_…` in sandbox).

3. **API key.** Developer tools → Authentication → create an API key that can create customer portal sessions. It is a secret: server only.

4. **Default payment link.** Checkout → Checkout settings → set the default payment link to the pricing page, for example `https://<your deployment>/pricing`. Paddle refuses to open checkout until one is set, even for the overlay.

5. **Webhook.** Developer tools → Notifications → new destination:
   - URL: `https://<your deployment>/api/billing/webhook`
   - Events: every `subscription.*` event (created, activated, updated, canceled, past_due, paused, resumed, trialing). The route ignores everything else.
   - Copy the destination's secret key.

   To test from your laptop, expose port 3000 with a tunnel (ngrok or Cloudflare Tunnel) and use that URL.

## 3. Environment variables

Set these in `.env.local` for local work and in Vercel for the deployment that has billing. Never commit them.

| Variable | Public? | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_BILLING_ENABLED` | yes | `1` to show pricing and checkout. Leave unset everywhere else. |
| `NEXT_PUBLIC_PADDLE_ENV` | yes | `sandbox` or `production` |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` | yes | client-side token |
| `NEXT_PUBLIC_PADDLE_PRICE_PRO_MONTHLY` | yes | `pri_…` |
| `NEXT_PUBLIC_PADDLE_PRICE_PRO_YEARLY` | yes | `pri_…` |
| `NEXT_PUBLIC_PADDLE_PRICE_PREMIUM_MONTHLY` | yes | `pri_…` |
| `NEXT_PUBLIC_PADDLE_PRICE_PREMIUM_YEARLY` | yes | `pri_…` |
| `PADDLE_WEBHOOK_SECRET` | **no** | the notification destination's secret key |
| `PADDLE_API_KEY` | **no** | API key, for the customer portal |
| `SUPABASE_SERVICE_ROLE_KEY` | **no** | Supabase → Project settings → API. The webhook uses it to write subscriptions. |

`NEXT_PUBLIC_*` values are built into the page, so redeploy after changing them.

## 4. Test it

1. Sign in, open `/pricing` and pick Pro. Pay with card `4242 4242 4242 4242`, any future date and any CVC.
2. Within a few seconds the page says "You're on the new plan". The account menu shows Pro and "Unlimited" cloud projects.
3. In Supabase, `subscriptions` has a row with `status = active`.
4. Click "Manage billing", cancel in Paddle's portal, and check that the row gets `cancel_at_period_end = true`. The plan stays until the period ends.
5. In Paddle, Developer tools → Notifications → the destination → replay an event. The route answers 200, and an older event doesn't overwrite a newer one.

If the plan doesn't change, look at the webhook's delivery log in Paddle and the function logs in Vercel. Lines start with `[billing]`.

## Founding Forgers and other manual grants

A grant gives a plan without a subscription. Run in the SQL editor:

```sql
INSERT INTO public.plan_grants (user_id, plan, reason)
SELECT id, 'pro', 'founding_forger' FROM auth.users WHERE email = '<their email>';
```

Add `expires_at` for a grant that ends. Grants work even with `BILLING_ENABLED` off, because the limits come from the database.

## Known gaps

- **Switching between Pro and Premium** isn't in Paddle's customer portal. A subscriber who wants to switch sees "Contact us to switch", and we change it by hand in Paddle. The fix is a route that calls Paddle's update-subscription API with the new price and proration.
- **Paid features beyond space** (shipping tools, teams) aren't built. The plans list them as "coming".

## Before going live

- [ ] Fill in the seller's legal name in `lib/billing/seller.ts`. Terms and the refund policy show it.
- [ ] Confirm the 14-day refund window (`REFUND_WINDOW_DAYS`).
- [ ] Create the live Paddle account and complete business verification.
- [ ] Get the domain approved by Paddle. Their review checks that the site shows pricing, Terms, a refund policy and a privacy policy. `/pricing`, `/terms`, `/refund-policy` and `/privacy` cover that once billing is on.
- [ ] Ask Paddle for a quote. Their standard fee is 5% + $0.50 per charge, which is heavy on a $6.99 monthly plan, and they can offer different terms for charges under $10.
- [ ] Repeat steps 2–3 in the live account with `NEXT_PUBLIC_PADDLE_ENV=production`.
- [ ] Run the billing SQL on the production database.
- [ ] Update the `Pricing` sheet in `docs/planning/release-roadmap.xlsx` to the final prices.
