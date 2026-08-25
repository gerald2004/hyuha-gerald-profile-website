/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL PERSONAL DATA
 *  Edit this file to update the site. Nothing else hardcodes your details.
 *
 *  ⚠️  ITEMS MARKED "TODO" ARE PLACEHOLDERS — replace before sharing widely.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Hyuha Gerald',
  initials: 'HG',
  role: 'Senior Full-Stack Engineer',
  specialism: 'Core banking & fintech systems',
  location: 'Mbarara, Uganda',
  timezone: 'EAT (UTC+3)',
  yearsExperience: 3,
  company: 'Ahuriire Uganda Limited',
  available: true,
  availabilityNote: 'Available for new projects',

  email: 'hyuhagerald9@gmail.com',

  // ⚠️ TODO: replace with your real number in international format, digits only.
  // Example: '256700000000'  → used to build https://wa.me/<number>
  whatsapp: '256700000000',
  whatsappIsPlaceholder: true, // set false once the number above is real

  whatsappMessage:
    "Hello Gerald, I found your website. I'd like to talk about a project.",

  // ⚠️ TODO: paste your Calendly (or cal.com) link to enable one-click booking.
  // Leave as null and every "Book a call" button falls back to the contact section.
  calendly: null,

  // ⚠️ TODO: drop your CV at public/cv.pdf, then set cvAvailable: true.
  // Why the flag: the SPA rewrite makes any missing path return index.html, so a
  // dead /cv.pdf would silently download a broken file instead of 404-ing. While
  // cvAvailable is false the button stays visible but asks for the CV by email —
  // nothing on the live site is ever broken.
  cv: '/cv.pdf',
  cvAvailable: false,

  // ⚠️ TODO: drop a headshot at public/headshot.jpg.
  // Leave as null to render the "HG" monogram instead (looks good — no rush).
  headshot: null,

  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hyuha-gerald-6bb395162/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/GeraldHyuha', icon: 'twitter' },
    // ⚠️ TODO: add your GitHub URL and uncomment:
    // { label: 'GitHub', href: 'https://github.com/gerald2004', icon: 'github' },
  ],

  // Site metadata
  siteUrl: 'https://hyuhagerald.vercel.app', // ⚠️ TODO: update if you buy a domain
  tagline: 'I build the banking systems institutions run their money through.',
  metaDescription:
    'Hyuha Gerald — Senior full-stack engineer in Mbarara, Uganda. Three years building production core-banking and SACCO software: double-entry ledgers, loans, USSD, mobile money, AML and regulatory reporting.',
}

/**
 * Verifiable proof metrics. Every number here was measured directly from the
 * production codebase — nothing is estimated or inflated. Keep it that way.
 */
export const metrics = [
  { value: 354, suffix: '', label: 'API controllers', sub: 'in production' },
  { value: 135, suffix: '', label: 'Data models', sub: 'domain entities' },
  { value: 3, suffix: ' yrs', label: 'In production', sub: 'live financial data' },
  { value: 2, suffix: '', label: 'Platforms shipped', sub: 'banking + agri' },
]

/** Marquee of technologies actually used in shipped work. */
export const stack = [
  'PHP 8', 'React', 'MySQL', 'Eloquent ORM', 'REST APIs', 'Redis',
  'JWT + TOTP 2FA', 'Africa’s Talking USSD', 'Mobile Money', 'Nginx',
  'Tailwind CSS', 'Git', 'Cron / Workers', 'PDF & Excel exports',
]

/** How I work — removes the "will this dev disappear?" objection. */
export const process = [
  {
    step: '01',
    title: 'Discovery call',
    duration: '30 minutes, free',
    body:
      'We talk about what your institution actually does day to day — not features. I ask about your ledger, your reporting deadlines, and where money currently gets lost or delayed. You leave the call with a clearer picture whether or not you hire me.',
  },
  {
    step: '02',
    title: 'Scoped proposal',
    duration: 'Within 3 days',
    body:
      'You get a written scope: what gets built, in what order, what it costs, and what it does not include. Fixed milestones, no open-ended hourly billing. If the scope is wrong we fix it before a line of code is written.',
  },
  {
    step: '03',
    title: 'Build in two-week increments',
    duration: 'Throughout',
    body:
      'Every two weeks you get a working staging URL you can click through yourself, not a status report. You see progress against real data. Course corrections happen early, when they are still cheap.',
  },
  {
    step: '04',
    title: 'Handover you can live with',
    duration: 'At delivery',
    body:
      'Source code, database migrations, deployment notes, and a walkthrough with your team. Plus a support window after launch, because the first month of real usage always surfaces something. You own everything.',
  },
]

