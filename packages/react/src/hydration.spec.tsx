// @vitest-environment jsdom
import { expect, test, vi } from "vitest";
import { act, createRef } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { SlidingWindow } from "./index";

test("named glyph hydrates without changing instance IDs", async () => {
  const ref = createRef<SVGSVGElement>();
  const view = (
    <>
      <SlidingWindow ref={ref} title="First" />
      <SlidingWindow title="Second" />
    </>
  );
  const server = renderToString(view);
  const host = document.createElement("div");
  host.innerHTML = server;
  const before = [...host.querySelectorAll("[id]")].map((node) => node.id);
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  let root: ReturnType<typeof hydrateRoot> | undefined;
  await act(async () => {
    root = hydrateRoot(host, view);
  });
  expect([...host.querySelectorAll("[id]")].map((node) => node.id)).toEqual(
    before,
  );
  expect(ref.current?.tagName.toLowerCase()).toBe("svg");
  expect(error).not.toHaveBeenCalled();
  await act(async () => {
    root?.unmount();
  });
  error.mockRestore();
});
