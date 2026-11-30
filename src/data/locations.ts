/**
 * Geographic data. The owner confirmed coverage of London, Surrey, Sussex and Kent.
 * Individual towns below are the highest-priority population/commercial centres within
 * those regions — each must be confirmed as operationally practical before launch
 * (see docs/service-location-matrix.csv). Set `published:false` to remove a town.
 *
 * Local facts are limited to well-established, verifiable geography (postcode districts,
 * neighbouring areas, general housing character). No local offices, staff, completed
 * jobs or reviews are claimed.
 */
import type { FAQ } from './services';

export interface Region {
  slug: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  propertyNotes: string;
  otherAreas: string[]; // further areas mentioned in text only (no pages)
  faqs: FAQ[];
}

export interface Town {
  slug: string;
  name: string;
  region: string; // region slug
  published: boolean;
  priority: 1 | 2 | 3 | 4 | 5;
  postcodes: string[];
  areas: string[];
  nearby: string[]; // town slugs
  title: string;
  description: string;
  intro: string;
  propertyNotes: string;
  considerations: string[];
  faqs: FAQ[];
}

export const regions: Region[] = [
  {
    slug: 'london',
    name: 'London',
    h1: 'Locksmith London – 24 Hour Emergency Locksmiths',
    title: 'Locksmith London | 24 Hour Emergency Locksmiths',
    description:
      'Emergency and 24 hour locksmiths across London for lockouts, lock changes, uPVC door repairs and burglary repairs. Homes, landlords and businesses. Call 020 8798 2063.',
    intro: [
      'London is our primary operating area. We provide emergency lockout help, lock changes, lock repairs, uPVC door lock repairs, lock upgrades and burglary repairs for homes, flats, landlords and businesses.',
      'Call 020 8798 2063 with your postcode and the problem. If your area is not listed below, call anyway – the list shows our main areas, not every street we cover.',
    ],
    propertyNotes:
      'London’s housing ranges from Victorian and Edwardian terraces – many converted into flats with shared front doors – to interwar semis in the outer boroughs, mansion blocks and modern apartment developments. That means a wide mix of locks: mortice deadlocks and nightlatches on period timber doors, euro cylinders and multipoint mechanisms on uPVC and composite doors, and communal entrance locks on blocks of flats.',
    otherAreas: ['Lambeth', 'Southwark', 'Wandsworth', 'Merton', 'Richmond upon Thames', 'Greenwich', 'Bexley'],
    faqs: [
      { q: 'Which parts of London do you cover?', a: 'London is our primary area. Our main London area pages are listed on this page – if your area is not listed, call 020 8798 2063 to check.' },
      { q: 'Can you help with communal doors in blocks of flats?', a: 'Yes, but communal doors are usually the responsibility of the freeholder or managing agent, so their permission is normally needed before locks are changed.' },
    ],
  },
  {
    slug: 'surrey',
    name: 'Surrey',
    h1: 'Locksmith Surrey – Emergency & 24 Hour Locksmiths',
    title: 'Locksmith Surrey | Emergency & 24 Hour Locksmiths',
    description:
      'Locksmiths covering Surrey including Guildford, Woking, Epsom and Reigate. Lockouts, lock changes, uPVC lock repairs and lock upgrades. Call 020 8798 2063.',
    intro: [
      'We cover Surrey for emergency lockouts, lock changes, lock repairs, uPVC door locks, lock upgrades and burglary repairs, for homeowners, tenants, landlords and businesses.',
      'Our main Surrey area pages are below. If your town or village is not listed, call 020 8798 2063 to check coverage before you book.',
    ],
    propertyNotes:
      'Surrey combines busy commuter towns with large detached homes, village cottages and rural properties. Larger homes often have several external doors, patio and French doors, and outbuildings – worth considering when upgrading security or changing locks keyed alike.',
    otherAreas: ['Leatherhead', 'Dorking', 'Weybridge', 'Camberley', 'Farnham', 'Staines-upon-Thames', 'Caterham'],
    faqs: [
      { q: 'Do you cover rural parts of Surrey?', a: 'Coverage of rural villages depends on location and time. Call 020 8798 2063 with your postcode to check.' },
      { q: 'Can you match my insurer’s lock requirements?', a: 'Yes. Check your policy for the required lock standard (often BS3621 on timber external doors) and tell us when you call.' },
    ],
  },
  {
    slug: 'sussex',
    name: 'Sussex',
    h1: 'Locksmith Sussex – Emergency & 24 Hour Locksmiths',
    title: 'Locksmith Sussex | Emergency & 24 Hour Locksmiths',
    description:
      'Locksmiths covering West and East Sussex including Crawley, Brighton & Hove, Horsham and East Grinstead. Lockouts, lock changes and repairs. Call 020 8798 2063.',
    intro: [
      'We cover parts of West Sussex and East Sussex for emergency lockouts, lock changes, lock repairs, uPVC door locks, lock upgrades and burglary repairs.',
      'Our main Sussex area pages are below. Sussex is a large area, so please call 020 8798 2063 with your postcode to confirm we can reach you.',
    ],
    propertyNotes:
      'Sussex property ranges from post-war new-town estates and modern developments to Regency and Victorian seafront buildings, many divided into flats, and older cottages in market towns and villages.',
    otherAreas: ['Haywards Heath', 'Burgess Hill', 'Worthing', 'Lewes'],
    faqs: [
      { q: 'Do you cover all of Sussex?', a: 'Our main Sussex areas are listed on this page. For anywhere else, call 020 8798 2063 with your postcode to check.' },
      { q: 'Can you help near Gatwick Airport?', a: 'Our Crawley page covers the area around Gatwick, including the Manor Royal business district. Call to check your exact location.' },
    ],
  },
  {
    slug: 'kent',
    name: 'Kent',
    h1: 'Locksmith Kent – Emergency & 24 Hour Locksmiths',
    title: 'Locksmith Kent | Emergency & 24 Hour Locksmiths',
    description:
      'Locksmiths covering Kent including Maidstone, Sevenoaks, Tunbridge Wells and Dartford. Lockouts, lock changes, uPVC repairs and burglary repairs. Call 020 8798 2063.',
    intro: [
      'We cover west and mid Kent for emergency lockouts, lock changes, lock repairs, uPVC door locks, lock upgrades and burglary repairs, for homes and businesses.',
      'Our main Kent area pages are below. Please call 020 8798 2063 with your postcode to confirm coverage elsewhere in Kent.',
    ],
    propertyNotes:
      'Kent has a broad mix of homes: period properties in historic towns, large detached houses in the Weald and around Sevenoaks, and extensive new-build estates, particularly in the north of the county around Dartford and Ebbsfleet.',
    otherAreas: ['Tonbridge', 'Swanley', 'Gravesend', 'Medway'],
    faqs: [
      { q: 'Which parts of Kent do you cover?', a: 'Our main Kent areas are listed on this page. Call 020 8798 2063 with your postcode to check other locations.' },
      { q: 'Do you work on new-build homes?', a: 'Yes. New-build homes commonly use uPVC or composite doors with multipoint locks and euro cylinders, which we repair, replace and upgrade.' },
    ],
  },
];