/** The pain points, in the client's language. */
export const problems = [
  {
    title: 'Books that will not balance',
    body:
      'Month-end arrives and the trial balance is off by an amount nobody can trace. Corrections get made by hand, in a spreadsheet, with no record of who changed what.',
  },
  {
    title: 'Members queuing to hear a balance',
    body:
      'Every enquiry costs a staff member and a member their morning, because there is no self-service channel that works on the phones people actually own.',
  },
  {
    title: 'Reports the regulator wants and nobody can produce',
    body:
      'The data exists somewhere. Assembling it into a balance sheet or a compliance return takes days of manual work and still arrives late.',
  },
  {
    title: 'Software that grows into a liability',
    body:
      'A developer built something, then left. No documentation, no migrations, no audit trail. Now every change is a risk and nobody wants to touch it.',
  },
]

/**
 * About copy. Written to be true of you as I understand it — ⚠️ READ IT and
 * make it yours. The last paragraph in particular is deliberately light on
 * personal detail; add the real thing (what you do outside work, where you
 * studied, what got you into this) and it will do far more work than anything
 * I can write for you.
 */
export const about = {
  lead:
    'I did not set out to specialise in financial software. I ended up there because it is the work where getting it wrong actually matters — and that turned out to be the work I wanted to do.',
  body: [
    'For the past three years I have been a senior developer at Ahuriire Uganda Limited, working on a core banking platform used by SACCOs and microfinance institutions, and on a dairy supply-chain system connecting farmers to collection centres and processors. Both handle other people’s money. Neither gets to be approximately right.',
    'That constraint teaches you things a tutorial cannot. That a transaction you cannot reverse cleanly is a transaction you should not have posted. That an audit trail is not paperwork — it is the difference between an explanation and an accusation. That a report which disagrees with the ledger once destroys trust in both, permanently. That a USSD session timing out at the wrong moment leaves a real person standing at a shop counter, unpaid.',
    'So I build carefully. I write the migration, not just the feature. I think about the reversal before the happy path. I ask what happens when the network drops, because in the places this software runs, it does. And I document, because the developer who inherits a system deserves better than the archaeology I have sometimes had to do myself.',
    'I work from Mbarara, remotely across Uganda and East Africa, and I am comfortable on a call at whatever hour a client’s timezone requires. If you are weighing up whether your organisation needs custom software at all, I am happy to say so honestly — sometimes the answer is no, and telling you that costs me one project and earns a referral.',
  ],
  // ⚠️ TODO: swap these for things that are actually true and specific to you.
  facts: [
    { k: 'Based in', v: 'Mbarara, Uganda' },
    { k: 'Working since', v: '3 years, full-time' },
    { k: 'Focus', v: 'Financial & fintech systems' },
    { k: 'Engagements', v: 'Projects, audits, retainers' },
    { k: 'Also open to', v: 'Senior full-stack roles' },
  ],
}

export const faqs = [
  {
    q: 'Do you work with clients outside Mbarara?',
    a: 'Yes — remotely across Uganda, East Africa and further afield. I have run full delivery cycles over calls and shared staging environments. For institutions within reach of Mbarara I am happy to come on site for discovery and handover, which is often worth it for the first engagement.',
  },
  {
    q: 'Can you take over a system somebody else built?',
    a: 'Yes, and it is some of the most useful work I do. I start with a paid audit sprint: I read the codebase and database, document what actually exists, and give you a written assessment of what is sound, what is risky, and what it would cost to stabilise. You get that document whether or not you continue with me.',
  },
  {
    q: 'What if I only have an idea, not a specification?',
    a: 'That is normal and it is not a problem. Most clients know their operation deeply and know software vaguely. My job in discovery is to turn how you already work into a scope. You do not need to arrive with requirements written down.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do — completely, from the first commit. Source code, database schema and deployment configuration are handed over in your own repository. No licensing arrangement, no dependency on me to keep running, no hostage situation.',
  },
  {
    q: 'Do you handle hosting, deployment and maintenance?',
    a: 'Yes. I set up servers, SSL, automated backups, cron jobs and monitoring, and I can stay on a maintenance retainer afterwards. If you would rather your own team run it, I document and train them instead — either is fine.',
  },
  {
    q: 'How long does a system like this take?',
    a: 'A focused module — USSD balance enquiry, a loan product, an automated report — is typically two to six weeks. A full core banking or ERP platform is a multi-month engagement delivered in usable stages, so you get working software early rather than waiting for everything at once. I give you a real timeline in the proposal, not an optimistic one.',
  },
]
