import "@angular/compiler";
import assert from "node:assert/strict";
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import {
  provideServerRendering,
  renderApplication,
} from "@angular/platform-server";
import { GgClearGlassComponent } from "@glassglyph/angular";

class Consumer {}
Component({
  standalone: true,
  selector: "qa-consumer",
  imports: [GgClearGlassComponent],
  template:
    '<gg-clear-glass title="Packed pane" instanceId="pane" description="Glass" [size]="96" />',
})(Consumer);
const html = await renderApplication(
  (context) =>
    bootstrapApplication(
      Consumer,
      { providers: [provideServerRendering()] },
      context,
    ),
  { document: "<html><body><qa-consumer></qa-consumer></body></html>" },
);
assert.match(html, /aria-label="Packed pane"/);
assert.match(html, /aria-describedby="pane-description"/);
assert.match(html, /width="96"/);
