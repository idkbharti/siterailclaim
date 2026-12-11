import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { INDEPENDENT, NAV, PLAY_URL, REVIEWED_ISO, REVIEWED_LABEL, SUPPORT_EMAIL } from "@/lib/site";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/screenshots/icon.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
          <span className="font-display text-lg font-semibold tracking-tight">RailClaim</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={"hash" in item ? item.hash : undefined}
              className="rounded-button px-3 py-2 text-sm font-semibold text-muted hover:bg-bg hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={PLAY_URL}
          className="ml-auto inline-flex h-11 items-center rounded-button bg-primary px-3 text-sm font-semibold text-on-primary hover:bg-primary/90 md:ml-2 md:px-4"
        >
          Download
        </a>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-button border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-surface px-4 py-3 md:hidden" aria-label="Mobile">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={"hash" in item ? item.hash : undefined}
              className="block rounded-button px-2 py-3 text-base font-semibold"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div>
          <p className="font-display text-lg font-semibold">RailClaim</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">{INDEPENDENT}</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            Support:{" "}
            <a className="font-semibold text-primary" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p className="mt-3 text-sm text-muted">
            Site content last reviewed <time dateTime={REVIEWED_ISO}>{REVIEWED_LABEL}</time>.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
          <Link to="/railway-ta-calculator" className="py-1 hover:text-primary">
            TA calculator
          </Link>
          <Link to="/railway-nda-calculator" className="py-1 hover:text-primary">
            NDA calculator
          </Link>
          <Link to="/sn30-pdf-guide" className="py-1 hover:text-primary">
            SN-30 PDF guide
          </Link>
          <Link to="/eft-cover-summary" className="py-1 hover:text-primary">
            EFT cover summary
          </Link>
          <Link to="/sources" className="py-1 hover:text-primary">
            Sources
          </Link>
          <Link to="/privacy" className="py-1 hover:text-primary">
            Privacy
          </Link>
          <Link to="/terms" className="py-1 hover:text-primary">
            Terms
          </Link>
          <Link to="/account-deletion" className="py-1 hover:text-primary">
            Account deletion
          </Link>
        </div>
      </div>
    </footer>
  );
}

export function PlayButton({ children = "Download on Google Play" }: { children?: string }) {
  return (
    <a
      href={PLAY_URL}
      className="inline-flex h-12 w-full items-center justify-center rounded-button bg-primary px-5 text-base font-semibold text-on-primary hover:bg-primary/90 sm:w-auto"
    >
      {children}
    </a>
  );
}
