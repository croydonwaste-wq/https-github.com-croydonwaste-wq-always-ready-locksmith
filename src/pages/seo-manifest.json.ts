// Build-time manifest consumed by scripts/generate-registers.mjs, then removed from dist.
import { publishedServices, services, unconfirmedServiceOpportunities } from '../data/services';
import { regions, towns, townUrl, regionUrl } from '../data/locations';
import { guides } from '../data/guides';

export function GET() {
  const pages: Record<string, { type: string; primary: string; secondary: string[]; town: string; priority: number }> = {
    '/': { type: 'Homepage', primary: '24 hour locksmith', secondary: ['locksmith near me', 'locksmith london', 'emergency 24 hour locksmiths'], town: '', priority: 0 },
    '/services/': { type: 'Service hub', primary: 'locksmith services', secondary: [], town: '', priority: 6 },
    '/areas-covered/': { type: 'Areas hub', primary: 'locksmith areas covered', secondary: [], town: '', priority: 6 },
    '/guides/': { type: 'Guides hub', primary: 'locksmith advice', secondary: [], town: '', priority: 7 },
    '/faq/': { type: 'FAQ', primary: 'locksmith faq', secondary: [], town: '', priority: 6 },
    '/about/': { type: 'About', primary: 'emergency 24 hour locksmiths', secondary: [], town: '', priority: 6 },
    '/contact/': { type: 'Contact / quote', primary: 'contact locksmith', secondary: ['locksmith quote'], town: '', priority: 6 },
    '/privacy-policy/': { type: 'Legal', primary: '', secondary: [], town: '', priority: 9 },
    '/cookie-policy/': { type: 'Legal', primary: '', secondary: [], town: '', priority: 9 },
    '/terms/': { type: 'Legal', primary: '', secondary: [], town: '', priority: 9 },
  };
  for (const s of publishedServices) {
    const commercial = ['commercial-locksmith', 'landlord-locksmith'].includes(s.slug);
    pages[`/services/${s.slug}/`] = { type: commercial ? 'Commercial / customer-type service' : 'Core service', primary: s.primaryKeyword, secondary: s.secondaryKeywords, town: '', priority: (commercial ? 5 : 2) + (5 - s.priority) / 10 };
  }
  for (const r of regions) pages[regionUrl(r)] = { type: 'Regional hub', primary: `locksmith ${r.name.toLowerCase()}`, secondary: [`emergency locksmith ${r.name.toLowerCase()}`, `24 hour locksmith ${r.name.toLowerCase()}`], town: r.name, priority: r.slug === 'london' ? 3 : 3.9 };
  for (const t of towns.filter((t) => t.published)) {
    const n = t.name.toLowerCase();
    pages[townUrl(t)] = { type: 'Town page', primary: `locksmith ${n}`, secondary: [`emergency locksmith ${n}`, `24 hour locksmith ${n}`, `locksmith near me ${n}`, `lock change ${n}`], town: t.name, priority: (t.region === 'london' ? 3.2 : 4) + (5 - t.priority) / 10 };
  }
  for (const g of guides) pages[`/guides/${g.slug}/`] = { type: 'Guide', primary: g.primaryKeyword, secondary: [], town: '', priority: 7 };
  return new Response(JSON.stringify({
    pages,
    services: services.map((s) => ({ name: s.name, slug: s.slug, priority: s.priority, published: s.published })),
    unconfirmed: unconfirmedServiceOpportunities,
    regions: regions.map((r) => ({ name: r.name, slug: r.slug })),
    towns: towns.map((t) => ({ name: t.name, slug: t.slug, region: t.region, priority: t.priority, published: t.published, url: townUrl(t) })),
  }));
}
