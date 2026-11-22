# Homepage Mockups: Four Directions

**Status: DIRECTION CHOSEN — B · Mission Control** (founder, 2026-11-22), with the stacked work showcase. Working file: `b-mission-control-v2.html`
Open `index.html` (preview server `akiliengine-mockups`, port 8002) to switch between directions at desktop or phone width. Screenshots are in `screens/`. Research basis: [docs/website/DESIGN_RESEARCH.md](../../docs/website/DESIGN_RESEARCH.md).

All four use the same honest content: the confirmed positioning, five divisions, real project statuses, the secure delivery baseline and the assessment offer. No invented stats, logos or testimonials. Colours are written as shadcn-style tokens, so the chosen direction becomes the Astro + shadcn theme directly.

| | A · Studio Benchmark | B · Mission Control | C · Swiss Editorial | D · Trust Lab |
|---|---|---|---|---|
| Closest source | Cosmos | Drone OS / ANOM | Swiss concept / Island | Trust engineered / Helixform |
| Base | Charcoal, rounded panels | Graphite + engineering grid, HUD | Warm paper + graphite band | Deep blue-graphite |
| Type | Switzer | Geist + Geist Mono | Inter Tight + JetBrains Mono | Instrument Serif + Geist |
| Accent use | Orange rare (dots, core) | Orange as signal, blue secondary | Orange blocks on paper | Blue primary, orange tiny |
| Signature moment | Tabbed capabilities; sticky stacked project cards | HUD system diagram with five floating modules; baseline "checklist console" | Giant "Akili." letterform; numbered capability index; captioned asymmetric work grid | Serif headlines; "secure core" object; promise quote |
| Says to a buyer | "Premium studio" | "Serious engineers who build secure systems" | "Established, rigorous institution" | "Careful, trustworthy partner" |
| Fits AkiliEngine's identity (security + IoT + systems) | Medium | **High** | Medium–high | Medium |
| Distinct from typical agency sites | Low (looks like many dark studios) | Medium–high | **High** | Medium |
| Readability on phones in bright light | Good | Good | **Best** (light base) | Good |
| Risk | Generic | Can feel "defense/military" if overdone | May read less "deep tech" | Serif may feel soft for engineering |

## Recommendation (advisor's view; the decision is the founder's)

**B · Mission Control as the base, borrowing two things from A:** the sticky stacked project showcase and Cosmos' calmer type scale.

- B is the only direction where the design itself *demonstrates* the brand: systems, security and connected hardware. The security-baseline "checklist console" turns our biggest differentiator into something visual, which matters because we can't yet show the testimonials and awards Cosmos uses.
- It already uses our exact palette (graphite, signal orange, electric blue), so there's no brand change.
- To keep it from feeling military: fewer crosshairs, no coordinates in production, warmer copy, and real project imagery as soon as it exists.

**Strong alternative: C · Swiss Editorial**, if you'd rather stand clearly apart from dark tech sites. It's also the most readable on phones outdoors.

Next step after a choice: a second round on the chosen direction (inner pages: a division page, a case study, contact), then build it in Astro.

---

## B v2: chosen direction + stacked work showcase (2026-11-22)

File: `b-mission-control-v2.html` (the default in `index.html`). Screenshots: `screens/b2-*.jpg`.

**What changed from B**
- **Work showcase** adapted from A/Cosmos into B's language: full-width sticky cards that stack as you scroll (each pins 16px lower so the previous card's edge peeks), corner brackets, an engineering-grid stage, a floating name + status chip.
- **New: stage tracker** on every card (Concept → Build → Pilot → Live), so honest status becomes a visual feature instead of a disclaimer. SmartSlot and AutoBill: *Build*. AI Lab: *Concept*. I chose "Build" instead of "Prototype" for AutoBill because a working prototype isn't confirmed (open question 9).
- Side gutters carry year and stage (left), plus description, disciplines, stack and link (right). The AI Lab links to "Lab notes", not a case study, because it isn't a product.
- **Order:** hero → capabilities → **work** → security baseline + assessment → process → closing CTA. Proof now comes earlier.
- **Toned down:** removed map coordinates and the "AE-CORE" label from the hero diagram; closing CTA added; the phone header button no longer wraps.
- Project visuals are **illustrations of the concepts**, clearly labelled ("simulated", "sample", "experiment · not a product"). Swap them for real screenshots when they exist.

**On phones:** cards don't pin (they stack normally); the tracker becomes one row.
