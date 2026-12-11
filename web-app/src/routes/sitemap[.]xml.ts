import { createFileRoute } from "@tanstack/react-router";
import { getRequest } from "@tanstack/react-start/server";
import { REVIEWED_ISO, SITEMAP } from "@/lib/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const origin = new URL(getRequest().url).origin;
        const urls = SITEMAP.map(
          (page) => `  <url>
    <loc>${origin}${page.path}</loc>
    <lastmod>${REVIEWED_ISO}</lastmod>
    <priority>${page.priority}</priority>
  </url>`,
        ).join("\n");
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
        return new Response(body, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
