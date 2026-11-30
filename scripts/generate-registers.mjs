// Reads the built site (dist/) and writes the launch deliverables into docs/.
import fs from 'node:fs';
import path from 'node:path';
const SITE = 'https://www.emergency24hourlocksmiths.co.uk';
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
fs.writeFileSync(path.join(out, 'seo-metadata-register.csv'),
  ['URL,Page type,Primary keyword,Secondary keywords,Target town/region,H1,Meta title,Meta description,Canonical URL,Indexability,Implementation status']
    .concat(prio.map((r) => [r.url, r.type, r.primary, r.secondary.join('; '), r.town, r.h1, r.title, r.desc, r.canonical, r.robots.includes('noindex') ? 'noindex' : 'index', 'Built – awaiting production deploy'].map(csv).join(',')))
    .join('\n') + '\n');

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
console.log(`registers: ${indexable.length} indexable URLs written to docs/`);
