# Team Workflow

## Branches
- main: stable submission/deployment baseline.
- develop: integration branch when the team uses one.
- feature/<name>: new feature work.
- bugfix/<name>: non-production bug fixes.
- hotfix/<name>: urgent production fixes.

## Pull requests
- Keep PRs small and focused on one workflow or technical concern.
- Link the requirement/use case and affected API contract.
- Include test results and UI evidence when relevant.
- Require at least one review from another member where team size permits.
- Do not merge with failing required checks.
- Never commit env files, API keys, passwords, OTP secrets, user data or generated build artifacts.

## Commit convention
Use a short imperative summary with a scope when useful:
- feat(flow1): add transport request validation
- test(flow4): cover invalid milestone transitions
- fix(auth): reject expired OTP
- docs(ops): add restore procedure
