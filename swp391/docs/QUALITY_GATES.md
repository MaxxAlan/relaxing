# Quality Gates and Definition of Done

A feature is not complete because its screen loads or its endpoint returns HTTP 200.

## Static and build
- [ ] Clean dependency install.
- [ ] TypeScript typecheck passes.
- [ ] Lint passes.
- [ ] Production build passes.
- [ ] No secrets or local environment files are tracked.

## Backend tests
- [ ] Unit tests for domain rules and use cases.
- [ ] Integration tests for repository/database behavior.
- [ ] API tests for request validation, response contract and status codes.
- [ ] Authorization tests for every role and privileged action.
- [ ] State-transition tests, including invalid transitions.
- [ ] Payment/OTP/signing callback tests, including replay and duplicate requests.

## Frontend tests
- [ ] Build and typecheck pass.
- [ ] Tests for critical forms and role-specific routes.
- [ ] API error/loading/empty states are handled.
- [ ] Accessibility basics: labels, keyboard behavior, contrast and focus.
- [ ] End-to-end tests cover the six business workflows.

## Data and security
- [ ] Foreign keys, uniqueness and transactional boundaries are verified.
- [ ] No destructive migration without review and backup.
- [ ] Passwords are hashed; secrets remain server-side.
- [ ] Logs redact credentials, OTPs, tokens and sensitive user/horse data.
- [ ] Upload type, size, ownership and access are validated.

## Operations
- [ ] Health check works.
- [ ] Container starts from a clean checkout.
- [ ] Logs identify request/correlation IDs.
- [ ] Backup and restore have been tested.
- [ ] Rollback procedure is documented.

Every feature PR should include scope, affected workflows, API/DB contract changes, test results, UI evidence, migration/rollback notes and known limitations.
