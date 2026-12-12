---
name: feature-delivery
description: >
  Deliver a requested feature end to end, from requirement
  discovery through implementation and verification.
  Use when a feature spans multiple areas, such as
  `frontend/` and `backend/` together.
---

# Feature Delivery

## Objective

Complete the requested user-visible or internal capability with a focused implementation, appropriate tests, and a clear handoff.

## Workflow

1. Read repository guidance and inspect the relevant code, tests, and current behavior.
2. Translate the request into concrete acceptance criteria; resolve consequential ambiguity before committing to a behavior.
3. Identify affected components and existing patterns, then make the smallest cohesive implementation that satisfies the criteria.
4. Add or update focused tests for new behavior and important edge cases.
5. Run the narrowest relevant tests and checks, expanding validation if failures or cross-cutting impact warrant it.
6. Review the final diff for unrelated edits, missed call sites, compatibility issues, and documentation that should change with the implementation.
7. Summarize what changed, what was verified, and any remaining limitations.

## Guidelines

- Preserve existing user behavior unless the request explicitly changes it.
- Keep changes surgical; do not refactor unrelated code or add dependencies without a clear need.
- Treat errors explicitly and follow established logging and user-notification patterns.
- Include related documentation, configuration, and migration updates when they are necessary for the feature to work.
- Never claim a test, build, or manual check passed unless it was actually run.
- Do not commit, publish, or deploy unless the user asks.

## Completion criteria

- Every acceptance criterion is implemented or clearly identified as blocked.
- Focused tests cover introduced behavior and pass, or failures are explained.
- The final change is scoped to the feature and its necessary dependencies.
- The handoff states verification performed and remaining risks or follow-up work.