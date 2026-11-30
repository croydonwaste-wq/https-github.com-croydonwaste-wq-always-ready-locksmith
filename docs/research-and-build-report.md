# Emergency 24 Hour Locksmiths: research, SEO architecture and build report

> This is the original build report. The follow-up audit and implementation (rebrand to the Lovable design, bare-domain canonical, extra registers) are in `seo-implementation-report.md`.

Prepared on 30 November 2026. The site is built and tested but **not yet deployed**. It has no production URL until the owner chooses hosting and points the domain at it.

---

## 1. Business discovery (Phase 1)

| Item | Value | Status |
|---|---|---|
| Trading name | Emergency 24 Hour Locksmiths | Confirmed (supplied) |
| Domain | emergency24hourlocksmiths.co.uk (bare domain is primary; www redirects to it) | Confirmed (supplied). The primary host was changed from www to the bare domain on 30 Nov 2026 at the owner's choice |
| Industry | Locksmiths (mobile) | Confirmed |
| Telephone | 020 8798 2063 (tel:+442087982063) | Confirmed. Number normalised from "0208 798 2063" |
| WhatsApp | wa.me/442087982063 | **Requires verification**: this is a landline. WhatsApp Business must be registered on it or the links will fail |
| Email | hello@emergency24hourlocksmiths.co.uk | Confirmed (supplied). Mailbox must exist |
| Primary area | London | Confirmed |
| Additional areas | Surrey, Sussex, Kent | Confirmed at county level only |
| Individual towns (18) | See section 5 | **Requires confirmation** that each one is practical to reach |
| Operating hours | 24/7 | **Requires confirmation**. It is implied by the trading name and used on the site and in the schema. Set `open24x7:false` in `src/data/business.ts` if wrong |
| Business address | Not supplied | Not used. The site is set up as a service-area business |
| Legal entity / company no. | Not supplied | Required for the privacy policy, terms and footer |
| Qualifications, MLA or other memberships, DBS checks, insurance | Not supplied | **None claimed anywhere** |
| Years trading, reviews, ratings | Not supplied | **None claimed**. No review schema |
| Prices, call-out fees, response times, guarantees | Not supplied | **None published**. Pages explain what affects the price instead |
| Specific services | Only "locksmiths" was supplied | Eight standard locksmith services are published. **Each needs owner confirmation** (section 4) |
| Branding | Not supplied | Proposed: navy (#0c1b2e) with safety amber (#f6b40e) and a key mark. Replace if a brand exists |

### Claims on the site that the owner must confirm before launch
- "Open 24 hours, 7 days a week".
- The locksmith "tries non-destructive entry first where the lock allows" (About page, How it works).
- Customers can "agree the full price before work starts" / "we will give it to you".
- "You receive a receipt".
- "Out-of-hours visits can be arranged" (commercial page).
- Landlord work: liaising with tenants, leaving keys with agents.

---

## 2. Industry and market research (Phases 2, 5)

Research was done with live web search on 30 November 2026. Google Maps, People Also Ask, Google Trends and keyword-volume tools could not be accessed. **No search volumes or ranking positions are stated anywhere.** The keyword priorities below are judgements, not measured demand.

**Findings**
- **The market runs on emergency demand.** Directories (Checkatrade, Which? Trusted Traders, MLA "find a locksmith") rank strongly for "locksmith + town". Many firms present themselves as 24-hour.
- **Trust is the main thing customers worry about.** The Master Locksmiths Association warns that the industry is unregulated. It says very low headline prices (£39/£49/£59) are a common sign of a rogue trader. Which? and Bromley Trading Standards issue similar warnings. A Whito survey (Oct 2026) found that 43 of the 70 UK locksmith sites publishing an emergency price showed only "no call-out charge".
- **Price is a strong search intent.** Searches like "how much does an emergency locksmith cost" lead to Checkatrade, MyBuilder, Rated People and Fantastic Services cost guides. Their ranges vary widely and are self-reported, so none are reproduced on the site.
- **Insurance-driven searches** ("BS3621", "anti-snap", "insurance approved locks") recur in competitor content and FAQs.
- **uPVC multipoint faults** are a large share of non-lockout demand in London and South East housing.

**Sources consulted**
- Which? Trusted Traders, locksmiths in London: https://trustedtraders.which.co.uk/locksmiths-in-london
- Checkatrade emergency locksmith searches for Croydon, Woking, Guildford, Surrey and Kent: https://www.checkatrade.com/Search/Emergency-Locksmith-Service/in/Croydon
- MLA directory and rogue-trader advice: https://www.locksmiths.co.uk/faq/locksmith-scams-how-to-spot-rogue-locksmith
- Which?, "Locksmith scams": https://www.which.co.uk/news/article/locksmith-scams-spot-the-signs-of-a-rogue-trader-aOFey0w0kusO
- Bromley Council Trading Standards alert: https://www.bromley.gov.uk/news/article/788/trading-standards-alert-looking-for-a-locksmith
- Cost guides: Checkatrade https://www.checkatrade.com/blog/cost-guides/locksmith-prices/, Fantastic Services https://www.fantasticservices.com/cost-guides/locksmith/emergency-locksmith/, Whito https://whito.co.uk/locksmiths/emergency-locksmith-callout-prices/
- Kent Trading Standards Checked: https://tschecked.kent.gov.uk/maidstone-locksmiths

## 3. Competitors identified (Phases 3–4)

| Competitor | Type | Area | Observed positioning |
|---|---|---|---|
| The LockDoctors Ltd | Local, Which? endorsed | London | 24h, Which? Trusted Trader badge, large review count |
| Lardner Locksmiths | Local, MLA | Croydon | MLA approved, "24-hour emergency, 7 days" |
| Clares of Croydon | Local shop, MLA | Croydon | Long-established shop |
| Weisz Locksmith Ltd | Regional | South London / Surrey | Very strong Checkatrade presence |
| Fantastic Services | National platform | London | Town pages, 12-month workmanship guarantee, cost guides |
| Fidelis Security Locksmiths | Local, MLA | Guildford | 24/7, Which? endorsed |
| Heritage Locksmiths / The Lock Butler | Local | Woking | Family-run, multi-town coverage |
| Banham | Premium regional | London / Guildford | High-security brand |
| Maidstone Locksmiths / 24 Hour Lightning Locksmiths / A Short Locksmith | Local | Maidstone | Kent Trading Standards Checked |
| Lock Doc Ltd, Blakes Security | Regional | Kent / SE London | 24h, Which? endorsed |
| W S Locksmith Crawley | Local GBP | Crawley | Google Business Profile, 24h |
| Lead-gen pages (e.g. emergencylocksmith24-ads.pages.dev) | Lead generation | Many towns | Low "from" prices and unverified response-time claims. This is the approach this site deliberately avoids |

**Competitor strengths:** third-party trust badges (MLA, Which?, Checkatrade, Trading Standards), review volume, Google Business Profile presence, and town pages.
**Weaknesses and gaps:** many pages repeat the same text with only the town name changed. Pricing pages are vague or misleading. Few explain the lock types (cylinder vs. mortice, BS3621, TS 007). Few separate landlord and commercial journeys. Problem-based uPVC content is thin.
**Where this site is positioned:** transparent advice (price agreed first, no misleading "from" price), real explanations of lock standards, town pages that differ from each other, and a clear separate path for landlords and businesses.
**Biggest competitive gap to close:** trust badges and reviews. See section 10.

## 4. Services: discovery, prioritisation and classification (Phases 6–7)

| Service | Status | Priority | Rationale |
|---|---|---|---|
| Emergency locksmith (lockouts) | Published, needs confirmation | ★★★★★ | Highest urgency and intent. Matches the brand name |
| Lock change / replacement | Published, needs confirmation | ★★★★★ | High volume: moving house, lost keys, tenancies |
| uPVC door lock repairs | Published, needs confirmation | ★★★★★ | Very common South East housing fault, high intent |
| Lock repair | Published, needs confirmation | ★★★★ | Strong problem-based searches |
| Lock upgrades (anti-snap, BS3621) | Published, needs confirmation | ★★★★ | Searches driven by insurance requirements, higher job value |
| Burglary repairs | Published, needs confirmation | ★★★★ | Urgent, often out of hours |
| Commercial locksmith | Published, needs confirmation | ★★★★ | Higher job value, repeat business |
| Landlord / letting agent locksmith | Published, needs confirmation | ★★★ | Recurring B2B work |
| Auto locksmith / car keys | **Not built**, opportunity | ★★★★ | Specialist; confirm capability |
| Emergency boarding up | **Not built**, opportunity | ★★★★ | Pairs with burglary repairs |
| Safe opening / installation | **Not built** | ★★★ | Specialist |
| Window locks, master key systems, access control, door fitting | **Not built** | ★★–★★★ | Confirm capability |
| Key cutting, smart locks, garage locks | **Not built** | ★★ | Lower value |

To remove a published service, set `published:false` in `src/data/services.ts`. It disappears from the pages, navigation, schema and sitemap in one go.

## 5. Geography (Phases 8–9)

| Region | Towns built (priority) | Classification |
|---|---|---|
| London (primary) | Croydon ★5, Bromley ★5, Sutton ★4, Kingston upon Thames ★4, Wimbledon ★4, Lewisham ★4 | Primary target |
| Surrey | Guildford ★4, Woking ★4, Epsom ★3, Reigate & Redhill ★3 | High-priority secondary |
| Sussex | Crawley ★4, Brighton & Hove ★4, Horsham ★3, East Grinstead ★2 | Secondary. Brighton is about 50 miles from Croydon, so **confirm it is practical to reach** |
| Kent | Maidstone ★4, Sevenoaks ★3, Tunbridge Wells ★3, Dartford ★3 | Secondary |
| Mentioned in text only (no pages) | Lambeth, Southwark, Wandsworth, Merton, Richmond, Greenwich, Bexley; Leatherhead, Dorking, Weybridge, Camberley, Farnham, Staines, Caterham; Haywards Heath, Burgess Hill, Worthing, Lewes; Tonbridge, Swanley, Gravesend, Medway | Expansion candidates once coverage is confirmed |

Each town page has its own introduction, notes on local housing and locks, local considerations, postcode districts, neighbourhoods, local FAQs and links to nearby towns. No local offices, staff, jobs or reviews are claimed. To unpublish a town, set `published:false` in `src/data/locations.ts`.

## 6. Keyword clustering and URL mapping (Phases 10–14)

One URL per intent cluster. The full register is in `seo-metadata-register.csv`.

| Cluster | Primary keyword | Assigned URL |
|---|---|---|
| Brand + 24 hour | 24 hour locksmith, locksmith near me | `/` |
| Emergency / lockout | emergency locksmith, locked out, locksmith open now | `/services/emergency-locksmith/` |
| Lock change | lock change, change locks, lock replacement | `/services/lock-change/` |
| uPVC | upvc door lock repair, multipoint lock, upvc door won't lock | `/services/upvc-door-locks/` |
| Repair | lock repair, stiff lock, broken key | `/services/lock-repair/` |
| Upgrade | anti snap locks, bs3621 locks, insurance approved locks | `/services/lock-upgrades/` (commercial) and `/guides/bs3621-and-anti-snap-locks/` (informational) |
| Burglary | locksmith after break in, burglary repairs | `/services/burglary-repairs/` |
| Commercial | commercial locksmith, office/shop locksmith | `/services/commercial-locksmith/` |
| Landlord | landlord locksmith, change locks between tenants | `/services/landlord-locksmith/` |
| Region | locksmith {london/surrey/sussex/kent} | `/areas-covered/{region}/` |
| Town | locksmith {town}, emergency locksmith {town} | `/areas-covered/{region}/{town}/` |
| Price | how much does a locksmith cost | `/guides/locksmith-cost/` |
| Problem | locked out of house what to do | `/guides/locked-out-of-house/` |
| Moving | change locks after moving house | `/guides/changing-locks-after-moving-house/` |
| Trust | rogue locksmith, how to choose a locksmith | `/guides/how-to-avoid-rogue-locksmiths/` |

**Cannibalisation controls**
- The homepage title leads with the brand plus "24 hour". The emergency page owns "emergency locksmith". They were checked to have different titles.
- Informational guides link to the matching commercial page and do not compete with it.

**Service × location pages:** none were built on purpose. There are 8 services × 18 towns = 144 possible combinations. Generating them without demand data, job evidence or genuinely local content would create doorway-like pages. Each town page already covers every service and links to it. Revisit after 60–90 days of Search Console data (see `service-location-matrix.csv` and the roadmap).

## 7. Information architecture and URLs (Phases 15–16)

```
/                                   Homepage
/services/                          Services hub (+ problem → service table)
/services/{8 services}/
/areas-covered/                     Areas hub
/areas-covered/{london|surrey|sussex|kent}/
/areas-covered/{region}/{town}/     18 town pages
/guides/  + 5 guides
/about/  /contact/  /faq/
/privacy-policy/  /cookie-policy/  /terms/
/404 (noindex)
```

URLs are lowercase, hyphenated and always end with a trailing slash. All pages are at most 3 clicks from the homepage, and every page has breadcrumbs.

## 8. Technical implementation (Phases 34–44)

**Stack.** Astro 5 generates every page as static HTML.
- I chose this instead of a Lovable / Vite React app because a client-side single-page app sends crawlers an empty HTML shell. With Astro, all content, metadata and JSON-LD are in the server HTML, with no JavaScript framework at runtime.
- The site can be hosted on any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages).
- The prompt asked for implementation inside Lovable. No Lovable project was linked, and the repository was the working location. If the owner wants Lovable, it can be built from this content, but it would need prerendering to keep these SEO properties.

