/**
 * Who runs Dialogue Forge, for the Terms, the Privacy Policy and the Refund
 * Policy.
 *
 * Paddle reviews the site before it allows live payments, and it wants the
 * seller's legal name in the Terms and the Privacy Policy, plus a registered
 * address in the Privacy Policy. Use exactly the name and address on the
 * Paddle account (an individual entrepreneur's own name, or a company's
 * registered name). Until they're filled in, the pages leave those sentences
 * out rather than show a placeholder.
 */
export const OPERATOR: {
  /** Legal name, e.g. a company's registered name or an individual entrepreneur's name. */
  legalName: string | null;
  /** Registered address, one line, without the country (the pages add it). */
  address: string | null;
  /** Country whose law applies (see the Terms' "Governing law"). */
  country: string;
  /** Where support, privacy and refund questions go. */
  contactEmail: string;
} = {
  legalName: "Nikoloz Topuridze",
  address: "Nutsubidze Plato 3rd Micro District, 2nd Quarter, 3rd Building, Apt 11",
  country: "Georgia",
  contactEmail: "support@dialogueforge.org",
};

/**
 * Days after a payment in which a refund is given on request, no questions
 * asked. Paddle accepts 14 to 90 days and rejects "no refunds" policies.
 */
export const REFUND_WINDOW_DAYS = 14;
