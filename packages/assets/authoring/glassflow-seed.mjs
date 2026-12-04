import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { format } from "prettier";

// Builds the GlassFlow seed export: one entry per glyph (every status) with the
// optimized standalone SVG and the stable attribute rules GlassFlow uses to attach
// it to a starter component. Glyphs with no component rule are products, tools
// or equipment that GlassFlow may reference later. Consumers must use only
// entries with `approved: true`.
export async function buildGlassflowSeed(records) {
  const matches = JSON.parse(
    await readFile(
      new URL("../seed/glassflow-matches.json", import.meta.url),
      "utf8",
    ),
  );
  const ids = new Set(records.map(({ metadata }) => metadata.id));
  for (const id of Object.keys(matches))
    if (!ids.has(id)) throw new Error(`seed match for unknown glyph ${id}`);
  const glyphs = records
    .map(({ metadata: m, svg, hash, bytes }) => ({
      entry: {
        id: m.id,
        label: m.label,
        category: m.category,
        tags: [...m.tags].sort(),
        aliases: [...m.aliases].sort(),
        status: m.status,
        approved: m.status === "approved",
        primaryRole: m.primaryRole,
        roles: [...m.roles].sort(),
        supportsGlassOpacity: m.supportsGlassOpacity,
        svg: `svg/${m.id}.svg`,
        hash,
        bytes,
        glassFlow: { matches: matches[m.id] ?? [] },
      },
      svg,
    }))
    .sort((a, b) => (a.entry.id < b.entry.id ? -1 : 1));
  return {
    seed: {
      schema: "glassglyph-glassflow-seed/1",
      styleVersion: 1,
      glyphs: glyphs.map(({ entry }) => entry),
    },
    files: Object.fromEntries(glyphs.map(({ entry, svg }) => [entry.svg, svg])),
  };
}

export async function writeGlassflowSeed(records) {
  const { seed, files } = await buildGlassflowSeed(records);
  const out = new URL("../seed/glassflow/", import.meta.url);
  await rm(out, { recursive: true, force: true });
  await mkdir(new URL("svg/", out), { recursive: true });
  await writeFile(
    new URL("seed.json", out),
    await format(JSON.stringify(seed), { parser: "json" }),
  );
  for (const [path, svg] of Object.entries(files))
    await writeFile(new URL(path, out), svg);
  return seed.glyphs.length;
}
