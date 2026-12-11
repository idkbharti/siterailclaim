import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, FaqList, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { breadcrumbSchema, faqSchema, originFrom, pageHead } from "@/lib/seo";

const FAQS = [
  {
    q: "What is an EFT return cover summary?",
    a: "It is the front sheet for the month’s excess-fare return: the case totals and amounts you want a reader to see before the line-by-line return and the money receipt.",
  },
  {
    q: "Where do the figures come from?",
    a: "From the SN-30 PDF you upload and from any corrections you type. RailClaim does not pull figures from a railway server.",
  },
  {
    q: "Which totals should I read before exporting?",
    a: "The grand total, the case count, GST if it is on the statement, and each category you actually had that month, such as PWT, irregular, UBL or IRA/JVA. An empty category on the statement should stay empty.",
  },
] as const;

export const Route = createFileRoute("/eft-cover-summary")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "EFT Return Cover Summary — How to Prepare It | RailClaim",
      description:
        "How railway staff can prepare an EFT return cover summary in RailClaim from a reviewed SN-30 PDF, including summary, return and money receipt PDFs.",
      path: "/eft-cover-summary",
      origin,
      jsonLd: [
        faqSchema(FAQS),
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "EFT cover summary", path: "/eft-cover-summary" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "EFT cover summary" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">EFT return cover summary</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            The cover summary is the page that sits in front of the excess-fare return. It shows the month’s case totals and amounts so the return, the summary and the money receipt can be checked as one set.
          </p>
        </header>
        <h2 className="text-2xl font-semibold">What the app groups together</h2>
        <p className="text-sm leading-6 text-muted">
          After a supported SN-30 PDF is uploaded, the monthly EFT screen separates the paperwork into Cover, Summary, Return and MR (money receipt). The summary can show category blocks that were on the statement, such as PWT, irregular, UBL, IRA/JVA, NP and GST. If a category was not on your PDF, do not expect the app to invent it.
        </p>
        <h2 className="text-2xl font-semibold">A practical order of work</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-muted">
          <li>Upload the SN-30 PDF and wait until the extracted lines are on screen.</li>
          <li>Compare the case count and the grand total with the PDF, not with memory.</li>
          <li>Open Summary and read each category that applies to that month.</li>
          <li>Open Return and MR and correct any line that does not match.</li>
          <li>Export the PDFs. Keep the source PDF with the export.</li>
        </ol>
        <h2 className="text-2xl font-semibold">Example of a check, not a result</h2>
        <p className="text-sm leading-6 text-muted">
          A September summary might show 42 cases and a grand total that includes a small GST line. Those numbers are only right if they are the numbers on that month’s SN-30. The screenshot on the home page is a sample layout, not a figure you should copy into a return.
        </p>
        <Reviewed source="RailClaim return screens for Cover, Summary, Return and MR" />
        <FaqList items={FAQS} />
        <Related
          links={[
            { to: "/sn30-pdf-guide", label: "SN-30 PDF guide" },
            { to: "/railway-ta-calculator", label: "TA calculator" },
            { to: "/railway-nda-calculator", label: "NDA calculator" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Prepare the cover summary on your phone"
          text="Upload the SN-30 PDF, review the totals, and export the cover, summary, return and money receipt when they match."
        />
      </article>
    </Shell>
  );
}
