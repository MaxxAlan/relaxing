# SWP391 — Racehorse Transport System (Node.js + React)

Independent workspace for rebuilding the Racehorse Transport System as a Node.js + React application. This folder lives inside the multi-project relaxing repository so other course projects can sit beside it.

## Status
- [x] Workspace and target architecture documented.
- [x] Node.js + TypeScript + Express API bootstrap.
- [x] React + TypeScript + Vite bootstrap.
- [x] Health endpoint and initial automated API tests.
- [x] Docker Compose development setup; SQL Server remains external.
- [x] CI workflow for backend typecheck/test/build and frontend build.
- [ ] Authorized source baseline import.
- [ ] Domain model and API contract reconciliation.
- [ ] Complete implementation of the six business flows.
- [ ] End-to-end tests and production hardening.

This is a starter workspace. The .NET application has not yet been ported.

## Technology
Node.js 22+, TypeScript, Express 5, Zod, Prisma candidate, SQL Server 2022, React 19, Vite, Vitest, Supertest, Docker and GitHub Actions.

## Layout
    swp391/
    ├── backend/
    ├── frontend/
    ├── docs/
    └── compose.yaml

## Run locally
Requirements: Node.js 22+ and npm. Docker Desktop is optional.

Backend:
    cd backend
    npm install
    cp .env.example .env
    npm run dev

API health check: http://localhost:3000/api/v1/health

Frontend:
    cd frontend
    npm install
    npm run dev

Frontend: http://localhost:5173

Compose, run from this directory:
    docker compose up --build

SQL Server is intentionally not provisioned by Compose. Configure database access only after the source DDL has been reviewed and authorized for reuse.

## Business scope
See docs/DOMAIN_SCOPE.md. Architecture and porting rules are in docs/ARCHITECTURE.md.

## Source baseline and reuse
Source project: https://github.com/maidinhquan/Racehorse-Transport-System

No LICENSE file was present in the inspected default-branch tree when this workspace was prepared. Therefore this folder does not copy the source frontend implementation, OpenAPI JSON files, SQL scripts, .NET source, images or other project assets. See docs/SOURCE_BASELINE.md for exact paths to request/confirm before importing. The starter code here is independently written.

## Rules
1. Never commit secrets, credentials, customer data or production horse/transport records.
2. Do not alter the source SQL schema before auditing tables, constraints, triggers, procedures and seed data.
3. Keep the .NET project as a behavior reference; implement the Node.js version independently and compare behavior against approved requirements/contracts.
4. Preserve all six workflows and role-based authorization. Never replace business behavior with mock success responses.
5. Every migrated feature needs unit, integration and authorization tests.
