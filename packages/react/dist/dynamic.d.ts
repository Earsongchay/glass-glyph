import { type ComponentType, type ReactNode } from "react";
import type { GlyphProps } from "./renderer";
export declare function loadGlassGlyph(name: string): Promise<ComponentType<GlyphProps> | undefined>;
export declare function GlassGlyph({ name, loading, ...props }: GlyphProps & {
    name: string;
    loading?: ReactNode;
}): import("react").JSX.Element;
