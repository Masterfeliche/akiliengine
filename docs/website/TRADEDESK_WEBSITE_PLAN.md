# Akili TradeDesk on the Website: Plan

**Status: IMPLEMENTED 2026-11-22** (P-24, P-25, P-26, P-27 confirmed). Evidence: `docs/website/evidence/tradedesk/`.
**Source:** founder's *Akili TradeDesk Product Handover* (received 2026-11-22). Founder statements are **CONFIRMED**; everything Claude adds is **PROPOSED**; unknown facts are **OPEN**.

---

## 1. What the repository shows today

| Question | Finding |
|---|---|
| Products page? | **None.** Projects live only under Work (`/work/<id>`). Engine 2 isn't visible on the site (noted in the original audit) |
| TradeDesk code, screenshots or assets? | **None in this repository.** The product's actual implementation can't be inspected from here, so the site can't describe any feature as working |
| Navigation | Capabilities · Work · Approach · About · Insights |
| Homepage order | Hero → Capabilities → Work (stacked cards + stage tracker) → Security baseline + Assessment → Founder note → Process |
| Reusable pieces | Stage tracker (Concept → Build → Pilot → Live), stacked showcase card, corner-bracket panels, mono labels, case-study layout, PageHeader, illustrative SVG "visuals" labelled as such |
| Enquiry form | No product option. **Form backend is pending P-23**, so demo / early-access requests can't be delivered yet |

## 2. Recommended information architecture

```
AkiliEngine (company)
├── Capabilities  /capabilities/<slug>  Engine 1: engineering services (5 divisions)
├── Products      /products              Engine 2: Akili Intelligence platform overview   ← NEW
│   └── Akili TradeDesk  /products/tradedesk   first product                              ← NEW
├── Work          /work/<id>             engineering projects (SmartSlot, AutoBill, AI Lab)
├── About · Insights · Contact
```

- **Top nav:** Capabilities · **Products** · Work · About · Insights. "Approach" leaves the top nav; it stays on the homepage and on every capability page. This keeps the nav at 5 items and shows the two engines side by side: *Capabilities* (we build for you) and *Products* (we build our own).
- **`/products` = Akili Intelligence.** A short platform page: what Business Decision Intelligence means, the hierarchy (AkiliEngine → Akili Intelligence → TradeDesk), and TradeDesk as the first product. It should not imply other products exist yet.
- **TradeDesk stays out of the Work stack.** Work is engineering projects; mixing a product in would blur the two engines.
- **Homepage feature:** a new "Products" section placed **after Work, before the Assessment**. The story reads "we engineer systems → we build our own products → start with an assessment". Hero and positioning stay unchanged: Engine 1 is still the year-one revenue focus (P-03v2), so the product shouldn't replace the services message at the top.
- **Footer:** add a Products column. **Contact:** add "Akili TradeDesk: early access / demo" to "What do you need?" and support `/contact?interest=tradedesk` prefill.

## 3. TradeDesk landing page (`/products/tradedesk`)

Follows the founder's 9 sections, plus two additions (★) that the handover's own rules call for.

