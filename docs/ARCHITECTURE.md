# Architecture
- **Pages** in `app/[locale]/`, rendered ahead of time. English has no prefix, Spanish uses `/es` (`proxy.ts`).
- **Content** in `content/`, typed so a missing language fails the build. `scripts/migrate.ts` shows a scripted move from a CMS export.
- **Design** tokens in `app/globals.css`, components in `components/`.
- **SEO**: `lib/seo.ts` (canonical, hreflang), `lib/schema.ts` (structured data), `app/sitemap.ts`, `app/robots.ts` (AI crawler policy), `/llms.txt`.
- **Forms**: server action, validation, honeypot, rate limit, email by Gmail SMTP. Without credentials the visitor is told nothing was sent.
- **Search engines** are kept out unless `SITE_INDEXABLE=true`.
- **Supply chain**: exact versions with a lockfile, releases younger than 3 days are skipped, install scripts blocked unless listed, actions pinned to commits.

## Known limits
- The rate limit is per server instance.
- AI crawler names should be confirmed with each vendor.
