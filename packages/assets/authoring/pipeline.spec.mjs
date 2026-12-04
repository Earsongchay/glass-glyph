import { expect, test } from "vitest";
import { normalizeIds, validateSvg } from "./pipeline.mjs";

const root = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${body}</svg>`;
test("accepts local gradients and preserves role markers in AST", () => {
  const tree = validateSvg(
    root(
      '<defs><linearGradient id="paint"><stop offset="0" stop-color="#fff"/></linearGradient></defs><path d="M 0 0" fill="url(#paint)" data-gg-role="frame" data-gg-layer="body"/>',
    ),
  );
  expect(normalizeIds(tree).children[1].attributes.fill).toBe("url(#gg-1)");
  expect(tree.children[1].attributes["data-gg-role"]).toBe("frame");
});
test.each([
  '<!DOCTYPE svg [<!ENTITY x SYSTEM "file:///etc/passwd">]>',
  "<script/>",
  "<foreignObject/>",
  '<image href="data:image/png;base64,AA"/>',
  '<path onload="alert(1)"/>',
  '<path fill="url(https://evil.test/x)"/>',
  '<path fill="url(#missing)"/>',
  "<path/><broken",
])("rejects unsafe SVG %s", (body) => {
  expect(() => validateSvg(root(body))).toThrow();
});

import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { run } from "./pipeline.mjs";

test("validates metadata and emits an optimized SVG and AST", async () => {
  const dir = await mkdtemp(join(tmpdir(), "gg-pipeline-"));
  try {
    await mkdir(join(dir, "assets/components"), { recursive: true });
    await writeFile(
      join(dir, "assets/components/window.svg"),
      root(
        '<defs><linearGradient id="paint"><stop offset="0" stop-color="#fff"/></linearGradient></defs><rect width="100" height="100" fill="url(#paint)" data-gg-role="frame" data-gg-layer="body"/>',
      ),
    );
    await writeFile(
      join(dir, "assets/components/window.json"),
      JSON.stringify({
        id: "window",
        label: "Window",
        category: "components",
        tags: [],
        aliases: [],
        source: "assets/components/window.svg",
        viewBox: [0, 0, 256, 256],
        styleVersion: 1,
        primaryRole: "frame",
        roles: ["frame"],
        supportsGlassOpacity: false,
        supportsShadow: false,
        status: "draft",
        provenance: { method: "original-vector" },
      }),
    );
    expect(await run("validate", dir)).toBe(1);
    expect(await run("optimize", dir)).toBe(1);
    expect(
      validateSvg(
        await readFile(join(dir, "dist/assets/optimize/window.svg"), "utf8"),
      ),
    ).toBeTruthy();
    expect(await run("generate", dir)).toBe(1);
    const record = JSON.parse(
      await readFile(join(dir, "dist/assets/generate/window.json"), "utf8"),
    );
    expect(record.ast.children[0].children[0].attributes.id).toBe("gg-1");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
