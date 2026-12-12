---
name: skill-review
description: >
  Review agent skill files for clarity, accuracy,
  actionability, consistency, and safe scope.
  Use when reviewing skill files in `.claude/skills/`.
---

# Skill Review

## Objective

Make agent skills easy to select and follow, specific enough to guide useful work, and consistent with the repository's actual conventions without inventing unsupported facts.

## Workflow

1. Read the target skill files in full, including their frontmatter and any directly referenced repository guidance.
2. Check that each skill has valid frontmatter, a name matching its parent directory, and a description that clearly signals when to use it.
3. Evaluate whether the skill has a distinct purpose and avoids unnecessary duplication with neighboring skills.
4. Check for actionable steps, relevant edge cases, and completion criteria; prefer concrete instructions over generic advice.
5. Verify repository-specific commands, tools, paths, and conventions against existing files before treating them as facts.
6. Review for internal contradictions, unclear triggers, unsupported assumptions, excessive scope, and unsafe or privacy-insensitive instructions.
7. Report prioritized findings with file and line references. Suggest edits only when requested.

## Review criteria

- **Discoverability:** Is the trigger and intended scope apparent from the description?
- **Actionability:** Can an agent follow the procedure without guessing important decisions?
- **Accuracy:** Are stated tools, commands, project conventions, and constraints supported?
- **Boundaries:** Does the skill make clear what is in scope and when to defer, ask, or report a blocker?
- **Consistency:** Does it fit the repository's other skills without conflicting or repeating them?
- **Safety:** Does it avoid exposing secrets, mishandling private data, or encouraging unapproved destructive actions?
- **Maintainability:** Is the guidance concise, durable, and free of temporary task details?

## Output format

List findings from highest to lowest impact. For each, include severity, the skill file and narrow location, why the guidance is problematic, and a concrete improvement. Separate factual errors from optional quality improvements. If there are no actionable findings, say so and mention any limits on what could be verified.

## Rules

- Do not rewrite or modify skills during a review unless explicitly asked to edit them.
- Do not assume a skill is correct merely because its prose is polished; verify project-specific claims.
- Do not flag stylistic preferences as defects unless they make the skill materially harder to discover or use.
- If there is no repository evidence for a project-specific detail, recommend neutral wording rather than inventing a convention.

## Completion criteria

- All requested skill files have been checked against the criteria above.
- Findings are precise, prioritized, and supported by the text or repository evidence.
- Unverified claims and review limitations are clearly identified.