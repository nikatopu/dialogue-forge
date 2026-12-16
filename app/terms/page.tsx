import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, Workflow } from "lucide-react";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { PLANS, formatBytes } from "@/lib/billing/plans";
import { OPERATOR, REFUND_WINDOW_DAYS } from "@/lib/legal";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for Dialogue Forge — your rights, our responsibilities, and how the service works.",
  path: "/terms",
});

const LAST_UPDATED = "December 16, 2026";

const FREE = PLANS.free.limits;
const link = "text-primary underline underline-offset-2 hover:opacity-80 transition-opacity";

export default function TermsPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-10 h-14 flex items-center gap-3 px-5 border-b border-border/60 bg-background/90 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
            <Workflow className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold hidden sm:block">
            Dialogue Forge
          </span>
        </Link>
        <div className="w-px h-4 bg-border/60 hidden sm:block" />
        <Link
          href="/editor"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to editor
        </Link>
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-5 py-12 space-y-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight mb-2">
            Terms of Service
          </h1>
          <p className="text-xs text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <Section title="Acceptance">
          <p>
            By accessing or using Dialogue Forge (&#34;the Service&#34;), you
            agree to these Terms of Service. If you do not agree, please do not
            use the Service.
          </p>
          <p>
            These terms apply to all users — guests using the editor locally,
            signed-in users with cloud projects, and anyone on a paid plan.
          </p>
          {OPERATOR.legalName && (
            <p>
              Dialogue Forge is run by {OPERATOR.legalName}
              {OPERATOR.address ? `, ${OPERATOR.address}, ${OPERATOR.country}` : ""}{" "}
              (&#34;we&#34;, &#34;us&#34;).
            </p>
          )}
        </Section>

        <Section title="The Service">
          <p>
            Dialogue Forge is a web-based visual dialogue editor. It lets you
            create branching dialogue graphs, preview them, and export
            structured JSON for use in game engines and interactive experiences.
          </p>
          <p>
            The Service has a Free plan and two paid plans, Pro and Premium,
            described on the{" "}
            <Link href="/pricing" className={link}>Pricing</Link> page. The Free
            plan costs nothing and includes the whole editor, unlimited local
            projects and, for signed-in users, up to {FREE.cloudProjects}{" "}cloud
            projects. Pro and Premium aren&#39;t on sale yet; the &#34;Paid
            plans&#34; section below applies once they are.
          </p>
        </Section>

        <Section title="Your content">
          <p>
            You retain full ownership of all dialogue content, graphs, and
            projects you create with Dialogue Forge. We claim no intellectual
            property rights over your work.
          </p>
          <p>
            By saving a project to the cloud you grant us a limited,
            non-exclusive licence to store and transmit that content solely for
            the purpose of providing the Service to you.
          </p>
          <p>
            You are responsible for ensuring your content does not violate any
            applicable laws or third-party rights.
          </p>
        </Section>

        <Section title="Acceptable use">
          <p>You agree not to use Dialogue Forge to:</p>
          <ul>
            <li>
              Upload or distribute unlawful, harmful, or infringing content
            </li>
            <li>Interfere with or disrupt the Service or its infrastructure</li>
            <li>Use automated tools to scrape, crawl, or abuse the Service</li>
            <li>Circumvent account limits or access controls</li>
            <li>Impersonate another person or entity</li>
          </ul>
        </Section>

        <Section title="Accounts">
          <p>
            Creating an account via Google or GitHub OAuth is optional. Cloud
            features require an account; local editing does not.
          </p>
          <p>
            You are responsible for maintaining the security of your account. We
            are not liable for loss or damage resulting from unauthorised access
            to your account.
          </p>
          <p>
            We reserve the right to suspend or terminate accounts that violate
            these Terms.
          </p>
        </Section>

        <Section title="Cloud projects & data">
          <p>
            Cloud projects are stored on Supabase infrastructure. While we take
            reasonable precautions to protect your data, we do not guarantee
            uninterrupted availability or freedom from data loss.
          </p>
          <p>
            <strong>
              We strongly recommend exporting your projects regularly
            </strong>{" "}
            (Settings → Export local data, or Ctrl + S in the editor) as an
            independent backup.
          </p>
          <p>
            Each plan has limits. The Free plan allows {FREE.cloudProjects} cloud
            projects of up to {formatBytes(FREE.projectBytes)} each and{" "}
            {formatBytes(FREE.portraitBytes)}{" "}of uploaded portraits. If you move
            to a plan with lower limits, nothing is deleted: you can keep
            opening, saving and exporting your projects, but can&#39;t add cloud
            projects or let a project grow beyond the new limits until
            you&#39;re back under them.
          </p>
        </Section>

        <Section title="Paid plans">
          <p>
            Our order process is conducted by our online reseller Paddle.com.
            Paddle.com is the Merchant of Record for all our orders. Paddle
            provides all customer service inquiries and handles returns.
            Paddle&#39;s{" "}
            <a href="https://www.paddle.com/legal/checkout-buyer-terms" target="_blank" rel="noopener noreferrer" className={link}>buyer terms</a>{" "}
            also apply to your purchase.
          </p>
          <ul>
            <li>
              Pro and Premium are subscriptions, billed monthly or yearly in
              advance. They renew automatically at the end of each period until
              you cancel.
            </li>
            <li>
              You can cancel at any time from the{" "}
              <Link href="/pricing" className={link}>Pricing</Link>{" "}page. You keep
              the plan until the end of the period you paid for, and you
              aren&#39;t charged again.
            </li>
            <li>
              Refunds: ask within {REFUND_WINDOW_DAYS} days of any payment for a
              full refund. See the{" "}
              <Link href="/refund-policy" className={link}>Refund Policy</Link>.
            </li>
            <li>
              Prices are in US dollars. Any sales tax or VAT is calculated by
              Paddle and shown at checkout before you pay.
            </li>
            <li>
              If we change a plan&#39;s price, we&#39;ll email you at least 30
              days before the new price applies to your subscription, so you can
              cancel first.
            </li>
            <li>
              Features marked &#34;later&#34; on the Pricing page are planned,
              not promised. You pay for what&#39;s available when you buy.
            </li>
            <li>
              If we stop offering a paid plan, or close your account for any
              reason other than a breach of these Terms, we&#39;ll refund the
              unused part of the period you paid for.
            </li>
          </ul>
        </Section>

        <Section title="Availability & changes">
          <p>
            We provide the Service &#34;as is&#34; and &#34;as available&#34;.
            We may modify, suspend, or discontinue any part of the Service at
            any time, with or without notice.
          </p>
          <p>
            We will make reasonable efforts to preserve your data in the event
            of significant changes or discontinuation.
          </p>
        </Section>

        <Section title="Disclaimer of warranties">
          <p>
            The Service is provided without warranties of any kind, express or
            implied, including but not limited to warranties of merchantability,
            fitness for a particular purpose, or non-infringement.
          </p>
          <p>
            We do not warrant that the Service will be error-free,
            uninterrupted, or that defects will be corrected.
          </p>
        </Section>

        <Section title="Limitation of liability">
          <p>
            To the fullest extent permitted by applicable law, we are not liable
            for any indirect, incidental, special, consequential, or punitive
            damages — including loss of data, loss of profits, or loss of
            goodwill — arising from your use of or inability to use the Service.
          </p>
          <p>
            Our total liability to you for any claim arising from these Terms or
            the Service shall not exceed the amount you have paid us in the 12
            months preceding the claim. If you have not paid anything, our
            liability is zero.
          </p>
        </Section>

        <Section title="Intellectual property">
          <p>
            The Dialogue Forge source code is available under the{" "}
            <a
              href="https://github.com/nikatopu/dialogue-forge/blob/main/LICENSE.md"
              className={link}
              target="_blank"
              rel="noopener"
            >
              Functional Source License, Version 1.1, MIT Future License
            </a>{" "}
            (FSL-1.1-MIT). In short, you may use, copy, modify and share it for
            any purpose except a competing use: offering it to others in a
            commercial product or service that substitutes for Dialogue Forge
            or does substantially the same thing. Each version also becomes
            available under the MIT License two years after we release it. The
            license text, not this summary, is what applies.
          </p>
          <p>
            The Dialogue Forge name, logo and brand are not covered by that
            license and remain the property of its creator.
          </p>
          <p>
            The export format (
            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
              .forge.json
            </code>
            ) is open for use in your own projects and runtimes without
            restriction.
          </p>
        </Section>

        <Section title="Changes to these Terms">
          <p>
            We may update these Terms from time to time. The &#34;Last
            updated&#34; date at the top of this page reflects the most recent
            revision.
          </p>
          <p>
            Continued use of the Service after changes are posted constitutes
            your acceptance of the new Terms. If you disagree with the updated
            Terms, you may stop using the Service and request deletion of your
            account.
          </p>
        </Section>

        <Section title="Governing law">
          <p>
            These Terms are governed by the laws of Georgia (country). Any
            disputes shall be resolved in the courts of Georgia, unless
            otherwise required by applicable consumer protection law in your
            jurisdiction.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about these Terms? Email us at{" "}
            <a href={`mailto:${OPERATOR.contactEmail}`} className={link}>
              {OPERATOR.contactEmail}
            </a>
            .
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
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:decoration-muted-foreground/40 [&_strong]:text-foreground [&_code]:font-mono">
        {children}
      </div>
    </section>
  );
}
