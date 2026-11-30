# SEO audit and implementation report

Emergency 24 Hour Locksmiths. Prepared 30 November 2026.

## Update, round 3 (30 Nov 2026): owner confirmations, WhatsApp Business, Resend form

**Confirmed by the owner:**
- the 24/7 hours, the 8 services and the 18 towns;
- the phone number and email;
- **020 8798 2063 is a WhatsApp Business number**.

The "requires confirmation" notes elsewhere in these docs are now settled, apart from the legal entity name, which is still needed for the privacy policy and terms.

**WhatsApp Business is now labelled and shown wherever it appears:**
- the homepage hero and "at a glance" block, as its own "WhatsApp Business" row;
- service and town page headers, and the CTA bands ("WhatsApp 020 8798 2063");
- the footer, contact page and about page ("WhatsApp Business: 020 8798 2063");
- the FAQ answers about sending photos;
- the sticky mobile bar, where the full label is read out to screen readers.

All of these use one setting, `business.whatsappDisplay`.

### Quote form → Resend

This follows the pattern used on the owner's other sites (`send-quote-email`): a team notification with optional BCC, a confirmation to the customer, an alert to the team if the confirmation fails, an idempotency key and one retry.

**Server: `netlify/functions/quote.mts`, at `POST /api/quote`**
- Validates name, UK phone, UK postcode, service, optional email and consent.
- Spam protection: honeypot field, a minimum time on the form, an origin check, a rate limit (5 per 10 minutes per IP, per function instance), and a limit on links in the message.
- Photos are sent to Resend as **attachments**, up to 3 images and 4 MB in total.
- Email templates are in `netlify/lib/quote-email.mts`:
  - The team email is HTML plus plain text, with Call and WhatsApp buttons and an urgent banner when the customer says they need help now.
  - It includes a separate notice if someone vulnerable may be inside.
  - All customer text is HTML-escaped.

**Detailed dropdown (`src/data/enquiry.ts`):** 47 options in 9 groups:
- emergency;
- lock change;
- uPVC and composite doors;
- lock repair;
- security upgrades;
- after a break-in;
- commercial;
- landlords;
- other.

On service pages, the matching group is listed first.

**Follow-up questions that appear only when relevant:**
- locked out right now, plus whether anyone vulnerable is inside. If "yes", the form shows a 999 safety notice;
- what happened to the keys;
- lock type;
- number of doors and number of properties or sites;
- the insurer's lock requirement;
- the police crime reference.

**Always asked:** urgency, best time to attend, property type, who the customer is (owner, tenant, landlord and so on), door type, street address, details, photos, email, preferred contact method, and how they found the site.

**Captured automatically:** the page URL and H1, the page's service and town, and a first-touch lead source (Google, other search engine, AI assistant, social, referral, UTM, gclid). No cookies are used. It is held in sessionStorage only.

Photos are shrunk in the browser to a maximum of 1600px as JPEG before upload.

**Tests**
- `npm test` runs 8 unit tests: a valid send, BCC and reply-to, the urgent subject, HTML escaping, attachments, 400 responses with the field list, honeypot and too-fast submissions, a foreign origin, no email meaning no confirmation, a team failure retried then a 502, a failed confirmation triggering the alert, and missing config giving a 503. **All pass.**
- A browser test (Playwright, iPhone 13) ran against the built site, with `/api/quote` routed to the real function and a mocked Resend. It covered the conditional fields, the safety notice, validation, a photo upload (sent as a 37 KB attachment), the success message, and the full team email content and lead attribution. **Passed.**
- **Not yet tested:** delivery through real Resend, which needs your API key and a verified sender domain.

### Setting up Resend (owner)

1. In Resend, verify the domain `emergency24hourlocksmiths.co.uk` (add the DNS records it gives you). Alternatively, reuse a sender domain you have already verified.
2. In Netlify, go to Site configuration → Environment variables and set:
   - `RESEND_API_KEY`
   - `RESEND_FROM`, e.g. `quotes@emergency24hourlocksmiths.co.uk`
   - optionally `TEAM_INBOX` (default `hello@emergency24hourlocksmiths.co.uk`)
   - optionally `TEAM_BCC`
