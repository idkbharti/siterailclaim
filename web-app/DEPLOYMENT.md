# RailClaim web app

This is the simplified RailClaim React web app copied into the `siterailclaim` repository. The public pages do not require sign-in, a database, or user accounts.

## Local checks

```bash
npm install
npm run typecheck
npm run build
```

The current project still uses TanStack Start/Nitro for route rendering, but the unused auth/database runtime has been removed from the app shell. It is **not yet a plain static Cloudflare Pages build**. Before publishing on Cloudflare, choose one of these supported paths:

1. Keep the server-rendered app and add a Cloudflare Workers/Nitro adapter.
2. Convert the public calculator/rules pages to a static client build and deploy that output to Cloudflare Pages.

Do not publish the current build as a plain Pages static site until the adapter/output has been verified; server routes such as `/robots.txt` and `/sitemap.xml` must continue to return valid responses.

## SEO already included

- Route-specific titles, descriptions and canonical URLs.
- `robots.txt` and a generated `sitemap.xml`.
- FAQ and breadcrumb JSON-LD on relevant pages.
- SoftwareApplication structured data on the home page.
- Independent-app disclaimer and official-source links.
- Play Store install links pointing to `com.railclaim.app`.

Before the first public deployment, replace the runtime origin with the final Cloudflare hostname and submit that hostname plus `/sitemap.xml` in Search Console.
