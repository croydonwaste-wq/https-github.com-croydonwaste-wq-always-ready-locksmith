# Audit: existing Lovable site, "Always Ready Locksmith"

**Audit date:** 30 November 2026
**Lovable project:** "Always Ready Locksmith" (`a3c10803-5e3d-431b-90f6-113b6e8c7b9d`), TanStack Start and TypeScript, commit `d4fa683`
**Editor:** https://lovable.dev/projects/a3c10803-5e3d-431b-90f6-113b6e8c7b9d

## 1. Live domain status (checked 30 Nov 2026)

| Request | Result |
|---|---|
| `https://www.emergency24hourlocksmiths.co.uk/` | 301 redirect to `https://emergency24hourlocksmiths.co.uk/` |
| `http://www.emergency24hourlocksmiths.co.uk/` | 301 redirect to `https://emergency24hourlocksmiths.co.uk/` (HTTPS with HSTS) |
| `https://emergency24hourlocksmiths.co.uk/` | **404 "Project not found"**, header `x-lovable-serve-error: not_published` |
| `/robots.txt`, `/sitemap.xml` | 404 |

What this means:
- The domain is connected to Lovable hosting through Cloudflare, but **the project has not been published**. Search engines and customers currently see a 404 page.
- Lovable has made the **bare domain (no www) the primary domain**. The site I built in this repo (`astro.config.mjs`, schema, sitemap, robots) uses `https://www.` as the canonical address. Whichever platform goes live, the canonical host must match the domain's primary host.

## 2. Page inventory

| URL | Type | H1 | Title | Description | Canonical | Indexable | Sitemap |
|---|---|---|---|---|---|---|---|
| `/` | Homepage (the only page) | "Locked out? We're on our way." | "Emergency 24 Hour Locksmiths — Open 24/7" | "Locked out of your home, car or business? Licensed locksmiths on call 24 hours a day, typically on site in 30 minutes." | **Missing** | Yes, once published | **No sitemap** |

The project has **1 route**. It has no service pages, location pages, contact page, legal pages, FAQ or guides.

## 3. Critical issues (★★★★★)

1. **Placeholder US phone number.** `(555) 000-0000` / `tel:+15550000000` appears on every CTA. The real number is 020 8798 2063. Publishing as-is would lose every phone lead.
2. **Claims that have not been verified.** All of these were invented by the Lovable scaffold, not supplied by the owner:
   - "Licensed, insured and fully vetted locksmiths". UK locksmiths are not licensed, so "licensed" is inaccurate in the UK.
   - "Usually on site in ~30 minutes" and "30 min typical arrival".
   - "Fixed price agreed before we come out".
   - "A real person answers, any hour".
   - "Car lockouts … cut new keys on site". Auto locksmith work has not been confirmed.
   - "Key cutting … on the spot", "lock changes same day", "Damaged doors and frames secured".
   - "Locksmiths on call right now", shown as a pulsing live indicator.

   Response times, prices and credentials must not be published unless confirmed.
3. **Site not published.** The domain returns 404.
4. **No location targeting.** London, Surrey, Sussex and Kent are not mentioned anywhere, so the site cannot rank for "locksmith {town}" searches.

## 4. Technical SEO issues

| Issue | Priority |
|---|---|
| No canonical tag | ★★★★ |
| No XML sitemap | ★★★★ |
| No structured data (no `Locksmith` / LocalBusiness entity, no Service, no BreadcrumbList) | ★★★★ |
| `<html lang="en">` should be `en-GB` | ★★ |
| Root meta includes `author: Lovable` and `twitter:site: @Lovable`, which point to the wrong entity | ★★★ |
| No og:image | ★★ |
| `robots.txt` allows all crawlers but has no `Sitemap:` line | ★★ |
| Render-blocking Google Fonts (Archivo Black, Inter) | ★★ |
| Uses TanStack Start (server-side rendered). That is good for crawlability and does not need changing | — |

## 5. Content and conversion issues

| Issue | Priority |
|---|---|
| Only six one-line service blurbs, with no page per service | ★★★★★ |
| No WhatsApp link, email, enquiry form or contact page | ★★★★ |
| No FAQs, pricing guidance, areas covered, or trust information that can be verified | ★★★★ |
| No privacy, cookie or terms pages, which UK GDPR requires once a form collects data | ★★★ |
| Has a sticky mobile call bar, which is good, but it uses the wrong number | ★★★★★ |

## 6. Brand to preserve

- Near-black background with a bright yellow primary colour.
- **Archivo Black** for display headings and **Inter** for body text.
- Wordmark: "EMERGENCY 24 HOUR **LOCKSMITHS**", with "LOCKSMITHS" in yellow.
- Hero style: "Locked out? We're on our way."
- Sticky yellow "Call now — 24/7" bar on mobile.

## 7. What already exists in this repository

The repository branch `claude/affectionate-cannon-qaf8ti` contains a full static build in Astro:
- 45 pages that search engines can index, all with the correct number.
- No invented claims.
- Structured data, a sitemap, a quote form and the SEO registers.

Everything in it is ready to apply to whichever platform is chosen. See `research-and-build-report.md`.
