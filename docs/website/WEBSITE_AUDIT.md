# Website Audit — Release 1.0.0

- **Date:** 2026-11-22
- **Audited:** `akiliengine-production-release/` (18 files). The older `akiliengine-website.zip` is an earlier draft: it lacks `404.html`, `privacy.html`, the deploy configs and the favicon, so it's superseded.
- **Method:** I read every file, served the site locally with `python3 -m http.server` and tested it in a Chromium browser pane. The test covered an automated link and anchor check across all pages, the contact form flow, `?service=` prefill, the mobile menu, a 375px phone layout, a colour-contrast calculation and console errors.
- **Not tested:** real devices, Safari/Firefox, a screen reader, Lighthouse/Core Web Vitals, the deployed Netlify/Cloudflare behaviour (headers, 404 routing) and HTTPS. Anything below marked *(code inspection)* was read from source, not observed running.

Status legend (used across all docs): **CONFIRMED · PROPOSED · IN PROGRESS · COMPLETED · ASSUMPTION · DEFERRED**

---

## 1. Architecture

- Static multi-page site: 9 HTML pages, one stylesheet (`assets/styles.css`, 685 lines, ~50 KB), one script (`assets/site.js`, ~7 KB), an SVG favicon and a web manifest. No build step, framework or dependencies.
- Header, footer and `<head>` metadata are **copied into every page by hand**. Changing nav links, footer text or meta conventions means editing 9 files. This is the main maintainability cost of the current approach.
- Deploy configs exist for Netlify (`netlify.toml`) and Cloudflare Pages (`_headers`). They're nearly identical. `_headers` also sets `Cross-Origin-Opener-Policy`, which `netlify.toml` lacks.
- Total page weight is tiny (~145 KB uncompressed for everything) with no images or external requests. Performance starts from a very good place.

## 2. Design system

- Tokens are defined in `:root`: graphite `#0b0d10`, paper `#f3f1ec`, orange `#ff824d`, blue `#438dff`, plus panel and muted greys and a green used for status. These match the approved palette.
- Typography: the CSS asks for `Inter`, but **no Inter font file is loaded** *(code inspection: no `@font-face`, no font link)*. Each visitor sees their system font instead, so the editorial look varies by device.
- **Type scale is very small.** Body copy is mostly 13–14px. Labels, eyebrows, buttons, footer links and disclaimers run 7–11px (about 70 declarations). On a 375px viewport, 6–49 text blocks per page were under 12px. This is the biggest design-quality issue: it reads as "premium" on a large monitor but hurts readability on phones, which is where most East African visitors will be.
- The CSS has been patched in layers: later blocks (from line ~350) override earlier rules, e.g. `.nav-links` gap is defined twice. It works, but it's harder to maintain.
- Visual direction: dark, editorial, restrained motion, technical SVG diagrams. It matches the blueprint brief and avoids the banned clichés (no neon, no hacker imagery, no stock AI art).

## 3. User experience

- Navigation is clear and consistent. The CTA "Start a project" is always visible, and the mobile hamburger opens and closes correctly, including with Escape *(tested)*.
- Homepage story order: hero → capabilities → integrated model → work → process → industries → contact. That's logical.
- **Conversion dead end (critical).** The contact form builds a text brief and says "copy it and send it through your preferred communication channel", but the site publishes **no email, phone or WhatsApp anywhere**. A real prospect today has no way to reach AkiliEngine.
- The homepage hero CTAs scroll within the page (`#services`, `#work`) rather than to the full pages. That's acceptable, but "Discover our work" lands on a three-card teaser.
- Disclaimers ("not a claim of existing clients…") are honest but repeated on many sections in small grey type. They protect integrity, but at this density they also signal "nothing real here yet". Better: keep one clear status label per project and drop the repeated defensive notes once real work exists.

## 4. Functionality (tested)

| Feature | Result |
|---|---|
| Internal links and `#anchor` targets on all 9 pages | All resolve, 0 broken |
| Contact form validation and brief generation | Works; required fields enforced |
| `contact.html?service=security` prefill | Works, selects "Akili Secure — Cybersecurity" |
| Copy-to-clipboard | Code has a fallback; clipboard itself not verified (needs a user gesture) |
| Work page filters | Present, `aria-pressed` toggles *(code inspection)* |
| Mobile menu | Opens, `aria-expanded` updates *(tested)* |
| Horizontal overflow at phone width | None found |
| Footer year | Filled by JS |
| Console errors from site code | None |

## 5. Missing features

- A real enquiry channel and form backend (see §3).
- `rel="canonical"`, `og:image` and `twitter:image` on every page; `sitemap.xml`; `Sitemap:` line in `robots.txt`.
- Dedicated pages per division (the blueprint asks for problems, approach, deliverables, use cases and process per division). Today all five share one `services.html`.
- Case-study pages for AutoBill and SmartSlot with architecture, security considerations and honest status.
- No Insights content (correctly not fabricated). There is no publishing workflow yet.
- Contact form lacks the blueprint's fields: industry, timeline, attachments. Budget bands are **USD only**; most Tanzanian SMEs will think in TZS.
- No Swahili content at all (see roadmap; proposed, not required).
- No analytics, which is fine for now. There's no way to measure whether the site works.

## 6. Accessibility

