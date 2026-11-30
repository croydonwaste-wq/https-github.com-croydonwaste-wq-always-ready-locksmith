/**
 * Detailed enquiry options for the quote form. Every option belongs to a category so the
 * form can show only the follow-up questions that matter, and so emails can be triaged.
 * Category keys match service slugs in services.ts (plus "other").
 */
export interface EnquiryGroup { cat: string; label: string; options: string[] }

export const enquiryGroups: EnquiryGroup[] = [
  {
    cat: 'emergency-locksmith', label: 'Emergency – locked out / urgent',
    options: [
      'Locked out of my house',
      'Locked out of my flat',
      'Locked out of business premises',
      'Key snapped in the lock',
      'Key stuck in the lock / won’t turn',
      'Lock jammed – door won’t open',
      'Door won’t lock – can’t leave the property secure',
      'Lost or stolen keys – need to secure the property',
    ],
  },
  {
    cat: 'lock-change', label: 'Lock change / replacement',
    options: [
      'Lock change – just moved house',
      'Lock change – keys lost or stolen',
      'Lock change – tenant or lodger moved out',
      'Lock change – change in household / relationship',
      'Euro cylinder replacement (uPVC / composite door)',
      'Mortice deadlock replacement (timber door)',
      'Nightlatch / Yale-type lock replacement',
      'Keyed-alike locks – one key for several doors',
    ],
  },
  {
    cat: 'upvc-door-locks', label: 'uPVC & composite doors',
    options: [
      'uPVC door won’t lock',
      'uPVC door handle floppy or loose',
      'uPVC door stuck locked – won’t open',
      'Multipoint lock mechanism replacement',
      'Gearbox replacement',
      'Door has dropped / needs adjusting',
      'Composite door lock repair',
      'Patio or French door lock',
    ],
  },
  {
    cat: 'lock-repair', label: 'Lock repair',
    options: [
      'Stiff or sticking lock',
      'Broken key removal',
      'Mortice / deadlock repair',
      'Door handle or lever repair',
      'Latch not catching – door won’t stay shut',
    ],
  },
  {
    cat: 'lock-upgrades', label: 'Security upgrades',
    options: [
      'Anti-snap cylinder upgrade',
      'British Standard (BS3621) lock – insurance requirement',
      'Security check of all external doors',
    ],
  },
  {
    cat: 'burglary-repairs', label: 'After a break-in',
    options: [
      'Break-in – door forced / lock damaged',
      'Attempted break-in – lock damaged',
      'Keys stolen in a burglary',
    ],
  },
  {
    cat: 'commercial-locksmith', label: 'Business / commercial',
    options: [
      'Business lockout',
      'Office or shop lock change – staff left / keys missing',
      'Shopfront or aluminium door lock',
      'Communal entrance door (block of flats)',
      'Fire door lock',
      'Multiple doors or multiple sites',
    ],
  },
  {
    cat: 'landlord-locksmith', label: 'Landlords & letting agents',
    options: [
      'Lock change between tenancies',
      'Tenant locked out',
      'Lock repair reported by a tenant',
      'Several properties / portfolio',
    ],
  },
  { cat: 'other', label: 'Something else', options: ['Other / not sure – I’ll describe it'] },
];

export const propertyTypes = [
  'House', 'Flat – ground floor', 'Flat – upper floor', 'Flat with a communal entrance door',
  'HMO / shared house', 'Shop / retail', 'Office', 'Restaurant / pub / café', 'Warehouse / industrial unit', 'Other',
];
export const customerRoles = [
  'Homeowner', 'Tenant', 'Landlord', 'Letting / managing agent', 'Business owner or manager', 'Facilities manager', 'Other',
];
export const doorTypes = ['Not sure', 'uPVC', 'Composite', 'Timber / wooden', 'Aluminium / shopfront', 'Fire door', 'Patio / French door', 'Garage door'];
export const lockTypes = ['Not sure', 'Euro cylinder (keyhole in the handle plate)', 'Mortice deadlock (key in the door edge)', 'Nightlatch / Yale-type', 'Multipoint lock (lift handle to lock)', 'Smart / electronic lock'];
export const keySituations = ['Keys locked inside', 'Keys lost', 'Keys stolen', 'Key snapped', 'I have the keys – lock is faulty', 'Not applicable'];
export const urgencies = ['Emergency – I need someone now', 'Today', 'Within the next 2–3 days', 'This week', 'Flexible / planning ahead'];
export const timeWindows = ['Any time', 'Morning (8am–12pm)', 'Afternoon (12pm–5pm)', 'Evening (5pm–10pm)', 'Overnight (10pm–8am)'];
export const doorCounts = ['1', '2', '3', '4', '5 or more'];
export const insuranceOptions = ['Not sure', 'No requirement', 'Yes – British Standard (BS3621) locks required', 'Yes – anti-snap (TS 007 3-star) cylinders required'];
export const contactMethods = ['Phone call', 'WhatsApp', 'Text message', 'Email'];
export const sources = ['Google search', 'Google Maps', 'AI assistant (ChatGPT, Gemini, Copilot etc.)', 'Bing', 'Recommendation', 'Returning customer', 'Social media', 'Other'];

/** Which follow-up fields appear for which categories (others always show). */
export const conditional: Record<string, string[]> = {
  lockout: ['emergency-locksmith', 'commercial-locksmith', 'landlord-locksmith'],
  keys: ['emergency-locksmith', 'burglary-repairs', 'lock-change', 'landlord-locksmith'],
  lock: ['lock-change', 'upvc-door-locks', 'lock-repair', 'lock-upgrades', 'burglary-repairs', 'emergency-locksmith', 'commercial-locksmith', 'landlord-locksmith', 'other'],
  doors: ['lock-change', 'lock-upgrades', 'commercial-locksmith', 'landlord-locksmith', 'burglary-repairs'],
  insurance: ['lock-upgrades', 'burglary-repairs', 'lock-change'],
  crime: ['burglary-repairs'],
  sites: ['commercial-locksmith', 'landlord-locksmith'],
};
