# Development and Deployment Runbook

## Local development
1. Install Node.js 22+ and npm.
2. Install dependencies separately in backend/ and frontend/.
3. Copy backend/.env.example to backend/.env.
4. Start the API and React client in separate terminals, or use Compose.
5. Keep SQL Server external until the database baseline is authorized and reviewed.

## Commands
Backend:
    cd backend
    npm install
    npm run typecheck
    npm test
    npm run build
    npm run dev

Frontend:
    cd frontend
    npm install
    npm run build
    npm run dev

Compose:
    docker compose up --build
    docker compose down

## Service checks
- API: GET /api/v1/health
- Frontend: http://localhost:5173
- API base: http://localhost:3000

## Production deployment checklist
- [ ] Build immutable container images.
- [ ] Configure secrets in the deployment platform, never in Git.
- [ ] Configure HTTPS, domain, CORS and trusted proxy behavior.
- [ ] Configure managed SQL Server or approved private network access.
- [ ] Apply only reviewed database migrations after backup.
- [ ] Configure health/readiness probes and restart policy.
- [ ] Configure structured logs, alerts and retention.
- [ ] Verify backup restoration and deployment rollback.
- [ ] Run smoke tests for authentication and the six critical workflows.

Production topology, hosting provider and cloud services are intentionally undecided.
