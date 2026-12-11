import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, IndependentNote, Reviewed } from "@/components/blocks";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { NDA_PDF, PAY_MATRIX_PDF, TA_PDF, TA_REVISION_PDF } from "@/lib/site";

const ROWS = [
  {
    circular: "RBE No. 84/2017",
    letter: "No. F(E)I/2017/AL-28/40, 8 August 2017",
    covers: "Daily allowance rates on tour from 1 July 2017, and the rule that rates rise 25% when DA rises 50%.",
    href: TA_PDF,
    page: "/railway-ta-rules",
    pageLabel: "TA rules",
  },
  {
    circular: "Board letter, 5 June 2024, and RBE No. 07/2025",
    letter: "Quoted in Eastern Railway serial circular 04/2025",
    covers: "The 25% increase in TA/DA applies from 1 January 2024, when DA reached 50%. Arrears of the difference are payable.",
    href: TA_REVISION_PDF,
    page: "/railway-ta-calculator",
    pageLabel: "TA calculator",
  },
  {
    circular: "RBE No. 36/2018",
    letter: "No. E(P&A)II-2017/HW-1, 8 March 2018",
    covers: "NDA hourly rate of (basic pay + DA) / 200 from 1 July 2017, for duty between 22:00 and 06:00, with the 10-minute weightage kept.",
    href: NDA_PDF,
    page: "/railway-nda-rules",
    pageLabel: "NDA rules",
  },
  {
    circular: "RBE No. 83/2020",
    letter: "No. E(P&A)II-2017/HW-1, 29 September 2020",
    covers: "Basic-pay ceiling of ₹43,600 for NDA entitlement. A Board letter of 6 November 2025 keeps that cap on the hourly rate for certain Level 8 upgrades.",
    href: NDA_PDF,
    page: "/railway-nda-calculator",
    pageLabel: "NDA calculator",
  },
  {
    circular: "7th CPC pay matrix, Table 5",
    letter: "Railway Services (Revised Pay) Rules, 2016",
    covers: "Entry pay by level. Later cells on this site are the 3% step, rounded to the nearest ₹100.",
    href: PAY_MATRIX_PDF,
    page: "/pay-matrix",
    pageLabel: "Pay matrix",
  },
  {
    circular: "RBE No. 10/2015 and RBE No. 161/2008",
    letter: "Running-staff pay element, and encashment while in service",
    covers: "Leave encashment arithmetic, including 130% of basic pay for running staff on a short in-service spell.",
    href: "https://railwayrule.com/rbe-no-10-2015-leave-encashment-30pay-element-running-staff",
    page: "/leave-encashment",
    pageLabel: "Leave encashment",
  },
] as const;

export const Route = createFileRoute("/sources")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Sources for Railway TA, NDA and Pay Figures | RailClaim",
      description:
        "Circular numbers and links behind the RailClaim calculators: RBE 84/2017 for TA, RBE 36/2018 for NDA, and the 7th CPC pay matrix.",
      path: "/sources",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Sources", path: "/sources" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Sources" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">Sources</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            Every calculator on this site points at a Railway Board order or the 7th CPC pay matrix. If a later order changes a rate, the order wins.
          </p>
        </header>
        <div className="grid gap-3">
          {ROWS.map((row) => (
            <section key={row.circular} className="rounded-card border border-line bg-surface p-4">
              <h2 className="text-lg font-semibold">{row.circular}</h2>
              <p className="mt-1 text-sm text-muted">{row.letter}</p>
              <p className="mt-2 text-sm leading-6">{row.covers}</p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                <a className="text-primary break-words" href={row.href}>
                  Open the source
                </a>
                <Link to={row.page} className="text-primary">
                  {row.pageLabel}
                </Link>
              </p>
            </section>
          ))}
        </div>
        <p className="text-sm leading-6 text-muted">
          The RBE 83/2020 PDF is not the same file as RBE 36/2018. The link on that row opens the 2018 rate order, which is the formula the calculator uses. The ceiling is cited by its circular number because the later PDF is not mirrored here.
        </p>
        <Reviewed source="the orders listed on this page" />
        <Disclaimer />
      </article>
    </Shell>
  );
}
