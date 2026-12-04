# Phase 05-adapters

## GG-006 — React adapter
Status: DONE
Dependencies: 004, reference subset of 005
Context: AGENTS.md; specs/component-api.md; specs/technical-spec.md
Implementation: Generate named components, dynamic loader, provider, SVG root props/ref and deterministic SSR IDs; add playground.
Acceptance commands (planned; establish at bootstrap): pnpm nx test react; pnpm nx build react; pnpm nx build react-playground
Acceptance: Props and accessibility tested, two differently colored instances, named import bundle and SSR parity.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

### GG-006 evidence
Implemented `@glassglyph/react` named components for the five approved reference glyphs, generated from validated SVG ASTs by `packages/assets/authoring/react.mjs` via `pnpm generate`. `packages/react/src/renderer.tsx` handles core resolution, nested provider defaults, root SVG props/ref, material colors, transforms, accessibility, and `useId` namespacing. `dynamic.tsx` provides local asynchronous loading and a deterministic unknown-name placeholder. The playground shows two differently colored windows and both named and dynamic use. `packages/react/vite.config.ts` preserves modules for tree shaking; a Vite consumer bundle importing only `SlidingWindow` excluded other glyph art.

Checks: `pnpm nx test react` passed (6 tests, including hydration and local ID references); `pnpm nx build react` passed; `pnpm nx build react-playground` passed; `pnpm nx test react-playground` passed (1 test); `pnpm nx lint react` passed; Prettier check passed. Commands used `NX_DAEMON=false NX_ISOLATE_PLUGINS=false` to avoid an Nx daemon stall. No GG-006 blocker. Commit SHA is reported in the session handoff; a commit cannot contain its own SHA.

## GG-007 — Angular adapter
Status: DONE
Dependencies: 004, reference subset of 005
Context: AGENTS.md; specs/component-api.md; specs/technical-spec.md
Implementation: Generate standalone components and dynamic loader, DI defaults, safe templates and deterministic SSR IDs; add playground.
Acceptance commands (planned; establish at bootstrap): pnpm nx test angular; pnpm nx build angular; pnpm nx build angular-playground
Acceptance: Same API behavior, standalone consumer compiles, no duplicate IDs, hydration tested.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

### GG-007 evidence
Implemented `@glassglyph/angular` standalone named components for the five approved reference glyphs, generated from validated SVG ASTs by `packages/assets/authoring/angular.mjs` via `pnpm generate`. The shared `GlyphBase` resolves typed inputs and scoped `provideGlassGlyph` defaults through core, while safe Angular templates bind palette, opacity, transforms, accessibility, and local SVG references. Local IDs require a stable unique `instanceId` for SSR and hydration. `GlassGlyphComponent` loads known local modules asynchronously and renders an unknown-name placeholder. The Angular playground shows two differently colored windows and dynamic use. Usage and SSR guidance are in `packages/angular/README.md`.

Checks: `pnpm nx test angular` passed (4 tests, including SSR repeatability and client hydration); `pnpm nx build angular` passed; `pnpm nx build angular-playground` passed outside the sandbox after a sandbox-only compiler failure; `pnpm nx test angular-playground` passed (1 test); Angular package and playground lint passed; targeted Prettier check passed. Commands used `NX_DAEMON=false NX_ISOLATE_PLUGINS=false`. No GG-007 blocker. Commit SHA is reported in the session handoff; a commit cannot contain its own SHA.

