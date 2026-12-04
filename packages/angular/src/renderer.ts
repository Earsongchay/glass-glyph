import {
  Directive,
  inject,
  InjectionToken,
  Input,
  type Provider,
} from "@angular/core";
import {
  mergeDefaults,
  resolveGlyph,
  type AssetRecord,
  type CssSize,
  type Flip,
  type GlyphOptions,
  type GlyphTheme,
  type Palette,
  type Rotation,
} from "@glassglyph/core";

export const GLASS_GLYPH_DEFAULTS = new InjectionToken<GlyphOptions>(
  "GlassGlyph defaults",
  { factory: () => ({}) },
);
export function provideGlassGlyph(options: GlyphOptions): Provider {
  return {
    provide: GLASS_GLYPH_DEFAULTS,
    useFactory: () =>
      mergeDefaults(
        inject(GLASS_GLYPH_DEFAULTS, { skipSelf: true, optional: true }) ?? {},
        options,
      ),
  };
}

@Directive()
export abstract class GlyphBase {
  protected readonly defaults = inject(GLASS_GLYPH_DEFAULTS);
  protected abstract readonly asset: AssetRecord;
  @Input() size?: CssSize;
  @Input() width?: CssSize;
  @Input() height?: CssSize;
  @Input() color?: string;
  @Input() colors?: Palette;
  @Input() theme?: GlyphTheme;
  @Input() glassOpacity?: number;
  @Input() opacity?: number;
  @Input() shadow?: boolean;
  @Input() rotate?: Rotation;
  @Input() flip?: Flip;
  @Input() title?: string;
  @Input() description?: string;
  @Input() decorative?: boolean;
  @Input() ariaLabel?: string;
  /** Stable caller-supplied namespace for SVG IDs across SSR and hydration. */
  @Input() instanceId?: string;

  protected resolved() {
    return resolveGlyph(
      this.asset,
      {
        size: this.size,
        width: this.width,
        height: this.height,
        color: this.color,
        colors: this.colors,
        theme: this.theme,
        glassOpacity: this.glassOpacity,
        opacity: this.opacity,
        shadow: this.shadow,
        rotate: this.rotate,
        flip: this.flip,
        title: this.title ?? this.ariaLabel,
        description: this.description,
        decorative: this.decorative,
      },
      this.defaults,
    );
  }
  protected role(role: string): string | undefined {
    return this.resolved().palette[role as keyof Palette];
  }
  protected glass(nodeOpacity?: string): string | number | undefined {
    return this.glassOpacity === undefined &&
      this.defaults.glassOpacity === undefined
      ? nodeOpacity
      : this.resolved().glassOpacity;
  }
  protected localId(id: string): string {
    if (!this.instanceId || !/^[A-Za-z][A-Za-z0-9_-]*$/.test(this.instanceId))
      throw new Error(
        "GlassGlyph SVG references require a stable, unique instanceId",
      );
    return `${this.instanceId}-${id}`;
  }
  protected localRef(value: string): string {
    return value.replace(
      /#([\w.-]+)/g,
      (_match, id: string) => `#${this.localId(id)}`,
    );
  }
}
