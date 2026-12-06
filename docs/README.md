# Project Documents

Planning, marketing and brand documents for Dialogue Forge. Code architecture lives in [ARCHITECTURE.md](../ARCHITECTURE.md); the public changelog and roadmap live in [lib/roadmap.ts](../lib/roadmap.ts).

| Document | What it's for | Update it when |
| --- | --- | --- |
| [planning/release-roadmap.xlsx](planning/release-roadmap.xlsx) | Releases, deliverables, timeline, release checklist, marketing tracker, metrics, backlog. **The working file.** | Weekly, and at every release |
| [marketing/marketing-strategy.md](marketing/marketing-strategy.md) | Where we stand, positioning, goals, the plan, channels, open decisions. | Each quarter, or when a milestone or decision lands |
| [marketing/trailer-script.md](marketing/trailer-script.md) | Trailer script with production notes. | Before recording |
| [brand/README.md](brand/README.md) | Logo, color, type and voice rules; asset files; ready-to-paste copy; handles. | When the brand changes |
| [brand/brand-guide.pdf](brand/brand-guide.pdf) | The original 7-page brand guide. | — |
| [archive/growth-strategy-2026-08.xlsx](archive/growth-strategy-2026-08.xlsx) | The Aug 2026 growth strategy. **Superseded**, but still the reference for outreach templates, the community list, competitor research and the jam plan. | Never. It's an archive. |
| [../scripts/posthog-dashboards.mjs](../scripts/posthog-dashboards.mjs) | Creates the PostHog **Activation** and **Acquisition** dashboards the Metrics sheet is filled from. | When an event or the activation definition changes |

## Keeping things in sync

- **Shipping a release:** follow the Release Checklist sheet. It covers `lib/roadmap.ts`, `package.json`, the tag, the workbook and the launch posts.
- **Version names** in the workbook must match `lib/roadmap.ts` exactly (`v1.5`, not `1.5`).
- **No target dates.** Planned releases and marketing items are ordered, not scheduled. Shipped releases keep their ship dates.
- **About once a month:** type the date in the Metrics sheet's next snapshot column and fill it from the PostHog dashboards. PostHog is the source of truth; GA4 and Clarity only see visitors who accept cookies.