**SEO**
- Every page has a unique title, meta description, self-referencing canonical, a single H1, Open Graph/Twitter tags, `en-GB` language and breadcrumbs.
- Structured data is one JSON-LD `@graph` per page:
  - one `Locksmith` business entity (`#business`) with `areaServed` and 24/7 opening hours, no address, ratings or prices;
  - `WebSite` and `WebPage`;
  - `BreadcrumbList`;
  - `Service` on service, region and town pages (`provider` → `#business`);
  - `FAQPage` where FAQs are visible on the page (no rich results are promised);
  - `Article` on guides.
- `sitemap-index.xml` and `sitemap-0.xml` list the 45 indexable URLs with lastmod. The 404 page is excluded.
- `robots.txt` allows all crawlers, including search and AI retrieval crawlers. Permissions for model-training crawlers were **not** changed.
- The 404 page is `noindex`, and the preview server returns HTTP 404 for unknown URLs.

**Conversion**
- Phone CTAs appear in the top bar, header, hero, page headers, form, CTA band and footer.
- A sticky mobile bar shows Call and WhatsApp buttons.
- WhatsApp messages are pre-filled with the service or town.
- Quote form:
  - Fields: name, phone, postcode and service (preselected on service pages), plus urgency, property type, door type and details.
  - Includes validation with accessible error states, a honeypot field and double-submit protection.
  - Records the source page and town.
