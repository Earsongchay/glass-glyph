import type { GlyphOptions } from "@glassglyph/core";
import { CodeBlock, DocPage, Section } from "../docs";

export const frameworkSnippets = [
  {
    id: "react",
    label: "React components",
    code: `import { ClearGlass, GlassGlyph, GlassGlyphProvider } from '@glassglyph/react';

export function Materials() {
  return (
    <GlassGlyphProvider defaults={{ size: 96 }}>
      <ClearGlass title="Clear glass" />
      <GlassGlyph name="glass-cutter" title="Glass cutter"
        loading={<span>Loading glass cutter…</span>} />
    </GlassGlyphProvider>
  );
}`,
  },
  {
    id: "angular",
    label: "Angular standalone component",
    code: `import { Component } from '@angular/core';
import { GgClearGlassComponent, GlassGlyphComponent, provideGlassGlyph } from '@glassglyph/angular';

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [GgClearGlassComponent, GlassGlyphComponent],
  providers: [provideGlassGlyph({ size: 96 })],
  template: \`
    <gg-clear-glass title="Clear glass" instanceId="sample-pane" />
    <glass-glyph name="glass-cutter" instanceId="sample-tool"
      [options]="{ title: 'Glass cutter', size: 128 }" />
  \`
})
export class Materials {}`,
  },
];

const options = {
  size: "Sets both dimensions. Defaults to 128 CSS pixels.",
  width: "Overrides size horizontally. Accepts pixels or a CSS length.",
  height: "Overrides size vertically. Accepts pixels or a CSS length.",
  color: "Sets the glyph’s primary material color.",
  colors: "Overrides individual material roles, such as frame or glass.",
  theme: "Selects the aeris or aeris-dark palette.",
  glassOpacity: "Sets glass transparency from 0 (clear) to 1 (opaque).",
  opacity: "Sets opacity for the whole glyph from 0 to 1.",
  shadow: "Shows the grounded shadow by default. Set false to hide it.",
  rotate: "Rotates the geometry by 0, 90, 180 or 270 degrees.",
  flip: "Mirrors horizontally, vertically or both before rotation. Defaults to none.",
  title: "Gives the image an accessible name.",
  description: "Adds a description linked to the image.",
  decorative:
    "Set true to hide the SVG from assistive technology, even with a title.",
} satisfies Record<keyof GlyphOptions, string>;

const toc = [
  { id: "react", label: "React" },
  { id: "angular", label: "Angular" },
  { id: "options", label: "Props and inputs" },
  { id: "hydration", label: "SSR and hydration" },
  { id: "bundles", label: "Bundle sizes" },
];

export function Frameworks() {
  return (
    <DocPage
      kicker="Developer guide"
      title="Frameworks"
      toc={toc}
      intro="Use a named component when you know the glyph at build time. Use the dynamic component when a selection or data record supplies its name."
    >
      <Section id="react" title="React">
        <p>
          GlassGlyphProvider sets defaults for its descendants. Individual props
          override them. Named components accept SVG root props, including
          className, style, aria-label and a ref to the SVG.
        </p>
        <CodeBlock {...frameworkSnippets[0]} />
        <p>
          GlassGlyph loads the matching local module and displays its loading
          prop while suspended. An unknown name renders a placeholder.
        </p>
      </Section>
      <Section id="angular" title="Angular">
        <p>
          Import standalone components into the consuming template. Register
          provideGlassGlyph at bootstrap for application defaults or in a
          component’s providers for its subtree.
        </p>
        <CodeBlock {...frameworkSnippets[1]} />
        <p>
          Bind inputs directly on named components. The dynamic glass-glyph
          takes a name and an options object. It stays empty while loading and
          renders a placeholder if lookup fails. On named components, class and
          style apply to the host, and ariaLabel labels the inner SVG.
        </p>
        <p>
          Both adapters export <code>loadGlassGlyph(name)</code> for
          programmatic lookup. Await it to get the component or undefined for an
          unknown name. Loaders select from approved local modules.
        </p>
      </Section>
      <Section id="options" title="Props and inputs">
        <table className="w-full text-left text-sm">
          <thead>
            <tr>
              <th scope="col">Option</th>
              <th scope="col">Behavior</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(options).map(([key, detail]) => (
              <tr key={key} className="border-t">
                <th scope="row" className="py-2 pr-3 align-top">
                  <code>{key}</code>
                </th>
                <td className="py-2">{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section id="hydration" title="SSR and hydration">
        <p>
          Named components render synchronously on the server. React uses useId
          to namespace SVG references. Hydrate the same component tree and use a
          distinct identifierPrefix per root, matching its server value.
        </p>
        <p>
          In Angular, supply a stable, unique instanceId for each glyph with a
          description or local SVG references. In a repeated list, derive it
          from a persistent item key. Start with a letter and use letters,
          digits, underscores or hyphens. Reuse the same value during hydration.
        </p>
      </Section>
      <Section id="bundles" title="Bundle sizes">
        <p>
          The GG-010 consumer check bundled one named ClearGlass import,
          minified and gzipped, against a 25 KiB budget. React measured 3831
          bytes and Angular measured 4704 bytes after linking.
        </p>
        <p>
          Named imports let the bundler discard unused glyphs and the registry.
          For Angular, run the linker before tree-shaking the partially compiled
          package, as the Angular application builder does. Unlinked declaration
          calls retain unused code.
        </p>
      </Section>
    </DocPage>
  );
}
