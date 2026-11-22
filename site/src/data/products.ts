// Engine 2 product content: single source for the homepage feature, /products and /products/tradedesk.
// Source: founder's Akili TradeDesk Product Handover (C-14) and answers of 2026-11-22.
// Credibility rules (handover §10): no invented customers, adoption, revenue, testimonials, integrations,
// partnerships, data availability, AI capabilities, statistics, pricing or guarantees.
// The engine is presented as AkiliEngine's product (P-26); third-party components are not named here.
import type { Stage } from './site';

export const platform = {
  name: 'Akili Intelligence',
  kind: 'Business Decision Intelligence platform',
  summary:
    'Akili Intelligence is AkiliEngine’s Business Decision Intelligence platform: products that connect a business’s own records with relevant external intelligence, to help management understand what is happening, why it matters and what to do next.',
  distinction:
    'AI & Automation Engineering is our service that builds AI solutions for clients. Akili Intelligence is our own product platform.',
};

export const tradedesk = {
  slug: 'tradedesk',
  name: 'Akili TradeDesk',
  short: 'TradeDesk',
  tagline: 'Intelligence that moves business forward.',
  // Wedge-led messaging (P-29, P-31): supplier quotation comparison + estimated landed cost comes first.
  claim: 'Know what it will really cost before you buy.',
  proposition:
    'TradeDesk compares supplier quotations on estimated landed cost (freight, insurance, duties, clearing and local logistics), then connects each purchase to its shipment and to your stock and working capital. Built first for importers, wholesalers and distributors.',
  cta: {
    label: 'Help shape TradeDesk',
    href: '/contact?interest=tradedesk',
    // P-28: explicit about what the CTA is, and is not.
    note: 'A 20–30-minute discovery conversation about how you buy today. This is not access to the product.',
  },
  statusLabel: 'In development',
  stage: 'build' as Stage,
  statusNote: 'TradeDesk is in development: the first version (MVP) is being built and will be validated with real businesses before launch.',
  philosophy: 'Don’t just tell businesses what happened. Help them understand why it matters, what could happen next and what they should do about it.',

  questions: [
    'What does the business own, and what does it owe?',
    'How much capital is committed to inventory and purchasing?',
    'Which supplier offers the better overall purchasing value?',
    'What will it really cost to import this product?',
    'Which products need replenishing, and when?',
    'Where are our shipments, and what could delay them?',
  ],

  fragments: [
    { label: 'Spreadsheets', detail: 'Inventory' },
    { label: 'WhatsApp', detail: 'Supplier chats' },
    { label: 'Email', detail: 'Quotations' },
    { label: 'Freight portals', detail: 'Shipments' },
    { label: 'Exchange rates', detail: 'Checked separately' },
    { label: 'Calculator', detail: 'Import costs' },
  ],

  capabilities: [
    {
      key: 'procurement', no: '01', name: 'Procurement Intelligence', priority: 'first' as const, focus: 'Quotation comparison & estimated landed cost',
      value: 'Evaluate purchases on more than the quoted unit price.',
      body: 'Where sufficient data is available, compare suppliers on estimated total purchasing cost: freight, insurance, duties, taxes, logistics and other applicable expenses, not just the price on the quotation.',
      scope: ['Supplier profiles and purchasing history', 'Quotation management and comparison', 'Purchase orders', 'Estimated landed-cost calculations', 'Supplier performance over time'],
      caveat: 'Landed costs are estimates based on the data and configuration available.',
    },
    {
      key: 'inventory', no: '03', name: 'Inventory & Working Capital Intelligence', priority: 'connected' as const, focus: 'Incoming stock, purchasing commitments and capital tied up',
      value: 'See what you hold, what to replenish and how much capital is tied up.',
      body: 'Bring stock, movement and purchasing history together so management can see inventory exposure, upcoming commitments and which products may need replenishment, and why.',
      scope: ['Inventory visibility and stock movement', 'Product-level purchasing history', 'Replenishment analysis', 'Inventory exposure and purchasing commitments', 'Working-capital visibility and stock alerts'],
    },
    {
      key: 'supply', no: '02', name: 'Supply Chain Intelligence', priority: 'connected' as const, focus: 'Purchase-order-linked shipments and milestones',
      value: 'Connect shipments to purchasing and inventory decisions.',
      body: 'Register shipments against purchases, track their milestones and surface developments that could affect delivery, so delays become a purchasing and stock question, not a surprise.',
      scope: ['Shipment registration linked to purchases', 'Milestone tracking and logistics information', 'External shipment information where available', 'Relevant disruption alerts', 'Shipment-related insights'],
      caveat: 'External shipment data depends on carrier and data availability; integrations are validated case by case.',
    },
  ],

  // Worked example for the wedge section. SAMPLE DATA, sample rate 1 USD = 2,600 TZS. 500 units of "Product 104".
  // Supplier A matches DeskDashboard / CapabilityMock (USD 2,675 landed = 5.35/unit). Supplier B: 3.95 quote, 5.62 landed.
  landedExample: {
    units: 500,
    rate: 2600,
    suppliers: [
      { name: 'Supplier A', lines: [['Quoted price', 2100], ['Freight & insurance', 310], ['Duties & taxes', 160], ['Clearing & local logistics', 105]] as [string, number][] },
      { name: 'Supplier B', lines: [['Quoted price', 1975], ['Freight & insurance', 480], ['Duties & taxes', 200], ['Clearing & local logistics', 155]] as [string, number][] },
    ],
    howBuilt: [
      'Starts from the supplier’s quotation and currency',
      'Adds freight and insurance from your freight quotes or history',
      'Applies duty and tax rates you configure for the product',
      'Adds clearing and local transport costs you record',
      'Converts at a rate you can see and change',
    ],
    limits: 'An estimate, not a quote or a guarantee. Accuracy depends on the data and rates configured; duties depend on correct product classification.',
  },

  roadmap: [
    { when: 'Now', title: 'Validating with importers', body: 'Discovery conversations with importers, wholesalers and distributors in Tanzania.' },
    { when: 'MVP', title: 'Landed cost first, connected', body: 'Quotation comparison and estimated landed cost, linked to purchase-order shipments and to stock and working capital.' },
    { when: 'Later', title: 'Advisor & prediction', body: 'An AI Business Advisor and predictive insights, once reliable business data and customer demand justify them.' },
  ],

  internalSources: ['Sales and revenue records', 'Inventory and stock movements', 'Suppliers and purchase orders', 'Customer orders', 'Expenses and commitments', 'Shipment records'],
  externalSources: ['Market prices and trends', 'Currency movements', 'Trade requirements and regulations', 'Supplier-country developments', 'Maritime and logistics information', 'Weather and environmental events'],
  engineSteps: ['Validate', 'Combine', 'Analyse', 'Explain'],

  advisorQuestions: [
    'Which products are at risk of running out of stock?',
    'Which supplier offered the best total purchasing cost?',
    'How much capital is committed to incoming shipments?',
    'Which shipments are potentially delayed?',
    'What should we prioritise in our next purchasing cycle?',
  ],

  segments: [
    { name: 'Importers', body: 'Supplier choice and landed cost decide the margin, before the goods even arrive.', primary: true },
    { name: 'Wholesalers', body: 'Stock, credit and replenishment across many products and customers.', primary: true },
    { name: 'Distributors', body: 'Purchasing, depots and delivery commitments that must stay in balance.', primary: true },
    { name: 'Retail, manufacturing & logistics', body: 'Later segments, as the product is validated.', primary: false },
  ],

  comparison: [
    { area: 'Stock', traditional: 'Shows current stock.', tradedesk: 'Helps decide what to replenish, and why.' },
    { area: 'Quotations', traditional: 'Records supplier quotations.', tradedesk: 'Compares them on estimated total purchasing cost.' },
    { area: 'Shipments', traditional: 'Records shipment milestones.', tradedesk: 'Connects shipment developments to purchasing and stock implications.' },
  ],

  trust: [
    'Every insight shows where its data came from',
    'Facts and estimates are labelled differently',
    'Uncertainty and missing information are stated, not hidden',
    'Never invents prices, locations, rates or figures',
    'Each business’s data is isolated from every other business',
    'Built to AkiliEngine’s secure delivery baseline',
  ],

  benefits: [
    { title: 'Know the real cost first', body: 'Compare suppliers on estimated landed cost before committing, not on the quoted price alone.' },
    { title: 'One connected view', body: 'Each purchase linked to its shipment and to your stock and capital.' },
    { title: 'Less uncertainty', body: 'Earlier visibility of replenishment needs, capital exposure and possible delays.' },
  ],
};
