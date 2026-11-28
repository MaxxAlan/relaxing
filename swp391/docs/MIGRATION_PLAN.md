# .NET to Node.js Migration Plan

## Guiding rule
Migrate behavior by business capability, not by file count. The React application is already React-based; rewrite only where evidence requires it.

## Phase 0 — Permission, baseline and inventory
- Confirm permission to reuse source code, UI, API specifications and database scripts.
- Record the exact source commit SHA.
- Inventory endpoints, roles, entities, enums, status transitions, integrations and background processes.
- Inspect SQL schema in an isolated development database.
- Build a baseline workflow and test matrix.
Exit gate: approved source baseline and repeatable local source environment.

## Phase 1 — Node.js foundation
Establish TypeScript, Express, environment validation, logging, error handling, API versioning, module boundaries, dependency injection, lint, typecheck, tests, Docker and CI.
Exit gate: clean install, typecheck, tests and build pass from a fresh checkout.

## Phase 2 — Domain and persistence
Map tables/entities, keys, relationships, constraints and SQL behavior. Create TypeScript domain types and repository ports. Implement SQL Server access through the selected ORM/adapter. Add migration/seed strategy without destructive schema changes.
Exit gate: repository integration tests pass against an isolated SQL Server database.

## Phase 3 — Identity and shared platform
Implement authentication, password policy, JWT lifecycle, Google sign-in if required, role/permission matrix, OTP/email, file storage, notifications and audit events.
Exit gate: negative authorization tests prove restricted roles cannot call privileged actions.

## Phase 4 — Business flows
1. Flow 1: request, quotation, contract and deposit.
2. Flow 2: veterinary/quarantine records and approval.
3. Flow 3: route, vehicle, driver and crew planning.
4. Flow 4: milestone execution, ETA, health logs and evidence.
5. Flow 5: incident handling and relocation/rescue.
6. Flow 6: acceptance, handover, settlement and reports.

Each flow needs use-case, API contract, integration and role/state-transition tests before the next flow begins.

## Phase 5 — React integration
Preserve current screen and route behavior if authorized frontend is reused. Replace .NET API assumptions with the Node API client in controlled increments. Generate client types from approved OpenAPI contracts. Test each role's end-to-end workflow.
Exit gate: no unexplained contract drift and critical user journeys pass.

## Phase 6 — Production readiness
Add structured logs, metrics, tracing where appropriate, health/readiness, rate limiting and secure uploads. Define backup/restore, secrets, deployment and rollback procedures. Run load, failure-mode and security tests.
Exit gate: documented operational runbook and tested recovery procedure.

## Phase 7 — Submission package
Architecture diagram, ERD, use-case diagrams, API documentation, test evidence and CLO traceability, team contribution record, installation guide, demo script, final report and presentation.

## Do not do
- Do not migrate all flows in one giant change.
- Do not trust mock data as proof that integration works.
- Do not change the database engine during this migration unless required.
- Do not silently change public API contracts.
- Do not commit real credentials or customer/horse information.
