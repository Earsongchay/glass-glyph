import { CodeBlock, DocPage, Section } from "../docs";
import cliHelp from "./contribute-cli.txt?raw";

const repo = "https://github.com/Earsongchay/glass-glyph";
const toc = [
  { id: "request", label: "Request a glyph" },
  { id: "author", label: "Create one asset" },
  { id: "checks", label: "Validate and review" },
  { id: "report", label: "Report an issue" },
];

export function Contribute() {
  return (
    <DocPage
      kicker="Authoring"
      title="Contribute a glyph"
      intro="Start with a missing physical object. Each new glyph begins as a draft and enters the collection after review."
      toc={toc}
    >
      <Section id="request" title="Request a glyph">
        <p>
          Search the catalog, then check source filenames, draft metadata,
          aliases and queued requests in the checkout. Reuse an equivalent
          glyph. Use its size and color props for variations.
        </p>
        <p>
          From the repository root, build the local CLI and request a missing
          object with its category and a short physical description. The request
          command checks existing IDs and aliases and deduplicates the queue.
        </p>
        <CodeBlock
          label="Request from a checkout"
          code={
            'pnpm nx build cli\nnode packages/cli/dist/main.js search caliper\nnode packages/cli/dist/main.js request depth-gauge --category tools --description "Gauge with a flat bridge and sliding depth rod" --workspace .'
          }
        />
      </Section>
      <Section id="author" title="Create one asset">
        <p>
          Research the object’s parts and proportions. Compare an approved
          neighbor and reuse the Aeris primitives. Add an original SVG and
          matching JSON under <code>assets/&lt;category&gt;/</code> with the
          same kebab-case ID.
        </p>
        <p>
          Use a transparent 256-unit viewBox, local references and semantic
          paint roles. Record the primary role, supported roles, tags, aliases,
          draft status and provenance. Identify the creator, source and license,
          and cite anatomy references in the handoff.
        </p>
        <p>
          The owner selected MIT for code and CC BY 4.0 for SVG artwork. When
          sharing artwork, credit its creator, link the license and indicate
          changes. Public release is still pending.
        </p>
      </Section>
      <Section id="checks" title="Validate and review">
        <p>
          Run the local CLI against the checkout. Substitute your draft ID for
          sliding-window. Validate checks source geometry and metadata. Optimize
          writes optimized SVGs. Audit checks the source collection, and
          generate-components rebuilds generated outputs.
        </p>
        <CodeBlock
          label="Check and regenerate"
          code={[
            "validate --id sliding-window",
            "optimize --id sliding-window",
            "audit",
            "generate-components",
          ]
            .map(
              (command) =>
                "node packages/cli/dist/main.js " + command + " --workspace .",
            )
            .join("\n")}
        />
        <details>
          <summary>CLI command reference</summary>
          <CodeBlock label="CLI usage" code={cliHelp.trim()} />
        </details>
        <ul>
          <li>
            Inspect the silhouette, projection, draw order, margins and lighting
            at 48, 96, 128 and 256 pixels on light and dark backgrounds.
          </li>
          <li>
            Change each material role independently. Check black, bronze and
            silver frames, glass tints and supported opacity and shadow
            controls.
          </li>
          <li>
            Render multiple instances and check accessible names and independent
            gradient and mask IDs. Verify the size budget and deterministic
            generation.
          </li>
          <li>
            Submit source, generated previews, anatomy notes and check results
            together. Obtain domain and visual review plus owner signoff before
            promoting a draft and regenerating public exports.
          </li>
        </ul>
      </Section>
      <Section id="report" title="Report an issue">
        <p>
          Search <a href={repo + "/issues"}>GitHub issues</a> for an existing
          report. Include the glyph ID, framework, reproduction steps and
          expected and actual results. Attach a screenshot for a visual defect.
          For a glyph request, describe the missing object and what
          distinguishes it from its nearest match.
        </p>
        <p>
          Read the{" "}
          <a href={repo + "/blob/main/CONTRIBUTING.md"}>contribution guide</a>{" "}
          before submitting a change.
        </p>
      </Section>
    </DocPage>
  );
}
