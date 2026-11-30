/**
 * Single source of truth for the business entity (NAP + identity).
 * Every page, schema block and CTA reads from here so details stay consistent.
 *
 * VERIFICATION STATUS (see docs/research-and-build-report.md):
 *  - name, domain, phone, WhatsApp, email: CONFIRMED (supplied by owner)
 *  - 24/7 availability: implied by the trading name — REQUIRES OWNER CONFIRMATION
 *  - address: NOT SUPPLIED — site is built as a service-area business (no address shown)
 *  - accreditations / insurance / years trading / reviews: NOT SUPPLIED — none are claimed
 */
export const business = {
  name: 'Emergency 24 Hour Locksmiths',
  legalName: '', // TODO: confirm registered company name / sole trader name
  domain: 'emergency24hourlocksmiths.co.uk',
  url: 'https://emergency24hourlocksmiths.co.uk', // primary host (www 301-redirects here)
  phoneDisplay: '020 8798 2063',
  phoneE164: '+442087982063',
  whatsappNumber: '442087982063', // wa.me format; WhatsApp Business must be active on this landline
  email: 'hello@emergency24hourlocksmiths.co.uk',
  open24x7: true,
  primaryArea: 'London',
  regions: ['London', 'Surrey', 'Sussex', 'Kent'],
  description:
    'Emergency 24 Hour Locksmiths is a mobile locksmith service for homes, landlords and businesses across London, Surrey, Sussex and Kent, covering lockouts, lock changes, lock repairs, uPVC door locks, lock upgrades and burglary repairs.',
  // Add verified profile URLs here (Google Business Profile, Facebook, Checkatrade, etc.)
  sameAs: [] as string[],
} as const;

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email}`;
export const waHref = (text = 'Hello, I need a locksmith.') =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