3. Redeploy, then submit one real test enquiry with a photo, and check that the team email, the customer confirmation and the attachment all arrive.

The form needs Netlify Functions. If you host on Cloudflare Pages instead, the function needs a small port to a Pages Function.

---

## Status key

| Label | Meaning |
|---|---|
| **Verified finding** | Observed directly (curl, Lovable source, live search) |
| **Implemented** | Committed to this repository |
| **Preview-verified** | Tested on a local production build (`astro preview`) |
| **Production-verified** | Not yet possible, because nothing is deployed |
| **Owner action** | Needs your access or approval |

---

## 1. Executive summary

### Main weaknesses found (verified)

1. **The domain shows a 404.** The live domain points to the Lovable project "Always Ready Locksmith", but that project is unpublished (`x-lovable-serve-error: not_published`). As things stand, nobody can find or reach the business through the website.
2. **Every call button used a fake US number.** The Lovable page's phone links went to `(555) 000-0000`, so every call CTA would have failed.
3. **The page made claims the owner never supplied:**
   - "Licensed, insured and fully vetted". The UK has no locksmith licensing, so "licensed" is inaccurate.
   - "Usually on site in ~30 minutes".
   - "Fixed price agreed before we come out".
   - Car lockouts and on-site key cutting.
   - A "Locksmiths on call right now" live indicator.
4. **There was only one page**, with no service pages, location pages, structured data, canonical tag or sitemap, and no mention of London, Surrey, Sussex or Kent.
5. **No visible trust signals.** There were no Google Business Profile link, reviews or accreditations. Local competitors display these prominently.

### What was implemented

Following your choices, I restyled the repository's 45-page site to the original Lovable branding:
- near-black background, yellow primary colour, Archivo Black and Inter;
- the "EMERGENCY 24 HOUR **LOCKSMITHS**" wordmark;
- the "Locked out?" hero, the red signal dot, and the sticky mobile call bar.

I also:
- made **`https://emergency24hourlocksmiths.co.uk/`** the canonical host everywhere (site config, canonicals, schema, sitemap, robots), and added a www → bare-domain 301 in `netlify.toml`;
- fixed the critical problems above: the real phone number from one config file, no unverified claims, `en-GB`, no Lovable attribution in the metadata;
- added an "at a glance" facts block on the homepage that search engines and AI assistants can quote.

### Remaining priorities (owner)

Deploy, then point DNS. Confirm the business details. Set up the Google Business Profile. Add genuine trust signals. Set up the form backend. See section 12.

## 2. Website inventory

| | Before (Lovable project) | After (this repo) |
|---|---|---|
| Total pages that can be indexed | 1 (`/`, unpublished) | **45** |
| Homepage | 1 | 1 (substantially updated) |
| Core service pages | 0 | 6 |
| Commercial / customer-type pages | 0 | 2 (commercial, landlord) |
| Regional hubs | 0 | 4 |
| Town pages | 0 | 18 |
| Service × town pages | 0 | 0 (deliberately deferred; see the opportunity matrix, row 16) |
| Guides | 0 | 5, plus a guides hub |
| Supporting pages (services hub, areas hub, FAQ, about, contact) | 0 | 5 |
| Legal pages | 0 | 3 |
| Seasonal pages | 0 | 0 |
| 404 page | Lovable default | Custom page, `noindex` |

No existing URLs were removed or changed. The only existing URL is `/`, and it is kept.

## 3. Technical SEO

