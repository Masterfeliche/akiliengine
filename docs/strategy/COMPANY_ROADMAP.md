# Company-Building Roadmap: First Commercial Moves (v2)

**Status: CONFIRMED** (v2 approved by the founder 2026-11-22). Numeric thresholds are approved as starting values, to be revisited with real evidence. Market statements remain **ASSUMPTIONS** until validated.
**Versions:** v1 2026-11-22 (Claude) → v2 2026-11-22 (founder + ChatGPT refinements, written up by Claude)
Read with [COMPANY_OVERVIEW.md](../company/COMPANY_OVERVIEW.md) and [CUSTOMER_DISCOVERY_PLAN.md](CUSTOMER_DISCOVERY_PLAN.md).

---

## 1. Starting position

Exists: identity, an honest website, AutoBill (diploma project, in development), SmartSlot (prototype), founder skills across web, backend, IoT and AI tooling, and the Snippe payment choice.

Not yet confirmed (see [OPEN_QUESTIONS.md](../management/OPEN_QUESTIONS.md)): registered entity, paying clients, team, portfolio with outcomes, security credentials, contact channel.

Central risk: **breadth without proof.** Keep the five divisions as brand architecture; sell narrowly.

## 2. Year-one positioning (CONFIRMED v2)

> **Secure business systems. Intelligent operations. Connected payments.**

**Target customer (hypothesis):** growing, **transaction-heavy** businesses with operational complexity across inventory, customers, orders, invoicing, payments and reporting.

- *Secure business systems:* Akili Systems + Studio build the system; the secure delivery baseline (§5) applies to every project.
- *Intelligent operations:* Akili AI is applied where it measurably helps, e.g. reorder suggestions, debtor follow-up, document capture and reporting. It's not the headline.
- *Connected payments:* mobile-money and bank integration is **one integrated capability where relevant**, not the sole differentiator.

Akili Secure and Akili Edge remain real capabilities and stay on the website, but they aren't the year-one sales lead.

## 3. Offer ladder (CONFIRMED)

| Step | Offer | What the customer gets | Notes |
|---|---|---|---|
| 1 | **Business Systems & Security Assessment** (paid, fixed scope) | A structured review of how orders, stock, invoicing, payments and reporting work today; where time, money and data are lost; a basic security and data-handling hygiene review; a prioritised improvement roadmap; a fixed quote for the next step | Entry offer. **Non-intrusive:** interviews, observation and configuration review using the client's own access. **No** scanning, exploitation or testing of systems. Price: to be set after discovery interviews (no figure invented). Option: credit the fee against a build |
| 2 | **System build** (fixed-scope phases) | A business system for the highest-value problems from the assessment, built to the secure delivery baseline | Milestone payments; written change-request process |
| 3 | **Support & improvement retainer** | Maintenance, monitoring of what we actually operate, small improvements | Engine 1 recurring revenue. Only promise what we can operate |
| — | **Formal penetration testing** | Separately scoped, written authorization, rules of engagement | Only for qualified, authorized engagements; never bundled implicitly into steps 1–3 |

## 4. Customer discovery (CONFIRMED, see the full plan)

- Two research-hypothesis segments: **wholesale & distribution** and **automotive garages & service centres**.
- 12–15 independent businesses per segment → **24–30 interviews**.
- Goal: choose **one primary beachhead** on pain severity, frequency, economic impact, willingness to pay, accessibility and repeatability, using one consistent scorecard.
- Neither segment is a market commitment. If both score weakly, the result is "neither yet", and that's a valid outcome.
- Bias guard: the garage segment overlaps with AutoBill, so it carries founder-confirmation-bias risk. The scorecard and evidence-quality rules in the plan are there to counter it.

## 5. Secure delivery baseline (CONFIRMED)

Every software project follows a minimum security standard, defined in [SECURE_DELIVERY_BASELINE.md](../engineering/SECURE_DELIVERY_BASELINE.md). It's what makes "Securing the Future" true in every deliverable. It's a delivery standard, **not** a penetration test and not a security certification, and must never be marketed as either.

## 6. First clients and contracts (CONFIRMED)

- **Paid pilots, never free.** The pilot price may be reduced, with that reduction written into the contract.
- **Case-study permission is a separate, opt-in agreement.** The pilot is never conditional on it. The client can approve wording before publication and withdraw future use.
- Templates needed before the first invoice: assessment proposal, statement of work, services contract (IP, milestones, change requests, confidentiality, data handling), case-study consent form, security-testing authorization letter (for formal tests only), invoice. A Tanzanian lawyer reviews them once.
- Pricing: TZS-first bands, set from discovery evidence, with a minimum engagement size.

