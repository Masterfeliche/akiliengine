# Design Research: Benchmark and Inspiration (2026-11-22)

**Status: IN PROGRESS.** Research feeds the mockup decision; no direction is chosen yet.
**Founder brief (CONFIRMED, 2026-11-22):** re-engineer and professionally redesign the site; new stack **Astro + shadcn design system**; take inspiration from several sources (starting with Dribbble); **cosmos.studio is the benchmark**; produce mockup variations to choose from.

Rules: inspiration only, never copying. No reuse of anyone's layouts one-to-one, assets, copy, illustrations or brand marks. AkiliEngine's credibility rules still apply: no invented stats, logos, awards or testimonials, even in mockups.

---

## 1. Benchmark: cosmos.studio (studied 2026-11-22)

| Element | What Cosmos does | What AkiliEngine should take |
|---|---|---|
| Type | Switzer (grotesk) for UI, Inter for body. H1 96px, weight 500, tracking −0.02em, line-height 1.0 | A confident grotesk at large sizes with **medium** weight, not bold. Tight tracking. Few sizes, used consistently |
| Colour | Charcoal surfaces (#1f1f1f–#262626) on near-black, off-white text, almost no accent | Restraint. Our orange should be rarer than in the current site: one signal colour, used sparingly |
| Hero | Full-bleed video reel; a short descriptor under it; a large statement H1 | A strong visual opening. For us, an engineered system visual, not a showreel we don't have |
| Proof | Clutch rating, review carousel, 7 award cards, huge counters (246 / 47 / 60+) | **We can't copy this; we have none of it.** Replace with *verifiable* proof: our principles, our process, our security baseline, honest project status. This is the biggest adaptation |
| Work | Sticky stacked full-width project cards with year/niche labels in the side gutters | Excellent for AutoBill / SmartSlot / AI Lab with honest status labels |
| Founder | A large portrait card with a quote: "Human craft, amplified by AI" | A founder-led story suits Stage 0. Real photo only if the founder wants one |
| Services | Dark rounded panel; tabs (Services / Industries); each row has pill tags plus a thumbnail | A direct fit for five divisions × industries, built with shadcn `Tabs` and `Badge` |
| Shape language | 16–24px radius panels, pill buttons, a gradient-outline CTA | Rounded panels sit naturally with shadcn. Avoid the gradient outline (it's Cosmos' signature) |
| Pace | 20,000px homepage, many sections, lots of motion | Ours should be shorter: we have less to show, and Tanzanian mobile data costs favour lighter pages |

## 2. Dribbble inspiration (searches and standout shots)

Searches run: *deep tech website, cybersecurity website, engineering company website, AI agency website, Swiss style website.*

- **"Engineering company website" results were mostly construction templates.** Not useful; ignored.
- **AI-agency results were dominated by purple gradients and 3D blobs.** That's the cliché the blueprint bans; ignored.

| Shot (Dribbble) | Why it matters to us |
|---|---|
| [UI/UX for a Drone Operating System, Arounda](https://dribbble.com/shots/27881292-UI-UX-Design-Web-Design-for-Drone-Operating-System) | Charcoal + signal orange (very close to our palette), General Sans, HUD crosshairs and target rings, glass info cards around a hardware hero, bracket-framed CTA. A model for hardware + software + security ("Edge" and "Secure") |
| [Orwell — Industrial & Defense Technology Holding, ANOM](https://dribbble.com/shots/27714343-Orwell-Industrial-Defense-Technology-Holding) | Brief: "multiple business divisions… into one unified digital ecosystem… engineering precision and institutional credibility". This is exactly our five-divisions problem |
| ANOM studio banner (same author) | Monospace micro-type, faint engineering grid with a single blue glow, industries listed as `DEFENSE / AEROSPACE / ROBOTICS / AI…` |
| [Trust, engineered / vault room, Maks Kostyniuk](https://dribbble.com/shots/27826215-security-platform-landing-page-vault-room) | Serif display + sans pairing makes "trust" feel human and institutional rather than "hacker". The headline idea is close to our brand promise |
| [Helixform — Deep Tech Research Platform, Olga Czuczeło](https://dribbble.com/shots/27175409-Helixform-Deep-Tech-Scientific-Research-Platform-UI) and [thorn lab materials research, Maks Kostyniuk](https://dribbble.com/shots/27826135-materials-research-landing-page-thorn-lab) | Lab and research tone: precise, calm, one object as hero, generous whitespace |
| [Dark Redesign Concept (Swiss Style), Yan Ageenko](https://dribbble.com/shots/20261770-Dark-Redesign-Concept-Swiss-Style) | Dark band over a warm paper body, giant letterform, rotated vertical label, asymmetric grid with captions. Institutional and editorial, and stands apart from all-dark tech sites |
| [Cybersecurity Website Design for Island, Ramotion](https://dribbble.com/shots/27302721-Cybersecurity-Website-Design-for-Island) | Light, product-led security site: proof that security doesn't have to look dark or menacing |

## 3. Four design directions for mockups

All four keep the confirmed palette roots (graphite, warm off-white, signal orange, electric blue) and the confirmed positioning: *Secure business systems. Intelligent operations. Connected payments.*

| | Direction | Mood | Main influences | Risk |
|---|---|---|---|---|
| **A** | **Studio Benchmark** | Dark, calm, premium; closest to Cosmos | Cosmos | Could look like "another dark studio site" |
| **B** | **Mission Control** | Engineered, technical, HUD/system diagrams; security and IoT forward | Drone OS, ANOM | Can tip into "defense/military" if overdone |
| **C** | **Swiss Engineering Editorial** | Light paper, strict grid, institutional; most distinctive in East Africa | Swiss concept, Island | Less "deep tech" at first glance |
| **D** | **Trust Lab** | Serif + sans, quiet research-lab tone; "technology you can trust" | Trust engineered, Helixform, thorn lab | Serif tone may feel less "engineering" |

Each mockup is a homepage (nav, hero, capabilities, integrated system, work, security baseline, entry offer, CTA, footer). Colours are written as **shadcn-style tokens** (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--radius`…) so the chosen direction maps straight into the Astro + shadcn theme.

Mockups: `design/mockups/` (open `design/mockups/index.html`).
