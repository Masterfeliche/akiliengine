# Products Portfolio on the Website: Proposal

**Status: IMPLEMENTED 2026-11-22** (P-32–P-36 confirmed). Evidence: `docs/website/evidence/portfolio/`.
Decisions: P-32 (Products page), P-33 (labels), P-34 (homepage), P-35 (Work vs Products), P-36 (AutoBill page + validation). Open: Q27–Q30.
Source of product facts: [PRODUCT_PORTFOLIO.md](../company/PRODUCT_PORTFOLIO.md).

---

## 1. Audit of the current Astro site

| Where | What it says today | Problem |
|---|---|---|
| `/products` | Titled "Business decision intelligence, built by AkiliEngine." Hierarchy AkiliEngine → Akili Intelligence → TradeDesk ("Product 01"). Only TradeDesk is shown | Reads as if TradeDesk is the only product; "Product 01" implies a ranking |
| Homepage `ProductFeature` | "We also build our own products." followed by TradeDesk only | Same problem, on the most-visited page |
| Homepage `WorkStack` | SmartSlot (Prototype), AutoBill (Diploma project), AI Lab (Exploration) as engineering work | AutoBill and SmartSlot appear only as engineering work, never as products |
| `/work/autobill` | Problem, context, architecture (tenant isolation, Snippe), security, status | Good engineering story; no product positioning for garage owners |
| Contact form | Product option only for TradeDesk | No way to express interest in AutoBill |
| Garage names / Selcom | 0 mentions on the site | ✓ Compliant |

## 2. Proposed product hierarchy (as shown on the site)

```
AkiliEngine
├── Capabilities & services    (nav: Capabilities)  Engine 1
└── Products                   (nav: Products)      Engine 2
    ├── Akili Intelligence  ·  Business Decision Intelligence platform
    │   └── Akili TradeDesk  ·  importers, wholesalers, distributors
    ├── AutoBill            ·  independent automotive workshops
    └── SmartSlot           ·  parking & connected infrastructure (R&D)
```
AutoBill sits beside Akili Intelligence, not under it. No product numbers.

## 3. Status labels (P-33)

| Product | Status chip | Stage tracker | Line always shown with it |
|---|---|---|---|
| Akili TradeDesk | **In development** | Build | MVP being built; validated with real businesses before launch |
| AutoBill | **Diploma project · In development** | Build | Commercial version subject to completing the academic project, confirming IP ownership and validating with garages |
| SmartSlot | **Prototype · R&D** | Build | Not a live commercial deployment |
| Akili Intelligence | **Platform** | — | First product in development |

## 4. `/products`: proposed structure and content (P-32)

