const rootPackage = JSON.parse(
  Object.values(
    import.meta.glob("../../../../package.json", {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>,
  )[0],
) as {
  engines: { node: string };
  devDependencies: Record<string, string>;
};

/** Versions come from the workspace package.json so the page cannot drift. */
export const requirements = {
  node: rootPackage.engines.node,
  react: rootPackage.devDependencies.react,
  angular: rootPackage.devDependencies["@angular/core"],
};

export type Snippet = { id: string; label: string; code: string };

export const snippets: Record<string, Snippet> = {
  install: {
    id: "install",
    label: "Install (not yet published)",
    code: `# Not yet published. These packages are not on npm today.
pnpm add @glassglyph/core @glassglyph/react     # React
pnpm add @glassglyph/core @glassglyph/angular   # Angular`,
  },
  reactFirst: {
    id: "react-first",
    label: "First glyph in React",
    code: `import { SlidingWindow } from '@glassglyph/react';

export function Example() {
  return <SlidingWindow size={96} title="Sliding window" />;
}`,
  },
  angularFirst: {
    id: "angular-first",
    label: "First glyph in Angular",
    code: `import { Component } from '@angular/core';
import { GgSlidingWindowComponent } from '@glassglyph/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [GgSlidingWindowComponent],
  template: '<gg-sliding-window [size]="96" title="Sliding window" />',
})
export class ExampleComponent {}`,
  },
  typedKey: {
    id: "typed-key",
    label: "Typed key and resolveName",
    code: `import { registry, type GlyphName } from '@glassglyph/core';
import { GlassGlyph } from '@glassglyph/react';

const key: GlyphName = 'glass-cutter';
registry.resolveName('glass-cutter'); // 'glass-cutter'
registry.resolveName('not-a-glyph'); // undefined

<GlassGlyph name={key} size={96} title="Glass cutter" />;`,
  },
  recolor: {
    id: "recolor",
    label: "Recolor with material roles",
    code: `import { SlidingWindow } from '@glassglyph/react';

<SlidingWindow
  title="Sliding window"
  colors={{ frame: '#334155', glass: '#9bd8ed' }}
  glassOpacity={0.5}
  shadow={false}
/>;`,
  },
  sizing: {
    id: "sizing",
    label: "Sizing",
    code: `import { SlidingWindow } from '@glassglyph/react';

<SlidingWindow size={160} title="Square 160px" />;
<SlidingWindow width="2rem" height="100%" title="CSS sizes" />;`,
  },
  accessibility: {
    id: "accessibility",
    label: "Accessibility",
    code: `import { SlidingWindow } from '@glassglyph/react';

<SlidingWindow title="Sliding window" description="Two glass panes on a track" />;
<SlidingWindow decorative />; // hidden from assistive technology`,
  },
};

const importPattern =
  /^import\s+(type\s+)?\{([^}]+)\}\s+from\s+'(@glassglyph\/[a-z]+)';?$/gm;

/** Names a snippet imports from each @glassglyph package, ignoring type-only imports. */
export function importedNames(code: string) {
  const result: Record<string, string[]> = {};
  for (const match of code.matchAll(importPattern)) {
    const names = match[2]
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .filter((part) => !match[1] && !part.startsWith("type "));
    (result[match[3]] ??= []).push(...names);
  }
  return result;
}
