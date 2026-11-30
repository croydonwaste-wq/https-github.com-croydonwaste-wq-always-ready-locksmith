# Emergency 24 Hour Locksmiths – website

Static, SEO-focused website for **https://emergency24hourlocksmiths.co.uk** (bare domain is primary; www 301-redirects to it). Styled to match the original Lovable design, built with [Astro](https://astro.build).

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # build to dist/ and regenerate docs/ registers
npm run check     # SEO/link QA over dist/ (run after build)
npm run preview   # serve dist/ locally
```

## Where to edit content

| What | File |
|---|---|
| Name, phone, WhatsApp, email, hours, social profiles | `src/data/business.ts` |
| Services (publish/unpublish, copy, FAQs) | `src/data/services.ts` |
| Regions and town pages (publish/unpublish, local copy) | `src/data/locations.ts` |
| Guides | `src/data/guides.ts` |
| Styling | `src/styles/global.css` |

Setting `published: false` on a service or town removes it from the pages, navigation, schema and sitemap.

## Enquiry form (Resend)

The form posts to `/api/quote`, a Netlify Function (`netlify/functions/quote.mts`) that emails the enquiry through Resend. It sends the team notification with photo attachments, a confirmation to the customer, and an alert if that confirmation fails.

Set `RESEND_API_KEY` and `RESEND_FROM` in Netlify's environment variables. `TEAM_INBOX` and `TEAM_BCC` are optional; see `.env.example`.

Run `npm test` for the function tests. The dropdown options and follow-up questions live in `src/data/enquiry.ts`.

## Deployment

Any static host will work. `netlify.toml` is ready for Netlify. For Cloudflare Pages, use build command `npm run build` and output folder `dist`, then add a redirect rule from www to the bare domain. Remove the domain from the Lovable project before moving DNS.

- Force HTTPS.
- Redirect `www` to the bare domain.
- Keep the trailing slash on URLs.

## Docs

- `docs/seo-implementation-report.md`: the audit and implementation report (start here).
- `docs/research-and-build-report.md`: the original research, architecture, testing, launch checklist and roadmap.
- `docs/complete-indexable-urls.txt` and `docs/priority-indexing-urls.txt`: the URL lists.
- `docs/seo-metadata-register.csv`: page metadata.
- `docs/service-location-matrix.csv`: service × location coverage.
