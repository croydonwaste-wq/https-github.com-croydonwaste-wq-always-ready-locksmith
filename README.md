# Emergency 24 Hour Locksmiths – website

Static, SEO-focused website for **www.emergency24hourlocksmiths.co.uk**, built with [Astro](https://astro.build).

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

## Enquiry form

Set `PUBLIC_FORM_ENDPOINT` (see `.env.example`) to a form backend that accepts JSON POSTs. Without it, the form hands the enquiry to WhatsApp or email, pre-filled.

## Deployment

Any static host will work. Use `npm run build` as the build command and `dist` as the output folder. Then:

- Force HTTPS.
- Redirect the apex domain to `www`.
- Keep the trailing slash on URLs.

## Docs

- `docs/research-and-build-report.md`: the research, architecture, testing, launch checklist and roadmap.
- `docs/complete-indexable-urls.txt` and `docs/priority-indexing-urls.txt`: the URL lists.
- `docs/seo-metadata-register.csv`: page metadata.
- `docs/service-location-matrix.csv`: service × location coverage.
