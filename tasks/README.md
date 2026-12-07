# Task index

## Quick commands
From a Codex or Claude Code session opened at the repository root, type `implement task GG-001` or `implement next task`. The shared [AGENTS.md](../AGENTS.md) protocol handles task discovery, dependencies, context, implementation, tests, status and local commit. Each command executes only one task. `review task GG-001` is review-only. Start a new session for the next task when useful.

GG-001 and GG-002 are complete. GG-003 is complete. GG-004 is complete. GG-005 is complete (50 V1 glyphs approved). GG-006 to GG-010 are complete. Getting started, Frameworks, Design and Contribute are complete; the app is not release-ready. Use one session per ready task and no overlapping writes. GG-005 reference subset can unblock adapters while remaining catalog grows; final completion needs all 50 reviews. Tasks may split into smaller commits by category, no false completion. Pending decisions: scope availability, exact framework versions, public visibility, visual reference approval. Proposed colors/dimensions subject to reference review.

| ID | Task | Dependencies | Status |
|---|---|---|---|
| GG-001 | [Bootstrap Nx workspace](phase-01-bootstrap.md) | none | DONE |
| GG-002 | [Design tokens and primitives](phase-02-design.md) | 001 | DONE |
| GG-003 | [Secure SVG pipeline](phase-03-pipeline.md) | 001,002 | DONE |
| GG-004 | [Registry and resolver](phase-04-core.md) | 003 | DONE |
| GG-005 | [Reference and initial collection](phase-04-assets.md) | 002,003,004 | DONE (50 V1 glyphs approved; 29 extension drafts stay in review) |
| GG-006 | [React adapter](phase-05-adapters.md) | 004, reference subset of 005 | DONE |
| GG-007 | [Angular adapter](phase-05-adapters.md) | 004, reference subset of 005 | DONE |
| GG-008 | [Catalog site](phase-06-catalog.md) | 006,004 | DONE for catalog, search, detail and export; the four header pages are tracked in GG-011 to GG-014 |
| GG-009 | [CLI and author workflow](phase-06-cli.md) | 003,004 | DONE |
| GG-010 | [Integration and visual QA](phase-07-quality.md) | 005,006,007,008,009 | DONE (acceptance checks pass; see docs/qa/gg-010-report.md) |
| GG-011 | [Getting started page](phase-08-docs-site.md) | 008 | DONE (built snippet exports, keyboard navigation and 390px layout verified) |
| GG-012 | [Frameworks page](phase-08-docs-site.md) | 011 | DONE |
| GG-013 | [Design page](phase-08-docs-site.md) | 011 | DONE |
| GG-014 | [Contribute page](phase-08-docs-site.md) | 011 | DONE |
| GG-015 | [Open-source license and repository files](phase-09-public-readiness.md) | 010 | TODO (licenses selected; owner funding decision pending) |
| GG-016 | [Sponsor and donate surfaces in the catalog](phase-09-public-readiness.md) | 014,015 | TODO |
| GG-017 | [Glyph review polish and catalog audit](phase-09-public-readiness.md) | 010 | IN PROGRESS (audit and five review drafts complete; owner extension decision and glyph approval pending) |
| GG-018 | [Visual snapshots, manual accessibility and housekeeping](phase-09-public-readiness.md) | 010,011-014 | TODO |
| GG-019 | [Release and deployment dry run](phase-final.md) | 011-018 | TODO (final phase) |
| GG-020 | [Adopt shadcn/ui in the catalog](phase-08-docs-site.md) | 008,011 | IN PROGRESS (implemented, automated checks pass; manual keyboard pass pending) |
