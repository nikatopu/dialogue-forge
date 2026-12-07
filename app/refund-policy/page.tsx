import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Workflow } from "lucide-react";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { BILLING_ENABLED } from "@/lib/billing/config";
import { REFUND_WINDOW_DAYS, SELLER } from "@/lib/billing/seller";

export const metadata: Metadata = {
  title: "Refund Policy | Dialogue Forge",
  description: "How refunds work for Dialogue Forge Pro and Premium.",
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "December 7, 2026";

export default function RefundPolicyPage() {
  if (!BILLING_ENABLED) notFound();
  return (
    <div className="bg-background text-foreground">
      <header className="sticky top-0 z-10 h-14 flex items-center gap-3 px-5 border-b border-border/60 bg-background/90 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <Workflow className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold hidden sm:block">Dialogue Forge</span>
        </Link>
        <div className="w-px h-4 bg-border/60 hidden sm:block" />
        <Link href="/pricing" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to pricing
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-12 space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Refund Policy</h1>
          <p className="text-xs text-muted-foreground">Last updated: {LAST_UPDATED}</p>
        </div>

        <Section title="The short version">
          <p>
            If Dialogue Forge Pro or Premium isn&#39;t right for you, ask for a
            refund within <strong>{REFUND_WINDOW_DAYS} days</strong> of a payment
            and you&#39;ll get that payment back in full. No questions asked. This
            applies to every payment: the first one, monthly renewals and yearly
            renewals.
          </p>
        </Section>

        <Section title="How to ask">
          <ul>
            <li>
              Reply to your Paddle receipt email, or find the order at{" "}
              <a href="https://paddle.net" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">paddle.net</a>{" "}
              and request a refund there; or
            </li>
            <li>
              Email{" "}
              <a href={`mailto:${SELLER.contactEmail}`} className="text-primary underline underline-offset-2">{SELLER.contactEmail}</a>{" "}
              from the address you signed in with.
            </li>
          </ul>
          <p>
            Payments are processed by Paddle.com, our reseller and Merchant of
            Record, so the money is returned by Paddle to the card or account you
            paid with. Banks usually take 5–10 working days to show it.
          </p>
        </Section>

        <Section title="After the window">
          <p>
            After {REFUND_WINDOW_DAYS} days a payment isn&#39;t refunded, but you
            can cancel at any time so you&#39;re not charged again; you keep the
            plan until the end of the period you paid for. If something went
            wrong on our side, such as an outage or a duplicate charge, write to
            us and we&#39;ll put it right whenever it happened.
          </p>
        </Section>

        <Section title="What happens to your work">
          <p>
            A refund or cancellation never deletes anything. Your projects stay
            in your account on the Free plan and keep exporting as JSON. See the{" "}
            <Link href="/terms" className="text-primary underline underline-offset-2">Terms of Service</Link>{" "}
            for how plan limits apply after a downgrade.
          </p>
        </Section>

        <Section title="Your legal rights">
          <p>
            This policy adds to your rights under consumer law where you live; it
            doesn&#39;t take any away.
          </p>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}
