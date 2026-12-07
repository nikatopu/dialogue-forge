"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Workflow, Loader2, FlaskConical } from "lucide-react";
import cn from "classnames";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/atoms/Button";
import { SignInModal } from "@/components/organisms/SignInModal";
import { useProjectStore } from "@/store/useProjectStore";
import { usePaddleCheckout } from "@/hooks/usePaddleCheckout";
import { billingService } from "@/lib/services/billingService";
import { PADDLE_ENVIRONMENT } from "@/lib/billing/config";
import { PLANS, type BillingInterval, type Plan } from "@/lib/billing/plans";
import { REFUND_WINDOW_DAYS } from "@/lib/billing/seller";
import { childVariant, containerVariant } from "@/lib/motionVariants";
import { toast } from "@/lib/toast";
import { PlanCard } from "./PlanCard";
import style from "./PricingPage.module.scss";

const FAQ = [
  {
    q: "Can I cancel any time?",
    a: "Yes, from Manage billing. You keep your plan until the end of the period you've paid for, and you're not charged again.",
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
  const [subscribed, setSubscribed] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const { user, plan, initAuth } = useProjectStore(
    useShallow((s) => ({ user: s.user, plan: s.plan, initAuth: s.initAuth })),
  );
  const checkout = usePaddleCheckout();

  useEffect(() => { initAuth(); }, [initAuth]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    billingService.hasSubscription().then((has) => { if (!cancelled) setSubscribed(has); });
    return () => { cancelled = true; };
  }, [user, plan]);

  async function openPortal() {
    setPortalBusy(true);
    try {
      await billingService.openPortal();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Couldn't open the billing portal.");
      setPortalBusy(false);
    }
  }

  function actionFor(p: Plan) {
    const current = !!user && plan === p.id;
    if (p.id === "free") {
      return current
        ? <Button variant="outline" disabled>Your plan</Button>
        : <Button variant="outline" asChild><Link href="/editor">Open the editor</Link></Button>;
    }
    if (!user) {
      return <Button onClick={() => setSignInOpen(true)}>Sign in to get {p.name}</Button>;
    }
    if (subscribed) {
      // Plan changes between paid plans aren't in Paddle's portal; support does them for now.
      return current
        ? <Button variant="outline" onClick={openPortal} disabled={portalBusy}>{portalBusy && <Loader2 size={14} className={style.spin} />}Manage billing</Button>
        : <Button variant="outline" asChild><Link href="/support">Contact us to switch</Link></Button>;
    }
    if (current) return <Button variant="outline" disabled>Your plan</Button>;
    if (!checkout.available) return <Button disabled>Coming soon</Button>;
    if (checkout.waitingForPlan) {
      return <Button disabled><Loader2 size={14} className={style.spin} />Confirming payment…</Button>;
    }
    return (
      <Button onClick={() => checkout.openCheckout(p.id as "pro" | "premium", period)} disabled={!checkout.ready}>
        {!checkout.ready && <Loader2 size={14} className={style.spin} />}Get {p.name}
      </Button>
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
            Writing, testing and exporting dialogue is free, forever. Paid plans
            add cloud space now, and the tools for shipping a game and working
            as a team as they arrive.
          </p>
          {PADDLE_ENVIRONMENT === "sandbox" && (
            <p className={style.sandbox}>
              <FlaskConical size={13} />
              Test mode: no real payments. Use card 4242 4242 4242 4242, any future date, any CVC.
            </p>
          )}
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
          {[PLANS.free, PLANS.pro, PLANS.premium].map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              interval={period}
              current={!!user && plan === p.id}
              highlighted={p.id === "pro"}
              action={actionFor(p)}
            />
          ))}
        </motion.section>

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
          Prices in US dollars. <Link href="/terms">Terms</Link> · <Link href="/refund-policy">Refund policy</Link> · <Link href="/privacy">Privacy</Link>
        </p>
      </motion.main>

      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
    </div>
  );
}
