import { expect, test } from "vitest";
import { assetKeys } from "./index";

test("exposes the 79 distinct V1 keys", () => {
  expect(new Set(assetKeys).size).toBe(79);
  expect(assetKeys).toEqual([...new Set(assetKeys)].sort());
});