```
┌ PageHeader ─────────────────────────────────────────────────────────┐
│ [ Products ]                                                        │
│ "Products we build and own."                                        │
│ Intro: alongside client engineering, AkiliEngine is developing its  │
│ own products for problems we see repeatedly. Each is validated      │
│ with real businesses before launch.                                 │
└─────────────────────────────────────────────────────────────────────┘
┌ Portfolio overview: 3 equal tiles ──────────────────────────────────┐
│ Akili Intelligence →     │ AutoBill                  │ SmartSlot    │
│ Akili TradeDesk          │ Garage management &       │ IoT parking &│
│ Importers · wholesalers  │ billing · independent     │ connected    │
│ In development · ●Build  │ workshops · Diploma proj. │ infra · R&D  │
└─────────────────────────────────────────────────────────────────────┘
┌ Section A: Akili Intelligence (platform) → Akili TradeDesk ─────────┐
│ Platform line + distinction from AI & Automation Engineering        │
│ TradeDesk: "Know what it will really cost before you buy."          │
│ 3 wedge bullets · status · compact dashboard (illustrative)         │
│ [Explore TradeDesk →]                                               │
└─────────────────────────────────────────────────────────────────────┘
┌ Section B: AutoBill (visual on the left, alternating) ──────────────┐
│ "Run the workshop. Get paid. Know what's outstanding."              │
│ For independent automotive repair workshops in Tanzania             │
│ Scope in 5 groups (labelled "Product scope" until Q27 answered):    │
│  Workspaces · Customers & vehicles · Workshop jobs · Quotes &       │
│  approval · Billing & payments (Snippe) · Reporting                 │
│ Trust callout: each garage has its own isolated workspace, staff    │
│ and records; isolation enforced in the backend                     │
│ Status chip + tracker + commercialisation line                      │
│ [About AutoBill →]  [Engineering case study]                        │
│ Visual: existing sample-invoice illustration, labelled              │
└─────────────────────────────────────────────────────────────────────┘
┌ Section C: SmartSlot (smaller panel) ───────────────────────────────┐
│ "Parking availability from connected sensors."                      │
│ For car parks, buildings and site operators · R&D                   │
│ ESP32 · FastAPI · PostgreSQL · dashboard · status · tracker         │
│ [Engineering case study]   Visual: parking illustration, labelled   │
└─────────────────────────────────────────────────────────────────────┘
┌ How we decide what to build (optional, recommended) ────────────────┐
│ Research → Paid validation → Commercial product (P-05v2)            │
│ "Every product starts in research. None is commercially launched    │
│  yet."                                                              │
└─────────────────────────────────────────────────────────────────────┘
┌ CTA ────────────────────────────────────────────────────────────────┐
│ "Importer or garage owner? Help shape what we build."               │
│ [Help shape TradeDesk] [Help shape AutoBill]                        │
│ 20–30-minute discovery conversation · not product access            │
│ (Published only once enquiry delivery works: P-28 / P-23)           │
└─────────────────────────────────────────────────────────────────────┘
```

**Draft AutoBill copy (for approval):**
- **Headline:** "Run the workshop. Get paid. Know what's outstanding."
- **Positioning:** "AutoBill is a garage management and billing platform for independent automotive repair workshops: customers and vehicles, inspections and job cards, quotations, invoices and mobile-money payments in one place."
- **Isolation line:** "Every garage works in its own isolated workspace, with its own staff and records; the system keeps each garage's data separate."
- **Status line:** "AutoBill began as a Diploma in Computer Engineering final-year project and is in development. A commercial version will follow completion of the project, confirmation of ownership and validation with garages."

## 5. Homepage product section (P-34)

Same position as today: Hero → Capabilities → Work → **Products** → Assessment → Founder → Process.

```
[ Products ]  "We also build our own products."
Supporting: "Alongside client work, we're developing products for problems we see again and again. Each is validated with real businesses first."

┌ TradeDesk ─────────┐ ┌ AutoBill ──────────┐ ┌ SmartSlot ─────────┐
│ Akili Intelligence │ │ Garage management  │ │ IoT parking ·      │
│ Importers & whole- │ │ & billing ·        │ │ connected infra    │
│ salers             │ │ independent        │ │                    │
│ "Know the real     │ │ workshops          │ │ "Parking           │
│ cost before you    │ │ "Run the workshop. │ │ availability from  │
│ buy."              │ │ Get paid."         │ │ connected sensors."│
│ [mini dashboard]   │ │ [mini invoice]     │ │ [mini bays]        │
│ In development ●   │ │ Diploma project ●  │ │ Prototype · R&D ●  │
│ Explore →          │ │ Explore →          │ │ Case study →       │
└────────────────────┘ └────────────────────┘ └────────────────────┘
                     [ See all products → /products ]
```
Three equal cards (stacking on phones). Each card shows its stage tracker. Illustrations reuse existing components in compact form, each labelled.

## 6. Work vs Products (P-35)

Both views stay, with different jobs:
- **Work** (Engine 1 proof): "how we engineered it": architecture, security, stack, stage. Card link: "Engineering case study". Copy trimmed to engineering facts.
- **Products** (Engine 2): "what it does, for whom, status". Card link: "Product page" or "Explore".
- Cross-links both ways. When real client projects exist, they take over the Work stack and products leave it.

