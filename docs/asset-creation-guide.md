# Asset creation
1. Search local manifest/CLI and aliases; avoid duplicate concepts. Register request id/category/description.
2. Identify physical object and materials from original references; no unlicensed copying. Read tokens, primitives, SVG spec and 1–2 approved neighboring glyphs. Sketch shape with same projection.
3. Compose primitives or author SVG paths, apply semantic roles, neutral highlights and optional ground shadow; keep canvas transparent. Add metadata, tags, primary role and provenance.
4. Run validation, optimization, component generation; inspect output at 48/96/128/256, light/dark and recolor tests. Test multiple instances; ensure no unsupported props or embedded raster.
5. Request domain/style review; only move draft to approved after signoff. CI checks manifest and generated files. Commit canonical source, generated outputs and review note together.
Do not use AI image generation for runtime. If reference raster used internally, it is only visual inspiration; final asset is true vector, not SVG wrapping a raster. Prefer scripted geometry for repeated shapes.

## Short command protocol (Codex and Claude Code)
From the repository root, use:
- `add image glass-display-cabinet`
- `add image double suction lifter to tools`
- `add images: glass display cabinet, automatic sliding door, glass drilling machine` (or a newline-separated list)
- `revise image sliding-window: add a second rail`
- `review image sliding-window`
- `approve image sliding-window` (owner signoff, subject to required evidence).

An add request is a complete authoring instruction, not a request to redesign the pipeline. Inspect tasks and working tree first. For missing prerequisites (canonical tokens, validated source schema, pipeline and reference style approval when required), record a deduplicated asset request using available CLI or documented request queue and report the blockers; do not invent unavailable commands or exports. When ready:
1. Search approved and draft metadata, aliases and source filenames; return the existing key without regenerating if equivalent. Distinguish real geometry changes from color/size changes (latter use props).
2. Infer a stable kebab-case ID, category, tags, primary role and supported material roles. Read SVG spec, design tokens, primitive signatures and at most 1–2 relevant approved examples. Respect owner-approved style and domain references; ask only if identity materially ambiguous.
3. Author original pure-vector SVG and canonical metadata with draft status, provenance and supported customization. Use the standard 256 viewBox, consistent isometric geometry, transparent background and semantic paint roles. Do not embed raster data.
4. Run actual available validation, optimizer and codegen, relevant targeted tests, and render local draft previews at required sizes/backgrounds/palettes. Generated draft previews must stay outside public exports/approved registry; never hand-maintain adapters. If tooling is unavailable, report what could not be verified. Do not publish draft assets.
5. Provide preview path or rendered preview if available, asset ID, category, customization roles, proposed React/Angular usage (label pending until approved), actual test results and review checklist. Commit only related changes locally and report SHA, unless user requests otherwise. Do not push, publish, or claim human approval.
6. On explicit owner approval with required review and successful checks, promote draft to approved, regenerate public manifest/exports and catalog, validate both framework consumers, and commit. Changes to approved visuals follow the same review gate; preserve previously approved artifacts until promotion. Reuse existing slug and compatibility contract on revisions.
Batch requests follow the same steps per asset, report outcomes individually, and skip duplicates. No long repeated prompts, paid APIs or unnecessary full-catalog reads.

## Authoring lessons (apply before every commit)
- Research first: look up the real object's anatomy (parts, proportions, counts such as screw holes) before modelling; cite sources in the task handoff.
- Painter's order: draw back to front. A part that sits between two others (divider between sill and head, handle on a door) must be drawn after what it stands on and before what overlaps it, so split composite primitives such as `frameProfile` into rails and jambs when needed. Keep inserted parts inside the opening and frame depth.
- Look at every changed asset's rendered preview (`qlmanage -t -s 384 -o <scratch> <svg>`) before reporting; check that no part pokes over, under or through a neighbour and that the object is recognisable alone, without context props.
- Declare every role used in the SVG in the metadata `roles`; `pnpm validate` rejects undeclared ones.
- Adding a fixture or primitive changes the count in `fixtures.spec.mjs`; run the full `pnpm nx run-many -t test` and read the exit code and failures before committing. Chain commit after checks (`&& git commit`), never commit on an unread result.
