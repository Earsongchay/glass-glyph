import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export type TocItem = { id: string; label: string };

/** Code block with the same copy behavior and status messaging as the glyph detail snippet. */
export function CodeBlock({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied.");
    } catch {
      setStatus("Copy unavailable. Select the code text to copy it.");
    }
  };
  return (
    <Card className="code-block my-3.5 gap-0 overflow-hidden py-0">
      <div className="flex items-center justify-between bg-muted px-3 py-1.5 text-xs">
        <span>{label}</span>
        <Button
          variant="outline"
          size="xs"
          onClick={copy}
          aria-label={`Copy ${label}`}
        >
          Copy
        </Button>
      </div>
      <pre tabIndex={0} aria-label={label}>
        <code>{code}</code>
      </pre>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </Card>
  );
}

/** Shared page frame: header, in-page table of contents and article body. */
export function DocPage({
  kicker,
  title,
  intro,
  toc,
  children,
}: {
  kicker: string;
  title: string;
  intro: string;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <div className="doc">
      <nav className="doc-toc" aria-label="On this page">
        <a href="#/">← Back to catalog</a>
        <b>On this page</b>
        <ul>
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#/${location.hash.slice(2).split("?")[0]}`}
                onClick={(event) => {
                  // Hash routes own location.hash, so scroll to sections manually.
                  event.preventDefault();
                  const target = document.getElementById(item.id);
                  target?.scrollIntoView?.();
                  target?.focus();
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <article className="doc-body">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {children}
      </article>
    </div>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="doc-section" aria-labelledby={`${id}-h`}>
      <h2 id={id} tabIndex={-1}>
        <span id={`${id}-h`}>{title}</span>
      </h2>
      {children}
    </section>
  );
}
