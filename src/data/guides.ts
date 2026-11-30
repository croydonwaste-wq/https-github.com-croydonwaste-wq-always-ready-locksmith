export interface GuideSection { h2: string; body: string[]; list?: string[] }
export interface Guide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  summary: string;
  answer: string; // direct answer block at top (AEO)
  sections: GuideSection[];
  relatedServices: string[];
  sources?: { label: string; url: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'locked-out-of-house',
    title: 'Locked Out of Your House? What to Do Next',
    h1: 'Locked Out of Your House? What to Do Next',
    description: 'Locked out of your home? A calm, step-by-step guide to what to do, what to avoid, and what to ask a locksmith before they start work.',
    primaryKeyword: 'locked out of house',
    summary: 'Step-by-step help if you are locked out of your home.',
    answer: 'If you are locked out, first make sure you and anyone with you are safe. Check every door and window you are entitled to use, and whether anyone else holds a key – a housemate, family member, landlord or letting agent. If not, call a locksmith, give your exact address and lock type, and ask for the full price before work begins.',
    sections: [
      {
        h2: 'First: are you safe?',
        body: ['If a child or vulnerable person is alone inside, or something has been left on – a cooker, for example – and there is a risk to life, call 999. Otherwise, take a moment to think through the options below.'],
      },
      {
        h2: 'Check for a spare key',
        body: ['Before calling a locksmith, consider who else might have a key:'],
        list: ['Someone you live with', 'A family member or trusted neighbour', 'Your landlord or letting agent, if you rent', 'Your building’s concierge or managing agent, if you live in a block'],
      },
      {
        h2: 'Do not force the door or window',
        body: ['Forcing a door or climbing through a window risks injury and often causes more damage than a locksmith would. Damaged frames and glazing can cost far more to repair than a lockout.'],
      },
      {
        h2: 'What to tell the locksmith',
        body: ['Giving clear information helps the locksmith bring the right equipment and give you an accurate price:'],
        list: ['Your full address and postcode', 'The door material – uPVC, composite, timber or aluminium', 'The lock type if you know it – euro cylinder, mortice deadlock, nightlatch', 'Whether the door is just closed on the latch or fully locked', 'Whether keys are lost, stolen, snapped or locked inside'],
      },
      {
        h2: 'Ask for the full price first',
        body: ['Ask for the total cost – call-out, labour and any replacement lock – before work starts. Be cautious of very low advertised prices that do not include the actual work. See our guide to locksmith costs for what affects the price.'],
      },
      {
        h2: 'Be ready to prove you live there',
        body: ['A responsible locksmith may ask for evidence that you are entitled to enter, such as ID showing the address, a tenancy agreement, or confirmation from a landlord or neighbour.'],
      },
      {
        h2: 'Should you change the lock afterwards?',
        body: ['If your keys were simply locked inside, there is usually no need. If they were lost or stolen – especially with anything showing your address – changing the lock or cylinder is strongly recommended.'],
      },
    ],
    relatedServices: ['emergency-locksmith', 'lock-change'],
  },
  {
    slug: 'locksmith-cost',
    title: 'How Much Does a Locksmith Cost? What Affects the Price',
    h1: 'How Much Does a Locksmith Cost?',
    description: 'What affects the cost of an emergency locksmith or lock change in London and the South East – and how to avoid surprise bills. Call 020 8798 2063 for a price.',
    primaryKeyword: 'how much does a locksmith cost',
    summary: 'What affects locksmith prices and how to get a clear quote.',
    answer: 'Locksmith costs depend on the time of the call, how far the locksmith travels, the type of lock, whether entry can be made without damage, and whether new locks are needed. Always ask for the full price – including call-out, labour and parts – before any work starts. Call 020 8798 2063 to describe your job and ask for a price.',
    sections: [
      {
        h2: 'What affects the price',
        body: ['Every job is different, but these factors make the biggest difference:'],
        list: ['Time of day and day of the week – out-of-hours work usually costs more', 'Travel distance to your address', 'Lock type – euro cylinder, mortice, multipoint, nightlatch or high-security', 'Whether non-destructive entry is possible', 'Whether a replacement lock is needed and its security grade', 'The number of doors and keys involved'],
      },
      {
        h2: 'Beware of very low advertised prices',
        body: ['The Master Locksmiths Association warns that an unusually low advertised price at the top of search results – such as £39, £49 or £59 – can be a warning sign, because the final bill may be much higher once labour and parts are added. Independent research of locksmith websites has also found that many advertise “no call-out charge” while the work itself is charged separately.', 'A clear price for the whole job, agreed before work starts, is the best protection.'],
      },
      {
        h2: 'Questions to ask before work starts',
        body: [],
        list: ['What is the total price, including VAT if applicable?', 'Does that include the call-out, labour and parts?', 'Will you try non-destructive entry first?', 'If the lock needs replacing, what will you fit and what does it cost?', 'How can I pay, and will I get a receipt?'],
      },
      {
        h2: 'Will insurance cover it?',
        body: ['Some home insurance policies include home emergency or key cover, but many do not. Check your policy, and be wary of anyone who tells you the cost will definitely be claimed back.'],
      },
    ],
    relatedServices: ['emergency-locksmith', 'lock-change', 'upvc-door-locks'],
    sources: [
      { label: 'Master Locksmiths Association – rogue locksmith advice', url: 'https://www.locksmiths.co.uk/faq/locksmith-scams-how-to-spot-rogue-locksmith' },
      { label: 'Which? – Locksmith scams: spot the signs of a rogue trader', url: 'https://www.which.co.uk/news/article/locksmith-scams-spot-the-signs-of-a-rogue-trader-aOFey0w0kusO' },
    ],
  },
  {
    slug: 'bs3621-and-anti-snap-locks',
    title: 'BS3621 & Anti-Snap Locks Explained',
    h1: 'BS3621 and Anti-Snap Locks Explained',
    description: 'What BS3621, TS 007 3-star and anti-snap mean, which doors they apply to, and how to check whether your locks meet your insurance requirements.',
    primaryKeyword: 'bs3621 lock',
    summary: 'Understand British Standard and anti-snap lock ratings.',
    answer: 'BS3621 is the British Standard for thief-resistant key-operated locks, typically mortice deadlocks and nightlatches on timber doors. Anti-snap ratings such as TS 007 3-star or SS312 Diamond apply to euro cylinders on uPVC, composite and aluminium doors. Insurers often specify one or the other for external doors – check your policy wording.',
    sections: [
      {
        h2: 'What is BS3621?',
        body: ['BS3621 is a British Standard for thief-resistant locks that are locked and unlocked with a key from both sides. You will typically find it on five-lever mortice deadlocks and sashlocks, and on some nightlatches, fitted to timber external doors. A compliant lock is usually marked with the standard number and the BSI Kitemark on the faceplate.'],
      },
      {
        h2: 'What is lock snapping?',
        body: ['Lock snapping is a burglary method that targets the euro cylinder used on most uPVC and composite doors. A weak cylinder can be broken at its weakest point, exposing the mechanism. Anti-snap cylinders are designed to resist this.'],
      },
      {
        h2: 'What do TS 007 and SS312 mean?',
        body: ['TS 007 is a security standard for cylinders and handles. A 3-star rating can be achieved either by a 3-star cylinder alone, or by a 1-star cylinder combined with 2-star security handles. SS312 Diamond is a separate high-security cylinder standard from Sold Secure.'],
      },
      {
        h2: 'How to check your locks',
        body: [],
        list: ['Timber door: look on the lock faceplate (the edge of the door) for “BS3621” and a Kitemark', 'uPVC or composite door: look on the cylinder face around the keyhole for a Kitemark with stars or a Sold Secure Diamond mark', 'No markings? It is worth having the lock checked'],
      },
      {
        h2: 'What does my insurance need?',
        body: ['Requirements vary between insurers and policies. Many refer to BS3621 locks on timber final exit doors and to multipoint locking or anti-snap cylinders on uPVC doors. Read the security section of your policy or ask your insurer, then let us know what is required.'],
      },
    ],
    relatedServices: ['lock-upgrades', 'upvc-door-locks', 'lock-change'],
  },
  {
    slug: 'changing-locks-after-moving-house',
    title: 'Should You Change the Locks After Moving House?',
    h1: 'Should You Change the Locks After Moving House?',
    description: 'Why changing the locks after moving into a new home is recommended, what is involved, and whether you need a cylinder or a full lock change.',
    primaryKeyword: 'change locks after moving house',
    summary: 'Why and how to change locks when you move into a new home.',
    answer: 'Yes – changing the locks after moving in is widely recommended, because you cannot know how many keys to the old locks exist. On uPVC and composite doors this usually means replacing the euro cylinder; on timber doors, the mortice lock or nightlatch.',
    sections: [
      {
        h2: 'Why it is worth doing',
        body: ['Previous owners, tenants, cleaners, builders, estate agents and neighbours may all have had keys. Changing the locks means only the keys you are given will work.'],
      },
      {
        h2: 'Cylinder change or full lock change?',
        body: ['Most uPVC and composite doors use a euro cylinder, which can be swapped without changing the rest of the lock. Timber doors with a mortice deadlock usually need the lock body replaced. This is also a good moment to upgrade to anti-snap or British Standard locks.'],
      },
      {
        h2: 'Do not forget the other doors',
        body: ['Back doors, side doors, patio doors, garage doors and outbuildings can all be overlooked. Ask about keyed-alike cylinders so one key works several doors.'],
      },
      {
        h2: 'Renting? Check first',
        body: ['If you rent, check your tenancy agreement before changing locks. Most landlords require permission and a copy of the new key.'],
      },
    ],
    relatedServices: ['lock-change', 'lock-upgrades', 'landlord-locksmith'],
  },
  {
    slug: 'how-to-avoid-rogue-locksmiths',
    title: 'How to Avoid Rogue Locksmiths – A Checklist',
    h1: 'How to Avoid Rogue Locksmiths',
    description: 'A practical checklist for choosing a locksmith in an emergency – the warning signs of rogue traders and the questions to ask before work starts.',
    primaryKeyword: 'rogue locksmith',
    summary: 'Warning signs to look for and questions to ask any locksmith.',
    answer: 'Ask for the full price before work starts, be cautious of unrealistically low advertised prices, check the business name and contact details are consistent, expect non-destructive entry to be attempted first where possible, and get a receipt. The UK locksmith industry is unregulated, so these checks matter.',
    sections: [
      {
        h2: 'Why it matters',
        body: ['The locksmith industry in the UK is not regulated, so anyone can trade as a locksmith. Most locksmiths are honest, but trading standards teams and consumer organisations regularly warn about inflated bills and unnecessary lock destruction.'],
      },
      {
        h2: 'Warning signs',
        body: [],
        list: ['A very low headline price with no detail of what it includes', 'Refusing to give a total price before starting', 'Going straight to drilling without explaining why', 'Insisting the cost will be covered by your insurance', 'Pressure to pay in cash only, or no receipt'],
      },
      {
        h2: 'Questions to ask any locksmith – including us',
        body: [],
        list: ['What is the business name and where are you travelling from?', 'What is the total price for the job, including parts and VAT?', 'Will you try non-destructive entry first?', 'What lock will you fit, and what standard is it?', 'Will I receive a written receipt?'],
      },
      {
        h2: 'If something goes wrong',
        body: ['If you think you have been overcharged or misled, you can get advice from Citizens Advice, which passes reports to Trading Standards.'],
      },
    ],
    relatedServices: ['emergency-locksmith', 'lock-change'],
    sources: [
      { label: 'Master Locksmiths Association – how to spot a rogue locksmith', url: 'https://www.locksmiths.co.uk/faq/locksmith-scams-how-to-spot-rogue-locksmith' },
      { label: 'Which? – Locksmith scams', url: 'https://www.which.co.uk/news/article/locksmith-scams-spot-the-signs-of-a-rogue-trader-aOFey0w0kusO' },
      { label: 'Citizens Advice – consumer helpline', url: 'https://www.citizensadvice.org.uk/consumer/get-more-help/if-you-need-more-help-about-a-consumer-issue/' },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
