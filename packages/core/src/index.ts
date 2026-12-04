export type GlassGlyphStyle = "aeris-3d";

export const defaultStyle: GlassGlyphStyle = "aeris-3d";

export * from "./types";
export type { GlyphName, GlyphCategory } from "./generated/registry";
export { presets, defaultSize } from "./generated/presets";
export {
  createRegistry,
  registry,
  defaultSearchLimit,
  maxSearchLimit,
} from "./registry";
export type { SearchResult } from "./registry";
export {
  resolveGlyph,
  mergeDefaults,
  isSafeColor,
  isValidSize,
  roles,
  viewBoxSize,
  center,
} from "./resolve";
export type { ResolvedGlyph } from "./resolve";
