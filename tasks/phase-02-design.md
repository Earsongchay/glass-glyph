# Phase 02-design

## GG-002 — Design tokens and primitives

Status: DONE

Dependencies: 001

Context: AGENTS.md; design-system/README.md; design-system/tokens.json; design-system/primitives.md

Implemented the typed Aeris projection and SVG primitives in
`packages/assets/authoring`. The fixture generator uses the shared tokens and
writes 26 standalone SVGs under `design-system/fixtures`. The assets package
entry point stays unchanged.

Verification passed:

- Uncached Nx assets lint, build, and test targets, including six tests.
- Strict type checking of the authoring modules and Prettier check.
- Two `pnpm generate` runs produced identical SVG checksums.
- Visually inspected both palettes at 48, 96, 128, and 256 pixels on light and
  dark backgrounds using macOS SVG rendering.

GG-003 can build the secure asset pipeline on this foundation. The fixtures
use proposed tokens and carry no reference-asset approval.
