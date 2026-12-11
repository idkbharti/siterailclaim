import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { TA_BANDS, taDailyRate } from "@/lib/calc";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { TA_PDF, TA_REVISION_PDF } from "@/lib/site";

export const Route = createFileRoute("/railway-ta-rules")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway TA Rules — Daily Allowance Rates (RBE 84/2017) | RailClaim",
      description:
        "Plain-language railway TA rules for daily allowance: pay-level rates, 6-hour and 12-hour slabs, and the 25% revision after DA reached 50%.",
      path: "/railway-ta-rules",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Railway TA rules", path: "/railway-ta-rules" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Sources", to: "/sources" }, { label: "TA rules" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway TA rules</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Daily allowance is the part of travelling allowance that depends on how long you are away from headquarters, and on your pay level. This page covers that rate only.
          </p>
        </header>
        <h2 className="text-2xl font-semibold">The rate in RBE 84/2017</h2>
        <p className="text-sm leading-6 text-muted">
          Railway Board letter No. F(E)I/2017/AL-28/40, dated 8 August 2017, revised daily allowance on tour from 1 July 2017. “Pay” for this purpose is basic pay in the pay matrix. It does not include NPA or special pay. The order also says the rates go up by 25% every time dearness allowance goes up by 50%.
        </p>
        <div className="overflow-x-auto rounded-card border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg text-muted">
              <tr>
                <th className="px-3 py-2 font-semibold">7th CPC level</th>
                <th className="px-3 py-2 font-semibold">From 01.07.2017</th>
                <th className="px-3 py-2 font-semibold">From 01.01.2024</th>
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
        <h2 className="text-2xl font-semibold">How long you were away</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          <li>Absence that does not exceed 6 hours: 30% of the daily rate.</li>
          <li>Absence that does not exceed 12 hours: 70% of the daily rate.</li>
          <li>Absence that exceeds 12 hours: 100% of the daily rate.</li>
        </ul>
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Amount for a trip = daily rate for your level × 30%, 70% or 100%</Formula>
        <h2 className="text-2xl font-semibold">Example</h2>
        <p className="text-sm leading-6 text-muted">
          Level 6, away for 10 hours, after the 25% revision. The rate is ₹1,000. Ten hours is more than 6 and not more than 12, so the slab is 70%. The estimate is ₹700. A second trip the same month, away for 16 hours, is a full ₹1,000. The two trips together are ₹1,700.
        </p>
        <h2 className="text-2xl font-semibold">What this page does not decide</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          <li>Whether the tour itself was admissible.</li>
          <li>Road mileage. Where a state has prescribed a rate, that rate is used. The fallback of ₹24 or ₹12 per km is a different order, and it is not calculated here.</li>
          <li>Daily allowance for the forced halt, training, or transfer grant.</li>
          <li>The passing of the TA journal. That stays with your bill unit.</li>
        </ul>
        <p className="text-sm leading-6">
          <a className="font-semibold text-primary" href={TA_PDF}>
            Read RBE No. 84/2017 (PDF)
          </a>
          . The 25% revision from 1 January 2024 is recorded in the Board correspondence quoted by{" "}
          <a className="font-semibold text-primary break-words" href={TA_REVISION_PDF}>
            Eastern Railway serial circular 04/2025
          </a>
          .
        </p>
        <Reviewed source="RBE No. 84/2017" />
        <Related
          links={[
            { to: "/railway-ta-calculator", label: "Use the TA calculator" },
            { to: "/railway-nda-rules", label: "NDA rules" },
            { to: "/sources", label: "All sources" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Turn the trips into a TA PDF"
          text="RailClaim stores each journey’s times and slab so the monthly TA report is ready to export and check."
        />
      </article>
    </Shell>
  );
}
