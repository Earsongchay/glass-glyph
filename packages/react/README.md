# @glassglyph/react

React 19.3.1 adapter for approved GlassGlyph assets. Components render inline SVG and accept standard SVG root props, `className`, `style`, `aria-*`, and a React 19 `ref` on the SVG element. Geometry and palettes come from `@glassglyph/core` and generated asset modules.

```tsx
import { SlidingWindow, GlassGlyphProvider } from "@glassglyph/react";

<GlassGlyphProvider defaults={{ size: 96, theme: "aeris-dark" }}>
  <SlidingWindow title="Sliding window" colors={{ frame: "#334155" }} />
</GlassGlyphProvider>;
```

`GlassGlyph` loads a known approved name asynchronously from local package modules. Use `loading` for its Suspense fallback. Unknown names render a fixed placeholder and warn during development. Named components render synchronously, including on the server, and are the recommended choice for SSR. For multiple React roots, pass React's matching `identifierPrefix` to `renderToString` and `hydrateRoot`; the adapter derives all local SVG IDs from `useId`, so server and client must use the same prefix and tree. No network request is made by the loader.

Use `title` or `aria-label` for a meaningful image. Glyphs without a label are decorative by default. `decorative={true}` takes precedence over labels. Descriptions create an instance-scoped `<desc>` reference. Supported dimensions and material color roles follow `specs/component-api.md`.
