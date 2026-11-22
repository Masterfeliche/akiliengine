# Decision Log

Statuses: **CONFIRMED** (founder-approved) · **PROPOSED** (awaiting approval) · **SUPERSEDED** · **DEFERRED** · **REJECTED**
Never move an entry to CONFIRMED without the founder's explicit approval. On 2026-11-22 the founder approved **all** proposals P-01 to P-18 ("approved all"). Numeric thresholds inside them (scorecard weights, repeatability %, retention window, beachhead rule, stage exit criteria) are approved as **starting values**, to be revisited with evidence. New recommendations start as PROPOSED again.

## Confirmed: from the founder's blueprint (2026-11-22)

| ID | Decision | Notes |
|---|---|---|
| C-01 | Positioning: "A Deep Technology Engineering Company"; motto "Engineering Intelligence. Securing the Future." | |
| C-02 | Single operating base, Dar es Salaam; initial market East Africa; no implied foreign offices | |
| C-03 | Mission, vision, brand promise and six core values as written in the blueprint | Website vision text and values list don't match yet (P-07) |
| C-04 | Five divisions as service lines of one company: Studio, Systems, AI, Secure, Edge | |
| C-05 | Two-engine business model (Engineering Business + Product/IP Business) | |
| C-06 | AutoBill payment provider is Snippe, not Selcom | |
| C-07 | Brand palette #0B0D10 / #F3F1EC / #FF824D / #438DFF; orange primary, blue secondary | |
| C-08 | Keep the approved website direction; no framework migration without a cost/benefit case | |
| C-09 | No fabricated claims; prototypes and concepts labelled honestly | |
| C-10 | Workflow Analyze → Plan → Execute → Verify → Finalize; a ChatGPT handover after major sessions | |
| C-11 | No website code changes until the founder approves (instruction of 2026-11-22) | **Lifted for approved items** on 2026-11-22 by approval of P-02, P-07, P-09, P-16. Implementation still follows Plan → Execute → Verify, with before/after evidence for the founder |
| C-12 | **Website re-engineering and redesign** on a new stack: **Astro + shadcn design system**. Professional redesign; inspiration from multiple sources (Dribbble first); **cosmos.studio is the benchmark** (inspiration, not cloning); choose from mockup variations | Founder instruction, 2026-11-22. **Supersedes P-10** (stay static HTML) |
| C-13 | **Hosting: Vercel** (not Netlify) for the new site | Founder instruction, 2026-11-22. **Supersedes P-08** (Netlify Forms). P-20's "Netlify stays static" now reads "static output on Vercel" |
| C-14 | **Akili TradeDesk** introduced as AkiliEngine's first proprietary product (Engine 2), the first product of **Akili Intelligence** (Business Decision Intelligence platform). Hierarchy AkiliEngine → Akili Intelligence → Akili TradeDesk. Three capabilities (Procurement; Inventory & Working Capital; Supply Chain Intelligence), an intelligence engine combining internal and external data, AI Business Advisor as long-term vision. Initial customers: importers, wholesalers, distributors in Tanzania. Treated as in development and validation; strict credibility rules (no invented customers, integrations, AI capabilities, pricing, guarantees). Tagline "Intelligence that moves business forward." | Founder product handover, 2026-11-22. Website plan: `docs/website/TRADEDESK_WEBSITE_PLAN.md` |

## Confirmed: founder approval of proposals (2026-11-22)

All entries below: **CONFIRMED 2026-11-22**. "Origin" shows who proposed each one.

