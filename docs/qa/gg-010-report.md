# GG-010 integration and visual QA report

Run date: 2026-12-04.

## Results
- `pnpm nx run-many -t lint test build --skip-nx-cache`: 24 of 24 tasks succeeded.
- `pnpm validate`: 79 assets validated; metadata shows 50 V1 assets `approved`, 29 extension drafts in `review`.
- `pnpm generate` run twice: outputs byte-identical (no codegen drift).
- `pnpm qa:consumers` (`tools/qa/consumers.mjs`): packs assets/core/react/angular/cli, installs into clean React and Angular consumers, renders all 50 glyphs, runs SSR, and bundles a named single-glyph import.

## Measured budgets (named `ClearGlass` import, minified, gzip; budget 25 KiB)
| Framework | Size |
| --- | --- |
| React | 3831 bytes |
| Angular (after Angular linker) | 4704 bytes |

The Angular check links the partially compiled package first, as an application builder does. Without the linker, bundlers cannot tree-shake `ɵɵngDeclare*` calls. `@glassglyph/core` declares `sideEffects: false` so the registry is dropped from single-glyph bundles.

## Visual review
`v1-review-0.png` to `v1-review-4.png`: all 50 V1 glyphs at four sizes on light and dark backgrounds.
