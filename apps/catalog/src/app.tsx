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
      <a className="skip" href="#content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("content")?.focus();
      }}>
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
              <span className="pill">{selected.id}</span>
            </div>
            <div className="detail-layout">
              <div>
                <div className="previews">
                  <section className="panel">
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
                  </section>
                  <section className="panel">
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
                  </section>
                </div>
                <div className="actions">
                  <div className="segment" aria-label="Preview background">
                    <button
                      className={background === "light" ? "active" : ""}
                      onClick={() => setBackground("light")}
                    >
                      Light
                    </button>
                    <button
                      className={background === "dark" ? "active" : ""}
                      onClick={() => setBackground("dark")}
                    >
                      Dark
                    </button>
                  </div>
                  <button onClick={() => download(false)}>
                    Download default SVG
                  </button>
                  <button className="primary" onClick={() => download(true)}>
                    Download custom SVG ↓
                  </button>
                </div>
                <section className="panel snippet">
                  <div className="panel-head">
                    <div>
                      <p className="eyebrow">IMPLEMENTATION</p>
                      <h2>Use this glyph</h2>
                    </div>
                    <button onClick={copy}>Copy {tab} snippet</button>
                  </div>
                  <div
                    className="tabs"
                    role="tablist"
                    aria-label="Framework snippet"
                  >
                    <button
                      className={tab === "react" ? "active" : ""}
                      onClick={() => setTab("react")}
                    >
                      React
                    </button>
                    <button
                      className={tab === "angular" ? "active" : ""}
                      onClick={() => setTab("angular")}
                    >
                      Angular
                    </button>
                  </div>
                  <pre>
                    <code>{snippets(selected, options)[tab]}</code>
                  </pre>
                </section>
              </div>
              <aside className="panel controls">
                <div className="panel-head">
                  <div>
                    <p className="eyebrow">PLAYGROUND</p>
                    <h2>Customize</h2>
                  </div>
                  <button className="text" onClick={() => setOptions(defaults)}>
                    Reset
                  </button>
                </div>
                <fieldset>
                  <legend>Size</legend>
                  <div className="sizes">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        className={options.size === size ? "active" : ""}
                        onClick={() =>
                          patch({ size, width: undefined, height: undefined })
                        }
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <label>
                    Custom size{" "}
                    <input
                      type="number"
                      min="0"
                      max="1024"
                      value={options.size ?? 128}
                      onChange={(e) =>
                        patch({ size: Math.max(0, Number(e.target.value)) })
                      }
                    />
                  </label>
                  <div className="two">
                    <label>
                      Width{" "}
                      <input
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
                    </label>
                    <label>
                      Height{" "}
                      <input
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
                    </label>
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Material palette</legend>
                  <label>
                    Preset{" "}
                    <select
                      value={options.theme ?? "aeris"}
                      onChange={(e) =>
                        patch({
                          theme: e.target.value as GlyphOptions["theme"],
                          colors: {},
                        })
                      }
                    >
                      <option value="aeris">Aeris</option>
                      <option value="aeris-dark">Aeris Dark</option>
                    </select>
                  </label>
                  {roles
                    .filter(
                      (role) =>
                        role !== "primary" && selected.roles.includes(role),
                    )
                    .map((role) => (
                      <label className="color" key={role}>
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
                      </label>
                    ))}
                </fieldset>
                <fieldset>
                  <legend>Appearance</legend>
                  <label>
                    Opacity <output>{options.opacity ?? 1}</output>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={options.opacity ?? 1}
                      onChange={(e) =>
                        patch({ opacity: Number(e.target.value) })
                      }
                    />
                  </label>
                  {selected.supportsGlassOpacity && (
                    <label>
                      Glass opacity{" "}
                      <output>
                        {options.glassOpacity ??
                          presets[options.theme ?? "aeris"].glassOpacity}
                      </output>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={
                          options.glassOpacity ??
                          presets[options.theme ?? "aeris"].glassOpacity
                        }
                        onChange={(e) =>
                          patch({ glassOpacity: Number(e.target.value) })
                        }
                      />
                    </label>
                  )}
                  {selected.supportsShadow && (
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={options.shadow ?? true}
                        onChange={(e) => patch({ shadow: e.target.checked })}
                      />{" "}
                      Ground shadow
                    </label>
                  )}
                </fieldset>
                <fieldset>
                  <legend>Transform</legend>
                  <label>
                    Rotation{" "}
                    <select
                      value={options.rotate ?? 0}
                      onChange={(e) =>
                        patch({
                          rotate: Number(
                            e.target.value,
                          ) as GlyphOptions["rotate"],
                        })
                      }
                    >
                      <option value="0">0°</option>
                      <option value="90">90°</option>
                      <option value="180">180°</option>
                      <option value="270">270°</option>
                    </select>
                  </label>
                  <label>
                    Flip{" "}
                    <select
                      value={options.flip ?? "none"}
                      onChange={(e) =>
                        patch({ flip: e.target.value as GlyphOptions["flip"] })
                      }
                    >
                      <option value="none">None</option>
                      <option value="horizontal">Horizontal</option>
                      <option value="vertical">Vertical</option>
                      <option value="both">Both</option>
                    </select>
                  </label>
                </fieldset>
              </aside>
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
                <a href="#glyphs">Explore the collection ↗</a>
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
                  <input
                    type="search"
                    placeholder="⌕  Search glyphs, materials, tags…"
                    value={route.query}
                    onChange={(e) =>
                      updateSearch(e.target.value, route.category)
                    }
                  />
                </label>
                <div className="categories" aria-label="Category filters">
                  <button
                    className={!route.category ? "active" : ""}
                    onClick={() => updateSearch(route.query, "")}
                  >
                    All
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      className={route.category === category ? "active" : ""}
                      onClick={() => updateSearch(route.query, category)}
                    >
                      {category}
                    </button>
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
                          <span className="pill">Experimental</span>
                        </div>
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
                      </a>
                    ),
                  )}
                </div>
              ) : (
                <div className="empty">
                  <h3>No glyphs found</h3>
                  <p>Try another search or category.</p>
                  <button onClick={() => updateSearch("", "")}>
                    Clear filters
                  </button>
                </div>
              )}
            </section>
          </>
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
    "/getting-started": [
      "START HERE",
      "Getting started",
      "Install @glassglyph/react and @glassglyph/core, then import a named component. Add a title when the glyph conveys meaning.",
    ],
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
