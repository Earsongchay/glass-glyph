import { Alert, AlertDescription } from "@/components/ui/alert";
import { CodeBlock, DocPage, Section, type TocItem } from "../docs";
import { requirements, snippets } from "./getting-started-content";

const toc: TocItem[] = [
  { id: "what", label: "What GlassGlyph is" },
  { id: "requirements", label: "Requirements" },
  { id: "install", label: "Install" },
  { id: "first-glyph", label: "Your first glyph" },
  { id: "typed-key", label: "Typed keys and names" },
  { id: "recolor", label: "Recolor with roles" },
  { id: "sizing", label: "Sizing" },
  { id: "accessibility", label: "Accessibility basics" },
  { id: "offline", label: "Offline guarantee" },
  { id: "next", label: "Next steps" },
];

export function GettingStarted() {
  return (
    <DocPage
      kicker="START HERE"
      title="Getting started"
      intro="Add a glass-industry glyph to a React or Angular app in a few lines."
      toc={toc}
    >
      <Section id="what" title="What GlassGlyph is">
        <p>
          GlassGlyph is a collection of 50 pure SVG glyphs in one soft 3D style
          called Aeris. Each glyph is an inline SVG component with named
          material roles, so you can change colors without changing the shape.
        </p>
      </Section>
      <Section id="requirements" title="Requirements">
        <ul>
          <li>Node {requirements.node}</li>
          <li>React {requirements.react} for @glassglyph/react</li>
          <li>Angular {requirements.angular} for @glassglyph/angular</li>
        </ul>
      </Section>
      <Section id="install" title="Install">
        <Alert
          role="note"
          className="border-l-4 border-l-[#b7842b] bg-[#fbf5e8]"
        >
          <AlertDescription className="text-wrap text-[#586b75] md:text-wrap">
            <b>Not yet published.</b> The packages are not available on npm.
            These commands show the planned install and will not work yet.
          </AlertDescription>
        </Alert>
        <CodeBlock
          code={snippets.install.code}
          label={snippets.install.label}
        />
      </Section>
      <Section id="first-glyph" title="Your first glyph">
        <h3>React</h3>
        <CodeBlock
          code={snippets.reactFirst.code}
          label={snippets.reactFirst.label}
        />
        <h3>Angular</h3>
        <CodeBlock
          code={snippets.angularFirst.code}
          label={snippets.angularFirst.label}
        />
      </Section>
      <Section id="typed-key" title="Typed keys and names">
        <p>
          <code>GlyphName</code> is a union of every approved id.{" "}
          <code>registry.resolveName</code> maps an alias to its canonical id
          and returns <code>undefined</code> for unknown names.
        </p>
        <CodeBlock
          code={snippets.typedKey.code}
          label={snippets.typedKey.label}
        />
      </Section>
      <Section id="recolor" title="Recolor with roles">
        <p>
          Roles are primary, frame, glass, hardware, metal, rubber and accent.
          Each glyph supports only the roles it uses. Open a glyph in the
          catalog to see them.
        </p>
        <CodeBlock
          code={snippets.recolor.code}
          label={snippets.recolor.label}
        />
      </Section>
      <Section id="sizing" title="Sizing">
        <p>
          The default is 128 CSS px square. Use <code>size</code>, or{" "}
          <code>width</code> and <code>height</code> separately.
        </p>
        <CodeBlock code={snippets.sizing.code} label={snippets.sizing.label} />
      </Section>
      <Section id="accessibility" title="Accessibility basics">
        <p>
          A glyph without a label is decorative and hidden from assistive
          technology. Give it a <code>title</code> when it carries meaning, add
          a <code>description</code> for detail, or set <code>decorative</code>{" "}
          to force it hidden.
        </p>
        <CodeBlock
          code={snippets.accessibility.code}
          label={snippets.accessibility.label}
        />
      </Section>
      <Section id="offline" title="Offline guarantee">
        <p>
          Glyphs render from local package modules. The library makes no runtime
          network requests and uses no runtime AI.
        </p>
      </Section>
      <Section id="next" title="Next steps">
        <ul>
          <li>
            <a href="#/">Browse the catalog</a> and copy a snippet for any glyph
          </li>
          <li>
            <a href="#/frameworks">Frameworks</a>
          </li>
          <li>
            <a href="#/design">Design</a>
          </li>
          <li>
            <a href="#/contribute">Contribute</a>
          </li>
        </ul>
      </Section>
    </DocPage>
  );
}