- **Form delivery:** if `PUBLIC_FORM_ENDPOINT` is set (Formspree, Basin, a serverless function, etc.), the form POSTs JSON to it. If not, it hands the enquiry to WhatsApp or email pre-filled, so no data is stored by the site. **No endpoint is configured yet. Submissions to a real inbox have not been tested.**

**Analytics.** Phone, WhatsApp and email clicks and form attempts/successes are pushed to `dataLayer` with no personal data. **No GA4/GTM is installed.** The cookie policy states that no cookies are set. If analytics is added, a consent banner is needed (PECR).

**Performance (lab observations only)**
- No JavaScript bundles: two small inline scripts for the menu and form.
- Inline CSS and system fonts, so no web-font requests. No images above the fold.
- Homepage HTML is about 56 KB uncompressed.
- Lighthouse and Core Web Vitals were **not measured**. There is no real-user data before launch.

**Accessibility (targeting WCAG 2.2 AA; not formally audited)**
- Skip link and semantic headings.
- Labelled form fields and `aria-invalid` errors with a live status region.
- Visible focus rings, 48px or larger touch targets, a keyboard and Escape-closable menu, a reduced-motion rule, and `<details>` FAQs.

## 9. Testing performed (Phases 45–46)

| Test | Result |
|---|---|
| `npm run build` | Pass: 46 pages built (45 indexable + 404) |
| `npm run check` (custom QA over `dist/`) | **Pass**: unique titles and descriptions, 1 H1 per page, canonicals correct, every indexable page in the sitemap and no orphan sitemap URLs, all JSON-LD parses, no broken internal links, all tel/WhatsApp links correct, no £ prices outside the cost guide |
| Playwright, desktop 1366px | Pass: home, service and town pages render; header fits |
| Playwright, iPhone 13 | Pass: no horizontal overflow, menu opens and `aria-expanded` toggles, sticky call bar visible |
| Form, empty submit | Pass: 4 required fields flagged |
| Form, valid submit (no endpoint) | Pass: WhatsApp/email hand-off shown with a correct pre-filled message (postcode upper-cased) |
| Unknown URL | Pass: HTTP 404 (preview server) |
| Console errors | None, other than the deliberate 404 request |
| Rich Results Test / Schema validator | **Not run**: requires the live URL |
| Real form delivery, WhatsApp on landline, email inbox | **Not tested**: manual verification needed |
| Lighthouse / CWV | **Not run** |
| No lint step | The project has no linter configured. Type checking happens during the Astro build |

