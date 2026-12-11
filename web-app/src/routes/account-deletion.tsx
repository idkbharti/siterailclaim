import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs } from "@/components/blocks";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { DEVELOPER, SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/account-deletion")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Delete Your RailClaim Data | RailClaim",
      description:
        "How to delete RailClaim records from your phone, and how to email the developer if you want a copy you sent them removed.",
      path: "/account-deletion",
      origin,
      jsonLd: [
        breadcrumbSchema(origin, [
          { name: "Home", path: "/" },
          { name: "Account deletion", path: "/account-deletion" },
        ]),
      ],
    });
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <article className="mx-auto grid max-w-3xl gap-5 px-4 py-8 text-sm leading-6 sm:px-6">
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Account deletion" }]} />
        <h1 className="text-4xl font-semibold">Account and data deletion</h1>
        <p className="text-base text-muted">
          RailClaim, by {DEVELOPER}, does not need a separate website login. Deletion depends on where the data is.
        </p>
        <h2 className="text-2xl font-semibold">On your phone</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Open Android Settings.</li>
          <li>Go to Apps, then RailClaim.</li>
          <li>Open Storage and tap Clear storage or Clear data.</li>
        </ol>
        <p>Uninstalling the app also removes the records stored in the app on that device, including journey, duty and return entries kept there.</p>
        <h2 className="text-2xl font-semibold">Copies you sent the developer</h2>
        <p>
          If you emailed a PDF, a screenshot or your contact details to support, send a message to{" "}
          <a className="font-semibold text-primary" href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20RailClaim%20data`}>
            {SUPPORT_EMAIL}
          </a>{" "}
          from the same address. Use the subject “Delete my RailClaim data” and say which email or name to look for. The developer will delete the personal information tied to that request, except where a copy has to be kept for a legal reason, and will reply.
        </p>
        <p>
          More on what the app handles is in the <Link to="/privacy" className="font-semibold text-primary">privacy note</Link>.
        </p>
      </article>
    </Shell>
  );
}
