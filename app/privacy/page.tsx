import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft, Workflow } from "lucide-react";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { OPERATOR } from "@/lib/legal";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Dialogue Forge — what we collect, how we use it, and your rights.",
  path: "/privacy",
});

const LAST_UPDATED = "December 21, 2026";

const link = "text-primary underline underline-offset-2 hover:opacity-80 transition-opacity";

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground">
            Last updated: {LAST_UPDATED}
          </p>
        </div>

        <Section title="Overview">
          <p>
            Dialogue Forge is a visual dialogue editor. We respect your privacy
            and keep data collection minimal. This policy explains what
            information we collect, why we collect it, and how you can control
            it.
          </p>
          <p>
            Using Dialogue Forge locally (without an account) requires no
            personal data whatsoever. Cloud features are opt-in and require
            authentication.
          </p>
        </Section>

        <Section title="Who we are">
          <p>
            {OPERATOR.legalName ? (
              <>
                Dialogue Forge is run by {OPERATOR.legalName}
                {OPERATOR.address ? `, ${OPERATOR.address}, ${OPERATOR.country}` : ""}. We are the
                controller of the personal data described here: we decide why
                and how it&#39;s used.
              </>
            ) : (
              <>
                The people who run Dialogue Forge are the controller of the
                personal data described here: we decide why and how it&#39;s
                used.
              </>
            )}{" "}
            For anything about your data, email{" "}
            <a href={`mailto:${OPERATOR.contactEmail}`} className={link}>{OPERATOR.contactEmail}</a>.
          </p>
        </Section>

        <Section title="Information we collect">
          <Subsection title="When you use the editor (no account)">
            <p>
              None of your work. Your dialogue projects, including any
              character portraits you add, are stored only in your browser and
              never transmitted to our servers.
            </p>
          </Subsection>

          <Subsection title="When you sign in">
            <p>
              We collect the following from your OAuth provider (Google or
              GitHub):
            </p>
            <ul>
              <li>Email address</li>
              <li>Display name</li>
              <li>Profile picture URL</li>
              <li>OAuth provider identifier</li>
            </ul>
            <p>
              This information is stored in Supabase and used to identify your
              account and display your profile in the app. We may also use your
              email address to contact you about your own account when we need
              to — for example, a problem affecting your saved projects. Anything
              else is sent only if you opt in to product emails (below).
            </p>
          </Subsection>

          <Subsection title="Product emails (only if you opt in)">
            <p>
              Signed-in users can choose to get an email when a new release
              ships, and now and then a request for feedback — a few a year at
              most. It is <strong>off unless you turn it on</strong>, either when
              the app asks you once or in <strong>Settings → Account</strong>,
              where you can turn it off again at any time. Every product email
              has an unsubscribe link. We store your choice and when you made it.
              We never sell, rent or share email addresses.
            </p>
          </Subsection>

          <Subsection title="When you contact support">
            <p>
              The <Link href="/support" className={link}>support form</Link> sends
              us your email address, the topic you pick and your message. It
              reaches our inbox as an email, delivered by Resend, and we use it
              only to reply to you.
            </p>
          </Subsection>

          <Subsection title="When you buy a paid plan">
            <p>
              Pro and Premium aren&#39;t on sale yet; this is how it works once
              they are. Paddle.com, our reseller and Merchant of Record, runs the
              checkout. Paddle collects your payment details, name, email,
              billing country and anything else it needs for tax and fraud
              checks, under its own{" "}
              <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer" className={link}>privacy notice</a>.
              <strong> We never see or store your card details.</strong>
            </p>
            <p>
              Paddle tells us which account bought which plan, so we store
              Paddle&#39;s customer and subscription IDs, your plan, whether you
              pay monthly or yearly, the subscription&#39;s status, when the
              current period ends and whether you&#39;ve cancelled. We send
              Paddle your account ID and email so the purchase lands on the
              right account.
            </p>
          </Subsection>

          <Subsection title="Cookieless product analytics (PostHog)">
            <p>
              We use <strong>PostHog</strong>, hosted in the EU, to count how far
              people get through the product — landing on the site, opening the
              editor, adding a first node, creating a branch, running a preview,
              exporting. It runs <strong>without cookies</strong>: nothing is
              written to <code>document.cookie</code>, so it is not covered by the
              cookie banner and runs by default.
            </p>
            <p>
              <strong>If your browser sends Do Not Track or Global Privacy
              Control, it does not run at all</strong> — the script is never even
              downloaded. You are identified only by a random ID generated in your
              browser and stored in local storage; clearing your site data resets
              it. Your IP address is discarded rather than stored, and no
              geolocation is derived from it.
            </p>
            <p>
              Each event carries only counts and fixed labels — how many nodes are
              on the canvas, which export format, whether a visit is a return
              visit. The one exception is up to you: if you pick &ldquo;Something
              else&rdquo; in the export popup and type which engine you use, that
              engine name is sent too. If you arrive from a marketing link, its
              campaign parameters (<code>utm_source</code> and friends) are
              recorded against that
              anonymous ID so we can tell which channels bring people who actually
              use the editor.
            </p>
          </Subsection>

          <Subsection title="Usage analytics (only with your consent)">
            <p>
              Google Analytics and Microsoft Clarity run{" "}
              <strong>only if you accept cookies</strong> when asked. Decline, or
              ignore the banner, and neither script is loaded at all — nothing is
              requested, set, or sent. You can change your mind at any time via{" "}
              <strong>Cookie preferences</strong> in the footer.
            </p>
            <p>If you do accept, we collect:</p>
            <ul>
              <li>
                Feature interactions (template loaded, preview started, export
                triggered)
              </li>
              <li>Page views, session context (mobile or desktop), and device
                and browser type</li>
              <li>Project lifecycle events (created, deleted, duplicated)</li>
              <li>
                Anonymised session recordings and heatmaps showing how the
                interface is used — clicks, scrolling, and cursor movement
              </li>
            </ul>
            <p>
              <strong>We never collect:</strong> dialogue content, character
              names, node text, project names, or any part of your creative
              work.
            </p>
            <p>
              Analytics events are associated with an anonymous user ID — not
              your email or display name.
            </p>
          </Subsection>
        </Section>

        <Section title="How we use your information, and why we may">
          <ul>
            <li>
              <strong>To run your account, cloud projects and any paid
              plan</strong> — signing you in, saving your projects and portraits,
              showing your profile, applying your plan. We need this to provide
              the Service you asked for (performance of a contract).
            </li>
            <li>
              <strong>To answer support requests and email you about your own
              account</strong> when needed. Also needed to provide the Service.
            </li>
            <li>
              <strong>To understand how Dialogue Forge is used</strong> with
              cookieless PostHog analytics, and to keep the Service secure and
              free of abuse. These are our legitimate interests, kept narrow: no
              content, no names, no advertising profiles. You can object by
              emailing us, or turn analytics off with Do Not Track or Global
              Privacy Control.
            </li>
            <li>
              <strong>Google Analytics, Microsoft Clarity and product
              emails</strong> run only with your consent, which you can withdraw
              at any time (Cookie preferences in the footer; Settings → Account
              for emails).
            </li>
            <li>
              <strong>Payment and tax records</strong> are kept by Paddle as
              Merchant of Record, as the law requires of it.
            </li>
          </ul>
          <p>We do not sell, share, or use your data for advertising.</p>
        </Section>

        <Section title="How long we keep it">
          <ul>
            <li>
              Account details, cloud projects and portraits: until you delete
              them or ask us to delete your account. Deleting a project deletes
              its portraits.
            </li>
            <li>
              Subscription records: while your account exists, so your plan
              keeps working. Paddle keeps its own payment and tax records for as
              long as tax law requires.
            </li>
            <li>
              Your product-email choice: while your account exists, with the
              date you made it, so we can show you agreed.
            </li>
            <li>
              Support emails: as long as we need them to help you and keep a
              record of what we agreed, then deleted.
            </li>
            <li>
              Analytics: kept under PostHog&#39;s, Google&#39;s and
              Microsoft&#39;s retention settings for our accounts, tied only to
              a random ID.
            </li>
          </ul>
        </Section>

        <Section title="Data storage">
          <p>
            Account data and cloud projects are stored in{" "}
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              Supabase
            </a>
            . Supabase stores data in secure infrastructure and follows
            industry-standard security practices.
          </p>
          <p>
            Local projects (no account) are stored exclusively in your
            browser&#39;s{" "}
            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
              localStorage
            </code>
            . Portraits you add to a local project are kept in your
            browser&#39;s IndexedDB instead, because localStorage can&#39;t hold
            images. Clearing your browser data will delete them permanently.
          </p>
          <p>
            Portraits you upload to a cloud project are stored in Supabase
            Storage, in a folder for your account. To make them work in
            exported files and game engines, anyone who has a portrait&#39;s
            link can view that image; the links are random and not listed
            anywhere. Only you can upload or delete them. They are deleted when
            you delete the project, and ones you replaced or removed are
            cleaned up the next time you open it. Don&#39;t upload images you need to keep private.
          </p>
          <p>
            We protect what we store with HTTPS everywhere and database rules
            that only let your own account read or change your projects, and
            we keep access to the systems behind them to the people who run
            Dialogue Forge.
          </p>
          <p>
            Some of the services below store or process data outside your
            country, including in the United States. Where data leaves the EU,
            the EEA or the UK, those providers use the safeguards the law
            requires, such as the European Commission&#39;s Standard Contractual
            Clauses.
          </p>
        </Section>

        <Section title="Third-party services">
          <ul>
            <li>
              <strong>Supabase</strong> — authentication, database, and storage.{" "}
              <a
                href="https://supabase.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                Supabase Privacy Policy
              </a>
            </li>
            <li>
              <strong>Vercel</strong> — hosts the website. Like any web host, it
              processes your IP address and browser details to deliver pages and
              block abuse.{" "}
              <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>Vercel Privacy Policy</a>
            </li>
            <li>
              <strong>Resend</strong> — delivers messages sent through the
              support form.{" "}
              <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>Resend Privacy Policy</a>
            </li>
            <li>
              <strong>Paddle</strong>{" "}— payments for Pro and Premium, as our
              reseller and Merchant of Record, once they&#39;re on sale.{" "}
              <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer" className={link}>Paddle Privacy Notice</a>
            </li>
            <li>
              <strong>Google OAuth</strong> — optional sign-in provider.{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                Google Privacy Policy
              </a>
            </li>
            <li>
              <strong>GitHub OAuth</strong> — optional sign-in provider.{" "}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                GitHub Privacy Statement
              </a>
            </li>
            <li>
              <strong>PostHog (EU)</strong> — cookieless product analytics. Runs
              without cookies and is skipped entirely if your browser sends Do
              Not Track or Global Privacy Control.{" "}
              <a
                href="https://posthog.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                PostHog Privacy Policy
              </a>
            </li>
            <li>
              <strong>Google Analytics</strong> — usage analytics. Loaded only
              after you accept cookies.{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                Google Privacy Policy
              </a>
            </li>
            <li>
              <strong>Microsoft Clarity</strong> — anonymised session replay and
              heatmaps. Loaded only after you accept cookies.{" "}
              <a
                href="https://privacy.microsoft.com/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                Microsoft Privacy Statement
              </a>
            </li>
            <li>
              <strong>YouTube</strong> — plays the trailer on the home page, in
              privacy-enhanced mode (youtube-nocookie.com). Nothing loads from
              YouTube until you press play; after that, YouTube receives your IP
              address and browser details, as for any video it streams.{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Google Privacy Policy</a>
            </li>
          </ul>
        </Section>

        <Section title="Your rights">
          <ul>
            <li>
              <strong>Access</strong> — you can export all your cloud projects
              at any time from the Settings modal.
            </li>
            <li>
              <strong>Deletion</strong> — you can delete individual projects
              from the Projects dashboard. To delete your account and all
              associated data, contact us at the address below.
            </li>
            <li>
              <strong>Portability</strong> — all projects export as standard
              JSON files you can use in any runtime.
            </li>
            <li>
              <strong>Correction</strong> — your name and picture come from
              your Google or GitHub profile; change them there, or ask us.
            </li>
            <li>
              <strong>Objection and withdrawing consent</strong>{" "}— object to
              analytics, or withdraw consent for cookies or product emails, at
              any time. Withdrawing doesn&#39;t affect what happened before.
            </li>
            <li>
              <strong>Complaints</strong>{" "}— you can complain to the data
              protection authority where you live. We&#39;d like the chance to
              put it right first, so please write to us too.
            </li>
          </ul>
          <p>
            To use any of these rights, email us from the address you signed
            in with. We reply within one month.
          </p>
        </Section>

        <Section title="Cookies & local storage">
          <p>We use browser storage in these ways:</p>
          <ul>
            <li>
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                localStorage
              </code>{" "}
              — to save your local project and editor preferences (theme, panel
              state).
            </li>
            <li>
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                IndexedDB
              </code>{" "}
              — to keep portrait images for your local projects.
            </li>
            <li>
              Supabase session cookies — to keep you signed in across page
              loads. These are essential for authentication and cannot be
              disabled while using cloud features.
            </li>
            <li>
              YouTube&#39;s player — only after you press play on the trailer,
              it may store data in your browser under its own domain to run the
              video.
            </li>
            <li>
              Analytics cookies set by Google Analytics and Microsoft Clarity —{" "}
              <strong>only if you accept them</strong>. Your choice is
              remembered in{" "}
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                localStorage
              </code>{" "}
              and can be changed at any time via{" "}
              <strong>Cookie preferences</strong> in the footer.
            </li>
          </ul>
          <p>We do not use advertising cookies, and we do not sell your data.</p>
        </Section>

        <Section title="Children">
          <p>
            Dialogue Forge is not directed at children under 13. We do not
            knowingly collect personal information from children under 13. If
            you believe we have done so unintentionally, contact us and we will
            delete it promptly.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. Changes are
            effective when posted. The &#34;Last updated&#34; date at the top
            reflects the most recent revision. Continued use of Dialogue Forge
            after changes constitutes acceptance.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions or requests about your data? Reach out at{" "}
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:decoration-muted-foreground/40 [&_strong]:text-foreground [&_code]:font-mono">
        {children}
      </div>
    </section>
  );
}

function Subsection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
