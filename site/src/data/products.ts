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
    'Akili AI is our engineering service that builds AI solutions for clients. Akili Intelligence is our own product platform.',
};

export const tradedesk = {
  slug: 'tradedesk',
  name: 'Akili TradeDesk',
  short: 'TradeDesk',
  tagline: 'Intelligence that moves business forward.',
  proposition:
    'An AI-powered procurement, inventory and supply-chain intelligence platform that helps importers, wholesalers and distributors make better-informed trade decisions.',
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
      key: 'procurement', no: '01', name: 'Procurement Intelligence',
      value: 'Evaluate purchases on more than the quoted unit price.',
      body: 'Where sufficient data is available, compare suppliers on estimated total purchasing cost: freight, insurance, duties, taxes, logistics and other applicable expenses, not just the price on the quotation.',
      scope: ['Supplier profiles and purchasing history', 'Quotation management and comparison', 'Purchase orders', 'Estimated landed-cost calculations', 'Supplier performance over time'],
      caveat: 'Landed costs are estimates based on the data and configuration available.',
    },
    {
      key: 'inventory', no: '02', name: 'Inventory & Working Capital Intelligence',
      value: 'See what you hold, what to replenish and how much capital is tied up.',
      body: 'Bring stock, movement and purchasing history together so management can see inventory exposure, upcoming commitments and which products may need replenishment, and why.',
      scope: ['Inventory visibility and stock movement', 'Product-level purchasing history', 'Replenishment analysis', 'Inventory exposure and purchasing commitments', 'Working-capital visibility and stock alerts'],
    },
    {
      key: 'supply', no: '03', name: 'Supply Chain Intelligence',
      value: 'Connect shipments to purchasing and inventory decisions.',
      body: 'Register shipments against purchases, track their milestones and surface developments that could affect delivery, so delays become a purchasing and stock question, not a surprise.',
      scope: ['Shipment registration linked to purchases', 'Milestone tracking and logistics information', 'External shipment information where available', 'Relevant disruption alerts', 'Shipment-related insights'],
      caveat: 'External shipment data depends on carrier and data availability; integrations are validated case by case.',
    },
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
    { name: 'Importers', body: 'Supplier choice, landed cost and shipment timing decide the margin.', primary: true },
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
    'The advisor never invents prices, locations, rates or figures',
    'Each business’s data is isolated from every other business',
    'Built to AkiliEngine’s secure delivery baseline',
  ],

  benefits: [
    { title: 'One connected view', body: 'Purchasing, stock and shipments in one place instead of six.' },
    { title: 'More informed purchasing', body: 'Decisions based on estimated total cost and supplier history, not price alone.' },
    { title: 'Less uncertainty', body: 'Earlier visibility of replenishment needs, capital exposure and possible delays.' },
  ],
};
