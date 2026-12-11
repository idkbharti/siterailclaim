export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function originFrom(matches: ReadonlyArray<{ loaderData?: unknown }>) {
  for (const match of matches) {
    const data = match.loaderData;
    if (data && typeof data === "object" && data !== null && "origin" in data) {
      const origin = (data as { origin?: unknown }).origin;
      if (typeof origin === "string") return origin;
    }
  }
  return "";
}

export function absoluteUrl(origin: string, path: string) {
  if (!origin) return path;
  return origin.replace(/\/$/, "") + path;
}

export function pageHead(opts: {
  title: string;
  description: string;
  path: string;
  origin: string;
  jsonLd?: unknown[];
}) {
  const url = absoluteUrl(opts.origin, opts.path);
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: (opts.jsonLd ?? []).map((entry) => ({
      type: "application/ld+json",
      children: jsonLdScript(entry),
    })),
  };
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(origin: string, crumbs: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(origin, crumb.path),
    })),
  };
}