| Issue (verified) | Resolution | Status |
|---|---|---|
| Site unpublished, domain shows 404 | Deploy the static build (section 12) | **Owner action** |
| Canonical host: Lovable redirects www → bare, the repo used www | Bare domain made canonical everywhere; www → bare 301 configured | Implemented |
| No canonical tags | Self-referencing canonical on every page | Implemented, QA pass |
| No sitemap | `sitemap-index.xml` → `sitemap-0.xml`, 45 URLs with lastmod; 404 excluded | Implemented, QA pass |
| robots.txt had no sitemap reference | `Sitemap:` line added. All crawlers allowed, including Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot. Training-crawler permissions unchanged | Implemented |
| No structured data | One `Locksmith` entity (`#business`) plus WebSite, WebPage, Service, BreadcrumbList, FAQPage and Article, all linked by `@id`. No address, ratings or prices | Implemented, JSON-LD parses |
| `lang="en"`, Lovable author and twitter metadata | `en-GB`; Lovable attribution removed | Implemented |
| Rendering | Every page is static HTML, readable without JavaScript. No client-side routing to worry about | Implemented |
| Direct load / refresh / unknown URLs | Every route is a real file; unknown URLs return HTTP 404 | Preview-verified |
| Fonts block rendering | Brand fonts kept (removing them would change the brand), with `preconnect` and `display=swap` | Partly done |

## 4. Keyword research

`keyword-research-register.csv` holds 172 keyword rows, each mapped to one URL.

**Verified search volumes: none.** I had no access to a keyword-volume tool, Search Console or Google Trends. Priorities come from live search results, directory pages (Checkatrade, Which?, MLA) and competitor pages.

| Type | Keywords |
|---|---|
| Primary | 24 hour locksmith; emergency locksmith; locksmith {town}; lock change; uPVC door lock repair |
| Problem-based | locked out of house; key snapped in lock; uPVC door won't lock; floppy uPVC handle; locksmith after break in |
| Pricing | how much does a locksmith cost; emergency locksmith call-out cost |
| Commercial | commercial locksmith; office/shop locksmith; landlord locksmith; change locks between tenants |
| Insurance | BS3621 locks; anti-snap locks; TS 007 3-star |
| Seasonal | Not researched in depth. Holiday-period home security is a candidate for days 61–90 |

**Cannibalisation check:**
- The homepage owns "24 hour locksmith" and the brand; `/services/emergency-locksmith/` owns "emergency locksmith".
- Each guide owns an informational query and links to its commercial page.
- No two pages share a title or primary keyword. The QA script enforces unique titles and descriptions.

## 5. Competitor intelligence

Section 3 of `research-and-build-report.md` lists 12+ competitors with sources. They include LockDoctors, Lardner, Clares of Croydon, Weisz, Fantastic Services, Fidelis, Heritage, Banham, Maidstone Locksmiths, Lock Doc and W S Locksmith Crawley.

- **Their strengths:** third-party trust badges, review volume, Google Business Profiles.
- **Their weaknesses:** town pages that only swap the town name, vague pricing, little explanation of lock standards.
- **Strategy:** compete on transparency and useful information now, and close the trust-badge and review gap as soon as genuine evidence exists.

No competitor ranking positions are claimed.

## 6. Content and metadata

- **Homepage:**
  - The H1 changed from "Locked out? We're on our way." to "Locked out? 24 hour emergency locksmiths in London & the South East." This keeps the brand's hook and adds the service and area.
  - New title: "Emergency 24 Hour Locksmiths | London, Surrey, Sussex & Kent".
  - The description no longer claims "licensed" or "30 minutes".
  - Added stats (24/7, 4 areas, price agreed first), service cards, an at-a-glance facts block, how it works, why choose us, areas, pricing guidance, FAQs (6) and a quote form.
- **44 new pages.** Each has a unique title, description, H1 and a logical H2/H3 structure, plus FAQs where relevant. There are 80+ FAQs across the site.
- **Before and after values** for every page are in `seo-metadata-register.csv`.

## 7. Local SEO

