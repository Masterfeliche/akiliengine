# Secure Delivery Baseline

**Status: CONFIRMED** (v1, approved by the founder 2026-11-22, P-13). Company delivery standard.

The minimum security practices applied to **every** software project AkiliEngine delivers, whatever its size. It's an engineering standard, not a penetration test, audit or certification, and must never be marketed as one. Formal penetration testing is a separate, authorized engagement.

Each project records the baseline as a checklist in its handover pack: done, not applicable (with reason), or accepted risk (with client sign-off).

## 1. Design
- [ ] Data inventory: what personal and financial data is collected, why, where it's stored, and the retention period
- [ ] Simple threat review of the main flows (login, payments, data export, admin), with outcomes recorded
- [ ] Roles and permissions defined (least privilege); multi-tenant isolation designed explicitly where relevant

## 2. Build
- [ ] Authentication: hashed passwords (bcrypt/argon2), session expiry, rate limiting on login, MFA available for admin roles
- [ ] Authorization checked server-side on every request, including tenant isolation tests
- [ ] Input validation and parameterised queries; output encoding
- [ ] Secrets only in environment or secret storage, never in the repository
- [ ] Dependencies pinned; automated vulnerability scanning (e.g. `pip-audit`, `npm audit`, Dependabot)
- [ ] Payment integrations: verify webhook signatures, make callbacks idempotent, reconcile amounts server-side, never trust client-side totals
- [ ] Audit log for sensitive actions (logins, permission changes, payments, data exports)

## 3. Before release
- [ ] HTTPS everywhere; security headers (CSP, HSTS, X-Frame-Options/frame-ancestors, nosniff)
- [ ] Code review of security-relevant changes
- [ ] Automated tests for authentication, authorization and tenant-isolation rules
- [ ] Error messages don't leak internals; debug mode off
- [ ] Backup configured **and a restore tested**

## 4. Operate and hand over
- [ ] Admin accounts named per person (no shared logins); MFA on hosting, domain, email and code repository accounts
- [ ] Monitoring/alerting for what AkiliEngine actually operates (scope stated in the contract)
- [ ] Client handover: credentials transferred securely, an access list, and a "what to do if something goes wrong" sheet
- [ ] Patch and update responsibility written into the contract or retainer

## Internal hygiene (AkiliEngine itself)
Password manager, MFA everywhere, encrypted laptops, client data kept to the minimum needed and deleted when no longer required, and no client data in personal chat apps.

*Open point:* check which items Tanzania's Personal Data Protection Act 2022 makes mandatory for clients' systems (ASSUMPTION; legal review needed).
