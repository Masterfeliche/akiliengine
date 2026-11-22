---
title: SmartSlot
order: 1
statusLabel: Prototype
stage: build
year: "2025–26"
category: Connected mobility
summary: ESP32 sensor network, FastAPI backend and PostgreSQL feeding an operator dashboard of live bay status.
disciplines: [Edge, Systems, Studio]
stack: [ESP32, FastAPI, PostgreSQL, Next.js]
visual: smartslot
tone: green
linkLabel: Engineering case study
productHref: /products#smartslot
productLabel: Product overview
problem: Drivers circle looking for free spaces, and operators can't see occupancy in real time, so space is wasted and queues build up.
context: Built as an engineering prototype exploring connected parking for car parks and buildings in Dar es Salaam. No live commercial site yet.
architecture:
  - { layer: "Sensors", detail: "ESP32 nodes detect whether each bay is occupied" }
  - { layer: "Backend API", detail: "FastAPI receives sensor events and exposes bay status" }
  - { layer: "Database", detail: "PostgreSQL stores bays, events and history" }
  - { layer: "Dashboard", detail: "Next.js + Tailwind operator view of live availability" }
  - { layer: "Notifications", detail: "SMS integration (planned)" }
security:
  - Devices authenticate to the API; unauthenticated readings are rejected (design goal)
  - Operator dashboard behind named accounts with roles
  - Sensor data contains no personal information by design
next: Move from simulated sensor workflows to a small pilot installation with a site owner.
---

IoT-enabled parking management: ESP32 sensors report space occupancy to a FastAPI backend with PostgreSQL, and operators see live availability on a web dashboard. SMS notifications are planned.

**Status:** prototype and development work. Not a live commercial deployment.
