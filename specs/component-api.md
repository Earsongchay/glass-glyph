# Component API — proposed V1 contract
## Public interface
```ts
type CssSize = number | string;
type MaterialRole = 'primary'|'frame'|'glass'|'hardware'|'metal'|'rubber'|'accent';
type Palette = Partial<Record<MaterialRole, string>>;
type GlyphTheme = 'aeris'|'aeris-dark';
interface GlyphOptions {
  size?: CssSize; width?: CssSize; height?: CssSize;
  color?: string; colors?: Palette; theme?: GlyphTheme;
  glassOpacity?: number; opacity?: number;
  shadow?: boolean; rotate?: 0|90|180|270;
  flip?: 'none'|'horizontal'|'vertical'|'both';
  title?: string; description?: string; decorative?: boolean;
}
```
Named components (e.g. SlidingWindow, GlassCutter) generated from the same neutral representation. React: SVG root props, className, style, aria-* and forwarded ref; document supported React versions and ref implementation. Angular: standalone GgSlidingWindowComponent selector gg-sliding-window, typed inputs, host class/style, documented aria label binding; render one inner SVG (no duplicate accessible host label). Shared dynamic GlassGlyph / glass-glyph accepts name: GlyphName; runtime unknown keys use a deterministic placeholder and dev warning; no network. Dynamic loader imports known local modules asynchronously with loading/error state; no eval or arbitrary import strings; SSR document hydration behavior and static named components as fallback.

## Resolution
Default size 128 CSS px, numbers finite/nonnegative; CSS sizes such as 2rem, 100% supported on dimensions (not arbitrary markup). width/height override size individually. Preserve 256-square viewBox, xMidYMid meet. Default opacity 1, glassOpacity from preset (0.65 Aeris), shadow true, rotate 0, flip none. Reject invalid values in validation; runtime falls back or clamps opacity to [0,1], warn only in development. Rotate/flip geometry around (128,128); apply flip before rotate; shadow stays grounded outside transformed group; test viewBox containment. CSS can override dimensions and styling following normal cascade.

Palette resolution per role: built-in preset, provider defaults, explicit color (primary role only, mapped by manifest), explicit colors[role]. CSS variable inheritance supports theme integration; define fallback chains so explicit prop values override inherited --gg-* variables, then provider then preset, while consumer inline style/CSS cascade may deliberately override. Resolve palette roles once, alias primary to asset primaryRole. Use CSS custom properties for material base fills/gradient stops with separate fixed white/black highlight/shade layers; do not flatten whole SVG or replace every fill. Unsupported roles have no effect (dev warning), unknown theme defaults to aeris. CSS color strings including var(--brand) allowed for trusted app props; never treat them as SVG markup, block url() and other paint servers in serialized overrides; exported standalone files accept concrete validated colors only. Themes are palettes, not new illustration styles.

Provider: React GlassGlyphProvider and Angular provideGlassGlyph(options) plus nested scoped provider support. Per-component overrides win over provider, explicit false/0 preserved. No global mutable state. Use CSS vars on parent for runtime CSS themes; no mandatory JS context for static default colors. Same semantics across frameworks.

Accessibility: decorative defaults true unless nonempty title/accessible label supplied; explicit decorative true wins. Decorative SVG aria-hidden=true focusable=false, no role/title. Meaningful SVG role=img with title/aria-label; description optional via unique aria-describedby; require label in nondecorative mode, dev warning for missing label. Stable instance IDs for gradients, masks, clip paths, title/desc; namespace every local reference, SSR deterministic and hydration stable. React useId plus supported multi-root identifierPrefix; Angular provide a documented deterministic instance ID strategy tested with SSR. Separate documents may reuse IDs; never rely on random values or mutable global counters.

## Examples (planned)
```tsx
import { SlidingWindow, GlassGlyph, GlassGlyphProvider } from '@glassglyph/react';
<SlidingWindow size={160} colors={{frame:'#334155',glass:'#9bd8ed'}} glassOpacity={0.5} shadow={false} title="Sliding window" />
<GlassGlyphProvider defaults={{size:96,theme:'aeris-dark'}}><GlassGlyph name="glass-cutter" /></GlassGlyphProvider>
```
```html
<gg-sliding-window [size]="160" [colors]="{frame:'#334155', glass:'#9bd8ed'}" [glassOpacity]="0.5" [shadow]="false" title="Sliding window" />
<glass-glyph name="glass-cutter" [size]="96" />
```
Angular consumers explicitly import standalone components; configure provider at bootstrap or scoped injector. No generic strokeWidth/weight/absoluteStrokeWidth in V1: geometry encodes material thickness, changing all strokes can damage the 3D effect. Future variants use new opt-in API, no breaking default.
## Research
Lucide https://lucide.dev/guide/react and https://lucide.dev/guide/angular/advanced/global-styling (size, color, stroke, global defaults); Phosphor https://github.com/phosphor-icons/react (weight, mirroring, context); Iconify https://iconify.design/docs/icon-components/react/ (dimensions, transform, dynamic keys); MDN https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/color (currentColor can affect fills, strokes and stops). GlassGlyph deliberately uses semantic material colors, unlike monochrome icon APIs.
