"use client";

import { Check, Clock } from "lucide-react";
import cn from "classnames";
import { formatPrice, priceFor, yearlyPrice, type BillingInterval, type Plan } from "@/lib/billing/plans";
import style from "./PlanCard.module.scss";

type PlanCardProps = {
  plan: Plan;
  interval: BillingInterval;
  current: boolean;
  /** Not on sale yet: shows a "Coming soon" badge. */
  soon?: boolean;
  highlighted?: boolean;
  /** The call to action, rendered by the page (it knows sign-in and checkout state). */
  action: React.ReactNode;
  /** One short line under the call to action. */
  note?: React.ReactNode;
};

export function PlanCard({ plan, interval, current, soon, highlighted, action, note }: PlanCardProps) {
  const free = plan.monthlyPrice === 0;
  const price = priceFor(plan, interval);
  return (
    <article className={cn(style.card, highlighted && style.highlighted)} aria-label={`${plan.name} plan`}>
      <header className={style.head}>
        <div className={style.nameRow}>
          <h2 className={style.name}>{plan.name}</h2>
          {current && <span className={style.badge}>Your plan</span>}
          {soon && !current && <span className={cn(style.badge, style.badgeSoon)}>Coming soon</span>}
        </div>
        <p className={style.tagline}>{plan.tagline}</p>
      </header>

      <div className={style.priceRow}>
        <span className={style.price}>{free ? "$0" : formatPrice(price)}</span>
        <span className={style.per}>{free ? "forever" : interval === "year" ? "a year" : "a month"}</span>
      </div>
      <p className={style.priceNote}>
        {free
          ? "No card, no trial, no catch."
          : interval === "year"
          ? `${formatPrice(yearlyPrice(plan) / 12)} a month, billed yearly. 2 months free.`
          : `Or ${formatPrice(yearlyPrice(plan))} a year: 2 months free.`}
      </p>

      <div className={style.action}>
        {action}
        {note && <p className={style.actionNote}>{note}</p>}
      </div>

      <ul className={style.features}>
        {plan.features.map((f) => (
          <li key={f}><Check size={13} className={style.check} />{f}</li>
        ))}
        {plan.comingSoon?.map((f) => (
          <li key={f} className={style.soon}><Clock size={13} className={style.clock} /><span>{f} <span className={style.soonTag}>later</span></span></li>
        ))}
      </ul>
    </article>
  );
}
