# Phase 01-bootstrap

## GG-001 — Bootstrap Nx workspace

Status: DONE

Dependencies: none

Context: AGENTS.md, specs/technical-spec.md, docs/development-guide.md

Implemented the root Nx and pnpm configuration, lockfile, dependency rules,
five private packages, three app shells, smoke tests, and CI workflow.
Updated README.md and docs/development-guide.md with local commands.

Verification passed:

- Frozen offline install into a fresh directory using the populated pnpm store.
- Nx graph export and project listing with all eight projects.
- Nx lint, test, and build across all eight projects, including eight smoke tests.
- Format and peer dependency checks.
- Lint accepted the catalog's React import and rejected Angular and CLI imports.
- The catalog development server returned its HTML on localhost.

The Angular application build required local process sockets in the managed
sandbox. The GitHub Actions workflow has not run on a remote branch.
GG-002 is ready and starts from the existing design tokens and primitive specs.
