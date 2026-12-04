import {
  cylindricalHandle,
  extrudedBox,
  glassPanel,
  groundShadow,
  renderSvg,
  screwHole,
  type Geometry,
} from "./primitives.ts";

export type ReferenceAsset = {
  id: string;
  label: string;
  category: string;
  tags: string[];
  roles?: string[];
  primaryRole: string;
  supportsGlassOpacity?: boolean;
  fit?: boolean;
  license?: "private and proprietary";
  approval?: { reviewer: string; date: string; note: string };
  geometry: Geometry;
};

// Reference compositions are authored back to front so painter order matches the shared projection.
const slidingWindow: Geometry = [
  ...groundShadow(190, 60, [90, 8, -4]),
  ...glassPanel(146, 106, 5, "glass", [12, 5, 12]),
  // Painter order: sill, interlock stile standing on it, then jambs and head overlapping its top.
  ...extrudedBox(170, 16, 12, "frame"),
  ...extrudedBox(8, 10, 106, "hardware", [81, 3, 12]),
  ...extrudedBox(3, 2, 26, "metal", [86, 13, 52]),
  ...extrudedBox(12, 16, 106, "frame", [0, 0, 12]),
  ...extrudedBox(12, 16, 106, "frame", [158, 0, 12]),
  ...extrudedBox(170, 16, 12, "frame", [0, 0, 118]),
];

const clearGlass: Geometry = [
  ...groundShadow(190, 80, [100, 20, -4]),
  ...glassPanel(160, 120, 10, "glass", [10, 20, 0]),
];

// Pencil-style cutter: ball end, knurled handle, neck and a wheel head, drawn tip down.
const glassCutter: Geometry = [
  ...groundShadow(120, 80, [0, 6, -2]),
  ...extrudedBox(30, 9, 30, "metal", [-15, -4, 0]),
  ...screwHole(12, [0, 5.2, 14], "xz", "accent"),
  ...cylindricalHandle(8, 34, [0, 0, 30], "metal"),
  ...cylindricalHandle(16, 100, [0, 0, 64]),
  ...cylindricalHandle(19, 10, [0, 0, 164], "metal"),
  ...cylindricalHandle(12, 10, [0, 0, 174], "metal"),
];

// Opened flat: two leaves either side of the knuckle, three screw holes per leaf.
const doorHinge: Geometry = [
  ...groundShadow(190, 90, [0, 10, -2]),
  ...extrudedBox(70, 4, 112, "metal", [-78, 0, 0]),
  ...extrudedBox(70, 4, 112, "metal", [8, 0, 0]),
  ...[24, 56, 88].flatMap((z) => screwHole(6, [-43, 4.2, z])),
  ...[24, 56, 88].flatMap((z) => screwHole(6, [43, 4.2, z])),
  ...cylindricalHandle(8, 116, [0, 2, -2]),
];

const cuttingTable: Geometry = [
  ...groundShadow(220, 150, [110, 75, -2]),
  ...extrudedBox(10, 10, 72, "frame", [8, 8, 0]),
  ...extrudedBox(10, 10, 72, "frame", [182, 8, 0]),
  ...extrudedBox(10, 10, 72, "frame", [8, 112, 0]),
  ...extrudedBox(174, 6, 8, "hardware", [14, 114, 24]),
  ...extrudedBox(200, 130, 12, "frame", [0, 0, 72]),
  ...extrudedBox(150, 84, 4, "glass", [20, 24, 84]),
  ...extrudedBox(200, 6, 8, "hardware", [0, 0, 84]),
  ...extrudedBox(10, 10, 72, "frame", [182, 112, 0]),
];

// Owner signoff given in the Claude Code session of 2026-12-04 for the five reference glyphs.
const approval = {
  reviewer: "owner",
  date: "2026-12-04",
  note: "Visual style and silhouette approved by the owner in session; size and background renders checked.",
};

const referenceDrafts: ReferenceAsset[] = [
  {
    id: "sliding-window",
    label: "Sliding window",
    category: "components",
    tags: ["window", "aluminum", "glazing", "sliding"],
    roles: ["frame", "glass", "hardware", "metal"],
    primaryRole: "frame",
    supportsGlassOpacity: true,
    geometry: slidingWindow,
  },
  {
    id: "clear-glass",
    label: "Clear glass",
    category: "materials",
    tags: ["glass", "float", "pane", "transparent"],
    roles: ["glass"],
    primaryRole: "glass",
    supportsGlassOpacity: true,
    geometry: clearGlass,
  },
  {
    id: "glass-cutter",
    label: "Glass cutter",
    category: "tools",
    tags: ["cutting", "scoring", "hand-tool", "glass"],
    roles: ["hardware", "metal", "accent"],
    primaryRole: "hardware",
    supportsGlassOpacity: false,
    geometry: glassCutter,
  },
  {
    id: "door-hinge",
    label: "Door hinge",
    category: "hardware",
    tags: ["hinge", "door", "metal", "pivot"],
    roles: ["metal", "hardware"],
    primaryRole: "metal",
    supportsGlassOpacity: false,
    geometry: doorHinge,
  },
  {
    id: "cutting-table",
    label: "Cutting table",
    category: "equipment",
    tags: ["table", "workshop", "cutting", "glass"],
    roles: ["frame", "glass", "hardware"],
    primaryRole: "frame",
    supportsGlassOpacity: true,
    geometry: cuttingTable,
  },
];

export const referenceAssets: ReferenceAsset[] = referenceDrafts.map(
  (asset) => ({ ...asset, approval, license: "private and proprietary" }),
);

function fitGeometry(geometry: Geometry): Geometry {
  const points = geometry.flatMap((polygon) => polygon.points);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const size = Math.max(
    Math.max(...xs) - Math.min(...xs),
    Math.max(...ys) - Math.min(...ys),
  );
  const scale = 216 / size;
  return geometry.map((polygon) => ({
    ...polygon,
    points: polygon.points.map(([x, y]) => [x * scale, y * scale] as const),
  }));
}

export function renderReference(asset: ReferenceAsset) {
  const geometry = asset.fit ? fitGeometry(asset.geometry) : asset.geometry;
  const used = [
    ...new Set(geometry.flatMap(({ role }) => (role ? [role] : []))),
  ].sort();
  const roles = asset.roles ?? used;
  if (
    !roles.includes(asset.primaryRole) ||
    used.some((r) => !roles.includes(r))
  )
    throw new Error(`role mismatch ${asset.id}`);
  const supportsGlassOpacity =
    asset.supportsGlassOpacity ?? roles.includes("glass");
  const svg = renderSvg(geometry, "aeris");
  const metadata = {
    id: asset.id,
    label: asset.label,
    category: asset.category,
    tags: asset.tags,
    aliases: [],
    source: `assets/${asset.category}/${asset.id}.svg`,
    viewBox: [0, 0, 256, 256],
    styleVersion: 1,
    primaryRole: asset.primaryRole,
    roles,
    supportsGlassOpacity,
    supportsShadow: true,
    status: asset.approval ? "approved" : "review",
    provenance: {
      method: "original-vector",
      source: "packages/assets/authoring/reference-assets.ts",
      license: asset.license ?? "owner-pending",
      review: asset.approval ? "approved" : "required",
      ...(asset.approval ?? {}),
    },
  };
  return { svg, metadata };
}
