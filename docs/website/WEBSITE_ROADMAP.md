# Website Roadmap

**Status: CONFIRMED** (approved by the founder 2026-11-22). Not yet implemented. Phase 0 items needing founder input (domain, contact details, form recipient) stay blocked until provided.
**Versions:** v1 2026-11-22 → v2 2026-11-22 (founder + ChatGPT refinements) · Basis: [WEBSITE_AUDIT.md](WEBSITE_AUDIT.md), [COMPANY_ROADMAP.md](../strategy/COMPANY_ROADMAP.md)

Principles:
1. Keep the approved visual direction and the static HTML/CSS/JS stack.
2. Fix what blocks trust and conversion first, then deepen content.
3. **Never expand service claims beyond what AkiliEngine can genuinely deliver.** Where current claims exceed proven capability, narrow them (see 0.11).

---

## Phase 0: Launch blockers (needed before the site is shared with prospects)

| # | Item | Why | Needs founder? |
|---|---|---|---|
| 0.1 | `git init` + first commit of the release as-is | Every later change becomes reviewable and reversible | Approval |
| 0.2 | Publish an official contact channel (business email on the domain; WhatsApp Business number recommended for Tanzania) | Today a prospect cannot reach the company | **Yes: provide details** |
| 0.3 | Real form delivery. ~~Recommended: Netlify Forms~~ **Hosting is Vercel (C-13); see P-23.** Originally: (same origin, so the CSP stays as is; free tier ~100 submissions/month; spam honeypot). Show "sent" only after the server confirms | Blueprint Part 13: never claim a submission succeeded without backend confirmation | Yes: choose host and recipient |
| 0.4 | Update the privacy notice for form submissions (what is collected, who receives it, retention). Check against Tanzania's Personal Data Protection Act 2022 *(ASSUMPTION: applicability to be confirmed with a lawyer)* | Legal and trust | Yes: review |
| 0.5 | Domain → canonical tags, absolute `og:url`, a 1200×630 `og:image`, `sitemap.xml`, `Sitemap:` in robots.txt | SEO and link previews on WhatsApp/LinkedIn | Yes: domain |
| 0.6 | Fix `404.html` to use root-relative asset paths | Unstyled 404 on nested URLs | No |
| 0.7 | Align About with the blueprint: new vision wording; add value 6, **Integrity and Trust** | Blueprint is now the confirmed source | Approve wording |
| 0.8 | **Remove the public names of Nicas Auto Center and The Wheel Africa** from `work.html` (e.g. "developed with input from Dar es Salaam workshops"). Re-add only with written consent | Consent and reputation | No (wording to approve) |
| 0.8b | Keep AutoBill's academic status explicit: "Diploma project (NTA Level 6), in development". Any future commercial product is described separately and only once it exists | Academic vs commercial distinction | No |
| 0.9 | Readability pass: body ≥16px, labels/buttons ≥11–12px, `--muted-2` raised to ≥4.5:1, footer tap targets ≥24px | Most visitors will be on phones; WCAG AA | No (visual tweak within the approved direction; before/after screenshots for approval) |
| 0.10 | Self-host Inter (woff2, ~2 files, subsetted) or drop it from the font stack | Typography currently differs per device | Approve |
| 0.11 | **Capability claims review.** Check each listed service against what can be delivered today. Candidates to soften or mark "by arrangement": authorized penetration testing, cloud & infrastructure security, AI & LLM security, mobile applications, industrial automation | "Do not expand claims beyond genuine delivery" | **Yes: depends on team and credentials** |

**Definition of done:** a visitor on a phone in Dar es Salaam can read every page comfortably, submit an enquiry that actually reaches AkiliEngine, and see an accurate confirmation. Lighthouse accessibility and SEO ≥ 95 on the deployed domain. All pages are checked on a real Android phone.

## Phase 1: Clarity and conversion (first 4–8 weeks after launch)

Phase 1 copy should follow the **customer-discovery results**. Write the lead-offer pages after the beachhead is chosen, using customers' own words.