| # | Section | Content source | Visual |
|---|---|---|---|
| 1 | **Hero:** "Akili TradeDesk", tagline *Intelligence that moves business forward*, one-line proposition, honest status chip + stage tracker, CTA | CONFIRMED (name, tagline, proposition) · OPEN (status) | Illustrative "decision desk" dashboard: landed-cost comparison, stock-risk list, shipment strip. Labelled **"Illustrative interface · sample data"** |
| 2 | **The problem:** an importer in Dar es Salaam juggling spreadsheets, WhatsApp, email quotes, freight portals, exchange rates and manual cost sums | CONFIRMED (handover §3) | "Fragmented desk" diagram: 7 disconnected sources around one unanswered question |
| 3 | **The solution:** one connected view of internal records + external intelligence | CONFIRMED | Same diagram, now connected through one core (an animated state change, honouring reduced motion) |
| 4 | **Three capabilities:** Procurement Intelligence · Inventory & Working Capital Intelligence · Supply Chain Intelligence (scope + business value each) | CONFIRMED (§4), with the handover's own caveats kept in the copy | One illustrative panel per capability (quote comparison; stock & capital exposure; shipment milestones) |
| 5 | **Akili Intelligence Engine:** internal sources + external sources → validate · combine · analyse → insights | CONFIRMED (§5) | Two-column source diagram flowing into the engine, B-style HUD |
| 6 | **AI Business Advisor:** "the long-term decision experience" | CONFIRMED as **vision** (§6) | Illustrative chat. The sample answer shows **sources, "fact vs estimate" tags and a "missing data" note**, demonstrating the trust rules. Labelled **"Product vision · not yet available"** unless the founder confirms otherwise |
| 7 | **Who it's for:** importers, wholesalers, distributors first; retail, manufacturing, logistics later; Tanzania first, East Africa next | CONFIRMED (§7) | Segment cards |
| ★8 | **How it differs from POS / accounting / ERP:** "records what happened" vs "helps decide what to do", a 3-row comparison (stock, quotations, shipments) | CONFIRMED (§8) | Two-column comparison table |
| ★9 | **Data, trust & security:** provenance on every insight, facts vs estimates, uncertainty shown, missing data flagged; tenant isolation, access control, secure delivery baseline | CONFIRMED rules (§6, §10) + confirmed baseline (P-13) | Checklist panel (reuses the baseline "console" style) |
| 10 | **Benefits:** better visibility, more informed purchasing, reduced uncertainty. No guarantees, no numbers | CONFIRMED (§9), worded per §10 | Three statements |
| 11 | **CTA:** "Request a demonstration" / "Join early access" → `/contact?interest=tradedesk` | OPEN: is there a real early-access programme? | Bracket CTA |

**Status language rule (from §10):** the page shows exactly one status, chosen by the founder, from *Product initiative*, *In development* or *Early access*. "Early access" is used only if a real programme exists (who can join, what they get, how we follow up).

## 4. New visual assets

All built in-house as SVG/HTML in the existing B style, each carrying a visible "Illustrative · sample data" label, with placeholder names ("Supplier A/B/C", "Product 104") and no real company names, prices, rates or ports presented as live.

