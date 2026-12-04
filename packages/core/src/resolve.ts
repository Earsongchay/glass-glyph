import { defaultSize, presets } from "./generated/presets.js";
import type {
  AssetRecord,
  CssSize,
  Flip,
  GlyphOptions,
  GlyphTheme,
  MaterialRole,
  Palette,
  Rotation,
} from "./types.js";

export const roles: readonly MaterialRole[] = [
  "primary",
  "frame",
  "glass",
  "hardware",
  "metal",
  "rubber",
  "accent",
];
export const viewBoxSize = 256;
export const center = viewBoxSize / 2;
const defaultTheme: GlyphTheme = "aeris";

export interface ResolvedGlyph {
  theme: GlyphTheme;
  width: CssSize;
  height: CssSize;
  opacity: number;
  glassOpacity: number | undefined;
  shadow: boolean;
  /** SVG transform for the art group, or undefined when identity. */
  transform: string | undefined;
  /** Concrete or var()-chained CSS color per role the asset declares. */
  palette: Partial<Record<MaterialRole, string>>;
  decorative: boolean;
  title: string | undefined;
  description: string | undefined;
  warnings: string[];
}

const sizePattern =
  /^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)$/;
const functionColor =
  /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(\s*[-+0-9a-z.%\s,/]+\)$/i;
const hexColor = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const namedColor = /^[a-z]+$/i;
const cssVar = /^var\(\s*--[\w-]+\s*(?:,\s*(.+))?\)$/i;

/** True for colors that are safe to place in a custom property or fill. */
export function isSafeColor(value: unknown, depth = 0): value is string {
  if (typeof value !== "string" || value.length > 200 || depth > 4)
    return false;
  const v = value.trim();
  if (hexColor.test(v) || functionColor.test(v) || namedColor.test(v))
    return true;
  const match = cssVar.exec(v);
  return (
    !!match && (match[1] === undefined || isSafeColor(match[1], depth + 1))
  );
}

