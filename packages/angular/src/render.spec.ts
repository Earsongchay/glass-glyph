import { registry } from "@glassglyph/core";
import { TestBed } from "@angular/core/testing";
import { Component } from "@angular/core";
import { expect, test } from "vitest";
import {
  GgSlidingWindowComponent,
  GgClearGlassComponent,
  provideGlassGlyph,
  loadGlassGlyph,
} from "./index";

@Component({
  standalone: true,
  imports: [GgSlidingWindowComponent, GgClearGlassComponent],
  template: `<gg-sliding-window
      title="Blue"
      [colors]="{ frame: '#2563eb' }"
    /><gg-sliding-window
      title="Red"
      [colors]="{ frame: '#dc2626' }"
    /><gg-clear-glass
      title="Pane"
      description="Clear pane"
      instanceId="pane-a"
    />`,
})
class Consumer {}

test("standalone glyphs apply colors, accessibility and scoped defaults", () => {
  TestBed.configureTestingModule({
    providers: [provideGlassGlyph({ size: 96, shadow: false })],
  });
  const fixture = TestBed.createComponent(Consumer);
  fixture.detectChanges();
  const svgs = fixture.nativeElement.querySelectorAll("svg");
  expect(svgs).toHaveLength(3);
  expect(svgs[0].getAttribute("width")).toBe("96");
  expect(svgs[0].querySelector('[fill="#2563eb"]')).toBeTruthy();
  expect(svgs[1].querySelector('[fill="#dc2626"]')).toBeTruthy();
  expect(svgs[0].getAttribute("role")).toBe("img");
  expect(svgs[2].getAttribute("aria-describedby")).toBe("pane-a-description");
  expect(
    fixture.nativeElement.querySelector('[data-gg-layer="shadow"]'),
  ).toBeNull();
});

test("dynamic loader resolves only known local glyphs", async () => {
  expect(await loadGlassGlyph("glass-cutter")).toBeDefined();
  expect(await loadGlassGlyph("missing")).toBeUndefined();
});

test("every V1 glyph supports independent roles and instance descriptions", async () => {
  expect(registry.assets).toHaveLength(50);
  for (const asset of registry.assets) {
    const component = await loadGlassGlyph(asset.id);
    expect(component).toBeDefined();
    for (const instance of ["first", "second"]) {
      const fixture = TestBed.createComponent(component!);
      const colors = Object.fromEntries(
        asset.roles.map((role, i) => [
          role,
          (instance === "first" ? "#aabb" : "#ccdd") +
            String(i).padStart(2, "0"),
        ]),
      );
      for (const [key, value] of Object.entries({
        colors,
        instanceId: instance,
        title: asset.label,
        description: instance,
        shadow: false,
        glassOpacity: 0.3,
      }))
        fixture.componentRef.setInput(key, value);
      fixture.detectChanges();
      const svg = fixture.nativeElement.querySelector("svg") as SVGElement;
      expect(svg.getAttribute("aria-describedby")).toBe(
        instance + "-description",
      );
      expect(svg.querySelector('[data-gg-layer="shadow"]')).toBeNull();
      for (const role of asset.roles) {
        const nodes = svg.querySelectorAll('[data-gg-role="' + role + '"]');
        expect(nodes.length).toBeGreaterThan(0);
        for (const node of nodes)
          expect(node.getAttribute("fill")).toBe(
            colors[role === "primary" ? asset.primaryRole : role],
          );
      }
      fixture.destroy();
    }
  }
});
