---
name: add-page
description: Use when a request needs a new page or route.
---
1. Prefer an existing type: service, location, post or campaign. Adding an entry in `content/` creates the page.
2. For a new route: create `app/[locale]/<name>/page.tsx`, copy the pattern in `app/[locale]/faq/page.tsx`.
3. Add its title and description to `lib/pages.ts` in both languages.
4. Add the path to `lib/paths.ts` so the sitemap and checks include it.
5. Link it from the header or footer only if asked.
