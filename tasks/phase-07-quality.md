# Phase 07-quality

## GG-010 — Integration and visual QA
Status: BLOCKED (GG-005 incomplete)
Dependencies: 005,006,007,008,009
Context: AGENTS.md; docs/testing-guide.md; specs/technical-spec.md
Implementation: Pack and install in clean consumers, test SSR/accessibility/security, screenshot review, bundle budgets, generated diffs and CI.
Acceptance commands (planned; establish at bootstrap): pnpm nx run-many -t lint test build; pnpm validate; pnpm generate
Acceptance: Measured budgets and reports, 50 approved, reproducible builds and consumer tests.
Handoff: Verified source metadata under `assets/*/*.json`: 5 V1 glyphs approved, 45 in review. The 29 extension drafts are outside V1. Owner subsequently approved the 45 V1 designs. The owner has confirmed private and proprietary terms for V1. Resume after GG-005 verifies and promotes the remaining designs, including owner review of the corrected skylight. GG-010 implementation and acceptance checks are pending.

