# API Contract Policy

The existing OpenAPI files are not copied into this workspace yet. Once reuse permission is confirmed, approved OpenAPI documents from the source repository become the compatibility baseline.

## Rules
1. Every endpoint declares method, path, authentication, required role/permission, request schema, response schema, status codes and error cases.
2. Review API contracts before frontend/backend integration.
3. Do not rename fields, change enum strings, change nullable behavior or remove endpoints without an explicit compatibility decision.
4. Keep request/response wire DTOs separate from domain entities and ORM records.
5. Validate all input at the API boundary using Zod.
6. Document pagination, sorting, filtering, date/time format, upload limits and idempotency requirements.
7. Sensitive operations (OTP, signing, payment callbacks, approvals, milestone changes and settlement) require explicit authorization and audit records.

## Proposed error envelope
This is a new target convention, not a claim about the source API. Reconcile it with approved source contracts before switching frontend clients.

    {
      "error": {
        "code": "VALIDATION_ERROR",
        "message": "Request validation failed",
        "details": [],
        "requestId": "correlation-id"
      }
    }

## Contract tests
- Validate the Node API against each approved OpenAPI document.
- Compare status codes and response field names/types.
- Test success, validation failure, unauthorized, forbidden, not found and conflict cases.
- Include state-transition and idempotency cases for payment, signing and approvals.
- Fail CI on unapproved contract drift.