| ID | Decision | Origin | Reason | Alternatives considered | Risks |
|---|---|---|---|---|---|
| P-01 | Company docs in `/docs` at the project root, outside the deployable folder | Claude, 22 Nov | Netlify publishes the release folder | Separate private repo later | — |
| P-02 | Put the project under git | Claude, 22 Nov | Reviewable, reversible changes | — | — |
| P-03v2 | Year-one positioning **"Secure business systems. Intelligent operations. Connected payments."**, targeting growing, transaction-heavy businesses (inventory, customers, orders, invoicing, payments, reporting). Mobile money is an integrated capability, not the sole differentiator | Founder + ChatGPT refinement of Claude's P-03 | Broader than "mobile money"; keeps security central; uses AI where it adds value | v1: "secure business systems with mobile money built in" | Three-part line is less concrete. Test it in interviews |
| P-04v2 | Customer discovery in **wholesale & distribution** and **automotive garages & service centres**: 12–15 independent businesses each (24–30 interviews), then choose one beachhead by pain severity, frequency, economic impact, willingness to pay, accessibility and repeatability | Founder + ChatGPT | Two contrasting segments; garage access already exists | v1: 20–30 interviews, segments undecided | Confirmation bias toward garages (AutoBill); both segments could be weak |
| P-05v2 | **12-criterion product investment framework** with three stages: Research → Paid validation → Commercial product (COMPANY_ROADMAP §8) | Founder + ChatGPT expansion of Claude's 6-point gate | More rigorous; stages limit spend before evidence | v1 six-point gate | Heavier process; numeric thresholds in it are Claude's proposals |
| P-06v2 | AutoBill: the academic project is kept distinct from any commercial product. A commercial version enters Stage R only after the diploma and written IP confirmation. SmartSlot stays a showcase | Claude + founder | Academic integrity; IP clarity | Commercialise in parallel with the diploma | — |
| P-07 | Website Phase 0 fixes (WEBSITE_ROADMAP v2) | Claude | Launch blockers | — | — |
| ~~P-08~~ | ~~Netlify Forms as the first form backend~~ **SUPERSEDED by C-13; replacement proposed as P-23** | Claude | Same origin, no CSP change | Formspree; custom backend | Netlify becomes a data processor |
| P-09 | Raise minimum text sizes; fix low-contrast grey | Claude | Phone readability, WCAG AA | Leave as is | Slight change to the visual density |
| ~~P-10~~ | ~~Stay static; revisit Astro if content grows~~ **SUPERSEDED by C-12** | Claude | Fast, secure, cheap | Next.js; Astro now | Manual duplication of header and footer |
| P-11 | TZS budget bands on the enquiry form | Claude | Local buyers price in TZS | USD only | — |
| P-12 | **Paid pilots; public case-study permission as a separate opt-in agreement**, never a condition of the pilot | Founder + ChatGPT (refines Claude's v1, which bundled them) | Respects client choice; cleaner consent | Bundle in the pilot contract (v1) | Fewer case studies |
| P-13 | **Secure delivery baseline** on all software projects ([SECURE_DELIVERY_BASELINE.md](../engineering/SECURE_DELIVERY_BASELINE.md)) | Founder + ChatGPT; draft by Claude | Makes the motto real in every deliverable | Security only as a paid add-on | Adds effort to small projects. Use "N/A with reason" |
| P-14 | **Formal penetration testing kept separately scoped**, limited to qualified, authorized engagements; never implied by the baseline or the assessment | Founder + ChatGPT | Liability, honesty | — | — |
| P-15 | **Business Systems & Security Assessment** as the paid entry offer; non-intrusive (no scanning or testing); price set after discovery | Founder + ChatGPT; scope by Claude | Low-risk first purchase; leads into a build; produces market insight | Free consultation; go straight to a build | Underpricing; buyers may expect it free |
| P-16 | **Remove the public names** of Nicas Auto Center and The Wheel Africa until written consent exists | Founder + ChatGPT | Consent and reputation | Keep while consent is sought | None. Ready to implement |
| P-17 | Don't expand website service claims beyond genuine capability; run a claims review (WEBSITE_ROADMAP 0.11) | Founder + ChatGPT; review item by Claude | Trust | — | Site may look narrower |
| P-18 | Customer-discovery method, guide and scorecard per [CUSTOMER_DISCOVERY_PLAN.md](../strategy/CUSTOMER_DISCOVERY_PLAN.md) | Claude, 22 Nov | Consistent, comparable evidence | Informal conversations | — |

## Proposed (awaiting approval)

| ID | Proposal | Origin | Reason | Alternatives considered | Risks |
|---|---|---|---|---|---|
| P-19 — **CONFIRMED 2026-11-22** (founder: "B as recommended", plus the stacked work showcase) | **Homepage direction B · Mission Control**, borrowing A's stacked project showcase and calmer type scale (see `design/mockups/README.md`) | Claude, 22 Nov | Only direction whose design demonstrates systems + security + hardware; uses the existing palette; turns the security baseline into visual proof | A (closest to Cosmos, generic); C (most distinctive, light); D (serif, softer) | Can feel military if overdone; tone it down |
| P-20 — **CONFIRMED 2026-11-22** (founder: "approve P-20") | **Astro + shadcn implementation approach:** Astro static output (Netlify stays static). Tailwind v4 with the chosen tokens as the shadcn theme. shadcn/ui React components **only as islands** where interaction is needed (mobile nav Sheet, Tabs, enquiry form, Dialog); everything else is plain Astro components (zero JS). Content collections (MDX) for case studies and Insights. Self-hosted fonts. Build in a new `site/` folder; the current release stays live until the new site reaches parity | Claude, 22 Nov | Keeps the speed and security of a static site while gaining components and a content system | Full React/Next.js (server runtime, heavier); shadcn everywhere (ships unnecessary JS) | Learning curve; the CSP needs care for Astro's inline scripts; React islands add JS weight |
| P-21 — **CONFIRMED 2026-11-22** (founder: "Approve P-21") | **Overlays without Radix under the strict CSP:** build overlay components (mobile menu, dialogs) on the native `<dialog>` element, styled with the shadcn tokens. Use shadcn React components for non-overlay interactions (forms, tabs). Keep Astro's hash-based CSP (`security.csp: true`) | Claude, 22 Nov (found during build) | Radix overlays inject a per-device runtime `<style>` (scroll lock) that a hash-based CSP blocks, so the shadcn Sheet did not open. Native dialog works, gives focus trap and Escape for free, and ships ~90 KB less JS to phones | Allow `style-src 'unsafe-inline'` (weakens CSP and conflicts with Astro's hashes); Radix `modal={false}` (loses focus trapping) | Slight drift from "pure shadcn" for overlays; each new overlay needs native implementation |
| P-22 — **CONFIRMED 2026-11-22** (founder: "Approve P-22") | **Enquiry form without React:** build the Contact form as plain HTML elements styled like shadcn Input/Select/Textarea, submitted to Netlify Forms, with a small script for in-page submission. Works with JavaScript off (native POST, Netlify shows the thank-you page only after it stores the enquiry) | Claude, 22 Nov (round 2) | No framework JS on the page; works on any phone even without JS; no Radix overlays (native `<select>`), so no CSP conflict (P-21) | shadcn React form island per P-20 (≈65 KB more JS; shadcn Select is a Radix overlay blocked by the CSP) | Small drift from P-20 wording; consistent look is kept through shared token styles |
| P-23 | **Enquiry backend on Vercel:** keep every page static, add one Astro server route `/api/enquiry` (via `@astrojs/vercel`, the only part that runs as a Vercel Function). It validates input, checks the honeypot and size limits, then **emails the enquiry to the official address via Resend** (transactional email API). AkiliEngine stores nothing on a server. API key lives only in Vercel environment variables. No-JS path: native POST → redirect to `/contact/thanks/` only on success | Claude, 22 Nov | Works on Vercel; enquiries arrive in the company inbox; no third-party form vendor holding data; small, auditable code | Formspree / Web3Forms (third party stores enquiries; CSP must allow their origin; branding on free tiers); Vercel function + database (more to secure and run) | One server endpoint = attack surface (mitigated by validation, honeypot, limits); needs a Resend account and a verified sending domain, so **blocked on the domain** |
| P-24 — **CONFIRMED 2026-11-22** (founder: "Approve and build") | **TradeDesk information architecture:** new `/products` (Akili Intelligence overview) and `/products/tradedesk`; top nav becomes Capabilities · Products · Work · About · Insights ("Approach" stays on the homepage); TradeDesk kept out of the Work stack; footer Products column; Contact interest option + `?interest=tradedesk` prefill | Claude, 22 Nov | Shows the two engines side by side; avoids mixing products with engineering projects | Products as a section of Work; separate `/intelligence` URL (confusable with Akili AI) | One more nav item; "Approach" less prominent |
| P-25 — **CONFIRMED 2026-11-22** (founder: "Approve and build") | **Homepage TradeDesk feature placed after Work, before the Assessment**; hero and positioning unchanged | Claude, 22 Nov | Engine 1 is still the year-one revenue focus (P-03v2); the story flows from engineering to own products to "start here" | Feature directly under the hero (founder handover suggested "featured", no position) | Lower visibility for the product |
| P-26 — **CONFIRMED 2026-11-22** (founder: "just term it as our product"; OSIRIS is MIT-licensed) | **Intelligence engine on the website:** present it as AkiliEngine's own product, the **Akili Intelligence Engine**; OSIRIS is not named on the website. Avoid "built entirely from scratch"-type claims. **Licence compliance (MIT):** commercial use and modification are allowed and nothing has to be open-sourced, but the OSIRIS copyright and licence notice must be kept in the TradeDesk codebase and in any distributed copies (e.g. a `THIRD_PARTY_NOTICES` file) | Founder direction + licence check | MIT is permissive, so no conflict with Engine 2 IP; the notice requirement is the only obligation | Name OSIRIS publicly | Keep the notice file current as dependencies change |
| P-27 — **CONFIRMED 2026-11-22** (founder: "Approve and build") | **Validate TradeDesk through the wholesale & distribution discovery interviews** (add 3–4 import-specific questions) and use the TradeDesk CTA to recruit validation conversations | Claude, 22 Nov | Keeps TradeDesk inside the product framework (P-05v2, Stage R); no duplicate research effort | Separate TradeDesk research track | Interviews get slightly longer |

## Superseded

| ID | Was | Replaced by |
|---|---|---|
| P-03 (v1) | "Secure business systems for SMEs, with mobile money built in" | P-03v2 |
| P-04 (v1) | 20–30 interviews, segments to be chosen | P-04v2 |
| P-05 (v1) | Six-point product gate | P-05v2 |
| P-06 (v1) | AutoBill first candidate after diploma + IP | P-06v2 |

## Deferred

| ID | Item | Revisit when |
|---|---|---|
| D-01 | Swahili version of key pages | After Phase 1 content is stable |
| D-02 | Enterprise and bank pentesting offers | When qualified personnel, certifications and insurance exist |
| D-03 | Regional (non-Tanzania) market entry | After Stage 1 evidence in Tanzania |
