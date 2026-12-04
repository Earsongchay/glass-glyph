import { expect, test } from "vitest";
import { assetKeys } from "./index";

test("exposes the bootstrap entry point", () => {
  expect(assetKeys).toEqual([]);
});
