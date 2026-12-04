import {
  cylindricalHandle,
  extrudedBox,
  frameProfile,
  glassPanel,
  groundShadow,
  materialFace,
  renderSvg,
  type Geometry,
} from "./primitives.ts";

export type ReferenceAsset = {
  id: string;
  label: string;
  category: string;
  tags: string[];
  roles: string[];
  primaryRole: string;
  supportsGlassOpacity: boolean;
  geometry: Geometry;
};

// Reference compositions are authored back to front so painter order matches the shared projection.
const slidingWindow: Geometry = [
  ...groundShadow(190, 60, [90, 8, -4]),
  ...glassPanel(146, 106, 5, "glass", [12, 5, 12]),
  ...frameProfile(170, 130, 16, 12),
  ...extrudedBox(8, 20, 104, "hardware", [81, -2, 13]),
  ...extrudedBox(4, 4, 28, "hardware", [92, 20, 52]),
];

const clearGlass: Geometry = [
  ...groundShadow(190, 80, [100, 20, -4]),
  ...glassPanel(160, 120, 10, "glass", [10, 20, 0]),
];

const glassCutter: Geometry = [
  ...groundShadow(150, 100, [75, 50, -2]),
  ...extrudedBox(140, 90, 5, "glass", [5, 5, 0]),
  ...extrudedBox(16, 16, 22, "metal", [62, 40, 5]),
  ...cylindricalHandle(10, 104, [70, 48, 27]),
  ...extrudedBox(18, 5, 12, "metal", [61, 54, 5]),
  ...extrudedBox(10, 10, 6, "accent", [66, 50, 131]),
];

const doorHinge: Geometry = [
  ...groundShadow(140, 140, [20, 20, -2]),
  ...extrudedBox(70, 4, 110, "metal", [-70, 0, 0]),
  ...extrudedBox(4, 70, 110, "metal", [0, 0, 0]),
  ...cylindricalHandle(8, 114, [0, 0, -2]),
  ...materialFace(
    [
      [-58, 4.2, 20],
      [-50, 4.2, 20],
      [-50, 4.2, 28],
      [-58, 4.2, 28],
    ],
    "hardware",
  ),
  ...materialFace(
    [
      [-58, 4.2, 80],
      [-50, 4.2, 80],
      [-50, 4.2, 88],
      [-58, 4.2, 88],
    ],
    "hardware",
  ),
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

export const referenceAssets: ReferenceAsset[] = [
  {
    id: "sliding-window",
    label: "Sliding window",
    category: "components",
    tags: ["window", "aluminum", "glazing", "sliding"],
    roles: ["frame", "glass", "hardware"],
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
    roles: ["glass", "hardware", "metal", "accent"],
    primaryRole: "hardware",
    supportsGlassOpacity: true,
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

export function renderReference(asset: ReferenceAsset) {
  const svg = renderSvg(asset.geometry, "aeris");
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
    roles: asset.roles,
    supportsGlassOpacity: asset.supportsGlassOpacity,
    supportsShadow: true,
    status: "review",
    provenance: {
      method: "original-vector",
      source: "packages/assets/authoring/reference-assets.ts",
      license: "owner-pending",
      review: "required",
    },
  };
  return { svg, metadata };
}