The four deliverable files in `docs/` are generated from the built HTML on every `npm run build`:
- `complete-indexable-urls.txt` (45)
- `priority-indexing-urls.txt`
- `seo-metadata-register.csv`
- `service-location-matrix.csv`

## 10. Launch checklist and manual actions

**Blockers before launch**
1. Confirm the 24/7 hours, the 8 services, the 18 towns and the "how we work" claims (section 1).
2. Confirm WhatsApp Business is active on 020 8798 2063 and the mailbox exists.
3. Add the legal entity name (and address if required) to the privacy policy and terms, and have them reviewed.
4. Choose a form backend and set `PUBLIC_FORM_ENDPOINT`. Then test a real submission end to end.
5. Choose hosting and deploy:
   - build command `npm run build`, output folder `dist/`;
   - point the domain;
   - force HTTPS and 301 redirect `www.emergency24hourlocksmiths.co.uk` → `https://emergency24hourlocksmiths.co.uk/` (see `netlify.toml`);
   - make sure the host keeps trailing slashes and serves `404.html`.
6. Production deployment needs the owner's authorisation. Nothing has been deployed.

**Trust signals that would add the most value (add only if genuine)**
- MLA membership, Which? Trusted Trader, Checkatrade, Kent "Trading Standards Checked" or Buy With Confidence.
- Insurance details, years trading, the owner's photo and biography.
- Real job photos and verified reviews. Embed Google reviews; do not add review schema.

