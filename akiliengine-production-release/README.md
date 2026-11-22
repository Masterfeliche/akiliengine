# AkiliEngine — Website Release Candidate

A responsive, multi-page static website built with HTML, CSS and vanilla JavaScript. The visual direction follows the approved AkiliEngine design: graphite, warm off-white, signal orange, editorial typography and restrained motion.

## Geographic positioning

- Operating base: Dar es Salaam, Tanzania.
- Service market: East Africa.
- The website does not imply physical offices in other countries.

## Pages

- `index.html` — homepage
- `services.html` — five capability areas
- `industries.html` — target industries and use cases
- `work.html` — product initiatives with transparent status
- `about.html` — company mission, vision and values
- `insights.html` — editorial landing page (no articles fabricated)
- `contact.html` — local enquiry brief preparation
- `privacy.html` — current website privacy notice
- `404.html` — not-found page

## Local preview

From this directory run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment options

### Netlify

1. Create a new site and deploy this folder (or connect its Git repository).
2. The included `netlify.toml` sets the publish directory and response headers.
3. Add the verified domain in Netlify and configure the DNS records it provides.
4. Confirm HTTPS is active, then test all pages and the form behavior.

### Cloudflare Pages

1. Create a Pages project and upload this folder or connect its Git repository.
2. The included `_headers` file provides recommended response headers.
3. Add the verified domain and configure the DNS records Cloudflare provides.
4. Confirm HTTPS is active, then test all pages and the form behavior.

## Before describing this as live

This package is a deployable static website, not a website already published to a public domain. The following organization-specific items must be confirmed and configured:

1. **Official contact channel:** add a verified company email address and/or phone/WhatsApp number. None has been invented in this package.
2. **Enquiry delivery:** the contact forms currently prepare a brief locally for visitors to copy. They do not send or store submissions. Connect a secure form backend/provider after the recipient address and data-handling approach are approved.
3. **Domain and canonical URLs:** set the real domain, then add canonical tags, absolute Open Graph image URLs and a complete `sitemap.xml`.
4. **Company details:** confirm the registered legal name, business address and any registration details before publishing formal legal or regulatory claims.
5. **Portfolio evidence:** add approved project screenshots, verified outcomes, client approvals and testimonials. SmartSlot and AutoBill are currently represented as initiatives in development; AI & Automation Lab is presented as exploration.
6. **Service readiness:** ensure each advertised service has an appropriately skilled delivery team, tools, contracts and quality controls. Security testing is only offered with explicit authorization and agreed scope.
7. **Privacy/legal review:** the included privacy notice describes this static release only. Update it before enabling analytics, direct form transmission, mailing lists, cookies or other third-party services; obtain suitable legal review.
8. **Final QA:** test mobile and desktop layouts, keyboard navigation, contrast, form flow, page titles, links, 404 handling and performance on the deployed domain.

## Content integrity

The site distinguishes target industries from delivered engagements and in-development projects from launched products. It does not invent customers, case-study metrics, testimonials, certifications, offices or contact information.
