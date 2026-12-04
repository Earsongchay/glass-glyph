export type CssSize = number | string;
export type MaterialRole =
  "primary" | "frame" | "glass" | "hardware" | "metal" | "rubber" | "accent";
export type Palette = Partial<Record<MaterialRole, string>>;
export type GlyphTheme = "aeris" | "aeris-dark";
export type Rotation = 0 | 90 | 180 | 270;
export type Flip = "none" | "horizontal" | "vertical" | "both";

export interface GlyphOptions {
  size?: CssSize;
  width?: CssSize;
  height?: CssSize;
  color?: string;
  colors?: Palette;
  theme?: GlyphTheme;
  glassOpacity?: number;
  opacity?: number;
  shadow?: boolean;
  rotate?: Rotation;
  flip?: Flip;
  title?: string;
  description?: string;
  decorative?: boolean;
}

export interface ThemePreset {
  palette: Record<MaterialRole, string>;
  glassOpacity: number;
}

export interface AssetRecord {
  id: string;
  label: string;
  category: string;
  tags: readonly string[];
  aliases: readonly string[];
  component: string;
  selector: string;
  source: string;
  viewBox: readonly number[];
  styleVersion: number;
  primaryRole: MaterialRole;
  roles: readonly MaterialRole[];
  supportsGlassOpacity: boolean;
  supportsShadow: boolean;
  hash: string;
  bytes: number;
}