Good foundations: `lang="en"`, skip link, one `<h1>` per page, labelled form fields, `:focus-visible` outline in orange, `prefers-reduced-motion` respected in JS and CSS, decorative SVGs hidden from screen readers.

Issues:
- **Contrast:** `--muted-2` `#6f7783` on graphite = **4.30:1**. That fails WCAG AA (4.5:1) for normal text, and it's used on the smallest text: footer links, form disclaimers, project meta, work notes. Other pairs pass: `--muted` 7.95, orange 7.92, dark-on-orange buttons 7.64.
- **Text size:** 7–10px text fails practical readability even where contrast passes.
- **Tap targets:** about 13–14 links per page are shorter than 24px (mainly footer links), which is below WCAG 2.2 target-size guidance.
- `aria-label` on a plain `<div class="hero-art">` and `.system-stage` with no role is ignored by assistive tech *(code inspection)*.
- Screen reader and keyboard-only passes have **not** been done.

## 7. SEO

- Unique `<title>` and meta description on every page, Open Graph and Twitter tags, `og:locale en_TZ`, and Organization JSON-LD on the homepage with Dar es Salaam / TZ / East Africa. Good start.
- Missing: canonical URLs, social share image, sitemap, absolute URLs (blocked on domain), JSON-LD on other pages, and the official `url`/`logo` in JSON-LD.
- Content depth is thin for search: 165–720 words per page and no articles. Ranking for "software company Dar es Salaam" or "cybersecurity Tanzania" will need real service pages and real writing.

## 8. Performance

- Excellent baseline: no frameworks, no web fonts, no images, one CSS and one deferred JS file.
- Hero and system diagrams are inline SVG with CSS animation. They're cheap, but there are many animated layers; check on a low-end Android device.
- Netlify caches `/assets/*` for 1 day without fingerprinted filenames. That's fine now. Add versioned filenames if caching is lengthened.
- Lighthouse was **not run**.

## 9. Security

- Strong headers in both configs: a strict CSP (`script-src 'self'`, no inline scripts; inline JSON-LD is a data block so it's unaffected), `frame-ancestors 'none'`, `X-Frame-Options DENY`, `nosniff`, a referrer policy and a permissions policy.
- `style-src 'unsafe-inline'` is needed only because of about 7 inline `style=""` attributes. Moving them to CSS would allow dropping it.
- No HSTS header. Netlify and Cloudflare can add it at the edge. Add it once the domain and HTTPS are confirmed.
- `form-action 'self'` is correct for Netlify Forms. A third-party form provider would need a CSP change.
- The form never transmits data, so there's currently no data-handling risk. The privacy notice accurately says so.
- **Content risk:** `work.html` names **Nicas Auto Center and The Wheel Africa** publicly. Confirm both businesses have agreed to be named before publishing.

## 10. Deployment readiness

- **Ready:** static files, configs and headers. It can be uploaded today.
- **Bug** *(code inspection)*: `404.html` uses relative paths (`assets/styles.css`, `index.html`). Netlify serves the 404 page for any missing URL, so at a nested path like `/services/ai` the browser would request `/services/assets/styles.css`, and **the 404 page would render unstyled**. Fix: use root-relative paths (`/assets/...`) in `404.html`. Not verified on a live host; the local Python server doesn't use `404.html`.
- **Blocked on founder:** domain, contact channel, form-delivery choice, legal name and address, and consent to name the garages.
- No version control: the project folder is **not a git repository**. Recommend `git init` before any changes so every change is reviewable and reversible.

---

## Vision fit (Task 3)

| Blueprint element | On the website? |
|---|---|
| Name, motto, deep-tech positioning | ✅ Present and consistent |
| Dar es Salaam base / East Africa market, no implied branches | ✅ Handled carefully on every page |
| Five divisions | ✅ Named and described, but all on one page and thinly |
| Divisions as one integrated system | ✅ The "one connected system" diagram is the strongest section |
| Security as a core pillar | ⚠️ Present, but presented as one of five equals. The motto says "Securing the Future", yet the site doesn't show *how* security shapes every project (e.g. "every system we ship gets a security review") |
| Mission | ✅ Matches |
| Vision | ❌ Wording differs: the site says "…that transform Africa and the world". The blueprint says "a leading global deep technology company, originating from Africa…" |
| Brand promise "technology you can trust" | ✅ On About |
| Six core values | ❌ Only five listed; **Integrity and Trust is missing**, ironically the value the site's honesty most demonstrates |
| "Built in Dar es Salaam. Engineered for East Africa. Designed for a global future." | ❌ Not used. Only "Based in… / Serving East Africa" |
| Who we serve (startups, SMEs, enterprise, finance, government…) | ❌ Not stated. Industries are shown but buyer types aren't |
| Two-engine model / products | ⚠️ Products appear as "work", but nothing says AkiliEngine builds its own products. That's a legitimate and differentiating story to tell, carefully |
| 12 target industries | ⚠️ 8 shown (agriculture, telecom, energy and government are missing). That's acceptable; fewer is better until real work exists |
| Credibility rules (no fake clients, metrics, etc.) | ✅ Fully respected |

**Overall:** the site is honest, well built and on-brand. It communicates *who* AkiliEngine is better than *what a customer should buy and how to start*. Its biggest gaps are commercial, not visual: no contact route, no clear first offer, no proof, and small text on phones.
