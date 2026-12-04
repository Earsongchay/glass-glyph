import { Component, Input, type Type } from "@angular/core";
import { NgComponentOutlet, NgIf } from "@angular/common";
import { loaders, aliases } from "./generated/loaders";
import { GlyphBase } from "./renderer";
import type { GlyphOptions } from "@glassglyph/core";

export async function loadGlassGlyph(
  name: string,
): Promise<Type<GlyphBase> | undefined> {
  const key = Object.prototype.hasOwnProperty.call(aliases, name)
    ? aliases[name]
    : name;
  return Object.prototype.hasOwnProperty.call(loaders, key)
    ? loaders[key]()
    : undefined;
}

@Component({
  selector: "glass-glyph",
  standalone: true,
  imports: [NgComponentOutlet, NgIf],
  template: `<ng-container *ngIf="component; else fallback"
      ><ng-container
        *ngComponentOutlet="component; inputs: glyphInputs" /></ng-container
    ><ng-template #fallback
      ><svg
        *ngIf="!loading"
        width="128"
        height="128"
        viewBox="0 0 256 256"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="24" y="24" width="208" height="208" rx="24" fill="#e2e8f0" />
        <path
          d="M80 80l96 96m0-96l-96 96"
          stroke="#64748b"
          stroke-width="12"
        /></svg
    ></ng-template>`,
})
export class GlassGlyphComponent {
  @Input() name = "";
  @Input() options: GlyphOptions = {};
  @Input() instanceId?: string;
  component?: Type<GlyphBase>;
  loading = false;
  error?: string;
  get glyphInputs() {
    return { ...this.options, instanceId: this.instanceId };
  }
  async ngOnChanges() {
    const name = this.name;
    this.component = undefined;
    this.loading = true;
    this.error = undefined;
    try {
      const component = await loadGlassGlyph(name);
      if (this.name === name) {
        this.component = component;
        if (!component) this.error = `Unknown glyph ${name}`;
      }
    } catch {
      if (this.name === name) this.error = `Unable to load glyph ${name}`;
    } finally {
      if (this.name === name) this.loading = false;
    }
  }
}
