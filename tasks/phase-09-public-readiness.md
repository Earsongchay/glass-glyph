# Phase 09-public-readiness

Owner direction: the repository becomes public with donate or sponsor options. This reverses the earlier private and proprietary stance, so licensing is an explicit owner gate before anything is made public. Reference sites: Lucide (README Sponsors section, FUNDING.yml, CODE_OF_CONDUCT, Sponsor link in header and footer) and Iconoir (Donate button in header and hero, mission blurb, four-column footer).

## GG-015 — Open-source license and repository files
Status: TODO
Dependencies: 010
Context: AGENTS.md; docs/publishing-guide.md; CONTRIBUTING.md; README.md
Implementation: Present the owner with license options for code and for artwork separately (for example MIT or Apache-2.0 for code; MIT, CC BY 4.0 or similar for artwork) and record the chosen decision. Then add LICENSE (and an artwork license file if different), update every asset provenance `license` field through source and regenerate, update package.json license fields, rewrite CONTRIBUTING.md (remove the private notice), add CODE_OF_CONDUCT.md, SECURITY.md, issue templates (bug, glyph request), a pull request template and .github/FUNDING.yml, and rewrite README with badges, packages table, install note, contributing, license and sponsors sections. Audit git history and files for secrets, private data and third-party artwork before the repo goes public. Update docs/publishing-guide.md and docs/deployment-guide.md.
Acceptance commands: pnpm validate; pnpm generate; git diff --exit-code; pnpm nx run-many -t lint test build
Acceptance: Owner has chosen licenses in writing; no file claims a license the owner has not chosen; secrets and history audit report recorded; this task never changes repository visibility.
Owner gates (cannot be decided by an agent): code license, artwork license, GitHub Sponsors or Open Collective or Ko-fi or other handle for FUNDING.yml (never invent a handle; leave FUNDING.yml out until given), whether to keep the Earsongchay/glass-glyph name, and the act of switching the repo to public.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-016 — Sponsor and donate surfaces in the catalog
Status: TODO
Dependencies: 014, 015
Context: AGENTS.md; specs/catalog-spec.md; apps/catalog/src/app.tsx
Implementation: Add a Sponsor or Donate button to the header and hero, a Sponsor route (#/sponsor) explaining what funding supports (new glyphs, maintenance, hosting), a footer with project, support and developer columns (license, GitHub, issues, changelog, contribute, sponsor), a 'free and open source' blurb, and a sponsors or thank-you section that renders from a data file. Links come only from the owner-provided funding handles; no payment widgets, no third-party scripts, no tracking, and links open with rel noopener.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Acceptance: Header, footer and #/sponsor work on desktop and mobile; every external link is checked against owner-supplied URLs; no third-party scripts added; keyboard and contrast checks pass.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-017 — Glyph review polish and catalog audit
Status: DONE
Dependencies: 010
Context: AGENTS.md; specs/product-spec.md; design-system/quality-checklist.md; docs/asset-creation-guide.md
Implementation: Audit the 50 approved glyphs against the product-spec catalog list and category counts (components 12, materials 10, tools 12, hardware 10, equipment 6), fix any mismatch. Revise the weakest glyphs through targeted `revise image` work with owner review: glass-running-pliers versus glass-nippers, grinder, rubber-seal, tempered-glass versus clear-glass. Record a domain review of tools versus equipment and material depictions. Decide whether the 29 GlassFlow extension glyphs ship in V1 or as a separate extension package.
Acceptance commands: pnpm validate; pnpm generate; pnpm nx run-many -t lint test build
Acceptance: Counts match the spec; each revised glyph has before and after renders and a fresh owner approval; extension scope decision recorded.
Revised glyphs return to `review` until the owner approves them again; never edit approved art silently.
Handoff: 2026-12-07: audited approved metadata against the exact V1 list (12/10/12/10/6 match), rendered the six named glyphs at 384 px, recorded domain findings, and authored five review-only vector revisions with before/after renders (`docs/qa/gg-017-audit.md`, `docs/qa/gg-017/`). After draft authoring, `pnpm validate` passed (79 assets; existing SVGO warnings), `pnpm generate` passed with no tracked output changes, and Nx lint/test/build passed 24/24 (21 cache hits); `git diff --check` passed. Pending: owner decision on the 29 GlassFlow extension drafts and owner review of revised artwork, followed by full-size visual checks and promotion. No approved geometry or public export changed. Commit SHA is reported after commit, not embedded here.
Completion (2026-12-08): final checks run. `pnpm validate` passed (79 assets), `pnpm generate` produced no further changes, `pnpm nx run-many -t lint test build` passed for 8 projects, `pnpm qa:consumers` passed (React 3830 B and Angular 4703 B gzip named import) and `pnpm format:check` passed. Updated stale 50-glyph expectations to 79 in packages/angular/src/render.spec.ts, packages/assets/src/index.spec.ts and tools/qa/react-consumer.mjs, and replaced the catalog experimental-card test, since no draft glyphs remain (the experimental code path in apps/catalog/src/catalog.ts is kept for future drafts). Owner approvals (five revisions, 29 extensions, 2026-12-07) are recorded in each asset's provenance and docs/qa/gg-017-audit.md from an earlier session; they were not re-confirmed in this session. docs/qa/gg-010-report.md still describes the earlier 50-glyph state and is left as a dated record.

## GG-018 — Visual snapshots, manual accessibility and housekeeping
Status: TODO
Dependencies: 010, 011, 012, 013, 014
Context: AGENTS.md; docs/testing-guide.md; docs/qa/gg-010-report.md
Implementation: Add pinned-platform browser snapshot tests for default and alternate palettes at 48, 128 and 256 on light and dark backgrounds (human-approved baselines, never updated to hide failures); complete and record a manual accessibility pass of the catalog and all header pages; fix `pnpm format:check` (apps/catalog/src/app.tsx); remove the stray Nx analytics flag in nx.json and decide whether tracked dist/ output should be gitignored; extend CI to run the consumer QA (pnpm qa:consumers) and the snapshot job.
Acceptance commands: pnpm nx run-many -t lint test build; pnpm format:check; pnpm qa:consumers
Acceptance: Snapshots committed with reviewed baselines; accessibility report in docs/qa; CI green including consumer QA; format check passes.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.
