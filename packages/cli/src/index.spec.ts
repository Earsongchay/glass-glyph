import { expect, test } from "vitest";
import { commandName } from "./index";

test("exposes the bootstrap entry point", () => {
  expect(commandName).toEqual("glassglyph");
});
