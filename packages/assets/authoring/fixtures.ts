import {
  bevel,
  cylindricalHandle,
  extrudedBox,
  fastener,
  frameProfile,
  glassPanel,
  groundShadow,
  materialFace,
  reflection,
  renderSvg,
  rod,
  screwHole,
  rubberGasket,
  suctionCup,
  type Geometry,
  type Palette,
} from "./primitives.ts";

const fixtures = {
  projection: [
    ...extrudedBox(100, 10, 10, "accent"),
    ...extrudedBox(10, 100, 10, "metal"),
    ...extrudedBox(10, 10, 100, "frame"),
  ],
  "extruded-box": extrudedBox(124, 88, 64, "frame"),
  "glass-panel": glassPanel(146, 132, 9),
  "frame-profile": frameProfile(158, 140, 15, 12),
  "cylindrical-handle": cylindricalHandle(18, 106),
  fastener: fastener(52, 26),
  "rubber-gasket": rubberGasket(156, 134, 10, 8),
  "suction-cup": suctionCup(82, 62),
  rod: [
    ...rod("x", 20, 120, "metal"),
    ...rod("y", 14, 80, "hardware", [30, 10, 60]),
  ],
  "screw-hole": [
    ...extrudedBox(120, 6, 90, "metal"),
    ...screwHole(14, [60, 6.2, 45]),
  ],
  bevel: bevel(150, 106, 25, 12),
  "material-face": materialFace(
    [
      [0, 0, 0],
      [150, 0, 0],
      [150, 0, 110],
      [0, 0, 110],
    ],
    "metal",
  ),
  reflection: [
    ...materialFace(
      [
        [0, 0, 0],
        [145, 0, 0],
        [145, 0, 124],
        [0, 0, 124],
      ],
      "glass",
    ),
    ...reflection(100, 100, [18, 0, 12]),
  ],
  "ground-shadow": groundShadow(172, 118),
  "framed-panel": [
    ...groundShadow(184, 72, [82, 8, -6]),
    ...glassPanel(140, 116, 5, "glass", [12, 3, 12]),
    ...frameProfile(164, 140, 15, 13),
    ...cylindricalHandle(4.5, 26, [143, 20, 63]),
  ],
} satisfies Record<string, Geometry>;

export function generateFixtures() {
  const palettes: Palette[] = ["aeris", "aeris-dark"];
  return palettes.flatMap((palette) =>
    Object.entries(fixtures).map(([name, geometry]) => ({
      path: `${palette}/${name}.svg`,
      svg: renderSvg(geometry, palette),
    })),
  );
}
