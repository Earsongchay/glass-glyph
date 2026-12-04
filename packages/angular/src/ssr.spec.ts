import { Component } from "@angular/core";
import {
  bootstrapApplication,
  provideClientHydration,
} from "@angular/platform-browser";
import {
  renderApplication,
  provideServerRendering,
} from "@angular/platform-server";
import { expect, test, vi } from "vitest";
import { GgClearGlassComponent } from "./index";

@Component({
  selector: "gg-ssr-test",
  standalone: true,
  imports: [GgClearGlassComponent],
  template: `<gg-clear-glass
      title="First"
      description="First pane"
      instanceId="pane-one"
    /><gg-clear-glass
      title="Second"
      description="Second pane"
      instanceId="pane-two"
    />`,
})
class SsrConsumer {}

async function render() {
  return renderApplication(
    (context) =>
      bootstrapApplication(
        SsrConsumer,
        { providers: [provideServerRendering()] },
        context,
      ),
    { document: "<html><body><gg-ssr-test></gg-ssr-test></body></html>" },
  );
}

test("server render uses stable, distinct SVG IDs", async () => {
  const first = await render();
  const second = await render();
  expect(first).toBe(second);
  expect(first).toContain('id="pane-one-description"');
  expect(first).toContain('id="pane-two-description"');
  expect(first).toContain('aria-describedby="pane-one-description"');
  expect(first).toContain('aria-describedby="pane-two-description"');
});

test("client hydration retains the server SVG IDs", async () => {
  const html = await render();
  document.body.innerHTML = new DOMParser().parseFromString(
    html,
    "text/html",
  ).body.innerHTML;
  const before = [...document.querySelectorAll("gg-ssr-test svg [id]")].map(
    (node) => node.id,
  );
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  const app = await bootstrapApplication(SsrConsumer, {
    providers: [provideClientHydration()],
  });
  await app.whenStable();
  expect(
    [...document.querySelectorAll("gg-ssr-test svg [id]")].map(
      (node) => node.id,
    ),
  ).toEqual(before);
  expect(error).not.toHaveBeenCalled();
  app.destroy();
  error.mockRestore();
});
