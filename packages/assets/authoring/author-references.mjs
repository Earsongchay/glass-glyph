import { mkdir, writeFile } from "node:fs/promises";
import { format } from "prettier";
import { referenceAssets, renderReference } from "./reference-assets.ts";
import { catalogAssets } from "./catalog-assets.ts";
import { glassflowAssets } from "./glassflow-assets.ts";

const all = [...referenceAssets, ...catalogAssets, ...glassflowAssets];
for (const asset of all) {
  const { svg, metadata } = renderReference(asset);
  const dir = new URL(`../../../assets/${asset.category}/`, import.meta.url);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL(`${asset.id}.svg`, dir), svg);
  await writeFile(
    new URL(`${asset.id}.json`, dir),
    await format(JSON.stringify(metadata), { parser: "json" }),
  );
}
console.log(`Authored ${all.length} assets`);
