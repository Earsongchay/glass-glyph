import { expect, test } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { WorkspacePreview } from "@glassglyph/react";

test("renders the workspace heading", () => {
  expect(renderToStaticMarkup(<WorkspacePreview />)).toContain(
    "<h1>GlassGlyph</h1>",
  );
});
