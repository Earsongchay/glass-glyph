import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SlidingWindow } from "@glassglyph/react";

test("renders a named glyph through the package", () => {
  expect(renderToStaticMarkup(<SlidingWindow title="Window" />)).toContain(
    'role="img"',
  );
});