- 4 regions and 18 towns, each page with its own local content, postcode districts, neighbourhoods and links to nearby towns.
- **Every town needs owner confirmation that it is practical to reach.** In particular, check Brighton & Hove, about 50 miles from Croydon.
- **Google Business Profile:** none found.
  - Create or verify a service-area profile with the category **Locksmith**, the exact name, phone 020 8798 2063, website `https://emergency24hourlocksmiths.co.uk/`, 24/7 hours (if confirmed) and the four areas.
  - Hide the address if it is a home address.
  - Do not create a profile for each town.
  - Then add the profile URL to `business.sameAs`.
- **Citations, once live:** Bing Places (import from GBP), Apple Business Connect, Checkatrade, Which? Trusted Traders, the MLA directory if you become a member, and Yell. Keep the name, phone and website identical everywhere.

## 8. AI search (AEO/GEO)

- A direct-answer paragraph opens each service, town and guide page.
- Question-style FAQs appear on all pages, with no hidden content.
- The at-a-glance facts list tells AI assistants who you are, what you do, where, when and how to contact you.
- One consistent business entity in the schema, and the same name, phone and email on every page.
- Retrieval crawlers are allowed.
- No AI citations are promised.

## 9. Conversion and lead generation

- **Phone:**
  - Corrected number (was the US placeholder).
  - CTAs in the top bar, header, hero, page headers, form, CTA bands and footer.
  - Sticky mobile bar now has Call plus WhatsApp; the original had Call only.
- **WhatsApp:** links pre-filled with the service or town. **Unverified:** WhatsApp Business must be active on the landline.
- **Quote form:**
  - Fields: name, phone, postcode, service, urgency, property type, door type and details.
  - Has validation, a honeypot field and double-submit protection, and records the source page and town.
  - Sends to `PUBLIC_FORM_ENDPOINT` once set; until then it opens WhatsApp or email pre-filled.
- **Trust:** the invented claims were replaced with truthful process statements, and an honest pricing explanation replaces the "fixed price" claim.
- **Tracking:** phone, WhatsApp, email and form events are pushed to `dataLayer`. GA4 is not installed, and the cookie policy says so.

## 10. Implementation and quality assurance

**Files created this round:**
- `netlify.toml` and `public/_headers`
- `docs/audit-existing-lovable-site.md`, `docs/seo-opportunity-matrix.csv` and this report
- Generated: `docs/newly-created-pages.txt`, `docs/substantially-updated-pages.txt`, `docs/sitemap-change-comparison.csv`, `docs/keyword-research-register.csv`

**Files modified:**
- `src/styles/global.css`: rebrand to the Lovable design, plus responsive fixes
- `src/components/Logo.astro`, `Header.astro`, `Footer.astro`
- `src/layouts/Base.astro`: fonts, theme colour
- `src/pages/index.astro`: hero and facts block
- `src/data/business.ts`: canonical host
- `astro.config.mjs`, `public/robots.txt`, `public/favicon.svg` and the generated PNG images
- `scripts/generate-registers.mjs`, `scripts/qa.mjs`, `scripts/make-images.mjs`
- `docs/research-and-build-report.md`

**Tests run (all actually performed):**

| Test | Result |
|---|---|
| `npm run build` | Pass: 46 HTML pages |
| `npm run check` | **Pass**: unique titles and descriptions, 1 H1 per page, canonical = URL, 45/45 pages in the sitemap, valid JSON-LD, no broken internal links, correct tel/wa.me numbers |
| Playwright, overflow check on all 45 pages at 320px and 390px | Pass: no horizontal scroll. The first run failed on 4 pages because long email addresses wouldn't wrap; fixed |
| Header layout at 1440, 1280, 1100, 1024, 768, 390 and 320px | Pass. Initially failed: the wordmark overlapped the nav at 1280–1366px, and the menu button was covered on mobile; both fixed |
| Form: empty submit / valid submit | Pass: 4 fields flagged / WhatsApp hand-off with the correct pre-filled text |
| Mobile menu `aria-expanded` | Pass |
| Unknown URL | HTTP 404 |
| Console errors | None, apart from the deliberate 404 test |
| Lint | No linter is configured in the project |
| Not done | Lighthouse/CWV, Rich Results Test, real form delivery, real WhatsApp delivery, anything in production |

