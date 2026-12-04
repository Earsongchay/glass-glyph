import { describe, expect, test } from "vitest";
import { isSafeColor, mergeDefaults, resolveGlyph } from "./resolve";
import { presets } from "./generated/presets";
import type { AssetRecord } from "./types";

const asset: Pick<
  AssetRecord,
  "primaryRole" | "roles" | "supportsGlassOpacity" | "supportsShadow"
> = {
  primaryRole: "frame",
  roles: ["frame", "glass", "hardware"],
  supportsGlassOpacity: true,
  supportsShadow: true,
};

describe("dimensions", () => {
  test("defaults to 128", () => {
    const r = resolveGlyph(asset);
    expect([r.width, r.height]).toEqual([128, 128]);
  });
  test("width/height override size individually", () => {
    const r = resolveGlyph(asset, { size: 64, width: "2rem" });
    expect([r.width, r.height]).toEqual(["2rem", 64]);
  });
  test("component beats provider, provider beats default", () => {
    expect(resolveGlyph(asset, { size: 10 }, { size: 20 }).width).toBe(10);
    expect(resolveGlyph(asset, {}, { size: 20 }).width).toBe(20);
    expect(resolveGlyph(asset, { size: 10 }, { width: 20 }).width).toBe(10);
  });
  test.each([-1, NaN, Infinity, "url(x)", "10", "calc(1px)"])(
    "falls back on invalid %s",
    (bad) => {
      const r = resolveGlyph(asset, { size: bad as number });
      expect(r.width).toBe(128);
      expect(r.warnings.length).toBeGreaterThan(0);
    },
  );
  test("accepts percentages", () => {
    expect(resolveGlyph(asset, { size: "100%" }).width).toBe("100%");
  });
});

describe("opacity and flags", () => {
  test("clamps opacity and warns", () => {
    const r = resolveGlyph(asset, { opacity: 2, glassOpacity: -1 });
    expect([r.opacity, r.glassOpacity]).toEqual([1, 0]);
    expect(r.warnings).toHaveLength(2);
  });
  test("preserves explicit 0 and false over provider", () => {
    const r = resolveGlyph(
      asset,
      { opacity: 0, shadow: false, glassOpacity: 0 },
      { opacity: 0.5, shadow: true, glassOpacity: 0.9 },
    );
    expect([r.opacity, r.shadow, r.glassOpacity]).toEqual([0, false, 0]);
  });
  test("glass opacity defaults to preset and respects theme", () => {
    expect(resolveGlyph(asset).glassOpacity).toBe(0.65);
    expect(resolveGlyph(asset, { theme: "aeris-dark" }).glassOpacity).toBe(
      0.72,
    );
  });
  test("unsupported capabilities have no effect", () => {
    const r = resolveGlyph(
      { ...asset, supportsGlassOpacity: false, supportsShadow: false },
      { glassOpacity: 0.3 },
    );
    expect([r.glassOpacity, r.shadow]).toEqual([undefined, false]);
  });
  test("unknown theme falls back to aeris", () => {
    const r = resolveGlyph(asset, { theme: "nope" as "aeris" });
    expect(r.theme).toBe("aeris");
    expect(r.warnings).toContain("unknown theme nope");
  });
});

describe("transforms", () => {
  test("identity yields no transform", () => {
    expect(resolveGlyph(asset).transform).toBeUndefined();
  });
  test("flip is applied before rotate, around the center", () => {
    const r = resolveGlyph(asset, { rotate: 90, flip: "horizontal" });
    expect(r.transform).toBe(
      "translate(128 128) rotate(90) scale(-1 1) translate(-128 -128)",
    );
  });
  test("both flips", () => {
    expect(resolveGlyph(asset, { flip: "both" }).transform).toContain(
      "scale(-1 -1)",
    );
  });
  test("transforms about the center keep the viewBox contained", () => {
    // Each corner maps to another corner of the 256 square for all variants.
    for (const rotate of [0, 90, 180, 270] as const)
      for (const flip of ["none", "horizontal", "vertical", "both"] as const) {
        const t = resolveGlyph(asset, { rotate, flip }).transform;
        const m = t?.match(/rotate\((\d+)\)/);
        const angle = m ? Number(m[1]) : 0;
        const [sx, sy] = [
          flip === "horizontal" || flip === "both" ? -1 : 1,
          flip === "vertical" || flip === "both" ? -1 : 1,
        ];
        const rad = (angle * Math.PI) / 180;
        for (const [x, y] of [
          [0, 0],
          [256, 0],
          [0, 256],
          [256, 256],
        ]) {
          const fx = sx * (x - 128);
          const fy = sy * (y - 128);
          const rx = Math.round(fx * Math.cos(rad) - fy * Math.sin(rad)) + 128;
          const ry = Math.round(fx * Math.sin(rad) + fy * Math.cos(rad)) + 128;
          expect([0, 256]).toContain(rx);
          expect([0, 256]).toContain(ry);
        }
      }
  });
  test("invalid rotate/flip fall back with warnings", () => {
    const r = resolveGlyph(asset, {
      rotate: 45 as 0,
      flip: "x" as "none",
    });
    expect(r.transform).toBeUndefined();
    expect(r.warnings).toHaveLength(2);
  });
});

