export type GlassGlyphStyle = "aeris-3d";

export const defaultStyle: GlassGlyphStyle = "aeris-3d";

export * from "./types.js";
export type { GlyphName, GlyphCategory } from "./generated/registry.js";
export { presets, defaultSize } from "./generated/presets.js";
export {
  createRegistry,
  registry,
  defaultSearchLimit,
  maxSearchLimit,
} from "./registry.js";
export type { SearchResult } from "./registry.js";
export {
  resolveGlyph,
  mergeDefaults,
  isSafeColor,
  isValidSize,
  roles,
  viewBoxSize,
  center,
} from "./resolve.js";
export type { ResolvedGlyph } from "./resolve.js";
