---
name: backend-development
description: >
  Implement and maintain reliable server-side logic,
  APIs, data access, and background processing.
  Use when implementing routes, services, or persistence in `backend/`.
---

# Backend Development

## Objective

Build server-side behavior that is correct, secure, observable, and compatible with the project's existing interfaces and data model.

## Workflow

1. Inspect the relevant routes, handlers, services, schemas, persistence code, tests, and repository instructions.
2. Trace the request or job lifecycle and identify its callers, data boundaries, and expected failure behavior.
3. Validate input at the boundary and use existing domain types and shared validation helpers.
4. Implement business logic in the established layer; keep transport, domain, and persistence responsibilities clear.
5. Handle authorization, errors, transactions, retries, and idempotency where the operation requires them.
6. Add focused tests for the requested behavior and meaningful edge cases.
7. Run relevant tests, lint, type-check, and migrations or build checks when available.

## Guidelines

- Treat client input and external service responses as untrusted.
- Enforce authorization on the server for every protected operation; authentication alone is not authorization.
- Return explicit, stable error responses without leaking secrets, stack traces, or unnecessary internal details.
- Avoid swallowing exceptions or returning success-shaped fallbacks when an operation failed.
- Preserve compatibility for existing consumers; document or test intentional interface changes.
- Keep secrets in the established secret-management mechanism, never in source code or logs.
- Use bounded timeouts and deliberate retry policies for network calls; avoid retrying non-idempotent operations blindly.
- Make schema and data changes safe to deploy, with the project's migration and rollback conventions.

## Completion criteria

- The server-side behavior and its failure cases are covered by relevant tests.
- Input, authorization, persistence, and external-call boundaries are handled appropriately.
- Existing API and data contracts remain compatible unless a change is explicitly intended.
- Validation results and any remaining operational risks are reported.