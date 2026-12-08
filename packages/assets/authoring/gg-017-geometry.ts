// Owner-approved GG-017 revisions, shared by canonical assets and review renders.
import {
  cylindricalHandle,
  extrudedBox,
  glassPanel,
  groundShadow,
  materialFace,
  rod,
  screwHole,
  type Geometry,
  type Position,
  type Role,
} from "./primitives.ts";

function prism(
  footprint: readonly (readonly [number, number])[],
  height: number,
  role: Role,
): Geometry {
  const bottom: Position[] = footprint.map(([x, y]) => [x, y, 0]);
  const top: Position[] = footprint.map(([x, y]) => [x, y, height]);
  const sides = footprint.flatMap((_, i) => {
    const next = (i + 1) % footprint.length;
    return materialFace([bottom[i], bottom[next], top[next], top[i]], role);
  });
  return [...sides, ...materialFace(top, role)];
}

function pliers(nippers: boolean): Geometry {
  const leftHandle = [
    [0, 5],
    [94, 30],
    [105, 36],
    [94, 42],
    [0, 24],
  ] as const;
  const rightHandle = [
    [0, 78],
    [94, 51],
    [105, 43],
    [94, 37],
    [0, 59],
  ] as const;
  const headLength = nippers ? 39 : 64;
  return [
    ...groundShadow(160, 85, [77, 43, -4]),
    ...prism(leftHandle, 10, "metal"),
    ...prism(rightHandle, 10, "metal"),
    ...prism(
      [
        [0, 5],
        [55, 20],
        [55, 35],
        [0, 24],
      ],
      12,
      "rubber",
    ),
    ...prism(
      [
        [0, 78],
        [55, 63],
        [55, 48],
        [0, 59],
      ],
      12,
      "rubber",
    ),
    ...prism(
      [
        [100, 31],
        [100 + headLength, 22],
        [100 + headLength, 32],
        [100, 40],
      ],
      10,
      "metal",
    ),
    ...prism(
      [
        [100, 43],
        [100 + headLength, 50],
        [100 + headLength, 60],
        [100, 52],
      ],
      10,
      "metal",
    ),
    ...(nippers
      ? [
          ...prism(
            [
              [125, 20],
              [145, 17],
              [145, 33],
              [125, 36],
            ],
            13,
            "hardware",
          ),
          ...prism(
            [
              [125, 46],
              [145, 49],
              [145, 65],
              [125, 62],
            ],
            13,
            "hardware",
          ),
          ...[0, 1, 2].flatMap((i) =>
            prism(
              [
                [132 + i * 4, 34],
                [134 + i * 4, 31],
                [136 + i * 4, 34],
              ],
              12,
              "metal",
            ),
          ),
        ]
      : [
          ...prism(
            [
              [139, 16],
              [172, 16],
              [172, 34],
              [139, 34],
            ],
            13,
            "rubber",
          ),
          ...prism(
            [
              [139, 48],
              [172, 48],
              [172, 66],
              [139, 66],
            ],
            13,
            "rubber",
          ),
        ]),
    ...cylindricalHandle(9, 14, [103, 42, 0], "hardware"),
  ];
}

const grinder: Geometry = [
  ...groundShadow(174, 84, [82, 37, -4]),
  ...rod("x", 17, 88, "accent", [0, 37, 44]),
  ...rod("x", 19, 29, "rubber", [0, 37, 44]),
  ...rod("x", 15, 20, "metal", [86, 37, 44]),
  ...extrudedBox(27, 35, 28, "metal", [98, 19, 28]),
  ...rod("y", 6, 48, "rubber", [67, 45, 44]),
  ...rod("x", 26, 5, "hardware", [121, 37, 32]),
  ...materialFace(
    [
      [119, 12, 48],
      [126, 12, 48],
      [126, 12, 22],
      [119, 12, 22],
    ],
    "metal",
  ),
  ...screwHole(4, [127, 37, 32], "yz", "metal"),
];

const seal: Geometry = [
  ...groundShadow(176, 65, [80, 22, -4]),
  ...extrudedBox(160, 24, 6, "rubber", [0, 0, 0]),
  ...extrudedBox(160, 5, 20, "rubber", [0, 0, 6]),
  ...extrudedBox(160, 5, 15, "rubber", [0, 19, 6]),
  ...extrudedBox(160, 4, 7, "rubber", [0, 2, 26]),
];

const tempered: Geometry = [
  ...groundShadow(190, 80, [100, 20, -4]),
  ...glassPanel(160, 120, 10, "glass", [10, 20, 0]),
  ...screwHole(4, [30, 31, 16], "xz", "metal"),
];

export const revisedGeometry: Record<string, Geometry> = {
  "glass-running-pliers": pliers(false),
  "glass-nippers": pliers(true),
  grinder,
  "rubber-seal": seal,
  "tempered-glass": tempered,
};
