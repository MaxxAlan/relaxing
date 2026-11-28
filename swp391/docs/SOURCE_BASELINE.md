# Source Baseline and Reuse Inventory

## Source repository
- Repository: https://github.com/maidinhquan/Racehorse-Transport-System
- Default branch observed: main
- The source tree contained approximately 1,051 files at inspection time.
- Its README describes React 19 + TypeScript + Vite, ASP.NET Core 8, SQL Server 2022, six workflows and Docker Compose.
- No LICENSE file was present in the inspected default-branch tree.

## Reuse boundary
This workspace contains a new, independently written starter scaffold. It does not copy source code, UI components, images, OpenAPI JSON, SQL scripts, .NET projects, test fixtures or configuration from the source repository.

Before importing those files, obtain the repository owner's permission or a license that explicitly permits the intended reuse. Keep attribution and required notices with imported materials. Public visibility is not, by itself, a reuse license.

## Exact source paths to request/inspect

### Product and team guidance
- README.md — business overview and six workflow descriptions.
- CONTRIBUTING.md — Git branch and pull-request conventions.
- frontend/CODING_RULES.md — React feature organization, API adapters and UI conventions.
- backend/CODING_RULES.md — original four-layer backend boundaries and API/database rules.

### Frontend baseline (already React)
- frontend/package.json
- frontend/src/**
- frontend/public/**
- frontend/src/contracts/flow1.openapi.json
- frontend/src/contracts/flow2.openapi.json
- frontend/src/contracts/flow3.openapi.json
- frontend/src/contracts/flow4.openapi.json
- frontend/src/contracts/flow5.openapi.json
- frontend/src/contracts/flow6.openapi.json
- frontend/src/contracts/operations.openapi.json

### Database baseline
- HorseTransportDB/HorseTransportDB.sql
- HorseTransportDB/migrate_contract_pdf_optional.sql
- backend/database/** (review migration/seed and database documentation)

### Backend behavior reference (do not mechanically translate)
- backend/Domain/**
- backend/Application/**
- backend/Infrastructure/**
- backend/WebApi/**
- backend/tests/**

Reimplement use cases in TypeScript and compare behavior against approved specifications and tests; do not perform a line-by-line C# to TypeScript translation.

## Import checklist after permission is confirmed
- [ ] Record permission/license and required attribution.
- [ ] Import only selected frontend, contracts, SQL baseline and business-relevant documentation.
- [ ] Exclude .NET build outputs, IDE settings, local secrets, env files, logs, reports, caches, node_modules, bin/obj and generated artifacts.
- [ ] Review SQL for destructive statements and environment assumptions before running.
- [ ] Normalize OpenAPI documents and create a contract compatibility test suite.
- [ ] Document every changed endpoint, field and status explicitly.