export function isValidSize(value: unknown): value is CssSize {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0;
  return typeof value === "string" && sizePattern.test(value.trim());
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Merge nested provider defaults: child wins, false/0 preserved. */
export function mergeDefaults(
  parent: GlyphOptions | undefined,
  child: GlyphOptions | undefined,
): GlyphOptions {
  const merged: Record<string, unknown> = { ...parent };
  for (const [key, value] of Object.entries(child ?? {}))
    if (value !== undefined) merged[key] = value;
  if (parent?.colors || child?.colors)
    merged.colors = { ...parent?.colors, ...child?.colors };
  return merged as GlyphOptions;
}

export function resolveGlyph(
  asset: Pick<
    AssetRecord,
    "primaryRole" | "roles" | "supportsGlassOpacity" | "supportsShadow"
  >,
  options: GlyphOptions = {},
  provider: GlyphOptions = {},
): ResolvedGlyph {
  const warnings: string[] = [];
  const merged = mergeDefaults(provider, options);

  const requested = merged.theme;
  const theme: GlyphTheme =
    requested !== undefined && Object.hasOwn(presets, requested)
      ? requested
      : defaultTheme;
  if (requested !== undefined && theme !== requested)
    warnings.push(`unknown theme ${String(requested)}`);
  const preset = presets[theme];

  // Precedence: component width/height, component size, provider width/height,
  // provider size, then the default. Invalid candidates are skipped.
  const dimension = (key: "width" | "height"): CssSize => {
    for (const candidate of [
      options[key],
      options.size,
      provider[key],
      provider.size,
    ]) {
      if (candidate === undefined) continue;
      if (isValidSize(candidate))
        return typeof candidate === "string" ? candidate.trim() : candidate;
      warnings.push(`invalid ${key} ${String(candidate)}`);
    }
    return defaultSize;
  };
  const width = dimension("width");
  const height = dimension("height");

  const number01 = (name: string, value: unknown, fallback: number) => {
    if (value === undefined) return fallback;
    if (typeof value !== "number" || Number.isNaN(value)) {
      warnings.push(`invalid ${name} ${String(value)}`);
      return fallback;
    }
    if (value < 0 || value > 1) warnings.push(`clamped ${name} ${value}`);
    return clamp01(value);
  };
  const opacity = number01("opacity", merged.opacity, 1);
  const glassOpacity = asset.supportsGlassOpacity
    ? number01("glassOpacity", merged.glassOpacity, preset.glassOpacity)
    : undefined;
  if (!asset.supportsGlassOpacity && options.glassOpacity !== undefined)
    warnings.push("glassOpacity unsupported by asset");

  if (merged.shadow !== undefined && typeof merged.shadow !== "boolean")
    warnings.push(`invalid shadow ${String(merged.shadow)}`);
  const shadow =
    asset.supportsShadow &&
    (typeof merged.shadow === "boolean" ? merged.shadow : true);

  const rotate = [0, 90, 180, 270].includes(merged.rotate as number)
    ? (merged.rotate as Rotation)
    : 0;
  if (merged.rotate !== undefined && rotate !== merged.rotate)
    warnings.push(`invalid rotate ${String(merged.rotate)}`);
  const flips: Flip[] = ["none", "horizontal", "vertical", "both"];
  const flip = flips.includes(merged.flip as Flip)
    ? (merged.flip as Flip)
    : "none";
  if (merged.flip !== undefined && flip !== merged.flip)
    warnings.push(`invalid flip ${String(merged.flip)}`);
  // Flip is applied to geometry first, then rotation, both about the center.
  const sx = flip === "horizontal" || flip === "both" ? -1 : 1;
  const sy = flip === "vertical" || flip === "both" ? -1 : 1;
  const parts: string[] = [];
  if (rotate) parts.push(`rotate(${rotate})`);
  if (sx < 0 || sy < 0) parts.push(`scale(${sx} ${sy})`);
  const transform = parts.length
    ? `translate(${center} ${center}) ${parts.join(" ")} translate(${-center} ${-center})`
    : undefined;

  // Provider colors are defaults; component props are explicit overrides.
  const supported = new Set<MaterialRole>(asset.roles);
  const collect = (source: GlyphOptions) => {
    const found: Partial<Record<MaterialRole, string>> = {};
    const apply = (role: MaterialRole, value: unknown, label: string) => {
      if (!isSafeColor(value)) {
        warnings.push(`invalid color for ${label}`);
        return;
      }
      const target = role === "primary" ? asset.primaryRole : role;
      if (!supported.has(target)) {
        warnings.push(`role ${role} unsupported by asset`);
        return;
      }
      found[target] = value.trim();
    };
    // color < colors.primary < colors[primaryRole] < other colors[role].
    if (source.color !== undefined) apply("primary", source.color, "color");
    const colors: Palette = source.colors ?? {};
    for (const role of ["primary", asset.primaryRole, ...roles] as const)
      if (colors[role] !== undefined)
        apply(role, colors[role], `colors.${role}`);
    return found;
  };
  const explicit = collect(options);
  const defaults = collect(provider);

  const palette: Partial<Record<MaterialRole, string>> = {};
  for (const role of asset.roles) {
    const base = defaults[role] ?? preset.palette[role];
    // Chain: explicit prop > inherited --gg-* variable > provider > preset.
    const inherited =
      role === asset.primaryRole
        ? `var(--gg-${role}, var(--gg-primary, ${base}))`
        : `var(--gg-${role}, ${base})`;
    palette[role] = explicit[role] ?? inherited;
  }

  if (asset.roles.includes("primary"))
    palette.primary = palette[asset.primaryRole];

  const label = options.title?.trim() || undefined;
  const decorative =
    options.decorative === true || (options.decorative !== false && !label);
  if (!decorative && !label)
    warnings.push("non-decorative glyph requires a title");

  return {
    theme,
    width,
    height,
    opacity,
    glassOpacity,
    shadow,
    transform,
    palette,
    decorative,
    title: decorative ? undefined : label,
    description: decorative
      ? undefined
      : options.description?.trim() || undefined,
    warnings,
  };
}
