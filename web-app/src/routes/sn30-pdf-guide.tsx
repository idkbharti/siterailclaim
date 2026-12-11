import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer, EndCta, FaqList, IndependentNote, Related, Reviewed } from "@/components/blocks";
import { breadcrumbSchema, faqSchema, originFrom, pageHead } from "@/lib/seo";

const FAQS = [
  {
    q: "What is an SN-30 PDF in RailClaim?",
    a: "It is the PDF statement you already have for excess-fare and related returns. RailClaim can read a supported SN-30 PDF and list the EFT entries it finds so you can prepare the return and cover summary.",
  },
  {
    q: "Does the upload fill the return without checking?",
    a: "No. You review every extracted line. A different PDF layout may not extract cleanly, and you correct figures before you export.",
  },
  {
    q: "Does RailClaim fetch the SN-30 from a railway system?",
    a: "No. You save the PDF yourself and upload that file. The app does not sign in to a railway portal and it does not submit the return.",
  },
] as const;

const STEPS = [
  "Save the SN-30 as a PDF from the source you already use. RailClaim does not download it for you.",
  "Open Returns in the app and upload that PDF.",
  "Read every extracted line. If a case count or amount looks wrong, correct it before you export.",
  "Move on to the cover summary, return and money receipt only after the lines match the PDF you uploaded.",
  "Export the paperwork and check it with your office. Nothing is sent to the Railways by the app.",
];

export const Route = createFileRoute("/sn30-pdf-guide")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "SN-30 PDF Upload Guide for EFT Returns | RailClaim",
      description:
        "How to upload a supported SN-30 PDF in RailClaim, review the extracted EFT entries, and prepare the return without skipping a manual check.",
      path: "/sn30-pdf-guide",
      origin,
      jsonLd: [
        faqSchema(FAQS),
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "SN-30 PDF guide", path: "/sn30-pdf-guide" },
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
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "SN-30 PDF guide" }]} />
        <IndependentNote />
        <header>
          <h1 className="text-4xl font-semibold">SN-30 PDF upload</h1>
          <p className="mt-3 text-lg leading-8 text-muted">
            An SN-30 PDF is the statement many staff already keep for excess-fare returns. RailClaim can read a supported file, show the entries it finds, and help you prepare the EFT paperwork from those lines.
          </p>
        </header>
        <img
          src="/screenshots/05.jpg"
          alt="RailClaim EFT summary built from return entries, with Cover, Summary, Return and MR tabs and a grand total."
          width={640}
          height={1138}
          className="w-full max-w-xs rounded-card border border-line"
        />
        <h2 className="text-2xl font-semibold">How to use the upload</h2>
        <ol className="grid gap-3">
          {STEPS.map((step, index) => (
            <li key={step} className="rounded-card border border-line bg-surface p-4 text-sm leading-6">
              <span className="font-display text-primary">{index + 1}. </span>
              {step}
            </li>
          ))}
        </ol>
        <h2 className="text-2xl font-semibold">What to check before you export</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          <li>The month and the number of cases match the PDF you uploaded.</li>
          <li>Category totals, including GST where it appears, match the statement.</li>
          <li>Lines the app could not read are typed in. Do not leave a blank that the PDF actually filled.</li>
          <li>You still have the original PDF if someone asks where a figure came from.</li>
        </ul>
        <p className="text-sm leading-6 text-muted">
          There is no Railway Board circular that defines this upload. SN-30 here means the statement file you bring to the app. The export is your paperwork, not an official acknowledgement.
        </p>
        <Reviewed source="RailClaim app behaviour for a supported SN-30 PDF, as described on the Play Store listing" />
        <FaqList items={FAQS} />
        <Related
          links={[
            { to: "/eft-cover-summary", label: "EFT cover summary" },
            { to: "/railway-ta-calculator", label: "TA calculator" },
            { to: "/sources", label: "Sources" },
          ]}
        />
        <Disclaimer />
        <EndCta
          title="Upload the PDF in the app"
          text="Review the extracted return on your phone, then export the cover summary once the lines look right."
        />
      </article>
    </Shell>
  );
}