1. **Homepage positioning** (if approved): *"Secure business systems. Intelligent operations. Connected payments."* as the commercial line, supported by *"Built in Dar es Salaam. Engineered for East Africa. Designed for a global future."* Add a "Who we work with" strip describing growing, transaction-heavy businesses.
2. **Lead offer:** a **Business Systems & Security Assessment** card (what you get, how long, how to start), then build and support as next steps. Mention mobile money and payments as one integrated capability, not the headline.
3. **Secure delivery baseline:** a short public summary of practices applied on every project. It must say clearly that this is not a penetration test or certification. Formal security testing is described separately as authorized and scoped.
4. **Division pages** (`/studio`, `/systems`, `/ai`, `/secure`, `/edge`): problems, approach, services, deliverables, use cases, process, CTA. Write the two lead divisions first; the others can stay shorter until there's real work.
5. **Case studies** for AutoBill and SmartSlot: problem, context, architecture diagram, security considerations, status timeline (concept → prototype → pilot → launched). Use real screenshots once available.
6. **Contact form v2:** add industry, timeline and attachment (only with a backend that scans and stores files safely), plus TZS budget bands alongside USD.
7. **Shared header and footer.** Avoid editing 9 copies by hand. Lightest option: a ~30-line build script that stamps partials into pages. No framework.

## Phase 2: Authority and measurement

1. **Insights with real writing.** Founder-authored engineering notes, e.g. "Building multi-tenant billing for Tanzanian garages", "Mobile-money integration lessons", "Securing an ESP32 parking sensor network". Real work becomes content.
2. **Privacy-friendly analytics** (Cloudflare Web Analytics or Plausible: cookieless) plus a privacy notice update. Track enquiries per page.
3. Page-level JSON-LD (Service, Article); add HSTS once HTTPS is confirmed; drop `'unsafe-inline'` styles.
4. Consolidate the CSS into one ordered file; run a Lighthouse budget in CI.

## Phase 3: Consider later (DEFERRED)

- **Swahili version** of key pages. Strong local trust signal for SME buyers, but only if it can be maintained properly.
- **Framework migration.** Not recommended now. If Insights grows past ~10 articles or the page count passes ~25, consider **Astro**: it outputs the same static HTML, keeps the existing CSS, and adds components and Markdown articles. Next.js would add a server runtime and complexity the site doesn't need.
- Client portal or project status pages: only when there are clients to serve.

## What I'd deliberately not do yet

- Add more industries, services or divisions to the site.
- Name the discovery segments (wholesale, garages) publicly as "our markets" before the beachhead decision.
- Publish case studies without a signed, separate opt-in consent.
- Add counters, logos or testimonials before they're real.
- Add heavy 3D/WebGL "interactive visualisations". The current SVG diagrams achieve the effect at a fraction of the weight.

---

## Phase 0 progress (updated 2026-11-22)

| Item | Status | Evidence |
|---|---|---|
| 0.1 git | **COMPLETED** | Commit `daf8cec` |
| 0.6 404 paths | **COMPLETED** | `9c1dfa0`; verified on a local server that mimics Netlify's 404 handling at `/services/ai` (`evidence/phase0/after-404-nested-url.jpg`) |
| 0.7 About alignment | **COMPLETED** | `f2d6f8d`; vision matches the blueprint; 6 values in a 3×2 grid |
| 0.8 / 0.8b Garage names, AutoBill status | **COMPLETED** | `e3e5175`; no business names on any page; status reads "Diploma project (NTA Level 6) / In development" |
| 0.9 Readability and contrast | **COMPLETED** | `44cd8b7`; before/after shots in `evidence/phase0/` |
| 0.2–0.5 Contact, form, privacy, domain/SEO | **BLOCKED** | Founder input: Q1, Q2, Q7 |
| 0.10 Inter font | **OPEN** | Needs a choice: self-host Inter (download font files) or use the system font stack |
| 0.11 Claims review | **BLOCKED** | Founder input: Q4, Q5 |

**0.9 details:** 87 font-size declarations raised (body copy 15–17px, uppercase labels and buttons ≥11px, form fields 16px). `--muted-2` changed to `#838b97` (≥4.86:1 on every background; was 3.70:1 on cards). Footer and breadcrumb links ≥24px tall. The Akili Edge diagram node is kept inside a 1280px viewport.

**How it was verified (local Chromium):** every page at 375, 768 and 1280px; no old grey left, no diagram nodes off-screen, no tap targets under 24px outside running text; link and anchor check (0 broken); contact form and `?service=` prefill still work; no console errors from site code.

**Not verified:** real phones, Safari/Firefox, screen readers, Lighthouse, the deployed host.

**Known, pre-existing, unchanged:**
- The scrolling capabilities strip makes the page's measured width larger than the screen, but the page can't be scrolled sideways.
- On screens ≤420px wide, the Akili Edge diagram node is hidden.
- The homepage AutoBill status label wraps to two lines on desktop.
