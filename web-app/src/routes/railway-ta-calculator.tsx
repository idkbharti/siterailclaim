import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, FaqList, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { TaCalculator } from "@/components/calculators";
import { TA_BANDS, taDailyRate } from "@/lib/calc";
import { breadcrumbSchema, faqSchema, originFrom, pageHead } from "@/lib/seo";
import { TA_PDF, TA_REVISION_PDF } from "@/lib/site";

const FAQS = [
  {
    q: "How is railway daily allowance calculated?",
    a: "RBE 84/2017 sets a daily rate by pay level. Absence up to 6 hours is 30% of that rate, absence over 6 hours and up to 12 hours is 70%, and absence over 12 hours is 100%.",
  },
  {
    q: "Why are some TA rates 25% higher?",
    a: "The 2017 order said the rates would rise by 25% whenever dearness allowance rose by 50%. DA reached 50% from 1 January 2024, and Railway Board later confirmed the revised TA/DA rates apply from that date.",
  },
  {
    q: "Is this the amount my bill unit will pay?",
    a: "No. It is an estimate for preparing paperwork. Hotel claims, local mileage rates and eligibility are outside this calculator.",
  },
] as const;

export const Route = createFileRoute("/railway-ta-calculator")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway TA Calculator — Daily Allowance Estimate | RailClaim",
      description:
        "Estimate railway daily allowance by pay level and hours away from headquarters. Based on RBE 84/2017, with the 25% revision after DA reached 50%.",
      path: "/railway-ta-calculator",
      origin,
      jsonLd: [
        faqSchema(FAQS),
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Railway TA calculator", path: "/railway-ta-calculator" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "TA calculator" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway TA calculator</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            A railway daily allowance calculator for paperwork. It uses the pay-level rates in RBE 84/2017 and the absence slabs staff already use on TA journals.
          </p>
        </header>
        <TaCalculator />
        <Reviewed source="RBE No. 84/2017, and the 25% revision applicable from 01.01.2024" />
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Daily allowance = level rate × slab (30%, 70% or 100%) × number of trips in that slab</Formula>
        <p className="text-sm leading-6 text-muted">
          With the 25% revision on, the level rate is the 2017 figure multiplied by 1.25. A Level 6 to 8 trip over 12 hours is ₹800 × 1.25 = ₹1,000. One trip in each slab is ₹1,000 + ₹700 + ₹300 = ₹2,000.
        </p>
        <h2 className="text-2xl font-semibold">Rates used</h2>
        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg text-muted">
              <tr>
                <th className="px-3 py-2 font-semibold">Pay level</th>
                <th className="px-3 py-2 font-semibold">RBE 84/2017</th>
                <th className="px-3 py-2 font-semibold">After +25%</th>
              </tr>
            </thead>
            <tbody>
              {TA_BANDS.map((band) => (
                <tr key={band.id} className="border-t border-line">
                  <td className="px-3 py-2">{band.label}</td>
                  <td className="px-3 py-2 tabular-nums">₹{band.base.toLocaleString("en-IN")}</td>
                  <td className="px-3 py-2 tabular-nums">₹{taDailyRate(band.base, true).toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-6 text-muted">
          Level 13A is not named separately in RBE 84/2017. The bands stop at “12 and 13” and “14 and above”. Confirm that level with your office before you use either rate.
        </p>
        <h2 className="text-2xl font-semibold">Worked example</h2>
        <p className="text-sm leading-6 text-muted">
          A Level 7 employee is away from headquarters for 14 hours. That absence is over 12 hours, so the slab is 100%. After the 25% revision the rate is ₹1,000. The estimate for that one trip is ₹1,000. The same absence of exactly 12 hours would stay in the 70% slab: ₹700.
        </p>
        <p className="text-sm leading-6">
          Official text:{" "}
          <a className="font-semibold text-primary break-words" href={TA_PDF}>
            RBE No. 84/2017 (PDF)
          </a>
          . The later difference-of-arrears note is in Eastern Railway serial circular 04/2025, which quotes the Board letter of 27 January 2025:{" "}
          <a className="font-semibold text-primary break-words" href={TA_REVISION_PDF}>
            serial circular (PDF)
          </a>
          .
        </p>
        <FaqList items={FAQS} />
        <Related
          links={[
            { to: "/railway-ta-rules", label: "TA rules" },
            { to: "/railway-nda-calculator", label: "NDA calculator" },
            { to: "/pay-matrix", label: "Pay matrix" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Save the journeys and export a TA PDF"
          text="The app keeps departure, arrival and slab records for the month, then exports a travelling allowance journal you can read before submission."
        />
      </article>
    </Shell>
  );
}
