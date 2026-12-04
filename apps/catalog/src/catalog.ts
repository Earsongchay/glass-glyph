import {
  presets,
  registry,
  resolveGlyph,
  type AssetRecord,
  type GlyphOptions,
  type MaterialRole,
} from "@glassglyph/core";

type CatalogMetadata = Pick<
  AssetRecord,
  "id" | "label" | "tags" | "aliases"
> & {
  category: string;
  source: string;
  status: "draft" | "review" | "approved";
};

const metadata = import.meta.glob<CatalogMetadata>("../../../assets/*/*.json", {
  import: "default",
  eager: true,
});
const previews = import.meta.glob<string>("../../../assets/*/*.svg", {
  query: "?url&no-inline",
  import: "default",
  eager: true,
});

export const assets = [
  ...registry.assets.map((asset) => ({
    ...asset,
    experimental: false as const,
  })),
  ...Object.values(metadata)
    .filter((asset) => asset.status === "draft" || asset.status === "review")
    .map((asset) => ({
      ...asset,
      experimental: true as const,
      preview: previews[`../../../${asset.source}`],
    })),
];
export const categories = [
  ...new Set(assets.map((asset) => asset.category)),
].sort();
export const sizes = [48, 96, 128, 256] as const;
export const roles: readonly MaterialRole[] = [
  "frame",
  "glass",
  "hardware",
  "metal",
  "rubber",
  "accent",
  "primary",
];
export const defaults: GlyphOptions = {
  size: 128,
  theme: "aeris",
  opacity: 1,
  shadow: true,
  rotate: 0,
  flip: "none",
};

export function findAssets(query: string, category: string) {
  const q = query.trim().toLowerCase();
  return assets.filter(
    (asset) =>
      (!category || asset.category === category) &&
      (!q ||
        [
          asset.id,
          asset.label,
          asset.category,
          ...asset.tags,
          ...asset.aliases,
        ].some((term) => term.toLowerCase().includes(q))),
  );
}

export function snippets(asset: AssetRecord, options: GlyphOptions) {
  const colors = options.colors ?? {};
  const parts: string[] = [];
  const angular: string[] = [];
  const add = (key: string, value: string | number | boolean | undefined) => {
    if (value === undefined) return;
    parts.push(`${key}={${JSON.stringify(value)}}`);
    angular.push(
      `[${key}]="${JSON.stringify(value).replaceAll('"', "&quot;")}"`,
    );
  };
  add("size", options.size);
  if (options.width !== undefined) add("width", options.width);
  if (options.height !== undefined) add("height", options.height);
  add("theme", options.theme);
  add("opacity", options.opacity);
  if (asset.supportsGlassOpacity && options.glassOpacity !== undefined)
    add("glassOpacity", options.glassOpacity);
  if (asset.supportsShadow) add("shadow", options.shadow);
  add("rotate", options.rotate);
  add("flip", options.flip);
  if (Object.keys(colors).length) {
    parts.push(`colors={${JSON.stringify(colors)}}`);
    angular.push(
      `[colors]="${JSON.stringify(colors).replaceAll('"', "&quot;")}"`,
    );
  }
  const react = `import { ${asset.component} } from '@glassglyph/react';\n\n<${asset.component} ${parts.join(" ")} title={${JSON.stringify(asset.label)}} />`;
  const selector = asset.selector;
  const angularText = `import { Gg${asset.component}Component } from '@glassglyph/angular';\n\n// Add Gg${asset.component}Component to your standalone component's imports.\n<${selector} ${angular.join(" ")} title="${asset.label}" />`;
  return { react, angular: angularText };
}

const rawSvg = import.meta.glob(
  [
    "../../../assets/materials/clear-glass.svg",
    "../../../assets/equipment/cutting-table.svg",
    "../../../assets/hardware/door-hinge.svg",
    "../../../assets/tools/glass-cutter.svg",
    "../../../assets/components/sliding-window.svg",
  ],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;

/** Serialize approved source geometry with concrete palette values and local references. */
export function exportSvg(asset: AssetRecord, options: GlyphOptions): string {
  const source = rawSvg[`../../../${asset.source}`];
  if (!source) throw new Error(`SVG source unavailable for ${asset.id}`);
  const doc = new DOMParser().parseFromString(source, "image/svg+xml");
  if (doc.querySelector("parsererror")) throw new Error("Invalid source SVG");
  const root = doc.documentElement;
  const resolved = resolveGlyph(asset, options);
  // Catalog inputs are concrete hex colors. Presets are also concrete.
  for (const role of asset.roles) {
    const color =
      options.colors?.[role] ?? presets[resolved.theme].palette[role];
    if (!/^#[0-9a-f]{6}$/i.test(color))
      throw new Error("Export requires concrete hex colors");
    for (const node of root.querySelectorAll(`[data-gg-role="${role}"]`)) {
      if (node.hasAttribute("fill") && node.getAttribute("fill") !== "none")
        node.setAttribute("fill", color);
      if (node.hasAttribute("stroke") && node.getAttribute("stroke") !== "none")
        node.setAttribute("stroke", color);
      if (node.localName === "stop") node.setAttribute("stop-color", color);
      if (role === "glass" && node.getAttribute("data-gg-layer") === "body")
        node.setAttribute("opacity", String(resolved.glassOpacity));
    }
  }
  if (!resolved.shadow)
    for (const node of [...root.querySelectorAll('[data-gg-layer="shadow"]')])
      node.remove();
  const prefix = `gg-${asset.id.replaceAll(/[^a-z0-9-]/g, "")}-export`;
  const ids = new Map<string, string>();
  for (const node of root.querySelectorAll("[id]")) {
    const old = node.getAttribute("id")!;
    ids.set(old, `${prefix}-${old}`);
    node.setAttribute("id", `${prefix}-${old}`);
  }
  for (const node of root.querySelectorAll("*"))
    for (const attr of [...node.attributes]) {
      let value = attr.value;
      for (const [old, next] of ids)
        value = value
          .replaceAll(`url(#${old})`, `url(#${next})`)
          .replaceAll(`#${old}`, `#${next}`);
      if (value !== attr.value) node.setAttribute(attr.name, value);
    }
  if (resolved.transform) {
    const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("transform", resolved.transform);
    for (const child of [...root.children])
      if (
        child.getAttribute("data-gg-layer") !== "shadow" &&
        child.localName !== "defs"
      )
        group.appendChild(child);
    root.appendChild(group);
  }
  root.setAttribute("width", String(resolved.width));
  root.setAttribute("height", String(resolved.height));
  root.setAttribute("opacity", String(resolved.opacity));
  root.setAttribute("preserveAspectRatio", "xMidYMid meet");
  root.setAttribute("role", "img");
  root.setAttribute("aria-label", asset.label);
  return new XMLSerializer().serializeToString(doc);
}
