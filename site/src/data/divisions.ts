// Detailed content for the five capability pages (/capabilities/<slug>).
// Source: founder blueprint Part 4, constrained by the confirmed year-one focus (P-03v2) and the
// rule not to expand claims beyond what can genuinely be delivered (P-17). Items marked `byArrangement`
// depend on qualified people or partners and are shown as such.

export type Division = {
  slug: string;
  no: string;
  key: string;
  name: string;
  tagline: string;
  intro: string;
  lead?: boolean; // year-one lead capability
  problems: string[];
  services: { title: string; body: string; byArrangement?: boolean }[];
  deliverables: string[];
  useCases: { title: string; body: string }[];
  note?: string;
};

export const divisionPages: Division[] = [
  {
    slug: 'systems', no: '02', key: 'Systems', name: 'Akili Systems', lead: true,
    tagline: 'The software your operations run on.',
    intro: 'We design and build business systems for growing, transaction-heavy businesses: orders, stock, invoicing, payments and reporting, engineered to be maintained and secured from the first line.',
    problems: [
      'Orders, stock and invoices live in paper books, spreadsheets and WhatsApp threads that never agree.',
      'Payments arrive by cash, mobile money and bank, and matching them to sales takes hours.',
      'Owners can’t see today’s position (cash, stock, who owes what) without asking someone.',
      'Off-the-shelf software doesn’t fit how the business actually works, so staff stop using it.',
    ],
    services: [
      { title: 'Business systems', body: 'Order, inventory, job-card, invoicing and reporting systems shaped around your real workflow.' },
      { title: 'Payment integrations', body: 'Mobile-money and bank payment collection with server-side verification and reconciliation.' },
      { title: 'APIs & integrations', body: 'Connecting your system to accounting tools, payment providers and other software you rely on.' },
      { title: 'Multi-tenant platforms', body: 'SaaS foundations where each customer’s data is isolated by design.' },
      { title: 'Modernisation', body: 'Improving existing software through refactoring, testing and better structure.' },
      { title: 'Maintenance & support', body: 'Ongoing fixes, updates and small improvements under a clear support agreement.' },
    ],
    deliverables: ['Working software in staged releases', 'Architecture and data-model documentation', 'Secure delivery baseline checklist', 'Admin and staff guides', 'Handover pack with access list'],
    useCases: [
      { title: 'Wholesale & distribution', body: 'Stock across depots, credit sales to retailers, payment matching and owner reporting.' },
      { title: 'Garages & service centres', body: 'Job cards, parts used, invoices and mobile-money collection.' },
    ],
  },
  {
    slug: 'secure', no: '04', key: 'Secure', name: 'Akili Secure',
    tagline: 'Security as an engineering responsibility.',
    intro: 'Every system we deliver follows our secure delivery baseline. Beyond that, we help organisations understand and reduce digital risk, always with written authorization and an agreed scope.',
    problems: [
      'Systems handle customer and payment data without anyone having checked how it is protected.',
      'Staff share logins; nobody knows who has access to what.',
      'Backups exist in theory but have never been restored.',
      'Security is treated as a product to buy rather than a way to build.',
    ],
    services: [
      { title: 'Secure delivery baseline', body: 'Applied to every project we build: threat review, authorization tests, verified payment callbacks, tested backups.' },
      { title: 'Security & data-handling review', body: 'A non-intrusive review of access, data handling and configuration, part of our Business Systems & Security Assessment.' },
      { title: 'Secure development guidance', body: 'Helping teams add security checks and good practices to how they build software.' },
      { title: 'Security awareness', body: 'Practical, role-aware guidance for staff on phishing, passwords, devices and data.' },
      { title: 'Authorized security testing', body: 'Web and API testing under written authorization, scope and rules of engagement.', byArrangement: true },
      { title: 'AI & LLM security review', body: 'Reviewing prompt-injection, data-leakage and tool-permission risks in AI-integrated workflows.', byArrangement: true },
    ],
    deliverables: ['Findings with clear priorities', 'Practical remediation plan', 'Access and data-handling map', 'Written scope and authorization for any testing'],
    useCases: [
      { title: 'Before launch', body: 'Check a new system against the baseline before customers and payments go live.' },
      { title: 'After growth', body: 'Review access and data handling when a business has outgrown informal practices.' },
    ],
    note: 'We do not claim certifications, accreditation or managed security services. Testing is only performed with explicit written authorization and an agreed scope. Services marked “by arrangement” depend on qualified personnel for the specific engagement.',
  },
  {
    slug: 'studio', no: '01', key: 'Studio', name: 'Akili Studio',
    tagline: 'Interfaces people can actually use.',
    intro: 'We turn business problems into clear digital products: research, user journeys, interface design and design systems, designed with the people who will use them.',
    problems: ['Staff work around the system instead of with it.', 'Customers abandon forms and payments halfway.', 'Every new screen looks and behaves differently.'],
    services: [
      { title: 'Product discovery', body: 'Problem framing, user interviews, journeys and requirements.' },
      { title: 'UX/UI design', body: 'Web, mobile and dashboard interfaces for real tasks and real devices.' },
      { title: 'Design systems', body: 'Reusable components, patterns and tokens that keep products consistent.' },
      { title: 'Prototypes & usability testing', body: 'Clickable prototypes tested with users before code is written.' },
      { title: 'Websites & brand presence', body: 'Corporate and product websites that explain clearly and load fast.' },
    ],
    deliverables: ['Research summary and journeys', 'Interactive prototype', 'Design system and UI files', 'Developer-ready specifications'],
    useCases: [{ title: 'Operations dashboards', body: 'Owner and manager views that answer “where do we stand today?”.' }, { title: 'Customer-facing flows', body: 'Bookings, invoices and payments that work on low-end phones.' }],
  },
  {
    slug: 'ai', no: '03', key: 'AI', name: 'AI & Automation Engineering',
    tagline: 'Intelligence where it measurably helps.',
    intro: 'We apply AI and automation to specific, measurable problems (fewer manual steps, faster answers, better decisions) with human review, access control and evaluation built in.',
    problems: ['Staff retype information from documents into systems.', 'Answers are buried in files nobody can search.', 'Repetitive follow-ups consume hours every week.'],
    services: [
      { title: 'Workflow automation', body: 'Automating repeatable steps with human review where it matters.' },
      { title: 'Document intelligence', body: 'Extracting and checking data from invoices, receipts and forms.' },
      { title: 'Knowledge search (RAG)', body: 'Question-answering grounded in your approved documents, with access control.' },
      { title: 'Assistants & agents', body: 'Task-focused assistants integrated into existing tools.', byArrangement: true },
      { title: 'AI adoption advice', body: 'Choosing use cases, models and safeguards with honest cost and risk.' },
    ],
    deliverables: ['Use-case assessment with expected value', 'Working pilot with evaluation results', 'Data-handling and access notes', 'Human-review process'],
    useCases: [{ title: 'Invoice and receipt capture', body: 'Turning paper into structured records, checked by a person.' }, { title: 'Debtor follow-up', body: 'Drafting reminders from real balances for staff to approve.' }],
    note: 'AI work starts with a measurable problem. If AI is not the right tool, we will say so.',
  },
  {
    slug: 'edge', no: '05', key: 'Edge', name: 'Akili Edge',
    tagline: 'Software connected to the physical world.',
    intro: 'We connect sensors, devices and firmware to the software that runs a business, from proofs of concept to monitored systems, growing scope as validated demand grows.',
    problems: ['Assets and spaces are checked by walking around.', 'Equipment problems are found after they become failures.', 'Device data never reaches the people who need it.'],
    services: [
      { title: 'IoT proofs of concept', body: 'Testing a connected idea quickly before larger investment.' },
      { title: 'Embedded & firmware', body: 'Microcontroller-based devices, including ESP32 platforms.' },
      { title: 'Telemetry & monitoring', body: 'Collecting device data and presenting it on dashboards and alerts.' },
      { title: 'Device-to-cloud integration', body: 'Secure APIs and data pipelines from devices to business systems.' },
      { title: 'Industrial automation', body: 'Control and automation projects with appropriate safety measures.', byArrangement: true },
    ],
    deliverables: ['Working prototype or pilot installation', 'Device and data architecture', 'Monitoring dashboard', 'Operating and maintenance notes'],
    useCases: [{ title: 'Parking availability', body: 'Sensor-based space monitoring (see SmartSlot).' }, { title: 'Remote monitoring', body: 'Temperature, power or equipment status reported to a dashboard.' }],
  },
];

export const divisionBySlug = Object.fromEntries(divisionPages.map((d) => [d.slug, d]));
