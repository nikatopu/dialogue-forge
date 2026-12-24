import { CATEGORY_LABELS, CHECKED_ON_ISO, COMMERCIAL_LABELS, TOOLS } from "@/lib/compare/tools";
import { absoluteUrl } from "@/lib/seo";

/**
 * /compare/data.json: the comparison as data, for scripts and AI assistants.
 * Built once at build time from the same source as the page.
 */
export const dynamic = "force-static";

export function GET() {
  const body = {
    name: "Branching dialogue tools for game developers, compared",
    page: absoluteUrl("/compare"),
    checkedOn: CHECKED_ON_ISO,
    method:
      "Each fact about another tool was read from that tool's own website, store page or repository on the date above. \"Not stated\" means the source didn't say.",
    tools: TOOLS.map((t) => ({
      id: t.id,
      name: t.name,
      url: t.url,
      kind: CATEGORY_LABELS[t.category],
      writing: t.writing,
      runsIn: t.runsIn,
      price: t.price,
      freePlan: t.freePlan,
      commercialUseOnFreePlan: COMMERCIAL_LABELS[t.commercial],
      commercialNote: t.commercialNote,
      engines: t.engines,
      output: t.output,
      licence: t.licence,
      collaboration: t.collaboration,
      status: t.status,
      bestFor: t.bestFor,
      visualEditor: t.visual,
      runsInBrowser: t.browser,
      sources: t.sources,
    })),
  };
  return Response.json(body, {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
