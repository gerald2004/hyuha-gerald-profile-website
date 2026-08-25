/**
 * Case study content.
 *
 * ── FRAMING ────────────────────────────────────────────────────────────────
 * This is a portfolio of YOUR capability, not a catalogue of your employer's
 * products. So `capability` leads everywhere (it is the headline a prospective
 * client reads), `myRole` sits directly beneath it, and the product name is
 * shown as attribution — smaller, secondary, clearly an employment credit.
 * Keep it that way when you edit: describe what you built and can build again,
 * not what the product does.
 *
 * ── NAMING ─────────────────────────────────────────────────────────────────
 * Set NAME_WORK to false and every product and employer name disappears from
 * the site — the capability, role, architecture and metrics all remain, so the
 * page still works. Nothing else needs editing. Use it if Ahuriire Uganda
 * Limited would rather their products were not named publicly.
 *
 * ── ACCURACY ───────────────────────────────────────────────────────────────
 * ⚠️ The Irembo entry is grounded in the real codebase (counts measured directly).
 *    The Agritungo entry is written from your description — REVIEW AND CORRECT
 *    the specifics, especially `myRole`, before publishing.
 *
 * No screenshots, customer data or source code appear anywhere on this site.
 */

export const NAME_WORK = true

/** Product name when naming is allowed; the capability descriptor when not. */
export const projectLabel = (p) => (NAME_WORK ? p.title : p.capability)

