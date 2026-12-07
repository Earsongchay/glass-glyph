import { useState } from "react";
import { SlidingWindow, GlassCutter } from "@glassglyph/react";

import { CodeBlock, DocPage, Section } from "../docs";
import { snippets } from "./getting-started-content";

const [tokens] = Object.values(
  import.meta.glob<typeof import("../../../../design-system/tokens.json")>(
    "../../../../design-system/tokens.json",
    { eager: true, import: "default" },
  ),
);

const toc = [
  { id: "geometry", label: "Shape and light" },
  { id: "materials", label: "Material palette" },
  { id: "canvas", label: "Canvas and scale" },
  { id: "accessibility", label: "Accessible use" },
];

export function Design() {
  const [dark, setDark] = useState(false);
  const theme = dark ? "aeris-dark" : "aeris";
  const { glassOpacity, ...colors } = tokens.presets[theme];
  return (
    <DocPage
      kicker="Aeris 3D"
      title="Design"
      toc={toc}
      intro="A sliding window should read as glass set in a frame, even at a glance. Aeris uses the silhouette, the visible faces and a few reflections to describe each material."
    >
      <Section id="geometry" title={toc[0].label}>
        <p>
          Build with orthographic isometric projection. The two horizontal axes
          descend at 30° to the right and left, and vertical edges stay
          vertical. Keep parallel edges parallel. Reuse frame profiles, glass
          panels and fasteners so parts meet at consistent angles.
        </p>
        <p>
          Light falls from the upper left. Keep the top face light and the right
          face in shade. Give metal a modest bevel and glass a crisp edge. Heavy
          black outlines, photographic textures, cartoon faces, logos, lettering
          and full backgrounds fall outside the style.
        </p>
      </Section>
      <Section id="materials" title={toc[1].label}>
        <p>
          Compare the same window and cutter on light and dark surfaces. Each
          preset changes the material colors while preserving the geometry and
          neutral lighting layers.
        </p>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={dark}
            onChange={(event) => setDark(event.target.checked)}
          />
          Use Aeris Dark
        </label>
        <div
          className="my-3 flex flex-wrap justify-center rounded-lg p-3"
          style={{ backgroundColor: dark ? "#25364a" : tokens.catalog.surface }}
        >
          <SlidingWindow theme={theme} size={112} title="Sliding window" />
          <GlassCutter theme={theme} size={112} title="Glass cutter" />
        </div>
        <dl className="grid gap-2 sm:grid-cols-2">
          {Object.entries(colors).map(([role, color]) => (
            <div key={role} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-5 rounded border"
                style={{ backgroundColor: color }}
              />
              <dt>{role}</dt>
              <dd>
                <code>{color}</code>
              </dd>
            </div>
          ))}
        </dl>
        <p>
          Primary targets the glyph’s main material. Frame, glass, hardware,
          metal, rubber and accent target individual parts where present. Glass
          face opacity is {glassOpacity} in this preset. Lower it to reveal what
          sits behind a pane while retaining its frame and edge highlights.
          Overall opacity fades the entire glyph.
        </p>
        <p>
          The optional ground shadow anchors the object on a surface. Turn it
          off when the illustration needs to stand against a transparent
          background without a cast shadow.
        </p>
        <CodeBlock {...snippets.recolor} />
      </Section>
      <Section id="canvas" title={toc[2].label}>
        <p>
          Use a transparent {tokens.viewBox[2]} × {tokens.viewBox[3]} canvas.
          Leave at least {tokens.safeMargin} units clear on every side,
          including the shadow. The default display size is {tokens.defaultSize}{" "}
          CSS pixels. Inspect at 48, 96, 128 and 256 pixels on light and dark
          surfaces. Fine details can disappear at 24 pixels.
        </p>
      </Section>
      <Section id="accessibility" title={toc[3].label}>
        <p>
          Give an informative glyph a short title describing the object, with a
          description when the detail matters. Mark a glyph decorative when
          adjacent text already conveys its meaning. Give an icon-only button
          its own accessible name.
        </p>
        <p>
          Check that the silhouette and glass edges remain visible against the
          intended surface. Pair material colors with labels whenever the
          difference carries meaning.
        </p>
      </Section>
    </DocPage>
  );
}
