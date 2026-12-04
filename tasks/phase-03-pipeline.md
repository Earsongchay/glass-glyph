# Phase 03-pipeline

## GG-003 — Secure SVG pipeline
Status: TODO
Dependencies: 001,002
Context: AGENTS.md; specs/svg-spec.md; docs/testing-guide.md
Implementation: Implement XML allowlist, metadata validation, SVGO, local ID normalization, AST generation and malicious fixtures.
Acceptance commands (planned; establish at bootstrap): pnpm validate; pnpm optimize; pnpm generate; pnpm nx test assets
Acceptance: Reject unsafe inputs; preserve role markers and refs; clean second generation.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

