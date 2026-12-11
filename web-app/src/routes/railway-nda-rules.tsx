import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { estimateNda, formatDuration, inr } from "@/lib/calc";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { NDA_PDF } from "@/lib/site";

const EXAMPLE = estimateNda({ basic: 44900, daPercent: 55, nightMinutes: 6 * 60, applyCap: true });

export const Route = createFileRoute("/railway-nda-rules")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway NDA Rules — Night Duty Allowance (RBE 36/2018) | RailClaim",
      description:
        "Plain-language railway NDA rules: the (basic pay + DA) / 200 hourly rate, 22:00 to 06:00, the 10-minute weightage, and the ₹43,600 ceiling.",
      path: "/railway-nda-rules",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Railway NDA rules", path: "/railway-nda-rules" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Sources", to: "/sources" }, { label: "NDA rules" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway night duty allowance rules</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Night duty allowance is an hourly payment for eligible non-gazetted staff who actually work between 10 p.m. and 6 a.m. The 7th CPC rate is in RBE 36/2018.
          </p>
        </header>
        <h2 className="text-2xl font-semibold">Who the order talks about</h2>
        <p className="text-sm leading-6 text-muted">
          RBE 36/2018 applies the rate to eligible categories of non-gazetted railway servants classified under Chapter XIV of the Railways Act, 1989, read with the Hours of Work and Period of Rest Rules, 2005. Payment depends on a certificate from the supervisor that night duty was essential. This page cannot tell you whether your post is in that list.
        </p>
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Hourly rate = (basic pay + dearness allowance) / 200</Formula>
        <p className="text-sm leading-6 text-muted">
          The older weightage continues: 10 minutes for every hour of duty between 22:00 and 06:00. Six hours of night duty therefore carry 60 minutes of weightage, and the paid time in the estimate is 7 hours.
        </p>
        <Formula>Weightage = 10 minutes × night hours</Formula>
        <h2 className="text-2xl font-semibold">The ₹43,600 ceiling</h2>
        <p className="text-sm leading-6 text-muted">
          RBE 83/2020 (letter No. E(P&A)II-2017/HW-1, dated 29 September 2020) put a ceiling of ₹43,600 basic pay on entitlement, with effect from 1 July 2017. A Railway Board letter dated 6 November 2025, on supervisors upgraded under RBE 155/2022, says those staff can continue to draw NDA, but the basic pay used for the hourly rate stays restricted to ₹43,600. If your basic pay is above that figure, ask your bill unit which of these orders applies to your post before you treat an uncapped figure as payable.
        </p>
        <h2 className="text-2xl font-semibold">Example</h2>
        <p className="text-sm leading-6 text-muted">
          Basic pay ₹44,900, which is above the ceiling, so this example uses ₹43,600 in the formula. DA is taken at 55% ({inr(EXAMPLE.da)}). Night duty is 6 hours, from 22:00 to 04:00. Weightage is {formatDuration(EXAMPLE.weightMinutes)}. Weighted time is {formatDuration(EXAMPLE.weightedMinutes)}. The estimate is {inr(EXAMPLE.amount)}.
        </p>
        <p className="text-sm leading-6">
          Official text:{" "}
          <a className="font-semibold text-primary break-words" href={NDA_PDF}>
            RBE No. 36/2018 (PDF)
          </a>
          . The revised rate was admissible from 1 July 2017. Later letters can modify a ceiling without rewriting the hourly formula, so check the order your division is following this month.
        </p>
        <Reviewed source="RBE No. 36/2018 and RBE No. 83/2020" />
        <Related
          links={[
            { to: "/railway-nda-calculator", label: "Use the NDA calculator" },
            { to: "/railway-ta-rules", label: "TA rules" },
            { to: "/sources", label: "All sources" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Keep a month of night shifts together"
          text="RailClaim totals the hours between 10 p.m. and 6 a.m. from the shifts you enter and exports an NDA worksheet."
        />
      </article>
    </Shell>
  );
}
