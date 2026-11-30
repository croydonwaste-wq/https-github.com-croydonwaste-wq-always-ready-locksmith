// Automated SEO + link QA over dist/. Exits non-zero on failures.
import fs from 'node:fs';
import path from 'node:path';
const SITE = 'https://emergency24hourlocksmiths.co.uk';
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })('dist');
const fails = [], warns = [];
const titles = new Map(), descs = new Map();
const routes = new Set(files.map((f) => '/' + path.relative('dist', f).replace(/index\.html$/, '').replace(/\\/g, '/')));
const sitemap = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
const smUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
let indexable = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const route = '/' + path.relative('dist', f).replace(/index\.html$/, '').replace(/\\/g, '/');
  if (route === '/404.html') { if (!html.includes('noindex')) fails.push('404 not noindex'); continue; }
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const c = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  const noindex = html.includes('content="noindex');
  if (!t) fails.push(`${route}: missing title`); else { if (titles.has(t)) fails.push(`${route}: duplicate title with ${titles.get(t)}`); titles.set(t, route); if (t.length > 65) warns.push(`${route}: title ${t.length} chars`); }
  if (!d) fails.push(`${route}: missing description`); else { if (descs.has(d)) fails.push(`${route}: duplicate description`); descs.set(d, route); if (d.length > 170) warns.push(`${route}: description ${d.length} chars`); }
  if (c !== SITE + route) fails.push(`${route}: canonical ${c}`);
  if (h1s !== 1) fails.push(`${route}: ${h1s} h1 tags`);
  if (!noindex) { indexable++; if (!smUrls.has(SITE + route)) fails.push(`${route}: not in sitemap`); }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { fails.push(`${route}: invalid JSON-LD`); } }
  for (const m of html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/href="([^"]+)"/g)) {
    const h = m[1];
    if (h.startsWith('/') && !h.startsWith('//')) {
      const p = h.split('#')[0];
      if (!/\.(svg|png|xml|txt|css|js)$/.test(p) && !routes.has(p)) fails.push(`${route}: broken link ${h}`);
    }
    if (h.startsWith('tel:') && h !== 'tel:+442087982063' && h !== 'tel:999') fails.push(`${route}: bad tel ${h}`);
    if (h.startsWith('https://wa.me/') && !h.startsWith('https://wa.me/442087982063')) fails.push(`${route}: bad whatsapp ${h}`);
  }
  if (/£\s?\d/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')) && !route.startsWith('/guides/locksmith-cost')) warns.push(`${route}: contains a £ price`);
}
for (const u of smUrls) { const r = u.replace(SITE, ''); if (!routes.has(r)) fails.push(`sitemap URL without page: ${u}`); }
console.log(`Checked ${files.length} HTML files, ${indexable} indexable, ${smUrls.size} sitemap URLs.`);
warns.forEach((w) => console.log('WARN', w));
fails.forEach((x) => console.log('FAIL', x));
console.log(fails.length ? `${fails.length} failure(s)` : 'All checks passed');
process.exit(fails.length ? 1 : 0);
