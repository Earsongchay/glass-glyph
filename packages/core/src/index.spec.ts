import { expect, test } from "vitest";
import { defaultStyle } from "./index";

test("exposes the bootstrap entry point", () => {
  expect(defaultStyle).toEqual("aeris-3d");
});
