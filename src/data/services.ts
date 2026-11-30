/**
 * Core locksmith services. These are the standard services offered by UK mobile
 * locksmiths. The owner supplied "locksmiths" only, so EACH service below must be
 * confirmed before launch (see docs/service-location-matrix.csv). Set `published:false`
 * to remove a service from the site, navigation and sitemap in one place.
 *
 * No prices, response times or guarantees are stated anywhere — none were supplied.
 */
export interface FAQ { q: string; a: string }
export interface Service {
  slug: string;
  name: string;            // short name used in cards / nav
  h1: string;
  title: string;           // meta title
  description: string;     // meta description
  primaryKeyword: string;
  secondaryKeywords: string[];
  priority: 1 | 2 | 3 | 4 | 5;
  published: boolean;
  icon: string;            // key into components/Icon.astro
  summary: string;         // card summary
  intro: string[];         // opening paragraphs (direct answer first)
  includes: string[];
  whenNeeded: string[];
  domesticCommercial: string;
  costFactors: string[];
  limitations?: string;
  faqs: FAQ[];
  related: string[];
  guide?: string;          // related guide slug
}

export const services: Service[] = [
  {
    slug: 'emergency-locksmith',
    name: 'Emergency Locksmith',
    h1: 'Emergency Locksmith – 24 Hour Lockout Help',
    title: 'Emergency Locksmith | Lockouts, Lost Keys & Jammed Locks',
    description:
      'Locked out, lost your keys or lock jammed? Call our 24 hour emergency locksmiths across London, Surrey, Sussex and Kent on 020 8798 2063.',
    primaryKeyword: 'emergency locksmith',
    secondaryKeywords: ['emergency locksmith near me', 'locked out of house', 'lockout service', 'urgent locksmith', 'locksmith open now', 'out of hours locksmith'],
    priority: 5,
    published: true,
    icon: 'alarm',
    summary: 'Locked out, keys lost or stolen, or a lock that has failed shut. Call day or night.',
    intro: [
      'An emergency locksmith gets you back into your home or business when you are locked out, and makes the door secure again when a lock has failed, a key has snapped or keys have been lost or stolen. Call 020 8798 2063 at any hour and tell us where you are and what has happened.',
      'Wherever possible a locksmith will try non-destructive entry first – opening the lock without damaging the door or frame. If the lock has to be drilled or replaced, you should be told why and what it will cost before the work goes ahead.',
    ],
    includes: [
      'Non-destructive entry where the lock and door allow it',
      'Opening doors after a key has snapped in the lock',
      'Freeing locks that have jammed or seized',
      'Replacing the lock or cylinder if it cannot be reused',
      'Securing the property when keys are lost or stolen',
      'Emergency attendance for homes, flats, landlords and businesses',
    ],
    whenNeeded: [
      'You are locked out and your keys are inside',
      'Your keys have been lost or stolen and someone may have your address',
      'A key has snapped or will not turn in the lock',
      'The lock or handle has failed and the door will not open or will not lock',
      'You have had a break-in and the door cannot be secured',
      'A tenant or staff member has left without returning keys',
    ],
    domesticCommercial:
      'We attend homes and flats as well as shops, offices and other commercial premises. For a business, tell us if there is an alarm, shutters or a key-holder policy we should know about so the visit can be planned properly.',
    costFactors: [
      'The time of day or night and the day of the week',
      'Travel distance to your address',
      'The type of lock (euro cylinder, mortice deadlock, multipoint, nightlatch)',
      'Whether entry can be made without damage or the lock must be replaced',
      'The specification of any replacement lock you choose',
    ],
    limitations:
      'If you are locked out of a property, you may be asked for reasonable proof that you live there or are authorised to access it before entry is made, or for the work to be confirmed by someone who can be verified.',
    faqs: [
      { q: 'Do you offer a 24 hour emergency locksmith service?', a: 'Yes – our phone line is for emergency locksmith work at any time of day or night, including weekends. Call 020 8798 2063 and tell us your postcode and the problem.' },
      { q: 'Will you have to break my lock to get me in?', a: 'Not always. Many lockouts can be opened without damage. Some locks, such as high-security anti-snap cylinders, are designed to resist this, and drilling or replacement may be the only option. You should be told before any destructive work is done.' },
      { q: 'How much does an emergency locksmith cost?', a: 'It depends on the time, your location, the lock type and whether a new lock is needed. Ask for the full price – call-out, labour and parts – before work starts. See our locksmith cost guide for what affects the price.' },
      { q: 'What information should I have ready when I call?', a: 'Your full address and postcode, the type of door (uPVC, timber, composite, aluminium), what kind of lock it is if you know, and what has happened – locked out, key snapped, lock jammed or a break-in.' },
      { q: 'Do I need proof that I live at the property?', a: 'You may be asked for it. Responsible locksmiths check that the person asking for entry is entitled to it. ID with the address, a tenancy agreement, or confirmation from a landlord or neighbour can help.' },
    ],
    related: ['lock-change', 'upvc-door-locks', 'burglary-repairs', 'lock-repair'],
    guide: 'locked-out-of-house',
  },
  {
    slug: 'lock-change',
    name: 'Lock Change',
    h1: 'Lock Change & Lock Replacement',
    title: 'Lock Change & Lock Replacement | Emergency 24 Hour Locksmiths',
    description:
      'Moved house, lost keys or had a tenant leave? We change and replace door locks for homes, landlords and businesses in London and the South East. Call 020 8798 2063.',
    primaryKeyword: 'lock change',
    secondaryKeywords: ['change locks', 'lock replacement', 'replace door lock', 'locksmith to change locks', 'change locks after moving house', 'euro cylinder replacement'],
    priority: 5,
    published: true,
    icon: 'key',
    summary: 'New keys and new locks after moving home, losing keys or a change of tenant.',
    intro: [
      'A lock change replaces the lock or the cylinder in your door so that old keys no longer work. It is the quickest way to take back control of who can get in – after moving house, losing keys, a relationship ending, a tenant leaving or a member of staff departing.',
      'On many modern doors only the cylinder needs to be replaced, which is often quicker and less expensive than replacing the whole lock body. On timber doors with a mortice lock, the full lock is usually replaced with a like-for-like or upgraded unit.',
    ],
    includes: [
      'Euro cylinder replacement on uPVC, composite and aluminium doors',
      'Mortice deadlock and sashlock replacement on timber doors',
      'Nightlatch (rim lock) replacement',
      'Upgrading to anti-snap cylinders or British Standard locks where suitable',
      'Keyed-alike options so one key works several doors',
      'Lock changes between tenancies for landlords and letting agents',
    ],
    whenNeeded: [
      'You have just moved into a new home and do not know who has keys',
      'Keys have been lost or stolen',
      'A tenant, lodger or employee has left',
      'Your lock is old, worn or difficult to use',
      'Your insurer requires a particular standard of lock',
      'After a burglary or attempted break-in',
    ],
    domesticCommercial:
      'We change locks in houses and flats, and on shop, office and communal entrance doors. Landlords and managing agents can arrange changes between tenancies – tell us how many doors and properties are involved.',
    costFactors: [
      'Whether a cylinder or the whole lock needs replacing',
      'The security grade of the replacement (standard, anti-snap, British Standard)',
      'The number of doors and whether you want them keyed alike',
      'The number of keys required',
      'Time of the visit (scheduled or emergency)',
    ],
    faqs: [
      { q: 'Should I change the locks when I move house?', a: 'It is widely recommended. You cannot know how many keys were cut by previous owners, tenants, builders or neighbours. Changing the cylinder or lock means only the keys you are given will work.' },
      { q: 'Do I need to replace the whole lock or just the cylinder?', a: 'On most uPVC and composite doors only the euro cylinder needs to change. Timber doors with mortice locks usually need the lock body replaced. A locksmith can confirm which applies to your door.' },
      { q: 'Can all my doors use the same key?', a: 'Often, yes. Cylinders can be supplied keyed alike so one key operates the front, back and side doors, provided the doors use compatible lock types.' },
      { q: 'Can a landlord change the locks between tenants?', a: 'Yes, and many landlords do so as standard. Tell us the number of properties and doors, and whether keys need to be left with a letting agent.' },
    ],
    related: ['lock-upgrades', 'upvc-door-locks', 'landlord-locksmith', 'emergency-locksmith'],
    guide: 'changing-locks-after-moving-house',
  },
  {
    slug: 'upvc-door-locks',
    name: 'uPVC Door Lock Repairs',
    h1: 'uPVC Door Lock Repairs & Multipoint Locks',
    title: 'uPVC Door Lock Repair & Multipoint Lock Replacement',
    description:
      'uPVC door won’t lock, handle floppy or key won’t turn? We repair and replace uPVC multipoint locks, gearboxes and cylinders. Call 020 8798 2063.',
    primaryKeyword: 'upvc door lock repair',
    secondaryKeywords: ['upvc door won\'t lock', 'multipoint lock replacement', 'upvc door handle repair', 'composite door lock repair', 'upvc door mechanism', 'gearbox replacement'],
    priority: 5,
    published: true,
    icon: 'door',
    summary: 'Multipoint mechanisms, gearboxes, handles and cylinders on uPVC and composite doors.',
    intro: [
      'Most uPVC and composite doors use a multipoint lock: lifting the handle throws hooks, rollers or bolts into the frame at several points, and the key then locks them in place. When the handle will not lift, drops loose, or the key will not turn, the fault is usually in the gearbox, the mechanism, the cylinder or the door alignment.',
      'Many uPVC faults can be fixed by replacing a single part – the centre gearbox, a handle set or the cylinder – or by adjusting the hinges and keeps so the door closes squarely. Where a mechanism is obsolete or badly worn, a replacement multipoint lock can be fitted.',
    ],
    includes: [
      'Diagnosing why a uPVC or composite door will not lock or open',
      'Centre gearbox replacement',
      'Full multipoint mechanism replacement',
      'Handle and lever set replacement',
      'Euro cylinder replacement and upgrades to anti-snap cylinders',
      'Hinge and keep adjustment for doors that have dropped',
      'Opening uPVC doors that are stuck locked',
    ],
    whenNeeded: [
      'The handle will not lift to engage the locks',
      'The handle is floppy or springs back loosely',
      'The key turns but the door does not lock – or will not turn at all',
      'The door has to be slammed or lifted to close',
      'The door is stuck shut and will not open',
      'You want to upgrade the cylinder to an anti-snap type',
    ],
    domesticCommercial:
      'uPVC and composite doors are common on houses, flats and some small commercial premises. Aluminium shopfront doors use different lock types – tell us the door material when you call so the right parts can be brought.',
    costFactors: [
      'Which part has failed (cylinder, gearbox, handle or full mechanism)',
      'Whether the part is a common size or needs sourcing',
      'Whether the door also needs adjusting',
      'Whether the door is stuck locked and must be opened first',
      'Time of the visit (scheduled or emergency)',
    ],
    limitations:
      'Some older or unbranded mechanisms are no longer made. In those cases a compatible replacement or a full mechanism change may be needed rather than a like-for-like part.',
    faqs: [
      { q: 'Why won’t my uPVC door lock?', a: 'The most common causes are a door that has dropped out of alignment, a worn or broken gearbox, a failing cylinder, or a broken handle spring. Try lifting the handle while gently pushing or pulling the door – if it then locks, alignment is the likely cause.' },
      { q: 'Can a uPVC door mechanism be repaired instead of replaced?', a: 'Often only the gearbox or cylinder needs changing, which is usually cheaper than a full mechanism. A locksmith will measure the existing lock to find a matching part.' },
      { q: 'My uPVC door is stuck locked – can you open it?', a: 'Yes, in most cases. Opening a door with a failed mechanism takes care to avoid damaging the frame. The failed part is then replaced so the door works properly.' },
      { q: 'What is an anti-snap cylinder?', a: 'A euro cylinder designed to resist “lock snapping”, a common burglary method. Look for cylinders tested to TS 007 3-star or SS312 Diamond. See our anti-snap lock guide for details.' },
    ],
    related: ['lock-upgrades', 'lock-repair', 'lock-change', 'emergency-locksmith'],
    guide: 'bs3621-and-anti-snap-locks',
  },
  {
    slug: 'lock-repair',
    name: 'Lock Repair',
    h1: 'Lock Repair – Sticking, Stiff & Broken Locks',
    title: 'Lock Repair | Stiff, Sticking & Broken Door Locks Fixed',
    description:
      'Stiff key, sticking latch or broken lock? Our locksmiths repair door locks and handles for homes and businesses across London, Surrey, Sussex and Kent.',
    primaryKeyword: 'lock repair',
    secondaryKeywords: ['door lock repair', 'stiff lock', 'key stuck in lock', 'broken key extraction', 'door lock not working', 'mortice lock repair'],
    priority: 4,
    published: true,
    icon: 'wrench',
    summary: 'Stiff keys, broken keys, sticking latches and locks that will not engage.',
    intro: [
      'Lock repair covers faults that stop a lock working smoothly – a key that is stiff or will not turn, a latch that sticks, a deadbolt that will not throw, or part of a key broken off inside the cylinder. Catching these early often avoids a lockout later.',
      'Some faults are fixed by cleaning, lubricating with a lock-appropriate product or adjusting the strike plate. Worn or damaged parts are replaced, and where a lock is past repair a replacement is the safer option.',
    ],
    includes: [
      'Broken key extraction',
      'Freeing stiff or seized locks',
      'Strike plate and keep adjustment',
      'Mortice lock and nightlatch repairs',
      'Door handle and lever repairs',
      'Advice on whether to repair or replace',
    ],
    whenNeeded: [
      'The key is stiff or only turns with force',
      'A key has broken inside the lock',
      'The latch sticks or the door will not stay closed',
      'The deadbolt will not fully throw into the frame',
      'The handle is loose or has stopped returning',
    ],
    domesticCommercial:
      'We repair locks on house and flat doors, internal doors and commercial doors. Heavily used commercial doors often wear faster, so regular checks can prevent failures during trading hours.',
    costFactors: [
      'The fault and how long the repair takes',
      'Whether parts are needed',
      'Whether the lock is repaired or replaced',
      'Time of the visit (scheduled or emergency)',
    ],
    faqs: [
      { q: 'What should I do if my key is stiff in the lock?', a: 'Avoid forcing it, as that can snap the key. A stiff key is often a sign of a worn key, a worn cylinder or a misaligned door. Get it looked at before it fails completely.' },
      { q: 'Can you remove a broken key from a lock?', a: 'Usually, yes. Broken keys can often be extracted with specialist tools without replacing the lock, although a damaged cylinder may need changing.' },
      { q: 'Should I use oil on a sticking lock?', a: 'Avoid general-purpose oils, which can attract dirt. Use a lubricant made for locks, or ask a locksmith to service the lock.' },
    ],
    related: ['lock-change', 'upvc-door-locks', 'emergency-locksmith'],
  },
  {
    slug: 'lock-upgrades',
    name: 'Lock Upgrades & Anti-Snap Locks',
    h1: 'Lock Upgrades – Anti-Snap & British Standard Locks',
    title: 'Anti-Snap Locks & British Standard Lock Upgrades',
    description:
      'Upgrade to anti-snap cylinders and British Standard BS3621 locks to improve home security and meet insurance requirements. Call 020 8798 2063.',
    primaryKeyword: 'anti snap locks',
    secondaryKeywords: ['bs3621 locks', 'british standard locks', 'insurance approved locks', 'home security upgrade', 'ts007 3 star cylinder', 'door security'],
    priority: 4,
    published: true,
    icon: 'shield',
    summary: 'Anti-snap cylinders, British Standard locks and practical security advice.',
    intro: [
      'A lock upgrade replaces standard locks with higher-security products designed to resist common burglary methods. For uPVC and composite doors that usually means an anti-snap euro cylinder; for timber doors it usually means a British Standard (BS3621) mortice deadlock.',
      'Many home insurance policies specify a minimum standard of lock on external doors. Check your policy wording and tell us what it requires – we can fit locks to match.',
    ],
    includes: [
      'Anti-snap euro cylinder fitting (TS 007 3-star / SS312 Diamond rated options)',
      'BS3621 five-lever mortice deadlock fitting on timber doors',
      'British Standard nightlatch fitting',
      'Door security assessment and practical recommendations',
      'Keyed-alike upgrades across multiple doors',
    ],
    whenNeeded: [
      'Your uPVC door has a standard (non-anti-snap) cylinder',
      'Your insurer requires British Standard locks',
      'You have moved into an older property',
      'There have been burglaries in your street',
      'After an attempted break-in',
    ],
    domesticCommercial:
      'Upgrades are suitable for houses, flats and commercial premises. Businesses may have specific requirements from insurers – share these with us before the visit.',
    costFactors: [
      'The products chosen (cylinder rating, lock type)',
      'Number of doors',
      'Whether doors need adapting to accept a new lock',
      'Keyed-alike requirements',
    ],
    faqs: [
      { q: 'What is lock snapping?', a: 'Lock snapping is a burglary method that targets weak euro cylinders on uPVC and composite doors, breaking the cylinder to operate the lock. Anti-snap cylinders are designed to resist it.' },
      { q: 'What does BS3621 mean?', a: 'BS3621 is the British Standard for thief-resistant locks that can be locked and unlocked with a key from both sides. Many insurers reference it for timber external doors.' },
      { q: 'Do I need British Standard locks for my insurance?', a: 'Many policies require them on final exit doors, but requirements vary. Check your policy wording or ask your insurer, then let us know what is required.' },
    ],
    related: ['lock-change', 'upvc-door-locks', 'burglary-repairs'],
    guide: 'bs3621-and-anti-snap-locks',
  },
  {
    slug: 'burglary-repairs',
    name: 'Burglary Repairs',
    h1: 'Burglary Repairs – Securing Your Property After a Break-In',
    title: 'Burglary Repairs & Lock Replacement After a Break-In',
    description:
      'Had a break-in? Our locksmiths replace damaged locks and help make doors secure again after a burglary across London and the South East. Call 020 8798 2063.',
    primaryKeyword: 'burglary repairs',
    secondaryKeywords: ['locksmith after break in', 'burglary lock repair', 'secure door after burglary', 'break in repairs', 'damaged lock replacement'],
    priority: 4,
    published: true,
    icon: 'home',
    summary: 'Replacing damaged locks and making doors secure after a break-in.',
    intro: [
      'After a burglary or attempted break-in, the priority is making the property secure again. A locksmith replaces damaged or forced locks, cylinders and handles, and advises on upgrades so the same weakness cannot be used again.',
      'If you have been burgled, call the police first on 999 if the intruder may still be there, or 101 otherwise, and get a crime reference number – your insurer will usually ask for it. Then call us to secure the door.',
    ],
    includes: [
      'Replacing forced, snapped or damaged locks and cylinders',
      'Replacing damaged handles and lock mechanisms',
      'Upgrading to anti-snap or British Standard locks',
      'Advice on further security improvements',
    ],
    whenNeeded: [
      'A door has been forced and will not lock',
      'A cylinder has been snapped or drilled',
      'Keys were stolen in the break-in',
      'After an attempted break-in that damaged a lock',
    ],
    domesticCommercial:
      'We help homeowners, tenants, landlords and businesses after break-ins. For commercial premises, let us know if there is shutter, alarm or glazing damage too, as that may need other specialists.',
    costFactors: [
      'The extent of damage to the lock and door',
      'The replacement locks chosen',
      'Time of the visit (often out of hours)',
    ],
    limitations:
      'Badly damaged doors, frames or glazing may need a joiner, glazier or door fitter. We will tell you if a door cannot be made fully secure with lock work alone.',
    faqs: [
      { q: 'What should I do first after a burglary?', a: 'Make sure you are safe and call the police – 999 if it is happening now, or 101 to report it afterwards. Get a crime reference number, avoid touching anything the burglar may have handled, then arrange for the property to be secured.' },
      { q: 'Will my insurance cover the locksmith?', a: 'It depends on your policy. Keep receipts and your crime reference number and speak to your insurer. Be wary of anyone who says the cost will definitely be covered.' },
      { q: 'Should I change the locks if my keys were stolen?', a: 'Yes. If keys were taken along with something showing your address, the locks should be changed as soon as possible.' },
    ],
    related: ['emergency-locksmith', 'lock-upgrades', 'lock-change'],
  },
  {
    slug: 'commercial-locksmith',
    name: 'Commercial Locksmith',
    h1: 'Commercial Locksmith for Offices, Shops & Businesses',
    title: 'Commercial Locksmith | Offices, Shops & Business Premises',
    description:
      'Commercial locksmiths for shops, offices and managed buildings across London, Surrey, Sussex and Kent. Emergency and scheduled work. Call 020 8798 2063.',
    primaryKeyword: 'commercial locksmith',
    secondaryKeywords: ['business locksmith', 'office locksmith', 'shop locksmith', 'commercial lock change', 'shop front lock repair', 'emergency commercial locksmith'],
    priority: 4,
    published: true,
    icon: 'building',
    summary: 'Lockouts, lock changes and repairs for shops, offices and managed buildings.',
    intro: [
      'A commercial locksmith keeps business premises secure and trading: opening premises when keys are lost, changing locks when staff leave, repairing doors that will not lock at closing time, and upgrading security on shop fronts, offices and communal doors.',
      'We work with business owners, office managers, facilities teams and managing agents. Tell us about your premises, the doors involved and any access requirements so work can be planned around your opening hours.',
    ],
    includes: [
      'Emergency lockouts and lock failures at business premises',
      'Lock changes when staff leave or keys go missing',
      'Shopfront and aluminium door lock repairs',
      'Communal entrance door locks for flats and managed buildings',
      'Lock upgrades to meet insurer requirements',
      'Multi-door and multi-site lock changes',
    ],
    whenNeeded: [
      'You cannot open the premises at the start of the day',
      'The door will not lock at closing time',
      'A key-holder has left the business',
      'Keys have been lost or stolen',
      'Your insurer has asked for higher-security locks',
    ],
    domesticCommercial:
      'This page is for business customers. For homes, see our emergency locksmith and lock change pages; for rental properties, see our landlord locksmith page.',
    costFactors: [
      'Door type (aluminium shopfront, timber, uPVC, fire door)',
      'Number of doors and sites',
      'Lock specification required',
      'Whether work is out of hours to avoid disrupting trade',
    ],
    limitations:
      'Electronic access control, CCTV and roller shutter motor repairs are specialist trades. Ask us first, and we will tell you whether this is something we can help with.',
    faqs: [
      { q: 'Can you work outside our opening hours?', a: 'Yes – out-of-hours visits can be arranged so that lock work does not disrupt trading. Tell us your preferred times when you get in touch.' },
      { q: 'Do you work for managing agents and facilities teams?', a: 'Yes. Send details of the property, doors and access arrangements, and who should receive the invoice and keys.' },
      { q: 'Can you change all our locks after an employee leaves?', a: 'Yes. Cylinders can be changed across several doors, and supplied keyed alike so authorised staff carry fewer keys.' },
    ],
    related: ['lock-change', 'lock-upgrades', 'emergency-locksmith', 'landlord-locksmith'],
  },
  {
    slug: 'landlord-locksmith',
    name: 'Landlord & Letting Agent Locksmith',
    h1: 'Locksmith for Landlords & Letting Agents',
    title: 'Landlord Locksmith | Lock Changes Between Tenancies',
    description:
      'Lock changes between tenancies, lockouts and lock repairs for landlords, letting agents and property managers across London and the South East. Call 020 8798 2063.',
    primaryKeyword: 'landlord locksmith',
    secondaryKeywords: ['letting agent locksmith', 'change locks between tenants', 'property management locksmith', 'tenant lockout', 'hmo locks'],
    priority: 3,
    published: true,
    icon: 'clipboard',
    summary: 'Lock changes between tenancies and repairs for rental properties.',
    intro: [
      'Landlords, letting agents and property managers need locks changed between tenancies, tenants let back in when they are locked out, and faults repaired before they become security problems. We can work directly with you or with your tenants on your instructions.',
      'For houses in multiple occupation (HMOs), communal doors and room doors may have specific requirements – check your local authority licence conditions and fire safety guidance, and tell us what is needed.',
    ],
    includes: [
      'Lock changes between tenancies',
      'Tenant lockouts on your instruction',
      'Lock repairs reported by tenants',
      'Communal entrance door locks',
      'Keyed-alike and suited key arrangements',
      'Keys left with your agent or office',
    ],
    whenNeeded: [
      'A tenancy has ended and keys may have been copied',
      'A tenant has lost their keys',
      'A tenant reports a lock fault',
      'You are preparing a property for a new tenancy',
    ],
    domesticCommercial:
      'This service is for landlords, letting agents, block managers and housing providers. Tell us how many properties you manage and where they are.',
    costFactors: [
      'Number of doors and properties',
      'Lock type and security grade',
      'Whether keys need delivering to an agent',
      'Scheduled or emergency visit',
    ],
    faqs: [
      { q: 'Can you liaise directly with my tenants?', a: 'Yes, if you authorise it. Give us the tenant’s contact details and confirm who is paying and who should receive the keys.' },
      { q: 'Who pays if a tenant locks themselves out?', a: 'That depends on your tenancy agreement. We will confirm with whoever is instructing the work who is responsible for payment before attending.' },
      { q: 'Can you change locks on several properties?', a: 'Yes. Send us the list of addresses and doors and we can plan the visits.' },
    ],
    related: ['lock-change', 'commercial-locksmith', 'emergency-locksmith'],
  },
];

export const publishedServices = services.filter((s) => s.published);
export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Services that are researched opportunities but NOT published until confirmed. */
export const unconfirmedServiceOpportunities = [
  { name: 'Auto locksmith / car key replacement', priority: 4 },
  { name: 'Safe opening and safe installation', priority: 3 },
  { name: 'Window lock repair and fitting', priority: 3 },
  { name: 'Key cutting (mobile)', priority: 2 },
  { name: 'Master key systems', priority: 3 },
  { name: 'Access control / door entry systems', priority: 3 },
  { name: 'Emergency boarding up', priority: 4 },
  { name: 'Door fitting / door replacement', priority: 3 },
  { name: 'Smart lock installation', priority: 2 },
  { name: 'Garage door locks', priority: 2 },
];
