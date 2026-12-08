# Product specification — V1
GlassGlyph is a pure-vector illustration library for glass construction, independent of GlassFlow. Target users: frontend engineers, glazing software teams, designers and AI coding agents. No runtime AI or mandatory network. React and Angular first, Aeris-inspired 3D only, 79 approved V1 assets (50 initial catalog glyphs plus 29 GlassFlow extension glyphs). Other visual styles, 3D meshes, animation, photorealism, engineering/CAD drawings, Vue and MCP are out of scope for V1. Illustrations represent concepts, not dimensionally accurate construction plans or material certifications.

## User stories and acceptance
- Developer imports one named component or resolves a typed key; both frameworks produce the same drawing and defaults, offline.
- Developer customizes frame/glass/metal/etc. without creating new geometry; default styling stays Aeris.
- Designer can browse, search, preview, adjust colors and sizes, copy framework code and download a self-contained SVG.
- Agent searches compact local metadata before proposing a new asset; authoring pipeline reuses primitives.
- Maintainer can add one source asset and regenerate adapters/catalog consistently; CI rejects unsafe, duplicated or nonconforming SVG.
- V1 release requires 50 accepted assets, published package artifacts tested in clean consumer fixtures, and catalog deployment ready. Public release gated by owner approval of licensing, names and hosting.

## Initial catalog (50)
Components (12): sliding-window, fixed-window, casement-window, awning-window, sliding-door, hinged-glass-door, folding-door, glass-partition, shower-enclosure, glass-railing, fish-tank, skylight.
Materials (10): clear-glass, tempered-glass, laminated-glass, frosted-glass, tinted-glass, mirror, insulated-glass, aluminum-profile, rubber-seal, silicone.
Tools (12): glass-cutter, suction-lifter, measuring-tape, caliper, silicone-gun, drill, grinder, spirit-level, glass-running-pliers, glass-nippers, straight-edge, safety-gloves.
Hardware (10): door-hinge, door-handle, roller, glass-clamp, bracket, lock, screw, floor-spring, sliding-track, corner-connector.
Equipment (6): cutting-table, storage-rack, transport-trolley, washing-machine, polishing-machine, vacuum-lifter.
Prioritize sliding-window, clear-glass, glass-cutter, door-hinge, cutting-table as reference assets. Domain review distinguishes tools from equipment and material depictions. No invented physical specs.

## GlassFlow extension scope

Owner decision on 2026-12-07: include and approve all 29 `glassflow-extension` glyphs in V1. The 50 listed above remain the initial catalog; the extension adds 14 materials, 2 tools and 13 hardware glyphs. All 79 are in the generated public registry. Repository publication remains gated by licensing, funding and hosting decisions in GG-015 and GG-019.
