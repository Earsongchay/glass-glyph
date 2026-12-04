import { Component } from "@angular/core";
import {
  GlassGlyphComponent,
  GgSlidingWindowComponent,
} from "@glassglyph/angular";

@Component({
  selector: "gg-root",
  standalone: true,
  imports: [GgSlidingWindowComponent, GlassGlyphComponent],
  template: `<main>
    <h1>GlassGlyph Angular playground</h1>
    <p>
      Named standalone glyphs with per-instance colors and a local dynamic
      loader.
    </p>
    <div class="examples">
      <gg-sliding-window
        title="Blue sliding window"
        [size]="160"
        [colors]="{ frame: '#2563eb' }"
      /><gg-sliding-window
        title="Red sliding window"
        [size]="160"
        [colors]="{ frame: '#dc2626' }"
      /><glass-glyph
        name="glass-cutter"
        [options]="{ title: 'Glass cutter', size: 160 }"
      />
    </div>
  </main>`,
  styles: [
    `
      main {
        font: 16px system-ui;
        padding: 2rem;
      }
      .examples {
        display: flex;
        gap: 2rem;
        align-items: center;
      }
    `,
  ],
})
export class PlaygroundApp {}
