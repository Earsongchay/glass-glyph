import assert from "node:assert/strict";
import { createElement, Fragment } from "react";
import { renderToString } from "react-dom/server";
import { registry } from "@glassglyph/core";
import { assetKeys } from "@glassglyph/assets";
import * as reactGlyphs from "@glassglyph/react";
assert.deepEqual(
  assetKeys,
  registry.assets.map((asset) => asset.id),
);
assert.equal(assetKeys.length, 50);
for (const asset of registry.assets) {
  const Glyph = reactGlyphs[asset.component];
  assert.equal(await reactGlyphs.loadGlassGlyph(asset.id), Glyph);
  const colors = Object.fromEntries(
    asset.roles.map((role, i) => [role, "#abcd" + String(i).padStart(2, "0")]),
  );
  const pair = createElement(
    Fragment,
    null,
    ...["first", "second"].map((name) =>
      createElement(Glyph, {
        key: name,
        title: name,
        description: name,
        colors,
        glassOpacity: 0.3,
        shadow: false,
      }),
    ),
  );
  const html = renderToString(pair);
  assert.equal(html, renderToString(pair));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(ids.length >= 2);
  assert.equal(new Set(ids).size, ids.length);
  assert.doesNotMatch(html, /data-gg-layer="shadow"/);
  assert.equal((html.match(/role="img"/g) ?? []).length, 2);
  for (const role of asset.roles) {
    const nodes = [
      ...html.matchAll(/<[^<>]+ data-gg-role="([^"]+)"[^<>]*>/g),
    ].filter((match) => match[1] === role);
    assert.ok(nodes.length >= 2, asset.id + "/" + role);
    for (const [tag] of nodes)
      assert.ok(
        tag.includes(
          'fill="' +
            colors[role === "primary" ? asset.primaryRole : role] +
            '"',
        ),
        asset.id + "/" + role,
      );
  }
}
assert.equal(await reactGlyphs.loadGlassGlyph("missing"), undefined);
