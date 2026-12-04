import { expect, test } from "vitest";
import { buildManifest, buildRegistrySources } from "./registry.mjs";

const record = (id, status = "approved", aliases = []) => ({
  metadata: {
    id,
    label: id,
    category: "tools",
    tags: ["b", "a"],
    aliases,
    component: undefined,
    source: `assets/tools/${id}.svg`,
    viewBox: [0, 0, 256, 256],
    styleVersion: 1,
    primaryRole: "metal",
    roles: ["metal", "frame"],
    supportsGlassOpacity: false,
    supportsShadow: true,
    status,
  },
  hash: "h",
  bytes: 1,
});
const palette = {
  primary: "#1",
  frame: "#1",
  glass: "#2",
  hardware: "#3",
  metal: "#4",
  rubber: "#5",
  accent: "#6",
};
const tokens = {
  defaultSize: 128,
  presets: { aeris: { ...palette, glassOpacity: 0.65 } },
};

test("manifest is sorted, approved-only, with generated names", () => {
  const { assets, aliases } = buildManifest([
    record("zeta"),
    record("alpha", "approved", ["old-alpha"]),
    record("draft-one", "draft"),
  ]);
  expect(assets.map((a) => a.id)).toEqual(["alpha", "zeta"]);
  expect(assets[0]).toMatchObject({
    component: "Alpha",
    selector: "gg-alpha",
    tags: ["a", "b"],
  });
  expect(aliases).toEqual({ "old-alpha": "alpha" });
});

test("rejects alias collisions", () => {
  expect(() =>
    buildManifest([record("a", "approved", ["b"]), record("b")]),
  ).toThrow(/duplicate/);
});

test("emits unions and is deterministic", async () => {
  const records = [record("zeta"), record("alpha")];
  const one = await buildRegistrySources(records, tokens);
  expect(one["registry.ts"]).toContain('"alpha" | "zeta"');
  expect(await buildRegistrySources([...records].reverse(), tokens)).toEqual(
    one,
  );
  expect(one["presets.ts"]).toContain("glassOpacity");
});

test("requires every role in presets", async () => {
  const bad = {
    defaultSize: 1,
    presets: { x: { glassOpacity: 1, primary: "#1" } },
  };
  await expect(buildRegistrySources([], bad)).rejects.toThrow(/lacks/);
});