## 7. Repeatable delivery (Stage 2)

- A reusable starter kit: auth and roles, multi-tenancy, payments module, audit log, reporting, admin. It must be built from code AkiliEngine clearly owns.
- Standard assessment toolkit: questionnaire, process-map template, report template.
- Track hours per phase, price vs cost and change requests from the first engagement.

## 8. Product investment framework (CONFIRMED v2: 12 criteria, 3 stages)

### The twelve criteria

| # | Criterion | Evidence that satisfies it |
|---|---|---|
| 1 | Defined customer segment | A one-sentence segment definition with size band, location and inclusion rules |
| 2 | Identified economic buyer | The person who approves the spend is named by role; at least 3 such people interviewed |
| 3 | Verified problem | The same problem described unprompted by ≥5 businesses, with past examples |
| 4 | Quantified economic impact | TZS estimate of loss or cost (time, leakage, bad debt, stock loss) from ≥5 businesses, with method stated |
| 5 | Existing alternatives & competitors | Named alternatives (including Excel, paper and WhatsApp), their prices, and why they fall short |
| 6 | Paid validation | ≥2–3 businesses have paid (assessment, pilot or pre-order). Statements of intent don't count |
| 7 | Product repeatability | ≥70% of pilot scope is common across customers *(starting value)*; customisation listed separately |
| 8 | Market access & distribution | A repeatable acquisition channel is tested, with a rough cost per customer |
| 9 | Complete unit economics | Price, hosting, payment fees, support, onboarding and acquisition cost per customer, in TZS; gross margin estimated |
| 10 | Operational feasibility | Who builds, onboards and supports; hours available; what happens when the founder is unavailable |
| 11 | Security, compliance & IP ownership | Data-protection obligations assessed, secure baseline applied, any fiscal or tax-integration needs identified, **IP ownership confirmed in writing** |
| 12 | Retention, measurable outcomes & investment capacity | Pilot usage and outcome metrics defined and measured over ≥8 weeks *(starting value)*; time and money for the next stage available without endangering Engine 1 |

### Three investment stages

| Stage | Allowed investment | Entry requires | Exit / next-stage requires |
|---|---|---|---|
| **R: Research** | Founder time only, capped weekly (cap set by founder). No product build beyond throwaway prototypes | A written hypothesis | Criteria 1–5 met |
| **V: Paid validation** | Pilot build for paying customers; capped hours and cash | Criteria 1–5 | Criteria 6–8 met; 9–11 drafted |
| **C: Commercial product** | Dedicated, budgeted product investment; pricing, onboarding, support | Criteria 1–11 met | Criterion 12 is reviewed on an ongoing basis (continue / adjust / stop) |

Stage caps are set by the founder. No figures are proposed here, because no baseline exists yet.

### Products in this framework

- **AutoBill: academic project ≠ commercial product.** The diploma version is completed within its academic scope and assessed as such. Any commercial version is a **separate decision**. It enters Stage R only after the diploma and after IP ownership is confirmed. Garage discovery interviews are AkiliEngine market research, not diploma research. Keep their data and consent separate.
- **SmartSlot:** a showcase and R&D asset. Not in the framework until a paying site owner is found.
- **Discovery may also produce a different product candidate**, e.g. wholesale inventory and debtor management. That would enter at Stage R like anything else.

## 9. Staging against the blueprint (exit criteria; starting values)

| Stage | Exit criteria |
|---|---|
| 0 Foundation | Registered entity, domain, email, working enquiry form, contract templates, bank/mobile-money account, bookkeeping |
| 1 Validation | 24–30 interviews scored; beachhead chosen; ≥3 paid assessments or pilots; ≥1 opt-in case study |
| 2 Repeatable | ≥1 retainer; starter kit reused on ≥2 projects; delivery not dependent on the founder alone |
| 3 Productisation | One product at Stage C with paying customers and retention data |

## 10. Risks

1. Founder bandwidth (diploma, discovery, website, admin).
2. Security liability. Keep the assessment non-intrusive and keep formal testing separate and authorized.
3. Underpricing the assessment, which anchors all later prices.
4. Confirmation bias toward garages because of AutoBill.
5. Over-claiming in sales conversations or on the website.
