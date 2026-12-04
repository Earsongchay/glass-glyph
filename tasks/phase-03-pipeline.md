# Phase 03-pipeline

## GG-003 — Secure SVG pipeline
Status: DONE
Dependencies: 001,002
Context: AGENTS.md; specs/svg-spec.md; docs/testing-guide.md
Implementation: Implement XML allowlist, metadata validation, SVGO, local ID normalization, AST generation and malicious fixtures.
Acceptance commands (planned; establish at bootstrap): pnpm validate; pnpm optimize; pnpm generate; pnpm nx test assets
Acceptance: Reject unsafe inputs; preserve role markers and refs; clean second generation.
Handoff: XML allowlist, metadata checks, SVGO optimization, local ID normalization, AST output, and malicious-input tests added under packages/assets/authoring. Commands: pnpm validate, pnpm optimize, pnpm generate, pnpm nx test assets, and pnpm format:check passed. Generation repeated cleanly. Workspace lint/test/build reached angular-playground:build, which failed without a diagnostic in this environment; other targets passed. Commit SHA is reported in the task handoff.

