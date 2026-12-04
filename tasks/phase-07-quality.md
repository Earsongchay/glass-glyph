# Phase 07-quality

## GG-010 — Integration and visual QA
Status: TODO
Dependencies: 005,006,007,008,009
Context: AGENTS.md; docs/testing-guide.md; specs/technical-spec.md
Implementation: Pack and install in clean consumers, test SSR/accessibility/security, screenshot review, bundle budgets, generated diffs and CI.
Acceptance commands (planned; establish at bootstrap): pnpm nx run-many -t lint test build; pnpm validate; pnpm generate
Acceptance: Measured budgets and reports, 50 approved, reproducible builds and consumer tests.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

