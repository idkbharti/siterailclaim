import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { Shell } from "@/components/chrome";

export const Route = createFileRoute("/$")({
  beforeLoad: ({ location }) => {
    const path = location.pathname;
    if (path.endsWith(".html")) {
      const next = path.slice(0, -5) || "/";
      throw redirect({ href: next, statusCode: 301 });
    }
    throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Page not found | RailClaim" },
      { name: "robots", content: "noindex" },
    ],
  }),
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <Shell>
      <article className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-muted">That address is not on this site. The calculators are still on the home page.</p>
        <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-button bg-primary px-5 font-semibold text-on-primary">
          Back to RailClaim
        </Link>
      </article>
    </Shell>
  );
}
