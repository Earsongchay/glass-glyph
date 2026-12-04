import { TestBed } from "@angular/core/testing";
import { expect, test } from "vitest";
import { PlaygroundApp } from "./app";

test("playground compiles standalone consumers", () => {
  const fixture = TestBed.createComponent(PlaygroundApp);
  fixture.detectChanges();
  expect(
    fixture.nativeElement.querySelectorAll("gg-sliding-window svg"),
  ).toHaveLength(2);
});
