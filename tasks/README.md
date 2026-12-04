# Task index

## Quick commands
From a Codex or Claude Code session opened at the repository root, type `implement task GG-001` or `implement next task`. The shared [AGENTS.md](../AGENTS.md) protocol handles task discovery, dependencies, context, implementation, tests, status and local commit. Each command executes only one task. `review task GG-001` is review-only. Start a new session for the next task when useful.

GG-001 and GG-002 are complete. GG-003 is complete. GG-004 is complete. GG-005 is in progress: reference subset approved, remaining glyphs awaiting review. Use one session per ready task and no overlapping writes. GG-005 reference subset can unblock adapters while remaining catalog grows; final completion needs all 50 reviews. Tasks may split into smaller commits by category, no false completion. Pending decisions: license, scope availability, exact framework versions, public visibility, visual reference approval. Proposed colors/dimensions subject to reference review.

| ID | Task | Dependencies | Status |
|---|---|---|---|
| GG-001 | [Bootstrap Nx workspace](phase-01-bootstrap.md) | none | DONE |
| GG-002 | [Design tokens and primitives](phase-02-design.md) | 001 | DONE |
| GG-003 | [Secure SVG pipeline](phase-03-pipeline.md) | 001,002 | DONE |
| GG-004 | [Registry and resolver](phase-04-core.md) | 003 | DONE |
| GG-005 | [Reference and initial collection](phase-04-assets.md) | 002,003,004 | IN PROGRESS (5 reference glyphs approved; 74 drafts listed as Experimental in the catalog, awaiting review) |
| GG-006 | [React adapter](phase-05-adapters.md) | 004, reference subset of 005 | DONE |
| GG-007 | [Angular adapter](phase-05-adapters.md) | 004, reference subset of 005 | DONE |
| GG-008 | [Catalog site](phase-06-catalog.md) | 006,004 | IN PROGRESS (implementation and automated checks done; browser visual checks pending) |
| GG-009 | [CLI and author workflow](phase-06-cli.md) | 003,004 | DONE |
| GG-010 | [Integration and visual QA](phase-07-quality.md) | 005,006,007,008,009 | TODO |
| GG-011 | [Release and deployment dry run](phase-08-release.md) | 010 | TODO |
