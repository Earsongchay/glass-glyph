# GlassFlow seed export

`pnpm generate` writes `packages/assets/seed/glassflow/` (do not edit): `seed.json` plus one optimized standalone `svg/<id>.svg` per glyph. Rules live in `packages/assets/seed/glassflow-matches.json`; the builder is `packages/assets/authoring/glassflow-seed.mjs`.

`seed.json` (`glassglyph-glassflow-seed/1`) lists every glyph with `status`, `approved`, roles, `svg`, `hash` and `glassFlow.matches`. A match is `{ skuPrefix, attributes? }` where `attributes` maps a GlassFlow property key to allowed values (for example `{ "skuPrefix": "HW-", "attributes": { "hardware_type": ["hinge", "pivot"] } }`). Rules key on GlassFlow starter SKU prefixes (`GL- AL- TRK- HW- SEAL- FG- CON-`) and attribute values, never on generated ids. Glyphs with no rule (products, tools, equipment) are available for later use.

Consumer rules: use only entries with `approved: true`; copy the SVG into GlassFlow assets and set a component's `imageUrl` only when it is empty, never over an uploaded photo. Rules were checked against GlassFlow's `prisma/seed-data.ts` (20 glyphs match 1-38 starter components each); re-check after either side changes. No GlassFlow files are modified by this repo.
