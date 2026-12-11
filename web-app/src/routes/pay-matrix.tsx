import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { PayMatrixTool } from "@/components/calculators";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { PAY_MATRIX_PDF } from "@/lib/site";

export const Route = createFileRoute("/pay-matrix")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "7th CPC Railway Pay Matrix — Find Your Cell | RailClaim",
      description:
        "Look up 7th CPC pay matrix cells for railway staff, from the published entry pay, with each 3% index rounded to the nearest ₹100.",
      path: "/pay-matrix",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Pay matrix", path: "/pay-matrix" },
        ]),
      ],
    });
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <article className="mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:px-6">
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Pay matrix" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway pay matrix</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Find the 7th CPC cell for a basic pay. The first cell of each level is the entry pay in Table 5 of the 7th CPC report. Later cells step up by 3%, rounded to the nearest ₹100.
          </p>
        </header>
        <PayMatrixTool />
        <Reviewed source="7th CPC pay matrix, Table 5, as used under the Railway Services (Revised Pay) Rules, 2016" />
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Next cell = previous cell × 1.03, rounded to the nearest ₹100</Formula>
        <h2 className="text-2xl font-semibold">Example</h2>
        <p className="text-sm leading-6 text-muted">
          Level 6 starts at ₹35,400. The next cell is ₹35,400 × 1.03 = ₹36,462, which rounds to ₹36,500. Level 1 runs ₹18,000, ₹18,500, ₹19,100, ₹19,700. Level 13 starts at ₹1,18,500 in the CPC table. Some unofficial charts print ₹1,23,100 for that level. If your pay slip shows a different cell, use the pay slip.
        </p>
        <p className="text-sm leading-6">
          Table extract:{" "}
          <a className="font-semibold text-primary break-words" href={PAY_MATRIX_PDF}>
            7th CPC report, pay matrix (PDF)
          </a>
          . This tool does not fix your pay, add an increment, or apply a promotion rule. Levels 17 and 18 are shown as the single published pay.
        </p>
        <Related
          links={[
            { to: "/railway-ta-calculator", label: "TA calculator" },
            { to: "/leave-encashment", label: "Leave encashment" },
            { to: "/sources", label: "Sources" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Use the basic pay in your TA and NDA papers"
          text="Once the cell matches your pay slip, the same basic pay is what you enter for a night-duty estimate or a leave-encashment estimate."
        />
      </article>
    </Shell>
  );
}
