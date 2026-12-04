import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { collect } from "./pipeline.mjs";
import { buildGlassflowSeed } from "./glassflow-seed.mjs";

const root = new URL("../../../", import.meta.url).pathname;

describe("GlassFlow seed export", async () => {
  const records = await collect(root);
  const { seed, files } = await buildGlassflowSeed(records);

  it("lists every glyph once with a safe SVG file", () => {
    expect(seed.glyphs).toHaveLength(records.length);
    expect(new Set(seed.glyphs.map(({ id }) => id)).size).toBe(records.length);
    for (const glyph of seed.glyphs) {
      expect(files[glyph.svg]).toMatch(/^<svg /);
      expect(files[glyph.svg]).not.toMatch(/<script|href=|<image/);
      expect(glyph.approved).toBe(glyph.status === "approved");
    }
  });

  it("is deterministic and matches the checked-in output", async () => {
    expect(await buildGlassflowSeed(records)).toEqual({ seed, files });
    const stored = JSON.parse(
      await readFile(`${root}packages/assets/seed/glassflow/seed.json`, "utf8"),
    );
    expect(stored).toEqual(seed);
  });

  it("only names rules with a well-formed SKU prefix and attribute values", () => {
    for (const { glassFlow } of seed.glyphs)
      for (const rule of glassFlow.matches) {
        expect(rule.skuPrefix).toMatch(/^[A-Z][A-Z0-9-]*$/);
        for (const values of Object.values(rule.attributes ?? {}))
          expect(values.length).toBeGreaterThan(0);
      }
  });
});
