# Domain Scope — Racehorse Transport System

## Source-derived scope
The source project's README describes six connected workflows. This document preserves that high-level scope. Detailed rules, state transitions, validations and permissions must be reconciled against an authorized source baseline before implementation.

### Flow 1 — Booking and contract signing
Customer creates a transport request, supplies horse information, receives a quote, completes an OTP-based electronic contract signing flow and pays a deposit through VNPay.

### Flow 2 — Quarantine and medical records
Veterinary specialists review the horse's health, vaccination records and required quarantine/customs documentation, then approve or reject the relevant file set.

### Flow 3 — Planning and dispatch
Coordinators plan the route (road, air or combined legs), assign suitable vehicles, drivers and accompanying staff, and prepare the trip for execution.

### Flow 4 — Trip execution and checkpoint updates
The system records progress at planned milestones rather than continuous GPS tracking. It supports departure/checkpoint/arrival confirmation, ETA updates, late-milestone alerts, health-care logs and photo/document evidence.

### Flow 5 — Incident handling and rescue rerouting
Authorized staff record incidents such as vehicle failure, severe weather or blocked pickup points, assess response options, propose alternate locations/routes and arrange replacement resources.

### Flow 6 — Acceptance and handover
The destination handover includes horse inspection, acceptance records, signatures, contract settlement and trip summary reporting.

## Actors / roles to preserve
- Admin
- Manager
- Coordinator
- Customer
- Specialist / Veterinarian
- Driver

Exact permissions for each endpoint and state transition must come from the approved role/permission matrix and contract baseline.

## Candidate modules
Identity/access; customers and horse profiles; transport requests and quotations; contracts and signing; payments; quarantine and veterinary assessments; route/fleet/crew planning; trip execution, milestones and ETA; incidents and relocation proposals; attachments/evidence; handover and settlement; notifications and audit trail.

## Non-negotiable behavior
- Preserve milestone-driven tracking; do not silently turn it into continuous GPS tracking.
- Preserve the six workflow boundaries and handoffs.
- Enforce permissions on the server, not only in React.
- Treat payment callbacks, OTP verification, approval actions and milestone transitions as security-sensitive.
- Keep an audit trail for important state changes.
- Never fabricate successful payment, signing, quarantine approval or handover results.
