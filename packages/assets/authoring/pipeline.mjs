import { createHash } from "node:crypto";
import { readFile, readdir, mkdir, writeFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { SaxesParser } from "saxes";
import { optimize } from "svgo";

const SVG_NS = "http://www.w3.org/2000/svg";
const XLINK_NS = "http://www.w3.org/1999/xlink";
const elements = new Set(
  "svg g defs path rect circle ellipse polygon polyline line linearGradient radialGradient stop clipPath mask".split(
    " ",
  ),
);
const common = new Set(
  "id fill stroke opacity fill-opacity stroke-opacity stroke-width stroke-linecap stroke-linejoin transform clip-path mask data-gg-role data-gg-layer".split(
    " ",
  ),
);
const attributes = {
  svg: "viewBox xmlns",
  g: "",
  defs: "",
  path: "d",
  rect: "x y width height rx ry",
  circle: "cx cy r",
  ellipse: "cx cy rx ry",
  polygon: "points",
  polyline: "points",
  line: "x1 y1 x2 y2",
  linearGradient: "x1 y1 x2 y2 gradientUnits gradientTransform href",
  radialGradient: "cx cy r fx fy gradientUnits gradientTransform href",
  stop: "offset stop-color stop-opacity",
  clipPath: "clipPathUnits",
  mask: "x y width height maskUnits maskContentUnits",
};
const roles = new Set(
  "primary frame glass hardware metal rubber accent".split(" "),
);
const layers = new Set("body highlight shade shadow".split(" "));
const categories = [
  "components",
  "materials",
  "tools",
  "hardware",
  "equipment",
];
const slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

export function validateSvg(source) {
  if (/<!DOCTYPE|<!ENTITY/i.test(source))
    throw new Error("DTD and entities are forbidden");
  const parser = new SaxesParser({ xmlns: true });
  const stack = [];
  const ids = new Set();
  const refs = [];
  let root;
  parser.on("doctype", () => {
    throw new Error("DTD is forbidden");
  });
  parser.on("text", (value) => {
    if (value.trim()) throw new Error("SVG text is forbidden");
  });
  parser.on("cdata", () => {
    throw new Error("CDATA is forbidden");
  });
  parser.on("processinginstruction", () => {
    throw new Error("processing instruction is forbidden");
  });
  parser.on("opentag", (tag) => {
    if (tag.uri !== SVG_NS || !elements.has(tag.local))
      throw new Error(`unsupported element ${tag.name}`);
    if (!stack.length && (root || tag.local !== "svg"))
      throw new Error("invalid SVG root");
    if (stack.length && tag.local === "svg") throw new Error("nested SVG");
    const node = { name: tag.local, attributes: {}, children: [] };
    for (const attr of Object.values(tag.attributes)) {
      const name =
        attr.uri === XLINK_NS && attr.local === "href" ? "href" : attr.name;
      if (
        attr.uri &&
        attr.uri !== XLINK_NS &&
        attr.uri !== SVG_NS &&
        attr.name !== "xmlns"
      )
        throw new Error(`unsupported attribute namespace ${attr.name}`);
      if (
        !common.has(name) &&
        !(attributes[tag.local] || "").split(" ").includes(name)
      )
        throw new Error(`unsupported attribute ${name}`);
      const value = attr.value;
      if (name === "xmlns" && (tag.local !== "svg" || value !== SVG_NS))
        throw new Error("invalid SVG namespace");
      if (
        ["fill", "stroke", "stop-color"].includes(name) &&
        !/^(?:none|currentColor|#[0-9a-fA-F]{3,8}|url\(#[A-Za-z_][\w.-]*\))$/.test(
          value,
        )
      )
        throw new Error(`invalid paint ${value}`);
      if (
        [
          "opacity",
          "fill-opacity",
          "stroke-opacity",
          "stroke-width",
          "x",
          "y",
          "x1",
          "y1",
          "x2",
          "y2",
          "cx",
          "cy",
          "r",
          "rx",
          "ry",
          "fx",
          "fy",
          "width",
          "height",
          "offset",
          "stop-opacity",
        ].includes(name) &&
        !/^-?(?:\d+(?:\.\d*)?|\.\d+)%?$/.test(value)
      )
        throw new Error(`invalid numeric value ${value}`);
      if (/url\(/i.test(value)) {
        if (!/^(?:url\(#[A-Za-z_][\w.-]*\))$/.test(value))
          throw new Error("external or malformed URL");
        refs.push(value.slice(5, -1));
      } else if (
        name !== "xmlns" &&
        /^(?:https?:|data:|javascript:|file:|\/\/)/i.test(value)
      )
        throw new Error("external reference");
      if (name === "href") {
        if (!/^#[A-Za-z_][\w.-]*$/.test(value))
          throw new Error("external href");
        refs.push(value.slice(1));
      }
      if (name === "id") {
        if (!/^[A-Za-z_][\w.-]*$/.test(value) || ids.has(value))
          throw new Error("invalid or duplicate ID");
        ids.add(value);
      }
      if (name === "data-gg-role" && !roles.has(value))
        throw new Error("invalid material role");
      if (name === "data-gg-layer" && !layers.has(value))
        throw new Error("invalid layer");
      node.attributes[name] = value;
    }
    if (!stack.length) root = node;
    else stack.at(-1).children.push(node);
    stack.push(node);
  });
  parser.on("closetag", () => {
    stack.pop();
  });
  parser.write(source).close();
  if (
    !root ||
    root.attributes.viewBox !== "0 0 256 256" ||
    root.attributes.xmlns !== SVG_NS
  )
    throw new Error("invalid viewBox");
  if (refs.some((ref) => !ids.has(ref)))
    throw new Error("unresolved local reference");
  return root;
}

export function normalizeIds(tree) {
  const mapping = new Map();
  const visit = (node) => {
    if (node.attributes.id)
      mapping.set(node.attributes.id, `gg-${mapping.size + 1}`);
    node.children.forEach(visit);
  };
  visit(tree);
  const rewrite = (node) => {
    for (const [key, value] of Object.entries(node.attributes)) {
      if (key === "id") node.attributes[key] = mapping.get(value);
      else if (key === "href")
        node.attributes[key] = `#${mapping.get(value.slice(1))}`;
      else if (/^url\(#/.test(value))
        node.attributes[key] = `url(#${mapping.get(value.slice(5, -1))})`;
    }
    node.children.forEach(rewrite);
  };
  rewrite(tree);
  return tree;
}

export function validateMetadata(meta, category, id, tree) {
  if (
    meta.id !== id ||
    meta.category !== category ||
    !slug.test(id) ||
    !meta.label ||
    !Array.isArray(meta.tags) ||
    !Array.isArray(meta.aliases) ||
    !Array.isArray(meta.roles) ||
    !["draft", "review", "approved"].includes(meta.status)
  )
    throw new Error(`invalid metadata ${id}`);
  if (
    meta.source !== `assets/${category}/${id}.svg` ||
    JSON.stringify(meta.viewBox) !== "[0,0,256,256]" ||
    meta.styleVersion !== 1
  )
    throw new Error(`invalid source metadata ${id}`);
  if (
    !meta.roles.length ||
    !meta.roles.every((role) => roles.has(role)) ||
    !meta.roles.includes(meta.primaryRole)
  )
    throw new Error(`invalid metadata roles ${id}`);
  if (
    typeof meta.supportsGlassOpacity !== "boolean" ||
    typeof meta.supportsShadow !== "boolean"
  )
    throw new Error(`invalid capabilities ${id}`);
  if (
    !meta.provenance?.method ||
    (meta.status === "approved" && !meta.provenance.reviewer)
  )
    throw new Error(`missing provenance ${id}`);
  const used = new Set();
  const walk = (node) => {
    if (node.attributes["data-gg-role"])
      used.add(node.attributes["data-gg-role"]);
    node.children.forEach(walk);
  };
  walk(tree);
  if ([...used].some((role) => !meta.roles.includes(role)))
    throw new Error(`undeclared role ${id}`);
}

export async function collect(root = process.cwd()) {
  const records = [];
  const names = new Set();
  for (const category of categories) {
    let files;
    try {
      files = await readdir(join(root, "assets", category));
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    for (const file of files.filter((name) => name.endsWith(".svg")).sort()) {
      const id = file.slice(0, -4);
      const source = `assets/${category}/${file}`;
      const svg = await readFile(join(root, source), "utf8");
      const tree = validateSvg(svg);
      const metadata = JSON.parse(
        await readFile(join(root, `assets/${category}/${id}.json`), "utf8"),
      );
      validateMetadata(metadata, category, id, tree);
      for (const name of [id, ...metadata.aliases]) {
        if (!slug.test(name) || names.has(name))
          throw new Error(`duplicate or invalid name ${name}`);
        names.add(name);
      }
      const result = optimize(svg, {
        multipass: true,
        plugins: [
          {
            name: "preset-default",
            params: { overrides: { removeViewBox: false, cleanupIds: false } },
          },
          "removeDimensions",
        ],
      });
      const optimized = result.data;
      validateSvg(optimized);
      if (!optimized.includes("data-gg-role") && svg.includes("data-gg-role"))
        throw new Error("optimizer removed roles");
      records.push({
        metadata,
        source,
        svg: optimized,
        ast: normalizeIds(tree),
        hash: createHash("sha256").update(svg).digest("hex"),
        bytes: Buffer.byteLength(optimized),
      });
    }
  }
  return records;
}

export async function run(mode, root = process.cwd()) {
  const records = await collect(root);
  if (mode === "validate") return records.length;
  const dir = join(root, "dist", "assets", mode);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  for (const record of records) {
    const id = record.metadata.id;
    if (mode === "optimize")
      await writeFile(join(dir, `${id}.svg`), record.svg);
    else
      await writeFile(
        join(dir, `${id}.json`),
        JSON.stringify(
          {
            metadata: record.metadata,
            source: record.source,
            ast: record.ast,
            hash: record.hash,
            bytes: record.bytes,
          },
          null,
          2,
        ) + "\n",
      );
  }
  return records.length;
}
