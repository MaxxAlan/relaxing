# Target Architecture

## Architecture choice
Start with a TypeScript modular monolith. Split into microservices only when independently deployable scaling, ownership or reliability requirements justify the operational cost.

## Backend layers
    backend/src/
    ├── domain/             Entities, value objects, enums, domain rules, ports
    ├── application/        Use cases, DTOs, orchestration, authorization policies
    ├── infrastructure/     SQL Server/Prisma, repositories, email, payment, storage
    ├── presentation/       Express routes, controllers, middleware, serialization
    ├── config/             Validated environment configuration
    └── server.ts           Composition root and process lifecycle

The initial health endpoint is only an infrastructure bootstrap. Business modules are added after requirements and source contracts have been reconciled.

## Dependency direction
- Domain depends on no outer layer.
- Application depends on Domain abstractions.
- Infrastructure implements ports defined by inner layers.
- Presentation calls Application use cases and contains no business rules.
- Composition/root wiring may import Infrastructure implementations to inject dependencies.

Never put database queries in Express controllers. Never return ORM models directly as public API responses.

## Frontend
Keep React + TypeScript + Vite. Organize client code by business feature and shared UI/API concerns. Keep API wire types separate from view models; map between them in feature API adapters.

Proposed structure:
    frontend/src/
    ├── app/                 Router and application providers
    ├── features/            auth, customer, coordinator, manager, specialist, driver
    ├── shared/              API client, reusable UI, hooks and utilities
    ├── contracts/           approved OpenAPI specs and generated types
    ├── App.tsx
    └── main.tsx

## Database and ORM
- Keep Microsoft SQL Server as the initial database target.
- Prisma is the selected ORM candidate.
- Do not generate migrations or run schema-changing commands until existing DDL is reviewed and model mapping approved.
- Preserve primary/foreign keys, unique constraints, indexes, check constraints, defaults, views, triggers, procedures and seed/reference data where required.
- Use explicit transactions for multi-step workflows such as booking/contract/deposit and handover/settlement.

## API principles
- Version endpoints under /api/v1.
- Treat approved OpenAPI documents as the contract source of truth.
- Preserve endpoint semantics, required fields, enum values, status codes and error behavior.
- Use consistent validation and error serialization.
- Apply authentication and role/permission checks at the API boundary and inside sensitive use cases.

## Cross-cutting concerns
Structured logs with request/correlation IDs; health/readiness endpoints; centralized error handling; validation; rate limiting for authentication/OTP; secure private file storage; audit events for approvals, signatures, payment state and trip milestone changes.
