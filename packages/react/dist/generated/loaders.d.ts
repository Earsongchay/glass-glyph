import type { ComponentType } from "react";
import type { GlyphProps } from "../renderer";
export declare const loaders: Record<string, () => Promise<ComponentType<GlyphProps>>>;
export declare const aliases: Readonly<Record<string, string>>;
