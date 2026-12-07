"use client";

import { useShallow } from "zustand/react/shallow";
import { useProjectStore } from "@/store/useProjectStore";
import { PLANS } from "@/lib/billing/plans";

/** Cloud-project usage against the signed-in user's plan, for usage bars. */
export function usePlanUsage() {
  const { plan, count } = useProjectStore(useShallow((s) => ({ plan: s.plan, count: s.cloudProjectCount })));
  const limit = PLANS[plan].limits.cloudProjects;
  return {
    plan,
    planName: PLANS[plan].name,
    count,
    /** null means unlimited. */
    limit,
    atLimit: limit !== null && count >= limit,
    /** "3 / 5", or "3" when unlimited. */
    label: limit === null ? `${count}` : `${count} / ${limit}`,
    /** Bar fill, 0–100; a small fixed fill when unlimited. */
    percent: limit === null ? Math.min(100, count * 2) : Math.min(100, (count / limit) * 100),
  };
}
