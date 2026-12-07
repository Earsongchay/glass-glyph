# Phase 08-docs-site

The header navigation links to four routes that currently render a one-sentence stub. These tasks make them real. Reference sites studied: Lucide (Guide, Packages, Contributing, License, Sponsor), Iconoir (per-framework docs, FAQ, naming, contribute, donate) and Tabler (usage per framework, stroke width, license).

## GG-011 — Getting started page
Status: DONE
Dependencies: 008
Context: AGENTS.md; specs/catalog-spec.md; specs/component-api.md; packages/react/README.md
Implementation: Route #/getting-started. Sections: what GlassGlyph is, requirements (Node, React and Angular versions from package.json), install (not-yet-published note), first glyph in React and in Angular, typed key and resolveName, recolor with role props, sizing, accessibility basics (title, description, decorative), offline and no-runtime-network guarantee, next steps links. Replace the `InfoPage` stub for this route in apps/catalog/src/app.tsx with a real page (split into a component per page if app.tsx grows). Hash route must work on direct load and reload, with a sidebar or in-page table of contents on desktop, headings, copyable code blocks reusing the existing copy control, and mobile layout at 390px. Snippets must be generated from or checked against real exports so they cannot drift. No raw HTML injection. Install commands may be shown only with a clear 'not yet published' note until GG-019 and owner gates pass; never claim @glassglyph is available.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Acceptance: Page renders real content on direct load; snippets match actual exports (test imports each snippet's names from the built packages); keyboard and mobile checks pass; no claim of publication.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

Handoff (GG-011): Added apps/catalog/src/docs.tsx (CodeBlock with copy control, DocPage with TOC, Section), pages/getting-started.tsx, pages/getting-started-content.ts (snippets; Node/React/Angular versions read from root package.json) and pages/getting-started.spec.tsx; routed #/getting-started in app.tsx and removed its InfoPage stub; added doc styles with a 800px breakpoint. Tests: `pnpm nx run-many -t test lint build -p catalog` passed (10 tests, lint and build clean). The spec parses every snippet's imports and checks them against real @glassglyph/react and @glassglyph/core exports and, initially, the Angular source exports, plus resolveName behavior. Update after GG-020: the 390px layout was checked with headless Chrome screenshots (no horizontal page scroll). Completion: catalog:test now builds the Angular adapter and checks Angular snippet imports against the exports of its built declaration entry point. All 11 catalog tests, lint and build passed. In headless Chrome the direct route and reload rendered at 390px with no horizontal page overflow. Tab reached the contents, all seven copy buttons and code blocks, and the next steps. Enter on Install moved focus to its heading, and Shift+Tab from Browse the catalog returned to the accessibility snippet. No alias exists in the registry yet, so the page shows resolveName with an id and an unknown name. Install commands are labeled not yet published.

