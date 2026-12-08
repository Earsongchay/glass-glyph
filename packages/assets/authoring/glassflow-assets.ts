import {
  cylindricalHandle as C,
  extrudedBox as B,
  glassPanel as G,
  groundShadow as S,
  materialFace,
  reflection,
  rod as R,
  screwHole as D,
} from "./primitives.ts";
import { asset, pane, range, type Entry } from "./catalog-assets.ts";
import type { ReferenceAsset } from "./reference-assets.ts";

// Glyph families for the GlassFlow starter components that the 50 V1 glyphs do not
// cover. They are an owner-requested extension: one glyph per family, never per SKU.
const T = ["glassflow-extension"];

const materials: Entry[] = [
  [
    "heat-strengthened-glass",
    "Heat-strengthened glass",
    "materials",
    [...T, "glass", "heat-strengthened", "annealed"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 14, "glass", pane()),
      ...range(3).flatMap((i) =>
        B(30, 1, 3, "accent", [34 + i * 40, 34, 24 + i * 30]),
      ),
    ],
  ],
  [
    "low-iron-glass",
    "Low-iron glass",
    "materials",
    [...T, "glass", "low-iron", "ultra-clear"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 10, "glass", pane()),
      ...reflection(50, 90, [95, 30.2, 14]),
      ...D(8, [34, 30.3, 100], "xz", "accent"),
    ],
  ],
  [
    "reflective-glass",
    "Reflective glass",
    "materials",
    [...T, "glass", "reflective", "coated", "solar"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 8, "glass", pane()),
      ...B(150, 1.5, 120, "metal", [10, 28, 0]),
      ...reflection(60, 100, [25, 29.7, 10]),
      ...reflection(24, 100, [95, 29.7, 10]),
    ],
  ],
  [
    "low-e-glass",
    "Low-E glass",
    "materials",
    [...T, "glass", "low-e", "coated", "insulating"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 8, "glass", pane()),
      ...B(150, 1.5, 120, "accent", [10, 28, 0]),
      ...D(10, [38, 29.8, 98], "xz", "metal"),
      ...D(6, [38, 29.9, 98], "xz", "accent"),
    ],
  ],
  [
    "patterned-glass",
    "Patterned glass",
    "materials",
    [...T, "glass", "patterned", "fluted", "privacy"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 8, "glass", pane()),
      ...range(11).flatMap((i) => B(4, 3, 112, "glass", [20 + i * 12, 28, 4])),
    ],
  ],
  [
    "wired-glass",
    "Wired glass",
    "materials",
    [...T, "glass", "wired", "fire-rated", "safety"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 8, "glass", pane()),
      ...range(6).flatMap((i) => B(1.5, 1, 116, "metal", [22 + i * 25, 28, 2])),
      ...range(5).flatMap((i) =>
        B(148, 1, 1.5, "metal", [11, 28, 12 + i * 24]),
      ),
    ],
  ],
  [
    "ceramic-frit-glass",
    "Ceramic-frit glass",
    "materials",
    [...T, "glass", "ceramic-frit", "fritted", "coated"],
    "glass",
    [
      ...S(190, 70, [90, 24, -4]),
      ...G(150, 120, 8, "glass", pane()),
      ...range(7).flatMap((i) =>
        range(5).flatMap((j) =>
          D(i < 4 ? 5 : 3, [28 + i * 18, 28.2, 18 + j * 22], "xz", "frame"),
        ),
      ),
    ],
  ],
  [
    "spandrel-glass",
    "Spandrel glass",
    "materials",
    [...T, "glass", "spandrel", "opaque", "facade"],
    "hardware",
    [
      ...S(190, 70, [90, 24, -4]),
      ...B(150, 6, 120, "hardware", pane()),
      ...B(150, 3, 120, "glass", [10, 26, 0]),
      ...reflection(60, 100, [25, 29.2, 10]),
    ],
  ],
  [
    "wool-pile",
    "Wool pile weatherstrip",
    "materials",
    [...T, "weatherstrip", "pile", "brush", "seal"],
    "rubber",
    [
      ...S(210, 50, [80, 12, -2]),
      ...B(160, 14, 6, "metal"),
      ...B(160, 2, 38, "hardware", [0, 6, 6]),
      ...range(40).flatMap((i) => [
        ...B(2, 4, 22, "rubber", [i * 4, 0, 6]),
        ...B(2, 4, 22, "rubber", [i * 4 + 1, 10, 6]),
      ]),
    ],
  ],
  [
    "tape-roll",
    "Tape roll",
    "materials",
    [...T, "tape", "glazing-tape", "masking-tape", "adhesive"],
    "accent",
    [
      ...S(180, 130, [30, 30, -2]),
      ...B(80, 30, 1.2, "accent", [10, 40, 0]),
      ...C(40, 24, [0, 0, 0], "accent"),
      ...D(22, [0, 0, 24.2], "xy", "hardware"),
    ],
  ],
  [
    "backer-rod",
    "Backer rod",
    "materials",
    [...T, "backer-rod", "foam", "joint", "sealant"],
    "rubber",
    [
      ...S(220, 60, [80, 18, -2]),
      ...R("x", 14, 150, "rubber", [0, 0, 14]),
      ...R("x", 14, 100, "rubber", [20, 34, 14]),
    ],
  ],
  [
    "igu-spacer",
    "IGU spacer bar",
    "materials",
    [...T, "spacer", "igu", "warm-edge", "insulated"],
    "metal",
    [
      ...S(210, 150, [60, 55, -2]),
      ...B(140, 14, 12, "metal"),
      ...B(14, 120, 12, "metal"),
      ...range(8).flatMap((i) =>
        D(2.5, [24 + i * 15, 7, 12.2], "xy", "accent"),
      ),
      ...range(7).flatMap((i) =>
        D(2.5, [7, 24 + i * 15, 12.2], "xy", "accent"),
      ),
    ],
  ],
  [
    "setting-block",
    "Setting block",
    "materials",
    [...T, "glazing-block", "setting-block", "packer", "neoprene"],
    "rubber",
    [
      ...S(190, 60, [60, 14, -2]),
      ...B(54, 16, 12, "rubber"),
      ...B(54, 16, 12, "rubber", [76, 0, 0]),
      ...B(6, 16, 3, "hardware", [24, 0, 12]),
    ],
  ],
  [
    "glass-cleaner",
    "Glass cleaner",
    "materials",
    [...T, "cleaner", "spray", "consumable", "maintenance"],
    "accent",
    [
      ...S(100, 80, [0, 0, -2]),
      ...C(24, 80, [0, 0, 0], "accent"),
      ...C(14, 10, [0, 0, 80], "accent"),
      ...C(8, 12, [0, 0, 90], "metal"),
      ...B(44, 16, 20, "hardware", [-26, -8, 102]),
      ...R("x", 3, 24, "metal", [18, 0, 112]),
      ...B(6, 12, 28, "hardware", [-6, 8, 80]),
    ],
  ],
];

