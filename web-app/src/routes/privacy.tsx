import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";
import { Crumbs } from "@/components/blocks";
import { breadcrumbSchema, originFrom, pageHead } from "@/lib/seo";
import { DEVELOPER, INDEPENDENT, PLAY_URL, SUPPORT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Privacy Policy | RailClaim",
      description:
        "How the RailClaim paperwork app handles records on your phone, what the Play data-safety listing says, and how to ask for deletion.",
      path: "/privacy",
      origin,
      jsonLd: [breadcrumbSchema(origin, [{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])],
    });
  },
  component: Page,
});

function Page() {
  return (
    <Shell>
      <article className="mx-auto grid max-w-3xl gap-5 px-4 py-8 text-sm leading-6 sm:px-6">
        <Crumbs items={[{ label: "Home", to: "/" }, { label: "Privacy" }]} />
        <h1 className="text-4xl font-semibold">Privacy</h1>
        <p className="text-base text-muted">
          RailClaim is published by {DEVELOPER}. {INDEPENDENT} This note describes the app and this website. It was last reviewed on 11 December 2026.
        </p>
        <h2 className="text-2xl font-semibold">Records you type</h2>
        <p>
          Journey times, night-duty hours, pay figures and return lines are there so the app can prepare a PDF. The app works offline for that paperwork. Clearing the app’s storage, or uninstalling it, removes what is stored on that phone.
        </p>
        <h2 className="text-2xl font-semibold">What the Play listing says</h2>
        <p>
          The Google Play data-safety section, as reviewed with the listing, says the app may collect personal info and device or other IDs, that data is encrypted in transit, and that data is not shared with third parties. That listing can change. The current answers are on the{" "}
          <a className="font-semibold text-primary" href={PLAY_URL}>
            Play Store page
          </a>
          .
        </p>
        <h2 className="text-2xl font-semibold">What this website does</h2>
        <p>
          The calculators run in your browser. The figures you type are not sent to a RailClaim account by these pages. This site does not ask you to sign in.
        </p>
        <h2 className="text-2xl font-semibold">What we do not do</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>We do not sell your paperwork.</li>
          <li>We do not file a claim or a return with Indian Railways.</li>
          <li>We do not use a government login.</li>
        </ul>
        <h2 className="text-2xl font-semibold">Deletion</h2>
        <p>
          On-device records are removed by clearing storage or uninstalling. If you have emailed the developer a copy of something and want that copy deleted, write to{" "}
          <a className="font-semibold text-primary" href={`mailto:${SUPPORT_EMAIL}`}>
            {SUPPORT_EMAIL}
          </a>{" "}
          with the subject “Delete my RailClaim data”. See the{" "}
          <Link to="/account-deletion" className="font-semibold text-primary">
            account deletion
          </Link>{" "}
          page for the steps.
        </p>
        <h2 className="text-2xl font-semibold">Children</h2>
        <p>RailClaim is a staff paperwork tool. It is not directed at children.</p>
      </article>
    </Shell>
  );
}
