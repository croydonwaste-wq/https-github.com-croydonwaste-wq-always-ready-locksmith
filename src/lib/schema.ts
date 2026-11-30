import { business } from '../data/business';
import { publishedTowns, regions } from '../data/locations';
import type { FAQ } from '../data/services';

const BIZ_ID = `${business.url}/#business`;
const SITE_ID = `${business.url}/#website`;

/** The one primary business entity — referenced by @id everywhere else. */
export function businessSchema() {
  const areaServed = [
    ...regions.map((r) => ({ '@type': 'AdministrativeArea', name: r.name })),
    ...publishedTowns.map((t) => ({ '@type': 'City', name: t.name })),
  ];
  const s: Record<string, unknown> = {
    '@type': 'Locksmith',
    '@id': BIZ_ID,
    name: business.name,
    url: `${business.url}/`,
    logo: `${business.url}/logo.png`,
    image: `${business.url}/og-image.png`,
    telephone: business.phoneE164,
    email: business.email,
    description: business.description,
    areaServed,
  };
  if (business.open24x7) {
    s.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    };
  }
  if (business.sameAs.length) s.sameAs = business.sameAs;
  return s;
}

export function websiteSchema() {
  return { '@type': 'WebSite', '@id': SITE_ID, url: `${business.url}/`, name: business.name, publisher: { '@id': BIZ_ID }, inLanguage: 'en-GB' };
}

export function webPageSchema(url: string, name: string, description: string) {
  return { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description, isPartOf: { '@id': SITE_ID }, about: { '@id': BIZ_ID }, inLanguage: 'en-GB' };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function serviceSchema(name: string, description: string, url: string, area?: string) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    provider: { '@id': BIZ_ID },
    areaServed: area ? { '@type': 'Place', name: area } : regions.map((r) => ({ '@type': 'AdministrativeArea', name: r.name })),
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function articleSchema(url: string, headline: string, description: string, date: string) {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline,
    description,
    url,
    datePublished: date,
    dateModified: date,
    author: { '@id': BIZ_ID },
    publisher: { '@id': BIZ_ID },
    inLanguage: 'en-GB',
  };
}
