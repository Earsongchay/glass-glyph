/* eslint-disable-next-line @nx/enforce-module-boundaries -- Authoring reads the shared design tokens from their canonical location. */
import tokens from "../../../design-system/tokens.json" with { type: "json" };

type Point = readonly [number, number];
export type Position = readonly [number, number, number];
export type Palette = keyof typeof tokens.presets;
export type Role = Exclude<
  keyof (typeof tokens.presets)["aeris"],
  "glassOpacity"
>;
type Layer = "body" | "highlight" | "shade" | "shadow";
type Polygon = { points: Point[]; layer: Layer; role?: Role };
export type Geometry = readonly Polygon[];

function positive(...values: number[]) {
  if (values.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new RangeError("Dimensions must be finite and positive");
  }
}

export function project(x: number, y: number, z: number): Point {
  const point: Point = [0.866 * (x - y), 0.5 * x + 0.5 * y - z];
  if (![x, y, z, ...point].every(Number.isFinite)) {
    throw new RangeError("Projection requires finite coordinates");
  }
  return point;
}

export function materialFace(
  vertices: readonly Position[],
  role: Role,
): Geometry {
  if (vertices.length < 3) throw new RangeError("A face needs three vertices");
  return [
    {
      points: vertices.map(([x, y, z]) => project(x, y, z)),
      role,
      layer: "body",
    },
  ];
}

function litFace(
  vertices: Position[],
  role: Role,
  layer: "highlight" | "shade",
): Geometry {
  const [base] = materialFace(vertices, role);
  return [base, { points: base.points, layer }];
}

export function extrudedBox(
  width: number,
  depth: number,
  height: number,
  role: Role,
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  positive(width, depth, height);
  const right = x + width;
  const front = y + depth;
  const top = z + height;
  const a: Position = [x, y, top];
  const b: Position = [right, y, top];
  const c: Position = [right, front, top];
  const d: Position = [x, front, top];
  return [
    ...litFace([b, [right, y, z], [right, front, z], c], role, "shade"),
    ...materialFace([d, c, [right, front, z], [x, front, z]], role),
    ...litFace([a, b, c, d], role, "highlight"),
  ];
}

export function reflection(
  width: number,
  height: number,
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  positive(width, height);
  return [
    {
      layer: "highlight",
      points: [
        project(x, y, z),
        project(x + width * 0.22, y, z),
        project(x + width, y, z + height),
        project(x + width * 0.78, y, z + height),
      ],
    },
  ];
}

export function glassPanel(
  width: number,
  height: number,
  thickness: number,
  role: Role = "glass",
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  return [
    ...extrudedBox(width, thickness, height, role, [x, y, z]),
    ...reflection(width * 0.55, height * 0.7, [
      x + width * 0.2,
      y + thickness,
      z + height * 0.15,
    ]),
  ];
}

export function frameProfile(
  width: number,
  height: number,
  depth: number,
  rail: number,
  role: Role = "frame",
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  positive(width, height, depth, rail, width - 2 * rail, height - 2 * rail);
  return [
    ...extrudedBox(width, depth, rail, role, [x, y, z]),
    ...extrudedBox(rail, depth, height - 2 * rail, role, [x, y, z + rail]),
    ...extrudedBox(rail, depth, height - 2 * rail, role, [
      x + width - rail,
      y,
      z + rail,
    ]),
    ...extrudedBox(width, depth, rail, role, [x, y, z + height - rail]),
  ];
}

export function rubberGasket(
  width: number,
  height: number,
  depth: number,
  rail: number,
  origin?: Position,
): Geometry {
  return frameProfile(width, height, depth, rail, "rubber", origin);
}

function roundProfile(
  profile: readonly (readonly [number, number])[],
  role: Role,
  [x, y, z]: Position,
): Geometry {
  const rings = profile.map(([radius, offset]) =>
    Array.from({ length: 24 }, (_, index): Position => {
      const angle = (index * Math.PI) / 12;
      return [
        x + radius * Math.cos(angle),
        y + radius * Math.sin(angle),
        z + offset,
      ];
    }),
  );
  return [
    ...rings.slice(1).flatMap((upper, level) => {
      const lower = rings[level];
      // The visible half faces the positive x and y viewing direction.
      return Array.from({ length: 12 }, (_, step) => {
        const index = (21 + step) % 24;
        const next = (index + 1) % 24;
        const face = [lower[index], lower[next], upper[next], upper[index]];
        return step < 6
          ? litFace(face, role, "shade")
          : materialFace(face, role);
      }).flat();
    }),
    ...litFace(rings[rings.length - 1], role, "highlight"),
  ];
}

export function cylindricalHandle(
  radius: number,
  height: number,
  origin: Position = [0, 0, 0],
  role: Role = "hardware",
): Geometry {
  positive(radius, height);
  return roundProfile(
    [
      [radius, 0],
      [radius, height],
    ],
    role,
    origin,
  );
}

export function fastener(
  radius: number,
  height: number,
  origin: Position = [0, 0, 0],
): Geometry {
  positive(radius, height);
  const [x, y, z] = origin;
  return [
    ...roundProfile(
      [
        [radius, 0],
        [radius, height * 0.7],
        [radius * 0.8, height],
      ],
      "metal",
      origin,
    ),
    ...materialFace(
      [
        [x - radius * 0.6, y - radius * 0.1, z + height],
        [x + radius * 0.6, y - radius * 0.1, z + height],
        [x + radius * 0.6, y + radius * 0.1, z + height],
        [x - radius * 0.6, y + radius * 0.1, z + height],
      ],
      "hardware",
    ),
  ];
}

