import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, FileUp, Moon, TrainFront } from "lucide-react";
import { Shell, PlayButton } from "@/components/chrome";
import { FaqList } from "@/components/blocks";
import { INDEPENDENT, PLAY_URL, SHOTS } from "@/lib/site";
import { breadcrumbSchema, faqSchema, originFrom, pageHead } from "@/lib/seo";

const FAQS = [
  {
    q: "What is RailClaim?",
    a: "RailClaim is an independent Android paperwork app for railway staff. It helps you organise TA, NDA, EFT and monthly report entries, then export PDFs.",
  },
  {
    q: "Is RailClaim an official railway app?",
    a: "No. RailClaim is not affiliated with Indian Railways, IRCTC or any government entity. It does not submit paperwork to the Railways.",
  },
  {
    q: "Can I make a railway TA or NDA PDF?",
    a: "Yes. You enter the journey or night-duty records yourself and export the report formats the app provides. Check the PDF before you submit it.",
  },
  {
    q: "Does the app calculate distance for me?",
    a: "No. If a journey needs a distance, you type it. RailClaim does not look up kilometres or fill the form without your entries.",
  },
  {
    q: "Does RailClaim replace railway approval?",
    a: "No. Your railway office remains the authority for eligibility, rates and whether a report can be passed.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: ({ matches }) => {
    const origin = originFrom(matches);
    return pageHead({
      title: "Railway paperwork, organised | RailClaim",
      description:
        "Organise railway TA, NDA, EFT and monthly report paperwork, then export PDFs. Independent app for railway staff, with TA and NDA calculators.",
      path: "/",
      origin,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "RailClaim",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Android",
          description:
            "Independent paperwork app for railway staff. Organise TA, NDA, EFT and monthly report records and export PDFs.",
          downloadUrl: PLAY_URL,
          installUrl: PLAY_URL,
          author: {
            "@type": "Person",
            name: "DEEPAK KUMAR",
          },
        },
        faqSchema(FAQS),
        breadcrumbSchema(origin, [{ name: "Home", path: "/" }]),
      ],
    });
  },
  component: Home,
});

function Home() {
  return (
    <Shell>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">For railway staff</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">Railway paperwork, organised.</h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
            Organise TA, NDA, EFT and monthly report paperwork, then export the records you need as PDFs.
          </p>
          <div className="mt-6">
            <PlayButton />
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{INDEPENDENT}</p>
        </div>
        <figure className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-x-6 bottom-0 top-8 rounded-card bg-peach" aria-hidden="true" />
          <img
            src="/screenshots/01.jpg"
            alt={SHOTS[0].alt}
            width={640}
            height={1138}
            className="relative mx-auto w-full max-w-72 rounded-card"
          />
        </figure>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6" aria-labelledby="how-heading">
        <h2 id="how-heading" className="text-2xl font-semibold">
          How it works
        </h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            ["1", "Add the record", "Log a journey, a night shift, or upload a supported SN-30 PDF."],
            ["2", "Review the figures", "Check slabs, hours and extracted lines before anything is exported."],
            ["3", "Export the PDF", "Save the report and confirm it with your railway office."],
          ].map(([step, title, text]) => (
            <li key={step} className="rounded-card border border-line bg-surface p-4">
              <p className="font-display text-2xl text-primary">{step}</p>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="capabilities" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6">
        <h2 className="text-2xl font-semibold">What you can prepare</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Four paperwork jobs. Nothing here is filed with the Railways for you.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <Feature
            icon={<TrainFront className="size-5" aria-hidden="true" />}
            title="Travel Allowance (TA)"
            text="Record departures, arrivals and journey details, then export a TA report PDF to check before you submit it."
            to="/railway-ta-calculator"
            link="Open the TA calculator"
          />
          <Feature
            icon={<Moon className="size-5" aria-hidden="true" />}
            title="Night Duty (NDA)"
            text="Record duty times, total the hours between 10 p.m. and 6 a.m., and export an NDA worksheet."
            to="/railway-nda-calculator"
            link="Open the NDA calculator"
          />
          <Feature
            icon={<FileUp className="size-5" aria-hidden="true" />}
            title="SN-30 upload and EFT cover summary"
            text="Upload a supported SN-30 PDF, review the extracted return entries, and prepare the EFT return and cover summary together."
            to="/sn30-pdf-guide"
            link="Read the SN-30 guide"
          />
          <Feature
            icon={<CalendarDays className="size-5" aria-hidden="true" />}
            title="Monthly reports"
            text="Keep the month’s TA, NDA and return records together and export the PDFs you need."
            to="/eft-cover-summary"
            link="See the EFT cover summary"
          />
        </div>
      </section>

      <section id="calculators" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-10 sm:px-6">
        <h2 className="text-2xl font-semibold">Calculators</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Estimates for preparing papers. Each one shows the order it follows and the date it was last reviewed.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <CalcCard to="/railway-ta-calculator" title="TA calculator" text="Daily allowance from pay level and hours away from headquarters." />
          <CalcCard to="/railway-nda-calculator" title="NDA calculator" text="Hourly rate from basic pay and DA, with the 10-minute night weightage." />
          <CalcCard to="/pay-matrix" title="Pay matrix" text="7th CPC cells from Level 1 upward, so you can match a basic pay." />
          <CalcCard to="/leave-encashment" title="Leave encashment" text="Cash equivalent from basic pay, DA and the days you enter." />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6" aria-labelledby="shots-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="shots-heading" className="text-2xl font-semibold">
            From the Android app
          </h2>
          <a href={PLAY_URL} className="text-sm font-semibold text-primary">
            Download on Google Play
          </a>
        </div>
        <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
          {SHOTS.map((shot) => (
            <figure key={shot.src} className="w-56 shrink-0">
              <img
                src={shot.src}
                alt={shot.alt}
                width={640}
                height={1138}
                loading="lazy"
                className="w-full rounded-card border border-line bg-surface"
              />
              <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <h2 className="text-2xl font-semibold">Questions staff ask</h2>
        <div className="mt-4">
          <FaqList items={FAQS} />
        </div>
        <div className="mt-8 rounded-card bg-peach px-5 py-6">
          <h2 className="text-2xl font-semibold">Keep the month’s papers in one place</h2>
          <p className="mt-2 max-w-xl text-sm leading-6">
            RailClaim is on Google Play for Android. The calculators on this site use the same published orders, and the app is where you save the records and export PDFs.
          </p>
          <div className="mt-4">
            <PlayButton />
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Feature({
  icon,
  title,
  text,
  to,
  link,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  to: "/railway-ta-calculator" | "/railway-nda-calculator" | "/sn30-pdf-guide" | "/eft-cover-summary";
  link: string;
}) {
  return (
    <article className="rounded-card border border-line bg-surface p-4">
      <div className="flex size-10 items-center justify-center rounded-button bg-peach text-primary">{icon}</div>
      <h3 className="mt-3 text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
      <Link to={to} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary">
        {link}
      </Link>
    </article>
  );
}

function CalcCard({
  to,
  title,
  text,
}: {
  to: "/railway-ta-calculator" | "/railway-nda-calculator" | "/pay-matrix" | "/leave-encashment";
  title: string;
  text: string;
}) {
  return (
    <Link to={to} className="rounded-card border border-line bg-surface p-4 hover:border-primary">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
    </Link>
  );
}
