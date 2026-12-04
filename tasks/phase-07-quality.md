# Phase 07-quality

## GG-010 — Integration and visual QA
Status: DONE
Dependencies: 005,006,007,008,009
Context: AGENTS.md; docs/testing-guide.md; specs/technical-spec.md
Implementation: Pack and install in clean consumers, test SSR/accessibility/security, screenshot review, bundle budgets, generated diffs and CI.
Acceptance commands (planned; establish at bootstrap): pnpm nx run-many -t lint test build; pnpm validate; pnpm generate
Acceptance: Measured budgets and reports, 50 approved, reproducible builds and consumer tests.
Handoff: 2026-12-04: 50 V1 assets are `approved` in `assets/*/*.json` (29 extension drafts remain `review`). Evidence: `pnpm nx run-many -t lint test build --skip-nx-cache` 24/24 passed; `pnpm validate` 79 assets; `pnpm generate` twice gave identical output; `pnpm qa:consumers` passed (packed React and Angular consumers render all 50, SSR, named-import budget React 3831 B / Angular 4704 B gzip vs 25 KiB). Fixes: `@glassglyph/core` `sideEffects: false`, Angular linker in the consumer bundler, primary-role palette alias. Report and screenshots: `docs/qa/`. GG-005 closed 2026-12-04, so GG-010 is DONE. `pnpm format:check` still flags pre-existing `apps/catalog/src/app.tsx`.

