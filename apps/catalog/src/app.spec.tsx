// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { CatalogApp } from "./app";
import { assets } from "./catalog";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root: Root | undefined;
let host: HTMLDivElement | undefined;
afterEach(() => {
  if (root) act(() => root?.unmount());
  host?.remove();
  root = undefined;
  host = undefined;
  location.hash = "";
});
function mount(hash = "#/") {
  location.hash = hash;
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root?.render(<CatalogApp />));
  return host;
}
function input(element: HTMLInputElement, value: string) {
  act(() => {
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;
    setter.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

test("search filters glyphs and exposes a clearable empty state", () => {
  const view = mount();
  expect(view.querySelectorAll(".glyph-card")).toHaveLength(assets.length);
  input(view.querySelector('input[type="search"]')!, "nothing-matches");
  expect(view.querySelectorAll(".glyph-card")).toHaveLength(0);
  expect(view.textContent).toContain("No glyphs found");
  act(() => (view.querySelector(".empty button") as HTMLButtonElement).click());
  expect(view.querySelectorAll(".glyph-card")).toHaveLength(assets.length);
});

test("detail exposes supported controls, framework snippets and reset", () => {
  const view = mount("#/glyph/door-hinge");
  expect(view.textContent).toContain("Door hinge");
  expect(view.textContent).not.toContain("Glass opacity");
  expect(view.querySelector('input[aria-label="metal color"]')).not.toBeNull();
  const buttons = [...view.querySelectorAll("button")];
  // Radix tabs activate on primary-button mousedown rather than click.
  const tabs = [...view.querySelectorAll('[role="tab"]')];
  expect(tabs.map((tab) => tab.textContent)).toEqual(["React", "Angular"]);
  expect(tabs[0].getAttribute("aria-selected")).toBe("true");
  act(() => {
    tabs[1].dispatchEvent(
      new MouseEvent("mousedown", { bubbles: true, button: 0 }),
    );
  });
  expect(tabs[1].getAttribute("aria-selected")).toBe("true");
  expect(view.querySelector("pre")?.textContent).toContain(
    "GgDoorHingeComponent",
  );
  act(() => buttons.find((button) => button.textContent === "Reset")!.click());
  expect(
    (view.querySelector('input[type="number"]') as HTMLInputElement).value,
  ).toBe("128");
});

test("palette changes reach the snippet and copy action", async () => {
  const writeText = vi.fn(async () => {});
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  const view = mount("#/glyph/sliding-window");
  const color = view.querySelector(
    'input[aria-label="frame color"]',
  ) as HTMLInputElement;
  input(color, "#123456");
  expect(view.querySelector("pre")?.textContent).toContain("#123456");
  await act(async () => {
    (
      view.querySelector(".snippet .panel-head button") as HTMLButtonElement
    ).click();
  });
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("#123456"));
});

test("with every glyph approved, all cards link to a package glyph and none are experimental", () => {
  const view = mount();
  expect(assets.some((asset) => asset.experimental)).toBe(false);
  input(view.querySelector('input[type="search"]')!, "window stay");
  const card = view.querySelector(".glyph-card");
  expect(card?.tagName).toBe("A");
  expect(card?.getAttribute("href")).toContain("#/glyph/window-stay");
  expect(card?.textContent).not.toContain("Experimental");
});

test("size presets, shadow and opacity controls are shadcn controls with names", () => {
  const view = mount("#/glyph/sliding-window");
  const preset = [...view.querySelectorAll("button[aria-pressed]")].find(
    (button) => button.textContent === "256",
  ) as HTMLButtonElement;
  act(() => preset.click());
  expect(preset.getAttribute("aria-pressed")).toBe("true");
  expect(view.querySelector("pre")?.textContent).toContain("size={256}");
  expect(view.querySelector('[role="checkbox"]')).not.toBeNull();
  expect(
    view.querySelector('[role="slider"][aria-label="Opacity"]'),
  ).not.toBeNull();
  expect(view.querySelector('button[role="combobox"]#rotation')).not.toBeNull();
});