export const projects = [
  {
    slug: 'irembo-banking',

    // What a prospective client is buying — this is the headline.
    capability: 'A core banking platform for SACCOs and microfinance',

    // Attribution. Hidden entirely when NAME_WORK is false.
    title: 'Irembo Banking',
    employer: 'Ahuriire Uganda Limited',

    kicker: 'Core banking',
    role: 'Senior Full-Stack Engineer',
    period: '2023 — present',
    accent: 'cyan',

    /**
     * The part that matters most on this page. Specific, first-person, and
     * limited to what is genuinely yours — this is a team codebase and the
     * copy says so rather than implying sole authorship.
     */
    myRole: [
      'Built the accounting and reporting engine — trial balance, comprehensive trial balance and balance sheet, generated from ledger entries so the reports and the books can never disagree',
      'Built the PDF and Excel export pipeline behind every board pack and regulatory return',
      'Built loan charges, penalties and the automated due/overdue notification jobs',
      'Wired payroll allowances and deductions through to client statements',
      'Fixed chart-of-accounts and account-type integrity across the ledger, including the data migration to correct it in production',
      'Built USSD and mobile-money IPN handling — session flow, callback reconciliation and failed-transaction recovery',
      'Built the audit trail, plus monthly charge and minimum-balance enforcement',
    ],

    teamNote:
      'Delivered as part of an engineering team. The platform-wide figures below describe the system I work in; the list above is my own contribution to it.',

    summary:
      'Three years inside a multi-tenant core banking platform — the full financial spine, from the double-entry ledger up through loans, USSD self-service, AML monitoring and the regulatory reports auditors sign off on. My work has concentrated on the accounting engine and everything that reports off it.',

    outcome:
      'Institutions run their day-to-day operations on it: members transact over USSD, tellers work against a live ledger, and month-end reports come out of the system instead of a spreadsheet. The reporting layer I built is what their boards and auditors actually read.',

    stats: [
      { value: '354', label: 'API controllers' },
      { value: '135', label: 'Data models' },
      { value: '20+', label: 'Functional modules' },
      { value: '3 yrs', label: 'In production' },
    ],

    context:
      'SACCOs and microfinance institutions in Uganda sit on a hard problem. They handle real deposits with real regulatory obligations, but the tools available to them are either spreadsheets — which do not reconcile and leave no audit trail — or imported core banking systems priced and configured for banks ten times their size. The platform I have spent three years on closes that gap: serious enough to survive an audit, shaped around how these institutions actually operate. This is the kind of system I can build for you.',

    problem: [
      'Ledgers maintained by hand, where a month-end imbalance could take days to trace and had no record of who changed what.',
      'Members physically travelling to a branch to check a balance or make a repayment, because no self-service channel reached the phones they own.',
      'Regulatory returns and financial statements assembled manually from scattered sources, arriving late and difficult to defend.',
      'Compliance obligations — AML monitoring, audit trails, approval workflows — treated as paperwork rather than something the system enforces.',
    ],

    built: [
      {
        title: 'Double-entry accounting core',
        body:
          'The ledger everything else is built on. Journal entries, cash transfers, income and expenses, and reversals that unwind cleanly without corrupting history. Business-day opening and closing controls fix each day’s position so figures cannot drift after the fact. Trial balance, comprehensive trial balance and balance sheet are generated from the same underlying entries, so the reports and the ledger can never disagree.',
      },
      {
        title: 'Savings, shares and deposits',
        body:
          'Member accounts across multiple product types: ordinary savings, compulsory savings, fixed deposits with interest accrual and movement logs, and share accounts with transfers and dividend distribution. Monthly charges and minimum-balance rules apply automatically, with balance freezing where an account must be held.',
      },
      {
        title: 'Loan management',
        body:
          'The full loan lifecycle — application, appraisal, approval, disbursement, repayment schedules, charges and penalties, and automated notifications as instalments fall due or go overdue. Salary advance runs as its own product. Every movement posts to the accounting core rather than sitting in a parallel set of numbers.',
      },
      {
        title: 'USSD & mobile money',
        body:
          'Self-service over Africa’s Talking USSD, so a member with a feature phone and no internet can check a balance, transfer, or repay a loan. Mobile-money collections and payouts integrate with an IPN callback pipeline that reconciles inbound payments against member accounts automatically — the failure case that usually creates the most manual cleanup.',
      },
      {
        title: 'AML, credit scoring & compliance',
        body:
          'A monitoring layer rather than a bolt-on: configurable AML policies and categories, generated alerts, and case management for investigating and resolving them. Credit scoring supports lending decisions, and an audit trail records who did what, when, across the system.',
      },
      {
        title: 'Payroll, HR & operations',
        body:
          'Staff payroll with allowances and deductions posting through to client statements, float management across branches and tellers, queue management for branch service, budgeting with variance tracking, and vendor and bill management.',
      },
      {
        title: 'Bulk operations & reporting',
        body:
          'Bulk client and group registration, bulk deposits, withdrawals, transfers, loan applications and shares — turning weeks of data entry into a single reviewed upload. Reports export to formatted PDF and Excel for board packs and regulatory submission.',
      },
      {
        title: 'Multi-tenant administration',
        body:
          'An admin CRM that onboards a new institution end to end: chart-of-accounts migration, client migration, default settings, product configuration and module toggles, so each institution runs its own configuration on shared infrastructure.',
      },
    ],

    challenges: [
      {
        title: 'Keeping a ledger correct when transactions must be undone',
        body:
          'Reversals are where most financial systems quietly break. Deleting or editing an entry destroys the audit trail; leaving it creates a wrong balance. The system reverses by posting compensating entries rather than mutating history, so the original transaction, the reversal, and who authorised it all remain visible. Inter-branch transfers made this harder — a single movement touches two branches’ books and both sides must reverse together or not at all.',
      },
      {
        title: 'Holding a conversation over a stateless protocol',
        body:
          'USSD gives the user a menu but gives the server no memory: each keypress arrives as an independent HTTP request. Session state, timeouts, back-navigation and partial input all have to be modelled explicitly and expired safely — a session that hangs around too long is a security problem, one that expires too fast is a member stranded mid-transfer.',
      },
      {
        title: 'Making reports trustworthy at scale',
        body:
          'A trial balance across years of transactions is expensive to compute honestly and dangerous to compute approximately. Getting it correct and fast enough to be usable meant careful aggregation and indexing rather than caching a number and hoping — if the report disagrees with the ledger even once, nobody trusts either again.',
      },
      {
        title: 'Serving many institutions without leaking between them',
        body:
          'Multi-tenancy in a financial context is a data-isolation problem before it is an architecture problem. Each institution needs its own chart of accounts, products, branches and settings, with strict boundaries — and a defensible onboarding path for migrating an incoming institution’s existing members and balances.',
      },
    ],

    stack: [
      'PHP 8', 'Eloquent ORM', 'MySQL', 'FastRoute', 'Redis',
      'JWT', 'Google2FA / TOTP', 'Africa’s Talking', 'Mobile Money',
      'Mailgun', 'mPDF', 'PhpSpreadsheet', 'React', 'Nginx', 'Cron workers',
    ],

    takeaway:
      'What this means for you: I have already built the ledger, the reporting and the mobile-money reconciliation that most financial systems get wrong — under audit conditions, on live money, for three years.',
  },

  {
    slug: 'agritungo-dairy',

    capability: 'A supply-chain platform for agricultural producers',

    title: 'Agritungo Dairy',
    employer: 'Ahuriire Uganda Limited',

    kicker: 'Agri supply-chain',
    role: 'Senior Full-Stack Engineer',
    period: '2023 — present',
    accent: 'amber',

    // ⚠️ REVIEW: written from your description, not from the codebase.
    // The myRole list especially — make it specific and true, or trim it.
    myRole: [
      'Full-stack delivery across the platform — data model, backend services and the interfaces used by collection staff and management',
      'Built the farmer registry and the delivery-capture flow used at collection points',
      'Built payment calculation from recorded deliveries, and the per-farmer statements that settle disputes',
    ],

    teamNote:
      'Delivered at Ahuriire Uganda Limited. ⚠️ Confirm this list matches what you actually owned before publishing.',

    summary:
      'A dairy supply-chain platform connecting farmers, collection centres and processors — recording milk deliveries, tracking quality, and turning what used to be a paper ledger at the collection point into payments farmers can rely on.',

    outcome:
      'Collection records, farmer balances and payment runs live in one system, so a farmer can be paid accurately for what they actually delivered without anyone reconciling notebooks at the end of the month.',

    stats: [
      { value: 'Farmer', label: 'registry & profiles' },
      { value: 'Daily', label: 'collection capture' },
      { value: 'Auto', label: 'payment runs' },
      { value: 'Mobile', label: 'first' },
    ],

    context:
      'Dairy value chains in Uganda run on trust and paper. A farmer delivers milk to a collection centre, a volume gets written in a book, and weeks later a payment arrives that may or may not match what the farmer remembers delivering. Disputes are common, records are fragile, and nobody upstream has reliable visibility into supply. Agritungo Dairy was built to make that chain legible end to end.',

    problem: [
      'Collection recorded on paper at the point of delivery, where records are easily lost, damaged or disputed.',
      'Farmer payments calculated manually across hundreds of deliveries, slow to produce and difficult to verify.',
      'No reliable view of supply volumes or quality trends across collection centres.',
      'Farmers unable to check what they had delivered or what they were owed without asking someone.',
    ],

    built: [
      {
        title: 'Farmer registry',
        body:
          'A single record per farmer — identity, location, collection centre, bank or mobile-money payment details — replacing the scattered notebooks each centre kept separately.',
      },
      {
        title: 'Milk collection capture',
        body:
          'Deliveries recorded at the collection point with volume, quality grading and timestamp, attributed to the right farmer immediately rather than reconstructed later from a book.',
      },
      {
        title: 'Payments & statements',
        body:
          'Payment runs calculated automatically from recorded deliveries against agreed rates, with per-farmer statements showing exactly what was delivered and what was paid — the record that ends most disputes before they start.',
      },
      {
        title: 'Operational reporting',
        body:
          'Volume and quality reporting across centres and periods, giving management the supply picture that was previously invisible.',
      },
    ],

    challenges: [
      {
        title: 'Building for the edge of the network',
        body:
          'Collection centres are rural, and connectivity there is not a given. The system had to keep working where the network does not — capture cannot depend on a live connection, because milk arrives whether or not there is signal.',
      },
      {
        title: 'Accuracy where money and trust meet',
        body:
          'A farmer’s income depends on a number typed at a collection point. Validation, correction workflows and a clear record of who changed what matter more here than anywhere else in the system — an unexplained adjustment costs trust that takes a long time to rebuild.',
      },
    ],

    stack: ['PHP', 'MySQL', 'React', 'REST APIs', 'SMS notifications', 'Nginx'],

    takeaway:
      'What this means for you: the same discipline that keeps a bank ledger honest applies to any operation where a recorded number becomes somebody’s income — and I have built for both.',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
