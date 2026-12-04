# Phase 04-assets

## GG-005 — Reference and initial collection
Status: BLOCKED (reference review pending; 5/50 drafted)
Dependencies: 002,003,004
Context: AGENTS.md; specs/product-spec.md; docs/asset-creation-guide.md; design-system/quality-checklist.md
Implementation: Create five reference glyphs, obtain review, then batches of remaining 45; track each review and provenance separately.
Acceptance commands (planned; establish at bootstrap): pnpm validate; pnpm generate; pnpm nx test assets
Acceptance: 50 approved distinct glyphs; if review pending mark blocked, not done.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.
Progress: five reference glyphs authored as original vectors with status `review` (sliding-window, clear-glass, glass-cutter, door-hinge, cutting-table) via `packages/assets/authoring/reference-assets.ts`; `node packages/assets/authoring/author-references.mjs` writes `assets/<category>/<id>.{svg,json}`. Not approved, so not in the public manifest.
Evidence: `pnpm validate` (5 assets), `pnpm generate`, `pnpm nx test assets`, `pnpm nx run-many -t test` and `pnpm lint` pass. Previews were rendered locally via qlmanage at 384px for sliding-window, glass-cutter and cutting-table only; 48/96/128/256, dark background, recolor and multi-instance checks not yet run. Owner feedback round 1 applied after research: sliding-window interlock stile now sits inside the frame under the head; door-hinge opened flat with 3 round holes per leaf (new `screwHole` primitive); glass-cutter redrawn alone as a pencil-style cutter (ball end, knurled handle, neck, wheel head) with no glass sheet. Still awaiting owner approval.
Blockers: owner/domain visual review of the 5 references (no approvals fabricated); license pending; 45 remaining assets not started, to follow after reference approval.

