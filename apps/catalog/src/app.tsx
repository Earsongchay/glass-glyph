import { useEffect, useMemo, useState } from "react";
import { GlassGlyph } from "@glassglyph/react";
import {
  presets,
  registry,
  type GlyphOptions,
  type MaterialRole,
} from "@glassglyph/core";
import {
  assets,
  categories,
  defaults,
  exportSvg,
  findAssets,
  roles,
  sizes,
  snippets,
} from "./catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { GettingStarted } from "./pages/getting-started";
import "./style.css";

function routeFromHash() {
  const [path = "/", search = ""] = location.hash.slice(1).split("?");
  const params = new URLSearchParams(search);
  return {
    path,
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
  };
}
function catalogUrl(query: string, category: string) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  return `#/${params.size ? `?${params}` : ""}`;
}
export function CatalogApp() {
  const [route, setRoute] = useState(routeFromHash);
  const [options, setOptions] = useState<GlyphOptions>(defaults);
  const [background, setBackground] = useState<"light" | "dark">("light");
  const [tab, setTab] = useState<"react" | "angular">("react");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const handle = () => {
      setRoute(routeFromHash());
      setOptions(defaults);
    };
    addEventListener("hashchange", handle);
    return () => removeEventListener("hashchange", handle);
  }, []);
  const selected = route.path.startsWith("/glyph/")
    ? registry.get(decodeURIComponent(route.path.slice(7)))
    : undefined;
  const results = useMemo(
    () => findAssets(route.query, route.category),
    [route.query, route.category],
  );
  const updateSearch = (query: string, category: string) => {
    history.replaceState(null, "", catalogUrl(query, category));
    setRoute(routeFromHash());
  };
  const patch = (change: Partial<GlyphOptions>) =>
    setOptions((value) => ({ ...value, ...change }));
  const color = (role: MaterialRole, value: string) =>
    setOptions((current) => ({
      ...current,
      colors: { ...current.colors, [role]: value },
    }));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippets(selected!, options)[tab]);
      setNotice("Snippet copied.");
    } catch {
      setNotice("Copy unavailable. Select the snippet text to copy it.");
    }
  };
  const download = (custom: boolean) => {
    if (!selected) return;
    try {
      const blob = new Blob(
        [exportSvg(selected, custom ? options : defaults)],
        { type: "image/svg+xml" },
      );
      const link = document.createElement("a");
      const href = URL.createObjectURL(blob);
      link.href = href;
      link.download = `${selected.id}${custom ? "-custom" : ""}.svg`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
      setNotice("SVG downloaded.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Export failed.");
    }
  };
  return (
    <div className="site">
      <a
        className="skip"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="header">
        <a className="brand" href="#/" aria-label="GlassGlyph home">
          <b>
            G<span>◆</span>
          </b>{" "}
          GlassGlyph
        </a>
        <nav aria-label="Main navigation">
          <a href="#/">Catalog</a>
          <a href="#/getting-started">Getting started</a>
          <a href="#/frameworks">Frameworks</a>
          <a href="#/design">Design</a>
          <a href="#/contribute">Contribute</a>
        </nav>
        <small>AERIS 3D · V1</small>
      </header>
      <main id="content" tabIndex={-1}>
        {selected ? (
          <>
            <div className="breadcrumb">
              <a href={catalogUrl(route.query, route.category)}>← All glyphs</a>
              <span>/</span>
              {selected.label}
            </div>
            <div className="detail-title">
              <div>
                <p className="eyebrow">{selected.category} / GLYPH DETAIL</p>
                <h1>{selected.label}</h1>
                <p>
                  Explore materials, adjust the form, and take the result into
                  your app.
                </p>
              </div>
              <Badge variant="secondary">{selected.id}</Badge>
            </div>
            <div className="detail-layout">
              <div>
                <div className="previews">
                  <Card className="panel gap-0 overflow-hidden py-0">
                    <div className="panel-head">
                      <h2>Default</h2>
                      <span>Original palette</span>
                    </div>
                    <div className={`stage ${background}`}>
                      <GlassGlyph
                        name={selected.id}
                        size={220}
                        title={selected.label}
                      />
                    </div>
                  </Card>
                  <Card className="panel gap-0 overflow-hidden py-0">
                    <div className="panel-head">
                      <h2>Your preview</h2>
                      <span>Customized</span>
                    </div>
                    <div className={`stage ${background}`}>
                      <GlassGlyph
                        name={selected.id}
                        {...options}
                        title={selected.label}
                      />
                    </div>
                  </Card>
                </div>
                <div className="actions">
                  <ToggleGroup
                    className="segment"
                    type="single"
                    variant="outline"
                    aria-label="Preview background"
                    value={background}
                    onValueChange={(value) => {
                      if (value) setBackground(value as "light" | "dark");
                    }}
                  >
                    <ToggleGroupItem
                      className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      value="light"
                    >
                      Light
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      value="dark"
                    >
                      Dark
                    </ToggleGroupItem>
                  </ToggleGroup>
                  <Button variant="outline" onClick={() => download(false)}>
                    Download default SVG
                  </Button>
                  <Button onClick={() => download(true)}>
                    Download custom SVG ↓
                  </Button>
                </div>
                <Card className="panel snippet gap-0 overflow-hidden py-0 pb-4">
                  <div className="panel-head">
                    <div>
                      <p className="eyebrow">IMPLEMENTATION</p>
                      <h2>Use this glyph</h2>
                    </div>
                    <Button variant="outline" size="sm" onClick={copy}>
                      Copy {tab} snippet
                    </Button>
                  </div>
                  <Tabs
                    value={tab}
                    onValueChange={(value) =>
                      setTab(value as "react" | "angular")
                    }
                  >
                    <TabsList variant="line" aria-label="Framework snippet">
                      <TabsTrigger value="react">React</TabsTrigger>
                      <TabsTrigger value="angular">Angular</TabsTrigger>
                    </TabsList>
                    <TabsContent value={tab}>
                      <pre>
                        <code>{snippets(selected, options)[tab]}</code>
                      </pre>
                    </TabsContent>
                  </Tabs>
                </Card>
              </div>
              <Card className="panel controls gap-0 overflow-hidden py-0">
                <div className="panel-head">
                  <div>
                    <p className="eyebrow">PLAYGROUND</p>
                    <h2>Customize</h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setOptions(defaults)}
                  >
                    Reset
                  </Button>
                </div>
                <fieldset>
                  <legend>Size</legend>
                  <div className="sizes">
                    {sizes.map((size) => (
                      <Button
                        key={size}
                        size="sm"
                        variant={options.size === size ? "default" : "ghost"}
                        aria-pressed={options.size === size}
                        onClick={() =>
                          patch({ size, width: undefined, height: undefined })
                        }
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                  <Label>
                    Custom size{" "}
                    <Input
                      type="number"
                      min="0"
                      max="1024"
                      value={options.size ?? 128}
                      onChange={(e) =>
                        patch({ size: Math.max(0, Number(e.target.value)) })
                      }
                    />
                  </Label>
                  <div className="two">
                    <Label>
                      Width{" "}
                      <Input
                        type="number"
                        min="0"
                        max="1024"
                        value={options.width ?? ""}
                        onChange={(e) =>
                          patch({
                            width:
                              e.target.value === ""
                                ? undefined
                                : Math.max(0, Number(e.target.value)),
                          })
                        }
                      />
                    </Label>
                    <Label>
                      Height{" "}
                      <Input
                        type="number"
                        min="0"
                        max="1024"
                        value={options.height ?? ""}
                        onChange={(e) =>
                          patch({
                            height:
                              e.target.value === ""
                                ? undefined
                                : Math.max(0, Number(e.target.value)),
                          })
                        }
                      />
                    </Label>
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Material palette</legend>
                  <Label htmlFor="preset">Preset</Label>
                  <Select
                    value={options.theme ?? "aeris"}
                    onValueChange={(value) =>
                      patch({
                        theme: value as GlyphOptions["theme"],
                        colors: {},
                      })
                    }
                  >
                    <SelectTrigger id="preset" className="mt-2 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aeris">Aeris</SelectItem>
                      <SelectItem value="aeris-dark">Aeris Dark</SelectItem>
                    </SelectContent>
                  </Select>
                  {roles
                    .filter(
                      (role) =>
                        role !== "primary" && selected.roles.includes(role),
                    )
                    .map((role) => (
                      <Label className="color" key={role}>
                        <span>{role}</span>
                        <input
                          aria-label={`${role} color`}
                          type="color"
                          value={
                            options.colors?.[role] ??
                            presets[options.theme ?? "aeris"].palette[role]
                          }
                          onChange={(e) => color(role, e.target.value)}
                        />
                        <code>
                          {options.colors?.[role] ??
                            presets[options.theme ?? "aeris"].palette[role]}
                        </code>
                      </Label>
                    ))}
                </fieldset>
                <fieldset>
                  <legend>Appearance</legend>
                  <Label htmlFor="opacity">
                    Opacity <output>{options.opacity ?? 1}</output>
                  </Label>
                  <Slider
                    id="opacity"
                    aria-label="Opacity"
                    className="mt-3"
                    min={0}
                    max={1}
                    step={0.05}
                    value={[options.opacity ?? 1]}
                    onValueChange={([value]) => patch({ opacity: value })}
                  />
                  {selected.supportsGlassOpacity && (
                    <>
                      <Label htmlFor="glass-opacity">
                        Glass opacity{" "}
                        <output>
                          {options.glassOpacity ??
                            presets[options.theme ?? "aeris"].glassOpacity}
                        </output>
                      </Label>
                      <Slider
                        id="glass-opacity"
                        aria-label="Glass opacity"
                        className="mt-3"
                        min={0}
                        max={1}
                        step={0.05}
                        value={[
                          options.glassOpacity ??
                            presets[options.theme ?? "aeris"].glassOpacity,
                        ]}
                        onValueChange={([value]) =>
                          patch({ glassOpacity: value })
                        }
                      />
                    </>
                  )}
                  {selected.supportsShadow && (
                    <Label className="check">
                      <Checkbox
                        checked={options.shadow ?? true}
                        onCheckedChange={(checked) =>
                          patch({ shadow: checked === true })
                        }
                      />{" "}
                      Ground shadow
                    </Label>
                  )}
                </fieldset>
                <fieldset>
                  <legend>Transform</legend>
                  <Label htmlFor="rotation">Rotation</Label>
                  <Select
                    value={String(options.rotate ?? 0)}
                    onValueChange={(value) =>
                      patch({ rotate: Number(value) as GlyphOptions["rotate"] })
                    }
                  >
                    <SelectTrigger id="rotation" className="mt-2 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0°</SelectItem>
                      <SelectItem value="90">90°</SelectItem>
                      <SelectItem value="180">180°</SelectItem>
                      <SelectItem value="270">270°</SelectItem>
                    </SelectContent>
                  </Select>
                  <Label htmlFor="flip">Flip</Label>
                  <Select
                    value={options.flip ?? "none"}
                    onValueChange={(value) =>
                      patch({ flip: value as GlyphOptions["flip"] })
                    }
                  >
                    <SelectTrigger id="flip" className="mt-2 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="horizontal">Horizontal</SelectItem>
                      <SelectItem value="vertical">Vertical</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </fieldset>
              </Card>
            </div>
          </>
        ) : route.path === "/" || route.path === "" ? (
          <>
            <section className="hero">
              <div>
                <p className="eyebrow">THE AERIS 3D COLLECTION</p>
                <h1>
                  Glass objects,
                  <br />
                  <em>beautifully clear.</em>
                </h1>
                <p>
                  Thoughtful SVG glyphs for glass, hardware, and the spaces they
                  shape. Adjust every material. Make each one yours.
                </p>
                <Button asChild className="mt-3">
                  <a href="#glyphs">Explore the collection ↗</a>
                </Button>
              </div>
              <div className="hero-art" aria-hidden="true">
                <GlassGlyph name="sliding-window" size={280} />
              </div>
            </section>
            <section className="catalog" id="glyphs">
              <div className="section-head">
                <div>
                  <p className="eyebrow">BROWSE THE LIBRARY</p>
                  <h2>
                    Explore glyphs{" "}
                    <small>{assets.length.toString().padStart(2, "0")}</small>
                  </h2>
                </div>
                <p>Precisely crafted for your next interface.</p>
              </div>
              <div className="filters">
                <label className="search">
                  <span className="sr-only">Search glyphs</span>
                  <Input
                    type="search"
                    placeholder="⌕  Search glyphs, materials, tags…"
                    value={route.query}
                    onChange={(e) =>
                      updateSearch(e.target.value, route.category)
                    }
                  />
                </label>
                <div className="categories" aria-label="Category filters">
                  <Button
                    size="sm"
                    variant={!route.category ? "default" : "ghost"}
                    aria-pressed={!route.category}
                    onClick={() => updateSearch(route.query, "")}
                  >
                    All
                  </Button>
                  {categories.map((category) => (
                    <Button
                      key={category}
                      size="sm"
                      className="capitalize"
                      variant={
                        route.category === category ? "default" : "ghost"
                      }
                      aria-pressed={route.category === category}
                      onClick={() => updateSearch(route.query, category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
              <p className="results" role="status" aria-live="polite">
                Showing {results.length} of {assets.length} glyphs
              </p>
              {results.length ? (
                <div className="grid">
                  {results.map((asset) =>
                    asset.experimental ? (
                      <article className="glyph-card" key={asset.id}>
                        <Card className="gap-0 overflow-hidden py-0">
                          <div className="glyph-stage">
                            <img
                              src={asset.preview}
                              alt=""
                              width={150}
                              height={150}
                              loading="lazy"
                            />
                          </div>
                          <div className="glyph-meta">
                            <div>
                              <h3>{asset.label}</h3>
                              <span>{asset.category}</span>
                            </div>
                            <Badge variant="secondary">Experimental</Badge>
                          </div>
                        </Card>
                      </article>
                    ) : (
                      <a
                        className="glyph-card"
                        key={asset.id}
                        href={catalogUrl(route.query, route.category).replace(
                          "#/",
                          `#/glyph/${asset.id}`,
                        )}
                      >
                        <Card className="gap-0 overflow-hidden py-0">
                          <div className="glyph-stage">
                            <GlassGlyph
                              name={asset.id}
                              size={150}
                              loading={<span>Loading…</span>}
                            />
                          </div>
                          <div className="glyph-meta">
                            <div>
                              <h3>{asset.label}</h3>
                              <span>{asset.category}</span>
                            </div>
                            <b>↗</b>
                          </div>
                        </Card>
                      </a>
                    ),
                  )}
                </div>
              ) : (
                <Card className="empty">
                  <h3>No glyphs found</h3>
                  <p>Try another search or category.</p>
                  <div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateSearch("", "")}
                    >
                      Clear filters
                    </Button>
                  </div>
                </Card>
              )}
            </section>
          </>
        ) : route.path === "/getting-started" ? (
          <GettingStarted />
        ) : (
          <InfoPage path={route.path} />
        )}
        <p className="sr-only" role="status" aria-live="polite">
          {notice}
        </p>
      </main>
      <footer>
        <b>GlassGlyph</b>
        <span>One style. Every material.</span>
        <a href="#/design">The Aeris approach ↗</a>
      </footer>
    </div>
  );
}
function InfoPage({ path }: { path: string }) {
  const pages: Record<string, [string, string, string]> = {
    "/frameworks": [
      "DEVELOPER GUIDE",
      "React and Angular",
      "React components use SVG props. Angular standalone components use gg-* selectors and typed inputs. Choose a glyph to copy a ready-to-use snippet for either framework.",
    ],
    "/design": [
      "THE AERIS APPROACH",
      "A single visual language",
      "Soft, minimal 3D forms use consistent isometric geometry, cool muted materials, gentle highlights and restrained shadows. Material roles allow color changes without changing shape.",
    ],
    "/contribute": [
      "AUTHORING",
      "Contribute a glyph",
      "Source artwork is pure SVG. New art follows the Aeris 3D design system and passes validation and owner review before it becomes available in the framework packages.",
    ],
  };
  const [kicker, title, body] = pages[path] ?? [
    "PAGE NOT FOUND",
    "This page is unavailable",
    "Return to the catalog to browse the collection.",
  ];
  return (
    <section className="info">
      <a href="#/">← Back to catalog</a>
      <p className="eyebrow">{kicker}</p>
      <h1>{title}</h1>
      <p>{body}</p>
    </section>
  );
}
