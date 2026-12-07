// @vitest-environment jsdom
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import ts from "typescript";
import { readFileSync } from "node:fs";
import { afterEach, expect, test } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import * as core from "@glassglyph/core";
import * as react from "@glassglyph/react";
import { frameworkSnippets } from "./frameworks";
import { CatalogApp } from "../app";
import {
  importedNames,
  requirements,
  snippets,
} from "./getting-started-content";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root: Root | undefined;
let host: HTMLDivElement | undefined;
afterEach(() => {
  if (root) act(() => root?.unmount());
  host?.remove();
  location.hash = "";
});

test("every snippet import exists in the real packages", () => {
  const angularPackage = JSON.parse(
    readFileSync(
      resolve(process.cwd(), "../../packages/angular/package.json"),
      "utf8",
    ),
  );
  const angularEntry = resolve(
    process.cwd(),
    "../../packages/angular",
    angularPackage.exports["."].types,
  );
  const program = ts.createProgram([angularEntry], { skipLibCheck: true });
  const checker = program.getTypeChecker();
  const entry = program.getSourceFile(angularEntry);
  if (!entry) throw new Error("Missing built Angular declarations");
  const module = checker.getSymbolAtLocation(entry);
  if (!module) throw new Error("Missing built Angular entry point");
  const angularExports = checker
    .getExportsOfModule(module)
    .map((item) => item.name);
  for (const snippet of [...Object.values(snippets), ...frameworkSnippets]) {
    const imports = importedNames(snippet.code);
    for (const name of imports["@glassglyph/react"] ?? [])
      expect(react, `${snippet.id}: ${name}`).toHaveProperty(name);
    for (const name of imports["@glassglyph/core"] ?? [])
      expect(core, `${snippet.id}: ${name}`).toHaveProperty(name);
    for (const name of imports["@glassglyph/angular"] ?? [])
      expect(angularExports, snippet.id).toContain(name);
  }
  expect(importedNames(snippets.reactFirst.code)["@glassglyph/react"]).toEqual([
    "SlidingWindow",
  ]);
});

test("snippet glyph names and resolveName inputs are real", () => {
  const { registry } = core;
  expect(registry.get("glass-cutter")).toBeDefined();
  expect(registry.resolveName("glass-cutter")).toBe("glass-cutter");
  expect(registry.resolveName("not-a-glyph")).toBeUndefined();
});

test("page renders on direct load with versions, notice and TOC", () => {
  location.hash = "#/getting-started";
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root?.render(<CatalogApp />));
  const text = host.textContent ?? "";
  expect(host.querySelector("h1")?.textContent).toBe("Getting started");
  expect(text).toContain(requirements.react);
  expect(text).toContain(requirements.angular);
  expect(text).toContain("Not yet published");
  expect(text).not.toMatch(/is available on npm|now available/i);
  expect(host.querySelectorAll(".doc-toc a").length).toBeGreaterThan(5);
  expect(host.querySelectorAll(".code-block button").length).toBe(
    Object.keys(snippets).length,
  );
});

test("Frameworks route shows both examples and the recorded bundle measurements", () => {
  location.hash = "#/frameworks";
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root?.render(<CatalogApp />));
  expect(host.querySelector("h1")?.textContent).toBe("Frameworks");
  for (const snippet of frameworkSnippets) {
    expect(
      host.querySelector(`button[aria-label="Copy ${snippet.label}"]`),
    ).toBeTruthy();
    expect(
      importedNames(snippet.code)[`@glassglyph/${snippet.id}`]?.length,
    ).toBeGreaterThan(0);
  }
  const report = readFileSync(
    resolve(process.cwd(), "../../docs/qa/gg-010-report.md"),
    "utf8",
  );
  for (const label of ["React", "Angular (after Angular linker)"]) {
    const row = report
      .split("\n")
      .find((line) => line.startsWith(`| ${label} |`));
    expect(row).toBeDefined();
    expect(
      host.querySelector("#bundles")?.parentElement?.textContent,
    ).toContain(row?.split("|")[2].trim());
  }
});

test("Contribute opens directly and exposes the CLI examples, review gates and repository links", () => {
  location.hash = "#/contribute";
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root?.render(<CatalogApp />));
  expect(host.querySelector("h1")?.textContent).toBe("Contribute a glyph");
  expect(host.textContent).toContain("CC BY 4.0");
  expect(host.textContent).toContain("owner signoff");
  expect(host.querySelectorAll(".code-block button")).toHaveLength(3);
  const reference = host.querySelector("details code")?.textContent ?? "";
  const help = execFileSync(
    process.execPath,
    ["../../packages/cli/dist/main.js", "--help"],
    { encoding: "utf8" },
  );
  expect(reference).toBe(help.trim());
  const examples = Array.from(
    host.querySelectorAll("section > .code-block code"),
  )
    .flatMap((block) => block.textContent.split("\n"))
    .filter((line) => line.startsWith("node "));
  expect(examples).toHaveLength(6);
  for (const line of examples) {
    const [, , command, ...args] = line.split(" ");
    const help = reference
      .split("\n")
      .find((row) => row.trim().startsWith(`${command} `));
    expect(help, line).toBeDefined();
    for (const flag of args.filter((arg) => arg.startsWith("--")))
      expect(help).toContain(flag);
  }
  expect(host.querySelector('a[href$="/issues"]')).toBeTruthy();
  expect(
    host.querySelector('a[href$="/blob/main/CONTRIBUTING.md"]'),
  ).toBeTruthy();
});
