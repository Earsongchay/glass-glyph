import { readFile } from "node:fs/promises";
import { expect, test } from "vitest";
import tokens from "../../../design-system/tokens.json" with { type: "json" };
import { generateFixtures } from "./fixtures.ts";
import {
  extrudedBox,
  frameProfile,
  glassPanel,
  project,
  renderSvg,
} from "./primitives.ts";

test("projects the three Aeris axes", () => {
  expect(project(1, 0, 0)).toEqual([0.866, 0.5]);
  expect(project(0, 1, 0)).toEqual([-0.866, 0.5]);
  expect(project(0, 0, 1)).toEqual([0, -1]);
});

test("rejects invalid positions, dimensions and openings", () => {
  expect(() => project(Infinity, 0, 0)).toThrow(RangeError);
  expect(() => extrudedBox(NaN, 1, 1, "metal")).toThrow(RangeError);
  expect(() => glassPanel(50, 30, 0)).toThrow(RangeError);
  expect(() => frameProfile(50, 30, 5, 15)).toThrow(RangeError);
});

test("keeps glass opacity on the base faces", () => {
  const svg = renderSvg(glassPanel(100, 100, 10), "aeris");
  expect(svg.match(/data-gg-role="glass" opacity="0.65"/g)).toHaveLength(3);
  expect(svg).toContain('data-gg-layer="highlight" opacity="0.42"');
});

test("scales oversized geometry to the safe margin", () => {
  const svg = renderSvg(extrudedBox(1000, 1000, 1000, "metal"), "aeris");
  expect(svg).toMatch(/\b12\.000[ ,"]/);
  expect(svg).toMatch(/\b244\.000[ ,"]/);
});

test("generates deterministic checked-in fixtures with palette parity and safe bounds", async () => {
  const fixtures = generateFixtures();
  expect(fixtures).toHaveLength(28);
  expect(new Set(fixtures.map(({ path }) => path)).size).toBe(fixtures.length);
  expect(generateFixtures()).toEqual(fixtures);

  for (const { path, svg } of fixtures) {
    const output = new URL(
      `../../../design-system/fixtures/${path}`,
      import.meta.url,
    );
    expect(await readFile(output, "utf8")).toBe(svg);
    expect(svg).toContain('viewBox="0 0 256 256"');
    const polygons = [...svg.matchAll(/points="([^"]+)"/g)];
    expect(polygons.length).toBeGreaterThan(0);
    for (const [, points] of polygons) {
      for (const coordinate of points.split(/[ ,]/).map(Number)) {
        expect(coordinate).toBeGreaterThanOrEqual(tokens.safeMargin);
        expect(coordinate).toBeLessThanOrEqual(256 - tokens.safeMargin);
      }
    }
    if (path.startsWith("aeris/")) {
      const alternate = fixtures.find(
        (fixture) => fixture.path === path.replace("aeris/", "aeris-dark/"),
      );
      const geometry = (source) =>
        source.replace(/ (fill|opacity)="[^"]+"/g, "");
      expect(geometry(alternate.svg)).toBe(geometry(svg));
    }
  }
});
