# Phase 06-cli

## GG-009 — CLI and author workflow
Status: DONE
Dependencies: 003,004
Context: AGENTS.md; specs/cli-spec.md; docs/ai-generation-guide.md
Implementation: Implement offline bounded search/info/list/exists/request/validate/optimize/generate-components/audit/export, help and exit codes.
Acceptance commands (planned; establish at bootstrap): pnpm nx test cli; pnpm nx build cli
Acceptance: Offline JSON contracts, no duplicates, no unsafe paths, explicit write commands.
Handoff: Implemented `packages/cli/src/index.ts` and `main.ts`, command tests, package bin, and usage in `specs/cli-spec.md`. Offline approved-only search/list/info/exists, deduplicated request queue, pipeline-backed validate/optimize/audit, generator invocation, and bounded validated SVG export are implemented. Required explicit workspace for writes, safe relative export paths, overwrite guard, JSON output and exit codes are covered. `pnpm nx test cli`, `pnpm nx build cli`, and `pnpm nx lint cli` passed; source pipeline validation and audit smoke checks passed. Local commit SHA is reported in the session handoff (a commit cannot contain its own SHA).

