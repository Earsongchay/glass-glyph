import { bootstrapApplication } from "@angular/platform-browser";
import { provideGlassGlyph } from "@glassglyph/angular";
import { PlaygroundApp } from "./app";

void bootstrapApplication(PlaygroundApp, {
  providers: [provideGlassGlyph({ shadow: true })],
});
