/**
 * Who sells Dialogue Forge's paid plans. Paddle requires the seller's legal
 * name in the Terms before it approves the account for live payments.
 *
 * TODO before going live: replace the placeholder with the legal name Paddle
 * has on file (the individual entrepreneur or company that owns the Paddle
 * account) and its country.
 */
export const SELLER = {
  legalName: "[Seller legal name — to confirm]",
  country: "Georgia",
  contactEmail: "support@dialogueforge.org",
} as const;

/** Days after a payment in which a refund is given on request, no questions asked. */
export const REFUND_WINDOW_DAYS = 14;
