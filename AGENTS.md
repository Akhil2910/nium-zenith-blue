# Architecture rules

- Government-order documents live in CDN asset pointers and are listed in a dedicated table; use absolute hosted asset URLs so downloads also work on the self-hosted AWS site.
- Recovered employee portraits ship in public/team; resolve known legacy asset paths through the shared team-photo resolver in both public profiles and admin previews, preserving replacement uploads and removals so AWS does not depend on an unpublished asset host.
- Opening media uses a CDN asset pointer and the existing self-host asset fetcher; keep the default fetch host accessible so newly uploaded videos are bundled for AWS.