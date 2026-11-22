// Single source of truth for navigation and company facts used across the site.
// Keep every statement here verifiable: see docs/management/DECISION_LOG.md (C-09).

export const site = {
  name: 'AkiliEngine',
  motto: 'Engineering Intelligence. Securing the Future.',
  positioning: ['Secure business systems.', 'Intelligent operations.', 'Connected payments.'],
  location: 'Dar es Salaam, Tanzania',
  market: 'East Africa',
  geoLine: ['Built in Dar es Salaam', 'Engineered for East Africa', 'Designed for a global future'],
  primaryCta: { label: 'Book an assessment', href: '/#assessment' },
} as const;

export const nav = [
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Products', href: '/products' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
] as const;

export const divisions = [
  { no: '01', key: 'Studio', name: 'Akili Studio', short: 'Experience design', body: 'Product discovery, UX/UI and design systems.' },
  { no: '02', key: 'Systems', name: 'Akili Systems', short: 'Business platforms', body: 'Business systems, APIs, payment integrations and SaaS platforms.' },
  { no: '03', key: 'AI', name: 'AI & Automation Engineering', short: 'Intelligent operations', body: 'Automation, document intelligence and assistants where they add measurable value.' },
  { no: '04', key: 'Secure', name: 'Akili Secure', short: 'Security by default', body: 'Secure delivery on every project; authorized, scoped testing on request.' },
  { no: '05', key: 'Edge', name: 'Akili Edge', short: 'Connected devices', body: 'IoT, embedded systems and monitoring that connect to your software.' },
] as const;

// Secure delivery baseline: public summary of docs/engineering/SECURE_DELIVERY_BASELINE.md (P-13).
export const baseline = [
  { phase: 'Design', item: 'Threat review of logins, payments and admin' },
  { phase: 'Build', item: 'Server-side authorization and tenant isolation tests' },
  { phase: 'Build', item: 'Signed, idempotent payment callbacks' },
  { phase: 'Release', item: 'HTTPS, security headers, no debug output' },
  { phase: 'Operate', item: 'Backups with a tested restore' },
  { phase: 'Handover', item: 'Named admin accounts, MFA, access list' },
] as const;

export const process = [
  { no: '01', title: 'Discover', body: 'People, process, constraints.' },
  { no: '02', title: 'Define', body: 'Scope, architecture, success measures.' },
  { no: '03', title: 'Engineer', body: 'Build in stages that can be maintained.' },
  { no: '04', title: 'Secure & verify', body: 'Baseline checks and agreed testing.' },
  { no: '05', title: 'Deploy & evolve', body: 'Release, observe, improve.' },
] as const;

export const stages = ['concept', 'build', 'pilot', 'live'] as const;
export type Stage = (typeof stages)[number];
