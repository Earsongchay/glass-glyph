# GlassGlyph agent instructions

## Short task commands
A user prompt such as "implement task GG-001", "implement GG-001", or "implment task GG-001" is a complete instruction to execute exactly that task end to end. Do not ask for the longer prompt or confirmation of ordinary implementation steps. Task IDs are case-insensitive. "implement next task" means the first unfinished task whose dependencies are satisfied in tasks/README.md, not all remaining tasks. "review task GG-001" means review only, not implement or commit. Explicit user constraints override these defaults.

## Task execution protocol
1. Inspect git status/current branch. Read tasks/README.md, locate the exact task section and read its required context files. Do not load unrelated phases or all SVGs.
2. Verify dependencies against task status and actual repository evidence. If prerequisites or owner approval are missing, report the blocker without silently implementing other tasks. If already complete, verify and report; do not redo it unnecessarily.
3. Implement the actual requested code, tests and generated outputs. Work only within this task. Follow the public component API and SVG/design rules. Make reasonable local implementation decisions without asking unless they change approved scope or require a protected action.
4. Run the task's acceptance checks and relevant regression checks. Fix failures within scope. If checks cannot run, document the reason and do not claim they passed.
5. Update the exact task section and task index consistently with DONE, IN PROGRESS or BLOCKED, test evidence and handoff. DONE requires real implementation and all required acceptance criteria; docs-only changes do not complete an implementation task. Never fabricate review approvals. Preserve existing progress.
6. Inspect the diff, stage only task-related changes and create one focused local git commit including the task ID (unless user says not to commit or environment prevents it). Report the actual commit SHA after committing; do not attempt to put a commit's own SHA inside itself. Do not push unless requested. Respect existing branch/worktree and unrelated edits.
7. Report succinctly: task ID/status, implemented changes, actual tests, commit SHA (or why unavailable), blockers and next ready task. Stop after this task. No automatic next task or publishing.

## Project rules
Pure SVG, Aeris 3D only, 50 approved V1 assets. Nx + pnpm, React/Angular parity. Follow specs/component-api.md for public contracts and SVG spec/tokens for art. Reuse registry and primitives, never generate duplicate recolor or resize variants. No runtime network or AI, no raw arbitrary SVG injection, no untrusted external references. Generated files are outputs; change source and regenerate. Preserve deterministic per-instance IDs and accessibility.
No unrelated changes, secrets, destructive git operations or unauthorized releases. Follow owner license/hosting gates. Use normal tool permissions. See docs/codex-guide.md and docs/claude-guide.md for optional workflow detail. A fresh session can use the same short task command; it does not need prior chat history.