## GG-012 — Frameworks page
Status: TODO
Dependencies: 011
Context: AGENTS.md; specs/component-api.md; specs/technical-spec.md; docs/qa/gg-010-report.md
Implementation: Route #/frameworks with React and Angular tabs or anchored sections. Cover named components, the dynamic GlassGlyph component and loaders, provideGlassGlyph defaults, props or inputs table, SSR and hydration notes, instance ids, tree-shaking and measured bundle sizes from docs/qa/gg-010-report.md, and the Angular linker note. Include an API table generated from specs or types so it cannot drift. Replace the `InfoPage` stub for this route in apps/catalog/src/app.tsx with a real page (split into a component per page if app.tsx grows). Hash route must work on direct load and reload, with a sidebar or in-page table of contents on desktop, headings, copyable code blocks reusing the existing copy control, and mobile layout at 390px. Snippets must be generated from or checked against real exports so they cannot drift. No raw HTML injection. Install commands may be shown only with a clear 'not yet published' note until GG-019 and owner gates pass; never claim @glassglyph is available.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Acceptance: Both frameworks documented with verified snippets; measured numbers match the QA report; table generated or tested against source.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-013 — Design page
Status: TODO
Dependencies: 011
Context: AGENTS.md; specs/svg-spec.md; design-system/README.md; design-system/tokens.json; design-system/primitives.md
Implementation: Route #/design. Aeris 3D principles, isometric geometry, material roles with live swatches rendered from the real approved glyphs, palette tokens from tokens.json, size and safe-margin rules, shadow and glass-opacity behavior, light and dark guidance, accessibility rules, what is out of style. Replace the `InfoPage` stub for this route in apps/catalog/src/app.tsx with a real page (split into a component per page if app.tsx grows). Hash route must work on direct load and reload, with a sidebar or in-page table of contents on desktop, headings, copyable code blocks reusing the existing copy control, and mobile layout at 390px. Snippets must be generated from or checked against real exports so they cannot drift. No raw HTML injection. Install commands may be shown only with a clear 'not yet published' note until GG-019 and owner gates pass; never claim @glassglyph is available.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Acceptance: Tokens shown come from tokens.json at build time, not copied by hand; swatch demos use real components; contrast and keyboard checks pass.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-014 — Contribute page
Status: TODO
Dependencies: 011
Context: AGENTS.md; docs/asset-creation-guide.md; specs/cli-spec.md; design-system/quality-checklist.md; CONTRIBUTING.md
Implementation: Route #/contribute. Add-one-asset workflow, the CLI commands and what they validate, the quality checklist, provenance and review gates, how to request a glyph, duplicate and recolor-variant rule, how to report issues, links to GitHub issues and CONTRIBUTING. Must reflect the final license from GG-015. Replace the `InfoPage` stub for this route in apps/catalog/src/app.tsx with a real page (split into a component per page if app.tsx grows). Hash route must work on direct load and reload, with a sidebar or in-page table of contents on desktop, headings, copyable code blocks reusing the existing copy control, and mobile layout at 390px. Snippets must be generated from or checked against real exports so they cannot drift. No raw HTML injection. Install commands may be shown only with a clear 'not yet published' note until GG-019 and owner gates pass; never claim @glassglyph is available.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Acceptance: Commands match specs/cli-spec.md and real CLI help output; links resolve; reflects the license decision.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

## GG-020 — Adopt shadcn/ui in the catalog
Status: IN PROGRESS (implemented, automated checks pass; manual keyboard pass pending)
Dependencies: 008, 011
Context: AGENTS.md; apps/catalog; owner request to use shadcn/ui via the shadcn CLI
Implementation: Tailwind v4 (@tailwindcss/vite), `@/` alias in apps/catalog tsconfig and vite config, `components.json` (radix-vega), components added with `shadcn add` (button, input, label, select, tabs, card, badge, alert, checkbox, slider, separator, toggle-group, scroll-area) in src/components/ui. Aeris colors are mapped to shadcn theme tokens in src/style.css. Scope is apps/catalog only.
Acceptance commands: pnpm nx test catalog; pnpm nx lint catalog; pnpm nx build catalog
Handoff (GG-020): Migrated app.tsx, docs.tsx and the Getting started page to shadcn Button, Input, Label, Select, Slider, Checkbox, Tabs, ToggleGroup, Card, Badge and Alert. Color pickers stay native inputs (aria-label per role) because shadcn has no color picker. Deviations from CLI output: the CLI imported `cn` from an npm package named `cn`; replaced with a local `cn` using clsx and tailwind-merge. Slider forwards aria-label to its thumb. Dependencies pinned to exact versions. Added src/test-setup.ts (ResizeObserver and pointer polyfills for jsdom) and a vitest setup entry; Radix tabs activate on mousedown, so the spec dispatches mousedown. Results: `pnpm nx run-many -t test lint build -p catalog` and `pnpm format:check` pass (11 tests). Main JS bundle grew from 371,025 to about 536 KB; CSS is about 59 KB; no size gate covers the catalog. Visual check with headless Chrome at 1280px and a 390px iframe: home, glyph detail and Getting started render correctly. pnpm-lock.yaml also changed some @rolldown binding versions as a side effect of installing. Remaining: manual keyboard walk through Tabs, Select, Slider and ToggleGroup. Tabs, Select and Slider markup is Radix, which provides the keyboard behavior, but I did not test it by hand.