1. TradeDesk wordmark lockup: type-based "AKILI TRADEDESK" in Geist, with an "Akili Intelligence" eyebrow (no new logo needed now)
2. Hero decision-desk dashboard
3. Fragmented → connected desk diagram (problem/solution)
4. Three capability panels
5. Intelligence-engine source diagram
6. AI Advisor illustrative conversation
7. Homepage product feature card (a compact version of #2)

**Replace with real screenshots** as soon as a working build exists.

## 5. Confirmed vs proposed vs open

**CONFIRMED (founder handover):**
- Product name, tagline, Engine 2 placement, hierarchy
- The problem, the three capabilities and their scope, the intelligence engine's internal and external sources
- The AI Advisor as part of the vision, target segments and market order, the differentiation from ERP
- The credibility rules (§10)

**PROPOSED (Claude):**
- The IA and URLs
- Removing "Approach" from the top nav
- Homepage placement after Work
- The two added sections (★8, ★9)
- All page copy beyond the handover text, and the visual approach
- The validation link in §6 below

**ANSWERED (founder, 2026-11-22):** MVP in development → stage **Build**; status label **In development**; OSIRIS = the open-source intelligence tool used as the engine; built by AkiliEngine; illustrative figures in **TZS and USD**. OSIRIS is MIT-licensed; the website presents the **Akili Intelligence Engine** as AkiliEngine's product and does not name OSIRIS (P-26 confirmed). Still open: naming overlap (default: keep both, explain on `/products`).

**OPEN (original list):**
1. **Current state:** what exists today (designs, prototype, code, data model)? Which stage: Concept or Build?
2. **Status label:** Product initiative, In development, or Early access? If early access, what does it include?
3. **OSIRIS:** what is it, and is there an agreement to use it? *Recommendation:* don't name OSIRIS (or any source) publicly until there's a written agreement or a working integration. Describe it as "external market, currency, trade and logistics sources (being evaluated)".
4. **Naming overlap:** *Akili AI* (services division) vs *Akili Intelligence* (product platform). Visitors may confuse them. Keep both and explain them on `/products`, or rename one?
5. **Ownership:** is TradeDesk being built entirely by AkiliEngine (clear IP), or with partners?
6. **Currency and units** for illustrative figures: TZS, USD, or both?

## 6. Strategic note (advisor)

TradeDesk targets **importers, wholesalers and distributors**, which overlaps directly with the confirmed discovery segment **wholesale & distribution** (P-04v2) and its hypotheses (stock variance W1, debtors W2, payment reconciliation W3, owner reporting W4).

- **Opportunity:** use the 12–15 wholesale interviews to validate TradeDesk's core problems (supplier selection, landed cost, replenishment, working capital). Add 3–4 import-specific questions to the guide. This keeps TradeDesk inside the confirmed product framework (P-05v2, Stage R → V) instead of beside it.
- **Website role:** the TradeDesk page should **recruit validation conversations** ("help shape TradeDesk") rather than imply a finished product. Its CTA can feed the discovery long list.
- **Risk:** featuring a product prominently before it works can confuse SME buyers about what AkiliEngine sells today, and stretches founder time across Engine 1 delivery, the diploma, discovery and a product. Keeping TradeDesk after Work on the homepage, with honest status, manages the first risk; the second is a founder decision.

## 7. Implementation plan (after approval)

1. **Data:** `src/data/products.ts` holding the Akili Intelligence and TradeDesk content, status and stage in one place, so the homepage, `/products` and the TradeDesk page never disagree.
2. **Visuals:** 7 SVG components in `src/components/visuals/tradedesk/`, labelled illustrative.
3. **Pages:** `/products` and `/products/tradedesk`, using the existing PageHeader, StageTracker, panels and tokens. No new design system.
4. **Homepage:** a `ProductFeature.astro` section after `WorkStack`.
5. **Navigation:** nav, footer and Contact (interest option + `?interest=` prefill via a small CSP-safe script).
6. **Verify:** build; desktop and phone screenshots; link and anchor crawl; CSP violations; tap targets; check that every illustrative visual carries its label.
7. **Docs:** decision log, open questions, handover. One commit per step group.

Estimated effort: one working session for 1–6 once the open questions (especially #1–#3) are answered. Placeholders can be used for #4–#6.

---

## 8. Implementation record (2026-11-22)

- **Content:** `site/src/data/products.ts` is the single source for the homepage feature, `/products` and `/products/tradedesk`.
- **Visuals:** `site/src/components/tradedesk/` holds MockFrame, DeskDashboard, SourcesDiagram, CapabilityMock, EngineDiagram and AdvisorMock. Every interface carries a visible "Illustrative / sample data" caption, and the Advisor is labelled "Product vision · not yet available". Sample figures are internally consistent: USD 2,675 landed = USD 5.35/unit; all TZS figures use the sample rate 1 USD = 2,600 TZS.
- **Pages:**
  - `/products`: hierarchy, and the Akili AI vs Akili Intelligence distinction.
  - `/products/tradedesk`: hero, philosophy, problem/solution, 3 capabilities, engine, advisor vision, segments, vs ERP, trust rules, benefits, CTA.
- **Navigation and contact:**
  - Nav: Capabilities · Products · Work · About · Insights.
  - Homepage `ProductFeature` after Work.
  - Contact: "Import & trading" industry, a TradeDesk interest option, and `?interest=tradedesk` prefill.
- **CTA wording:** "Help shape TradeDesk", consistent with P-27, rather than "request a demo" (the MVP isn't demo-ready, as far as we know).
- **Discovery guide:** import module I1–I4 and hypotheses W7–W8 added; at least 5 interviewees must import directly.
- **Verified:**
  - Build passes (17 pages); 54 internal links and anchors resolve; one `<h1>` and the CSP on every page.
  - No inline `style` attributes; all 7 mock frames carry their label; OSIRIS appears nowhere.
  - At 375px: no overflow, no CSP violations, no tap targets under 24px.
  - The contact prefill works.
- **Not tested:** real devices, Lighthouse, and enquiry delivery (P-23 pending).

---

## 9. Assessment: does the page communicate the wedge? (2026-11-22, for P-31)

**Short answer: no.** The page presents TradeDesk as a broad three-part platform. Landed-cost intelligence is visible but isn't the lead.

**Evidence (measured on the built page, 1,518 words):**

| Signal | Count / finding |
|---|---|
| "landed" mentions | **9** |
| inventory / stock mentions | **33** |
| shipment mentions | 23 |
| Section headlines mentioning landed cost or quotations | **0 of 9** |
| Hero proposition | "procurement, inventory and supply-chain intelligence": all three equal |
| Capabilities section | Three equal-size cards ("Three capabilities. One intelligence layer.") |
| AI Advisor (to be deferred, P-29) | A full section with its own large headline, ("Ask your business a question") |
| Problem section | Six fragmented tools; landed cost is one of six |
| CTA | "Help shape TradeDesk", but doesn't say it's a 20–30-minute conversation and not product access |
| What works already | The hero dashboard's largest card **is** the quotation comparison, and its worked example ("lowest quote ≠ lowest cost") is the strongest moment on the page |

**Proposed refinements (P-31, only if approved):**

1. **Hero, led by the wedge:** headline idea *"Know what it will really cost before you buy."* The tagline stays; the proposition names landed cost first, then "connected to shipments and stock".
2. **New section straight after the problem: "The cheapest quote isn't always the cheapest stock."** A large worked example (quote → freight → duties → clearing → estimated landed cost, two suppliers side by side, TZS and USD, clearly labelled sample), plus how the estimate is built and its limits.
3. **Capabilities re-weighted:**
   - **Quotation & landed-cost intelligence**, marked *First*, large.
   - **PO-linked shipments** and **Inventory & working capital**, marked *Connected in the MVP*, smaller, each shown linking back to the purchase.
4. **AI Advisor and prediction moved into a short roadmap strip:** *Now (validating) → MVP (wedge + connected capabilities) → Later (Business Advisor, prediction).* No dates. The illustrative chat is removed from this page and kept in the repo for later.
5. **CTA copy:** "Book a 20–30-minute discovery conversation. We're learning how importers buy today; this is not access to the product." Hidden or disabled on the live site until P-23 delivers enquiries.
6. **Homepage feature lead** rewritten around landed cost; **/products** summary aligned.
7. **Problem section** kept, with its question changed to "What will this really cost us?"

Estimated effort: about half a session. No design-system changes.

---

## 10. Wedge refinement implemented (2026-11-22, P-28–P-31 confirmed)

**Page changes:**
- **Hero:** "Know what it will really cost before you buy." with the tagline kept, a wedge-led proposition, and the CTA note "A 20–30-minute discovery conversation… This is not access to the product."
- **New `#landed-cost` section:** "The cheapest quote isn't always the cheapest stock", with a two-supplier worked example. Supplier B has the lowest quote but the higher estimated landed cost (USD 2,810 vs 2,675; Δ USD 135 ≈ TZS 351,000). It shows how the estimate is built, plus its limits.
- **Capabilities:** quotation & landed cost marked **First**; PO-linked shipments and inventory & working capital marked **Connected in the MVP**.
- **Advisor:** the section and illustrative chat were removed from the page (the component stays in the repo for later). The advisor appears only in the **Now → MVP → Later** roadmap.
- **Problem section:** now asks "What will this really cost us?".
- **Elsewhere:** the homepage feature and `/products` lead with landed cost; `/products` labels the platform as "Proprietary products"; the contact option is now "Akili TradeDesk: discovery conversation".

**Rename (P-30):** "Akili AI" → **AI & Automation Engineering** across the site (URL `/capabilities/ai` unchanged). Visual note: the longer name wraps to two lines on the homepage capability tile.

**Measured change on the page:**

| | Before | After |
|---|---|---|
| "landed" | 9 | 19 |
| "quot" | 13 | 27 |
| inventory/stock | 33 | 20 |
| advisor | 4 | 2 |
| headlines on cost/quotes | 0/9 | 3/9 |

**Verified:**
- Build passes (17 pages); 54 links OK.
- One `<h1>` and the CSP on every page; no inline styles; every illustration labelled; no "Akili AI" left.
- At 375px: no overflow, no CSP violations, no small tap targets.

**P-28 launch rule:** the TradeDesk CTA must not be published until enquiry delivery works (P-23).