const hardware: Entry[] = [
  [
    "window-stay",
    "Window stay",
    "hardware",
    [...T, "stay", "friction-stay", "restrictor", "window"],
    "metal",
    [
      ...S(210, 70, [80, 20, -2]),
      ...B(160, 16, 4, "hardware"),
      ...B(110, 8, 3, "metal", [10, 4, 4]),
      ...B(80, 8, 3, "metal", [50, 4, 7]),
      ...D(6, [20, 8, 7.2], "xy", "hardware"),
      ...D(6, [120, 8, 10.2], "xy", "hardware"),
    ],
  ],
  [
    "door-closer",
    "Door closer",
    "hardware",
    [...T, "closer", "hydraulic", "door", "overhead"],
    "hardware",
    [
      ...S(250, 70, [100, 20, -2]),
      ...B(120, 30, 4, "metal"),
      ...R("x", 14, 110, "hardware", [5, 15, 18]),
      ...B(80, 8, 6, "metal", [115, 11, 22]),
      ...B(8, 60, 6, "metal", [187, 11, 22]),
      ...D(6, [120, 15, 28.2], "xy", "hardware"),
    ],
  ],
  [
    "door-stopper",
    "Door stopper",
    "hardware",
    [...T, "stopper", "door-stop", "floor", "rubber-tip"],
    "metal",
    [
      ...S(100, 100, [0, 0, -2]),
      ...C(30, 6, [0, 0, 0], "metal"),
      ...C(9, 40, [0, 0, 6], "metal"),
      ...C(14, 16, [0, 0, 46], "rubber"),
    ],
  ],
  [
    "magnetic-catch",
    "Magnetic catch",
    "hardware",
    [...T, "catch", "magnet", "door", "latch"],
    "hardware",
    [
      ...S(210, 70, [70, 20, -2]),
      ...B(54, 26, 18, "hardware"),
      ...B(3, 22, 14, "rubber", [54, 2, 2]),
      ...B(4, 26, 30, "metal", [90, 0, 0]),
      ...D(4, [26, 26.2, 9], "xz", "metal"),
    ],
  ],
  [
    "flyscreen-corner-key",
    "Flyscreen fitting",
    "hardware",
    [...T, "flyscreen", "corner-key", "screen", "pull-tab"],
    "hardware",
    [
      ...S(190, 190, [50, 50, -2]),
      ...B(70, 14, 12, "hardware"),
      ...B(14, 70, 12, "hardware"),
      ...range(4).flatMap((i) => B(3, 14, 4, "hardware", [14 + i * 14, 0, 12])),
      ...range(4).flatMap((i) => B(14, 3, 4, "hardware", [0, 14 + i * 14, 12])),
    ],
  ],
  [
    "patch-fitting",
    "Patch fitting",
    "hardware",
    [...T, "patch", "frameless", "glass-door", "fitting"],
    "metal",
    [
      ...S(130, 60, [30, 12, -2]),
      ...B(60, 4, 60, "metal"),
      ...G(48, 130, 8, "glass", [6, 4, 10]),
      ...B(60, 4, 60, "metal", [0, 12, 0]),
      ...D(4, [14, 16.2, 40], "xz", "hardware"),
      ...D(4, [46, 16.2, 40], "xz", "hardware"),
      ...D(4, [14, 16.2, 14], "xz", "hardware"),
      ...D(4, [46, 16.2, 14], "xz", "hardware"),
    ],
  ],
  [
    "glass-pivot",
    "Glass pivot",
    "hardware",
    [...T, "pivot", "pin", "frameless", "door"],
    "hardware",
    [
      ...S(130, 90, [20, 20, -2]),
      ...B(70, 46, 8, "metal"),
      ...C(14, 8, [35, 23, 8], "metal"),
      ...C(7, 36, [35, 23, 16], "hardware"),
      ...C(10, 6, [35, 23, 52], "metal"),
    ],
  ],
  [
    "shower-hinge",
    "Shower hinge",
    "hardware",
    [...T, "shower", "hinge", "glass-to-wall", "glass-to-glass"],
    "metal",
    [
      ...S(210, 60, [30, 12, -2]),
      ...D(28, [-36, 0, 40], "xz", "metal"),
      ...D(28, [36, 0, 40], "xz", "metal"),
      ...[-48, -24, -36].flatMap((x, i) =>
        D(3.5, [x, 0.2, 52 - i * 8], "xz", "hardware"),
      ),
      ...[24, 48, 36].flatMap((x, i) =>
        D(3.5, [x, 0.2, 52 - i * 8], "xz", "hardware"),
      ),
      ...C(8, 76, [0, 2, 2], "hardware"),
    ],
  ],
  [
    "glass-standoff",
    "Glass standoff",
    "hardware",
    [...T, "standoff", "canopy", "railing", "fitting"],
    "metal",
    [
      ...S(120, 100, [0, 20, -2]),
      ...D(26, [0, 0, 40], "xz", "metal"),
      ...R("y", 10, 36, "metal", [0, 0, 40]),
      ...R("y", 15, 8, "hardware", [0, 36, 40]),
    ],
  ],
  [
    "spider-fitting",
    "Spider fitting",
    "hardware",
    [...T, "spider", "facade", "point-fixing", "fitting"],
    "metal",
    [
      ...S(210, 70, [10, 12, -2]),
      ...B(110, 8, 10, "metal", [-55, 0, 70]),
      ...B(10, 8, 110, "metal", [-5, 0, 20]),
      ...R("y", 12, 12, "metal", [0, 0, 75]),
      ...[-55, 45].flatMap((x) => D(9, [x + 5, 8.2, 75], "xz", "hardware")),
      ...[25, 125].flatMap((z) => D(9, [0, 8.2, z], "xz", "hardware")),
    ],
  ],
  [
    "glass-channel",
    "Glass channel",
    "hardware",
    [...T, "u-channel", "channel", "fixed-glass", "glazing"],
    "metal",
    [
      ...S(210, 80, [80, 22, -2]),
      ...B(150, 40, 6, "metal"),
      ...B(150, 6, 34, "metal", [0, 0, 6]),
      ...B(150, 8, 70, "glass", [0, 16, 6]),
      ...B(150, 6, 34, "metal", [0, 34, 6]),
    ],
  ],
  [
    "blind-rivet",
    "Blind rivet",
    "hardware",
    [...T, "rivet", "fastener", "aluminium", "blind"],
    "metal",
    [
      ...S(100, 100, [0, 0, -2]),
      ...C(6, 34, [0, 0, 0], "metal"),
      ...C(14, 5, [0, 0, 34], "metal"),
      ...C(2.5, 30, [0, 0, 39], "hardware"),
    ],
  ],
  [
    "frame-anchor",
    "Frame anchor",
    "hardware",
    [...T, "anchor", "plug", "expansion", "fixing"],
    "hardware",
    [
      ...S(100, 100, [0, 0, -2]),
      ...range(7).flatMap((i) =>
        C(i % 2 ? 7 : 9, 8, [0, 0, i * 8], "hardware"),
      ),
      ...C(15, 5, [0, 0, 56], "hardware"),
      ...C(5, 4, [0, 0, 61], "metal"),
    ],
  ],
];

