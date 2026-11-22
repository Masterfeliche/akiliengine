---
title: AutoBill
order: 2
statusLabel: Diploma project
stage: build
year: "2025–26"
category: Business systems
summary: "Multi-tenant garage platform with backend-enforced isolation and server-verified Snippe payments. NTA Level 6 diploma project."
disciplines: [Systems, Studio, Secure]
stack: [Multi-tenant, Snippe payments]
visual: autobill
tone: orange
linkLabel: Engineering case study
productHref: /products/autobill
productLabel: Product page
problem: Garages track jobs, parts and payments across paper job cards, notebooks and phone messages, so work goes unbilled and payments are hard to follow up.
context: Developed as a Diploma in Computer Engineering final-year project (NTA Level 6), shaped around the workflows of working garages in Dar es Salaam.
architecture:
  - { layer: "Garage users", detail: "Owners, service advisors and cashiers, each with their own role" }
  - { layer: "Web application", detail: "Customers, vehicles, job cards, invoices and reports" }
  - { layer: "Backend API", detail: "Business rules, invoicing and payment requests" }
  - { layer: "Database", detail: "Each garage's data isolated from every other garage (multi-tenancy)" }
  - { layer: "Payments", detail: "Snippe for mobile-money collection" }
security:
  - Tenant isolation, so one garage can never see another garage's data
  - Payment status confirmed server-side from the provider, never trusted from the browser
  - Role-based access for owners and staff
next: Complete the diploma within its academic scope. Any commercial version is a separate decision after market validation.
---

A garage management and billing platform shaped around the workflows of working garages in Dar es Salaam: customer and vehicle registration, job cards, invoicing and payment collection, with each garage's data kept separate (multi-tenancy). Snippe is the selected payment provider.

**Status:** Diploma in Computer Engineering final-year project (NTA Level 6), developed within its academic scope. Any future commercial version would be a separate product, subject to market validation.
