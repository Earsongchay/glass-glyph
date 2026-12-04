# @glassglyph/angular

Standalone Angular 22 components for the five approved Aeris 3D reference glyphs. Import a named component directly when its name is known at build time:

```ts
import { GgSlidingWindowComponent, provideGlassGlyph } from '@glassglyph/angular';

@Component({ standalone: true, imports: [GgSlidingWindowComponent], template: '<gg-sliding-window title="Window" [size]="160" [colors]="{frame: \'#334155\'}" />' })
class Example {}

bootstrapApplication(Example, { providers: [provideGlassGlyph({ theme: 'aeris-dark' })] });
```

`provideGlassGlyph` can also be placed on a component's `providers` array for scoped defaults. Explicit inputs take precedence, including `false` and `0`. Components accept the `GlyphOptions` inputs from the shared API. Native Angular host `class` and `style` bindings work on the component element. Use `ariaLabel` for a label without a visible SVG `<title>`; use `title` for a visible title. The inner SVG owns the accessible label and role, and the host has no duplicate accessible role.

Use `GlassGlyphComponent` (`<glass-glyph>`) for a runtime name. Set `name` and pass glyph inputs through `options`. Its loader imports approved local modules asynchronously, shows an empty state while loading, and displays a deterministic placeholder for an unknown name. Named components are the straightforward SSR choice; the dynamic component resolves after a local import.

Pass a stable, unique `instanceId` when using `description` or a glyph containing SVG local references. The generated templates namespace local IDs and references with it. The same value must be used during server rendering and client hydration. Glyphs with local references reject a missing or invalid ID, so duplicate SVG IDs cannot be emitted silently. The five current reference glyphs have no local art IDs. Static named components hydrate with stable markup; see `src/ssr.spec.ts`.
