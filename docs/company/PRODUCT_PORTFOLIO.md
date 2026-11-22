# Product Portfolio: Engine 2 (Proprietary Products & IP)

**Source:** founder clarification of 2026-11-22 (C-15), the TradeDesk handover (C-14) and earlier decisions.
Statuses: **CONFIRMED** (founder) · **PROPOSED** · **OPEN** · **ASSUMPTION**.

```
AKILIENGINE
├── Capabilities & Services (Engine 1)      Studio · Systems · AI & Automation Engineering · Secure · Edge
└── Proprietary Products (Engine 2)
    ├── Akili Intelligence  (Business Decision Intelligence platform)
    │   └── Akili TradeDesk
    ├── AutoBill            (standalone; NOT part of Akili Intelligence)
    └── SmartSlot           (IoT parking & connected infrastructure; R&D)
```

All three products are at **Stage R (Research)** of the product investment framework (P-05v2). None has paying customers, revenue or established adoption.

---

## 1. Akili Intelligence → Akili TradeDesk (CONFIRMED, C-14)

| | |
|---|---|
| What | Business Decision Intelligence platform. TradeDesk is its first product: procurement, inventory & working-capital, and supply-chain intelligence |
| For | Importers, wholesalers, distributors. Tanzania first, East Africa next |
| Wedge (P-29) | Supplier quotation comparison + **estimated landed cost**, connected to PO-linked shipments and inventory/working capital. AI Business Advisor and prediction deferred |
| Status | **In development** (MVP being built by the founder) · stage **Build** |
| IP | Built by AkiliEngine; the intelligence engine uses OSIRIS (MIT licence: keep the notice in the codebase; not named on the website, P-26) |
| Validation | Wholesale & distribution discovery interviews, import module I1–I4, hypotheses W7–W8 (P-27) |
| Website | `/products/tradedesk` (live in the new site) |

## 2. AutoBill (CONFIRMED as a separate proprietary product, C-15)

| | |
|---|---|
| What | Standalone **garage management and billing SaaS** for independent automotive repair workshops |
| For | Independent garages and service centres. Initial market: Tanzania |
| Architecture rule | **Multi-tenant:** each garage has its own isolated workspace, employees and business records; **the backend enforces tenant isolation** |
| Payments | **Snippe** mobile-money collection (approved provider; not Selcom) |
| Status | **Diploma in Computer Engineering final-year project (NTA Level 6), in development** · stage **Build** |
| Commercialisation conditions | (1) academic project completed within its scope; (2) **IP ownership confirmed in writing**; (3) product validated with real garages |
| Case-study workshops | Nicas Auto Center and The Wheel Africa are **academic case-study workshops, not commercial customers**. Their names and logos are **not used publicly without written permission** |
| Validation | The garages & service centres discovery segment (P-04v2) is AutoBill's validation track, mirroring P-27 for TradeDesk *(proposed, P-36)* |
| Website | Today only as a Work case study (`/work/autobill`). Proposed: a product presentation (see `docs/website/PRODUCTS_PORTFOLIO_PLAN.md`) |

**Product scope, as given by the founder.** The implementation state of each item is **OPEN** (question 27), so the website presents these as *scope*, not as working features, until confirmed.

| Area | Scope |
|---|---|
| Workspaces | Multi-garage onboarding; independent tenant workspaces; garage employees |
| Customers & vehicles | Customer and vehicle management; vehicle service history |
| Workshop | Inspection and diagnosis; service jobs and job cards |
| Quotations | Quotations and customer approval |
| Billing & payments | Invoicing; full and partial payment recording; Snippe mobile-money collection; payment receipts; outstanding-balance tracking |
| Reporting | Operational and financial reporting |

## 3. SmartSlot (CONFIRMED as part of the product portfolio, C-15)

| | |
|---|---|
| What | IoT-powered parking management and connected-infrastructure development project |
| For | Car parks, buildings and site operators *(ASSUMPTION; segment not yet validated)* |
| Tech | ESP32 sensors, FastAPI, PostgreSQL, Next.js + Tailwind dashboard, SMS (planned) |
| Status | **Prototype / R&D** · stage **Build** |
| Strategy note | Earlier decision P-06v2 kept SmartSlot as a showcase/R&D asset until a paying site owner appears. Listing it in the product portfolio is consistent with that **as long as it is labelled R&D** |
| Website | `/work/smartslot` case study |

---

## Status labels (proposed for the website, P-33)

| Product | Public label | Stage tracker | Mandatory qualifier |
|---|---|---|---|
| Akili TradeDesk | In development | Build | "MVP being built; validated with real businesses before launch" |
| AutoBill | Diploma project · In development | Build | "Commercial version subject to project completion, IP confirmation and validation" |
| SmartSlot | Prototype · R&D | Build | "Not a live commercial deployment" |
| Akili Intelligence | Platform | none | "First product in development" |

## Rules that apply to every product
- No customers, revenue, adoption, pricing, testimonials, partnerships or integrations claimed unless real and approved.
- Illustrations always labelled; real screenshots replace them when they exist.
- No third-party business names or logos without written permission.
- No product numbering that implies a ranking ("Product 01"); products are presented by name.
