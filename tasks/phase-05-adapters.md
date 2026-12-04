# Phase 05-adapters

## GG-006 — React adapter
Status: TODO
Dependencies: 004, reference subset of 005
Context: AGENTS.md; specs/component-api.md; specs/technical-spec.md
Implementation: Generate named components, dynamic loader, provider, SVG root props/ref and deterministic SSR IDs; add playground.
Acceptance commands (planned; establish at bootstrap): pnpm nx test react; pnpm nx build react; pnpm nx build react-playground
Acceptance: Props and accessibility tested, two differently colored instances, named import bundle and SSR parity.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-007 — Angular adapter
Status: TODO
Dependencies: 004, reference subset of 005
Context: AGENTS.md; specs/component-api.md; specs/technical-spec.md
Implementation: Generate standalone components and dynamic loader, DI defaults, safe templates and deterministic SSR IDs; add playground.
Acceptance commands (planned; establish at bootstrap): pnpm nx test angular; pnpm nx build angular; pnpm nx build angular-playground
Acceptance: Same API behavior, standalone consumer compiles, no duplicate IDs, hydration tested.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

