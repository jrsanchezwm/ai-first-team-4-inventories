---
name: create-a-feature-plan
description: Analyze a feature request and repository, then draft a reviewable implementation plan that follows approved team plans and templates. Use before feature implementation when the user requests planning; do not use to implement the feature.
metadata:
  short-description: Draft repository-aware feature plans
---

# Create a Feature Plan

Create a concise, evidence-based implementation plan for the requested feature. The result is a draft for human review. Analyze the request and repository; do not write application code, implement the feature, or present unapproved decisions as settled.

## Workflow

1. Read the repository instructions and the product, scope, architecture, and implementation-plan documents that govern the request. Follow any additional planning instructions in `AGENTS.md`.
2. Find approved plans and plan templates in the repository. Inspect relevant examples for their structure, terminology, level of detail, status labels, and validation expectations. Prefer an explicit approved template; otherwise follow the closest applicable approved plan.
3. If no approved template or plan exists, say so in the draft. Use the closest existing plan only as a provisional formatting reference, and identify its approval status. Do not claim a convention is approved when the evidence does not establish that.
4. Inspect the relevant code and repository structure. Trace existing patterns, affected components and boundaries, contracts and data flow, dependencies, and available validation commands. Use repository evidence; distinguish absent scaffolding from implemented behavior.
5. Compare the request with approved scope and architecture. Identify conflicts, necessary approvals, risks, and reasonable alternatives. Recommend an option only when evidence supports it; leave unresolved product or architecture choices as questions.
6. Draft the plan in the repository's established location and format when known. Keep it clearly marked **Draft for human review** (or the repository's equivalent). Do not edit unrelated files.

## Plan content

Include only sections relevant to the feature, while covering:

- **Objective and outcome:** what problem the feature addresses and how success can be observed.
- **Scope:** included work, exclusions, and affected users or flows.
- **Verifiable acceptance criteria:** observable behavior with clear pass/fail outcomes.
- **Repository findings:** existing patterns, affected components/files, boundaries, and relevant implementation status.
- **Contracts and data:** API or UI contracts, persistence/schema implications, and compatibility or migration concerns when applicable.
- **Dependencies and sequencing:** prerequisites, integration points, and meaningful implementation boundaries.
- **Risks and alternatives:** material tradeoffs and mitigations; include rollback or recovery steps when persistence, migrations, deployment, or other hard-to-reverse changes make them relevant.
- **Validation:** applicable existing checks and the evidence expected. Do not invent commands or claim checks were run. If commands are planned or unavailable, state that.
- **Facts, assumptions, and open questions:** keep these separate. Cite repository files or observed code for facts; label assumptions explicitly; phrase unresolved decisions as questions for the appropriate reviewer.
- **Review gates:** call out decisions that require human approval under repository instructions.

## Guardrails

- Preserve the user's requested scope and the repository's approved product boundaries.
- Never invent requirements, architecture decisions, dependencies, schema choices, or team approvals. Offer alternatives or ask open questions instead.
- Treat drafts as drafts. A draft plan does not authorize implementation; honor repository approval gates before any feature work.
- Do not write code or modify application files as part of this skill. Only create or edit the requested plan artifact.
- Avoid duplicating whole source documents. Summarize relevant constraints and point to their repository paths.
