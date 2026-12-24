"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BellRing, Check, Clock, Workflow } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/atoms/Button";
import { SignInModal } from "@/components/organisms/SignInModal";
import { CompareCta } from "@/components/organisms/CompareCta";
import { useProjectStore } from "@/store/useProjectStore";
import { useEmailPreference } from "@/hooks/useEmailPreference";
import { PLANS, type BillingInterval, type Plan } from "@/lib/billing/plans";
import { REFUND_WINDOW_DAYS } from "@/lib/legal";
import { childVariant, containerVariant } from "@/lib/motionVariants";
import { toast } from "@/lib/toast";
import { PlanCard } from "./PlanCard";
import style from "./PricingPage.module.scss";

const FAQ = [
  {
    q: "When can I get Pro or Premium?",
    a: "Soon. The prices on this page are the ones they'll open at. Press Notify me on either plan and we'll email you when they do. Until then, everyone is on Free, which has the whole editor.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes, from this page. You keep your plan until the end of the period you've paid for, and you're not charged again.",
  },
  {
    q: "What happens to my projects if I stop paying?",
    a: "Nothing is deleted. Your cloud projects stay, and they still open, save and export. You can't add cloud projects beyond the Free limit until you're under it, and a project bigger than Free's 5 MB can still be saved as long as it doesn't grow.",
  },
  {
    q: "Can I get a refund?",
    a: `Yes. Ask within ${REFUND_WINDOW_DAYS} days of any payment and you'll get it back in full.`,
    link: { href: "/refund-policy", label: "Refund policy" },
  },
  {
    q: "Who handles the payment?",
    a: "Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders: it takes the payment, sends the invoice and handles sales tax or VAT, which is shown at checkout before you pay.",
  },
  {
    q: "Is anything free going to become paid?",
    a: "No. Everything that's free today stays free, and every project exports as JSON on every plan.",
  },
];

export function PricingPage() {
  const [period, setPeriod] = useState<BillingInterval>("year");
  const [signInOpen, setSignInOpen] = useState(false);
  const { user, initAuth } = useProjectStore(
    useShallow((s) => ({ user: s.user, initAuth: s.initAuth })),
  );
  const emailPreference = useEmailPreference();

  useEffect(() => { initAuth(); }, [initAuth]);

  async function notifyMe() {
    if (!user) { setSignInOpen(true); return; }
    const saved = await emailPreference.choose(true);
    if (saved) toast.success("Done. We'll email you when Pro and Premium open.");
    else toast.error("Couldn't save that. Try again.");
  }

  /** Paid plans aren't on sale yet; the call to action collects interest instead. */
  function soonAction(): { action: React.ReactNode; note: React.ReactNode } {
    if (!user) {
      return {
        action: <Button variant="outline" onClick={notifyMe}><BellRing size={14} />Notify me when it opens</Button>,
        note: "Sign in and we'll email you once it's open.",
      };
    }
    const { status, saving } = emailPreference;
    if (status === "in") {
      return {
        action: <Button variant="outline" disabled><Check size={14} />You&apos;re on the list</Button>,
        note: "We'll email you when it opens.",
      };
    }
    if (status === "unasked" || status === "out") {
      return {
        action: <Button variant="outline" onClick={notifyMe} disabled={saving}><BellRing size={14} />Notify me when it opens</Button>,
        note: <>Turns on product emails: a few a year at most. Turn them off any time in Settings.</>,
      };
    }
    // Still loading, or the email preference can't be read: nothing to sign up for.
    return { action: <Button variant="outline" disabled><Clock size={14} />Coming soon</Button>, note: null };
  }

  function card(p: Plan) {
    const current = !!user && p.id === "free";
    if (p.id === "free") {
      const action = current
        ? <Button variant="outline" disabled>Your plan</Button>
        : <Button asChild><Link href="/editor">Open the editor</Link></Button>;
      return <PlanCard key={p.id} plan={p} interval={period} current={current} action={action} />;
    }
    const { action, note } = soonAction();
    return (
      <PlanCard
        key={p.id}
        plan={p}
        interval={period}
        current={false}
        soon
        highlighted={p.id === "pro"}
        action={action}
        note={note}
      />
    );
  }

  return (
    <div className={style.page}>
      <header className={style.header}>
        <Link href="/" className={style.brand}>
          <div className={style.brandMark}><Workflow size={14} /></div>
          <span className={style.brandName}>Dialogue Forge</span>
        </Link>
        <div className={style.headerDivider} />
        <Link href="/editor" className={style.backLink}><ArrowLeft size={14} />Back to editor</Link>
      </header>

      <motion.main className={style.main} variants={containerVariant} initial="hidden" animate="visible">
        <motion.section className={style.hero} variants={childVariant}>
          <h1 className={style.title}>Pricing</h1>
          <p className={style.subtitle}>
            Writing, testing and exporting dialogue is free, and it stays free.
            Pro and Premium add cloud space first, then the tools for shipping
            a game and writing as a team as they arrive.
          </p>
          <p className={style.notice}>
            <Clock size={13} />
            Pro and Premium are coming soon. Until then, everyone is on Free.
          </p>
          <div className={style.toggle} role="radiogroup" aria-label="Billing period">
            {(["month", "year"] as const).map((i) => (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={period === i}
                className={cn(style.toggleBtn, period === i && style.toggleActive)}
                onClick={() => setPeriod(i)}
              >
                {i === "month" ? "Monthly" : "Yearly"}
                {i === "year" && <span className={style.save}>2 months free</span>}
              </button>
            ))}
          </div>
        </motion.section>

        <motion.section className={style.grid} variants={childVariant} aria-label="Plans">
          {[PLANS.free, PLANS.pro, PLANS.premium].map(card)}
        </motion.section>

        <motion.div variants={childVariant}>
          <CompareCta text="See how the free plan stacks up against Arcweave, articy:draft X, Yarn Spinner and a dozen more tools, price and commercial use included." />
        </motion.div>

        <motion.section className={style.faq} variants={childVariant} aria-labelledby="pricing-faq">
          <h2 id="pricing-faq" className={style.faqTitle}>Questions</h2>
          {FAQ.map((item) => (
            <div key={item.q} className={style.faqItem}>
              <h3 className={style.faqQ}>{item.q}</h3>
              <p className={style.faqA}>
                {item.a}
                {item.link && <> <Link href={item.link.href}>{item.link.label}</Link>.</>}
              </p>
            </div>
          ))}
        </motion.section>

        <p className={style.legal}>
          Prices in US dollars. Any sales tax or VAT is shown at checkout before you pay.{" "}
          <Link href="/terms">Terms</Link> · <Link href="/refund-policy">Refund policy</Link> · <Link href="/privacy">Privacy</Link>
        </p>
      </motion.main>

      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
