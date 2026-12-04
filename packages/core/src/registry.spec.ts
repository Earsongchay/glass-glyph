import { describe, expect, test } from "vitest";
import { createRegistry, registry } from "./registry";
import type { AssetRecord } from "./types";

const make = (id: string, extra: Partial<AssetRecord> = {}): AssetRecord => ({
  id,
  label: id.replace(/-/g, " "),
  category: "components",
  tags: [],
  aliases: [],
  component: id,
  selector: `gg-${id}`,
  source: `assets/components/${id}.svg`,
  viewBox: [0, 0, 256, 256],
  styleVersion: 1,
  primaryRole: "frame",
  roles: ["frame"],
  supportsGlassOpacity: false,
  supportsShadow: true,
  hash: "",
  bytes: 0,
  ...extra,
});
const assets = [
  make("sliding-window", { tags: ["window", "aluminum"], aliases: ["slider"] }),
  make("window-latch", { category: "hardware", tags: ["lock"] }),
  make("glass-cutter", { category: "tools", tags: ["cut", "window"] }),
];
const r = createRegistry(assets, { slider: "sliding-window" });

describe("registry", () => {
  test("resolves ids and aliases, never prototype keys", () => {
    expect(r.get("slider")?.id).toBe("sliding-window");
    expect(r.get("glass-cutter")?.id).toBe("glass-cutter");
    expect(r.get("toString")).toBeUndefined();
    expect(r.get("missing")).toBeUndefined();
  });
  test("rejects broken alias maps", () => {
    expect(() => createRegistry(assets, { ghost: "nope" })).toThrow();
    expect(() =>
      createRegistry(assets, { "glass-cutter": "window-latch" }),
    ).toThrow();
  });
  test("ranks exact > prefix > token with deterministic ties", () => {
    expect(r.search("window-latch")[0].id).toBe("window-latch");
    expect(r.search("slid").map((x) => x.id)).toEqual(["sliding-window"]);
    // token matches: tie broken by id
    expect(r.search("window").map((x) => x.id)).toEqual([
      "window-latch",
      "glass-cutter",
      "sliding-window",
    ]);
    expect(r.search("slider")[0].id).toBe("sliding-window");
  });
  test("limits default to 10 and cap at 50, no SVG bodies", () => {
    const many = Array.from({ length: 80 }, (_, i) => make(`item-${i}`));
    const big = createRegistry(many, {});
    expect(big.search("item").length).toBe(10);
    expect(big.search("item", 1000).length).toBe(50);
    expect(Object.keys(big.search("item")[0]).sort()).toEqual([
      "category",
      "id",
      "label",
      "score",
    ]);
  });
  test("empty query returns nothing", () => {
    expect(r.search("  ")).toEqual([]);
  });
  test("generated registry has only approved sorted unique assets", () => {
    const ids = registry.assets.map((a) => a.id);
    expect(ids).toEqual([...ids].sort());
    expect(new Set(ids).size).toBe(ids.length);
  });
});
