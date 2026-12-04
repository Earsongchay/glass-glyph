// @vitest-environment jsdom
import { expect, test } from "vitest";
import { registry } from "@glassglyph/core";
import { exportSvg, findAssets, snippets } from "./catalog";

test("searches locally by tag and category", () => {
  expect(findAssets("window", "").map((item) => item.id)).toContain(
    "sliding-window",
  );
  expect(findAssets("window", "hardware").map((item) => item.id)).toContain(
    "window-stay",
  );
  expect(findAssets("sliding-window", "hardware")).toEqual([]);
  expect(findAssets("", "hardware").map((item) => item.id)).toContain(
    "door-hinge",
  );
});

test("generates importable React and Angular examples", () => {
  const asset = registry.get("sliding-window")!;
  const code = snippets(asset, {
    size: 96,
    colors: { frame: "#123456" },
    shadow: false,
  });
  expect(code.react).toContain(
    "import { SlidingWindow } from '@glassglyph/react'",
  );
  expect(code.react).toContain('colors={{"frame":"#123456"}}');
  expect(code.angular).toContain(
    "import { GgSlidingWindowComponent } from '@glassglyph/angular'",
  );
  expect(code.angular).toContain("<gg-sliding-window ");
  expect(code.angular).toContain('[shadow]="false"');
});

test("exports a self-contained SVG with concrete colors and transforms", () => {
  const asset = registry.get("sliding-window")!;
  const svg = exportSvg(asset, {
    size: 96,
    colors: { frame: "#123456" },
    shadow: false,
    rotate: 90,
  });
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
  expect(doc.querySelector("parsererror")).toBeNull();
  expect(doc.documentElement.getAttribute("width")).toBe("96");
  expect(
    doc.querySelector('[data-gg-role="frame"]')?.getAttribute("fill"),
  ).toBe("#123456");
  expect(doc.querySelector('[data-gg-layer="shadow"]')).toBeNull();
  expect(doc.querySelector("g[transform]")).not.toBeNull();
  expect(svg).not.toContain("var(");
});
