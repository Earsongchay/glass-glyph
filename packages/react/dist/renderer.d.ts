import { type ReactNode, type Ref, type SVGProps } from "react";
import { type AssetRecord, type GlyphOptions } from "@glassglyph/core";
export interface GlyphNode {
    name: string;
    attributes: Record<string, string>;
    children: readonly GlyphNode[];
}
export type GlyphProps = GlyphOptions & Omit<SVGProps<SVGSVGElement>, keyof GlyphOptions | "children" | "dangerouslySetInnerHTML"> & {
    ref?: Ref<SVGSVGElement>;
};
export declare function GlassGlyphProvider({ defaults, children, }: {
    defaults: GlyphOptions;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function GlyphRenderer({ asset, art, size, width, height, color, colors, theme, glassOpacity, opacity, shadow, rotate, flip, title, description, decorative, ref, style, ...svgProps }: GlyphProps & {
    asset: AssetRecord;
    art: readonly GlyphNode[];
}): import("react").JSX.Element;
