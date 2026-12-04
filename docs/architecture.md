# Architecture
```mermaid
flowchart TD
  T[Design tokens and primitives] --> S[Canonical SVG + metadata]
  S --> V[Validate XML and metadata]
  V --> O[SVGO + normalize]
  O --> A[Assets and generated registry]
  A --> C[Core resolver]
  C --> R[React adapter]
  C --> G[Angular adapter]
  A --> L[CLI]
  R --> W[Catalog and playground]
  G --> P[Angular playground]
  L --> Q[Codex and Claude]
```
Source assets and metadata live in assets/{components,materials,tools,hardware,equipment}; primitives in assets/primitives; tools/generate, optimize, validate, release are Node-only. packages/{core,assets,react,angular,cli}; apps/{catalog,react-playground,angular-playground}. Core can read generated types/metadata but assets must not import core (shared neutral schema or generation input; avoid circular build dependency). React/Angular depend on both; CLI depends on core/assets and workspace tooling. Catalog uses React; Angular playground tests consumer API. Named imports static per glyph, dynamic entry uses known lazy loaders; build-time codegen avoids unsafe runtime SVG parsing. NPM tarballs self-contained, no CDN. CI flows from source validation through deterministic generation, tests, builds, tarball consumer tests, release gates. Decisions: Nx rather than Turbo for Angular integration, pure SVG not raster tracing, semantic palette vs whole-image recolor, one style, local artifacts, independent task sessions. All proposed API contracts canonical in specs.
