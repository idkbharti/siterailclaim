import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, FaqList, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { NdaCalculator } from "@/components/calculators";
import { estimateNda, formatDuration, inr } from "@/lib/calc";
import { breadcrumbSchema, faqSchema, originFrom, pageHead } from "@/lib/seo";
import { NDA_PDF } from "@/lib/site";

const EXAMPLE = estimateNda({ basic: 35400, daPercent: 55, nightMinutes: 8 * 60, applyCap: true });

const FAQS = [
  {
    q: "What is the railway night duty allowance formula?",
    a: "RBE 36/2018 sets the hourly rate at (basic pay + dearness allowance) / 200. A weightage of 10 minutes is added for every hour worked between 22:00 and 06:00.",
  },
  {
    q: "Which hours count as night duty?",
    a: "Hours actually worked from 22:00 to 06:00. Time outside that window is not counted in this estimate.",
  },
  {
    q: "Does a basic pay above ₹43,600 stop NDA?",
    a: "RBE 83/2020 introduced a basic-pay ceiling of ₹43,600 for entitlement, and a Board letter of 6 November 2025 kept that figure as the maximum basic pay in the hourly rate for certain upgraded supervisors. Eligibility still depends on your category and a supervisor’s certificate. This page does not decide it.",
  },
] as const;

export const Route = createFileRoute("/railway-nda-calculator")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway NDA Calculator — Night Duty Allowance | RailClaim",
      description:
        "Estimate railway night duty allowance from basic pay, DA and hours between 10 p.m. and 6 a.m. Formula from RBE 36/2018, with the 10-minute weightage.",
      path: "/railway-nda-calculator",
      origin,
      jsonLd: [
        faqSchema(FAQS),
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Railway NDA calculator", path: "/railway-nda-calculator" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "NDA calculator" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway NDA calculator</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Estimate railway night duty allowance for a shift or for hours you have already totalled. The weightage and the hourly rate follow RBE 36/2018.
          </p>
        </header>
        <NdaCalculator />
        <Reviewed source="RBE No. 36/2018, read with the ₹43,600 ceiling in RBE No. 83/2020" />
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Hourly rate = (basic pay + dearness allowance) / 200</Formula>
        <Formula>Weighted hours = night hours + (night hours × 10 ÷ 60)</Formula>
        <Formula>NDA = hourly rate × weighted hours</Formula>
        <h2 className="text-2xl font-semibold">Example</h2>
        <p className="text-sm leading-6 text-muted">
          Basic pay ₹35,400, DA at 55% ({inr(EXAMPLE.da)}), one shift from 22:00 to 06:00. Night time is {formatDuration(8 * 60)}. Weightage is {formatDuration(EXAMPLE.weightMinutes)}. Weighted time is {formatDuration(EXAMPLE.weightedMinutes)}. Hourly rate is {inr(EXAMPLE.hourly)}. The estimate is {inr(EXAMPLE.amount)}.
        </p>
        <p className="text-sm leading-6">
          Official text:{" "}
          <a className="font-semibold text-primary break-words" href={NDA_PDF}>
            RBE No. 36/2018 (PDF)
          </a>
          . The rate is worked out separately for each employee. Night duty still needs the supervisor’s certificate that the duty was essential.
        </p>
        <FaqList items={FAQS} />
        <Related
          links={[
            { to: "/railway-nda-rules", label: "NDA rules" },
            { to: "/railway-ta-calculator", label: "TA calculator" },
            { to: "/pay-matrix", label: "Pay matrix" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Log the shifts and export an NDA worksheet"
          text="In the app you enter each duty’s start and end, see the hours between 10 p.m. and 6 a.m., and export the worksheet with the month’s records."
        />
      </article>
    </Shell>
  );
}
