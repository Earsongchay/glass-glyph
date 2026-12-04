# Aeris primitive fixtures

Run `pnpm generate` from the workspace root to regenerate both palette folders
from the authoring source in `packages/assets/authoring` and the shared design
tokens. `pnpm nx test assets` checks the committed output and safe bounds.

Each palette has a projection sample, one sample for every documented
primitive, and a framed panel that combines the shadow, glass, frame, and
handle. The geometry is original to GlassGlyph and uses the proposed V1 tokens.
These fixtures are internal design references. The GG-005 assets go through
their own visual and domain review.