**Google Business Profile**
- Create or verify a service-area profile (category: Locksmith) with the same name, phone and website as the site, the hours, and the service areas.
- Never create separate profiles for each town or a fake address.
- Add the profile URL to `business.sameAs`.

### Google Search Console steps
1. Add a **Domain property** for `emergency24hourlocksmiths.co.uk` and verify it with the DNS TXT record at the domain registrar.
2. Go to Sitemaps and submit `https://emergency24hourlocksmiths.co.uk/sitemap-index.xml`.
3. Use URL Inspection on each URL in `priority-indexing-urls.txt`. Start with the homepage, emergency, lock change, uPVC and London/Croydon/Bromley, then "Request indexing" (there is a daily quota, so spread it over several days).
4. Check Pages (indexing) weekly. Investigate "Crawled – currently not indexed" and "Duplicate without user-selected canonical".
5. Do **not** use the Indexing API. It is only for job postings and livestreams. Indexing is not instant or guaranteed.
6. Also add the site to Bing Webmaster Tools (import from GSC). This feeds Bing and Copilot.

## 11. 30 / 60 / 90-day roadmap

- **Days 1–30:**
  - GSC and Bing verification, sitemap submission and indexing checks.
  - Confirm real form, phone and WhatsApp delivery.
  - Align the Google Business Profile with the site.
  - Start asking every customer for a genuine Google review.
  - Fix any crawl issues.
