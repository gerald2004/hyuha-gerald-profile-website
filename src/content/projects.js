/**
 * Case study content.
 *
 * ⚠️ CONFIDENTIALITY: no screenshots, no client data, no source code appears
 * here — architecture is described in prose only. Confirm with Ahuriire Uganda
 * Limited before naming clients publicly. To anonymise, change `client` and
 * `title` (e.g. "A Ugandan core-banking platform") — nothing else needs editing.
 *
 * ⚠️ The Irembo entry is grounded in the real codebase (counts measured directly).
 *    The Agritungo entry is written from your description — REVIEW AND CORRECT
 *    the specifics before publishing.
 */

export const projects = [
  {
    slug: 'irembo-banking',
    title: 'Irembo Banking',
    client: 'Ahuriire Uganda Limited',
    kicker: 'Core banking platform',
    role: 'Senior Full-Stack Engineer',
    period: '2023 — present',
    accent: 'cyan',

    summary:
      'A multi-tenant core banking platform for SACCOs and microfinance institutions — the full financial spine, from the double-entry ledger up through loans, USSD self-service, AML monitoring and the regulatory reports auditors sign off on.',

    outcome:
      'Institutions run their day-to-day operations on it: members transact over USSD, tellers work against a live ledger, and month-end reports come out of the system instead of a spreadsheet.',

    stats: [
      { value: '354', label: 'API controllers' },
      { value: '135', label: 'Data models' },
      { value: '20+', label: 'Functional modules' },
      { value: '3 yrs', label: 'In production' },
    ],

    context:
      'SACCOs and microfinance institutions in Uganda sit on a hard problem. They handle real deposits with real regulatory obligations, but the tools available to them are either spreadsheets — which do not reconcile and leave no audit trail — or imported core banking systems priced and configured for banks ten times their size. Irembo Banking was built to close that gap: a platform serious enough to survive an audit, shaped around how these institutions actually operate.',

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

    contribution:
      'Irembo Banking is a team codebase. My work concentrated on the accounting core and its reporting — trial balance, comprehensive trial balance and balance sheet — along with loan charges, payroll posting into client statements, account-type integrity across the chart of accounts, USSD and mobile-money IPN handling, the audit trail, and the PDF and Excel export pipeline.',
  },

  {
    slug: 'agritungo-dairy',
    title: 'Agritungo Dairy',
    client: 'Ahuriire Uganda Limited',
    kicker: 'Agri supply-chain platform',
    role: 'Senior Full-Stack Engineer',
    period: '2023 — present',
    accent: 'amber',

    // ⚠️ REVIEW: written from your description, not from the codebase.
    // Correct anything inaccurate before publishing.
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

    contribution:
      'Full-stack delivery across the platform — data model, backend services and interfaces used by collection staff and management.',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
