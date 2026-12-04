# Phase 06-catalog

## GG-008 — Catalog site
Status: IN PROGRESS
Dependencies: 006,004
Context: AGENTS.md; specs/catalog-spec.md; design-system/README.md
Implementation: Implement search, filters, detail preview, customization, reset, snippet generation and standalone SVG export; accessible responsive UI.
Acceptance commands (planned; establish at bootstrap): pnpm nx test catalog; pnpm nx build catalog
Acceptance: Keyboard, export, palette, copy and mobile tests; both framework snippets valid.
Handoff: Implemented the React/Vite catalog in apps/catalog (search, URL filters,
responsive cards, detail controls, reset, React/Angular snippets, copy, and
standalone SVG export from approved source art). Updated the catalog's core
dependency, lockfile, and lint boundary. `pnpm nx lint catalog`,
`pnpm nx test catalog` (6 tests), and `pnpm nx build catalog` passed on
2026-12-04. Browser runtime exposed no browser backend, so required desktop
and mobile screenshots and hands-on keyboard/contrast checks remain unverified.
Complete those checks before marking DONE. Commit SHA is reported after commit.

