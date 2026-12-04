# Phase 04-core

## GG-004 — Registry and resolver
Status: DONE
Dependencies: 003
Context: AGENTS.md; specs/asset-registry.md; specs/component-api.md
Implementation: Generate manifest/types and aliases; implement palette resolution, dimensions, transforms and safe defaults.
Acceptance commands (planned; establish at bootstrap): pnpm nx test core; pnpm nx build core
Acceptance: All precedence, invalid and role tests pass; no framework dependency.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.


## GG-004 evidence
Implemented in `packages/core/src` (`types.ts`, `registry.ts`, `resolve.ts`, generated `generated/registry.ts` and `generated/presets.ts`) with generator `packages/assets/authoring/registry.mjs` wired into `pnpm generate` (`collect()` split out of `pipeline.mjs`). No framework dependency in core.
- Registry: approved-only sorted manifest, `GlyphName`/`GlyphCategory` unions, aliases, PascalCase component and `gg-` selector names, duplicate/alias-collision checks, search exact > prefix > token (default limit 10, cap 50, no SVG bodies). With no approved assets yet the unions are `never` and the manifest is empty; GG-005 populates it.
- Resolver: size/width/height precedence, opacity/glassOpacity clamping, shadow, flip-before-rotate transform about (128,128), palette precedence (explicit prop > inherited `--gg-*` > provider > preset; `color` and `colors.primary` mapped to the asset primaryRole), safe-color validation (blocks url(), markup, declarations), unsupported roles/themes ignored with warnings, accessibility defaults, `mergeDefaults` for nested providers preserving false/0. Warnings are returned, not logged.
- Tests: `pnpm nx run-many -t test build lint` passed (24 tasks); core 40 tests, assets 20 tests; prettier check passed.
- Not covered here: instance ID generation and framework provider wiring (GG-006/GG-007).
