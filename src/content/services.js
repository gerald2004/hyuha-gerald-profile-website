/**
 * Services sold on the site. Outcome-led headline, plain-language body,
 * concrete capability chips drawn from systems actually shipped.
 */

export const services = [
  {
    id: 'core-banking',
    icon: 'landmark',
    title: 'Core banking & SACCO systems',
    promise: 'Books that balance, every single day.',
    body:
      'A complete financial core: double-entry ledger, savings and share accounts, loan products with charges and penalties, fixed deposits, and the reports your board and your auditor both accept. Built so that every shilling that moves leaves a trace you can follow years later.',
    capabilities: [
      'Double-entry journals & reversals',
      'Trial balance, balance sheet, P&L',
      'Loans, charges, penalties, schedules',
      'Savings, shares & dividends',
      'Fixed deposits & interest accrual',
      'Business-day open/close controls',
      'Multi-branch & inter-branch transfers',
      'Full audit trail on every entry',
    ],
    featured: true,
  },
  {
    id: 'ussd-mobile-money',
    icon: 'smartphone',
    title: 'USSD & mobile money',
    promise: 'Reach every member, on the phone they already own.',
    body:
      'Self-service that works on a feature phone with no internet. Members check balances, transfer, repay loans and get instant SMS confirmation. Mobile-money collections and payouts reconcile straight into the ledger instead of landing in somebody’s inbox.',
    capabilities: [
      'Africa’s Talking USSD menus',
      'Session handling & timeouts',
      'Mobile money collections',
      'Automated payouts & disbursement',
      'IPN / callback reconciliation',
      'Bulk SMS notifications',
      'PIN security & rate limiting',
      'Failed-transaction recovery',
    ],
    featured: true,
  },
  {
    id: 'web-apps',
    icon: 'layout-dashboard',
    title: 'Custom web apps & APIs',
    promise: 'Replace the spreadsheet before it costs you.',
    body:
      'Business systems built around how your organisation actually operates: dashboards that answer the question you ask every morning, REST APIs your other tools can talk to, role-based access so people see only what they should, and bulk tools that turn a week of data entry into an afternoon.',
    capabilities: [
      'React front-ends',
      'REST API design & documentation',
      'Role & permission systems',
      'JWT auth with 2FA / TOTP',
      'Bulk import & batch processing',
      'Third-party integrations',
      'Background jobs & cron workers',
      'Data migration from legacy systems',
    ],
  },
  {
    id: 'compliance',
    icon: 'shield-check',
    title: 'Compliance, AML & reporting',
    promise: 'Be ready before the regulator asks.',
    body:
      'The reporting and monitoring layer most systems bolt on too late. Automated AML alerting and case management, credit scoring, and one-click regulatory exports in the formats that get accepted — generated from live data instead of assembled by hand under deadline.',
    capabilities: [
      'AML rules, alerts & case management',
      'Risk categorisation & policies',
      'Credit scoring',
      'Automated PDF & Excel exports',
      'Scheduled regulatory returns',
      'Immutable audit trails',
      'Reconciliation tooling',
      'Role-based approval workflows',
    ],
  },
  {
    id: 'websites',
    icon: 'globe',
    title: 'Website design & build',
    promise: 'A site that earns trust in three seconds.',
    body:
      'Fast, modern websites for institutions and businesses that need to look as credible online as they are in person. Mobile-first, quick on Ugandan networks, easy for your team to update, and built to be found — not a template with your logo dropped in.',
    capabilities: [
      'Custom design, not templates',
      'Mobile-first & fast on 3G',
      'SEO & structured data',
      'Content management',
      'WhatsApp & lead capture',
      'Analytics setup',
      'Hosting, domain & SSL',
      'Ongoing maintenance',
    ],
  },
]