**Lovable project:** left unchanged. I made no changes, sent no messages to the Lovable agent and used no credits. It still has the placeholder number, but because it is unpublished nobody sees it. Do not publish it.

## 11. Indexing deliverables (in `docs/`)

| File | Rows |
|---|---|
| `complete-indexable-urls.txt` | 45 |
| `newly-created-pages.txt` | 44 |
| `substantially-updated-pages.txt` | 1 (`/`) |
| `priority-indexing-urls.txt` | 45, in commercial order |
| `seo-metadata-register.csv` | Before and after for every page |
| `seo-opportunity-matrix.csv` | 20 prioritised opportunities |
| `sitemap-change-comparison.csv` | Every URL |
| `keyword-research-register.csv` | 172 keywords |
| `service-location-matrix.csv` | 8 services × 18 towns, plus unconfirmed services |

**Final sitemap:** `https://emergency24hourlocksmiths.co.uk/sitemap-index.xml`. This is preview-verified only, because the site is not deployed.

**Google Search Console:**
1. Add a **Domain property** for `emergency24hourlocksmiths.co.uk` and verify it with a DNS TXT record.
2. In Sitemaps, submit `https://emergency24hourlocksmiths.co.uk/sitemap-index.xml`.
3. Use URL Inspection on the top 10–15 URLs in `priority-indexing-urls.txt` and request indexing over several days, within the daily quota.
4. Under Pages, check weekly for "Duplicate, Google chose different canonical". The www → bare 301 should keep Google's chosen canonical on the bare domain.
5. Use the Performance report (queries and pages) for impressions, clicks and CTR. Check Core Web Vitals once real-user data exists.
6. Do not use the Indexing API or bulk-indexing tools. Indexing is not instant.
7. Also add the site to Bing Webmaster Tools by importing from GSC.

## 12. Next steps

**Immediate owner actions to go live:**
1. Confirm the 24/7 hours, the 8 services, the 18 towns, WhatsApp on the landline, the mailbox, and your legal entity name.
2. Deploy the site:
   - **Netlify:** connect this GitHub repo. `netlify.toml` already sets the build and the www redirect.
   - **Cloudflare Pages:** build `npm run build`, output `dist`. Add a Cloudflare Redirect Rule for www → bare domain.
3. Remove the custom domain from the Lovable project, then point the DNS (the apex record and `www`) to the new host.
4. Set `PUBLIC_FORM_ENDPOINT` and test a real enquiry end to end.
5. Set up Search Console and Bing, then the Google Business Profile.

**Needs your approval:** production deployment, the DNS change, external profiles, and any paid form or analytics tools.

**Roadmap:**
- **Days 1–30:** indexing and coverage; checking form and phone delivery; aligning the Google Business Profile; asking every customer for a genuine review.
- **Days 31–60:** improve titles where impressions are high but clicks are low; add FAQs from real calls; add confirmed specialist services (car keys, boarding up); add trust badges; add more towns where coverage is confirmed.
- **Days 61–90:** add service × town pages only where Search Console shows demand; add GA4 with consent; refresh content and add seasonal pages; check by hand how the site appears in AI answers.

No automated monitoring is configured.

## Self-verification checklist (summary)

| Item | Status |
|---|---|
| Audit complete; every existing page accounted for (1 Lovable page) | Yes |
| Existing rankings protected | Yes. None exist: the site was unpublished |
| Competitor and keyword research | Done, with the volume limitation noted |
| Homepage, service and town pages improved or created | Yes |
| Branding preserved | Yes, matched to the Lovable design |
| The only existing URL (`/`) preserved | Yes |
| Phone, WhatsApp and canonical domain correct | Yes |
| Build and QA | Passed. No linter is configured |
| Forms | Validation and fallback tested; **backend delivery untested** |
| Deliverables generated | All 7 required files plus the keyword register |
| Production verification | **Not possible until you deploy** |
