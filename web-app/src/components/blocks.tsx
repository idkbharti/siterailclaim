import { Link } from "@tanstack/react-router";
import { DISCLAIMER, REVIEWED_ISO, REVIEWED_LABEL } from "@/lib/site";
import { PlayButton } from "@/components/chrome";

export function Crumbs({ items }: { items: ReadonlyArray<{ label: string; to?: "/" | "/sources" }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.to ? (
              <Link to={item.to} className="font-semibold text-primary">
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function IndependentNote() {
  return (
    <p className="rounded-card bg-peach px-4 py-3 text-sm leading-6 text-ink">
      Independent explanation for railway staff. This is not a Railway Board, IRCTC or government website.
    </p>
  );
}

export function Disclaimer() {
  return (
    <p className="rounded-card border border-line bg-bg px-4 py-3 text-sm leading-6 text-muted">{DISCLAIMER}</p>
  );
}

export function Reviewed({ source }: { source: string }) {
  return (
    <p className="text-sm text-muted">
      Source checked: {source}. Last reviewed <time dateTime={REVIEWED_ISO}>{REVIEWED_LABEL}</time>.
    </p>
  );
}

export function Formula({ children }: { children: React.ReactNode }) {
  return (
    <p className="overflow-x-auto rounded-card bg-ink px-4 py-3 font-mono text-sm leading-6 text-on-primary tabular-nums">{children}</p>
  );
}

export function FaqList({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  return (
    <div className="divide-y divide-line rounded-card border border-line bg-surface">
      {items.map((item) => (
        <details key={item.q} className="group px-4 py-1">
          <summary className="cursor-pointer list-none py-3 font-semibold">
            <span className="flex items-start justify-between gap-4">
              {item.q}
              <span className="mt-1 text-primary" aria-hidden="true">
                +
              </span>
            </span>
          </summary>
          <p className="pb-4 text-sm leading-6 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function EndCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-card bg-peach px-5 py-6">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-xl text-sm leading-6">{text}</p>
      <div className="mt-4">
        <PlayButton />
      </div>
    </section>
  );
}

export function Related({ links }: { links: ReadonlyArray<{ to: string; label: string }> }) {
  return (
    <p className="text-sm leading-6 text-muted">
      Related:{" "}
      {links.map((link, index) => (
        <span key={link.to}>
          {index > 0 ? " · " : null}
          <a href={link.to} className="font-semibold text-primary">
            {link.label}
          </a>
        </span>
      ))}
    </p>
  );
}

export const fieldClass =
  "mt-1 h-12 w-full rounded-button border border-line bg-surface px-3 text-base text-ink outline-none";

export const labelClass = "block text-sm font-semibold";
