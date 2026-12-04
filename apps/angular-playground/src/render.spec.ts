import { TestBed } from "@angular/core/testing";
import { expect, test } from "vitest";
import { WorkspacePreview } from "@glassglyph/angular";

test("renders the workspace heading", () => {
  const fixture = TestBed.createComponent(WorkspacePreview);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector("h1").textContent).toBe(
    "GlassGlyph",
  );
});
