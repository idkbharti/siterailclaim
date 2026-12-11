import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, Formula, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { LeaveCalculator } from "@/components/calculators";
import { estimateLeave, inr } from "@/lib/calc";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";

const EXAMPLE = estimateLeave({ basic: 35400, daPercent: 55, days: 10, running: false });

export const Route = createFileRoute("/leave-encashment")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway Leave Encashment Calculator | RailClaim",
      description:
        "Estimate railway leave encashment from basic pay, dearness allowance and days. Includes the 30% pay element used for running staff in RBE 10/2015.",
      path: "/leave-encashment",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Leave encashment", path: "/leave-encashment" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Leave encashment" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Railway leave encashment calculator</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Cash equivalent of leave is generally pay plus dearness allowance, divided by 30, then multiplied by the days that can be encashed. The days themselves come from your leave account, not from this page.
          </p>
        </header>
        <LeaveCalculator />
        <Reviewed source="RBE No. 10/2015 for the running-staff pay element, and RBE No. 161/2008 on encashment while in service" />
        <h2 className="text-2xl font-semibold">Formula</h2>
        <Formula>Non-running: (basic pay + DA) / 30 × days</Formula>
        <Formula>Running staff, in-service spell: (130% of basic pay + DA on that figure) / 30 × days</Formula>
        <h2 className="text-2xl font-semibold">Example</h2>
        <p className="text-sm leading-6 text-muted">
          Basic pay ₹35,400, DA 55% ({inr(EXAMPLE.da)}), 10 days, not running staff. Per day is {inr(EXAMPLE.perDay)}. Ten days come to {inr(EXAMPLE.total)}. For running staff, RBE 10/2015 says the 10-day encashment reckons basic pay at 130% first, then DA on that amount. Tick that option only if it applies to you.
        </p>
        <p className="text-sm leading-6 text-muted">
          While in service, encashment is commonly limited to 10 days of leave on average pay at a time (RBE 161/2008). On retirement, the payable days depend on the leave at credit and the ceiling in the leave rules, often discussed up to 300 days of LAP. Half-pay leave is not given the same treatment. Confirm the days with your leave account before you treat the total as payable.
        </p>
        <Related
          links={[
            { to: "/pay-matrix", label: "Pay matrix" },
            { to: "/railway-ta-rules", label: "TA rules" },
            { to: "/sources", label: "Sources" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="The app is for the monthly papers"
          text="Leave encashment stays a separate estimate. TA, NDA and EFT returns are what RailClaim keeps and exports as PDFs."
        />
      </article>
    </Shell>
  );
}
