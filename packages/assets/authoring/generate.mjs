import { mkdir, readFile, writeFile } from "node:fs/promises";
import { generateFixtures } from "./fixtures.ts";
import { buildRegistrySources } from "./registry.mjs";
import { writeGlassflowSeed } from "./glassflow-seed.mjs";
import { writeReactSources } from "./react.mjs";
import { writeAngularSources } from "./angular.mjs";

for (const { path, svg } of generateFixtures()) {
  const output = new URL(
    `../../../design-system/fixtures/${path}`,
    import.meta.url,
  );
  await mkdir(new URL("./", output), { recursive: true });
  await writeFile(output, svg);
}

const { run, collect } = await import("./pipeline.mjs");
console.log(`Generated ${await run("generate")} assets`);

const tokens = JSON.parse(
  await readFile(
    new URL("../../../design-system/tokens.json", import.meta.url),
    "utf8",
  ),
);
const records = await collect();
await writeReactSources(records);
await writeAngularSources(records);
console.log(`Wrote ${await writeGlassflowSeed(records)} GlassFlow seed glyphs`);
const outDir = new URL("../../core/src/generated/", import.meta.url);
await mkdir(outDir, { recursive: true });
for (const [name, source] of Object.entries(
  await buildRegistrySources(records, tokens),
))
  await writeFile(new URL(name, outDir), source);
