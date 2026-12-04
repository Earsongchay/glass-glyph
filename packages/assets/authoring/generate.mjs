import { mkdir, writeFile } from "node:fs/promises";
import { generateFixtures } from "./fixtures.ts";

for (const { path, svg } of generateFixtures()) {
  const output = new URL(
    `../../../design-system/fixtures/${path}`,
    import.meta.url,
  );
  await mkdir(new URL("./", output), { recursive: true });
  await writeFile(output, svg);
}

const { run } = await import("./pipeline.mjs");
console.log(`Generated ${await run("generate")} assets`);
