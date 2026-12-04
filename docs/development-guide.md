# Developer guide

Use Git and the exact Node and pnpm versions listed in the README. Install with
`pnpm install --frozen-lockfile` from the repository root. Direct dependency pins
live in the workspace manifests and resolved versions live in `pnpm-lock.yaml`.

Run `pnpm lint`, `pnpm test`, `pnpm build`, and `pnpm format:check` locally.
The Nx projects are `core`, `assets`, `react`, `angular`, `cli`, `catalog`,
`react-playground`, and `angular-playground`. Each app supports
`pnpm nx serve <project>`. Use `pnpm nx graph` for the interactive graph or
`pnpm nx graph --file=dist/project-graph.html` for a file.

Run `pnpm generate` to regenerate the [Aeris primitive fixtures](../design-system/fixtures/README.md)
from the authoring source and shared tokens. GG-003 extends generation with
the asset pipeline and adds validation and optimization.

Work on `gg/<id>-slug`, review the diff, update the task status and handoff, and
commit the task changes with its ID. Publication requires owner approval.