- **Days 31–60:**
  - Use GSC queries to find pages with high impressions and low click-through, then improve their titles and descriptions.
  - Add FAQs drawn from real customer calls.
  - Add confirmed specialist services (car keys, boarding up, safes) as their own pages.
  - Add trust badges once obtained.
  - Consider adding town pages from the "mentioned in text" list where coverage is confirmed.
- **Days 61–90:**
  - Build service × town pages **only** where GSC shows real demand (e.g. "upvc door lock repair croydon" impressions) and there is unique content to add, such as real job examples.
  - Review the calls and enquiries each page generates. GA4 needs a consent banner first.
  - Refresh guides, add seasonal content (e.g. holiday home security), and check visibility in AI answers by hand.

No automated monitoring is set up.

## 12. Self-verification

| # | Question | Answer |
|---|---|---|
| 1 | All confirmed services identified? | Only "locksmiths" was supplied. 8 standard services are published pending confirmation, and 10 opportunities are listed but not built |
| 2 | Competitors researched? | Yes, 12+ local, regional and national (section 3) |
| 3 | Genuine keyword research? | Partly. Live SERP and directory research was done. No volume tools, so priorities are estimated, not measured |
| 4 | Long-tail opportunities? | Yes, built into FAQs, headings and guides |
| 5 | Locations assessed? | Yes: 4 regions, 18 towns, and 21 further mentioned areas |
| 6 | Each cluster assigned a URL? | Yes (section 6 and the register) |
| 7 | No cannibalisation? | Yes. Homepage and emergency page were separated, and guides link to service pages |
| 8 | Town pages differentiated? | Yes: unique intro, property notes, considerations and FAQs for each |
| 9 | Advertised services genuine? | **Pending owner confirmation** |
| 10 | Claims accurate? | No invented credentials, prices, times or reviews. The 24/7 and process claims need confirming |
| 11 | Metadata on all pages? | Yes (automated check) |
| 12 | Mobile optimised? | Yes (tested on iPhone 13 emulation) |
| 13 | Internal linking? | Yes. No orphan pages; services ↔ towns ↔ regions ↔ guides |
| 14 | Structured data accurate? | Matches visible content and parses. External validation is pending the live URL |
| 15 | Sitemap complete? | Yes: 45/45 indexable URLs |
| 16 | Canonicals correct? | Yes (automated check) |
| 17 | Forms functional? | Validation and fallback tested. **Backend delivery awaiting configuration** |
| 18 | Tel/WhatsApp links correct? | Format verified. WhatsApp on the landline is unverified |
| 19 | Crawlable by search crawlers? | Yes: static HTML, robots allows all |
| 20 | Structured for AI search? | Yes: direct-answer blocks, FAQs, a consistent business entity, plain HTML |
| 21 | Genuine trust signals? | Only process transparency for now. Real badges and reviews are needed |
| 22 | No duplicate pages? | Yes |
| 23 | Performance addressed? | Yes (minimal JS/CSS, no web fonts). Not measured with Lighthouse |
| 24 | Build and functional tests run? | Yes (section 9) |
| 25 | URL list generated? | Yes |
| 26 | Priority list generated? | Yes |
| 27 | Manual actions documented? | Yes (section 10) |
| 28 | Roadmap? | Yes (section 11) |