const tools: Entry[] = [
  [
    "cutting-wheel",
    "Cutting wheel",
    "tools",
    [...T, "wheel", "scoring", "carbide", "glass-cutter"],
    "metal",
    [
      ...S(110, 40, [0, 8, -2]),
      ...R("y", 46, 8, "metal", [0, 0, 46]),
      ...R("y", 28, 2, "hardware", [0, 8, 46]),
      ...R("y", 9, 4, "metal", [0, 10, 46]),
    ],
  ],
  [
    "glass-drill-bit",
    "Glass drill bit",
    "tools",
    [...T, "drill-bit", "diamond", "drilling", "glass"],
    "metal",
    [
      ...S(90, 90, [0, 0, -2]),
      ...C(8, 70, [0, 0, 44], "hardware"),
      ...C(12, 6, [0, 0, 40], "metal"),
      ...B(30, 5, 40, "metal", [-15, -2.5, 0]),
      ...materialFace(
        [
          [-15, 2.6, 40],
          [15, 2.6, 40],
          [0, 2.6, 4],
        ],
        "hardware",
      ),
    ],
  ],
];

export const glassflowAssets: ReferenceAsset[] = [
  ...materials,
  ...hardware,
  ...tools,
].map((entry) => ({
  ...asset(entry),
  license: "private and proprietary",
  approval: {
    reviewer: "owner",
    date: "2026-12-07",
    note: "Owner explicitly approved all 29 GlassFlow extension glyphs for V1 in session.",
  },
}));
