import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs, Disclaimer } from "@/components/blocks";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { DEVELOPER, INDEPENDENT, SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Terms of Use | RailClaim",
      description:
        "Terms for the RailClaim app and website. Estimates and PDFs are for your paperwork. They are not railway approval.",
      path: "/terms",
      origin,
      jsonLd: [breadcrumbSchema(origin, [{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }])],
    });
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <article className="mx-auto grid max-w-3xl gap-5 px-4 py-8 text-sm leading-6 sm:px-6">
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Terms" }]} />
        <h1 className="text-4xl font-semibold">Terms</h1>
        <p className="text-base text-muted">
          These terms cover the RailClaim Android app and this website, published by {DEVELOPER}. Last reviewed 11 December 2026.
        </p>
        <h2 className="text-2xl font-semibold">Not an official service</h2>
        <p>{INDEPENDENT} Using the app or the calculators does not create a railway claim, and it does not mean a report has been accepted.</p>
        <h2 className="text-2xl font-semibold">Your check</h2>
        <p>
          You enter the journeys, duty times and return lines. You read the PDF before you hand it in. Rates, ceilings and eligibility change when Railway Board issues a new order. The office that passes the bill is the authority.
        </p>
        <Disclaimer />
        <h2 className="text-2xl font-semibold">The website calculators</h2>
        <p>
          They are the same kind of estimate as a worksheet. They are not a pay bill. A wrong DA percent, an old ceiling, or a pay level that the order does not name (such as Level 13A for daily allowance) will change the result.
        </p>
        <h2 className="text-2xl font-semibold">No warranty</h2>
        <p>
          The app and the site are provided as a paperwork aid. To the extent the law allows, the developer is not liable for a bill that is returned, a rate that has changed, or a PDF that you did not review. Nothing on this site limits a right you cannot legally waive.
        </p>
        <h2 className="text-2xl font-semibold">Law and contact</h2>
        <p>
          These terms are governed by the laws of India. Questions:{" "}
          <a className="font-semibold text-primary" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </article>
    </Shell>
  );
}
