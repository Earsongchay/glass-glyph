# GG-017 glyph audit (2026-12-07)

## Catalog inventory

The approved asset IDs in `assets/{components,materials,tools,hardware,equipment}/*.json` match `specs/product-spec.md` exactly: components 12/12, materials 10/10, tools 12/12, hardware 10/10, equipment 6/6. There are no missing, extra, or miscategorized approved IDs. Another 29 records tagged `glassflow-extension` have `status: review`; they are not in the 50-glyph public registry.

## Render review and revision brief

The six named source SVGs were rendered at 384 px with Quick Look and inspected together. Baseline renders are in `docs/qa/gg-017/before/`. Five proposed revisions were authored with shared primitives in `packages/assets/authoring/gg-017-drafts.mjs`; review SVGs and 384 px renders are in `docs/qa/gg-017/after/`. `clear-glass` remains the comparison reference. The approved source and public exports remain intact until new artwork receives owner signoff.

| ID | Current render | Revision brief |
| --- | --- | --- |
| `glass-running-pliers` | Two parallel handles end in broad plates; the hinge and opposed working jaws are unclear. | Make the pivot, curved handle pair, and broad protective jaw pads legible. |
| `glass-nippers` | The same parallel-bar silhouette as running pliers, with small posts; the nibbling jaws are unclear. | Show a shorter, narrower opposed jaw pair, a clear pivot, and gripping handles. Differentiate its head from running pliers at 48 px. |
| `grinder` | A long cylindrical housing appears to float above a square block and horizontal disk. | Model a handheld angle grinder with connected motor housing, right-angle head, guard and exposed grinding wheel. |
| `rubber-seal` | A complete rectangular frame reads as window framing. | Show a short length of flexible gasket with visible lip/channel cross-section, without a surrounding window frame. |
| `tempered-glass` | The clear-glass pane has a large blue ring near the lower corner; the ring has no clear meaning. | Keep the pane related to `clear-glass`, but use a restrained corner safety mark. Do not imply that a drawn mark certifies a particular standard. |
| `clear-glass` | The pane is legible. | Keep as the reference pane; assess any paired changes only for consistency with tempered glass. |

The after renders now show distinct wide padded running jaws and narrower toothed nipping jaws; the grinder has a connected body, side handle and exposed wheel; the seal shows an open U-shaped profile; the tempered pane has a small corner mark. These are review drafts, so their shapes and domain reading still need owner assessment. The tempered mark is deliberately schematic and must not be presented as certification.

The source art must remain original vector geometry. Any revised glyph returns to `review`; the before and after renders, 48/96/128/256 checks on light and dark backgrounds, role recolor, validator, generator, and fresh owner approval are required before replacing approved exports.

## Domain review

The taxonomy follows usage: tools are portable hand implements, including the handheld grinder and suction lifter; equipment is workshop or transport machinery, such as the cutting table, storage rack, washing/polishing machines, transport trolley and powered vacuum lifter. The distinction between the hand suction lifter and powered vacuum lifter is important and matches the current category split.

Manufacturer descriptions distinguish running pliers with broad plastic or curved jaws used to open a score from nipping/grozing pliers with a narrower working jaw for removing small pieces. A glass edge grinder is a handheld motor, angled head, guarded wheel and handle. Glazing rubber seals are profile sections, rather than a full frame. A tempered pane may carry a small corner stamp, but its appearance alone cannot verify tempering. Sources for the revision brief:

- [CRL glass running and nipping pliers catalog](https://www.crl.eu/media/cataloge/pdf/GG2021UK.pdf#page=148)
- [CRL soft nose glass pliers](https://www.crl.eu/en/crl-6-soft-nose-glass-pliers-gc6?___from_store=de)
- [Bohle cordless glass angle grinder](https://www.bohle.com/se-EN/Single-cordless-angle-grinder/BO5300450E)
- [Bohle glass transport equipment](https://www.bohle.com/se-EN/online-shop/workshop-supplies/glass-transport/)
- [Saint-Gobain guidance on identifying toughened glass](https://eg.saint-gobain-glass.com/faq-mac3/i-have-been-told-my-windows-are-toughened-safety-how-can-i-check)

The external references establish object anatomy; no third-party drawing is copied.

## Pending owner decisions

- Decide whether the 29 GlassFlow extension drafts ship in V1 or separately.
- Review the five revised SVGs and renders before any promotion to `approved`. If accepted, copy the approved geometry into canonical authoring source, move each revised glyph through `review`, regenerate public packages, and record a fresh approval date.

## Checks

- `pnpm validate`: passed, 79 assets (SVGO emitted `removeViewBox` configuration warnings).
- `pnpm generate`: passed, 79 GlassFlow seed glyphs; no tracked output changes.
- `pnpm nx run-many -t lint test build --outputStyle=static`: passed after draft authoring, 24/24 targets across 8 projects (21 cache hits).
- `git diff --check`: passed.
