# AkiliEngine website (Astro + shadcn design system)

Direction **B · Mission Control** (DECISION_LOG P-19), built per **P-20**: static Astro output, design tokens in shadcn format, React islands only where needed.

## Run it
```bash
npm install
npm run dev      # http://localhost:4321 with live reload
npm run build    # static site in dist/
npm run preview  # serve the built site
```

## Where things live
| What | File |
|---|---|
| Design tokens (colours, radius, fonts), shared classes (`.bracket`, `.corner`, `.mono-label`) | `src/styles/global.css` |
| Company facts, nav, divisions, baseline, process | `src/data/site.ts` |
| Projects (Work showcase + `/work/<id>` pages) | `src/content/projects/*.md` — add a file to add a project |
| Page shell (head, header, footer) | `src/layouts/BaseLayout.astro` |
| Homepage sections | `src/components/home/*` |
| Mobile menu (native `<dialog>`) | `src/components/MobileNav.astro` |

## Rules
- Only set a project `stage` the founder has confirmed (no overstated status).
- Keep the Content-Security-Policy strict (`security.csp` in `astro.config.mjs`). Before adding a shadcn/Radix **overlay** component (Dialog, Sheet, Select, Popover), follow P-21 (confirmed): build overlays on native `<dialog>`, because their runtime `<style>` injection is blocked by the policy.
- Fonts are self-hosted via `@fontsource`; don't add remote font links.

## Status (2026-11-22)
Built: homepage, `/capabilities/<slug>` (5, from `src/data/divisions.ts`), `/work/<id>` case studies (from Markdown), About, Contact (Netlify Forms), `/contact/thanks`, draft Privacy notice, 404. Insights is a holding page.

**Before launch:** the TradeDesk "Help shape" CTA must not go live until enquiry delivery works (P-28, P-23). fill every `[bracketed]` placeholder and `TODO(founder)` comment (`grep -rn "TODO(founder)\|\[.*to be confirmed" src`), set `site` in `astro.config.mjs`, and add the Netlify build config for this folder.

## Hosting & contact form
Hosting is **Vercel** (C-13). The form markup still carries Netlify Forms attributes, which do nothing on Vercel: **enquiries cannot be delivered until the backend in P-23 is built** (Vercel route + Resend email). Until then the form correctly reports that it could not confirm sending.
