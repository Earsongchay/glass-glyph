// Regenerate the owner review SVGs from the canonical GG-017 geometry.
import { mkdir, writeFile } from "node:fs/promises";
import { catalogAssets } from "./catalog-assets.ts";
import { revisedGeometry } from "./gg-017-geometry.ts";
import { renderReference } from "./reference-assets.ts";

const output = new URL("../../../docs/qa/gg-017/after/", import.meta.url);
await mkdir(output, { recursive: true });
for (const id of Object.keys(revisedGeometry)) {
  const asset = catalogAssets.find((candidate) => candidate.id === id);
  if (!asset) throw new Error(`Missing GG-017 asset ${id}`);
  await writeFile(new URL(`${id}.svg`, output), renderReference(asset).svg);
}
