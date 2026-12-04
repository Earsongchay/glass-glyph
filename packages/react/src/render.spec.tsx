import { expect, test } from "vitest";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { createElement } from "react";
import { GlyphRenderer, type GlyphNode } from "./renderer";
import type { AssetRecord } from "@glassglyph/core";
import {
  ClearGlass,
  GlassCutter,
  GlassGlyph,
  GlassGlyphProvider,
  SlidingWindow,
  loadGlassGlyph,
} from "./index";

test("named glyphs resolve distinct colors and provider defaults", () => {
  const html = renderToStaticMarkup(
    <GlassGlyphProvider defaults={{ size: 96, shadow: false }}>
      <SlidingWindow title="Blue" colors={{ frame: "#2563eb" }} />
      <SlidingWindow title="Red" colors={{ frame: "#dc2626" }} />
    </GlassGlyphProvider>,
  );
  expect(html).toContain('width="96"');
  expect(html).toContain('fill="#2563eb"');
  expect(html).toContain('fill="#dc2626"');
  expect(html).not.toContain('data-gg-layer="shadow"');
  expect(html.match(/role="img"/g) ?? []).toHaveLength(2);
});

test("accessibility, size, and glass opacity", () => {
  const html = renderToStaticMarkup(
    <ClearGlass
      title="Clear glass"
      description="Pane"
      width="2rem"
      glassOpacity={0.3}
      className="glyph"
    />,
  );
  expect(html).toContain('class="glyph"');
  expect(html).toContain('width="2rem"');
  expect(html).toContain('height="128"');
  expect(html).toContain("aria-describedby=");
  expect(html).toContain('opacity="0.3"');
  expect(renderToStaticMarkup(<GlassCutter />)).toContain('aria-hidden="true"');
});

test("SSR has unique IDs and repeatable markup", () => {
  const view = (
    <>
      <ClearGlass title="A" />
      <ClearGlass title="B" />
    </>
  );
  const first = renderToString(view);
  expect(renderToString(view)).toBe(first);
  const ids = [...first.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
  expect(new Set(ids).size).toBe(ids.length);
});

test("local SVG references receive per-instance namespaces", () => {
  const asset: AssetRecord = {
    id: "fixture",
    label: "Fixture",
    category: "tools",
    tags: [],
    aliases: [],
    component: "Fixture",
    selector: "gg-fixture",
    source: "",
    viewBox: [0, 0, 256, 256],
    styleVersion: 1,
    primaryRole: "metal",
    roles: ["metal"],
    supportsGlassOpacity: false,
    supportsShadow: false,
    hash: "",
    bytes: 0,
  };
  const art: GlyphNode[] = [
    {
      name: "g",
      attributes: {},
      children: [
        {
          name: "defs",
          attributes: {},
          children: [
            {
              name: "linearGradient",
              attributes: { id: "gg-1" },
              children: [],
            },
          ],
        },
        {
          name: "rect",
          attributes: { fill: "url(#gg-1)", width: "10", height: "10" },
          children: [],
        },
      ],
    },
  ];
  const html = renderToStaticMarkup(
    <>
      <GlyphRenderer asset={asset} art={art} />
      <GlyphRenderer asset={asset} art={art} />
    </>,
  );
  const ids = [...html.matchAll(/id="([^"]*gg-1)"/g)].map((match) => match[1]);
  expect(ids).toHaveLength(2);
  expect(ids[0]).not.toBe(ids[1]);
  for (const id of ids) expect(html).toContain(`url(#${id})`);
});

test("dynamic loader uses known local modules and unknown fallback", async () => {
  const Component = await loadGlassGlyph("glass-cutter");
  expect(Component).toBeDefined();
  expect(
    renderToStaticMarkup(createElement(Component!, { title: "Cutter" })),
  ).toContain('role="img"');
  expect(await loadGlassGlyph("missing")).toBeUndefined();
  expect(renderToStaticMarkup(<GlassGlyph name="missing" />)).toContain(
    'aria-hidden="true"',
  );
});