## 7. Other changes (on approval)
- `/products/autobill`: new page (P-36). Hero, the problem in garages (paper job cards, unbilled parts, partial payments, unclear balances), the scope groups, trust (isolation, server-confirmed Snippe payments, roles), status & conditions, garage-owner discovery CTA.
- SmartSlot: no product page yet (Q29); links to `/work/smartslot`.
- Contact: add "AutoBill: discovery conversation"; `?interest=autobill` prefill.
- Footer: a Products column listing all three.
- Data: extend `src/data/products.ts` with `autobill` and `smartslot`, so the homepage, `/products` and the product pages share one source.

## 8. New visual assets
None strictly required. The existing AutoBill (sample invoice) and SmartSlot (parking bays) illustrations already exist and are labelled. Optional: a compact "job card → quotation → invoice → payment" flow illustration for the AutoBill section. Replace everything with real screenshots once available.

## 9. Confirmed vs proposed vs open
- **CONFIRMED (founder, C-15):**
  - The portfolio and its hierarchy.
  - AutoBill as a standalone product, with its scope, market, tenant isolation, Snippe and status conditions.
  - The academic status of the garages and the ban on using their names.
  - SmartSlot as a development project.
  - Homepage placement after Work, with accurate labels.
- **PROPOSED (Claude):**
  - Page and homepage structure, the status-label wording, all drafted copy and headlines.
  - Equal homepage cards, the Work/Products split, the AutoBill page, the decision-framework strip, contact and footer changes.
- **OPEN:**
  - Q27: which AutoBill features are implemented.
  - Q28: whether IP ownership is confirmed in writing.
  - Q29: whether SmartSlot gets a product page.
  - Q30: the Work/Products approach.

## 10. Implementation plan (after approval)
1. Data: `autobill` and `smartslot` in `products.ts`.
2. `/products` rebuilt as a portfolio.
3. `ProductPortfolio.astro` replaces `ProductFeature.astro` on the homepage.
4. `/products/autobill`.
5. Work card copy trimmed and cross-links added.
6. Contact, footer.
7. Verify (build, links, CSP, labels, phone), docs, handover, commit.

Estimated: one working session.

---

## 11. Implementation record (2026-11-22)

**Defaults used for unanswered questions:**
- Q27: AutoBill features shown as "Product scope".
- Q28: AutoBill described as in development, with its conditions.
- Q29: no SmartSlot product page.
- Q30: both Work and Products views kept (P-35).

**What was built:**
- **Data:** `portfolio`, `autobill` and `smartslot` added to `site/src/data/products.ts`.
- **Shared components:** `ProductCard.astro` and `ProductIllustration.astro`. Every illustration is labelled; cards use the compact landed-cost panel for TradeDesk.
- **`/products`:** portfolio header, three overview cards, one section each for TradeDesk (under Akili Intelligence), AutoBill (standalone) and SmartSlot (R&D, dashed panel), the decision-framework strip, and two discovery CTAs.
- **`/products/autobill`:** hero; the garage problem; an 8-step job flow; 6 scope groups labelled as being built; trust rules; status with the 3 commercialisation conditions; garage-owner CTA. No third-party names.
- **Homepage:** `ProductPortfolio.astro` replaces the TradeDesk-only feature. Three equal cards with equal height and aligned status rows, plus "See all products".
- **Work (P-35):** engineering-focused summaries, "Engineering case study" links, and cross-links to the product pages from the Work cards and case studies.
- **Also:** contact option "AutoBill: discovery conversation" with `?interest=autobill` prefill; footer Products column; "Product 01" numbering removed everywhere.

**Fixes found during verification:**
- The TradeDesk card illustration was too tall, so cards use the compact landed-cost panel.
- Stage trackers now wrap on narrow screens.
- An AutoBill grid column couldn't shrink (now `minmax(0,1fr)`).
- A long button label overflowed at 320px (now shortened).

**Verified:**
- Build passes (18 pages); 60 internal links and anchors resolve.
- One `<h1>` and the CSP on every page; no inline styles; all illustrations labelled.
- No mentions of the garage names, Selcom, OSIRIS, "Product 0x" numbering or "AutoBill supports".
- 13 pages at 320 and 375px: no overflow, no CSP violations. The only small tap target is an inline link in running text (exempt).

**Not tested:** real devices, Lighthouse, enquiry delivery (P-23).
