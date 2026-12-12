---
name: code-review
description: >
  Review code changes for correctness, regressions,
  security-relevant risks, and missing validation.
  Use when reviewing a diff anywhere in the repository,
  including `frontend/`, `backend/`, and `evaluations/`.
---

# Code Review

## Objective

Identify actionable defects introduced by a change, prioritizing user impact and correctness over style preferences.

## Workflow

1. Read the change diff and enough surrounding code to understand intended behavior and established conventions.
2. Trace affected callers, data flow, state transitions, and error paths where needed.
3. Check for regressions in edge cases, compatibility, validation, authorization, persistence, concurrency, and resource handling relevant to the change.
4. Inspect existing tests and run focused checks when possible; do not infer test results from code inspection.
5. Report only findings supported by concrete evidence in the changed code or its direct impact.

## Finding format

For each finding, include:

- **Severity:** Critical, High, Medium, or Low, based on likely impact and conditions.
- **Location:** The narrowest relevant file and line.
- **Issue:** The specific behavior that is incorrect or risky.
- **Impact:** When and how a user or system is affected.
- **Recommendation:** A concise direction for fixing the issue.

Order findings from highest to lowest severity. If no actionable findings are identified, say so and note important validation that was not run.

## Rules

- Review the change, not unrelated pre-existing issues.
- Do not report speculative concerns as confirmed defects; state required assumptions or omit them.
- Avoid style-only feedback unless it causes a concrete maintenance or behavior problem.
- Do not make edits during a review unless implementation is explicitly requested.
- Do not expose secrets or reproduce sensitive data in review output.

## Completion criteria

- Each finding is actionable, evidence-based, and tied to a precise location.
- Findings distinguish confirmed behavior from assumptions.
- Relevant test or build checks are reported accurately.