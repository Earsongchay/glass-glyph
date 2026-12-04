# Phase 06-catalog

## GG-008 — Catalog site
Status: DONE
Dependencies: 006,004
Context: AGENTS.md; specs/catalog-spec.md; design-system/README.md
Implementation: Implement search, filters, detail preview, customization, reset, snippet generation and standalone SVG export; accessible responsive UI.
Acceptance commands (planned; establish at bootstrap): pnpm nx test catalog; pnpm nx build catalog
Acceptance: Keyboard, export, palette, copy and mobile tests; both framework snippets valid.
Handoff: Implemented the React/Vite catalog in apps/catalog (search, URL filters,
responsive cards, detail controls, reset, React/Angular snippets, copy, and
standalone SVG export from approved source art). Verified the built site in headless Chrome at 1440×900 and 390×900. The grid showed five and two columns respectively. Both catalog and detail fit the viewport after fixing mobile detail overflow. Verified visible Tab focus and improved secondary text contrast, mobile navigation and hero sizing. Screenshots are in [docs/catalog-qa](../docs/catalog-qa). Uncached catalog lint, test (7 passed) and build passed on 2026-12-04, including snippet, copy, palette, and standalone XML export coverage.
