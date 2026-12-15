# Architecture rules

- Government-order documents live in CDN asset pointers and are listed in a dedicated table; use absolute hosted asset URLs so downloads also work on the self-hosted AWS site.
- Recovered employee portraits ship in public/team; resolve known legacy asset paths through the shared team-photo resolver in both public profiles and admin previews, preserving replacement uploads and removals so AWS does not depend on an unpublished asset host.
- Opening media uses a CDN asset pointer and the existing self-host asset fetcher; keep the default fetch host accessible so newly uploaded videos are bundled for AWS.
- The live site's public origin is defined once in src/lib/site.ts; canonical links, og:url, the sitemap and structured data all read it, because the site is served from the self-hosted domain, not the Lovable address. Every route declares staticData.sitemap, and non-public pages carry noindex.
