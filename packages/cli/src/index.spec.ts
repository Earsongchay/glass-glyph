import { afterEach, expect, test } from "vitest";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { runCli } from "./index";

const repo = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const dirs: string[] = [];
afterEach(async () => {
  for (const dir of dirs.splice(0))
    await rm(dir, { recursive: true, force: true });
});
async function call(...args: string[]) {
  const out: string[] = [],
    err: string[] = [];
  const code = await runCli(args, {
    out: (s) => out.push(s),
    err: (s) => err.push(s),
  });
  return { code, data: out[0] ? JSON.parse(out[0]) : undefined, err };
}
async function fixture() {
  const dir = await mkdtemp(join(tmpdir(), "gg-cli-"));
  dirs.push(dir);
  await mkdir(join(dir, "packages/assets/authoring"), { recursive: true });
  await mkdir(join(dir, "assets/components"), { recursive: true });
  await writeFile(
    join(dir, "packages/assets/authoring/pipeline.mjs"),
    "export async function collect() { return []; }",
  );
  return dir;
}

test("bounded offline search exposes approved compact metadata", async () => {
  const result = await call(
    "search",
    "sliding",
    "--workspace",
    repo,
    "--limit",
    "1",
    "--json",
  );
  expect(result.code).toBe(0);
  expect(result.data).toHaveLength(1);
  expect(Object.keys(result.data[0])).toEqual([
    "id",
    "label",
    "category",
    "roles",
    "primaryRole",
  ]);
  expect(
    (await call("search", "unfindable-glyph", "--workspace", repo, "--json"))
      .data,
  ).toEqual([]);
  expect(
    (await call("list", "--workspace", repo, "--limit", "51", "--json")).code,
  ).toBe(2);
});

test("global and command help are available", async () => {
  const out: string[] = [];
  expect(
    await runCli(["--help"], { out: (s) => out.push(s), err: () => {} }),
  ).toBe(0);
  expect(out[0]).toContain("Exit codes:");
  out.length = 0;
  expect(
    await runCli(["export", "--help"], {
      out: (s) => out.push(s),
      err: () => {},
    }),
  ).toBe(0);
  expect(out[0]).toContain("--out");
});

test("info, aliases and missing assets have stable contracts", async () => {
  const info = await call(
    "info",
    "sliding-window",
    "--workspace",
    repo,
    "--json",
  );
  expect(info.code).toBe(0);
  expect(info.data.imports.react).toContain("SlidingWindow");
  expect(
    await call("exists", "not-there", "--workspace", repo, "--json"),
  ).toMatchObject({ code: 1, data: { exists: false } });
});

test("write commands require workspace and requests deduplicate", async () => {
  expect(
    (
      await call(
        "request",
        "new-glyph",
        "--category",
        "tools",
        "--description",
        "A tool",
        "--json",
      )
    ).code,
  ).toBe(2);
  const dir = await fixture();
  const args = [
    "request",
    "new-glyph",
    "--category",
    "tools",
    "--description",
    "A tool",
    "--workspace",
    dir,
    "--json",
  ];
  expect((await call(...args)).code).toBe(0);
  expect((await call(...args)).data.status).toBe("queued");
  expect(
    JSON.parse(await readFile(join(dir, "assets/requests.json"), "utf8")),
  ).toHaveLength(1);
  expect(
    (
      await call(
        "request",
        "../bad",
        "--category",
        "tools",
        "--description",
        "bad",
        "--workspace",
        dir,
        "--json",
      )
    ).code,
  ).toBe(2);
});

test("export rejects unsafe output and writes validated concrete SVG", async () => {
  expect(
    (
      await call(
        "export",
        "sliding-window",
        "--workspace",
        repo,
        "--out",
        "../escape.svg",
        "--json",
      )
    ).code,
  ).toBe(2);
  const dir = await mkdtemp(join(repo, ".gg-cli-test-"));
  dirs.push(dir);
  const out = `${dir.slice(repo.length + 1)}/sliding.svg`;
  const args = [
    "export",
    "sliding-window",
    "--workspace",
    repo,
    "--out",
    out,
    "--color",
    "frame=#123456",
    "--json",
  ];
  expect((await call(...args)).code).toBe(0);
  expect(await readFile(join(repo, out), "utf8")).toContain('fill="#123456"');
  expect((await call(...args)).code).toBe(2);
  expect((await call(...args.slice(0, -1), "--force", "--json")).code).toBe(0);
});

test("audit reports invalid and orphaned assets", async () => {
  const dir = await fixture();
  await writeFile(join(dir, "assets/components/orphan.svg"), "<svg/>");
  const result = await call("audit", "--workspace", dir, "--json");
  expect(result.code).toBe(1);
  expect(result.data.issues).toContain("orphan SVG: components/orphan.svg");
});