export function suctionCup(
  radius: number,
  height: number,
  origin: Position = [0, 0, 0],
): Geometry {
  positive(radius, height);
  return roundProfile(
    [
      [radius, 0],
      [radius * 0.87, height * 0.24],
      [radius * 0.38, height],
    ],
    "rubber",
    origin,
  );
}

export function screwHole(
  radius: number,
  [x, y, z]: Position,
  plane: "xz" | "yz" | "xy" = "xz",
  role: Role = "hardware",
): Geometry {
  positive(radius);
  return materialFace(
    Array.from({ length: 20 }, (_, index): Position => {
      const angle = (index * Math.PI) / 10;
      const u = radius * Math.cos(angle);
      const v = radius * Math.sin(angle);
      if (plane === "xy") return [x + u, y + v, z];
      return plane === "xz" ? [x + u, y, z + v] : [x, y + u, z + v];
    }),
    role,
  );
}

export function rod(
  axis: "x" | "y",
  radius: number,
  length: number,
  role: Role = "hardware",
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  positive(radius, length);
  const steps = 16;
  const ring = (offset: number, angle: number): Position => {
    const u = radius * Math.cos(angle);
    const v = radius * Math.sin(angle);
    return axis === "x"
      ? [x + offset, y + u, z + v]
      : [x + u, y + offset, z + v];
  };
  const faces = Array.from({ length: steps }, (_, index) => {
    const a = (index * 2 * Math.PI) / steps;
    const b = ((index + 1) * 2 * Math.PI) / steps;
    const mid = (a + b) / 2;
    const c = Math.cos(mid);
    const s = Math.sin(mid);
    // The visible half faces the positive x, y and z viewing direction.
    if (c + s <= 0) return [];
    const face = [ring(0, a), ring(0, b), ring(length, b), ring(length, a)];
    if (s > 0.5) return litFace(face, role, "highlight");
    if (s < -0.2 || (axis === "y" && c > 0.5))
      return litFace(face, role, "shade");
    return materialFace(face, role);
  }).flat();
  const cap = Array.from({ length: steps }, (_, index) =>
    ring(length, (index * 2 * Math.PI) / steps),
  );
  return [
    ...faces,
    ...(axis === "x" ? litFace(cap, role, "shade") : materialFace(cap, role)),
  ];
}

export function bevel(
  width: number,
  depth: number,
  height: number,
  inset: number,
  role: Role = "metal",
): Geometry {
  positive(width, depth, height, inset, width - 2 * inset, depth - 2 * inset);
  const a: Position = [inset, inset, height];
  const b: Position = [width - inset, inset, height];
  const c: Position = [width - inset, depth - inset, height];
  const d: Position = [inset, depth - inset, height];
  return [
    ...litFace([b, [width, 0, 0], [width, depth, 0], c], role, "shade"),
    ...materialFace([c, [width, depth, 0], [0, depth, 0], d], role),
    ...litFace([a, b, c, d], role, "highlight"),
  ];
}

export function groundShadow(
  width: number,
  depth: number,
  [x, y, z]: Position = [0, 0, 0],
): Geometry {
  positive(width, depth);
  return [
    {
      layer: "shadow",
      points: Array.from({ length: 32 }, (_, index) => {
        const angle = (index * Math.PI) / 16;
        return project(
          x + (width / 2) * Math.cos(angle),
          y + (depth / 2) * Math.sin(angle),
          z,
        );
      }),
    },
  ];
}

export function renderSvg(geometry: Geometry, palette: Palette): string {
  const points = geometry.flatMap((polygon) => polygon.points);
  if (!points.length) throw new RangeError("SVG requires geometry");
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const width = Math.max(...xs) - left;
  const height = Math.max(...ys) - top;
  if (![width, height].every(Number.isFinite))
    throw new RangeError("Geometry bounds must be finite");
  const [x, y, canvasWidth, canvasHeight] = tokens.viewBox;
  const scale = Math.min(
    1,
    (canvasWidth - 2 * tokens.safeMargin) / width,
    (canvasHeight - 2 * tokens.safeMargin) / height,
  );
  const offsetX = x + (canvasWidth - width * scale) / 2;
  const offsetY = y + (canvasHeight - height * scale) / 2;
  const colors = tokens.presets[palette];
  const lines = geometry.map(({ points, role, layer }) => {
    const coordinates = points
      .map(([px, py]) =>
        [
          (offsetX + (px - left) * scale).toFixed(3),
          (offsetY + (py - top) * scale).toFixed(3),
        ].join(","),
      )
      .join(" ");
    const fill = role
      ? colors[role]
      : layer === "body"
        ? colors.primary
        : tokens.lighting[layer];
    const opacity =
      layer === "body"
        ? role === "glass"
          ? colors.glassOpacity
          : 1
        : tokens.lighting[`${layer}Opacity`];
    return `  <polygon points="${coordinates}" fill="${fill}" data-gg-layer="${layer}"${role ? ` data-gg-role="${role}"` : ""}${opacity === 1 ? "" : ` opacity="${opacity}"`}/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${tokens.viewBox.join(" ")}">\n${lines.join("\n")}\n</svg>\n`;
}