export const towns: Town[] = [
  // ───────────── LONDON ─────────────
  {
    slug: 'croydon', name: 'Croydon', region: 'london', published: true, priority: 5,
    postcodes: ['CR0', 'CR2', 'CR5', 'CR7', 'CR8'],
    areas: ['Central Croydon', 'South Croydon', 'Addiscombe', 'Shirley', 'Selsdon', 'Thornton Heath', 'Norbury', 'Purley', 'Coulsdon', 'New Addington'],
    nearby: ['bromley', 'sutton', 'wimbledon', 'reigate-redhill'],
    title: 'Locksmith Croydon | 24 Hour Emergency Locksmith',
    description: 'Locked out in Croydon? Emergency locksmiths for lockouts, lock changes and uPVC door repairs across CR0, CR2, CR7 and beyond. Call 020 8798 2063.',
    intro: 'Croydon is one of the busiest parts of our London coverage, from the flats and offices around East and West Croydon to the family homes of Shirley, Selsdon, Purley and Coulsdon. We help residents, landlords and businesses with lockouts, lock changes, lock repairs and security upgrades.',
    propertyNotes: 'Housing in the borough is very varied. Thornton Heath and Norbury have many Victorian and Edwardian terraces, some converted into flats with shared entrance doors. Shirley, Selsdon and Purley have a large number of interwar semis and detached homes, and central Croydon has seen extensive new apartment development alongside its office and retail core.',
    considerations: [
      'Purpose-built and converted flats often have a communal entrance door managed by a freeholder or agent – permission may be needed to change that lock.',
      'Many 1930s homes still have original timber doors with older mortice locks that may not meet current British Standard requirements.',
      'Shops and offices in the town centre may need lock work outside trading hours.',
    ],
    faqs: [
      { q: 'Do you cover all of Croydon?', a: 'We cover the Croydon area including CR0, CR2, CR5, CR7 and CR8 postcodes. Call 020 8798 2063 with your postcode to confirm.' },
      { q: 'Can you change the locks on my Croydon flat?', a: 'Yes, we can change your flat’s front door lock. If you also need the communal entrance lock changed, check with your freeholder or managing agent first.' },
    ],
  },
  {
    slug: 'bromley', name: 'Bromley', region: 'london', published: true, priority: 5,
    postcodes: ['BR1', 'BR2', 'BR3', 'BR4', 'BR5', 'BR6', 'BR7'],
    areas: ['Bromley town centre', 'Beckenham', 'West Wickham', 'Hayes', 'Orpington', 'Petts Wood', 'Chislehurst', 'Bickley', 'Penge'],
    nearby: ['croydon', 'lewisham', 'sevenoaks', 'dartford'],
    title: 'Locksmith Bromley | Emergency & 24 Hour Locksmith',
    description: 'Emergency locksmiths in Bromley, Beckenham, Orpington and Chislehurst. Lockouts, lock changes, uPVC lock repairs and burglary repairs. Call 020 8798 2063.',
    intro: 'Bromley is London’s largest borough by area, stretching from Penge and Beckenham in the north-west to Orpington and the edge of Kent in the south-east. We help homeowners, tenants, landlords and local businesses across the borough with emergency lockouts, lock changes and security upgrades.',
    propertyNotes: 'The borough has a lot of larger family housing – Edwardian homes in Beckenham, interwar semis in Petts Wood, Hayes and Orpington, and substantial detached properties around Chislehurst and Bickley. Larger homes tend to have several external doors, so keyed-alike lock changes and whole-house security upgrades are common requests.',
    considerations: [
      'Detached homes often have side, back, patio and garage doors – consider upgrading them all, not only the front door.',
      'Older timber front doors may have mortice locks that pre-date the current BS3621 standard.',
      'The borough borders Kent, so some addresses in the south-east have Kent-style rural access considerations.',
    ],
    faqs: [
      { q: 'Do you cover Beckenham and Orpington?', a: 'Yes, Beckenham, Orpington and the wider Bromley borough are within our London coverage. Call with your postcode to confirm.' },
      { q: 'Can all my doors be changed to use one key?', a: 'Often, yes. Euro cylinders can be supplied keyed alike so one key works the front, back and side doors where the doors use compatible locks.' },
    ],
  },
  {
    slug: 'sutton', name: 'Sutton', region: 'london', published: true, priority: 4,
    postcodes: ['SM1', 'SM2', 'SM3', 'SM5', 'SM6'],
    areas: ['Sutton town centre', 'Cheam', 'Belmont', 'Carshalton', 'Wallington', 'Hackbridge', 'Worcester Park'],
    nearby: ['croydon', 'epsom', 'wimbledon', 'kingston-upon-thames'],
    title: 'Locksmith Sutton | Emergency Locksmith Cheam & Carshalton',
    description: 'Locksmiths in Sutton, Cheam, Carshalton and Wallington for lockouts, lock changes, lock repairs and anti-snap upgrades. Call 020 8798 2063.',
    intro: 'We cover the London Borough of Sutton, including Sutton town centre, Cheam, Carshalton, Wallington and Worcester Park. Whether you are locked out, need a lock changed after moving in or want to upgrade your uPVC door security, call us with your postcode.',
    propertyNotes: 'Much of the borough was built up between the wars, so 1920s and 1930s semis and terraces are very common, alongside Victorian housing near Carshalton and newer flats close to Sutton station and the high street. Many of these homes have had uPVC replacement doors fitted, which use euro cylinders that should be checked for anti-snap protection.',
    considerations: [
      'Replacement uPVC doors from earlier decades often have standard cylinders that are vulnerable to snapping.',
      'Flats near the town centre and station frequently have shared entrance doors.',
      'Sutton borders Surrey, so homes in Belmont and Cheam are close to our Epsom coverage.',
    ],
    faqs: [
      { q: 'Do you cover Carshalton and Wallington?', a: 'Yes – Carshalton (SM5) and Wallington (SM6) are part of our Sutton coverage.' },
      { q: 'How do I know if my uPVC door lock is anti-snap?', a: 'Anti-snap cylinders usually carry a TS 007 3-star or SS312 Diamond mark on the cylinder face. If yours has no marking, it is worth having it checked.' },
    ],
  },
  {
    slug: 'kingston-upon-thames', name: 'Kingston upon Thames', region: 'london', published: true, priority: 4,
    postcodes: ['KT1', 'KT2', 'KT3', 'KT5', 'KT6', 'KT9'],
    areas: ['Kingston town centre', 'Norbiton', 'Surbiton', 'Tolworth', 'New Malden', 'Coombe', 'Chessington'],
    nearby: ['wimbledon', 'sutton', 'epsom', 'woking'],
    title: 'Locksmith Kingston upon Thames | Surbiton & New Malden',
    description: 'Emergency locksmiths in Kingston upon Thames, Surbiton and New Malden. Lockouts, lock changes, landlord lock changes and repairs. Call 020 8798 2063.',
    intro: 'We cover Kingston upon Thames, Surbiton, New Malden, Tolworth and Chessington for emergency lockouts, lock changes, lock repairs and security upgrades. Students, tenants, landlords, homeowners and town-centre businesses can all call us on 020 8798 2063.',
    propertyNotes: 'Kingston has a large rental market linked to its university and town centre, with plenty of shared houses and flats. Surbiton has many Victorian and Edwardian homes and mansion-style conversions, while New Malden and Tolworth have a lot of interwar housing. Riverside and town-centre developments add modern apartment blocks to the mix.',
    considerations: [
      'Shared houses and student lets often need lock changes between tenancies – landlords can instruct us directly.',
      'Converted period flats often have older nightlatches on internal flat doors that may need upgrading.',
      'Town-centre shops may need work outside trading hours.',
    ],
    faqs: [
      { q: 'Do you change locks for student lets in Kingston?', a: 'Yes. Landlords and letting agents can arrange lock changes between tenancies – tell us how many doors are involved.' },
      { q: 'Do you cover Surbiton and New Malden?', a: 'Yes, Surbiton (KT5/KT6) and New Malden (KT3) are within our Kingston coverage.' },
    ],
  },
  {
    slug: 'wimbledon', name: 'Wimbledon', region: 'london', published: true, priority: 4,
    postcodes: ['SW19', 'SW20'],
    areas: ['Wimbledon town centre', 'Wimbledon Village', 'South Wimbledon', 'Raynes Park', 'Colliers Wood', 'Merton Park'],
    nearby: ['kingston-upon-thames', 'sutton', 'croydon', 'lewisham'],
    title: 'Locksmith Wimbledon | Emergency Locksmith SW19 & SW20',
    description: 'Emergency locksmiths in Wimbledon, Raynes Park and Colliers Wood (SW19, SW20). Lockouts, lock changes, period door locks and upgrades. Call 020 8798 2063.',
    intro: 'We cover Wimbledon and the surrounding SW19 and SW20 areas, including Wimbledon Village, Raynes Park, South Wimbledon and Colliers Wood. Call us for lockouts, lock changes, lock repairs and security upgrades for homes, flats and businesses.',
    propertyNotes: 'Wimbledon has a high proportion of Victorian and Edwardian homes, many with original or period-style timber front doors, as well as mansion blocks, converted flats and larger detached houses in and around the Village. Period timber doors typically use mortice deadlocks and nightlatches rather than multipoint locks.',
    considerations: [
      'Period timber doors usually need a BS3621 mortice deadlock to meet typical insurance wording.',
      'Mansion blocks and conversions often have communal doors controlled by a managing agent.',
      'Where a period door is being preserved, lock upgrades can usually be fitted without changing its appearance significantly.',
    ],
    faqs: [
      { q: 'Can you upgrade locks on an original Victorian front door?', a: 'Usually, yes. A British Standard mortice deadlock and a British Standard nightlatch can often be fitted to period timber doors, depending on the door’s thickness and condition.' },
      { q: 'Do you cover Raynes Park and Colliers Wood?', a: 'Yes, both are part of our Wimbledon coverage.' },
    ],
  },
  {
    slug: 'lewisham', name: 'Lewisham', region: 'london', published: true, priority: 4,
    postcodes: ['SE4', 'SE6', 'SE8', 'SE12', 'SE13', 'SE14', 'SE23', 'SE26'],
    areas: ['Lewisham', 'Catford', 'Brockley', 'Ladywell', 'Hither Green', 'Lee', 'Forest Hill', 'Sydenham', 'Deptford', 'New Cross'],
    nearby: ['bromley', 'croydon', 'dartford', 'wimbledon'],
    title: 'Locksmith Lewisham | Catford, Brockley & Forest Hill',
    description: 'Emergency locksmiths in Lewisham, Catford, Brockley, Forest Hill and Sydenham. Lockouts, flat door locks, lock changes and repairs. Call 020 8798 2063.',
    intro: 'We cover the London Borough of Lewisham, from Deptford and New Cross in the north to Catford, Forest Hill and Sydenham in the south. Call us for lockouts, lock changes, lock repairs and burglary repairs for homes, flats, landlords and businesses.',
    propertyNotes: 'Lewisham has a large number of Victorian houses converted into flats, particularly around Brockley, Ladywell and Forest Hill, along with council and housing association blocks and newer developments near Lewisham and Deptford stations. Converted flats usually have both a shared front door and an individual flat door, each with its own locks.',
    considerations: [
      'In converted houses, the shared front door and your flat door are usually separate responsibilities – check which one you are allowed to change.',
      'Housing association and council tenants may need landlord permission before changing locks.',
      'Flat entrance doors may be fire doors – replacement locks should be compatible with the door’s fire rating.',
    ],
    faqs: [
      { q: 'I rent from a housing association – can I change my locks?', a: 'Check your tenancy agreement first. Many social landlords require permission, and some will arrange the lock change themselves.' },
      { q: 'Do you cover Forest Hill and Sydenham?', a: 'Yes, Forest Hill (SE23) and Sydenham (SE26) are part of our Lewisham coverage.' },
    ],
  },

  // ───────────── SURREY ─────────────
  {
    slug: 'guildford', name: 'Guildford', region: 'surrey', published: true, priority: 4,
    postcodes: ['GU1', 'GU2', 'GU4'],
    areas: ['Guildford town centre', 'Merrow', 'Burpham', 'Stoughton', 'Onslow Village', 'Park Barn', 'Shalford', 'Bramley'],
    nearby: ['woking', 'epsom', 'reigate-redhill', 'horsham'],
    title: 'Locksmith Guildford | Emergency & 24 Hour Locksmith',
    description: 'Locksmiths in Guildford, Merrow, Burpham and surrounding villages. Lockouts, lock changes, student let lock changes and repairs. Call 020 8798 2063.',
    intro: 'We cover Guildford and nearby areas including Merrow, Burpham, Stoughton and Shalford, for emergency lockouts, lock changes, lock repairs and lock upgrades. Homeowners, tenants, landlords and town-centre businesses can call us on 020 8798 2063.',
    propertyNotes: 'Guildford is Surrey’s county town and home to the University of Surrey, so alongside family homes and village cottages there is a substantial private rental market. Historic properties near the High Street sit alongside post-war estates and modern developments on the edge of town.',
    considerations: [
      'Shared houses near the university are often re-let each year – a good point to change locks.',
      'Older cottages in surrounding villages may have unusual or older lock types.',
      'Rural addresses outside the town may need extra directions – please include your postcode.',
    ],
    faqs: [
      { q: 'Do you cover villages around Guildford?', a: 'We cover Guildford and nearby villages. Call 020 8798 2063 with your postcode to confirm your location.' },
      { q: 'Can landlords book lock changes in Guildford?', a: 'Yes. Tell us the address, the number of doors and where keys should be left.' },
    ],
  },
  {
    slug: 'woking', name: 'Woking', region: 'surrey', published: true, priority: 4,
    postcodes: ['GU21', 'GU22', 'KT14'],
    areas: ['Woking town centre', 'Horsell', 'Knaphill', 'St John’s', 'Goldsworth Park', 'Old Woking', 'Pyrford', 'Byfleet', 'West Byfleet'],
    nearby: ['guildford', 'kingston-upon-thames', 'epsom'],
    title: 'Locksmith Woking | Emergency Locksmith Byfleet & Knaphill',
    description: 'Emergency locksmiths in Woking, Horsell, Knaphill, Byfleet and West Byfleet. Lockouts, lock changes, uPVC door lock repairs. Call 020 8798 2063.',
    intro: 'We cover Woking and its surrounding villages, including Horsell, Knaphill, St John’s, Pyrford, Byfleet and West Byfleet. Call us for lockouts, lock changes, uPVC lock repairs and security upgrades.',
    propertyNotes: 'Woking is a major commuter town with a growing number of town-centre apartments, plus established residential areas such as Horsell and Pyrford, and estates such as Goldsworth Park with many uPVC-doored homes. Larger detached properties are common in the surrounding villages.',
    considerations: [
      'Estate homes built from the 1970s onwards commonly use uPVC multipoint doors – gearbox and cylinder faults are frequent call-outs.',
      'Town-centre apartment blocks may use access-controlled communal entrances managed by the building.',
      'Commuters locked out late in the evening can call at any time.',
    ],
    faqs: [
      { q: 'My uPVC door handle has gone floppy – can you fix it?', a: 'A floppy handle usually means a broken handle spring or a failed gearbox. Both can normally be replaced without changing the whole door.' },
      { q: 'Do you cover Byfleet and West Byfleet?', a: 'Yes, Byfleet and West Byfleet (KT14) are within our Woking coverage.' },
    ],
  },
  {
    slug: 'epsom', name: 'Epsom', region: 'surrey', published: true, priority: 3,
    postcodes: ['KT17', 'KT18', 'KT19'],
    areas: ['Epsom town centre', 'Ewell', 'Stoneleigh', 'West Ewell', 'Epsom Downs', 'Langley Vale'],
    nearby: ['sutton', 'kingston-upon-thames', 'reigate-redhill', 'guildford'],
    title: 'Locksmith Epsom | Emergency Locksmith Epsom & Ewell',
    description: 'Locksmiths in Epsom, Ewell and Stoneleigh for lockouts, lock changes, lock repairs and anti-snap lock upgrades. Call 020 8798 2063.',
    intro: 'We cover Epsom, Ewell, Stoneleigh and the surrounding area for emergency lockouts, lock changes, lock repairs and lock upgrades. Call 020 8798 2063 with your postcode.',
    propertyNotes: 'Epsom and Ewell is largely residential, with many interwar semis in Stoneleigh and Ewell, Victorian and older properties close to the town centre, and newer developments on former hospital sites to the west of Epsom.',
    considerations: [
      'Interwar homes often have rear and side doors that are overlooked when upgrading security.',
      'Newer developments typically use composite doors with multipoint locks and euro cylinders.',
      'Epsom borders Sutton, so we can also help in nearby Cheam and Belmont.',
    ],
    faqs: [
      { q: 'Do you cover Ewell and Stoneleigh?', a: 'Yes, both are within our Epsom coverage.' },
      { q: 'Should I upgrade my back door lock as well?', a: 'Back and side doors are often less visible from the street, so it is sensible to give them the same level of security as the front door.' },
    ],
  },
  {
    slug: 'reigate-redhill', name: 'Reigate & Redhill', region: 'surrey', published: true, priority: 3,
    postcodes: ['RH1', 'RH2'],
    areas: ['Reigate', 'Redhill', 'Merstham', 'Earlswood', 'South Park', 'Woodhatch', 'Salfords'],
    nearby: ['croydon', 'epsom', 'crawley', 'east-grinstead'],
    title: 'Locksmith Reigate & Redhill | Emergency Locksmith',
    description: 'Emergency locksmiths in Reigate, Redhill, Merstham and Earlswood. Lockouts, lock changes, uPVC repairs and burglary repairs. Call 020 8798 2063.',
    intro: 'We cover Reigate, Redhill and nearby areas including Merstham, Earlswood and Salfords for lockouts, lock changes, lock repairs, lock upgrades and burglary repairs.',
    propertyNotes: 'Reigate has many period homes around its historic town centre, while Redhill has a mix of Victorian terraces, post-war estates and newer flats close to the station. The area sits between the M25 and Gatwick, with commuters travelling to London and the airport.',
    considerations: [
      'Period homes in Reigate often have timber doors with mortice locks.',
      'Flats near Redhill station often have shared entrance doors.',
      'Homes towards Salfords are close to our Crawley coverage.',
    ],
    faqs: [
      { q: 'Do you cover Merstham and Earlswood?', a: 'Yes, both are within our Reigate and Redhill coverage.' },
      { q: 'Can you fit a lock that meets my insurance policy?', a: 'Yes. Check the lock standard stated in your policy and tell us – we will fit locks that match.' },
    ],
  },

  // ───────────── SUSSEX ─────────────
  {
    slug: 'crawley', name: 'Crawley', region: 'sussex', published: true, priority: 4,
    postcodes: ['RH10', 'RH11'],
    areas: ['Crawley town centre', 'Three Bridges', 'Pound Hill', 'Maidenbower', 'Furnace Green', 'Tilgate', 'Broadfield', 'Bewbush', 'Ifield', 'Manor Royal'],
    nearby: ['horsham', 'east-grinstead', 'reigate-redhill', 'brighton-hove'],
    title: 'Locksmith Crawley | Emergency Locksmith & Commercial',
    description: 'Emergency and commercial locksmiths in Crawley including Three Bridges, Pound Hill, Maidenbower and Manor Royal. Call 020 8798 2063.',
    intro: 'We cover Crawley and its neighbourhoods – from Three Bridges and Pound Hill to Broadfield, Bewbush and Ifield – as well as the Manor Royal business district. Call us for lockouts, lock changes, lock repairs, burglary repairs and commercial lock work.',
    propertyNotes: 'Crawley was developed as a post-war new town, so much of its housing is arranged in planned neighbourhoods built from the 1950s onwards, with later estates such as Maidenbower. Many homes have uPVC or composite replacement doors. Manor Royal is one of the largest business districts in the South East, and Gatwick Airport is on the town’s northern edge.',
    considerations: [
      'Many homes have uPVC doors with multipoint locks – cylinder upgrades are a sensible check.',
      'Businesses in Manor Royal can arrange lock work outside working hours.',
      'Shift workers linked to the airport may need help at unusual hours.',
    ],
    faqs: [
      { q: 'Do you provide commercial locksmith services in Manor Royal?', a: 'Yes. Tell us about your premises and doors and we can plan the work around your operating hours.' },
      { q: 'Do you cover Maidenbower and Pound Hill?', a: 'Yes, both are within our Crawley coverage.' },
    ],
  },
  {
    slug: 'brighton-hove', name: 'Brighton & Hove', region: 'sussex', published: true, priority: 4,
    postcodes: ['BN1', 'BN2', 'BN3', 'BN41'],
    areas: ['Brighton city centre', 'Kemptown', 'Hanover', 'Preston Park', 'Withdean', 'Moulsecoomb', 'Hove', 'Portslade', 'Rottingdean'],
    nearby: ['crawley', 'horsham', 'east-grinstead'],
    title: 'Locksmith Brighton & Hove | Emergency Locksmith',
    description: 'Locksmiths in Brighton and Hove for lockouts, flat door locks, landlord lock changes and lock repairs. Call 020 8798 2063 with your postcode.',
    intro: 'We cover Brighton and Hove, including Kemptown, Hanover, Preston Park and Portslade, for lockouts, lock changes, lock repairs and security upgrades. Please call 020 8798 2063 with your postcode to confirm availability.',
    propertyNotes: 'Brighton and Hove has a high proportion of Regency and Victorian buildings, many divided into flats, alongside a large private rental market linked to its two universities. Seafront and near-seafront properties are exposed to salt air, which can speed up corrosion of external locks and fittings.',
    considerations: [
      'Converted Regency and Victorian buildings usually have a shared street door plus individual flat doors.',
      'Salt air near the seafront can make external locks stiff – regular servicing helps.',
      'Student and shared houses are often re-let each summer, a common time for landlord lock changes.',
    ],
    faqs: [
      { q: 'Why does my front door lock keep getting stiff?', a: 'Near the coast, salt air can corrode lock parts. A lock service or a replacement with better-protected components can help.' },
      { q: 'Do you cover Hove and Portslade?', a: 'Yes, Hove and Portslade are within our Brighton and Hove coverage. Call to confirm your exact postcode.' },
    ],
  },
  {
    slug: 'horsham', name: 'Horsham', region: 'sussex', published: true, priority: 3,
    postcodes: ['RH12', 'RH13'],
    areas: ['Horsham town centre', 'Roffey', 'Holbrook', 'Broadbridge Heath', 'Southwater', 'Mannings Heath'],
    nearby: ['crawley', 'guildford', 'brighton-hove'],
    title: 'Locksmith Horsham | Emergency Locksmith West Sussex',
    description: 'Locksmiths in Horsham, Southwater, Broadbridge Heath and Roffey. Lockouts, lock changes, lock repairs and upgrades. Call 020 8798 2063.',
    intro: 'We cover Horsham and nearby areas including Roffey, Holbrook, Broadbridge Heath and Southwater for emergency lockouts, lock changes, lock repairs and lock upgrades.',
    propertyNotes: 'Horsham is a historic market town with period properties around the Causeway and Carfax, surrounded by more recent residential development in areas such as Broadbridge Heath and Southwater, where composite and uPVC doors are standard.',
    considerations: [
      'Period properties in the old town often have timber doors with traditional locks.',
      'Newer homes often have composite doors with multipoint locks.',
      'Village and rural addresses may need extra directions.',
    ],
    faqs: [
      { q: 'Do you cover Southwater and Broadbridge Heath?', a: 'Yes, both are within our Horsham coverage. Call with your postcode to confirm.' },
      { q: 'Can a composite door lock be repaired?', a: 'Yes. Composite doors use the same types of multipoint lock and euro cylinder as uPVC doors, and faulty parts can usually be replaced.' },
    ],
  },
  {
    slug: 'east-grinstead', name: 'East Grinstead', region: 'sussex', published: true, priority: 2,
    postcodes: ['RH19'],
    areas: ['East Grinstead town centre', 'Ashurst Wood', 'Felbridge', 'Dormansland', 'Forest Row'],
    nearby: ['crawley', 'reigate-redhill', 'tunbridge-wells'],
    title: 'Locksmith East Grinstead | Emergency Locksmith RH19',
    description: 'Locksmiths in East Grinstead, Felbridge and Forest Row for lockouts, lock changes, lock repairs and upgrades. Call 020 8798 2063.',
    intro: 'We cover East Grinstead and nearby villages, including Felbridge, Ashurst Wood and Forest Row, for lockouts, lock changes, lock repairs and lock upgrades. Please call with your postcode to check availability.',
    propertyNotes: 'East Grinstead has a historic High Street with timber-framed and period buildings, surrounded by residential areas and rural properties towards Ashdown Forest. Rural homes often have outbuildings and several external doors.',
    considerations: [
      'Rural properties may have outbuildings and gates worth securing alongside the house.',
      'Older timber doors may need British Standard locks to meet insurance wording.',
      'Some rural locations take longer to reach – call us to check.',
    ],
    faqs: [
      { q: 'Do you cover Forest Row?', a: 'Forest Row is near our East Grinstead coverage. Call 020 8798 2063 with your postcode to check.' },
      { q: 'Can you secure outbuildings?', a: 'We can advise on locks for doors to sheds and outbuildings. Tell us what you need when you call.' },
    ],
  },

  // ───────────── KENT ─────────────
  {
    slug: 'maidstone', name: 'Maidstone', region: 'kent', published: true, priority: 4,
    postcodes: ['ME14', 'ME15', 'ME16', 'ME17'],
    areas: ['Maidstone town centre', 'Allington', 'Barming', 'Bearsted', 'Loose', 'Penenden Heath', 'Shepway', 'Coxheath'],
    nearby: ['sevenoaks', 'tunbridge-wells', 'dartford'],
    title: 'Locksmith Maidstone | Emergency Locksmith Kent',
    description: 'Emergency locksmiths in Maidstone, Bearsted, Allington and Barming. Lockouts, lock changes, uPVC door repairs and burglary repairs. Call 020 8798 2063.',
    intro: 'We cover Maidstone, Kent’s county town, and surrounding areas such as Allington, Barming, Bearsted and Loose for emergency lockouts, lock changes, lock repairs and burglary repairs.',
    propertyNotes: 'Maidstone has Victorian terraces close to the town centre, large post-war estates, and extensive newer housing on the edges of town. Villages such as Bearsted and Loose include older period properties. Town-centre shops and offices add commercial demand.',
    considerations: [
      'Post-war and newer estates commonly have uPVC doors – check cylinders for anti-snap protection.',
      'Older village properties may have timber doors with traditional mortice locks.',
      'Town-centre businesses can request out-of-hours visits.',
    ],
    faqs: [
      { q: 'Do you cover Bearsted and Allington?', a: 'Yes, both are within our Maidstone coverage. Call with your postcode to confirm.' },
      { q: 'Can you help a Maidstone business locked out in the morning?', a: 'Yes. Call 020 8798 2063 with the address and details of the door and lock.' },
    ],
  },
  {
    slug: 'sevenoaks', name: 'Sevenoaks', region: 'kent', published: true, priority: 3,
    postcodes: ['TN13', 'TN14', 'TN15'],
    areas: ['Sevenoaks town centre', 'Riverhead', 'Dunton Green', 'Otford', 'Kemsing', 'Seal', 'Sevenoaks Weald'],
    nearby: ['bromley', 'tunbridge-wells', 'maidstone', 'dartford'],
    title: 'Locksmith Sevenoaks | Emergency Locksmith & Lock Upgrades',
    description: 'Locksmiths in Sevenoaks, Otford, Kemsing and Riverhead for lockouts, lock changes and high-security lock upgrades. Call 020 8798 2063.',
    intro: 'We cover Sevenoaks and nearby villages including Riverhead, Dunton Green, Otford, Kemsing and Seal for lockouts, lock changes, lock repairs and security upgrades.',
    propertyNotes: 'Sevenoaks has a high proportion of large detached homes and period properties, many with several external doors, garden rooms and outbuildings. Higher-value homes often warrant a full review of door security rather than a single lock change.',
    considerations: [
      'Larger homes often have French, patio and side doors that need the same security as the front door.',
      'Insurers of higher-value homes may specify particular lock standards.',
      'Village and rural addresses may take longer to reach.',
    ],
    faqs: [
      { q: 'Can you review all the locks in my house?', a: 'Yes. We can look at each external door and recommend practical upgrades, such as anti-snap cylinders and British Standard deadlocks.' },
      { q: 'Do you cover Otford and Kemsing?', a: 'Yes, both are within our Sevenoaks coverage. Call with your postcode to confirm.' },
    ],
  },
  {
    slug: 'tunbridge-wells', name: 'Tunbridge Wells', region: 'kent', published: true, priority: 3,
    postcodes: ['TN1', 'TN2', 'TN3', 'TN4'],
    areas: ['Royal Tunbridge Wells', 'Southborough', 'Pembury', 'Rusthall', 'Langton Green', 'St John’s'],
    nearby: ['sevenoaks', 'maidstone', 'east-grinstead'],
    title: 'Locksmith Tunbridge Wells | Emergency Locksmith',
    description: 'Locksmiths in Tunbridge Wells, Southborough, Pembury and Rusthall. Lockouts, lock changes, period door locks and upgrades. Call 020 8798 2063.',
    intro: 'We cover Royal Tunbridge Wells and nearby Southborough, Pembury, Rusthall and Langton Green for emergency lockouts, lock changes, lock repairs and lock upgrades.',
    propertyNotes: 'Tunbridge Wells is known for its Georgian and Victorian architecture, including large villas, many of which have been converted into flats. Period timber doors with mortice locks and nightlatches are common, alongside newer housing on the edges of town.',
    considerations: [
      'Converted villas usually have a shared entrance door and separate flat doors.',
      'Period timber doors may need British Standard locks fitted sympathetically.',
      'Shops around the town centre may need out-of-hours lock work.',
    ],
    faqs: [
      { q: 'Can you fit a British Standard lock to a period door?', a: 'In most cases, yes, provided the door is thick and sound enough. A locksmith will check the door before fitting.' },
      { q: 'Do you cover Southborough and Pembury?', a: 'Yes, both are within our Tunbridge Wells coverage.' },
    ],
  },
  {
    slug: 'dartford', name: 'Dartford', region: 'kent', published: true, priority: 3,
    postcodes: ['DA1', 'DA2', 'DA9', 'DA10'],
    areas: ['Dartford town centre', 'Wilmington', 'Joydens Wood', 'Stone', 'Greenhithe', 'Swanscombe', 'Ebbsfleet', 'Bluewater'],
    nearby: ['bromley', 'lewisham', 'sevenoaks', 'maidstone'],
    title: 'Locksmith Dartford | Emergency Locksmith Greenhithe',
    description: 'Emergency locksmiths in Dartford, Greenhithe, Swanscombe and Ebbsfleet. Lockouts, new-build door locks, lock changes and repairs. Call 020 8798 2063.',
    intro: 'We cover Dartford and the surrounding area, including Wilmington, Stone, Greenhithe, Swanscombe and Ebbsfleet, for lockouts, lock changes, lock repairs and burglary repairs.',
    propertyNotes: 'Dartford sits on the edge of London close to the Dartford Crossing. Alongside its older town-centre terraces, the area has seen large-scale new housing around Greenhithe, Stone and Ebbsfleet, where composite doors with multipoint locks are standard, plus significant retail and commercial premises around Bluewater and the Crossways business area.',
    considerations: [
      'New-build homes may still have the developer-fitted cylinders – check whether they are anti-snap rated.',
      'New-build doors may be under a developer warranty; check before replacing parts.',
      'Retail and business premises can arrange out-of-hours visits.',
    ],
    faqs: [
      { q: 'I have just bought a new-build in Ebbsfleet – should I change the locks?', a: 'It is worth considering, as builders, agents and contractors may have had access to keys during construction and sales. A cylinder change is usually all that is needed.' },
      { q: 'Do you cover Greenhithe and Swanscombe?', a: 'Yes, both are within our Dartford coverage.' },
    ],
  },
];

export const publishedTowns = towns.filter((t) => t.published);
export const getRegion = (slug: string) => regions.find((r) => r.slug === slug)!;
export const getTown = (slug: string) => towns.find((t) => t.slug === slug);
export const townsInRegion = (slug: string) => publishedTowns.filter((t) => t.region === slug);
export const townUrl = (t: Town) => `/areas-covered/${t.region}/${t.slug}/`;
export const regionUrl = (r: Region | string) => `/areas-covered/${typeof r === 'string' ? r : r.slug}/`;
