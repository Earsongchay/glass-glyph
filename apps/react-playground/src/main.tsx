import { createRoot } from "react-dom/client";
import {
  GlassGlyph,
  GlassGlyphProvider,
  SlidingWindow,
  GlassCutter,
} from "@glassglyph/react";

createRoot(document.getElementById("root")!).render(
  <GlassGlyphProvider defaults={{ size: 144, theme: "aeris" }}>
    <main style={{ fontFamily: "sans-serif", padding: 32 }}>
      <h1>GlassGlyph React playground</h1>
      <div style={{ display: "flex", gap: 24 }}>
        <SlidingWindow
          title="Blue sliding window"
          colors={{ frame: "#2563eb" }}
        />
        <SlidingWindow
          title="Red sliding window"
          colors={{ frame: "#dc2626" }}
          shadow={false}
        />
        <GlassCutter title="Glass cutter" />
        <GlassGlyph
          name="clear-glass"
          title="Clear glass"
          loading={<span>Loading…</span>}
        />
      </div>
    </main>
  </GlassGlyphProvider>,
);