describe("palette precedence", () => {
  const preset = presets.aeris.palette;
  test("preset is the final fallback, behind an inheritable variable", () => {
    const r = resolveGlyph(asset);
    expect(r.palette.glass).toBe(`var(--gg-glass, ${preset.glass})`);
    expect(r.palette.frame).toBe(
      `var(--gg-frame, var(--gg-primary, ${preset.frame}))`,
    );
  });
  test("dark theme changes the preset", () => {
    expect(
      resolveGlyph(asset, { theme: "aeris-dark" }).palette.glass,
    ).toContain(presets["aeris-dark"].palette.glass);
  });
  test("provider default replaces the preset but not variables", () => {
    const r = resolveGlyph(asset, {}, { colors: { glass: "#111111" } });
    expect(r.palette.glass).toBe("var(--gg-glass, #111111)");
  });
  test("explicit props beat provider and variables", () => {
    const r = resolveGlyph(
      asset,
      { colors: { glass: "#222222" } },
      { colors: { glass: "#111111" } },
    );
    expect(r.palette.glass).toBe("#222222");
  });
  test("color maps to the asset's primary role", () => {
    expect(resolveGlyph(asset, { color: "#abcdef" }).palette.frame).toBe(
      "#abcdef",
    );
  });
  test("colors.primary maps to primary role; concrete role entry wins", () => {
    expect(
      resolveGlyph(asset, { colors: { primary: "#111111" } }).palette.frame,
    ).toBe("#111111");
    expect(
      resolveGlyph(asset, {
        color: "#111111",
        colors: { primary: "#222222", frame: "#333333" },
      }).palette.frame,
    ).toBe("#333333");
    expect(
      resolveGlyph(asset, { color: "#111111", colors: { primary: "#222222" } })
        .palette.frame,
    ).toBe("#222222");
  });
  test("unsupported roles are ignored with a warning", () => {
    const r = resolveGlyph(asset, { colors: { rubber: "#000000" } });
    expect(r.palette.rubber).toBeUndefined();
    expect(r.warnings).toContain("role rubber unsupported by asset");
  });
  test("var(--brand) is allowed; paint servers and markup are not", () => {
    expect(
      resolveGlyph(asset, { colors: { glass: "var(--brand, #fff)" } }).palette
        .glass,
    ).toBe("var(--brand, #fff)");
    for (const bad of [
      "url(#x)",
      "url(https://evil.test/a)",
      "red; background:url(x)",
      "<script>",
      "var(--x, url(#a))",
      "}",
      "",
    ]) {
      expect(isSafeColor(bad)).toBe(false);
      const r = resolveGlyph(asset, { colors: { glass: bad } });
      expect(r.palette.glass).toContain("var(--gg-glass");
      expect(r.warnings.length).toBeGreaterThan(0);
    }
  });
});

describe("accessibility", () => {
  test("decorative by default", () => {
    const r = resolveGlyph(asset);
    expect([r.decorative, r.title]).toEqual([true, undefined]);
  });
  test("title makes it meaningful", () => {
    const r = resolveGlyph(asset, { title: "Window", description: "d" });
    expect([r.decorative, r.title, r.description]).toEqual([
      false,
      "Window",
      "d",
    ]);
  });
  test("explicit decorative wins over title", () => {
    const r = resolveGlyph(asset, { title: "Window", decorative: true });
    expect([r.decorative, r.title, r.description]).toEqual([
      true,
      undefined,
      undefined,
    ]);
  });
  test("non-decorative without a label warns", () => {
    const r = resolveGlyph(asset, { decorative: false });
    expect(r.decorative).toBe(false);
    expect(r.warnings).toContain("non-decorative glyph requires a title");
  });
});

test("mergeDefaults nests colors and keeps falsy values", () => {
  expect(
    mergeDefaults(
      { shadow: true, colors: { glass: "#111" } },
      { shadow: false, colors: { frame: "#222" } },
    ),
  ).toEqual({ shadow: false, colors: { glass: "#111", frame: "#222" } });
});
