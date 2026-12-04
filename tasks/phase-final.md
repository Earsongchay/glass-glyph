# Phase final — release

## GG-019 — Release and deployment dry run
Status: TODO
Dependencies: 011,012,013,014,015,016,017,018
Context: AGENTS.md; docs/deployment-guide.md; docs/publishing-guide.md
Implementation: Public repository and Pages are the target (owner direction), so GG-015 license choice and funding handles are prerequisites. Configure gated release CI, Pages build, dry-run Nx Release, test tarballs and rollback instructions; confirm owner gates.
Acceptance commands (planned; establish at bootstrap): pnpm nx build catalog; release dry-run command verified from installed Nx
Acceptance: No actual public release without license/scope/hosting approval; dry run evidence.
Handoff: record changed files, actual test results, blockers and commit SHA. Do not mark complete without implementation.

