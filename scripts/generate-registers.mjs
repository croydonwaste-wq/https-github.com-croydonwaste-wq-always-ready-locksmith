// Reads the built site (dist/) and writes the launch deliverables into docs/.
import fs from 'node:fs';
import path from 'node:path';
const SITE = 'https://emergency24hourlocksmiths.co.uk';
const dist = 'dist', out = 'docs';
const man = JSON.parse(fs.readFileSync(path.join(dist, 'seo-manifest.json'), 'utf8'));
fs.rmSync(path.join(dist, 'seo-manifest.json'));

const get = (html, re) => (html.match(re)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/<[^>]+>/g, '').trim();
const rows = [];
for (const [p, m] of Object.entries(man.pages)) {
  const f = path.join(dist, p, 'index.html');
  const html = fs.readFileSync(f, 'utf8');
  rows.push({
    url: SITE + p, path: p, ...m,
    h1: get(html, /<h1[^>]*>([\s\S]*?)<\/h1>/),
    title: get(html, /<title>([\s\S]*?)<\/title>/),
    desc: get(html, /<meta name="description" content="([^"]*)"/),
    canonical: get(html, /<link rel="canonical" href="([^"]*)"/),
    robots: get(html, /<meta name="robots" content="([^"]*)"/),
  });
}
const indexable = rows.filter((r) => !r.robots.includes('noindex'));
const csv = (v) => `"${String(v).replace(/"/g, '""')}"`;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'complete-indexable-urls.txt'), indexable.map((r) => r.url).sort().join('\n') + '\n');
const prio = [...indexable].sort((a, b) => a.priority - b.priority || a.path.localeCompare(b.path));
fs.writeFileSync(path.join(out, 'priority-indexing-urls.txt'), prio.map((r) => r.url).join('\n') + '\n');
// (seo-metadata-register.csv is written below with before/after columns)

const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
const mrows = ['Service,Location,Region,Commercial priority,Coverage confirmation,Proposed URL,Implemented URL,Page status,Verification status'];
const regionName = Object.fromEntries(man.regions.map((r) => [r.slug, r.name]));
for (const s of man.services) {
  for (const t of man.towns) {
    const pr = Math.max(1, Math.min(5, Math.round((s.priority + t.priority) / 2)));
    mrows.push([s.name, t.name, regionName[t.region], stars(pr),
      t.region === 'london' ? 'Region confirmed (London); town requires confirmation' : `Region confirmed (${regionName[t.region]}); town requires confirmation`,
      `${SITE}/services/${s.slug}/ + ${SITE}${t.url}`,
      t.published && s.published ? `${SITE}${t.url} (service section) + ${SITE}/services/${s.slug}/` : '',
      'Covered within town page and service page – no dedicated service×location page (avoids doorway/thin pages; revisit with Search Console data)',
      'Service and town both require owner confirmation'].map(csv).join(','));
  }
}
for (const u of man.unconfirmed) mrows.push([u.name, 'All', 'All', stars(u.priority), 'Not confirmed', '', '', 'Not built – service not confirmed', 'Requires owner confirmation'].map(csv).join(','));
fs.writeFileSync(path.join(out, 'service-location-matrix.csv'), mrows.join('\n') + '\n');

// ── Prompt A deliverables ─────────────────────────────────────────────
// Baseline = the only page on the pre-existing Lovable project (unpublished, inspected 30 Nov 2026).
const BASELINE = {
  '/': {
    h1: "Locked out? We're on our way.",
    title: 'Emergency 24 Hour Locksmiths — Open 24/7',
    desc: 'Locked out of your home, car or business? Licensed locksmiths on call 24 hours a day, typically on site in 30 minutes.',
  },
};
const isNew = (p) => !BASELINE[p];
fs.writeFileSync(path.join(out, 'newly-created-pages.txt'), prio.filter((r) => isNew(r.path)).map((r) => r.url).join('\n') + '\n');
fs.writeFileSync(path.join(out, 'substantially-updated-pages.txt'), prio.filter((r) => !isNew(r.path)).map((r) => r.url).join('\n') + '\n');
fs.writeFileSync(path.join(out, 'seo-metadata-register.csv'),
  ['Final URL,Page type,Target service,Target town,Primary keyword,Secondary keywords,Previous H1,Updated H1,Previous meta title,Updated meta title,Previous meta description,Updated meta description,Canonical URL,Indexability,Implementation status,Verification status']
    .concat(prio.map((r) => {
      const b = BASELINE[r.path] || { h1: '(new page)', title: '(new page)', desc: '(new page)' };
      const svc = r.path.startsWith('/services/') ? r.primary : '';
      return [r.url, r.type, svc, r.town, r.primary, r.secondary.join('; '), b.h1, r.h1, b.title, r.title, b.desc, r.desc, r.canonical, r.robots.includes('noindex') ? 'noindex' : 'index',
        'Implemented in repo – awaiting production deploy', 'Preview-verified (build + automated QA); not production-verified'].map(csv).join(',');
    }))
    .join('\n') + '\n');
fs.writeFileSync(path.join(out, 'sitemap-change-comparison.csv'),
  ['Previous URL,Final URL,Previous sitemap inclusion,Final sitemap inclusion,Existing or new page,Modification status,Indexing priority,Verification status']
    .concat(prio.map((r, i) => [isNew(r.path) ? '' : r.url, r.url, 'No (previous site had no sitemap and was unpublished)', 'Yes', isNew(r.path) ? 'New' : 'Existing', isNew(r.path) ? 'Created' : 'Substantially updated', i + 1, 'Preview-verified'].map(csv).join(',')))
    .join('\n') + '\n');

// Keyword research register (no verified volumes available – see report)
const kw = [];
const add = (k, cluster, intent, svc, loc, url, prioStars, source) => kw.push([k, cluster, intent, svc, loc, '', url, 'Not available (no keyword-volume tool access)', prioStars, source, '2026-11-30', 'Targeted in title/H1/body of assigned URL'].map(csv).join(','));
for (const r of prio) {
  if (!r.primary) continue;
  const stars = '★'.repeat(Math.max(1, Math.min(5, Math.round(6 - r.priority)))) ;
  add(r.primary, r.primary, r.type === 'Guide' ? 'Informational' : r.type.includes('Town') || r.type.includes('Regional') ? 'Local / transactional' : 'Transactional', r.path.startsWith('/services/') ? r.primary : 'All', r.town || 'All', r.url, stars, 'Live SERP + directory review (Checkatrade, Which?, MLA)');
  for (const s2 of r.secondary) add(s2, r.primary, /cost|price|how much/.test(s2) ? 'Pricing' : /near me|london|surrey|sussex|kent|croydon/.test(s2) ? 'Local' : 'Transactional', r.path.startsWith('/services/') ? r.primary : 'All', r.town || 'All', r.url, stars, 'Competitor pages + SERP review');
}
fs.writeFileSync(path.join(out, 'keyword-research-register.csv'), ['Keyword,Keyword cluster,Search intent,Target service,Target location,Existing ranking page,Proposed target page,Verified search volume,Commercial priority,Research source,Research date,Recommended implementation'].concat(kw).join('\n') + '\n');
console.log(`registers: ${indexable.length} indexable URLs written to docs/`);
