// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, expect, test } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import * as core from "@glassglyph/core";
import * as react from "@glassglyph/react";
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

const angularSource = ["index.ts", "generated/index.ts"]
  .map((file) =>
    readFileSync(
      resolve(process.cwd(), "../../packages/angular/src", file),
      "utf8",
    ),
  )
  .join("\n");

test("every snippet import exists in the real packages", () => {
  for (const snippet of Object.values(snippets)) {
    const imports = importedNames(snippet.code);
    for (const name of imports["@glassglyph/react"] ?? [])
      expect(react, `${snippet.id}: ${name}`).toHaveProperty(name);
    for (const name of imports["@glassglyph/core"] ?? [])
      expect(core, `${snippet.id}: ${name}`).toHaveProperty(name);
    for (const name of imports["@glassglyph/angular"] ?? [])
      expect(angularSource, `${snippet.id}: ${name}`).toMatch(
        new RegExp(`\\b${name}\\b`),
      );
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
